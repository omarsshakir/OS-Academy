# -*- coding: utf-8 -*-
"""Server-side gate for the course sites and the administration pages.

OS Academy is one web application with one course site per product area:
/programming, /turkish, /kurdish and /english. An account is academy-wide —
one session, the academy cookie, is accepted by every site — but a session
only proves who the visitor is. Which courses it opens is decided by the
account's enrollments, checked here for every page and file of a course.

A few accounts from before accounts were academy-wide could not be merged
(migration 0005) and still belong to one site, with that site's own cookie.
Either cookie is honoured for the account it belongs to.

WHAT NEEDS A SESSION

  /programming, /turkish, /kurdish     the site's pages. Without a session the
  and everything under them            visitor is redirected to that site's
                                       sign-in page before any HTML is sent.
  /{site}/login,                       public: you cannot sign in or recover a
  /{site}/forgot-password,             password from behind the gate.
  /{site}/reset-password,
  /{site}/verify-email
  /{site}/accounts                     administrators only (any of them:
                                       administrators are academy-wide).
  /{site}/exam-bank                    administrators only: the examination
                                       bank shows the answer keys.
  /assets/{site}/*                     the site's code and lesson content, as
                                       the build emits it (vite.config.ts).
  /kurdish/data/*, /turkish/audio/*    the sites' data files.
                                       Both refused with 401 without a session,
                                       so content cannot be downloaded by URL.
  /api/docs, /api/openapi.json         an administrator.
  /admin and everything under it       an administrator. A signed-in learner
                                       is sent home; a visitor to sign in.

A PAID SITE NEEDS THE COURSE AS WELL

  A learner's session opens a site's pages, code and data only when the
  account holds the site's course — an active enrollment (enrollment.py).
  Without it, pages redirect to /courses?site=<site> (where the course can be
  bought) and code and data files answer 403. Administrators open everything.

WHAT IS PUBLIC, AND WHY

  /, /login, /learning,                the academy home, sign-in, and the
  /profile, /settings                  account's own pages (they ask the API,
                                       which checks the session). There is no
                                       sign-up page: the administrator makes
                                       every account.
  /api/*                               each router authenticates its own routes
                                       and answers with a clean 401.
  other files                          the application shell, stylesheets,
                                       fonts and images.

The web app also sends signed-out visitors to the sign-in page (RequireSite).
That is a courtesy for people; this middleware is the control. The Vite dev
server (`npm run dev`) does not run it — it is a development tool, not a
deployment.
"""
from __future__ import annotations

import datetime as dt
from typing import Optional
from urllib.parse import quote

from sqlalchemy import select
from starlette.responses import JSONResponse, RedirectResponse

from .config import settings
from .database import SessionLocal
from .deps import COURSE_LOCKED
from .models import RefreshToken, User, utcnow
from .security import hash_refresh_token

SITE_PATHS = {f"/{site}": site for site in settings.SITES}
PRIVATE_FILES = {
    **{f"/assets/{site}/": site for site in settings.SITES},
    "/kurdish/data/": "kurdish",
    "/turkish/audio/": "turkish",
}
ADMIN_API_PREFIXES = ("/api/docs", "/api/openapi.json", "/api/redoc")
# A site's own account pages: you cannot sign in or recover a password from
# behind the gate. They are built from the shared application chunks, never
# from the site's private ones. There is no sign-up page — the administrator
# makes every account — so nothing public can create one.
PUBLIC_SITE_PAGES = ("login", "forgot-password", "reset-password", "verify-email")

# Refresh tokens rotate on every use. A request that left the browser just
# before a rotation completed still carries the token that was replaced; see
# user_from_cookie for how narrowly that is allowed.
ROTATION_GRACE = dt.timedelta(seconds=60)
ROTATION_SUCCESSOR_WINDOW = dt.timedelta(seconds=2)

# Anything with one of these extensions is a file, not a page.
ASSET_SUFFIXES = (
    ".css", ".js", ".mjs", ".map", ".wasm",
    ".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp", ".ico", ".avif",
    ".woff", ".woff2", ".ttf", ".otf", ".eot",
    ".mp3", ".ogg", ".wav", ".m4a", ".webm", ".mp4",
    ".json", ".txt", ".xml", ".csv", ".pdf", ".webmanifest",
)


def is_page(path: str) -> bool:
    """A page is an application URL (routed in the browser), not a file.

    `.html` counts as a page: the old AIGoPath addresses (python-basics.html,
    login.html, …) are redirected to their new routes by the web app.
    """
    if path == "/" or path.endswith("/") or path.endswith(".html"):
        return True
    return not path.lower().endswith(ASSET_SUFFIXES)


def _under(path: str, prefix: str) -> bool:
    return path == prefix or path.startswith(prefix + "/")


def _aware(value: dt.datetime) -> dt.datetime:
    return value if value.tzinfo is not None else value.replace(tzinfo=dt.timezone.utc)


def session_for(request, site: str) -> Optional[User]:
    """The account opening this site: the academy session, else a session of
    this site's own from before accounts were academy-wide."""
    user = user_from_cookie(
        request.cookies.get(settings.COOKIE_NAMES[settings.ACADEMY_SITE]), site)
    if user is None:
        user = user_from_cookie(request.cookies.get(settings.COOKIE_NAMES[site]), site)
    return user


def rotated_moments_ago(db, row: RefreshToken) -> bool:
    """Was this revoked token replaced by rotation, within ROTATION_GRACE?

    Rotation revokes a token and issues its successor in the same instant;
    signing out, a password reset and deactivation revoke with no successor.
    So a live token for the same account created within
    ROTATION_SUCCESSOR_WINDOW of the revocation marks a rotation.
    """
    if row.revoked_at is None:
        return False
    revoked_at = _aware(row.revoked_at)
    if utcnow() - revoked_at > ROTATION_GRACE:
        return False
    live = db.scalars(select(RefreshToken).where(
        RefreshToken.user_id == row.user_id, RefreshToken.revoked_at.is_(None)))
    return any(revoked_at <= _aware(t.created_at) <= revoked_at + ROTATION_SUCCESSOR_WINDOW
               for t in live)


def user_from_cookie(raw: Optional[str], site: str) -> Optional[User]:
    """Resolve a session cookie to the account it opens this site with, or None.

    Deliberately strict: the token must exist, be unexpired, belong to an
    active account of that site, and be unrevoked — with one narrow exception.
    A token revoked *by rotation* (a successor was issued for the same account
    in the same instant) stays good at this gate for ROTATION_GRACE, so a page
    or code chunk requested alongside a token refresh still loads. A token
    revoked by signing out, a password reset or deactivation has no successor
    and is refused at once. The refresh endpoint allows the same narrow grace
    (see routers/auth.py).

    Middleware runs outside the dependency system, so this opens its own
    short-lived session.
    """
    if not raw:
        return None
    db = SessionLocal()
    try:
        row = db.scalar(select(RefreshToken).where(
            RefreshToken.token_hash == hash_refresh_token(raw)))
        if row is None:
            return None

        now = utcnow()
        if row.revoked_at is not None and not rotated_moments_ago(db, row):
            return None

        if _aware(row.expires_at) <= now:
            return None

        user = db.get(User, row.user_id)
        if user is None or not user.is_active or not user.can_open(site):
            return None
        # Detached but readable: only id/site/role are used by the caller.
        db.expunge(user)
        return user
    finally:
        db.close()


def _redirect(target: str) -> RedirectResponse:
    return RedirectResponse(target, status_code=303)


def _sign_in_redirect(site: Optional[str], path: str, query: str) -> RedirectResponse:
    target = path + (("?" + query) if query else "")
    login = f"/{site}/login" if site else "/login"
    return _redirect(f"{login}?next=" + quote(target, safe=""))


async def page_guard(request, call_next):
    # Non-GET requests are API calls; the routers authenticate them.
    if request.method not in ("GET", "HEAD"):
        return await call_next(request)

    path = request.url.path

    # The academy's administration pages (/admin, /admin/users, /admin/payments,
    # …): an administrator's session, whichever cookie carries it.
    if _under(path.rstrip("/") or "/", "/admin") and is_page(path):
        accounts = [session_for(request, site) for site in settings.SITES]
        if any(user is not None and user.role == "admin" for user in accounts):
            return await call_next(request)
        if any(accounts):
            return _redirect("/")
        return _sign_in_redirect(None, path, request.url.query)

    if path.startswith(ADMIN_API_PREFIXES):
        accounts = [session_for(request, site) for site in settings.SITES]
        if any(user is not None and user.role == "admin" for user in accounts):
            return await call_next(request)
        if any(accounts):
            return _redirect("/")          # signed in, but not an administrator
        return _sign_in_redirect(None, path, request.url.query)

    private_site = next((site for prefix, site in PRIVATE_FILES.items()
                         if path.startswith(prefix)), None)
    page_site = None
    if private_site is None and is_page(path):
        page_site = next((site for prefix, site in SITE_PATHS.items() if _under(path, prefix)), None)
    site = private_site or page_site
    if site is None:
        return await call_next(request)

    if page_site and path.rstrip("/") in {f"/{site}/{page}" for page in PUBLIC_SITE_PAGES}:
        return await call_next(request)

    user = session_for(request, site)
    if user is None:
        if private_site:
            # A script or data loader cannot follow a redirect into a sign-in page.
            return JSONResponse({"detail": "Sign in to continue."}, status_code=401,
                                headers={"Cache-Control": "no-store"})
        return _sign_in_redirect(site, path, request.url.query)

    # The accounts console and the examination bank both show things only an
    # administrator should see — other people's addresses, and answer keys.
    admin_page = (_under(path, f"/{site}/accounts")
                  or _under(path, f"/{site}/exam-bank"))
    if page_site and admin_page and user.role != "admin":
        # Not an error from where a learner is standing — just the wrong door.
        return _redirect(f"/{site}")

    # A paid site, in two steps.
    #
    #   1. The SITE: holding any of its courses opens its shell and its
    #      course-selection page. Without one there is nothing here to see.
    #   2. The COURSE: /programming holds six separately sold courses, so the
    #      segment decides. Someone who bought Python Programming is refused
    #      /programming/cyber-security and the Cybersecurity code chunk, and is
    #      sent to that course's page rather than told nothing.
    #
    # Both are decided here, on the server. The web app hides what a learner
    # does not hold as a courtesy; this is the control.
    if user.role != "admin":
        if not site_access(user, site):
            if private_site:
                return JSONResponse({"detail": COURSE_LOCKED}, status_code=403,
                                    headers={"Cache-Control": "no-store"})
            return _redirect(f"/courses?site={site}&locked=1")

        wanted = _course_segment(path, site, private_site is not None)
        if wanted is not None:
            held, slug = course_access(user, site, wanted)
            if not held:
                if private_site:
                    return JSONResponse({"detail": COURSE_LOCKED}, status_code=403,
                                        headers={"Cache-Control": "no-store"})
                return _redirect(f"/courses/{slug}?locked=1" if slug
                                 else f"/courses?site={site}&locked=1")

    request.state.page_user = user
    return await call_next(request)


def _course_segment(path: str, site: str, is_file: bool) -> Optional[str]:
    """The segment of this path that might name a course, or None.

    For a page it is the first segment after the site: /programming/cyber-security
    yields "cyber-security". For a built file it is the chunk name with its
    content hash removed: /assets/programming/cyber-security-B1c2D3e4.js also
    yields "cyber-security", which is how a course's code is refused as firmly
    as its pages.
    """
    if is_file:
        name = path.rsplit("/", 1)[-1]
        if not name.endswith(".js"):
            return None
        stem = name[:-3]
        # Vite appends -[hash]; the chunk's own name is what is left.
        return stem.rsplit("-", 1)[0] if "-" in stem else stem
    rest = path[len(f"/{site}"):].strip("/")
    return rest.split("/", 1)[0] if rest else None


def site_access(user: User, site: str) -> bool:
    """Whether this learner holds any course of a site. Opens its own session,
    as middleware runs outside the dependency system."""
    from .enrollment import has_site_access
    db = SessionLocal()
    try:
        return has_site_access(db, user, site)
    finally:
        db.close()


def course_access(user: User, site: str, segment: str) -> tuple[bool, Optional[str]]:
    """Whether the learner may open the course that owns `segment`.

    Returns (allowed, course slug). A segment belonging to no course in
    particular — the site's own shell, a shared chunk, the course-selection
    page — is allowed on site access alone, and reports no slug.
    """
    from .enrollment import course_for_segment, has_course_access
    db = SessionLocal()
    try:
        course = course_for_segment(db, site, segment)
        if course is None:
            return True, None
        return has_course_access(db, user, course.slug), course.slug
    finally:
        db.close()
