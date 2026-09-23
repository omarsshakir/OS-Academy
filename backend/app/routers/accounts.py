# -*- coding: utf-8 -*-
"""Self-service accounts: sign up, verify an email address, reset a password.

Routes live beside sign-in, under /api/{site}/auth, and create exactly the
account an administrator creates in the console: one learner account on that
site, its password hashed with the same argon2id, signed in with the same
refresh cookie and access token. There is no second account system.

A self-registered account opens nothing it has not paid for: course access is
an enrollment (see enrollment.py), which the sign-up page does not create.

Enumeration. Signing up with an address that already has an account on the
site says so — the learner needs to know to sign in instead, and the answer
("that address is taken") is the same one any sign-up form gives. A password
reset request answers identically whether or not the address exists.
"""
from __future__ import annotations

import datetime as dt
import logging

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import emailer
from ..accountrules import clashing_account, issue_token, spend_token, token_was_used
from ..config import settings
from ..database import get_db
from ..deps import check_site, client_ip, get_current_user, record_audit, same_origin
from ..models import RefreshToken, User, utcnow
from ..ratelimit import per_account
from ..schemas import (
    PasswordResetConfirm, PasswordResetRequest, RegisterRequest, RegisterResponse, TokenRequest,
)
from ..security import hash_password, password_problems
from .auth import issue_session

router = APIRouter(prefix="/api/{site}/auth", tags=["accounts"])
log = logging.getLogger("os_academy.accounts")

BRAND = emailer.BRAND
GENERIC_RESET = ("If an account exists for that address, we've sent it a link to reset the "
                 "password. The link works for {minutes} minutes.")


def _limit(key: str, limit: int, window_s: int, message: str) -> None:
    if limit > 0 and not per_account.hit(key, limit, window_s):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail=message,
                            headers={"Retry-After": str(window_s)})


def _password_errors(password: str, confirmation: str) -> None:
    if password != confirmation:
        raise HTTPException(status_code=422, detail="The two passwords do not match.")
    problems = password_problems(password)
    if problems:
        raise HTTPException(status_code=422, detail="Password " + "; ".join(problems) + ".")


# --------------------------------------------------------------------------
# sign up
# --------------------------------------------------------------------------
@router.post("/register", response_model=RegisterResponse, status_code=status.HTTP_201_CREATED,
             dependencies=[Depends(same_origin)])
def register(site: str, payload: RegisterRequest, request: Request, response: Response,
             db: Session = Depends(get_db)) -> RegisterResponse:
    site = check_site(site)
    if not settings.SIGNUP_ENABLED:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN,
                            detail="New accounts cannot be created right now.")
    ip = client_ip(request)
    _limit(f"signup:{ip}", settings.SIGNUP_LIMIT, 3600,
           "Too many accounts have been created from this network. Try again later.")
    if not payload.accept_terms:
        raise HTTPException(status_code=422,
                            detail="Please accept the Terms of Service and Privacy Policy.")
    _password_errors(payload.password, payload.password_confirmation)

    email = str(payload.email).strip().lower()
    # One account per person for the whole academy, whichever course page they
    # signed up from: the address must be free everywhere.
    if clashing_account(db, email, settings.ACADEMY_SITE) is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An OS Academy account with this email address already exists. "
                   "Sign in, or reset your password.")

    now = utcnow()
    # The account opens no course by itself: an enrollment does, through a
    # payment or an administrator.
    user = User(site=settings.ACADEMY_SITE, email=email, email_display=str(payload.email).strip(),
                full_name=payload.full_name, role="student",
                password_hash=hash_password(payload.password), must_change_password=False,
                signup_source="self", terms_accepted_at=now)
    db.add(user)
    db.flush()
    record_audit(db, actor=user, action="account.registered", site=site,
                 target_email=user.email_display, ip=ip)
    token = issue_token(db, user, "verify_email",
                        dt.timedelta(hours=settings.VERIFY_TOKEN_HOURS))
    session = issue_session(db, user, request, response, site)
    db.commit()
    log.info("account registered: user=%s site=%s", user.id, site)

    if not settings.EMAIL_VERIFICATION_REQUIRED:
        state = "not_required"
    elif emailer.email_available():
        emailer.send_welcome_and_verify(to=user.email_display, name=user.full_name,
                                        site=site, token=token,
                                        base=emailer.page_base(request))
        state = "queued"
    else:
        state = "unavailable"
    return RegisterResponse(**session.model_dump(), verification_email=state)


# --------------------------------------------------------------------------
# email verification
# --------------------------------------------------------------------------
@router.post("/verify-email")
def verify_email(site: str, payload: TokenRequest, db: Session = Depends(get_db)) -> dict:
    """Confirm an address from the link in the email. The link is the proof."""
    check_site(site)
    row = spend_token(db, payload.token, "verify_email")
    if row is None:
        used = token_was_used(db, payload.token, "verify_email")
        user = db.get(User, used.user_id) if used else None
        if user is not None and user.email_verified_at is not None:
            return {"verified": True, "detail": "Your email address is already verified."}
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="This verification link is invalid or has expired. "
                                   "Sign in and ask for a new one.")
    user = db.get(User, row.user_id)
    # The link proves the address it was sent to — not one changed since.
    if user is None or user.email != row.email:
        db.commit()
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="This verification link is no longer valid.")
    if user.email_verified_at is None:
        user.email_verified_at = utcnow()
        record_audit(db, actor=user, action="account.email_verified", site=check_site(site),
                     target_email=user.email_display)
    db.commit()
    return {"verified": True, "detail": "Thank you — your email address is verified."}


@router.post("/verify-email/resend", status_code=status.HTTP_202_ACCEPTED)
def resend_verification(site: str, request: Request, user: User = Depends(get_current_user),
                        db: Session = Depends(get_db)) -> dict:
    check_site(site)
    if user.email_verified_at is not None:
        return {"detail": "Your email address is already verified."}
    _limit(f"verify-resend:{user.id}", 3, 3600,
           "A verification email was sent recently. Check your inbox, or try again later.")
    if not emailer.email_available():
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                            detail="This server cannot send email yet. Please contact the "
                                   "academy's administrators.")
    user = db.get(User, user.id)
    token = issue_token(db, user, "verify_email", dt.timedelta(hours=settings.VERIFY_TOKEN_HOURS))
    db.commit()
    emailer.send_verify(to=user.email_display, name=user.full_name,
                        site=user.site if user.site in settings.SITES else site, token=token,
                        base=emailer.page_base(request))
    return {"detail": f"We've sent a new verification link to {user.email_display}."}


# --------------------------------------------------------------------------
# password reset
# --------------------------------------------------------------------------
@router.post("/password-reset", status_code=status.HTTP_202_ACCEPTED,
             dependencies=[Depends(same_origin)])
def request_password_reset(site: str, payload: PasswordResetRequest, request: Request,
                           db: Session = Depends(get_db)) -> dict:
    site = check_site(site)
    if not emailer.email_available():
        # Saying "we've sent you a link" when nothing can be sent would leave
        # the learner waiting for an email that never comes.
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                            detail="Password reset by email is not available yet. Ask an "
                                   "administrator to reset your password.")
    ip = client_ip(request)
    email = str(payload.email).strip().lower()
    message = "Too many password reset requests. Try again later."
    _limit(f"reset-ip:{ip}", settings.RESET_LIMIT * 4, 3600, message)
    _limit(f"reset-email:{site}:{email}", settings.RESET_LIMIT, 3600, message)

    candidates = db.scalars(select(User).where(
        User.email == email, User.site.in_((site, settings.ADMIN_SITE)))).all()
    user = next((row for row in candidates if row.is_global), None) or \
        (candidates[0] if candidates else None)
    if user is not None and user.is_active:
        token = issue_token(db, user, "reset_password",
                            dt.timedelta(minutes=settings.RESET_TOKEN_MINUTES))
        record_audit(db, actor=None, action="auth.password_reset_requested", site=site,
                     target_email=user.email_display, ip=ip)
        db.commit()
        emailer.send_password_reset(to=user.email_display, name=user.full_name or "there",
                                    site=site, token=token, base=emailer.page_base(request))
        log.info("password reset requested: user=%s site=%s", user.id, site)
    answer = {"detail": GENERIC_RESET.format(minutes=settings.RESET_TOKEN_MINUTES)}
    if emailer.delivery() == "outbox":
        # Development sends nothing: the message is written to a file. Saying
        # so is the difference between "it works" and a developer waiting for
        # an email that was never going to arrive. This sentence depends on
        # the server's configuration alone — never on whether the address has
        # an account — so it tells an enumerating caller nothing.
        answer["delivery"] = (
            "This server is in development and has no SMTP configured, so the message was "
            f"written to its outbox ({settings.EMAIL_OUTBOX_DIR}) instead of being sent.")
    return answer


@router.post("/password-reset/confirm", dependencies=[Depends(same_origin)])
def confirm_password_reset(site: str, payload: PasswordResetConfirm, request: Request,
                           db: Session = Depends(get_db)) -> dict:
    site = check_site(site)
    ip = client_ip(request)
    _limit(f"reset-confirm:{ip}", 30, 3600, "Too many attempts. Try again later.")
    _password_errors(payload.new_password, payload.new_password_confirmation)
    row = spend_token(db, payload.token, "reset_password")
    user = db.get(User, row.user_id) if row else None
    if row is None or user is None or not user.is_active or user.email != row.email:
        db.commit()
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="This password reset link is invalid or has expired. "
                                   "Ask for a new one.")
    user.password_hash = hash_password(payload.new_password)
    user.must_change_password = False
    user.failed_attempts = 0
    user.locked_until = None
    # The link reached this address, so the address is the learner's.
    if user.email_verified_at is None:
        user.email_verified_at = utcnow()
    # A new password ends every session, on every device.
    for token in db.scalars(select(RefreshToken).where(
            RefreshToken.user_id == user.id, RefreshToken.revoked_at.is_(None))):
        token.revoked_at = utcnow()
    record_audit(db, actor=user, action="auth.password_reset_by_email", site=site,
                 target_email=user.email_display, ip=ip)
    db.commit()
    log.info("password reset completed: user=%s site=%s", user.id, site)
    emailer.send_password_changed(to=user.email_display, name=user.full_name or "there")
    return {"detail": "Your password has been changed. Sign in with your new password."}
