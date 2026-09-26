# -*- coding: utf-8 -*-
"""The administrators' payments console: /api/{site}/admin/commerce/*.

  GET  overview                   configuration, service health, counts, revenue
  GET  products                   PATCH products/{slug}   POST products
  GET  purchases                  GET purchases/{public_id} (payments, reviews, ledger)
  GET  payments
  GET  reviews                    POST reviews/{id}/resolve
  POST purchases/{public_id}/refund
  GET  enrollments                POST enrollments   POST enrollments/{id}/revoke
  POST reconcile                  POST provider/check
  GET  events                     the append-only ledger
  POST test/deposits              the test environment only: simulate a deposit

Every route requires an administrator. Every change needs a written reason
and is recorded twice: in the append-only commerce ledger (previous state, new
state, administrator, time) and in the audit log. Nothing here returns a
password, a hash, a token, an API secret or a private key — the application
holds no private key to return.

Manual decisions are for what the automatic rules refuse: a payment of
exactly 300.000, a late one, the wrong network. An administrator can attach
such a payment to a checkout and confirm it, or reject it. They cannot
invent a payment: confirming a purchase always needs a recorded deposit.
Granting a course without any payment is a separate, explicit action
(POST enrollments), recorded as "admin_granted" with its reason.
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
    CommerceEvent, CourseEnrollment, Payment, PaymentReview, Product, Purchase, ServiceStatus,
    TestDeposit, User, utcnow,
)
from ..ratelimit import per_account
from ..schemas import as_utc
from .commerce import amount_text, network_label, price_text

router = APIRouter(prefix="/api/{site}/admin/commerce", tags=["commerce-admin"],
                   dependencies=[Depends(require_admin)])
log = logging.getLogger("os_academy.commerce")

REFUND_FLOW = {"refund_requested": ("confirmed",),
               "refund_pending": ("confirmed", "refund_requested"),
               "refunded": ("confirmed", "refund_requested", "refund_pending")}
CONFIRMABLE = ("pending", "detected", "confirming", "manual_review", "expired", "cancelled")
SERVICES = ("payments.config_check", "payments.poll", "payments.provider", "payments.expire",
            "payments.reconcile", "email.send")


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


# --------------------------------------------------------------------------
# overview
# --------------------------------------------------------------------------
@router.get("/overview")
def overview(db: Session = Depends(get_db)) -> dict:
    from ..routers.commerce import payments_open
    from ..payments.checks import configuration_verified
    env = settings.PAYMENT_ENVIRONMENT

    counts = dict(db.execute(select(Purchase.status, func.count(Purchase.id))
                             .where(Purchase.environment == env)
                             .group_by(Purchase.status)).all())
    confirmed = select(Purchase).where(Purchase.environment == env,
                                       Purchase.status == "confirmed").subquery()
    gross_cents = db.scalar(select(func.coalesce(func.sum(confirmed.c.price_cents), 0))) or 0
    settled_micros = db.scalar(select(func.coalesce(func.sum(Payment.amount_micros), 0))
                               .join(Purchase, Purchase.id == Payment.purchase_id)
                               .where(Payment.environment == env,
                                      Purchase.status == "confirmed")) or 0
    received_micros = db.scalar(select(func.coalesce(func.sum(Payment.amount_micros), 0)).where(
        Payment.environment == env, Payment.token == settings.PAYMENT_TOKEN,
        Payment.network == settings.payment_chain,
        Payment.to_address == settings.PAYMENT_RECEIVING_ADDRESS,
        Payment.provider_state == "2")) or 0
    in_review_micros = db.scalar(select(func.coalesce(func.sum(Payment.amount_micros), 0)).where(
        Payment.environment == env, Payment.match_status == "review")) or 0
    refunded_cents = db.scalar(select(func.coalesce(func.sum(Purchase.price_cents), 0)).where(
        Purchase.environment == env, Purchase.status == "refunded")) or 0

    by_product = []
    for product in db.scalars(select(Product).order_by(Product.sort_order, Product.id)):
        n = db.scalar(select(func.count(Purchase.id)).where(
            Purchase.environment == env, Purchase.product_id == product.id,
            Purchase.status == "confirmed")) or 0
        cents = db.scalar(select(func.coalesce(func.sum(Purchase.price_cents), 0)).where(
            Purchase.environment == env, Purchase.product_id == product.id,
            Purchase.status == "confirmed")) or 0
        by_product.append({"slug": product.slug, "site": product.site, "title": product.title,
                           "language": product.language, "confirmed": n,
                           "gross_usd": price_text(cents)})

    services = {}
    for key in SERVICES:
        row = db.get(ServiceStatus, key)
        services[key] = None if row is None else {
            "ok": row.ok, "last_run_at": _iso(row.last_run_at), "last_ok_at": _iso(row.last_ok_at),
            "last_error": row.last_error, "detail": row.detail or {}}
    open_reviews = db.scalar(select(func.count(PaymentReview.id)).where(
        PaymentReview.status == "open", PaymentReview.environment == env)) or 0

    return {
        "configuration": {
            "payments_enabled": settings.PAYMENTS_ENABLED,
            "accepting_payments": payments_open(),
            "environment": env, "provider": settings.PAYMENT_PROVIDER,
            "token": settings.PAYMENT_TOKEN, "network": settings.payment_chain,
            "network_label": network_label(settings.payment_chain),
            "receiving_address": settings.PAYMENT_RECEIVING_ADDRESS,
            "window_hours": settings.PAYMENT_WINDOW_HOURS,
            "reservation_hours": settings.PAYMENT_RESERVATION_HOURS,
            "okx_verified": configuration_verified() if settings.PAYMENT_PROVIDER == "okx" else None,
            "okx_api_domain": settings.OKX_API_BASE if settings.PAYMENT_PROVIDER == "okx" else None,
            "okx_credentials_present": bool(settings.OKX_API_KEY and settings.OKX_API_SECRET
                                            and settings.OKX_API_PASSPHRASE),
            "email_configured": settings.email_configured,
            "refunds": "manual — the application cannot move funds",
        },
        "services": services,
        "purchases": {state: counts.get(state, 0) for state in (
            "pending", "detected", "confirming", "confirmed", "manual_review", "failed",
            "expired", "cancelled", "refund_requested", "refund_pending", "refunded")},
        "open_reviews": open_reviews,
        # Kept apart on purpose: what was sold is not what arrived. Timing,
        # payments in review, refunds and the identifier fractions all differ.
        "gross_confirmed_sales_usd": price_text(gross_cents),
        "settled_for_confirmed_sales": amount_text(settled_micros),
        "received_at_address_final": amount_text(received_micros),
        "in_review_amount": amount_text(in_review_micros),
        "refunded_sales_usd": price_text(refunded_cents),
        "token": settings.PAYMENT_TOKEN,
        "by_product": by_product,
    }


@router.get("/health")
def health(probe: bool = False) -> dict:
    """Application, database, worker, OKX, SMTP and Cloudflare, with the
    monitoring signals (backlog, reviews, repeated failures). `probe` also asks
    the Cloudflare Workers now whether they accept the production origin."""
    from .. import health as health_mod
    if probe:
        health_mod.probe_cloudflare()
    return health_mod.report()


# --------------------------------------------------------------------------
# products
# --------------------------------------------------------------------------
def _product_row(product: Product) -> dict:
    return {"id": product.id, "slug": product.slug, "site": product.site, "title": product.title,
            "description": product.description, "language": product.language,
            "level": product.level, "price_usd": price_text(product.price_cents),
            "currency": product.currency, "status": product.status,
            "published": product.published, "sort_order": product.sort_order,
            # How it is paid for: null for the ordinary one-payment product.
            "installments": ({"installment_usd": price_text(product.installment_cents),
                              "count": product.installments,
                              "interval_days": 1}
                             if product.installments and product.installment_cents else None),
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


# --------------------------------------------------------------------------
# purchases and payments
# --------------------------------------------------------------------------
def _payment_row(payment: Payment, purchase_public: Optional[str] = None) -> dict:
    return {"id": payment.id, "provider": payment.provider, "provider_ref": payment.provider_ref,
            "tx_hash": payment.tx_hash, "token": payment.token, "network": payment.network,
            "to_address": payment.to_address, "onchain": payment.is_onchain,
            "from": payment.from_ref, "amount": amount_text(payment.amount_micros),
            "provider_state": payment.provider_state, "confirmations": payment.confirmations,
            "provider_ts": _iso(payment.provider_ts), "first_seen_at": _iso(payment.first_seen_at),
            "final_at": _iso(payment.final_at), "match_status": payment.match_status,
            "purchase": purchase_public, "environment": payment.environment}


def _purchase_row(db: Session, purchase: Purchase) -> dict:
    payment = db.scalar(select(Payment).where(Payment.purchase_id == purchase.id))
    product = db.get(Product, purchase.product_id)
    return {"id": purchase.public_id, "status": purchase.status,
            "status_reason": purchase.status_reason,
            "student": {"id": purchase.user_id, "email": purchase.buyer_email,
                        "name": purchase.buyer_name, "site": purchase.buyer_site},
            "product": {"slug": product.slug if product else None,
                        "title": purchase.product_title,
                        "language": product.language if product else ""},
            "price_usd": price_text(purchase.price_cents), "amount_due": amount_text(purchase.amount_due_micros),
            "token": purchase.token, "network": purchase.network,
            "receiving_address": purchase.receiving_address,
            "payment_method": purchase.payment_method, "environment": purchase.environment,
            "created_at": _iso(purchase.created_at), "expires_at": _iso(purchase.expires_at),
            "detected_at": _iso(purchase.detected_at), "confirmed_at": _iso(purchase.confirmed_at),
            "claimed_tx_hash": purchase.claimed_tx_hash or None,
            "tx_hash": payment.tx_hash if payment else None,
            "provider_ref": payment.provider_ref if payment else None,
            "confirmations": payment.confirmations if payment else None}


def _day(value: Optional[str], end: bool = False) -> Optional[dt.datetime]:
    if not value:
        return None
    try:
        day = dt.date.fromisoformat(value)
    except ValueError:
        raise HTTPException(status_code=422, detail="Dates are YYYY-MM-DD.")
    moment = dt.datetime.combine(day, dt.time.max if end else dt.time.min)
    return moment.replace(tzinfo=dt.timezone.utc)


@router.get("/purchases")
def list_purchases(status_: Optional[str] = Query(default=None, alias="status"),
                   product: Optional[str] = None, site_filter: Optional[str] = Query(default=None, alias="course_site"),
                   method: Optional[str] = None, since: Optional[str] = None,
                   until: Optional[str] = None, q: Optional[str] = Query(default=None, max_length=120),
                   limit: int = Query(default=100, ge=1, le=500), offset: int = Query(default=0, ge=0),
                   db: Session = Depends(get_db)) -> dict:
    stmt = select(Purchase).where(Purchase.environment == settings.PAYMENT_ENVIRONMENT)
    if status_:
        stmt = stmt.where(Purchase.status == status_)
    if product:
        stmt = stmt.join(Product, Product.id == Purchase.product_id).where(Product.slug == product)
    if site_filter:
        stmt = stmt.where(Purchase.buyer_site == site_filter)
    if method:
        stmt = stmt.where(Purchase.payment_method == method)
    if since:
        stmt = stmt.where(Purchase.created_at >= _day(since))
    if until:
        stmt = stmt.where(Purchase.created_at <= _day(until, end=True))
    if q:
        like = f"%{q.strip().lower()}%"
        stmt = stmt.where(or_(func.lower(Purchase.buyer_email).like(like),
                              func.lower(Purchase.public_id).like(like),
                              Purchase.claimed_tx_hash.like(like)))
    total = db.scalar(select(func.count()).select_from(stmt.subquery())) or 0
    rows = db.scalars(stmt.order_by(Purchase.created_at.desc()).offset(offset).limit(limit))
    return {"total": total, "rows": [_purchase_row(db, row) for row in rows]}


def _purchase(db: Session, public_id: str) -> Purchase:
    purchase = db.scalar(select(Purchase).where(Purchase.public_id == public_id))
    if purchase is None:
        raise HTTPException(status_code=404, detail="No such purchase.")
    return purchase


def _event_row(event: CommerceEvent) -> dict:
    return {"id": event.id, "at": _iso(event.created_at), "kind": event.kind,
            "actor": event.actor_email or ("system" if event.actor_id is None else event.actor_id),
            "previous_state": event.previous_state, "new_state": event.new_state,
            "reason": event.reason, "detail": event.detail, "purchase_id": event.purchase_id,
            "payment_id": event.payment_id, "enrollment_id": event.enrollment_id,
            "environment": event.environment}


@router.get("/purchases/{public_id}")
def purchase_detail(public_id: str, db: Session = Depends(get_db)) -> dict:
    purchase = _purchase(db, public_id)
    payments = list(db.scalars(select(Payment).where(or_(
        Payment.purchase_id == purchase.id,
        Payment.id.in_(select(PaymentReview.payment_id).where(
            PaymentReview.purchase_id == purchase.id))))))
    reviews = list(db.scalars(select(PaymentReview).where(PaymentReview.purchase_id == purchase.id)))
    events = list(db.scalars(select(CommerceEvent).where(CommerceEvent.purchase_id == purchase.id)
                             .order_by(CommerceEvent.id)))
    return {"purchase": _purchase_row(db, purchase),
            "payments": [_payment_row(p, public_id if p.purchase_id == purchase.id else None)
                         for p in payments],
            "reviews": [_review_row(db, r) for r in reviews],
            "events": [_event_row(e) for e in events]}


@router.get("/payments")
def list_payments(match_status: Optional[str] = None, since: Optional[str] = None,
                  until: Optional[str] = None, q: Optional[str] = Query(default=None, max_length=130),
                  limit: int = Query(default=100, ge=1, le=500), offset: int = Query(default=0, ge=0),
                  db: Session = Depends(get_db)) -> dict:
    stmt = select(Payment).where(Payment.environment == settings.PAYMENT_ENVIRONMENT)
    if match_status:
        stmt = stmt.where(Payment.match_status == match_status)
    if since:
        stmt = stmt.where(Payment.provider_ts >= _day(since))
    if until:
        stmt = stmt.where(Payment.provider_ts <= _day(until, end=True))
    if q:
        needle = q.strip().lower().removeprefix("0x")
        stmt = stmt.where(or_(Payment.tx_hash.like(f"%{needle}%"),
                              Payment.provider_ref == q.strip()))
    total = db.scalar(select(func.count()).select_from(stmt.subquery())) or 0
    rows = list(db.scalars(stmt.order_by(Payment.provider_ts.desc()).offset(offset).limit(limit)))
    publics = dict(db.execute(select(Purchase.id, Purchase.public_id).where(
        Purchase.id.in_([r.purchase_id for r in rows if r.purchase_id]))).all())
    return {"total": total, "rows": [_payment_row(r, publics.get(r.purchase_id)) for r in rows]}


# --------------------------------------------------------------------------
# the review queue
# --------------------------------------------------------------------------
def _review_row(db: Session, review: PaymentReview) -> dict:
    payment = db.get(Payment, review.payment_id) if review.payment_id else None
    purchase = db.get(Purchase, review.purchase_id) if review.purchase_id else None
    return {"id": review.id, "kind": review.kind, "status": review.status,
            "summary": review.summary, "detail": review.detail,
            "created_at": _iso(review.created_at), "resolved_at": _iso(review.resolved_at),
            "resolved_by": review.resolved_by_email, "resolution": review.resolution,
            "resolution_reason": review.resolution_reason,
            "payment": _payment_row(payment) if payment else None,
            "purchase": _purchase_row(db, purchase) if purchase else None}


@router.get("/reviews")
def list_reviews(status_: Literal["open", "resolved", "all"] = Query(default="open", alias="status"),
                 kind: Optional[str] = None, limit: int = Query(default=100, ge=1, le=500),
                 db: Session = Depends(get_db)) -> list[dict]:
    stmt = select(PaymentReview).where(PaymentReview.environment == settings.PAYMENT_ENVIRONMENT)
    if status_ != "all":
        stmt = stmt.where(PaymentReview.status == status_)
    if kind:
        stmt = stmt.where(PaymentReview.kind == kind)
    rows = db.scalars(stmt.order_by(PaymentReview.created_at.desc()).limit(limit))
    return [_review_row(db, r) for r in rows]


class Resolution(Reason):
    action: Literal["confirm_purchase", "reject", "dismiss"]
    # For a payment that matched no checkout: which checkout it pays for.
    purchase_id: Optional[str] = Field(default=None, max_length=24)


@router.post("/reviews/{review_id}/resolve")
def resolve_review(review_id: int, payload: Resolution, request: Request,
                   admin: User = Depends(require_admin), db: Session = Depends(get_db)) -> dict:
    """Decide a review. Recorded immutably with the administrator and reason."""
    _write_limit(admin)
    review = db.get(PaymentReview, review_id)
    if review is None or review.environment != settings.PAYMENT_ENVIRONMENT:
        raise HTTPException(status_code=404, detail="No such review.")
    if review.status != "open":
        raise HTTPException(status_code=409, detail="This review has already been resolved.")
    payment = db.get(Payment, review.payment_id) if review.payment_id else None
    purchase = review.purchase_id and db.get(Purchase, review.purchase_id)
    if payload.purchase_id:
        purchase = _purchase(db, payload.purchase_id)
    ip = client_ip(request)
    confirmed = None

    if payload.action == "confirm_purchase":
        if payment is None:
            raise HTTPException(status_code=422,
                                detail="There is no payment to confirm. To give a learner a course "
                                       "without a payment, grant an enrollment instead.")
        if not purchase:
            raise HTTPException(status_code=422, detail="Choose the checkout this payment is for.")
        if payment.purchase_id not in (None, purchase.id):
            raise HTTPException(status_code=409,
                                detail="This payment already settles another purchase.")
        if purchase.status not in CONFIRMABLE:
            raise HTTPException(status_code=409,
                                detail=f"Purchase {purchase.public_id} is {purchase.status}.")
        if payment.provider_state != "2":
            raise HTTPException(status_code=409,
                                detail="The provider does not report this deposit as successful.")
        if payment.environment != purchase.environment:
            raise HTTPException(status_code=409, detail="The payment and the purchase belong to "
                                                        "different payment environments.")
        confirmed = _confirm_by_hand(db, admin, review, payment, purchase, payload.reason, ip)
    elif payload.action == "reject":
        if payment is not None and payment.purchase_id is None:
            payment.match_status = "rejected"
            record_event(db, kind="payment.rejected", actor=admin, payment_id=payment.id,
                         previous_state="review", new_state="rejected", reason=payload.reason,
                         environment=payment.environment)
        if purchase and purchase.status == "manual_review":
            _move(db, admin, purchase, "failed", payload.reason)

    # Close the review exactly once, whoever clicks first.
    closed = db.execute(update(PaymentReview).where(PaymentReview.id == review.id,
                                                    PaymentReview.status == "open")
                        .values(status="resolved", resolved_at=utcnow(), resolved_by_id=admin.id,
                                resolved_by_email=admin.email_display,
                                resolution=payload.action, resolution_reason=payload.reason)
                        .execution_options(synchronize_session=False)).rowcount == 1
    if not closed:
        db.rollback()
        raise HTTPException(status_code=409, detail="This review has already been resolved.")
    record_event(db, kind="review.resolved", actor=admin, review_id=review.id,
                 payment_id=payment.id if payment else None,
                 purchase_id=purchase.id if purchase else None,
                 user_id=purchase.user_id if purchase else None,
                 previous_state="open", new_state=payload.action, reason=payload.reason,
                 environment=review.environment, detail={"kind": review.kind})
    record_audit(db, actor=admin, action=f"payment_review.{payload.action}",
                 site=purchase.buyer_site if purchase else None,
                 target_email=purchase.buyer_email if purchase else "", ip=ip,
                 detail={"review": review.id, "kind": review.kind,
                         "purchase": purchase.public_id if purchase else None,
                         "payment": payment.id if payment else None, "reason": payload.reason})
    db.commit()
    if confirmed is not None:
        emailer.send_payment_confirmed(
            to=confirmed.buyer_email, name=confirmed.buyer_name or "there",
            product=confirmed.product_title, amount=amount_text(payment.amount_micros),
            token=confirmed.token, product_slug="", public_id=confirmed.public_id,
            site=confirmed.buyer_site)
    db.refresh(review)
    return _review_row(db, review)


def _move(db: Session, admin: User, purchase: Purchase, new: str, reason: str) -> None:
    old = purchase.status
    purchase.status = new
    purchase.status_reason = reason[:255]
    purchase.updated_at = utcnow()
    if new in ("failed", "refunded", "confirmed"):
        purchase.closed_at = utcnow()
    record_event(db, kind=f"purchase.{new}", actor=admin, user_id=purchase.user_id,
                 product_id=purchase.product_id, purchase_id=purchase.id, previous_state=old,
                 new_state=new, reason=reason, environment=purchase.environment)


def _confirm_by_hand(db: Session, admin: User, review: PaymentReview, payment: Payment,
                     purchase: Purchase, reason: str, ip: str) -> Purchase:
    try:
        attached = db.execute(update(Payment).where(
            Payment.id == payment.id,
            or_(Payment.purchase_id.is_(None), Payment.purchase_id == purchase.id))
            .values(purchase_id=purchase.id, match_status="matched", updated_at=utcnow())
            .execution_options(synchronize_session=False)).rowcount == 1
        db.flush()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="That purchase is already settled by another "
                                                    "payment, or this transaction settles another "
                                                    "purchase.")
    if not attached:
        raise HTTPException(status_code=409, detail="This payment already settles another purchase.")
    record_event(db, kind="payment.matched", actor=admin, payment_id=payment.id,
                 purchase_id=purchase.id, user_id=purchase.user_id, product_id=purchase.product_id,
                 previous_state=review.kind, new_state="matched", reason=reason,
                 environment=payment.environment)
    old = purchase.status
    purchase.status = "confirmed"
    purchase.confirmed_at = purchase.closed_at = purchase.updated_at = utcnow()
    purchase.detected_at = purchase.detected_at or utcnow()
    purchase.status_reason = "Confirmed by an administrator after review."
    record_event(db, kind="purchase.confirmed", actor=admin, user_id=purchase.user_id,
                 product_id=purchase.product_id, purchase_id=purchase.id, payment_id=payment.id,
                 previous_state=old, new_state="confirmed", reason=reason,
                 environment=purchase.environment, detail={"review": review.id, "manual": True})
    user = db.get(User, purchase.user_id) if purchase.user_id else None
    product = db.get(Product, purchase.product_id)
    if user is not None and product is not None:
        grant(db, user=user, product=product, source="purchase",
              reason=f"Purchase {purchase.public_id} confirmed by {admin.email_display}: {reason}",
              actor=admin, purchase_id=purchase.id, environment=purchase.environment, ip=ip)
    return purchase


# --------------------------------------------------------------------------
# refunds (a record: the payment itself is made by hand, outside the app)
# --------------------------------------------------------------------------
class RefundChange(Reason):
    state: Literal["refund_requested", "refund_pending", "refunded"]
    revoke_access: bool = False


@router.post("/purchases/{public_id}/refund")
def refund(public_id: str, payload: RefundChange, request: Request,
           admin: User = Depends(require_admin), db: Session = Depends(get_db)) -> dict:
    _write_limit(admin)
    purchase = _purchase(db, public_id)
    if purchase.status not in REFUND_FLOW[payload.state]:
        raise HTTPException(status_code=409,
                            detail=f"A {purchase.status} purchase cannot become {payload.state}.")
    _move(db, admin, purchase, payload.state, payload.reason)
    if payload.revoke_access and purchase.user_id:
        enrollment = db.scalar(select(CourseEnrollment).where(
            CourseEnrollment.user_id == purchase.user_id,
            CourseEnrollment.product_id == purchase.product_id))
        if enrollment is not None:
            revoke(db, enrollment=enrollment, actor=admin, ip=client_ip(request),
                   reason=f"Purchase {purchase.public_id} {payload.state}: {payload.reason}")
    record_audit(db, actor=admin, action=f"purchase.{payload.state}", site=purchase.buyer_site,
                 target_email=purchase.buyer_email, ip=client_ip(request),
                 detail={"purchase": public_id, "reason": payload.reason,
                         "revoke_access": payload.revoke_access,
                         "note": "Refunds are paid manually outside the application."})
    db.commit()
    return _purchase_row(db, purchase)


# --------------------------------------------------------------------------
# enrollments
# --------------------------------------------------------------------------
def _enrollment_row(db: Session, row: CourseEnrollment) -> dict:
    user = db.get(User, row.user_id)
    product = db.get(Product, row.product_id)
    purchase = db.get(Purchase, row.purchase_id) if row.purchase_id else None
    granter = db.get(User, row.granted_by_id) if row.granted_by_id else None
    return {"id": row.id, "status": row.status, "source": row.source,
            "environment": row.environment, "reason": row.reason,
            "student": {"id": user.id, "email": user.email_display, "name": user.full_name,
                        "site": user.site} if user else None,
            "product": product.slug if product else None,
            "purchase": purchase.public_id if purchase else None,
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


# --------------------------------------------------------------------------
# reconciliation, the provider check, the ledger
# --------------------------------------------------------------------------
@router.post("/reconcile")
def run_reconcile(request: Request, admin: User = Depends(require_admin)) -> dict:
    from ..payments.reconcile import reconcile
    _write_limit(admin)
    result = reconcile()
    record_status("payments.reconcile", True, detail=result)
    return result


@router.post("/provider/check")
def run_provider_check(admin: User = Depends(require_admin)) -> dict:
    from ..payments.checks import run_configuration_check
    _write_limit(admin)
    if settings.PAYMENT_PROVIDER == "okx" and not (settings.OKX_API_KEY and settings.OKX_API_SECRET
                                                   and settings.OKX_API_PASSPHRASE):
        raise HTTPException(status_code=409, detail="OKX API credentials are not configured on the "
                                                    "server.")
    return run_configuration_check()


@router.get("/events")
def ledger(purchase: Optional[str] = None, kind: Optional[str] = None,
           limit: int = Query(default=200, ge=1, le=1000), db: Session = Depends(get_db)) -> list[dict]:
    stmt = select(CommerceEvent)
    if purchase:
        stmt = stmt.where(CommerceEvent.purchase_id == _purchase(db, purchase).id)
    if kind:
        stmt = stmt.where(CommerceEvent.kind == kind)
    return [_event_row(e) for e in db.scalars(stmt.order_by(CommerceEvent.id.desc()).limit(limit))]


# --------------------------------------------------------------------------
# the test environment's simulated deposits
# --------------------------------------------------------------------------
class SimulatedDeposit(BaseModel):
    amount: str = Field(max_length=40)
    ccy: str = "USDT"
    chain: Optional[str] = None
    to_address: Optional[str] = None
    state: str = "2"
    confirmations: int = Field(default=30, ge=0, le=10_000)
    tx_hash: Optional[str] = Field(default=None, max_length=128)


@router.post("/test/deposits", status_code=status.HTTP_201_CREATED)
def simulate_deposit(payload: SimulatedDeposit, admin: User = Depends(require_admin),
                     db: Session = Depends(get_db)) -> dict:
    """A pretend deposit, for trying the flow. Exists only in the test
    environment with the simulated provider on a development server."""
    import secrets
    if not (settings.PAYMENT_ENVIRONMENT == "test" and settings.PAYMENT_PROVIDER == "simulated"
            and not settings.is_production):
        raise HTTPException(status_code=404, detail="Not found.")
    row = TestDeposit(dep_id=f"sim-{secrets.token_hex(6)}",
                      tx_hash=payload.tx_hash or secrets.token_hex(32), ccy=payload.ccy.upper(),
                      chain=payload.chain or settings.payment_chain,
                      to_address=payload.to_address if payload.to_address is not None
                      else settings.PAYMENT_RECEIVING_ADDRESS,
                      amount=payload.amount, state=payload.state,
                      confirmations=payload.confirmations, ts=utcnow())
    db.add(row)
    record_event(db, kind="test.deposit_simulated", actor=admin, environment="test",
                 detail={"amount": payload.amount, "chain": row.chain})
    db.commit()
    return {"dep_id": row.dep_id, "tx_hash": row.tx_hash}
