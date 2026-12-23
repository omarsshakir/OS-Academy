# -*- coding: utf-8 -*-
"""Shared dependencies: the learner sitting an examination, the client's
address, and the site named in a path.

There are no accounts. A sitting belongs to the browser that started it,
named by an anonymous **learner key**: a random value of at least 32
URL-safe characters the browser generates once and sends as the
`X-OS-Learner` header (src/shared/api/learner.ts). It is what makes "your
paper" mean something without anyone signing in — one live paper at a time,
your own results, and nobody else's attempt reachable by id.

The key is not a secret anyone was given and it identifies no person: it is
never derived from the visitor, and the server stores only its SHA-256, so a
copy of the database cannot be used to act as a browser. Clearing the
browser's storage simply starts a new learner.

A cross-site page cannot send the header: a custom header on a cross-origin
request needs a CORS preflight, which this server never grants. So no other
website can start, answer or submit a paper on a visitor's behalf.
"""
from __future__ import annotations

import hashlib
import re

from fastapi import HTTPException, Request, status

from .config import settings

LEARNER_HEADER = "X-OS-Learner"
# 32 to 128 URL-safe characters: the browser sends 43 (32 random bytes,
# base64url). The lower bound keeps out guessable values.
_LEARNER_KEY = re.compile(r"[A-Za-z0-9_-]{32,128}")
LEARNER_MISSING = ("This browser did not identify its exam session. Reload the page and "
                   "try again.")


def get_learner(request: Request) -> str:
    """The learner key of this request, as it is stored: SHA-256, hex.

    400 when the header is missing or malformed. Only the examination routes
    ask for it; nothing else on the server needs to know who is asking.
    """
    raw = request.headers.get(LEARNER_HEADER, "")
    if not _LEARNER_KEY.fullmatch(raw):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=LEARNER_MISSING)
    learner = hashlib.sha256(raw.encode("ascii")).hexdigest()
    request.state.learner = learner
    return learner


def client_ip(request: Request) -> str:
    """The client's address, as far as the server can trust it.

    This is request.client.host and nothing else. uvicorn sets it from
    X-Forwarded-For only when the connection arrives from a trusted proxy
    (ALGOPATH_TRUSTED_PROXIES, wired up in run.py), and then takes the entry
    that proxy added — the last one — which the client cannot forge.

    Reading the FIRST X-Forwarded-For entry directly would let anyone send a
    different address on every request and never be throttled.

    One case needs help: when every X-Forwarded-For entry is itself a trusted
    proxy — a request made on the server through nginx, such as a smoke test
    or a monitor — uvicorn 0.30/0.31 sets the host to None. The last entry is
    then the address nginx saw, which is necessarily a trusted one.

    Used only to count requests for the rate limits; never stored.
    """
    if request.client is None:
        return ""
    host = request.client.host
    if host is None:
        host = request.headers.get("x-forwarded-for", "").rsplit(",", 1)[-1].strip()
    return host[:64]


def check_site(site: str) -> str:
    """404 for anything that is not one of the academy's sites."""
    if site not in settings.SITES:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Unknown site.")
    return site
