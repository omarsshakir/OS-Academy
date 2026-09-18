# -*- coding: utf-8 -*-
"""Abuse protection that a class sitting an exam will never notice.

Two rules shape everything here.

**Key by account, not by address, wherever there is an account.** A school
puts a whole classroom behind one public IP. A per-IP limit on exam traffic, or
on successful sign-ins, locks out the 21st student to arrive — the audit's
load test did exactly that, turning away 220 of 300 students signing in
together. So exam endpoints are limited per learner, and sign-in counts only
FAILED attempts per address; a correct password never uses up a classroom's
allowance. The per-account lockout in auth.py (8 failures, 15 minutes) remains
the main defence against guessing one account's password.

**The address is the one the server can trust.** It is request.client.host,
which uvicorn sets from X-Forwarded-For only when the connection comes from a
trusted proxy (ALGOPATH_TRUSTED_PROXIES, passed to uvicorn by run.py). Reading
X-Forwarded-For directly would let any client claim a fresh address on every
request and never be throttled.

The counters live in each worker process. With several workers a determined
client can reach up to (workers x limit) before being refused, which is still
abuse protection; the reverse proxy's own rate limiting is the global layer
(documentation/DEPLOYMENT.md shows both).
"""
from __future__ import annotations

import threading
import time
from collections import defaultdict, deque

from fastapi import Depends, HTTPException, status

from .config import settings
from .deps import get_current_user
from .models import User


class SlidingWindow:
    """Timestamps per key, thread-safe, with idle keys swept away."""

    def __init__(self) -> None:
        self._hits: dict[str, deque[float]] = defaultdict(deque)
        self._lock = threading.Lock()
        self._calls = 0

    def _trim(self, key: str, window: float, now: float) -> deque[float]:
        bucket = self._hits[key]
        while bucket and now - bucket[0] > window:
            bucket.popleft()
        return bucket

    def _sweep(self, window: float, now: float) -> None:
        # Every few thousand calls, forget keys that have gone quiet, so a
        # scan from many addresses cannot grow this without bound.
        self._calls += 1
        if self._calls % 5000:
            return
        for key in [k for k, b in self._hits.items() if not b or now - b[-1] > window]:
            del self._hits[key]

    def blocked(self, key: str, limit: int, window: float) -> bool:
        """True if `key` has already reached `limit` within `window`. Records nothing."""
        now = time.monotonic()
        with self._lock:
            return len(self._trim(key, window, now)) >= limit

    def record(self, key: str, window: float) -> None:
        now = time.monotonic()
        with self._lock:
            self._trim(key, window, now).append(now)
            self._sweep(window, now)

    def hit(self, key: str, limit: int, window: float) -> bool:
        """Record one use if allowed. False means refused, and nothing was recorded."""
        now = time.monotonic()
        with self._lock:
            bucket = self._trim(key, window, now)
            if len(bucket) >= limit:
                return False
            bucket.append(now)
            self._sweep(window, now)
            return True

    def reset(self) -> None:
        with self._lock:
            self._hits.clear()


# Failed sign-ins per client address.
login_failures = SlidingWindow()
# Everything keyed by an account.
per_account = SlidingWindow()


def per_user(action: str, setting: str, window_s: int):
    """A dependency: at most `settings.<setting>` uses of `action` per learner
    per window.

    The limit is read on every request rather than captured when the route is
    built, so it follows the configuration. The limits are set far above what
    a person can do, so they only ever stop a script: a student cannot save
    300 answers a minute by hand.
    """
    def dependency(user: User = Depends(get_current_user)) -> User:
        limit = int(getattr(settings, setting))
        if limit > 0 and not per_account.hit(f"{action}:{user.id}", limit, window_s):
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Too many requests. Wait a moment and try again.",
                headers={"Retry-After": str(window_s)},
            )
        return user
    return dependency
