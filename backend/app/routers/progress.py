# -*- coding: utf-8 -*-
"""Learning progress saved to a site account.

Each site keeps its progress in the browser under its own storage prefix,
exactly as it did as a standalone site. When a learner is signed in to a site,
the web app mirrors that site's keys to their account on that site:

    programming   algopath-*          AIGoPath lessons, XP, Bug Bounty
    turkish       turkishpath:v1:*    TurkishPath lessons, reviews, settings
    kurdish       skk:v1:*            KurdishPath exercise results, favourites
    english       englishpath:v1:*    EnglishPath lessons, reviews, vocabulary

Routes live under /api/{site}/progress and act on the signed-in account for
the site in the path. A write may only contain that site's keys — enforced
here, not only in the browser. Administrators are academy-wide, so one
administrator account keeps a separate record for each site they learn on.

Writes are optimistic: the client sends the revision it last saw, and a
write based on an older revision is refused with 409, so two devices cannot
silently overwrite each other. The web app then asks the learner which copy
to keep.
"""
from __future__ import annotations

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..config import settings
from ..database import get_db
from ..deps import check_site, get_current_user
from ..models import PlatformProgress, User, utcnow
from ..schemas import ProgressRecord, ProgressSaved, ProgressWrite

router = APIRouter(prefix="/api/{site}/progress", tags=["progress"])

PLATFORM_PREFIXES: dict[str, str] = {
    "programming": "algopath-",
    "turkish": "turkishpath:v1:",
    "kurdish": "skk:v1:",
    "english": "englishpath:v1:",
}
MAX_KEY_LENGTH = 200


def _find(db: Session, user: User, site: str) -> Optional[PlatformProgress]:
    return db.scalar(select(PlatformProgress).where(
        PlatformProgress.user_id == user.id, PlatformProgress.platform == site))


def _record(site: str, row: Optional[PlatformProgress]) -> ProgressRecord:
    # An account with nothing saved yet reads as revision 0 with no data.
    if row is None:
        return ProgressRecord(platform=site, revision=0, updated_at=None, data={})
    return ProgressRecord(platform=site, revision=row.revision,
                          updated_at=row.updated_at, data=row.data or {})


def _conflict() -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_409_CONFLICT,
        detail="This progress was saved from another device since this one last synced.")


@router.get("", response_model=ProgressRecord)
def read_progress(site: str, user: User = Depends(get_current_user),
                  db: Session = Depends(get_db)) -> ProgressRecord:
    site = check_site(site)
    return _record(site, _find(db, user, site))


@router.put("", response_model=ProgressSaved)
def save_progress(site: str, payload: ProgressWrite, user: User = Depends(get_current_user),
                  db: Session = Depends(get_db)) -> ProgressSaved:
    site = check_site(site)
    prefix = PLATFORM_PREFIXES[site]

    refused = next((key for key in payload.data
                    if not key.startswith(prefix) or len(key) > MAX_KEY_LENGTH), None)
    if refused is not None:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"{site} progress may only contain keys starting with "
                   f"'{prefix}' (refused: {refused[:60]!r}).")

    size = sum(len(k.encode("utf-8")) + len(v.encode("utf-8")) for k, v in payload.data.items())
    if len(payload.data) > settings.PROGRESS_MAX_KEYS or size > settings.PROGRESS_MAX_BYTES:
        raise HTTPException(status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                            detail="This progress is too large to save to the account.")

    row = _find(db, user, site)
    current = row.revision if row is not None else 0
    # No base revision means "this device has never synced": fine for an
    # empty record, a conflict for one another device already saved.
    if (payload.base_revision or 0) != current:
        raise _conflict()

    now = utcnow()
    if row is None:
        db.add(PlatformProgress(user_id=user.id, platform=site, data=payload.data,
                                revision=1, size_bytes=size, updated_at=now))
        try:
            db.commit()
        except IntegrityError:
            # Another request created the record between our read and write.
            db.rollback()
            raise _conflict()
        return ProgressSaved(platform=site, revision=1, updated_at=now)

    # Compare-and-set on the revision, so two simultaneous writes from the
    # same base cannot both succeed.
    result = db.execute(
        update(PlatformProgress)
        .where(PlatformProgress.id == row.id, PlatformProgress.revision == current)
        .values(data=payload.data, revision=current + 1, size_bytes=size, updated_at=now)
        .execution_options(synchronize_session=False))
    if result.rowcount != 1:
        db.rollback()
        raise _conflict()
    db.commit()
    return ProgressSaved(platform=site, revision=current + 1, updated_at=now)


@router.delete("", status_code=status.HTTP_204_NO_CONTENT, response_model=None)
def delete_progress(site: str, user: User = Depends(get_current_user),
                    db: Session = Depends(get_db)) -> None:
    """Reset what this account has saved for the site in the path."""
    row = _find(db, user, check_site(site))
    if row is not None:
        db.delete(row)
        db.commit()
