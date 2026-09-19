# -*- coding: utf-8 -*-
"""Password hashing and token handling.

Passwords use argon2id — the current OWASP first choice, and unlike the
passlib+bcrypt pairing it has no version-detection quirk and no 72-byte
input truncation to work around.

Access tokens are short-lived JWTs. Refresh tokens are opaque random
strings; only their SHA-256 is stored, so a database leak does not hand
anyone a working session, and they are rotated on every use so a stolen
one is good for at most a single refresh before the theft becomes visible.
"""
from __future__ import annotations

import datetime as dt
import hashlib
import hmac
import secrets
from typing import Any, Optional

import jwt
from argon2 import PasswordHasher
from argon2.exceptions import InvalidHashError, VerifyMismatchError, VerificationError

from .config import settings

_hasher = PasswordHasher()          # argon2id with sensible library defaults

# A real hash of a random secret, made with the current parameters. Sign-in
# checks the password against it when the address has no account, so that
# case costs what a wrong password costs and timing cannot reveal which
# addresses have accounts. (A hand-written placeholder hash was rejected by
# argon2 before any work was done: 0 ms against 40 ms.)
DUMMY_PASSWORD_HASH = _hasher.hash(secrets.token_urlsafe(32))


# --------------------------------------------------------------------------
# passwords
# --------------------------------------------------------------------------
def hash_password(password: str) -> str:
    return _hasher.hash(password)


def verify_password(password: str, password_hash: str) -> bool:
    try:
        _hasher.verify(password_hash, password)
        return True
    except (VerifyMismatchError, VerificationError, InvalidHashError):
        return False


def needs_rehash(password_hash: str) -> bool:
    """True when the stored hash uses weaker parameters than we now use."""
    try:
        return _hasher.check_needs_rehash(password_hash)
    except InvalidHashError:
        return True


def password_problems(password: str) -> list[str]:
    """A deliberately modest policy: length first, variety second.

    Length is what actually resists offline cracking, so it is the only
    hard floor; the character-class checks are advisory nudges applied to
    short passwords rather than rules that reject long passphrases.
    """
    problems: list[str] = []
    if len(password) < 12:
        problems.append("must be at least 12 characters")
    if len(password) > 200:
        problems.append("must be at most 200 characters")
    if password.strip() != password:
        problems.append("must not start or end with a space")
    if len(password) < 20:
        classes = sum([
            any(c.islower() for c in password),
            any(c.isupper() for c in password),
            any(c.isdigit() for c in password),
            any(not c.isalnum() for c in password),
        ])
        if classes < 3:
            problems.append(
                "needs at least three of: lower case, upper case, digits, symbols "
                "(or simply make it 20+ characters)")
    return problems


# --------------------------------------------------------------------------
# access tokens (JWT)
# --------------------------------------------------------------------------
def create_access_token(user_id: int, role: str, site: str) -> tuple[str, int]:
    expires_in = settings.ACCESS_TOKEN_MINUTES * 60
    now = dt.datetime.now(dt.timezone.utc)
    payload: dict[str, Any] = {
        "sub": str(user_id),
        "role": role,
        # The site that issued the token; no other site accepts it.
        "site": site,
        "iat": int(now.timestamp()),
        "exp": int((now + dt.timedelta(seconds=expires_in)).timestamp()),
        "jti": secrets.token_urlsafe(8),
        "typ": "access",
    }
    token = jwt.encode(payload, settings.SECRET_KEY, algorithm=settings.JWT_ALGORITHM)
    return token, expires_in


def decode_access_token(token: str) -> Optional[dict]:
    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.JWT_ALGORITHM],
            options={"require": ["exp", "sub"]},
        )
    except jwt.PyJWTError:
        return None
    if payload.get("typ") != "access":
        return None
    return payload


# --------------------------------------------------------------------------
# refresh tokens (opaque)
# --------------------------------------------------------------------------
def new_refresh_token() -> tuple[str, str]:
    """Returns (token to hand to the client, hash to store)."""
    raw = secrets.token_urlsafe(48)
    return raw, hash_refresh_token(raw)


def hash_refresh_token(raw: str) -> str:
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


def tokens_equal(a: str, b: str) -> bool:
    """Constant-time comparison, so a timing signal cannot leak the token."""
    return hmac.compare_digest(a, b)
