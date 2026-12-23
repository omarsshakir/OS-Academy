# -*- coding: utf-8 -*-
"""Abuse protection that a class sitting an exam will never notice.

Two kinds of limit, because the examinations are open to everyone.

**Per learner** (the browser's anonymous key, deps.get_learner): how many
papers, answers and submissions one browser may send a minute. Far above what
a person can do by hand; they exist to stop a script.

**Per address**, on what creates rows: starting a language exam and drawing a
new Exam Hall paper. A script could otherwise invent a fresh learner key for
every request and fill the database. These are generous, because a school puts
a whole classroom behind one public address: the defaults let hundreds of
papers start from one address in an hour.

**The address is the one the server can trust.** It is request.client.host,
which uvicorn sets from X-Forwarded-For only when the connection comes from a
trusted proxy (ALGOPATH_TRUSTED_PROXIES, passed to uvicorn by run.py). Reading
X-Forwarded-For directly would let any client claim a fresh address on every
request and never be throttled. Addresses are only counted in memory, never
stored.

The counters live in each worker process. With several workers a determined
client can reach up to (workers x limit) before being refused, which is still
abuse protection; the reverse proxy's own rate limiting is the global layer
(deploy/nginx/os-academy.conf shows both).
"""
from __future__ import annotations

import threading
import time
from collections import defaultdict, deque

from fastapi import Depends, HTTPException, Request, status

from .config import settings
from .deps import client_ip, get_learner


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


# Everything keyed by a learner, and everything keyed by an address.
per_learner = SlidingWindow()
per_address = SlidingWindow()

TOO_MANY = "Too many requests. Wait a moment and try again."


def _refuse(window_s: int) -> HTTPException:
    return HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail=TOO_MANY,
                         headers={"Retry-After": str(window_s)})


def from_address(request: Request, action: str, setting: str, window_s: int) -> None:
    """Count one `action` from this request's address; 429 past the limit.

    The limit is read on every call rather than captured once, so it follows
    the configuration. 0 disables it.
    """
    limit = int(getattr(settings, setting))
    if limit > 0 and not per_address.hit(f"{action}:{client_ip(request)}", limit, window_s):
        raise _refuse(window_s)


def limited(action: str, setting: str, window_s: int):
    """A dependency: at most `settings.<setting>` uses of `action` per learner
    per window. Returns the learner key, like deps.get_learner.

    The limits are set far above what a person can do, so they only ever stop
    a script: a student cannot save 300 answers a minute by hand.
    """
    def dependency(learner: str = Depends(get_learner)) -> str:
        limit = int(getattr(settings, setting))
        if limit > 0 and not per_learner.hit(f"{action}:{learner}", limit, window_s):
            raise _refuse(window_s)
        return learner
    return dependency
