# -*- coding: utf-8 -*-
"""Database schema.

Design notes worth stating, because they are decisions rather than defaults:

* Accounts belong to one site: programming (AIGoPath), turkish (TurkishPath)
  or kurdish (KurdishPath). The same address can hold separate accounts, with
  separate passwords, on different sites.
* Emails are stored lowercased in `email` and compared on that column, so
  "Hakar1995@..." and "hakar1995@..." are the same account on a site. The form
  the user typed is kept in `email_display` for the admin panel.
* A password is never stored, only an argon2id hash.
* Reveals live in their own table rather than a flag on Answer, because a
  student can reveal a question's output and then never answer it — the two
  events are independent and both matter to the score.
* Answers are unique per (paper, question): a paper is a single sitting and
  a question in it is answered once. Re-answering is refused by the API.
* Deleting a user cascades to their papers, answers and saved progress; the
  audit log deliberately does NOT cascade, so the record of an admin action
  survives the removal of its target.
* Saved progress is one row per (user, platform). Programming, Turkish and
  Kurdish progress never share a row, so one platform cannot overwrite
  another's.
* The language sites' graded examinations live in exam_questions,
  exam_attempts and exam_responses. They are deliberately separate from
  AIGoPath's papers/answers: a Paper is a practice sitting with immediate
  feedback, an ExamAttempt is an assessment with a deadline, a pass mark and
  no feedback until it is submitted.
"""
from __future__ import annotations

import datetime as dt
from typing import Optional

from sqlalchemy import (
    BigInteger, Boolean, CheckConstraint, DateTime, ForeignKey, Index, Integer, JSON, String, Text,
    UniqueConstraint, func, text,
)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


def utcnow() -> dt.datetime:
    return dt.datetime.now(dt.timezone.utc)


class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"
    __table_args__ = (UniqueConstraint("site", "email", name="uq_users_site_email"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    # programming | turkish | kurdish — or "all" for an administrator, whose
    # account is academy-wide and opens every site (see config.ADMIN_SITE).
    site: Mapped[str] = mapped_column(String(16), default="programming", index=True)
    email: Mapped[str] = mapped_column(String(255), index=True)
    email_display: Mapped[str] = mapped_column(String(255))
    full_name: Mapped[str] = mapped_column(String(120), default="")
    role: Mapped[str] = mapped_column(String(16), default="student")   # admin | student
    password_hash: Mapped[str] = mapped_column(Text)

    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    must_change_password: Mapped[bool] = mapped_column(Boolean, default=False)

    failed_attempts: Mapped[int] = mapped_column(Integer, default=0)
    locked_until: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)

    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    last_login_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)

    papers: Mapped[list["Paper"]] = relationship(
        back_populates="user", cascade="all, delete-orphan")
    answers: Mapped[list["Answer"]] = relationship(
        back_populates="user", cascade="all, delete-orphan")
    reveals: Mapped[list["Reveal"]] = relationship(
        back_populates="user", cascade="all, delete-orphan")
    tokens: Mapped[list["RefreshToken"]] = relationship(
        back_populates="user", cascade="all, delete-orphan")
    progress: Mapped[list["PlatformProgress"]] = relationship(
        back_populates="user", cascade="all, delete-orphan")
    exam_attempts: Mapped[list["ExamAttempt"]] = relationship(
        back_populates="user", cascade="all, delete-orphan")

    @property
    def is_admin(self) -> bool:
        return self.role == "admin"

    @property
    def is_global(self) -> bool:
        """An academy-wide account: every administrator, and only those."""
        return self.site == "all"

    def can_open(self, site: str) -> bool:
        """True when this account opens that learning site."""
        return self.site in (site, "all")

    @property
    def is_locked(self) -> bool:
        if self.locked_until is None:
            return False
        locked_until = self.locked_until
        if locked_until.tzinfo is None:
            locked_until = locked_until.replace(tzinfo=dt.timezone.utc)
        return locked_until > utcnow()


class Paper(Base):
    """One sitting: 30 question ids drawn from the bank, ordered easy to hard."""
    __tablename__ = "papers"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    # 32 random bits (secrets.randbits(32)) reach 4,294,967,295, past a signed
    # 32-bit INTEGER's 2,147,483,647. SQLite stores any integer, so this never
    # showed in development; PostgreSQL rejected about half of all draws.
    seed: Mapped[int] = mapped_column(BigInteger)
    question_ids: Mapped[list] = mapped_column(JSON)
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    completed_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    # Exactly one paper per user is current; older ones are kept for history.
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, index=True)

    user: Mapped[User] = relationship(back_populates="papers")
    answers: Mapped[list["Answer"]] = relationship(
        back_populates="paper", cascade="all, delete-orphan")
    reveals: Mapped[list["Reveal"]] = relationship(
        back_populates="paper", cascade="all, delete-orphan")

    @property
    def code(self) -> str:
        """The human-readable paper code, matching what the sidebar shows."""
        n, digits, out = self.seed & 0xFFFFFFFF, "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ", ""
        while n:
            n, r = divmod(n, 36)
            out = digits[r] + out
        return (out or "0").rjust(6, "0")[-6:]


class Answer(Base):
    __tablename__ = "answers"
    __table_args__ = (UniqueConstraint("paper_id", "question_id", name="uq_answer_paper_question"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    paper_id: Mapped[int] = mapped_column(ForeignKey("papers.id", ondelete="CASCADE"), index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    question_id: Mapped[int] = mapped_column(Integer, index=True)
    choice_index: Mapped[int] = mapped_column(Integer)
    is_correct: Mapped[bool] = mapped_column(Boolean)
    answered_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    # Milliseconds between the question being served and the answer landing.
    elapsed_ms: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)

    paper: Mapped[Paper] = relationship(back_populates="answers")
    user: Mapped[User] = relationship(back_populates="answers")


class Reveal(Base):
    """The student unsealed the interpreter before answering. Costs the point."""
    __tablename__ = "reveals"
    __table_args__ = (UniqueConstraint("paper_id", "question_id", name="uq_reveal_paper_question"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    paper_id: Mapped[int] = mapped_column(ForeignKey("papers.id", ondelete="CASCADE"), index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    question_id: Mapped[int] = mapped_column(Integer, index=True)
    revealed_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)

    paper: Mapped[Paper] = relationship(back_populates="reveals")
    user: Mapped[User] = relationship(back_populates="reveals")


class RefreshToken(Base):
    """Opaque refresh tokens, stored only as a hash and rotated on every use."""
    __tablename__ = "refresh_tokens"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    token_hash: Mapped[str] = mapped_column(String(128), unique=True, index=True)
    expires_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    revoked_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    user_agent: Mapped[str] = mapped_column(String(255), default="")
    ip: Mapped[str] = mapped_column(String(64), default="")

    user: Mapped[User] = relationship(back_populates="tokens")


class PlatformProgress(Base):
    """One learning platform's saved progress for one account.

    `data` holds the platform's own browser-storage keys exactly as the
    platform wrote them (see routers/progress.py for which keys each platform
    may store). `revision` increases on every save; it is how two devices
    notice that the other has saved in the meantime.
    """
    __tablename__ = "platform_progress"
    __table_args__ = (UniqueConstraint("user_id", "platform", name="uq_progress_user_platform"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    platform: Mapped[str] = mapped_column(String(16))          # programming | turkish | kurdish
    data: Mapped[dict] = mapped_column(JSON, default=dict)
    revision: Mapped[int] = mapped_column(Integer, default=0)
    size_bytes: Mapped[int] = mapped_column(Integer, default=0)
    updated_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)

    user: Mapped[User] = relationship(back_populates="progress")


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
    """One sitting of one level's examination by one learner.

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
        Index("uq_exam_attempts_one_live", "user_id", "site", unique=True,
              sqlite_where=text("status = 'in_progress'"),
              postgresql_where=text("status = 'in_progress'")),
        # The learner's own queries: the live paper, and history newest first.
        Index("ix_exam_attempts_history", "user_id", "site", "status", "started_at"),
        # The administrators' list of recent sittings, newest first.
        Index("ix_exam_attempts_started_at", "started_at"),
        CheckConstraint("status IN ('in_progress', 'submitted', 'expired')",
                        name="ck_exam_attempts_status"),
        CheckConstraint("percentage >= 0 AND percentage <= 100",
                        name="ck_exam_attempts_percentage"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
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
    # Empty for attempts still in progress (they are rendered from the live
    # bank, so a typo fixed mid-paper reaches the learner) and for attempts
    # submitted before this column existed, which fall back to a live read.
    paper: Mapped[list] = mapped_column(JSON, default=list)
    score: Mapped[int] = mapped_column(Integer, default=0)
    percentage: Mapped[int] = mapped_column(Integer, default=0)
    passed: Mapped[bool] = mapped_column(Boolean, default=False)
    time_limit_s: Mapped[int] = mapped_column(Integer, default=0)
    pass_mark: Mapped[int] = mapped_column(Integer, default=60)

    user: Mapped[User] = relationship(back_populates="exam_attempts")
    responses: Mapped[list["ExamResponse"]] = relationship(
        back_populates="attempt", cascade="all, delete-orphan")

    @property
    def code(self) -> str:
        """Human-readable attempt code, shown on the result page."""
        n, digits, out = self.seed & 0xFFFFFFFF, "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ", ""
        while n:
            n, r = divmod(n, 36)
            out = digits[r] + out
        return (out or "0").rjust(6, "0")[-6:]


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


class AuditLog(Base):
    """Who did what to whom. Survives deletion of the target on purpose."""
    __tablename__ = "audit_log"

    id: Mapped[int] = mapped_column(primary_key=True)
    site: Mapped[str] = mapped_column(String(16), default="programming", index=True)
    actor_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    actor_email: Mapped[str] = mapped_column(String(255), default="")
    action: Mapped[str] = mapped_column(String(64), index=True)
    target_email: Mapped[str] = mapped_column(String(255), default="")
    detail: Mapped[dict] = mapped_column(JSON, default=dict)
    ip: Mapped[str] = mapped_column(String(64), default="")
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow, index=True)
