# -*- coding: utf-8 -*-
"""Sign in, refresh, sign out, and change your own password — per site.

Every route lives under /api/{site}/auth, where site is programming
(AIGoPath), turkish (TurkishPath) or kurdish (KurdishPath). Each site has its
own learner accounts and its own refresh cookie: one learner's AIGoPath
session never opens TurkishPath, and signing out of one site leaves the
others signed in.

Administrators are the deliberate exception. An administrator account is
academy-wide: the same address and password sign in from any site's page, and
the session gets the academy-wide cookie, which every site accepts. So an
administrator signs in once and is signed in everywhere — and signing out
anywhere ends that one session everywhere.
"""
from __future__ import annotations

import datetime as dt
import time
from collections import defaultdict, deque

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..config import settings
from ..database import get_db
from ..deps import check_site, client_ip, get_current_user, record_audit
from ..models import RefreshToken, User, utcnow
from ..schemas import ChangePasswordRequest, LoginRequest, LoginResponse, UserOut
from ..security import (
    create_access_token, hash_password, hash_refresh_token, needs_rehash,
    new_refresh_token, password_problems, verify_password,
)

router = APIRouter(prefix="/api/{site}/auth", tags=["auth"])

# Per-IP login throttle, shared by all sites. In-process is the right size for
# a single-node deployment; a multi-node one would move this to Redis.
_attempts: dict[str, deque[float]] = defaultdict(deque)


def _throttled(ip: str) -> bool:
    now = time.monotonic()
    window = settings.LOGIN_RATE_WINDOW_S
    bucket = _attempts[ip]
    while bucket and now - bucket[0] > window:
        bucket.popleft()
    if len(bucket) >= settings.LOGIN_RATE_LIMIT:
        return True
    bucket.append(now)
    return False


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


def _issue_session(db: Session, user: User, request: Request, response: Response) -> LoginResponse:
    raw, token_hash = new_refresh_token()
    db.add(RefreshToken(
        user_id=user.id,
        token_hash=token_hash,
        expires_at=utcnow() + dt.timedelta(days=settings.REFRESH_TOKEN_DAYS),
        user_agent=request.headers.get("user-agent", "")[:255],
        ip=client_ip(request),
    ))
    _set_refresh_cookie(response, user.site, raw)
    access, expires_in = create_access_token(user.id, user.role, user.site)
    return LoginResponse(access_token=access, expires_in=expires_in,
                         user=UserOut.model_validate(user))


@router.post("/login", response_model=LoginResponse)
def login(site: str, payload: LoginRequest, request: Request, response: Response,
          db: Session = Depends(get_db)) -> LoginResponse:
    site = check_site(site)
    ip = client_ip(request)
    if _throttled(ip):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many sign-in attempts. Wait a few minutes and try again.")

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
        verify_password(payload.password, "$argon2id$v=19$m=65536,t=3,p=4$"
                                          "c29tZXNhbHRzb21lc2FsdA$" + "x" * 43)
        raise generic

    if user.is_locked:
        raise HTTPException(
            status_code=status.HTTP_423_LOCKED,
            detail="This account is temporarily locked after repeated failed sign-ins. "
                   "Try again shortly, or ask an administrator to reset it.")

    if not verify_password(payload.password, user.password_hash):
        user.failed_attempts += 1
        if user.failed_attempts >= settings.MAX_FAILED_LOGINS:
            user.locked_until = utcnow() + dt.timedelta(minutes=settings.LOCKOUT_MINUTES)
            user.failed_attempts = 0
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

    result = _issue_session(db, user, request, response)
    record_audit(db, actor=user, action="auth.login", site=site,
                 target_email=user.email_display, ip=ip)
    db.commit()
    return result


@router.post("/refresh", response_model=LoginResponse)
def refresh(site: str, request: Request, response: Response,
            db: Session = Depends(get_db)) -> LoginResponse:
    site = check_site(site)
    # A learner's session is this site's cookie; an administrator's is the
    # academy-wide one. Whichever it is, it rotates in its own place.
    scope, raw = site, request.cookies.get(settings.COOKIE_NAMES[site])
    if not raw:
        scope = settings.ADMIN_SITE
        raw = request.cookies.get(settings.COOKIE_NAMES[scope])
    if not raw:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail="No session to refresh.")

    row = db.scalar(select(RefreshToken).where(RefreshToken.token_hash == hash_refresh_token(raw)))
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
    result = _issue_session(db, user, request, response)
    db.commit()
    return result


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT, response_model=None)
def logout(site: str, request: Request, response: Response,
           db: Session = Depends(get_db)) -> None:
    site = check_site(site)
    # An administrator holds one session for the whole academy, so signing out
    # of a site signs them out of all of them — the honest reading of one
    # session, and what the sign-out button tells them.
    scope, raw = site, request.cookies.get(settings.COOKIE_NAMES[site])
    if not raw:
        scope = settings.ADMIN_SITE
        raw = request.cookies.get(settings.COOKIE_NAMES[scope])
    if raw:
        row = db.scalar(select(RefreshToken).where(
            RefreshToken.token_hash == hash_refresh_token(raw)))
        if row is not None and row.revoked_at is None:
            row.revoked_at = utcnow()
            db.commit()
    # Cookie removal is applied from the injected response object.
    _clear_refresh_cookie(response, scope)


@router.get("/me", response_model=UserOut)
def me(user: User = Depends(get_current_user)) -> UserOut:
    return UserOut.model_validate(user)


@router.post("/change-password", response_model=UserOut)
def change_password(site: str, payload: ChangePasswordRequest, request: Request,
                    user: User = Depends(get_current_user),
                    db: Session = Depends(get_db)) -> UserOut:
    if not verify_password(payload.current_password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Your current password is not correct.")
    if payload.new_password == payload.current_password:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="The new password must be different from the current one.")
    problems = password_problems(payload.new_password)
    if problems:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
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
