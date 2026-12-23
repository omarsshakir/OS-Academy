# -*- coding: utf-8 -*-
"""Graded examinations for TurkishPath, KurdishPath and EnglishPath.

Mounted per site at /api/{site}/exams and open to every visitor: any level of
any language, with no account and no enrollment. An attempt belongs to the
browser that started it — its anonymous learner key (deps.get_learner) — which
is what keeps the rules below meaningful without anyone signing in.

What this router refuses, and why each one matters:

* answering or submitting another browser's attempt     -> 404, not 403, so an
  id cannot be probed for existence
* a second submission of the same attempt               -> the stored result,
  unchanged: submission is idempotent, so a retry after a dropped connection
  gets the learner their result, and nothing is ever marked twice
* answering after the paper is in                       -> 409
* answering a question that is not on your paper        -> 400
* changing the level after the paper was drawn          -> impossible: the
  level lives on the attempt, and the request never carries one again
* a choice index outside the question's options         -> 400
* submitting after the deadline                         -> marked expired,
  graded on what was answered in time
* starting a second attempt while one is live           -> the live one is
  returned instead, so a learner cannot re-roll a hard paper
* reading the answer key before handing the paper in    -> never sent: the
  key and explanations leave the server only in a submitted attempt
"""
from __future__ import annotations

import datetime as dt
import logging
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from sqlalchemy import Integer, func, select, update
from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy.dialects.sqlite import insert as sqlite_insert
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .. import exambank
from ..config import settings
from ..database import get_db
from ..deps import check_site, get_learner
from ..models import ExamAttempt, ExamQuestion, ExamResponse, utcnow
from ..ratelimit import from_address, limited
from ..schemas import (
    ExamAnswerRequest, ExamAttemptOut, ExamHistoryRow, ExamLevelInfo,
    ExamOverviewOut, ExamQuestionPublic, ExamResponseOut, ExamStartRequest,
)

router = APIRouter(prefix="/api/{site}/exams", tags=["exams"])
# Exam events (started, submitted, expired) with ids, level and score only:
# never a learner key, an answer, an option or an explanation.
log = logging.getLogger("os_academy.exams")

# CEFR labels, shown wherever a level is named. The ids match the three sites'
# curricula (content/levels.ts in each), so the exam ladder and the learning
# ladder are the same ladder.
LEVEL_META: dict[str, tuple[str, str]] = {
    "a1": ("A1", "Beginner"),
    "a2": ("A2", "Elementary"),
    "b1": ("B1", "Intermediate"),
    "b2": ("B2", "Upper intermediate"),
    "c1": ("C1", "Advanced"),
    "c1plus": ("C+", "Mastery"),
}


def exam_site(site: str) -> str:
    """The language sites only.

    AIGoPath has its own Exam Hall (routers/exam.py) with different rules —
    one live paper, immediate feedback, a reveal that costs a point — so it is
    deliberately not served from here.
    """
    check_site(site)
    if site not in settings.EXAM_SITES:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="This site has no graded examinations.")
    return site


def check_level(level: str) -> str:
    if level not in settings.EXAM_LEVELS:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Unknown level.")
    return level


# ---------------------------------------------------------------------------
# helpers
# ---------------------------------------------------------------------------
def _owned_attempt(db: Session, attempt_id: int, learner: str, site: str) -> ExamAttempt:
    """An attempt belonging to this learner on this site, or 404.

    404 rather than 403 on the ownership check: a 403 would confirm that the
    id exists, which lets someone enumerate other learners' attempts.
    """
    attempt = db.get(ExamAttempt, attempt_id)
    if attempt is None or attempt.learner_key != learner or attempt.site != site:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such exam attempt.")
    return attempt


def _live_attempt(db: Session, learner: str, site: str) -> Optional[ExamAttempt]:
    return db.scalar(
        select(ExamAttempt)
        .where(ExamAttempt.learner_key == learner, ExamAttempt.site == site,
               ExamAttempt.status == "in_progress")
        .order_by(ExamAttempt.started_at.desc(), ExamAttempt.id.desc())
    )


def _finalise(db: Session, attempt: ExamAttempt, *, expired: bool) -> bool:
    """Close and mark an attempt, exactly once. Returns True if this call did it.

    The close is a single conditional UPDATE — "in_progress becomes submitted"
    — and only the request whose UPDATE matched a row goes on to mark. Two
    submissions of one paper arriving together (a double-click, a retry after a
    dropped connection, the deadline passing while two tabs poll) therefore
    produce one mark, one score and one submission time, whichever arrives
    first; the others find the row already closed and read the result.

    The UPDATE holds the attempt's row lock (PostgreSQL) or the write lock
    (SQLite) until commit, and `answer()` takes the same lock before saving, so
    an answer is either in before the marking or refused after it — never
    written into a paper that has already been marked.

    Marking and the snapshot happen in the same transaction as the close. If
    anything fails part-way, the whole transaction rolls back and the paper is
    still in progress: there is no state in which it is closed but unmarked.
    """
    now = utcnow()
    claimed = db.execute(
        update(ExamAttempt)
        .where(ExamAttempt.id == attempt.id, ExamAttempt.status == "in_progress")
        .values(status="expired" if expired else "submitted", submitted_at=now)
        .execution_options(synchronize_session=False)
    ).rowcount == 1
    if not claimed:
        db.rollback()
        db.refresh(attempt)
        return False
    db.refresh(attempt)
    counts = exambank.mark(db, attempt)
    attempt.paper = exambank.snapshot(db, attempt)
    db.commit()
    db.refresh(attempt)
    attempt._counts = counts  # type: ignore[attr-defined]
    log.info("exam %s: attempt=%s site=%s level=%s score=%s/%s (%s%%) %s",
             attempt.status, attempt.id, attempt.site, attempt.level,
             attempt.score, len(attempt.question_ids or []), attempt.percentage,
             "pass" if attempt.passed else "fail")
    return True


def _serialise(db: Session, attempt: ExamAttempt, *, include_questions: bool = True) -> ExamAttemptOut:
    finished = attempt.status in ("submitted", "expired")
    counts = getattr(attempt, "_counts", None) or exambank.summarise(db, attempt)

    questions: list[ExamQuestionPublic] = []
    if include_questions:
        if finished and attempt.paper:
            # A finished paper is served from its own snapshot, so an editor
            # correcting a question afterwards cannot rewrite what a learner
            # sat. Questions deleted before the snapshot was taken are kept as
            # blank entries, so the numbering still matches the paper.
            for entry in attempt.paper:
                if entry.get("missing"):
                    continue
                questions.append(ExamQuestionPublic(**entry))
        else:
            by_id = {
                q.id: q for q in db.scalars(
                    select(ExamQuestion).where(ExamQuestion.id.in_(attempt.question_ids or []))
                )
            }
            # Presentation order is the stored order, not the database's.
            for qid in attempt.question_ids or []:
                question = by_id.get(qid)
                if question is None:
                    continue
                questions.append(ExamQuestionPublic(
                    **exambank.public_question(question, reveal=finished)))

    responses = [
        ExamResponseOut(
            question_id=r.question_id,
            choice_index=r.choice_index,
            flagged=r.flagged,
            # Correctness is withheld until the paper is in: revealing it per
            # answer would turn the exam into a practice drill.
            is_correct=r.is_correct if finished else None,
        )
        for r in db.scalars(select(ExamResponse).where(ExamResponse.attempt_id == attempt.id))
    ]

    return ExamAttemptOut(
        id=attempt.id,
        code=attempt.code,
        site=attempt.site,
        level=attempt.level,
        status=attempt.status,
        size=len(attempt.question_ids or []),
        started_at=attempt.started_at,
        submitted_at=attempt.submitted_at,
        seconds_left=None if finished else exambank.seconds_left(attempt),
        time_limit_s=attempt.time_limit_s,
        pass_mark=attempt.pass_mark,
        score=attempt.score,
        percentage=attempt.percentage,
        passed=attempt.passed,
        correct=counts["correct"],
        incorrect=counts["incorrect"],
        unanswered=counts["unanswered"],
        questions=questions,
        responses=responses,
    )


def _expire_if_due(db: Session, attempt: Optional[ExamAttempt]) -> Optional[ExamAttempt]:
    """Close an attempt whose deadline passed while nobody was looking.

    The deadline is enforced on the next request rather than by a background
    job: a learner who closes the tab at question 12 and returns an hour later
    gets the paper they actually sat, graded on what they answered in time.
    """
    if attempt is None or attempt.status != "in_progress":
        return attempt
    if exambank.is_expired(attempt):
        # Many requests can notice the same deadline at once (a class whose
        # time ran out together, two tabs of one learner); _finalise lets
        # exactly one of them mark the paper and the rest read the result.
        _finalise(db, attempt, expired=True)
    return attempt


# ---------------------------------------------------------------------------
# endpoints
# ---------------------------------------------------------------------------
@router.get("", response_model=ExamOverviewOut)
def overview(site: str, learner: str = Depends(get_learner),
             db: Session = Depends(get_db)) -> ExamOverviewOut:
    """The exam hall for a site: every level, its bank, and this browser's best result."""
    site = exam_site(site)
    counts = exambank.level_counts(db, site)

    # One query for every level's best and count, rather than one per level.
    stats = db.execute(
        select(ExamAttempt.level,
               func.max(ExamAttempt.percentage),
               func.count(ExamAttempt.id),
               func.max(func.cast(ExamAttempt.passed, Integer)))
        .where(ExamAttempt.learner_key == learner, ExamAttempt.site == site,
               ExamAttempt.status.in_(("submitted", "expired")))
        .group_by(ExamAttempt.level)
    ).all()
    best = {row[0]: (row[1], row[2], bool(row[3])) for row in stats}

    levels = []
    for level in settings.EXAM_LEVELS:
        code, name = LEVEL_META[level]
        percentage, attempts, passed = best.get(level, (None, 0, False))
        levels.append(ExamLevelInfo(
            level=level, code=code, name=name,
            bank_size=counts.get(level, 0),
            ready=counts.get(level, 0) >= settings.EXAM_SIZE,
            best_percentage=percentage, attempts=attempts, passed=passed,
        ))

    live = _expire_if_due(db, _live_attempt(db, learner, site))
    active = _serialise(db, live, include_questions=False) if live and live.status == "in_progress" else None

    return ExamOverviewOut(
        site=site,
        exam_size=settings.EXAM_SIZE,
        bank_target=settings.EXAM_BANK_TARGET,
        time_limit_s=settings.exam_time_limit_s,
        pass_mark=settings.EXAM_PASS_MARK,
        levels=levels,
        active_attempt=active,
    )


@router.post("/start", response_model=ExamAttemptOut, status_code=status.HTTP_201_CREATED)
def start(site: str, payload: ExamStartRequest, request: Request,
          learner: str = Depends(limited("exam-start", "EXAM_START_LIMIT", 60)),
          db: Session = Depends(get_db)) -> ExamAttemptOut:
    """Draw a paper for a level.

    If the learner already has a live attempt it is returned untouched, even
    for a different level. Drawing a new one on request would let a learner
    who disliked their questions abandon the paper and roll again, which is
    the whole point of drawing server-side.
    """
    site = exam_site(site)
    level = check_level(payload.level)

    live = _expire_if_due(db, _live_attempt(db, learner, site))
    if live is not None and live.status == "in_progress":
        return _serialise(db, live)

    # A new attempt is a new row. Anyone may start one, so the address is
    # counted as well as the learner (ratelimit.py explains the numbers).
    from_address(request, "exam-start", "EXAM_START_IP_LIMIT", 3600)
    questions = exambank.pool(db, site, level)
    try:
        seed, ids = exambank.draw(questions, settings.EXAM_SIZE)
    except ValueError as error:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(error))

    limit = settings.exam_time_limit_s
    started = utcnow()
    attempt = ExamAttempt(
        learner_key=learner, site=site, level=level, seed=seed, question_ids=ids,
        started_at=started,
        expires_at=started + dt.timedelta(seconds=limit) if limit else None,
        time_limit_s=limit,
        pass_mark=settings.EXAM_PASS_MARK,
        status="in_progress",
    )
    db.add(attempt)
    try:
        db.commit()
    except IntegrityError:
        # Another request from this learner drew a paper in the same instant
        # (a double-click, two tabs). The one-live-paper index let only one of
        # them in; this learner gets that paper, not an error and not a second.
        db.rollback()
        live = _live_attempt(db, learner, site)
        if live is None:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                                detail="The exam could not be started. Please try again.")
        return _serialise(db, live)
    db.refresh(attempt)
    log.info("exam started: attempt=%s site=%s level=%s questions=%s limit=%ss",
             attempt.id, site, level, len(ids), limit)
    return _serialise(db, attempt)


@router.get("/attempt", response_model=Optional[ExamAttemptOut])
def current(site: str, learner: str = Depends(get_learner),
            db: Session = Depends(get_db)) -> Optional[ExamAttemptOut]:
    """The live attempt, for resuming after a refresh. Null when there is none."""
    site = exam_site(site)
    live = _expire_if_due(db, _live_attempt(db, learner, site))
    if live is None:
        return None
    return _serialise(db, live)


@router.get("/attempt/{attempt_id}", response_model=ExamAttemptOut)
def read_attempt(site: str, attempt_id: int, learner: str = Depends(get_learner),
                 db: Session = Depends(get_db)) -> ExamAttemptOut:
    site = exam_site(site)
    attempt = _owned_attempt(db, attempt_id, learner, site)
    _expire_if_due(db, attempt)
    return _serialise(db, attempt)


@router.post("/attempt/{attempt_id}/answer", response_model=ExamAttemptOut)
def answer(site: str, attempt_id: int, payload: ExamAnswerRequest,
           learner: str = Depends(limited("exam-answer", "EXAM_ANSWER_LIMIT", 60)),
           db: Session = Depends(get_db)) -> ExamAttemptOut:
    """Record (or clear, or flag) one answer. No feedback comes back."""
    site = exam_site(site)
    attempt = _owned_attempt(db, attempt_id, learner, site)
    _expire_if_due(db, attempt)

    if attempt.status != "in_progress":
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="This exam has already been submitted.")
    if payload.question_id not in (attempt.question_ids or []):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="That question is not on your paper.")

    question = db.get(ExamQuestion, payload.question_id)
    if question is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Unknown question.")
    if payload.choice_index is not None and payload.choice_index >= len(question.options or ()):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="That option does not exist for this question.")

    now = utcnow()
    # Take the attempt's lock and confirm, under it, that the paper is still
    # open. The same lock is what _finalise takes to close it, so a save and a
    # submission can never interleave: whichever commits second sees the
    # other's result. Checking status on a plain SELECT beforehand is not
    # enough — the paper could be marked between that read and this write.
    still_open = db.execute(
        update(ExamAttempt)
        .where(ExamAttempt.id == attempt.id, ExamAttempt.status == "in_progress")
        .values(last_activity_at=now)
        .execution_options(synchronize_session=False)
    ).rowcount == 1
    if not still_open:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="This exam has already been submitted.")

    # One atomic insert-or-update, so two saves of the same question arriving
    # together (a double-click, a retry) cannot both try to insert.
    #
    # The rules match what a learner can do: choosing an option sets it;
    # sending no option and no flag clears the answer; sending only a flag
    # changes the flag and leaves the answer alone. `is_correct` is never
    # written here — only mark() writes it, when the paper is handed in.
    sets_choice = payload.choice_index is not None or payload.flagged is None
    values = {
        "attempt_id": attempt.id,
        "question_id": payload.question_id,
        "choice_index": payload.choice_index,
        "flagged": bool(payload.flagged),
        "is_correct": False,
        "answered_at": now,
    }
    on_conflict: dict = {"answered_at": now}
    if sets_choice:
        on_conflict["choice_index"] = payload.choice_index
    if payload.flagged is not None:
        on_conflict["flagged"] = payload.flagged
    insert = pg_insert if db.get_bind().dialect.name == "postgresql" else sqlite_insert
    statement = insert(ExamResponse).values(**values)
    db.execute(statement.on_conflict_do_update(
        index_elements=[ExamResponse.attempt_id, ExamResponse.question_id],
        set_=on_conflict,
    ))
    db.commit()
    db.refresh(attempt)
    return _serialise(db, attempt, include_questions=False)


@router.post("/attempt/{attempt_id}/submit", response_model=ExamAttemptOut)
def submit(site: str, attempt_id: int,
           learner: str = Depends(limited("exam-submit", "EXAM_SUBMIT_LIMIT", 60)),
           db: Session = Depends(get_db)) -> ExamAttemptOut:
    """Hand the paper in. Grading happens here, from the bank.

    Idempotent. Submitting a paper that is already in returns its stored result
    rather than an error: the learner whose connection dropped after pressing
    Submit, and who presses it again, must get their result — not a second
    marking and not a failure. Nothing is re-marked; the score, the submission
    time and the snapshot are the ones written the first time.
    """
    site = exam_site(site)
    attempt = _owned_attempt(db, attempt_id, learner, site)

    if attempt.status == "in_progress":
        _finalise(db, attempt, expired=exambank.is_expired(attempt))
    return _serialise(db, attempt)


@router.get("/history", response_model=list[ExamHistoryRow])
def history(site: str, level: Optional[str] = Query(default=None),
            limit: int = Query(default=50, ge=1, le=200),
            learner: str = Depends(get_learner),
            db: Session = Depends(get_db)) -> list[ExamHistoryRow]:
    """Every attempt this browser has finished on this site, newest first."""
    site = exam_site(site)
    query = select(ExamAttempt).where(
        ExamAttempt.learner_key == learner, ExamAttempt.site == site,
        ExamAttempt.status.in_(("submitted", "expired")))
    if level:
        query = query.where(ExamAttempt.level == check_level(level))
    rows = db.scalars(query.order_by(ExamAttempt.started_at.desc(),
                                     ExamAttempt.id.desc()).limit(limit))
    return [
        ExamHistoryRow(
            id=a.id, code=a.code, level=a.level, status=a.status,
            score=a.score, percentage=a.percentage, passed=a.passed,
            started_at=a.started_at, submitted_at=a.submitted_at,
            size=len(a.question_ids or []),
        )
        for a in rows
    ]
