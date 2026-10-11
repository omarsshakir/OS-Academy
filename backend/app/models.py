# -*- coding: utf-8 -*-
"""Database schema.

Design notes worth stating, because they are decisions rather than defaults:

* Accounts are academy-wide: one account per person, stored with site "all",
  whatever courses they take. Which courses open is decided by enrollments
  (CourseEnrollment), never by the account. Until migration 0005 a learner's
  account belonged to one site and the same address could hold a separate
  account on each; 0005 merged those. An address shared with an administrator
  was left as it was, so the code still reads a site-bound account correctly.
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


# Whether an administrator has let an account in. "approved" is the only value
# that opens protected content; the application never sets it by itself.
APPROVAL_STATES = ("pending", "approved", "rejected", "suspended")


class User(Base):
    __tablename__ = "users"
    __table_args__ = (
        UniqueConstraint("site", "email", name="uq_users_site_email"),
        CheckConstraint(
            "approval_status IN (" + ", ".join(f"'{s}'" for s in APPROVAL_STATES) + ")",
            name="ck_users_approval_status"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    # "all" for every account since migration 0005 (config.ACADEMY_SITE): one
    # account for the whole academy. A site name only for an account 0005 had
    # to leave where it was (see its docstring).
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

    # How the account came to exist: "admin" (the accounts console,
    # manage.py, the seeder — every account from before self-service sign-up)
    # or "self" (the learner's own sign-up page).
    signup_source: Mapped[str] = mapped_column(String(16), default="admin",
                                               server_default="admin")
    # Set when the learner follows the link in their verification email. Left
    # empty for accounts an administrator created: nobody verified those
    # addresses, and the column does not pretend otherwise.
    email_verified_at: Mapped[Optional[dt.datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True)
    # When a self-registered learner accepted the terms on the sign-up page.
    terms_accepted_at: Mapped[Optional[dt.datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True)
    # An administrator's note about the account: why it exists, who asked for
    # it. Never shown to the learner and never part of a learner response.
    admin_note: Mapped[str] = mapped_column(String(2000), default="", server_default="")
    # Whether an administrator has let this account in. This is the gate for
    # every protected route: a learner who is not "approved" is authenticated
    # but holds nothing, whatever the browser believes. Administrators are
    # exempt — their privileges never depend on learner approval.
    #
    # Nothing a learner can send changes this field: it is written only by the
    # administrator routes, and every change is recorded in the audit log.
    approval_status: Mapped[str] = mapped_column(
        String(16), default="pending", server_default="pending", index=True)
    approval_decided_at: Mapped[Optional[dt.datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True)
    # The administrator who decided, by email, for the audit trail. A plain
    # string rather than a foreign key so removing an old administrator never
    # rewrites the history of decisions they made.
    approval_decided_by: Mapped[str] = mapped_column(String(255), default="", server_default="")
    # The administrator's own note. Shown to administrators, never to the learner.
    approval_note: Mapped[str] = mapped_column(String(500), default="", server_default="")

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
        """An academy-wide account: every administrator and, since 0005, every learner."""
        return self.site == "all"

    def can_open(self, site: str) -> bool:
        """True when this account opens that learning site."""
        return self.site in (site, "all")

    @property
    def is_approved(self) -> bool:
        """Whether this account may reach protected content at all.

        An administrator always may: their privileges are granted by their
        role and never wait on learner approval. Everyone else needs an
        administrator to have approved them.
        """
        return self.is_admin or self.approval_status == "approved"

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


class AccountToken(Base):
    """A one-time link sent by email: verify an address, or reset a password.

    Only a SHA-256 of the token is stored, like refresh tokens, so a copy of
    the database cannot be used to take over an account. A token is spent by
    a conditional update, so it works once even if two requests race.
    """
    __tablename__ = "account_tokens"
    __table_args__ = (
        CheckConstraint("purpose IN ('verify_email', 'reset_password')",
                        name="ck_account_tokens_purpose"),
        UniqueConstraint("token_hash", name="uq_account_tokens_token_hash"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    purpose: Mapped[str] = mapped_column(String(24))
    token_hash: Mapped[str] = mapped_column(String(128))
    # The address the link was sent to: a verification proves THAT address.
    email: Mapped[str] = mapped_column(String(255))
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    expires_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True))
    used_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)


class EmailOutbox(Base):
    """Email waiting to be sent, and the record of what was.

    Requests never talk to the mail server: they queue a row here and the
    worker sends it, retrying a mail server that is down. A body that carried
    a one-time link is blanked once the message has gone (or finally failed),
    so the table does not keep usable reset links around.
    """
    __tablename__ = "email_outbox"
    __table_args__ = (
        Index("ix_email_outbox_due", "status", "next_attempt_at"),
        CheckConstraint("status IN ('pending', 'sending', 'sent', 'failed')",
                        name="ck_email_outbox_status"),
        UniqueConstraint("dedupe_key", name="uq_email_outbox_dedupe_key"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    # One message per event: a payment confirmed twice still sends one email.
    dedupe_key: Mapped[Optional[str]] = mapped_column(String(128), nullable=True)
    kind: Mapped[str] = mapped_column(String(48))
    to_address: Mapped[str] = mapped_column(String(255))
    subject: Mapped[str] = mapped_column(String(255))
    body_text: Mapped[str] = mapped_column(Text, default="")
    body_html: Mapped[str] = mapped_column(Text, default="")
    sensitive: Mapped[bool] = mapped_column(Boolean, default=False)
    status: Mapped[str] = mapped_column(String(16), default="pending")
    attempts: Mapped[int] = mapped_column(Integer, default=0)
    last_error: Mapped[str] = mapped_column(String(255), default="")
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    next_attempt_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    claimed_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    sent_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)


class ServiceStatus(Base):
    """The last run of each background job, for the administrators' dashboard.

    One row per job: sending email, and the hourly Cloudflare Worker check
    sending, reconciliation. "When did this last work, and what went wrong
    since" is the question an operator asks first.
    """
    __tablename__ = "service_status"

    key: Mapped[str] = mapped_column(String(64), primary_key=True)
    ok: Mapped[bool] = mapped_column(Boolean, default=False)
    last_run_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    last_ok_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    last_error: Mapped[str] = mapped_column(Text, default="")
    detail: Mapped[dict] = mapped_column(JSON, default=dict)


# --------------------------------------------------------------------------
# commerce: products, enrollments and the ledger
# --------------------------------------------------------------------------
class Product(Base):
    """Something a learner can buy: one course, or several of them together.

    Products are rows, not code: nothing in the payment system names a course,
    so another product — or another bundle — is an INSERT, not a release.

    WHAT A PRODUCT OPENS is `courses`, through the product_courses join. An
    individual course product lists one; the Technology Complete Bundle lists
    six. `site` remains the learning environment the product belongs to, which
    is what the per-site session and the language examinations still key on;
    it is no longer what decides access, because one site now holds six
    separately purchasable courses.

    Prices are integer cents. The price a learner pays is copied onto their
    purchase when it is created, so changing a price never changes a checkout
    already made, and the browser's idea of the price is never consulted.
    """
    __tablename__ = "products"
    __table_args__ = (
        UniqueConstraint("slug", name="uq_products_slug"),
        CheckConstraint("price_cents > 0", name="ck_products_price_positive"),
        CheckConstraint("status IN ('active', 'inactive')", name="ck_products_status"),
        # Either a product is paid in one go (both zero) or its instalments
        # add up to exactly its price. A plan that does not sum to the price
        # would either overcharge or hand out access early.
        CheckConstraint("(installment_cents = 0 AND installments = 0) OR "
                        "(installment_cents > 0 AND installments > 1 AND "
                        " installment_cents * installments = price_cents)",
                        name="ck_products_installments_sum"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    slug: Mapped[str] = mapped_column(String(64))
    # The site this product opens (programming | turkish | kurdish | english).
    site: Mapped[str] = mapped_column(String(16), index=True)
    title: Mapped[str] = mapped_column(String(160))
    description: Mapped[str] = mapped_column(Text, default="")
    language: Mapped[str] = mapped_column(String(80), default="")
    level: Mapped[str] = mapped_column(String(80), default="")
    price_cents: Mapped[int] = mapped_column(Integer)
    currency: Mapped[str] = mapped_column(String(8), default="USD")
    # A product bought in equal instalments rather than in one payment.
    # installment_cents is what one payment asks for and installments is how
    # many are required; both 0 means the ordinary one-payment product, which
    # is every product except the technology bundle. The pair is what the
    # checkout prices a payment at, and what decides when access is due —
    # never the browser, and never a running total the learner can influence.
    installment_cents: Mapped[int] = mapped_column(Integer, default=0)
    installments: Mapped[int] = mapped_column(Integer, default=0)
    # active: can be bought. inactive: withdrawn from sale — buyers keep access.
    status: Mapped[str] = mapped_column(String(16), default="active")
    published: Mapped[bool] = mapped_column(Boolean, default=True)
    sort_order: Mapped[int] = mapped_column(Integer, default=0)
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class Course(Base):
    """A course a learner can study. The educational entity, not the price.

    A course is what the learner enters, what progress attaches to and what a
    guard checks. What it costs — and whether it is sold alone or inside a
    bundle — belongs to Product, which reaches courses through product_courses.
    The two are deliberately separate: the Technology Complete Bundle is a
    product with six courses, not a seventh course.

    `site` is the learning environment the course lives in, which is how its
    pages, chunks and data files are found. Six technology courses share the
    `programming` site and are still entitled independently.

    `segments` lists the URL segments and built asset-chunk prefixes that
    belong to this course, so the page guard can tell /programming/cyber-security
    from /programming/python-basics without the route table being compiled into
    the server. Empty for a course whose whole site is its own.

    status: 'available' (enrollable) or 'coming_soon' (announced, not sold).
    """
    __tablename__ = "courses"
    __table_args__ = (
        UniqueConstraint("slug", name="uq_courses_slug"),
        CheckConstraint("status IN ('available', 'coming_soon')", name="ck_courses_status"),
        Index("ix_courses_site", "site"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    slug: Mapped[str] = mapped_column(String(64))
    site: Mapped[str] = mapped_column(String(16))
    title: Mapped[str] = mapped_column(String(160))
    description: Mapped[str] = mapped_column(Text, default="")
    category: Mapped[str] = mapped_column(String(32), default="technology")
    status: Mapped[str] = mapped_column(String(16), default="available")
    # What this course costs on its own, whether or not anything sells it yet.
    #
    # A price is not a product. An announced course has an official price and
    # no product, so it still cannot be bought — the absence of a
    # product_courses row is what makes it unbuyable, and that is unchanged.
    # Keeping the price here is what lets the academy quote a bundle against
    # the sum of its courses without a figure being typed in twice.
    list_price_cents: Mapped[int] = mapped_column(Integer, default=0)
    segments: Mapped[list] = mapped_column(JSON, default=list)
    sort_order: Mapped[int] = mapped_column(Integer, default=0)
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class ProductCourse(Base):
    """Which courses a product opens. One row per (product, course).

    This is the whole of the bundle mechanism. An individual product has one
    row; the Technology Complete Bundle has six. Nothing anywhere else needs
    to know which is which, and a future bundle is six INSERTs.
    """
    __tablename__ = "product_courses"
    __table_args__ = (
        UniqueConstraint("product_id", "course_id", name="uq_product_courses"),
        Index("ix_product_courses_course", "course_id"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    product_id: Mapped[int] = mapped_column(ForeignKey("products.id", ondelete="CASCADE"), index=True)
    course_id: Mapped[int] = mapped_column(ForeignKey("courses.id", ondelete="CASCADE"))


class CourseWaitlist(Base):
    """A learner asking to be told when a course opens.

    Interest, not a purchase: it carries no money, no entitlement and no
    promise of a date. One row per (learner, course) — asking twice is the
    same as asking once, which is what the unique constraint is for.
    """
    __tablename__ = "course_waitlist"
    __table_args__ = (
        UniqueConstraint("user_id", "course_id", name="uq_course_waitlist_user_course"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    course_id: Mapped[int] = mapped_column(ForeignKey("courses.id", ondelete="CASCADE"), index=True)
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class CourseEnrollment(Base):
    """A learner's access to a product. The ONLY thing that opens a paid site.

    source:
      purchase       granted by a verified payment (purchase_id says which)
      admin_granted  granted by an administrator — including every learner who
                     had access before the commercial system existed, recorded
                     by migration 0004 with that reason
    status: active | revoked. One row per (learner, product); a revoked
    enrollment that is granted again is reactivated, never duplicated.

    `environment` is set for purchase-granted enrollments to the payment
    environment the purchase was made in; an enrollment from a TEST payment
    never opens a course while the server runs production payments.
    """
    __tablename__ = "course_enrollments"
    __table_args__ = (
        UniqueConstraint("user_id", "product_id", name="uq_course_enrollments_user_product"),
        CheckConstraint("source IN ('purchase', 'admin_granted')", name="ck_course_enrollments_source"),
        CheckConstraint("status IN ('active', 'revoked')", name="ck_course_enrollments_status"),
        Index("ix_course_enrollments_product", "product_id", "status"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    product_id: Mapped[int] = mapped_column(ForeignKey("products.id", ondelete="RESTRICT"))
    purchase_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("purchases.id", ondelete="SET NULL"), nullable=True)
    source: Mapped[str] = mapped_column(String(24))
    environment: Mapped[Optional[str]] = mapped_column(String(16), nullable=True)
    status: Mapped[str] = mapped_column(String(16), default="active")
    reason: Mapped[str] = mapped_column(Text, default="")
    granted_by_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    enrolled_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    revoked_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    updated_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class InstallmentPlan(Base):
    """A product being paid for in daily instalments, and how far along it is.

    The plan is a record of an obligation, not of money. It holds what was
    agreed — the total, the size of one payment, how many are required — and
    nothing about whether any of them arrived: that is asked of the charges,
    which are real purchases verified the ordinary way. Nothing here can mark
    itself paid.

    One plan per (learner, product). A learner who finishes a plan and is
    granted the courses cannot open a second one, because checkout refuses a
    product whose courses they already hold.
    """
    __tablename__ = "installment_plans"
    __table_args__ = (
        UniqueConstraint("user_id", "product_id", name="uq_installment_plans_user_product"),
        CheckConstraint("installment_cents > 0", name="ck_installment_plans_amount"),
        CheckConstraint("installments_required > 1", name="ck_installment_plans_count"),
        CheckConstraint("total_cents = installment_cents * installments_required",
                        name="ck_installment_plans_total"),
        CheckConstraint("status IN ('active', 'complete', 'cancelled')",
                        name="ck_installment_plans_status"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    product_id: Mapped[int] = mapped_column(ForeignKey("products.id", ondelete="RESTRICT"))
    # Copied from the product when the plan opens, so a later price change
    # never alters what an existing learner agreed to pay.
    # What is left to pay. The package price is this plus the credit below,
    # which is how the arithmetic a learner was shown stays reconstructable.
    total_cents: Mapped[int] = mapped_column(Integer)
    # What their earlier purchases were worth against this package, applied
    # once when the plan opened. Zero for somebody buying it outright.
    credit_cents: Mapped[int] = mapped_column(Integer, default=0)
    installment_cents: Mapped[int] = mapped_column(Integer)
    installments_required: Mapped[int] = mapped_column(Integer)
    # One payment a day: the nth is due this many days after the plan opened.
    interval_days: Mapped[int] = mapped_column(Integer, default=1)
    environment: Mapped[str] = mapped_column(String(16))
    status: Mapped[str] = mapped_column(String(16), default="active")
    started_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    completed_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    updated_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class InstallmentCredit(Base):
    """One earlier purchase, credited against a package a learner upgraded to.

    Why it is a row rather than a number: "why was this learner charged $1,200
    and not $3,000?" has to be answerable from the record, months later, by
    somebody who was not there. Each row names the purchase the credit came
    from and what it was worth, so the sum can be checked against the purchases
    themselves.

    The unique index on purchase_id is the double-credit defence: a purchase is
    credited once, to one plan, ever — enforced by the database rather than by
    whichever code path happens to run.
    """
    __tablename__ = "installment_credits"
    __table_args__ = (
        UniqueConstraint("purchase_id", name="uq_installment_credits_purchase"),
        CheckConstraint("amount_cents > 0", name="ck_installment_credits_amount"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    plan_id: Mapped[int] = mapped_column(ForeignKey("installment_plans.id", ondelete="CASCADE"),
                                         index=True)
    purchase_id: Mapped[int] = mapped_column(ForeignKey("purchases.id", ondelete="RESTRICT"))
    # Copied from the purchase, which is the amount actually paid at the time —
    # never the course's price today.
    amount_cents: Mapped[int] = mapped_column(Integer)
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class InstallmentCharge(Base):
    """One instalment of a plan, and the purchase that pays it.

    Two unique constraints carry the rules that matter, so they hold in the
    database rather than in whichever code path happens to run:

      * (plan, installment_number) — an instalment exists once, so no payment
        can be counted twice against the same one;
      * purchase_id — a purchase settles at most one instalment, so a single
        transaction can never satisfy two.

    Whether an instalment is paid is not stored here. It is read from the
    purchase's own status, which only the payment worker sets and only from a
    verified deposit.
    """
    __tablename__ = "installment_charges"
    __table_args__ = (
        UniqueConstraint("plan_id", "installment_number", name="uq_installment_charges_number"),
        UniqueConstraint("purchase_id", name="uq_installment_charges_purchase"),
        CheckConstraint("installment_number > 0", name="ck_installment_charges_number"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    plan_id: Mapped[int] = mapped_column(ForeignKey("installment_plans.id", ondelete="CASCADE"),
                                         index=True)
    installment_number: Mapped[int] = mapped_column(Integer)
    amount_cents: Mapped[int] = mapped_column(Integer)
    due_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True))
    purchase_id: Mapped[int] = mapped_column(ForeignKey("purchases.id", ondelete="RESTRICT"))
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class CommerceEvent(Base):
    """The commercial ledger: every change of state, by whom, and why. Append-only.

    A purchase created, a payment detected or confirmed, an enrollment granted
    or revoked, a review resolved — each writes one row with the previous and
    new state. Deliberately no foreign keys: the record of what happened must
    outlive the account, purchase or payment it describes. Database triggers
    (migration 0004) refuse UPDATE and DELETE on this table, so the
    application cannot rewrite history even by mistake.
    """
    __tablename__ = "commerce_events"
    __table_args__ = (
        Index("ix_commerce_events_purchase", "purchase_id"),
        Index("ix_commerce_events_created", "created_at"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    kind: Mapped[str] = mapped_column(String(48))
    environment: Mapped[str] = mapped_column(String(16), default="")
    actor_id: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    actor_email: Mapped[str] = mapped_column(String(255), default="")
    user_id: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    product_id: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    purchase_id: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    payment_id: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    enrollment_id: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    review_id: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    previous_state: Mapped[str] = mapped_column(String(32), default="")
    new_state: Mapped[str] = mapped_column(String(32), default="")
    reason: Mapped[str] = mapped_column(Text, default="")
    detail: Mapped[dict] = mapped_column(JSON, default=dict)


PURCHASE_STATES = ("pending", "detected", "confirming", "confirmed", "manual_review", "failed",
                   "expired", "cancelled", "refund_requested", "refund_pending", "refunded")
# A checkout that can still be settled by a payment.
PAYABLE_STATES = ("pending", "detected", "confirming")


class Purchase(Base):
    """One checkout: a learner, a product, and the exact amount that pays for it.

    The amount is the product's price plus a small identifier below one
    dollar (300.437 USDT for a 300 USD course), chosen by the server and
    reserved for this checkout alone (payment_amount_slots). It is how a
    deposit to the academy's single address is matched to this purchase — a
    correlation, never proof on its own; see payments/processor.py for
    everything else a payment must satisfy.

    Token amounts are integer micro-units (6 decimals, as USDT has), prices
    integer cents: floating point never touches money.

    The buyer's address and name are copied here, and the learner reference is
    SET NULL on account deletion, so the financial record survives the account.
    """
    __tablename__ = "purchases"
    __table_args__ = (
        UniqueConstraint("public_id", name="uq_purchases_public_id"),
        # One open checkout per learner per product: asking again returns it.
        Index("uq_purchases_one_open", "user_id", "product_id", unique=True,
              sqlite_where=text("status IN ('pending', 'detected', 'confirming')"),
              postgresql_where=text("status IN ('pending', 'detected', 'confirming')")),
        Index("ix_purchases_match", "environment", "network", "receiving_address",
              "amount_due_micros"),
        Index("ix_purchases_status", "status", "created_at"),
        # A webhook finds its purchase by the provider's order id: unique per
        # environment, and partial so the crypto rail's empty references do
        # not collide with each other.
        Index("uq_purchases_provider_reference", "environment", "provider_reference", unique=True,
              sqlite_where=text("provider_reference <> ''"),
              postgresql_where=text("provider_reference <> ''")),
        Index("ix_purchases_user", "user_id", "created_at"),
        CheckConstraint(
            "status IN (" + ", ".join(f"'{s}'" for s in PURCHASE_STATES) + ")",
            name="ck_purchases_status"),
        # Historical. These three came in with revision 0013, when the academy
        # still took payments, and they are kept so an existing database keeps
        # validating: 'usdt_okx' rows carried an in-band identifier (price +
        # 0.001 … price + 0.999) and hosted-rail rows carried the price exactly.
        # Nothing writes this table any more, so they only ever hold for rows
        # that are already there.
        CheckConstraint("payment_method <> 'usdt_okx' "
                        "OR amount_due_micros > price_cents * 10000",
                        name="ck_purchases_amount"),
        CheckConstraint("payment_method <> 'usdt_okx' "
                        "OR amount_due_micros < price_cents * 10000 + 1000000",
                        name="ck_purchases_identifier_below_one"),
        CheckConstraint("payment_method = 'usdt_okx' "
                        "OR amount_due_micros = price_cents * 10000",
                        name="ck_purchases_hosted_amount_is_price"),
        CheckConstraint("environment IN ('test', 'production')", name="ck_purchases_environment"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    public_id: Mapped[str] = mapped_column(String(24))
    user_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    buyer_site: Mapped[str] = mapped_column(String(16))
    buyer_email: Mapped[str] = mapped_column(String(255))
    buyer_name: Mapped[str] = mapped_column(String(120), default="")
    product_id: Mapped[int] = mapped_column(ForeignKey("products.id", ondelete="RESTRICT"))
    product_title: Mapped[str] = mapped_column(String(160))
    price_cents: Mapped[int] = mapped_column(Integer)
    currency: Mapped[str] = mapped_column(String(8), default="USD")
    payment_method: Mapped[str] = mapped_column(String(32), default="usdt_okx")
    token: Mapped[str] = mapped_column(String(16))
    network: Mapped[str] = mapped_column(String(32))            # historical: the chain name
    receiving_address: Mapped[str] = mapped_column(String(128))
    amount_due_micros: Mapped[int] = mapped_column(BigInteger)
    environment: Mapped[str] = mapped_column(String(16))
    status: Mapped[str] = mapped_column(String(24), default="pending")
    status_reason: Mapped[str] = mapped_column(String(255), default="")
    # A transaction hash the learner typed in. Only ever a hint for finding
    # the deposit faster and for an administrator's review — never proof.
    claimed_tx_hash: Mapped[str] = mapped_column(String(128), default="")
    # Historical, from revision 0013: the payment provider's order id and its
    # hosted page. Empty on every row a fresh installation would have, because
    # nothing writes this table any more.
    provider_reference: Mapped[str] = mapped_column(String(64), default="")
    checkout_url: Mapped[str] = mapped_column(String(512), default="")
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    expires_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True))
    detected_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    confirmed_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    closed_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    updated_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)


class PaymentAmountSlot(Base):
    """Which checkout holds an exact amount at the academy's address, and until when.

    One row per possible amount (price + 0.001 … price + 0.999) per
    environment, network and address. A checkout claims a free slot with a
    conditional UPDATE, so two checkouts created in the same instant can never
    get the same amount. A slot stays held for the payment window plus
    PAYMENT_RESERVATION_HOURS, so a late payment is never attributed to a
    newer checkout that happens to reuse its amount.
    """
    __tablename__ = "payment_amount_slots"
    __table_args__ = (
        UniqueConstraint("environment", "network", "receiving_address", "amount_micros",
                         name="uq_payment_amount_slots_amount"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    environment: Mapped[str] = mapped_column(String(16))
    network: Mapped[str] = mapped_column(String(32))
    receiving_address: Mapped[str] = mapped_column(String(128))
    amount_micros: Mapped[int] = mapped_column(BigInteger)
    purchase_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("purchases.id", ondelete="SET NULL"), nullable=True)
    reserved_until: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)


class Payment(Base):
    """A deposit as the payment provider reported it — never as a browser did.

    Historical. When the academy took payments, every deposit the provider
    reported was recorded here, once
    (unique per provider deposit id), and kept up to date as its
    confirmations grow. `purchase_id` is set when — and only when — this
    deposit settles that purchase; the partial unique indexes make it
    impossible for one deposit to settle two purchases, for one purchase to
    be settled twice, or for one blockchain transaction to settle more than
    one purchase.

    match_status: unmatched (just seen) | matched (settles purchase_id) |
    review (an administrator must decide) | unrelated (not a course payment,
    e.g. the owner's own deposit to another address) | rejected.
    """
    __tablename__ = "payments"
    __table_args__ = (
        UniqueConstraint("environment", "provider", "provider_ref", name="uq_payments_provider_ref"),
        Index("uq_payments_settles_one_purchase", "purchase_id", unique=True,
              sqlite_where=text("purchase_id IS NOT NULL"),
              postgresql_where=text("purchase_id IS NOT NULL")),
        Index("uq_payments_tx_settles_once", "environment", "network", "tx_hash", unique=True,
              sqlite_where=text("purchase_id IS NOT NULL AND tx_hash <> ''"),
              postgresql_where=text("purchase_id IS NOT NULL AND tx_hash <> ''")),
        Index("ix_payments_tx", "tx_hash"),
        Index("ix_payments_state", "match_status", "provider_ts"),
        CheckConstraint("match_status IN ('unmatched', 'matched', 'review', 'unrelated', 'rejected')",
                        name="ck_payments_match_status"),
        CheckConstraint("environment IN ('test', 'production')", name="ck_payments_environment"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    environment: Mapped[str] = mapped_column(String(16))
    provider: Mapped[str] = mapped_column(String(16))             # historical: which provider
    provider_ref: Mapped[str] = mapped_column(String(64))         # historical: its deposit id
    tx_hash: Mapped[str] = mapped_column(String(128), default="")
    token: Mapped[str] = mapped_column(String(16))
    network: Mapped[str] = mapped_column(String(32))
    to_address: Mapped[str] = mapped_column(String(128), default="")
    # A sender, which the provider reported only for internal transfers.
    from_ref: Mapped[str] = mapped_column(String(255), default="")
    is_onchain: Mapped[bool] = mapped_column(Boolean, default=True)
    amount_micros: Mapped[int] = mapped_column(BigInteger)
    provider_state: Mapped[str] = mapped_column(String(8), default="")
    confirmations: Mapped[int] = mapped_column(Integer, default=0)
    provider_ts: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True))
    first_seen_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    updated_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    final_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    purchase_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("purchases.id", ondelete="RESTRICT"), nullable=True)
    match_status: Mapped[str] = mapped_column(String(16), default="unmatched")


REVIEW_KINDS = (
    "exact_base_amount", "underpayment", "overpayment", "unknown_amount", "late", "duplicate",
    "wrong_network", "wrong_token", "wrong_destination", "internal_transfer", "provider_hold",
    "purchase_not_payable", "reconciliation", "provider_issue",
)


class PaymentReview(Base):
    """Something an administrator has to decide. Nothing here opens a course by itself.

    Created whenever a payment cannot be confirmed automatically — the wrong
    amount, a late payment, the wrong network, a duplicate — and when
    reconciliation or the provider reports a problem. `dedupe_key` makes
    creation idempotent: the worker seeing the same deposit a hundred times
    opens one review.
    """
    __tablename__ = "payment_reviews"
    __table_args__ = (
        UniqueConstraint("dedupe_key", name="uq_payment_reviews_dedupe_key"),
        Index("ix_payment_reviews_open", "status", "created_at"),
        CheckConstraint("status IN ('open', 'resolved')", name="ck_payment_reviews_status"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    dedupe_key: Mapped[str] = mapped_column(String(160))
    kind: Mapped[str] = mapped_column(String(32))
    status: Mapped[str] = mapped_column(String(16), default="open")
    environment: Mapped[str] = mapped_column(String(16))
    payment_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("payments.id", ondelete="SET NULL"), nullable=True, index=True)
    purchase_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("purchases.id", ondelete="SET NULL"), nullable=True, index=True)
    summary: Mapped[str] = mapped_column(String(255))
    detail: Mapped[dict] = mapped_column(JSON, default=dict)
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    resolved_at: Mapped[Optional[dt.datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    resolved_by_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    resolved_by_email: Mapped[str] = mapped_column(String(255), default="")
    resolution: Mapped[str] = mapped_column(String(32), default="")
    resolution_reason: Mapped[str] = mapped_column(Text, default="")


class TestDeposit(Base):
    """Deposits for the SIMULATED provider — the test environment only.

    Historical, shaped like a provider's deposit-history record. It reads
    this table; it refuses to exist when PAYMENT_ENVIRONMENT=production, so a
    row here can never become a production payment.
    """
    __tablename__ = "test_deposits"
    __table_args__ = (UniqueConstraint("dep_id", name="uq_test_deposits_dep_id"),)
    __test__ = False     # not a pytest test class, despite the name

    id: Mapped[int] = mapped_column(primary_key=True)
    dep_id: Mapped[str] = mapped_column(String(64))
    tx_hash: Mapped[str] = mapped_column(String(128), default="")
    ccy: Mapped[str] = mapped_column(String(16))
    chain: Mapped[str] = mapped_column(String(32))
    to_address: Mapped[str] = mapped_column(String(128), default="")
    from_ref: Mapped[str] = mapped_column(String(255), default="")
    amount: Mapped[str] = mapped_column(String(40))
    state: Mapped[str] = mapped_column(String(8), default="2")
    confirmations: Mapped[int] = mapped_column(Integer, default=0)
    ts: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
    created_at: Mapped[dt.datetime] = mapped_column(DateTime(timezone=True), default=utcnow)
