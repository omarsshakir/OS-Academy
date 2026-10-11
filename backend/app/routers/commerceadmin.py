# -*- coding: utf-8 -*-
"""The administrators' course console: /api/{site}/admin/commerce/*.

  GET   overview                  the catalogue, and who holds what
  GET   products                  PATCH products/{slug}    POST products
  GET   enrollments               POST enrollments         POST enrollments/{id}/revoke
  GET   events                    the commerce ledger

Granting and revoking a course is an administrator's act, recorded in the
ledger and the audit log. Nothing here is driven by a payment: an approved
learner is granted courses, and that grant is the access.
"""

from __future__ import annotations

import datetime as dt
import logging
from typing import Literal, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from pydantic import BaseModel, Field
from sqlalchemy import func, or_, select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .. import emailer
from ..background import record_status
from ..config import settings
from ..database import get_db
from ..deps import client_ip, record_audit, require_admin
from ..enrollment import grant, record_event, revoke
from ..models import (
    CommerceEvent, CourseEnrollment, Product, User, utcnow,
)
from ..ratelimit import per_account
from ..schemas import as_utc
from .commerce import price_text

router = APIRouter(prefix="/api/{site}/admin/commerce", tags=["commerce-admin"],
                   dependencies=[Depends(require_admin)])
log = logging.getLogger("os_academy.commerce")

REFUND_FLOW = {"refund_requested": ("confirmed",),
               "refund_pending": ("confirmed", "refund_requested"),
               "refunded": ("confirmed", "refund_requested", "refund_pending")}
CONFIRMABLE = ("pending", "detected", "confirming", "manual_review", "expired", "cancelled")


# --------------------------------------------------------------------------
# overview
# --------------------------------------------------------------------------
@router.get("/overview")
def overview(db: Session = Depends(get_db)) -> dict:
    """What the console shows first: the catalogue, and who holds what."""
    products = db.scalars(select(Product).order_by(Product.sort_order, Product.id)).all()
    active = db.scalar(select(func.count(CourseEnrollment.id)).where(
        CourseEnrollment.status == "active")) or 0
    by_source = dict(db.execute(
        select(CourseEnrollment.source, func.count(CourseEnrollment.id))
        .where(CourseEnrollment.status == "active")
        .group_by(CourseEnrollment.source)).all())
    approvals = dict(db.execute(
        select(User.approval_status, func.count(User.id)).group_by(User.approval_status)).all())
    return {
        "products": [_product_row(p) for p in products],
        "enrollments": {"active": active, "by_source": by_source},
        "accounts": {"by_approval_status": approvals},
    }

def _write_limit(admin: User) -> None:
    if not per_account.hit(f"admin-write:{admin.id}", settings.ADMIN_WRITE_LIMIT, 60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                            detail="Too many changes in a minute. Wait a moment.",
                            headers={"Retry-After": "60"})


class Reason(BaseModel):
    reason: str = Field(min_length=5, max_length=1000)

def _cents(value: str) -> int:
    try:
        whole, _, frac = value.strip().partition(".")
        if not whole.isdigit() or (frac and (not frac.isdigit() or len(frac) > 2)):
            raise ValueError
        return int(whole) * 100 + int(frac.ljust(2, "0") or 0)
    except ValueError:
        raise HTTPException(status_code=422, detail="Enter the price as dollars, e.g. 300 or 300.00.")

def _iso(value):
    value = as_utc(value)
    return value.isoformat() if value else None

def _product_row(product: Product) -> dict:
    return {"id": product.id, "slug": product.slug, "site": product.site, "title": product.title,
            "description": product.description, "language": product.language,
            "level": product.level, "price_usd": price_text(product.price_cents),
            "currency": product.currency, "status": product.status,
            "published": product.published, "sort_order": product.sort_order,
            "updated_at": _iso(product.updated_at)}

@router.get("/products")
def list_products(db: Session = Depends(get_db)) -> list[dict]:
    return [_product_row(p) for p in db.scalars(select(Product).order_by(Product.sort_order, Product.id))]


class ProductUpdate(Reason):
    title: Optional[str] = Field(default=None, min_length=1, max_length=160)
    description: Optional[str] = Field(default=None, max_length=4000)
    language: Optional[str] = Field(default=None, max_length=80)
    level: Optional[str] = Field(default=None, max_length=80)
    price_usd: Optional[str] = Field(default=None, max_length=12)
    status: Optional[Literal["active", "inactive"]] = None
    published: Optional[bool] = None

@router.patch("/products/{slug}")
def update_product(slug: str, payload: ProductUpdate, request: Request,
                   admin: User = Depends(require_admin), db: Session = Depends(get_db)) -> dict:
    _write_limit(admin)
    product = db.scalar(select(Product).where(Product.slug == slug))
    if product is None:
        raise HTTPException(status_code=404, detail="No such product.")
    before = _product_row(product)
    changes = payload.model_dump(exclude_unset=True, exclude={"reason"})
    if "price_usd" in changes:
        cents = _cents(changes.pop("price_usd"))
        if cents <= 0:
            raise HTTPException(status_code=422, detail="The price must be more than zero.")
        product.price_cents = cents
    for name, value in changes.items():
        setattr(product, name, value)
    product.updated_at = utcnow()
    after = _product_row(product)
    diff = {k: {"from": before[k], "to": after[k]} for k in after if before[k] != after[k]
            and k != "updated_at"}
    record_event(db, kind="product.updated", actor=admin, product_id=product.id,
                 reason=payload.reason, detail=diff)
    record_audit(db, actor=admin, action="product.updated", site=product.site,
                 target_email="", ip=client_ip(request),
                 detail={"product": slug, "changes": diff, "reason": payload.reason})
    db.commit()
    return _product_row(product)


class ProductCreate(Reason):
    slug: str = Field(pattern=r"^[a-z0-9][a-z0-9-]{1,62}$")
    site: str
    title: str = Field(min_length=1, max_length=160)
    description: str = Field(default="", max_length=4000)
    language: str = Field(default="", max_length=80)
    level: str = Field(default="", max_length=80)
    price_usd: str = Field(max_length=12)
    published: bool = False

@router.post("/products", status_code=status.HTTP_201_CREATED)
def create_product(payload: ProductCreate, request: Request, admin: User = Depends(require_admin),
                   db: Session = Depends(get_db)) -> dict:
    _write_limit(admin)
    if payload.site not in settings.SITES:
        raise HTTPException(status_code=422, detail="A product opens one of the academy's sites.")
    if db.scalar(select(Product.id).where(Product.slug == payload.slug)):
        raise HTTPException(status_code=409, detail="A product with that slug exists.")
    cents = _cents(payload.price_usd)
    if cents <= 0:
        raise HTTPException(status_code=422, detail="The price must be more than zero.")
    order = (db.scalar(select(func.max(Product.sort_order))) or 0) + 1
    product = Product(slug=payload.slug, site=payload.site, title=payload.title,
                      description=payload.description, language=payload.language,
                      level=payload.level, price_cents=cents, currency="USD", status="active",
                      published=payload.published, sort_order=order, created_at=utcnow(),
                      updated_at=utcnow())
    db.add(product)
    db.flush()
    record_event(db, kind="product.created", actor=admin, product_id=product.id,
                 reason=payload.reason, detail=_product_row(product))
    record_audit(db, actor=admin, action="product.created", site=product.site,
                 ip=client_ip(request), detail={"product": product.slug, "reason": payload.reason})
    db.commit()
    return _product_row(product)

def _event_row(event: CommerceEvent) -> dict:
    return {"id": event.id, "at": _iso(event.created_at), "kind": event.kind,
            "actor": event.actor_email or ("system" if event.actor_id is None else event.actor_id),
            "previous_state": event.previous_state, "new_state": event.new_state,
            "reason": event.reason, "detail": event.detail, "purchase_id": event.purchase_id,
            "payment_id": event.payment_id, "enrollment_id": event.enrollment_id,
            "environment": event.environment}

def _enrollment_row(db: Session, row: CourseEnrollment) -> dict:
    user = db.get(User, row.user_id)
    product = db.get(Product, row.product_id)
    granter = db.get(User, row.granted_by_id) if row.granted_by_id else None
    return {"id": row.id, "status": row.status, "source": row.source,
            "environment": row.environment, "reason": row.reason,
            "student": {"id": user.id, "email": user.email_display, "name": user.full_name,
                        "site": user.site} if user else None,
            "product": product.slug if product else None,
            "granted_by": granter.email_display if granter else None,
            "enrolled_at": _iso(row.enrolled_at), "revoked_at": _iso(row.revoked_at)}

@router.get("/enrollments")
def list_enrollments(product: Optional[str] = None, source: Optional[str] = None,
                     status_: Optional[str] = Query(default=None, alias="status"),
                     q: Optional[str] = Query(default=None, max_length=120),
                     limit: int = Query(default=200, ge=1, le=1000),
                     db: Session = Depends(get_db)) -> list[dict]:
    stmt = select(CourseEnrollment).join(User, User.id == CourseEnrollment.user_id)
    if product:
        stmt = stmt.join(Product, Product.id == CourseEnrollment.product_id).where(Product.slug == product)
    if source:
        stmt = stmt.where(CourseEnrollment.source == source)
    if status_:
        stmt = stmt.where(CourseEnrollment.status == status_)
    if q:
        stmt = stmt.where(func.lower(User.email).like(f"%{q.strip().lower()}%"))
    rows = db.scalars(stmt.order_by(CourseEnrollment.enrolled_at.desc()).limit(limit))
    return [_enrollment_row(db, r) for r in rows]


class ManualGrant(BaseModel):
    user_id: int
    product: str = Field(max_length=64)
    # An optional internal note. The grant is recorded with who made it and
    # when either way; without a note it says it came from the console.
    reason: str = Field(default="", max_length=1000)


class ManualRevoke(BaseModel):
    reason: str = Field(default="", max_length=1000)


GRANT_NOTE = "Granted by an administrator."
REVOKE_NOTE = "Access withdrawn by an administrator."

@router.post("/enrollments", status_code=status.HTTP_201_CREATED)
def grant_enrollment(payload: ManualGrant, request: Request, admin: User = Depends(require_admin),
                     db: Session = Depends(get_db)) -> dict:
    """Give a learner a course without a payment — an explicit, recorded act."""
    _write_limit(admin)
    user = db.get(User, payload.user_id)
    product = db.scalar(select(Product).where(Product.slug == payload.product))
    if user is None or product is None:
        raise HTTPException(status_code=404, detail="No such learner or course.")
    if user.is_admin:
        raise HTTPException(status_code=422, detail="Administrators open every course already.")
    if product.status != "active" or not product.published:
        raise HTTPException(status_code=422, detail="This course is not available.")
    if not user.can_open(product.site):
        # Only an account migration 0005 had to leave on one site (its address is
        # also an administrator's): it cannot sign in to another site at all.
        raise HTTPException(status_code=422,
                            detail="This account belongs to one site and cannot open that "
                                   "course. Give it its own email address first.")
    row, changed = grant(db, user=user, product=product, source="admin_granted",
                         reason=payload.reason.strip() or GRANT_NOTE, actor=admin,
                         ip=client_ip(request))
    if not changed:
        raise HTTPException(status_code=409,
                            detail="This user already has active access to this course.")
    db.commit()
    # The learner is told the course by its public name, never the product's internal title.
    emailer.send_enrollment_granted(to=user.email_display, name=user.full_name or "there",
                                    product=emailer.BRAND.get(product.site, product.title),
                                    site=product.site,
                                    dedupe_key=f"enrollment-granted:{row.id}:{row.enrolled_at.isoformat()}",
                                    base=emailer.page_base(request))
    return _enrollment_row(db, row)

@router.post("/enrollments/{enrollment_id}/revoke")
def revoke_enrollment(enrollment_id: int, payload: ManualRevoke, request: Request,
                      admin: User = Depends(require_admin), db: Session = Depends(get_db)) -> dict:
    """Withdraw a course. The enrollment is kept, marked revoked, so the record of
    who had access and when survives; the learner's progress is kept too, so
    it is all still there if access is given back."""
    _write_limit(admin)
    row = db.get(CourseEnrollment, enrollment_id)
    if row is None:
        raise HTTPException(status_code=404, detail="No such enrollment.")
    if not revoke(db, enrollment=row, actor=admin, reason=payload.reason.strip() or REVOKE_NOTE,
                  ip=client_ip(request)):
        raise HTTPException(status_code=409, detail="This enrollment is not active.")
    db.commit()
    return _enrollment_row(db, row)

@router.get("/events")
def ledger(purchase: Optional[str] = None, kind: Optional[str] = None,
           limit: int = Query(default=200, ge=1, le=1000), db: Session = Depends(get_db)) -> list[dict]:
    stmt = select(CommerceEvent)
    if purchase:
        stmt = stmt.where(CommerceEvent.purchase_id == _purchase(db, purchase).id)
    if kind:
        stmt = stmt.where(CommerceEvent.kind == kind)
    return [_event_row(e) for e in db.scalars(stmt.order_by(CommerceEvent.id.desc()).limit(limit))]
