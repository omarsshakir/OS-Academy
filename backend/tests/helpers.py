# -*- coding: utf-8 -*-
"""Shared test helpers for an open platform.

There are no accounts. A visitor is a browser, and a browser is known to the
examinations by its anonymous learner key, sent as the X-OS-Learner header.
`learner()` makes a fresh one — a brand-new visitor — and `as_learner()` turns
it into the headers a request carries.
"""
from __future__ import annotations

import hashlib
import secrets

from backend.app.deps import LEARNER_HEADER


def learner() -> str:
    """A new visitor's key, exactly as the browser makes it: 32 random bytes, base64url."""
    return secrets.token_urlsafe(32)


def as_learner(key: str) -> dict:
    return {LEARNER_HEADER: key}


def visitor() -> dict:
    """The headers of a brand-new visitor."""
    return as_learner(learner())


def stored(key: str) -> str:
    """What the database keeps for a key: its SHA-256, never the key."""
    return hashlib.sha256(key.encode("ascii")).hexdigest()
