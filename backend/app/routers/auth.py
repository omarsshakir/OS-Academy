# -*- coding: utf-8 -*-
"""Sign in, refresh, sign out, and change your own password.

Every route lives under /api/{site}/auth, where site is one of the course
sites (programming, turkish, kurdish, english). An account is academy-wide:
one address and one password sign in from any site's page, and the session
lives in the academy cookie, which every site accepts. So a learner signs in
once and is signed in everywhere, and signing out anywhere ends that one
session everywhere.

Being signed in is not being enrolled. Which courses the account opens is
decided by its enrollments (see enrollment.py), reported here as
course_access so the browser can show the right door, and enforced on every
course request by the server.

Accounts from before this change had one cookie per site. Such a cookie is
still honoured once, renewed into the academy cookie, and removed.
"""
from __future__ import annotations

import datetime as dt
import logging

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..config import settings
from ..database import get_db
from ..deps import (
    check_site, client_ip, get_account, get_current_user, record_audit, same_origin,
)
from ..models import RefreshToken, User, utcnow
from ..pageguard import rotated_moments_ago
from ..ratelimit import login_failures, per_user
from ..schemas import ChangePasswordRequest, LoginRequest, LoginResponse, UserOut
from ..security import (
    DUMMY_PASSWORD_HASH, create_access_token, hash_password, hash_refresh_token, needs_rehash,
    new_refresh_token, password_problems, verify_password,
)

router = APIRouter(prefix="/api/{site}/auth", tags=["auth"])
# Sign-in failures and lockouts, by account id and address; never a password.
log = logging.getLogger("os_academy.auth")

def _set_refresh_cookie(response: Response, site: str, raw: str) -> None:
    response.set_cookie(
        settings.COOKIE_NAMES[site], raw,
        max_age=settings.REFRESH_TOKEN_DAYS * 86400,
        httponly=True,                       # unreachable from JavaScript
        secure=settings.COOKIE_SECURE,       # set ALGOPATH_COOKIE_SECURE=1 behind TLS
        samesite=settings.COOKIE_SAMESITE,   # blocks the basic CSRF shape
        path=settings.COOKIE_PATH,
    )


def _clear_refresh_cookie(response: Response, site: str) -> None:
    response.delete_cookie(settings.COOKIE_NAMES[site], path=settings.COOKIE_PATH)


def _presented_session(request: Request, site: str) -> tuple[str, str | None]:
    """The refresh cookie to use, and the scope it belongs to.

    The academy cookie first: it is where every account's session lives. A
    site cookie is only a session from before accounts were academy-wide,
    renewed into the academy cookie the first time it is used.
    """
    for scope in (settings.ACADEMY_SITE, site):
        raw = request.cookies.get(settings.COOKIE_NAMES[scope])
        if raw:
            return scope, raw
    return site, None


def user_out(db: Session, user: User, site: str | None) -> UserOut:
    """The account as the browser sees it, for the site it is signed in to."""
    from ..enrollment import has_site_access
    out = UserOut.model_validate(user)
    out.course_access = {one: has_site_access(db, user, one) for one in settings.SITES}
    if site in settings.SITES:
        out.has_course_access = out.course_access[site]
    return out


def issue_session(db: Session, user: User, request: Request, response: Response,
                  site: str | None = None) -> LoginResponse:
    """Sign the account in: a rotating refresh cookie and a short access token.

    The one way a session is created — by signing in, by refreshing, and by
    signing up — so a new account is signed in exactly as an existing one.
    """
    raw, token_hash = new_refresh_token()
    db.add(RefreshToken(
        user_id=user.id,
        token_hash=token_hash,
        expires_at=utcnow() + dt.timedelta(days=settings.REFRESH_TOKEN_DAYS),
        user_agent=request.headers.get("user-agent", "")[:255],
        ip=client_ip(request),
    ))
    _set_refresh_cookie(response, user.site, raw)
    # An academy-wide session lives in the academy cookie. A site cookie left
    # from before accounts were academy-wide would otherwise be presented on a
    # later refresh, look like a replayed token, and end every session the
    # learner has — or outlive a sign-out. Every one the browser still holds
    # goes the first time the session is renewed.
    if user.site == settings.ACADEMY_SITE:
        for legacy in settings.SITES:
            if legacy == site or request.cookies.get(settings.COOKIE_NAMES[legacy]):
                _clear_refresh_cookie(response, legacy)
    access, expires_in = create_access_token(user.id, user.role, user.site)
    return LoginResponse(access_token=access, expires_in=expires_in,
                         user=user_out(db, user, site))


@router.post("/login", response_model=LoginResponse, dependencies=[Depends(same_origin)])
def login(site: str, payload: LoginRequest, request: Request, response: Response,
          db: Session = Depends(get_db)) -> LoginResponse:
    site = check_site(site)
    ip = client_ip(request)
    # Only failed attempts count against an address (see ratelimit.py): a
    # classroom behind one school address must be able to sign in together.
    if login_failures.blocked(ip, settings.LOGIN_RATE_LIMIT, settings.LOGIN_RATE_WINDOW_S):
        log.warning("sign-in throttled: address=%s site=%s", ip, site)
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many failed sign-in attempts. Wait a few minutes and try again.",
            headers={"Retry-After": str(settings.LOGIN_RATE_WINDOW_S)})

    email = payload.email.strip().lower()
    # This site's own account for that address, or an academy-wide
    # administrator's. The administrator takes precedence, so one password
    # works from every site's sign-in page.
    candidates = db.scalars(select(User).where(
        User.email == email, User.site.in_((site, settings.ADMIN_SITE)))).all()
    user = next((row for row in candidates if row.is_global), None)
    if user is None:
        user = candidates[0] if candidates else None

    # One message for every failure mode below, so the response cannot be
    # used to discover which addresses have accounts.
    generic = HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail="Incorrect email or password.")

    if user is None:
        # Spend comparable time on a missing user so the timing does not
        # distinguish "no such account" from "wrong password".
        verify_password(payload.password, DUMMY_PASSWORD_HASH)
        login_failures.record(ip, settings.LOGIN_RATE_WINDOW_S)
        log.info("sign-in failed: unknown address, site=%s from=%s", site, ip)
        raise generic

    if user.is_locked:
        raise HTTPException(
            status_code=status.HTTP_423_LOCKED,
            detail="This account is temporarily locked after repeated failed sign-ins. "
                   "Try again shortly, or ask an administrator to reset it.")

    if not verify_password(payload.password, user.password_hash):
        login_failures.record(ip, settings.LOGIN_RATE_WINDOW_S)
        log.info("sign-in failed: wrong password, user=%s site=%s from=%s", user.id, site, ip)
        user.failed_attempts += 1
        if user.failed_attempts >= settings.MAX_FAILED_LOGINS:
            user.locked_until = utcnow() + dt.timedelta(minutes=settings.LOCKOUT_MINUTES)
            user.failed_attempts = 0
            log.warning("account locked after repeated failures: user=%s", user.id)
            record_audit(db, actor=None, action="account.locked", site=site,
                         target_email=user.email_display, ip=ip,
                         detail={"reason": "failed sign-in limit"})
        db.commit()
        raise generic

    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN,
                            detail="This account has been deactivated. Contact an administrator.")

    # Success.
    user.failed_attempts = 0
    user.locked_until = None
    user.last_login_at = utcnow()
    if needs_rehash(user.password_hash):
        user.password_hash = hash_password(payload.password)

    result = issue_session(db, user, request, response, site)
    record_audit(db, actor=user, action="auth.login", site=site,
                 target_email=user.email_display, ip=ip)
    db.commit()
    return result


@router.post("/refresh", response_model=LoginResponse, dependencies=[Depends(same_origin)])
def refresh(site: str, request: Request, response: Response,
            db: Session = Depends(get_db)) -> LoginResponse:
    site = check_site(site)
    scope, raw = _presented_session(request, site)
    if not raw:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail="No session to refresh.")

    row = db.scalar(select(RefreshToken).where(RefreshToken.token_hash == hash_refresh_token(raw)))
    # Two tabs opened together, or a refresh whose response was lost on the
    # network and is retried, present the token another request has just
    # rotated. Treating that as theft would sign the learner out everywhere —
    # in the middle of an examination. So a token replaced by rotation within
    # the last minute gets a fresh session of its own, as the page guard
    # allows (pageguard.rotated_moments_ago). A token revoked by signing out,
    # a reset or deactivation, or reused later than that, is still a replay.
    if row is not None and row.revoked_at is not None and rotated_moments_ago(db, row):
        user = db.get(User, row.user_id)
        if user is None or not user.is_active or not user.can_open(site):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                                detail="This account is no longer active.")
        result = issue_session(db, user, request, response, site)
        db.commit()
        return result

    if row is None or row.revoked_at is not None:
        # A revoked token being presented means it was replayed — most
        # likely stolen. Drop every session this user has.
        if row is not None:
            for t in db.scalars(select(RefreshToken).where(
                    RefreshToken.user_id == row.user_id,
                    RefreshToken.revoked_at.is_(None))):
                t.revoked_at = utcnow()
            record_audit(db, actor=None, action="auth.refresh_replay", site=site,
                         target_email="", ip=client_ip(request),
                         detail={"user_id": row.user_id})
            db.commit()
        _clear_refresh_cookie(response, scope)
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail="Session is no longer valid. Sign in again.")

    expires_at = row.expires_at
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=dt.timezone.utc)
    if expires_at <= utcnow():
        row.revoked_at = utcnow()
        db.commit()
        _clear_refresh_cookie(response, scope)
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail="Session expired. Sign in again.")

    user = db.get(User, row.user_id)
    if user is None or not user.is_active or not user.can_open(site):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail="This account is no longer active.")

    row.revoked_at = utcnow()                    # rotation: one use per token
    result = issue_session(db, user, request, response, site)
    db.commit()
    return result


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT, response_model=None,
             dependencies=[Depends(same_origin)])
def logout(site: str, request: Request, response: Response,
           db: Session = Depends(get_db)) -> None:
    site = check_site(site)
    # An account holds one session for the whole academy, so signing out of a
    # site signs out of all of them — the honest reading of one session, and
    # what the sign-out button says. Any site cookie left from before accounts
    # were academy-wide is ended too, whichever site it was for, so nothing is
    # left that could sign the browser back in.
    ended = dict.fromkeys((settings.ACADEMY_SITE, site))
    for scope in (settings.ACADEMY_SITE, *settings.SITES):
        raw = request.cookies.get(settings.COOKIE_NAMES[scope])
        if raw:
            row = db.scalar(select(RefreshToken).where(
                RefreshToken.token_hash == hash_refresh_token(raw)))
            if row is not None and row.revoked_at is None:
                row.revoked_at = utcnow()
            ended[scope] = None
    for scope in ended:
        _clear_refresh_cookie(response, scope)
    db.commit()


@router.get("/me", response_model=UserOut)
def me(site: str, user: User = Depends(get_account),
       db: Session = Depends(get_db)) -> UserOut:
    return user_out(db, user, site)


@router.post("/change-password", response_model=UserOut)
def change_password(site: str, payload: ChangePasswordRequest, request: Request,
                    user: User = Depends(per_user("password-change", "PASSWORD_CHANGE_LIMIT", 900)),
                    db: Session = Depends(get_db)) -> UserOut:
    if not verify_password(payload.current_password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Your current password is not correct.")
    if payload.new_password == payload.current_password:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="The new password must be different from the current one.")
    problems = password_problems(payload.new_password)
    if problems:
        raise HTTPException(status_code=422,
                            detail="Password " + "; ".join(problems) + ".")

    user.password_hash = hash_password(payload.new_password)
    user.must_change_password = False

    # Changing a password ends every other session.
    for t in db.scalars(select(RefreshToken).where(
            RefreshToken.user_id == user.id, RefreshToken.revoked_at.is_(None))):
        t.revoked_at = utcnow()

    record_audit(db, actor=user, action="auth.password_changed", site=check_site(site),
                 target_email=user.email_display, ip=client_ip(request))
    db.commit()
    return UserOut.model_validate(user)
