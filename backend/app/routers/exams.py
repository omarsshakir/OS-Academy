# -*- coding: utf-8 -*-
"""Graded examinations for TurkishPath, KurdishPath and EnglishPath.

Mounted per site at /api/{site}/exams, so the existing per-site session gate
applies unchanged: a TurkishPath learner's token opens TurkishPath's exams and
nothing else, and an administrator's academy-wide token opens all of them.
There is no second login here — `get_current_user` is the same dependency the
rest of the API uses.

What this router refuses, and why each one matters:

* answering or submitting someone else's attempt        -> 404, not 403, so an
  id cannot be probed for existence
* a second submission of the same attempt               -> 409
* answering a question that is not on your paper        -> 400
* changing the level after the paper was drawn          -> impossible: the
  level lives on the attempt, and the request never carries one again
* a choice index outside the question's options         -> 400
* submitting after the deadline                         -> marked expired,
  graded on what was answered in time
* starting a second attempt while one is live           -> the live one is
  returned instead, so a learner cannot re-roll a hard paper
"""
from __future__ import annotations

import datetime as dt
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from sqlalchemy import Integer, func, select
from sqlalchemy.orm import Session

from .. import exambank
from ..config import settings
from ..database import get_db
from ..deps import check_site, get_current_user
from ..models import ExamAttempt, ExamQuestion, ExamResponse, User, utcnow
from ..schemas import (
    ExamAnswerRequest, ExamAttemptOut, ExamHistoryRow, ExamLevelInfo,
    ExamOverviewOut, ExamQuestionPublic, ExamResponseOut, ExamStartRequest,
)

router = APIRouter(prefix="/api/{site}/exams", tags=["exams"])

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
def _owned_attempt(db: Session, attempt_id: int, user: User, site: str) -> ExamAttempt:
    """An attempt belonging to this user on this site, or 404.

    404 rather than 403 on the ownership check: a 403 would confirm that the
    id exists, which lets someone enumerate other learners' attempts.
    """
    attempt = db.get(ExamAttempt, attempt_id)
    if attempt is None or attempt.user_id != user.id or attempt.site != site:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such exam attempt.")
    return attempt


def _live_attempt(db: Session, user: User, site: str) -> Optional[ExamAttempt]:
    return db.scalar(
        select(ExamAttempt)
        .where(ExamAttempt.user_id == user.id, ExamAttempt.site == site,
               ExamAttempt.status == "in_progress")
        .order_by(ExamAttempt.started_at.desc(), ExamAttempt.id.desc())
    )


def _finalise(db: Session, attempt: ExamAttempt, *, expired: bool) -> None:
    """Mark and close an attempt. Idempotent by the caller's status check.

    The paper is photographed here, before anything else can change it, so the
    result stays reviewable however the bank is edited afterwards.
    """
    counts = exambank.mark(db, attempt)
    attempt.paper = exambank.snapshot(db, attempt)
    attempt.submitted_at = utcnow()
    attempt.status = "expired" if expired else "submitted"
    db.flush()
    attempt._counts = counts  # type: ignore[attr-defined]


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
        _finalise(db, attempt, expired=True)
        db.commit()
    return attempt


# ---------------------------------------------------------------------------
# endpoints
# ---------------------------------------------------------------------------
@router.get("", response_model=ExamOverviewOut)
def overview(site: str, user: User = Depends(get_current_user),
             db: Session = Depends(get_db)) -> ExamOverviewOut:
    """The exam hall for a site: every level, its bank, and your best result."""
    site = exam_site(site)
    counts = exambank.level_counts(db, site)

    # One query for every level's best and count, rather than one per level.
    stats = db.execute(
        select(ExamAttempt.level,
               func.max(ExamAttempt.percentage),
               func.count(ExamAttempt.id),
               func.max(func.cast(ExamAttempt.passed, Integer)))
        .where(ExamAttempt.user_id == user.id, ExamAttempt.site == site,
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

    live = _expire_if_due(db, _live_attempt(db, user, site))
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
          user: User = Depends(get_current_user),
          db: Session = Depends(get_db)) -> ExamAttemptOut:
    """Draw a paper for a level.

    If the learner already has a live attempt it is returned untouched, even
    for a different level. Drawing a new one on request would let a learner
    who disliked their questions abandon the paper and roll again, which is
    the whole point of drawing server-side.
    """
    site = exam_site(site)
    level = check_level(payload.level)

    live = _expire_if_due(db, _live_attempt(db, user, site))
    if live is not None and live.status == "in_progress":
        return _serialise(db, live)

    questions = exambank.pool(db, site, level)
    try:
        seed, ids = exambank.draw(questions, settings.EXAM_SIZE)
    except ValueError as error:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(error))

    limit = settings.exam_time_limit_s
    started = utcnow()
    attempt = ExamAttempt(
        user_id=user.id, site=site, level=level, seed=seed, question_ids=ids,
        started_at=started,
        expires_at=started + dt.timedelta(seconds=limit) if limit else None,
        time_limit_s=limit,
        pass_mark=settings.EXAM_PASS_MARK,
        status="in_progress",
    )
    db.add(attempt)
    db.commit()
    db.refresh(attempt)
    return _serialise(db, attempt)


@router.get("/attempt", response_model=Optional[ExamAttemptOut])
def current(site: str, user: User = Depends(get_current_user),
            db: Session = Depends(get_db)) -> Optional[ExamAttemptOut]:
    """The live attempt, for resuming after a refresh. Null when there is none."""
    site = exam_site(site)
    live = _expire_if_due(db, _live_attempt(db, user, site))
    if live is None:
        return None
    return _serialise(db, live)


@router.get("/attempt/{attempt_id}", response_model=ExamAttemptOut)
def read_attempt(site: str, attempt_id: int, user: User = Depends(get_current_user),
                 db: Session = Depends(get_db)) -> ExamAttemptOut:
    site = exam_site(site)
    attempt = _owned_attempt(db, attempt_id, user, site)
    _expire_if_due(db, attempt)
    return _serialise(db, attempt)


@router.post("/attempt/{attempt_id}/answer", response_model=ExamAttemptOut)
def answer(site: str, attempt_id: int, payload: ExamAnswerRequest,
           user: User = Depends(get_current_user),
           db: Session = Depends(get_db)) -> ExamAttemptOut:
    """Record (or clear, or flag) one answer. No feedback comes back."""
    site = exam_site(site)
    attempt = _owned_attempt(db, attempt_id, user, site)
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

    response = db.scalar(select(ExamResponse).where(
        ExamResponse.attempt_id == attempt.id,
        ExamResponse.question_id == payload.question_id))
    if response is None:
        response = ExamResponse(attempt_id=attempt.id, question_id=payload.question_id)
        db.add(response)

    # An answer may be changed as often as the learner likes until they submit;
    # `is_correct` stays False throughout and is only written by mark().
    if payload.choice_index is not None or payload.flagged is None:
        response.choice_index = payload.choice_index
    if payload.flagged is not None:
        response.flagged = payload.flagged
    response.answered_at = utcnow()
    db.commit()
    db.refresh(attempt)
    return _serialise(db, attempt, include_questions=False)


@router.post("/attempt/{attempt_id}/submit", response_model=ExamAttemptOut)
def submit(site: str, attempt_id: int, user: User = Depends(get_current_user),
           db: Session = Depends(get_db)) -> ExamAttemptOut:
    """Hand the paper in. Grading happens here, from the bank."""
    site = exam_site(site)
    attempt = _owned_attempt(db, attempt_id, user, site)

    if attempt.status != "in_progress":
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="This exam has already been submitted.")

    _finalise(db, attempt, expired=exambank.is_expired(attempt))
    db.commit()
    db.refresh(attempt)
    return _serialise(db, attempt)


@router.get("/history", response_model=list[ExamHistoryRow])
def history(site: str, level: Optional[str] = Query(default=None),
            limit: int = Query(default=50, ge=1, le=200),
            user: User = Depends(get_current_user),
            db: Session = Depends(get_db)) -> list[ExamHistoryRow]:
    """Every attempt this learner has finished on this site, newest first."""
    site = exam_site(site)
    query = select(ExamAttempt).where(
        ExamAttempt.user_id == user.id, ExamAttempt.site == site,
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
