# -*- coding: utf-8 -*-
"""AIGoPath's Exam Hall: draw a paper, answer questions, read your progress.

Open to every visitor. A paper belongs to the browser that drew it — its
anonymous learner key (deps.get_learner) — so "your paper" still means one
current sitting, your own answers and your own lifetime figures, with no
account involved.

The single most important rule in this file: a question's `answer` and
`explanation` leave the server only for questions the caller has ALREADY
answered on their own paper. Grading happens here, from the bank, using the
question id recorded on the paper — never from anything the client sends.
"""
from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from ..database import get_db
from ..deps import get_learner
from ..models import Answer, Paper, Reveal, utcnow
from ..ratelimit import from_address, limited
from ..questions import BAND_RANK, QuestionBank, get_bank
from ..schemas import (
    AnswerRequest, AnswerResponse, ExamSummary, ExamSummaryPaper, PaperAnswer, PaperOut,
    ProgressOut, PublicQuestion, RevealRequest, RevealResponse, TopicStat,
)

# The Exam Hall is AIGoPath's. Anyone can sit it.
router = APIRouter(prefix="/api/programming/exam", tags=["exam"])
# A new paper is a new row: at most EXAM_PAPER_IP_LIMIT an hour per address.
PAPER_WINDOW_S = 3600


# --------------------------------------------------------------------------
# helpers
# --------------------------------------------------------------------------
def _draw(db: Session, request: Request, learner: str, bank: QuestionBank) -> Paper:
    from_address(request, "paper-new", "EXAM_PAPER_IP_LIMIT", PAPER_WINDOW_S)
    seed, ids = bank.draw()
    paper = Paper(learner_key=learner, seed=seed, question_ids=ids)
    db.add(paper)
    db.commit()
    db.refresh(paper)
    return paper


def _active_paper(db: Session, request: Request, learner: str, bank: QuestionBank) -> Paper:
    """The learner's current sitting, drawing a fresh one if there isn't one.

    Exactly one paper may be active per learner. Ordering by created_at alone
    is not enough to guarantee that: two papers written in the same tick
    tie, and the winner then varies between calls — which would make a
    student's score flip depending on which one answered the request. The
    id breaks the tie deterministically, and any extra actives found are
    retired on sight so the ambiguity cannot persist.
    """
    actives = list(db.scalars(
        select(Paper).where(Paper.learner_key == learner, Paper.is_active.is_(True))
        .order_by(Paper.created_at.desc(), Paper.id.desc())
    ))
    paper = actives[0] if actives else None
    for extra in actives[1:]:
        extra.is_active = False
    if len(actives) > 1:
        db.flush()
    # A stored paper naming questions that no longer exist (the bank was
    # rebuilt) is retired rather than served broken.
    if paper is not None and not all(qid in bank for qid in paper.question_ids):
        paper.is_active = False
        db.flush()
        paper = None

    if paper is None:
        paper = _draw(db, request, learner, bank)
    return paper


def _paper_state(db: Session, paper: Paper) -> tuple[dict[int, Answer], set[int]]:
    answers = {a.question_id: a for a in db.scalars(
        select(Answer).where(Answer.paper_id == paper.id))}
    revealed = {r.question_id for r in db.scalars(
        select(Reveal).where(Reveal.paper_id == paper.id))}
    return answers, revealed


def _serialise(paper: Paper, bank: QuestionBank, answers: dict[int, Answer],
               revealed: set[int]) -> PaperOut:
    questions = []
    for qid in paper.question_ids:
        q = bank.get(qid)
        if q is None:
            continue
        questions.append(PublicQuestion(
            **bank.public_question(q, reveal_answer=qid in answers)))
    return PaperOut(
        paper_id=paper.id,
        code=paper.code,
        size=len(questions),
        bank_size=len(bank),
        created_at=paper.created_at,
        completed_at=paper.completed_at,
        questions=questions,
        answers=[PaperAnswer(question_id=qid, choice_index=a.choice_index,
                             is_correct=a.is_correct)
                 for qid, a in sorted(answers.items())],
        revealed=sorted(revealed),
    )


def _unaided(answers: dict[int, Answer], revealed: set[int]) -> int:
    return sum(1 for qid, a in answers.items() if a.is_correct and qid not in revealed)


# --------------------------------------------------------------------------
# endpoints
# --------------------------------------------------------------------------
@router.get("/paper", response_model=PaperOut)
def get_paper(request: Request, learner: str = Depends(get_learner),
              db: Session = Depends(get_db)) -> PaperOut:
    bank = get_bank()
    paper = _active_paper(db, request, learner, bank)
    answers, revealed = _paper_state(db, paper)
    return _serialise(paper, bank, answers, revealed)


@router.post("/paper/new", response_model=PaperOut)
def new_paper(request: Request,
              learner: str = Depends(limited("paper-new", "EXAM_START_LIMIT", 60)),
              db: Session = Depends(get_db)) -> PaperOut:
    """Retire the current sitting and draw a different 30."""
    bank = get_bank()
    # Checked before the old paper is retired, so a refused request leaves
    # the learner's current paper exactly as it was.
    from_address(request, "paper-new", "EXAM_PAPER_IP_LIMIT", PAPER_WINDOW_S)
    for old in db.scalars(select(Paper).where(
            Paper.learner_key == learner, Paper.is_active.is_(True))):
        old.is_active = False
        if old.completed_at is None:
            old.completed_at = utcnow()

    seed, ids = bank.draw()
    paper = Paper(learner_key=learner, seed=seed, question_ids=ids)
    db.add(paper)
    db.commit()
    db.refresh(paper)
    return _serialise(paper, bank, {}, set())


@router.post("/answer", response_model=AnswerResponse)
def submit_answer(payload: AnswerRequest, request: Request,
                  learner: str = Depends(limited("hall-answer", "EXAM_ANSWER_LIMIT", 60)),
                  db: Session = Depends(get_db)) -> AnswerResponse:
    bank = get_bank()
    paper = _active_paper(db, request, learner, bank)

    if payload.question_id not in paper.question_ids:
        # Refuses answers to questions this paper never asked, which is what
        # stops someone walking the whole bank to harvest explanations.
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="That question is not on your current paper.")

    question = bank.get(payload.question_id)
    if question is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Unknown question.")

    # Checked before the option range: a second answer is refused as a second
    # answer, whatever option it names.
    existing = db.scalar(select(Answer).where(
        Answer.paper_id == paper.id, Answer.question_id == payload.question_id))
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You have already answered this question on this paper.")

    if payload.choice_index >= len(question["options"]):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="That option does not exist for this question.")

    is_correct = payload.choice_index == question["answer"]
    db.add(Answer(
        paper_id=paper.id, learner_key=learner, question_id=payload.question_id,
        choice_index=payload.choice_index, is_correct=is_correct,
        elapsed_ms=payload.elapsed_ms,
    ))
    db.flush()

    answers, revealed = _paper_state(db, paper)
    if len(answers) >= len(paper.question_ids) and paper.completed_at is None:
        paper.completed_at = utcnow()
    db.commit()

    return AnswerResponse(
        question_id=payload.question_id,
        is_correct=is_correct,
        correct_index=question["answer"],
        explanation=question["explanation"],
        revealed=payload.question_id in revealed,
        score=_unaided(answers, revealed),
        answered=len(answers),
        size=len(paper.question_ids),
    )


@router.post("/reveal", response_model=RevealResponse)
def reveal(payload: RevealRequest, request: Request,
           learner: str = Depends(limited("hall-reveal", "EXAM_ANSWER_LIMIT", 60)),
           db: Session = Depends(get_db)) -> RevealResponse:
    """Unseal the interpreter for one question. Costs the point.

    Note this returns no answer — the student still has to run the program
    and interpret it themselves. All it does is record that they did.
    """
    bank = get_bank()
    paper = _active_paper(db, request, learner, bank)
    if payload.question_id not in paper.question_ids:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="That question is not on your current paper.")

    existing = db.scalar(select(Reveal).where(
        Reveal.paper_id == paper.id, Reveal.question_id == payload.question_id))
    if existing is None:
        db.add(Reveal(paper_id=paper.id, learner_key=learner, question_id=payload.question_id))
        db.commit()
    return RevealResponse(question_id=payload.question_id, revealed=True)


@router.get("/progress", response_model=ProgressOut)
def progress(request: Request, learner: str = Depends(get_learner),
             db: Session = Depends(get_db)) -> ProgressOut:
    bank = get_bank()
    paper = _active_paper(db, request, learner, bank)
    answers, revealed = _paper_state(db, paper)

    # Lifetime figures span every paper this browser has ever sat,
    # deduplicated by question — answering the same question on two papers
    # counts once.
    life_answers = {a.question_id: a for a in db.scalars(
        select(Answer).where(Answer.learner_key == learner).order_by(Answer.answered_at))}
    life_revealed = {r.question_id for r in db.scalars(
        select(Reveal).where(Reveal.learner_key == learner))}
    life_correct = {qid for qid, a in life_answers.items() if a.is_correct}
    papers_sat = db.scalar(
        select(func.count(Paper.id)).where(Paper.learner_key == learner)) or 0

    def group(key) -> list[TopicStat]:
        buckets: dict[str, list[int]] = {}
        for q in bank.all():
            buckets.setdefault(key(q), [0, 0])
        for q in bank.all():
            b = buckets[key(q)]
            b[1] += 1
            if q["id"] in life_correct and q["id"] not in life_revealed:
                b[0] += 1
        return [TopicStat(topic=k, solved=v[0], total=v[1]) for k, v in buckets.items()]

    by_topic = sorted(group(lambda q: q["topic"]),
                      key=lambda s: (-(s.solved / s.total if s.total else 0), -s.total))
    by_difficulty = sorted(group(lambda q: q["difficulty"]),
                           key=lambda s: BAND_RANK.get(s.topic, 1))

    return ProgressOut(
        paper_code=paper.code,
        size=len(paper.question_ids),
        answered=len(answers),
        correct=sum(1 for a in answers.values() if a.is_correct),
        revealed=len(revealed),
        unaided=_unaided(answers, revealed),
        lifetime_seen=len(life_answers),
        lifetime_correct=len(life_correct),
        lifetime_unaided=len(life_correct - life_revealed),
        bank_size=len(bank),
        papers_sat=papers_sat,
        by_topic=by_topic,
        by_difficulty=by_difficulty,
    )


@router.get("/summary", response_model=ExamSummary)
def summary(learner: str = Depends(get_learner),
            db: Session = Depends(get_db)) -> ExamSummary:
    """Headline figures for the OS Academy dashboards.

    Read-only on purpose: /paper and /progress draw a paper for a learner who
    has none, which is right inside the Exam Hall but would make merely
    opening a dashboard count as sitting an exam.
    """
    bank = get_bank()
    current = db.scalar(
        select(Paper).where(Paper.learner_key == learner, Paper.is_active.is_(True))
        .order_by(Paper.created_at.desc(), Paper.id.desc()))

    life_answers = {a.question_id: a for a in db.scalars(
        select(Answer).where(Answer.learner_key == learner))}
    life_revealed = {r.question_id for r in db.scalars(
        select(Reveal).where(Reveal.learner_key == learner))}
    life_correct = {qid for qid, a in life_answers.items() if a.is_correct}
    papers_sat = db.scalar(
        select(func.count(Paper.id)).where(Paper.learner_key == learner)) or 0

    paper = None
    if current is not None:
        answers, revealed = _paper_state(db, current)
        paper = ExamSummaryPaper(code=current.code, size=len(current.question_ids),
                                 answered=len(answers), unaided=_unaided(answers, revealed))

    return ExamSummary(
        bank_size=len(bank),
        papers_sat=papers_sat,
        lifetime_seen=len(life_answers),
        lifetime_unaided=len(life_correct - life_revealed),
        current=paper,
    )
