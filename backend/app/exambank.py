# -*- coding: utf-8 -*-
"""Drawing a language examination, and the one safe way to send it to a browser.

Two rules govern this module.

**The answer key never leaves for an unanswered paper.** `public_question()`
is the only function that turns a stored question into something a browser may
see, and it drops `answer_index` and `explanation` unless the attempt has been
submitted. Marking happens in `mark()`, from the bank, against the question ids
recorded on the attempt — never from anything the client sends.

**Selection and ordering are two separate random stages**, both server-side:

  stage 1  choose EXAM_SIZE distinct questions from the level's bank
  stage 2  shuffle those questions into a presentation order

They are separate on purpose. Shuffling alone would give every learner the same
40 questions in a different order, which is not an examination — it is one paper
with the pages out of sequence. Choosing alone would give two learners who drew
a similar set the same question at the same position, which makes copying
trivial. Doing both, from a per-attempt seed, means an overlapping question
lands at an unrelated position for each learner.

Stage 1 is stratified rather than uniform. A uniform sample of 40 from 300 will
regularly ask four questions about one word and none about a whole grammar
topic; that is a worse exam even though it is "more random". The draw therefore
spreads across categories first and across source items second, and only then
fills any remainder at random. Randomness is preserved *within* each stratum,
which is what the fairness tests actually measure.
"""
from __future__ import annotations

import random
import secrets
from typing import Any, Iterable, Optional, Sequence

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from .config import settings
from .models import ExamAttempt, ExamQuestion, ExamResponse, utcnow

# Question flavours the engine understands. Every one is a single-answer
# multiple choice at the transport level — that is what lets one runner render
# the whole bank — but the flavour drives the wording and the admin filters.
KINDS = (
    "meaning",          # word -> meaning
    "reverse",          # meaning -> word
    "cloze",            # sentence with a gap
    "grammar",          # rule application
    "correct-sentence", # which sentence is right
    "error",            # find the mistake
    "translate",        # render into the target language
    "reading",          # comprehension of a passage
    "context",          # meaning in context
    "usage",            # collocation / register
    "pronunciation",    # sound, stress, IPA
    "forms",            # plural, past tense, participle
    "synonym",
    "antonym",
    "order",            # which ordering is correct
    "dialogue",         # what fits the reply
    "number",           # numerals and quantities
    "listening",        # what was said
)

CATEGORIES = (
    "vocabulary", "grammar", "reading", "pronunciation", "usage",
    "translation", "numbers", "listening", "alphabet",
)

# Fields that may cross the wire before an attempt has been submitted.
PUBLIC_FIELDS = ("id", "qid", "kind", "category", "level", "passage", "prompt", "options")


# ---------------------------------------------------------------------------
# reading the bank
# ---------------------------------------------------------------------------
def level_counts(db: Session, site: str) -> dict[str, int]:
    """How many active questions each level of a site holds."""
    rows = db.execute(
        select(ExamQuestion.level, func.count(ExamQuestion.id))
        .where(ExamQuestion.site == site, ExamQuestion.is_active.is_(True))
        .group_by(ExamQuestion.level)
    ).all()
    counts = {level: 0 for level in settings.EXAM_LEVELS}
    for level, total in rows:
        counts[level] = total
    return counts


def pool(db: Session, site: str, level: str) -> list[ExamQuestion]:
    """Every active question for one level. Indexed by (site, level, is_active)."""
    return list(db.scalars(
        select(ExamQuestion).where(
            ExamQuestion.site == site,
            ExamQuestion.level == level,
            ExamQuestion.is_active.is_(True),
        ).order_by(ExamQuestion.id)
    ))


def public_question(question: ExamQuestion, *, reveal: bool = False) -> dict[str, Any]:
    """The only sanctioned way to turn a stored question into wire data.

    `reveal` is set only once an attempt is submitted. While an attempt is in
    progress the browser holds the options and nothing that identifies which
    of them is right, so a learner reading their own network traffic learns
    nothing they could not see on the page.
    """
    out: dict[str, Any] = {
        "id": question.id,
        "qid": question.qid,
        "kind": question.kind,
        "category": question.category,
        "level": question.level,
        "passage": question.passage or "",
        "prompt": question.prompt,
        "options": list(question.options or ()),
    }
    if reveal:
        out["answer_index"] = question.answer_index
        out["explanation"] = question.explanation or ""
    return out


# ---------------------------------------------------------------------------
# the draw
# ---------------------------------------------------------------------------
def draw(questions: Sequence[ExamQuestion], size: int,
         seed: Optional[int] = None) -> tuple[int, list[int]]:
    """Pick `size` distinct questions and put them in a random order.

    Returns (seed, question_ids-in-presentation-order). The seed is stored on
    the attempt so a paper can be reproduced exactly from its record, which is
    what makes a disputed result investigable.

    Raises ValueError if the bank is too small to fill a paper without
    repeating a question — padding a short bank by reusing a question would
    silently break the "no duplicates" guarantee, so it fails loudly instead.
    """
    if size <= 0:
        raise ValueError("An exam needs at least one question.")
    if len(questions) < size:
        raise ValueError(
            f"This level has {len(questions)} questions; an exam needs {size}."
        )

    if seed is None:
        # secrets, not random: the seed decides a graded paper, so it must not
        # be guessable from another attempt's seed or from the clock.
        seed = secrets.randbits(32)
    rng = random.Random(seed)

    chosen = _stratified_sample(questions, size, rng)

    # ---- stage 2: order, independently of how the set was chosen ----------
    # A fresh shuffle over the chosen set. Because stage 1 built `chosen` in
    # category order, shuffling here is what stops position correlating with
    # category — question 1 is not always vocabulary.
    rng.shuffle(chosen)
    return seed, [q.id for q in chosen]


def _stratified_sample(questions: Sequence[ExamQuestion], size: int,
                       rng: random.Random) -> list[ExamQuestion]:
    """Stage 1: choose `size` distinct questions, spread over the bank.

    The spread that matters is across *sources* — the word, grammar topic or
    reading passage a question was built from — because that is what stops a
    paper asking four questions about one word. So the draw walks the bank in
    a random order and takes a question only if its (category, source) has not
    been used yet, then tops up at random if that was too strict to fill the
    paper.

    It deliberately does NOT round-robin across categories. An earlier version
    did, and it was unfair: EnglishPath's A1 bank holds 125 vocabulary
    questions but only 8 reading ones, so giving every category an equal share
    of 40 put all 8 reading questions — and nearly all 9 usage questions — on
    every single paper. Seventeen of forty questions were effectively fixed,
    and a candidate could have learned them. Walking a shuffled bank instead
    makes each category appear in proportion to its real weight, which both
    reflects the curriculum honestly and keeps every question unpredictable.

    `taken` is a set of ids, which is what makes a duplicate impossible by
    construction rather than by a check afterwards.
    """
    order = list(questions)
    rng.shuffle(order)

    chosen: list[ExamQuestion] = []
    taken: set[int] = set()
    used_sources: set[str] = set()

    # First pass: at most one question per (category, source).
    for question in order:
        if len(chosen) >= size:
            break
        key = f"{question.category}:{question.source}"
        if question.source and key in used_sources:
            continue
        chosen.append(question)
        taken.add(question.id)
        if question.source:
            used_sources.add(key)

    # Second pass: a bank dominated by a few sources cannot fill a paper under
    # that rule, so the remainder is taken at random.
    if len(chosen) < size:
        for question in order:
            if len(chosen) >= size:
                break
            if question.id in taken:
                continue
            chosen.append(question)
            taken.add(question.id)

    return chosen


# ---------------------------------------------------------------------------
# marking
# ---------------------------------------------------------------------------
def snapshot(db: Session, attempt: ExamAttempt) -> list[dict[str, Any]]:
    """The paper exactly as it was sat, for storing on the attempt.

    Taken when the paper is marked, not when it is drawn: while a paper is open
    an editor's correction should still reach the learner, but once it is handed
    in the paper becomes a record and must stop moving.
    """
    by_id = {
        q.id: q for q in db.scalars(
            select(ExamQuestion).where(ExamQuestion.id.in_(attempt.question_ids or []))
        )
    }
    out: list[dict[str, Any]] = []
    for qid in attempt.question_ids or []:
        question = by_id.get(qid)
        if question is None:
            # Deleted between the draw and the submission. Recorded as a gap so
            # the paper still has 40 entries and the numbering does not shift.
            out.append({"id": qid, "qid": "", "kind": "", "category": "", "level": "",
                        "passage": "", "prompt": "", "options": [],
                        "answer_index": None, "explanation": "", "missing": True})
            continue
        out.append({
            "id": question.id, "qid": question.qid, "kind": question.kind,
            "category": question.category, "level": question.level,
            "passage": question.passage or "", "prompt": question.prompt,
            "options": list(question.options or ()),
            "answer_index": question.answer_index,
            "explanation": question.explanation or "",
        })
    return out


def mark(db: Session, attempt: ExamAttempt) -> dict[str, int]:
    """Grade a submitted attempt from the bank and write the result.

    Reads the questions by the ids stored on the attempt, so a client that
    invents a question id, edits an option, or replays another learner's
    answers changes nothing: only `choice_index` is taken from the request,
    and only for questions that are on this attempt's paper.
    """
    questions = {
        q.id: q for q in db.scalars(
            select(ExamQuestion).where(ExamQuestion.id.in_(attempt.question_ids or []))
        )
    }
    responses = {
        r.question_id: r for r in db.scalars(
            select(ExamResponse).where(ExamResponse.attempt_id == attempt.id)
        )
    }

    correct = incorrect = unanswered = 0
    for qid in attempt.question_ids or []:
        question = questions.get(qid)
        response = responses.get(qid)
        if question is None:
            # The question was deleted after the paper was drawn. It cannot be
            # marked either way, so it counts as unanswered rather than wrong:
            # the learner is not penalised for an editor's change.
            unanswered += 1
            continue
        if response is None or response.choice_index is None:
            unanswered += 1
            continue
        response.is_correct = response.choice_index == question.answer_index
        if response.is_correct:
            correct += 1
        else:
            incorrect += 1

    total = len(attempt.question_ids or []) or 1
    attempt.score = correct
    attempt.percentage = round(correct * 100 / total)
    # The pass decision is made on the exact ratio, not on the rounded
    # percentage that is displayed. They agree at the defaults (24 of 40 is
    # 60% either way), but rounding a borderline score before comparing it
    # would let a paper that is genuinely below the pass mark round up to it —
    # and Python rounds halves to even, so it would not even do so
    # consistently. A pass should not depend on how the number is printed.
    attempt.passed = correct * 100 >= attempt.pass_mark * total
    return {"correct": correct, "incorrect": incorrect, "unanswered": unanswered}


def is_expired(attempt: ExamAttempt) -> bool:
    """Past its server-side deadline, allowing the configured grace period."""
    if attempt.expires_at is None:
        return False
    deadline = attempt.expires_at
    if deadline.tzinfo is None:
        import datetime as dt
        deadline = deadline.replace(tzinfo=dt.timezone.utc)
    return utcnow().timestamp() > deadline.timestamp() + settings.EXAM_GRACE_S


def seconds_left(attempt: ExamAttempt) -> Optional[int]:
    """Seconds remaining by the server's clock, or None when untimed.

    The browser counts down for display, but this is the number that decides
    whether a submission is accepted, so a learner who pauses their own
    JavaScript timer gains nothing.
    """
    if attempt.expires_at is None:
        return None
    deadline = attempt.expires_at
    if deadline.tzinfo is None:
        import datetime as dt
        deadline = deadline.replace(tzinfo=dt.timezone.utc)
    return max(0, int(deadline.timestamp() - utcnow().timestamp()))


def summarise(db: Session, attempt: ExamAttempt) -> dict[str, int]:
    """Correct / incorrect / unanswered for an attempt.

    For a finished attempt this reads the `is_correct` flag written when the
    paper was marked, NOT the live bank. Recomputing against the bank would
    make an old result drift whenever an editor corrected a question — the
    stored score would say one thing and the breakdown beside it another.

    While an attempt is still open there is nothing marked yet, so everything
    answered simply counts as answered.
    """
    responses = {
        r.question_id: r for r in db.scalars(
            select(ExamResponse).where(ExamResponse.attempt_id == attempt.id)
        )
    }
    finished = attempt.status in ("submitted", "expired")
    correct = incorrect = unanswered = 0
    for qid in attempt.question_ids or []:
        response = responses.get(qid)
        if response is None or response.choice_index is None:
            unanswered += 1
        elif not finished:
            # Unmarked: counted as answered, and deliberately not as correct.
            incorrect += 1
        elif response.is_correct:
            correct += 1
        else:
            incorrect += 1
    return {"correct": correct, "incorrect": incorrect, "unanswered": unanswered}


def iter_sources(questions: Iterable[ExamQuestion]) -> set[str]:
    return {q.source for q in questions if q.source}
