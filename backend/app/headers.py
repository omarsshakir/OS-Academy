# -*- coding: utf-8 -*-
"""Security headers for every response.

The Content-Security-Policy is the one that needs care, because it has to
allow exactly what the four sites really load and nothing else. That list, and
where each entry comes from:

  fonts.googleapis.com         the stylesheet in index.html
  fonts.gstatic.com            the font files it points at
  cdn.jsdelivr.net, unpkg.com  Pyodide, the in-browser Python that AIGoPath's
                               Bug Bounty and Exam Hall run, loaded by
                               public/programming/workers/pyodide-worker.js
                               (jsDelivr first, unpkg as the fallback) along
                               with its WebAssembly and packages
  *-tutor / tts workers.dev    the AI Tutor (AIGoPath) and Kurdish
                               text-to-speech relays, called with fetch()
  'wasm-unsafe-eval'           Pyodide compiling its WebAssembly. It allows
                               WebAssembly only, not JavaScript eval.
  blob: media                  Kurdish speech arrives as a blob and is played
                               from an object URL.
  the theme script hash        the one inline script, in index.html, which
                               applies the saved theme before first paint. Its
                               hash is read from the built index.html at start,
                               so editing that script cannot silently break it.

Styles allow 'unsafe-inline': the original AIGoPath and KurdishPath views build
their markup as HTML strings with style attributes. Scripts do not — nothing on
the sites uses inline event handlers, javascript: URLs or eval, and the policy
keeps it that way.

Microphone access is allowed for the academy's own pages only: EnglishPath's
and TurkishPath's speaking practice use the browser's speech recognition.
"""
from __future__ import annotations

import base64
import hashlib
import re
from functools import lru_cache

from fastapi import Request

from .config import settings

PYODIDE_HOSTS = "https://cdn.jsdelivr.net https://unpkg.com"
WORKER_HOSTS = ("https://algopath-tutor.omar-algopath.workers.dev "
                "https://kurdish-tts-proxy.omar-algopath.workers.dev")

PERMISSIONS_POLICY = ("camera=(), geolocation=(), microphone=(self), payment=(), usb=(), "
                      "interest-cohort=()")

_INLINE_SCRIPT = re.compile(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", re.S | re.I)


def inline_script_hashes(html: str) -> list[str]:
    """CSP source expressions for every inline script in a page."""
    return [
        "'sha256-" + base64.b64encode(hashlib.sha256(body.encode("utf-8")).digest()).decode() + "'"
        for body in _INLINE_SCRIPT.findall(html)
        if body.strip()
    ]


@lru_cache(maxsize=1)
def content_security_policy() -> str:
    if settings.CONTENT_SECURITY_POLICY:
        return "" if settings.CONTENT_SECURITY_POLICY.lower() == "off" else settings.CONTENT_SECURITY_POLICY

    hashes: list[str] = []
    index = settings.STATIC_ROOT / "index.html"
    try:
        hashes = inline_script_hashes(index.read_text(encoding="utf-8"))
    except OSError:
        pass  # not built yet: the "not built" page has no script
    directives = {
        "default-src": "'self'",
        "script-src": " ".join(["'self'", *hashes, "'wasm-unsafe-eval'", PYODIDE_HOSTS]),
        "style-src": "'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src": "'self' data: https://fonts.gstatic.com",
        "img-src": "'self' data: blob:",
        "media-src": "'self' data: blob:",
        "connect-src": f"'self' {PYODIDE_HOSTS} {WORKER_HOSTS}",
        "worker-src": "'self' blob:",
        "frame-src": "'none'",
        "object-src": "'none'",
        "base-uri": "'self'",
        "form-action": "'self'",
        "frame-ancestors": "'none'",
    }
    if settings.is_production:
        directives["upgrade-insecure-requests"] = ""
    return "; ".join(f"{name} {value}".strip() for name, value in directives.items())


async def security_headers(request: Request, call_next):
    response = await call_next(request)
    headers = response.headers
    headers.setdefault("X-Content-Type-Options", "nosniff")
    headers.setdefault("X-Frame-Options", "DENY")
    headers.setdefault("Referrer-Policy", "same-origin")
    headers.setdefault("Permissions-Policy", PERMISSIONS_POLICY)
    headers.setdefault("Cross-Origin-Opener-Policy", "same-origin")
    policy = content_security_policy()
    if policy:
        headers.setdefault("Content-Security-Policy", policy)
    if settings.is_production:
        headers.setdefault("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
    # The API's own responses must never be cached — a stale /me or /paper
    # would show one student another's state on a shared machine.
    if request.url.path.startswith("/api/"):
        headers["Cache-Control"] = "no-store"
    return response
