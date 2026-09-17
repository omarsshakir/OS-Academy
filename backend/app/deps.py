# -*- coding: utf-8 -*-
"""Shared dependencies: the signed-in account of a site, and the admin gate."""
from __future__ import annotations

from typing import Optional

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


def client_ip(request: Request) -> str:
    """Best-effort client address.

    X-Forwarded-For is only trusted for its first hop and only when a proxy
    actually set it; behind no proxy it is attacker-controlled, so it is
    used for logging and throttling but never for authorisation.
    """
    fwd = request.headers.get("x-forwarded-for", "")
    if fwd:
        return fwd.split(",")[0].strip()[:64]
    return (request.client.host if request.client else "")[:64]


def check_site(site: str) -> str:
    """404 for anything that is not one of the academy's sites."""
    if site not in settings.SITES:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Unknown site.")
    return site


def _authenticate(site: str, request: Request,
                  creds: Optional[HTTPAuthorizationCredentials], db: Session) -> User:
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
    # Learners have separate accounts per site, so a learner's token opens
    # only the site that issued it. An administrator's token carries the
    # academy-wide site and opens all of them.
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


def programming_user(
    request: Request,
    creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer),
    db: Session = Depends(get_db),
) -> User:
    """The signed-in AIGoPath account, for routes that exist only on that site."""
    return _authenticate("programming", request, creds, db)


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
