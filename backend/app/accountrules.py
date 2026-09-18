# -*- coding: utf-8 -*-
"""Rules about accounts shared by the sign-up page, the consoles and manage.py.

One rule lives here so that every door that creates an account enforces it the
same way: one address is one account per site, and an administrator's address
is theirs across the academy — otherwise a sign-in could mean two accounts.

And the one-time links sent by email (verification, password reset): only a
hash is stored, and a link is spent by a conditional update, so it works
exactly once even when two requests race.
"""
from __future__ import annotations

import datetime as dt
import hashlib
import secrets
from typing import Optional

from sqlalchemy import select, update
from sqlalchemy.orm import Session

from .config import settings
from .models import AccountToken, User, utcnow


def clashing_account(db: Session, email: str, target_site: str,
                     exclude_id: Optional[int] = None) -> Optional[User]:
    """An existing account that would make a sign-in ambiguous, if any."""
    stmt = select(User).where(User.email == email.strip().lower())
    if exclude_id is not None:
        stmt = stmt.where(User.id != exclude_id)
    rows = list(db.scalars(stmt))
    if target_site == settings.ADMIN_SITE:
        return rows[0] if rows else None
    return next((row for row in rows if row.site in (target_site, settings.ADMIN_SITE)), None)


def _digest(raw: str) -> str:
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


def issue_token(db: Session, user: User, purpose: str, lifetime: dt.timedelta) -> str:
    """A new one-time link for this account. Earlier unused ones of the same
    purpose are spent, so only the newest link in the learner's inbox works."""
    now = utcnow()
    db.execute(update(AccountToken)
               .where(AccountToken.user_id == user.id, AccountToken.purpose == purpose,
                      AccountToken.used_at.is_(None))
               .values(used_at=now)
               .execution_options(synchronize_session=False))
    raw = secrets.token_urlsafe(32)
    db.add(AccountToken(user_id=user.id, purpose=purpose, token_hash=_digest(raw),
                        email=user.email, created_at=now, expires_at=now + lifetime))
    return raw


def _aware(value: dt.datetime) -> dt.datetime:
    return value if value.tzinfo is not None else value.replace(tzinfo=dt.timezone.utc)


def spend_token(db: Session, raw: str, purpose: str) -> Optional[AccountToken]:
    """The token, marked used — or None if it is unknown, expired or already used.

    The caller commits. Two requests racing with the same link: the
    conditional update lets exactly one of them through.
    """
    row = db.scalar(select(AccountToken).where(AccountToken.token_hash == _digest(raw),
                                               AccountToken.purpose == purpose))
    if row is None or row.used_at is not None or _aware(row.expires_at) <= utcnow():
        return None
    spent = db.execute(update(AccountToken)
                       .where(AccountToken.id == row.id, AccountToken.used_at.is_(None))
                       .values(used_at=utcnow())
                       .execution_options(synchronize_session=False)).rowcount == 1
    return row if spent else None


def token_was_used(db: Session, raw: str, purpose: str) -> Optional[AccountToken]:
    """A token that exists and has already been spent (a second click on a link)."""
    row = db.scalar(select(AccountToken).where(AccountToken.token_hash == _digest(raw),
                                               AccountToken.purpose == purpose))
    return row if row is not None and row.used_at is not None else None
