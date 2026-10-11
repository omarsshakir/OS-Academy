# -*- coding: utf-8 -*-
"""Shared dependencies: the signed-in account of a site, and the admin gate."""
from __future__ import annotations

from typing import Optional
from urllib.parse import urlsplit

from fastapi import Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from .config import settings
from .database import get_db
from .models import AuditLog, User
from .security import decode_access_token

# auto_error=False so a missing header produces our own 401 with a useful
# message rather than FastAPI's bare "Not authenticated".
bearer = HTTPBearer(auto_error=False)


async def same_origin(request: Request) -> None:
    """Refuse a cookie-authenticated request sent by another website.

    Sign-in, refresh and sign-out are the endpoints a browser authenticates
    with the session cookie alone, so they are the ones a forged cross-site
    request could drive. The SameSite=Lax cookie already keeps it off such a
    request; this is the second lock. A browser always names the page's origin
    on a POST, and the academy's own pages share the API's origin, so any other
    Origin is refused. Requests with no Origin — scripts, the command line,
    health checks — carry no ambient cookie of a victim and are let through.
    ALGOPATH_ALLOWED_ORIGINS lists extra origins for a deliberate split set-up.
    """
    origin = request.headers.get("origin")
    if origin is None:
        return
    # The address the browser used: Host, or the proxy's X-Forwarded-Host when
    # a reverse proxy rewrites Host. A page on another site cannot set either —
    # a custom header on a cross-site fetch needs a CORS preflight, which this
    # server never grants.
    hosts = {(request.headers.get("host") or "").lower(),
             (request.headers.get("x-forwarded-host") or "").split(",")[0].strip().lower()}
    hosts.discard("")
    allowed = {o.strip().lower().rstrip("/") for o in settings.ALLOWED_ORIGINS.split(",") if o.strip()}
    netloc = urlsplit(origin).netloc.lower() if origin != "null" else ""
    if (netloc and netloc in hosts) or origin.lower().rstrip("/") in allowed:
        return
    raise HTTPException(status_code=status.HTTP_403_FORBIDDEN,
                        detail="This request did not come from an OS Academy page.")


def client_ip(request: Request) -> str:
    """The client's address, as far as the server can trust it.

    This is request.client.host and nothing else. uvicorn sets it from
    X-Forwarded-For only when the connection arrives from a trusted proxy
    (ALGOPATH_TRUSTED_PROXIES, wired up in run.py), and then takes the entry
    that proxy added — the last one — which the client cannot forge.

    It used to read the FIRST X-Forwarded-For entry directly. That entry is
    written by the client: anyone could send a different address on every
    request and never be throttled, whatever the proxy set up.

    One case needs help: when every X-Forwarded-For entry is itself a trusted
    proxy — a request made on the server through nginx, such as a smoke test
    or a monitor — uvicorn 0.30/0.31 sets the host to None. The last entry is
    then the address nginx saw, which is necessarily a trusted one.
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


# What a learner is told about their own account. Deliberately the
# same for rejected and suspended: neither needs to know which, and an
# administrator's reasoning is never shown to the account it is about.
APPROVAL_MESSAGES = {
    "pending": ("Your account has been created successfully and is awaiting administrator "
                "approval. You will receive access once your account is approved."),
    "rejected": ("This account does not have access to OS Academy. If you believe this is a "
                 "mistake, contact the academy."),
    "suspended": ("This account does not have access to OS Academy. If you believe this is a "
                  "mistake, contact the academy."),
}
UNAPPROVED = APPROVAL_MESSAGES["rejected"]


def _require_approved(user: User) -> None:
    """The gate. An administrator passes; everyone else needs approval.

    403, not 401: the account is authenticated and its session is valid, so
    signing in again would change nothing. A 401 would also make the browser
    discard the session, and a pending learner would never see why.
    """
    if user.is_approved:
        return
    raise HTTPException(
        status_code=status.HTTP_403_FORBIDDEN,
        detail=APPROVAL_MESSAGES.get(user.approval_status, UNAPPROVED))


def _authenticate(site: str, request: Request,
                  creds: Optional[HTTPAuthorizationCredentials], db: Session,
                  *, require_approval: bool = True) -> User:
    if creds is None or not creds.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Sign in to continue.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    payload = decode_access_token(creds.credentials)
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Your session has expired. Sign in again.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    # An academy-wide token opens every site; a token from an account migration
    # 0005 left on one site opens only that one. Opening a site is not holding
    # its course: that is enrollment.has_course_access, checked by the course's
    # own routes (require_course_access, programming_user) and the page guard.
    if payload.get("site") not in (site, settings.ADMIN_SITE):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="This session belongs to a different site. Sign in to this site.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    try:
        user_id = int(payload["sub"])
    except (KeyError, TypeError, ValueError):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Malformed token.")

    user = db.get(User, user_id)
    if user is None or not user.is_active or not user.can_open(site):
        # Deactivating an account takes effect on the next request rather
        # than waiting for the access token to expire.
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail="This account is no longer active.")
    # Approval is checked here, in the one place every authenticated route
    # passes through, so no route can forget it. The few routes that must work
    # for an unapproved account (reading its own status, signing out, changing
    # its own password) ask with require_approval=False.
    if require_approval:
        _require_approved(user)
    request.state.user = user
    return user


def get_current_user(
    site: str,
    request: Request,
    creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer),
    db: Session = Depends(get_db),
) -> User:
    """The signed-in account of the site named in the path (/api/{site}/…)."""
    return _authenticate(check_site(site), request, creds, db)


def get_account(
    site: str,
    request: Request,
    creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer),
    db: Session = Depends(get_db),
) -> User:
    """The signed-in account whatever its approval status.

    Only for routes about the account itself: reading its own status so the
    pending message can be shown, signing out, and changing its own password.
    It opens nothing protected, and it cannot change the account's status.
    """
    return _authenticate(check_site(site), request, creds, db, require_approval=False)


COURSE_LOCKED = "This course is not part of your account yet."


def _require_access(user: User, site: str, db: Session) -> User:
    from .enrollment import has_site_access   # enrollment imports this module
    if not has_site_access(db, user, site):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=COURSE_LOCKED)
    return user


def require_course_access(
    site: str,
    request: Request,
    creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer),
    db: Session = Depends(get_db),
) -> User:
    """A signed-in account of this site that holds the site's paid course.

    Used as a router-level dependency on the course's own APIs (the language
    examinations), so every route behind it is paid for without each route
    having to remember to ask. Administrators pass, as they open every site.
    """
    return _require_access(_authenticate(check_site(site), request, creds, db), site, db)


def programming_user(
    request: Request,
    creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer),
    db: Session = Depends(get_db),
) -> User:
    """The signed-in AIGoPath account for AIGoPath's own course APIs (the Exam
    Hall), which belong to the paid AIGoPath course: the account must hold it."""
    return _require_access(_authenticate("programming", request, creds, db), "programming", db)


def require_admin(user: User = Depends(get_current_user)) -> User:
    """An administrator: academy-wide, so they manage every site's accounts."""
    if not user.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN,
                            detail="Administrator access is required.")
    return user


def record_audit(db: Session, *, actor: Optional[User], action: str,
                 target_email: str = "", detail: Optional[dict] = None,
                 ip: str = "", site: Optional[str] = None) -> None:
    db.add(AuditLog(
        # Entries are filed under the site they concern, never under "all":
        # an administrator's action belongs in the log of the site it changed.
        site=site or (actor.site if actor and not actor.is_global else "programming"),
        actor_id=actor.id if actor else None,
        actor_email=actor.email_display if actor else "",
        action=action,
        target_email=target_email,
        detail=detail or {},
        ip=ip,
    ))
