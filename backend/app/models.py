# -*- coding: utf-8 -*-
"""Database schema.

OS Academy is open: there are no accounts, no sign-in and no enrollments.
Lessons run entirely in the browser and keep their progress there. The
database holds only what has to stay on the server: the examinations.

Design notes worth stating, because they are decisions rather than defaults:

* Who sat a paper is an anonymous **learner key**: a random value the browser
  generates once and keeps in its own storage (src/shared/api/learner.ts). The
  server never stores the key itself, only its SHA-256 (`learner_key`), so a
  copy of the database cannot be used to read or answer anyone's paper. The
  key names a browser, not a person: no name, address, account or IP address
  is ever stored with it.
* Reveals live in their own table rather than a flag on Answer, because a
  student can reveal a question's output and then never answer it — the two
  events are independent and both matter to the score.
* Answers are unique per (paper, question): a paper is a single sitting and
  a question in it is answered once. Re-answering is refused by the API.
* The language sites' graded examinations live in exam_questions,
  exam_attempts and exam_responses. They are deliberately separate from
  AIGoPath's papers/answers: a Paper is a practice sitting with immediate
  feedback, an ExamAttempt is an assessment with a deadline, a pass mark and
  no feedback until it is submitted.
* Revision 0016 removed the account, enrollment, commerce, email and progress
  tables. Nothing here refers to them.
"""
from __future__ import annotations

import datetime as dt
from typing import Optional

from sqlalchemy import (
    BigInteger, Boolean, CheckConstraint, DateTime, ForeignKey, Index, Integer, JSON, String, Text,
    UniqueConstraint, text,
)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


def utcnow() -> dt.datetime:
    return dt.datetime.now(dt.timezone.utc)


class Base(DeclarativeBase):
    pass


# The stored form of a learner key: SHA-256, hex (deps.get_learner).
LEARNER_KEY_LENGTH = 64


def _code(seed: int) -> str:
    """A six-character code for a paper, shown to the learner."""
    n, digits, out = seed & 0xFFFFFFFF, "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ", ""
    while n:
        n, r = divmod(n, 36)
        out = digits[r] + out
    return (out or "0").rjust(6, "0")[-6:]


class Paper(Base):
    """One Exam Hall sitting: 30 question ids drawn from the bank, easy to hard."""
    __tablename__ = "papers"
    __table_args__ = (
        # "This browser's current paper" is the query every Exam Hall request makes.
        Index("ix_papers_learner_active", "learner_key", "is_active"),
        Index("ix_papers_created_at", "created_at"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    learner_key: Mapped[str] = mapped_column(String(LEARNER_KEY_LENGTH))
    # 32 random bits (secrets.randbits(32)) reach 4,294,967,295, past a signed
    # 32-bit INTEGER's 2,147,483,647. SQLite stores any integer, so this never
    # showed in development; PostgreSQL rejected about half of all draws.
    seed: Mapped[int] = mapped_column(BigInteger)
    question_ids: Mapped[list] = mapped_column(JSON)
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    completed_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    # Exactly one paper per learner is current; older ones are kept for the
    # learner's lifetime figures.
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

    answers: Mapped[list["Answer"]] = relationship(
        back_populates="paper", cascade="all, delete-orphan")
    reveals: Mapped[list["Reveal"]] = relationship(
        back_populates="paper", cascade="all, delete-orphan")

    @property
    def code(self) -> str:
        """The human-readable paper code, matching what the sidebar shows."""
        return _code(self.seed)


class Answer(Base):
    __tablename__ = "answers"
    __table_args__ = (UniqueConstraint("paper_id", "question_id", name="uq_answer_paper_question"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    paper_id: Mapped[int] = mapped_column(ForeignKey("papers.id", ondelete="CASCADE"), index=True)
    # The same learner as the paper's, kept here so lifetime figures need no join.
    learner_key: Mapped[str] = mapped_column(String(LEARNER_KEY_LENGTH), index=True)
    question_id: Mapped[int] = mapped_column(Integer, index=True)
    choice_index: Mapped[int] = mapped_column(Integer)
    is_correct: Mapped[bool] = mapped_column(Boolean)
    answered_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    # Milliseconds between the question being served and the answer landing.
    elapsed_ms: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)

    paper: Mapped[Paper] = relationship(back_populates="answers")


class Reveal(Base):
    """The student unsealed the interpreter before answering. Costs the point."""
    __tablename__ = "reveals"
    __table_args__ = (UniqueConstraint("paper_id", "question_id", name="uq_reveal_paper_question"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    paper_id: Mapped[int] = mapped_column(ForeignKey("papers.id", ondelete="CASCADE"), index=True)
    learner_key: Mapped[str] = mapped_column(String(LEARNER_KEY_LENGTH), index=True)
    question_id: Mapped[int] = mapped_column(Integer, index=True)
    revealed_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)

    paper: Mapped[Paper] = relationship(back_populates="reveals")


class ExamQuestion(Base):
    """One question in a language site's graded examination bank.

    Separate from AIGoPath's `questions.json` bank on purpose. That one is a
    practice hall: one live paper, immediate feedback, a reveal that costs a
    point. This is an assessment: a fixed-length paper, no feedback until it
    is submitted, a pass mark and a permanent record.

    The answer key lives in `answer_index` and `explanation` and is NEVER
    serialised towards a browser before the attempt is submitted — see
    exambank.public_question(), which is the only sanctioned way out.

    `qid` is the stable human-readable identity (TR-A1-001). The integer `id`
    is what attempts store, so renaming a bank cannot silently repoint a
    sat paper at a different question.
    """
    __tablename__ = "exam_questions"
    __table_args__ = (
        UniqueConstraint("site", "qid", name="uq_exam_question_site_qid"),
        # Every draw filters on exactly these three columns.
        Index("ix_exam_questions_pool", "site", "level", "is_active"),
        CheckConstraint("answer_index >= 0", name="ck_exam_questions_answer_index"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    site: Mapped[str] = mapped_column(String(16), index=True)      # turkish | kurdish | english
    qid: Mapped[str] = mapped_column(String(32))                   # TR-A1-001
    level: Mapped[str] = mapped_column(String(8), index=True)      # a1 … c1plus
    kind: Mapped[str] = mapped_column(String(32))                  # mcq flavour, see exambank.KINDS
    category: Mapped[str] = mapped_column(String(48), default="")  # vocabulary | grammar | reading | …
    difficulty: Mapped[str] = mapped_column(String(16), default="core")

    prompt: Mapped[str] = mapped_column(Text)
    # Supporting text shown above the prompt: a sentence, a short passage.
    passage: Mapped[str] = mapped_column(Text, default="")
    options: Mapped[list] = mapped_column(JSON)
    answer_index: Mapped[int] = mapped_column(Integer)
    explanation: Mapped[str] = mapped_column(Text, default="")

    # Where this question came from (word id, grammar topic id, …). Lets the
    # draw avoid asking four questions about one word, and lets an editor
    # trace a question back to the curriculum it tests.
    source: Mapped[str] = mapped_column(String(64), default="", index=True)
    meta: Mapped[dict] = mapped_column(JSON, default=dict)

    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class ExamAttempt(Base):
    """One sitting of one level's examination by one learner (one browser).

    `question_ids` is the paper in presentation order: selection and shuffle
    both happen server-side, once, here. The client is never told the order
    to use, so it cannot reorder or re-roll its own paper.
    """
    __tablename__ = "exam_attempts"
    __table_args__ = (
        # At most one live paper per learner per site, enforced by the
        # database. The API already returns the live paper instead of drawing a
        # second one, but two "start" requests arriving in the same instant
        # would both see "no live paper" and both insert; this index makes the
        # second insert fail, and the API answers it with the first paper.
        Index("uq_exam_attempts_one_live", "learner_key", "site", unique=True,
              sqlite_where=text("status = 'in_progress'"),
              postgresql_where=text("status = 'in_progress'")),
        # The learner's own queries: the live paper, and history newest first.
        Index("ix_exam_attempts_history", "learner_key", "site", "status", "started_at"),
        # Newest first, and the pruning of old anonymous attempts.
        Index("ix_exam_attempts_started_at", "started_at"),
        CheckConstraint("status IN ('in_progress', 'submitted', 'expired')",
                        name="ck_exam_attempts_status"),
        CheckConstraint("percentage >= 0 AND percentage <= 100",
                        name="ck_exam_attempts_percentage"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    learner_key: Mapped[str] = mapped_column(String(LEARNER_KEY_LENGTH))
    site: Mapped[str] = mapped_column(String(16), index=True)
    level: Mapped[str] = mapped_column(String(8), index=True)

    # 32 random bits (secrets.randbits(32)) reach 4,294,967,295, past a signed
    # 32-bit INTEGER's 2,147,483,647. SQLite stores any integer, so this never
    # showed in development; PostgreSQL rejected about half of all draws.
    seed: Mapped[int] = mapped_column(BigInteger)
    question_ids: Mapped[list] = mapped_column(JSON)

    started_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    # Deadline computed at the server when the attempt is created. The client
    # counts down for display only; expiry is decided against this.
    expires_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    submitted_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    # When the learner last saved an answer or a flag. Distinguishes a paper
    # being worked on from one abandoned in a closed tab.
    last_activity_at: Mapped[Optional[dt.datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True)

    # in_progress | submitted | expired
    status: Mapped[str] = mapped_column(String(16), default="in_progress", index=True)
    # The paper as it was actually sat, written once when the attempt is marked:
    # one entry per question with the prompt, passage, options, answer index and
    # explanation exactly as the learner saw them.
    #
    # Without this, reviewing an old paper reads the live bank, so an editor
    # correcting a question afterwards would silently rewrite history — the
    # learner's stored choice index would point at a different option and the
    # review would show a question they never sat. The score was always safe
    # (it is stored), but a result nobody can review is not much of a record.
    #
    # Empty for attempts still in progress: they are rendered from the live
    # bank, so a typo fixed mid-paper reaches the learner.
    paper: Mapped[list] = mapped_column(JSON, default=list)
    score: Mapped[int] = mapped_column(Integer, default=0)
    percentage: Mapped[int] = mapped_column(Integer, default=0)
    passed: Mapped[bool] = mapped_column(Boolean, default=False)
    time_limit_s: Mapped[int] = mapped_column(Integer, default=0)
    pass_mark: Mapped[int] = mapped_column(Integer, default=60)

    responses: Mapped[list["ExamResponse"]] = relationship(
        back_populates="attempt", cascade="all, delete-orphan")

    @property
    def code(self) -> str:
        """Human-readable attempt code, shown on the result page."""
        return _code(self.seed)


class ExamResponse(Base):
    """A learner's selected option for one question of one attempt.

    Marked at submission from the bank, never from anything the client sends:
    the request carries a choice index and nothing else.
    """
    __tablename__ = "exam_responses"
    __table_args__ = (
        # Also the index for every lookup of an attempt's responses (its
        # leading column), which is why attempt_id carries no index of its own.
        UniqueConstraint("attempt_id", "question_id", name="uq_exam_response_attempt_question"),
        CheckConstraint("choice_index IS NULL OR choice_index >= 0",
                        name="ck_exam_responses_choice_index"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    attempt_id: Mapped[int] = mapped_column(
        ForeignKey("exam_attempts.id", ondelete="CASCADE"))
    # Deliberately not a foreign key: a question can be retired or edited after
    # a paper was sat, and the paper's own snapshot is the record of it.
    question_id: Mapped[int] = mapped_column(Integer)
    choice_index: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    is_correct: Mapped[bool] = mapped_column(Boolean, default=False)
    flagged: Mapped[bool] = mapped_column(Boolean, default=False)
    answered_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)

    attempt: Mapped[ExamAttempt] = relationship(back_populates="responses")


class ServiceStatus(Base):
    """The last result of each operational check, for `manage.py health`.

    Today that is the Cloudflare Worker check (health.probe_cloudflare): the
    AI Tutor and the Kurdish speech relay must accept the academy's domain.
    """
    __tablename__ = "service_status"

    key: Mapped[str] = mapped_column(String(64), primary_key=True)
    ok: Mapped[bool] = mapped_column(Boolean, default=False)
    last_run_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    last_ok_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    last_error: Mapped[str] = mapped_column(Text, default="")
    detail: Mapped[dict] = mapped_column(JSON, default=dict)
