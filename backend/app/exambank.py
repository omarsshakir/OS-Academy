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

    Round-robins across categories, and within a category prefers questions
    with distinct `source` values, so one word cannot supply four questions
    while a grammar topic supplies none. `taken` is a set of ids, which is
    what makes duplicate selection impossible by construction rather than by
    a later check.
    """
    by_category: dict[str, list[ExamQuestion]] = {}
    for question in questions:
        by_category.setdefault(question.category or "other", []).append(question)

    # Shuffle the categories and their contents so neither the category order
    # nor the within-category order is stable between attempts.
    buckets = list(by_category.values())
    rng.shuffle(buckets)
    for bucket in buckets:
        rng.shuffle(bucket)

    chosen: list[ExamQuestion] = []
    taken: set[int] = set()
    used_sources: set[str] = set()

    # First pass: one question per (category, source), round-robin across
    # categories. This is the pass that produces a balanced paper.
    exhausted = False
    while len(chosen) < size and not exhausted:
        exhausted = True
        for bucket in buckets:
            if len(chosen) >= size:
                break
            for question in bucket:
                if question.id in taken:
                    continue
                key = f"{question.category}:{question.source}"
                if question.source and key in used_sources:
                    continue
                chosen.append(question)
                taken.add(question.id)
                if question.source:
                    used_sources.add(key)
                exhausted = False
                break

    # Second pass: if spreading could not fill the paper (a small bank, or one
    # dominated by a few sources), top up at random from whatever is left.
    if len(chosen) < size:
        rest = [q for q in questions if q.id not in taken]
        rng.shuffle(rest)
        for question in rest:
            if len(chosen) >= size:
                break
            chosen.append(question)
            taken.add(question.id)

    return chosen


# ---------------------------------------------------------------------------
# marking
# ---------------------------------------------------------------------------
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
    attempt.passed = attempt.percentage >= attempt.pass_mark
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
    """Correct / incorrect / unanswered for an already-marked attempt."""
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
        response = responses.get(qid)
        if response is None or response.choice_index is None:
            unanswered += 1
        elif qid in questions and response.choice_index == questions[qid].answer_index:
            correct += 1
        else:
            incorrect += 1
    return {"correct": correct, "incorrect": incorrect, "unanswered": unanswered}


def iter_sources(questions: Iterable[ExamQuestion]) -> set[str]:
    return {q.source for q in questions if q.source}
