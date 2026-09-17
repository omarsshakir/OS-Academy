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
"""
from __future__ import annotations

import datetime as dt
from typing import Optional

from sqlalchemy import (
    Boolean, DateTime, ForeignKey, Integer, JSON, String, Text, UniqueConstraint, func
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
    seed: Mapped[int] = mapped_column(Integer)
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
