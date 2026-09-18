# -*- coding: utf-8 -*-
"""Courses for learners: the catalogue, their access, checkout and purchases.

  GET  /api/commerce/products                   public: what can be bought, at what price
  GET  /api/commerce/products/{slug}            public: one product
  GET  /api/{site}/commerce/access              the signed-in learner's access to the site
  GET  /api/{site}/commerce/enrollments         the learner's courses
  POST /api/{site}/commerce/checkout            open (or return) a checkout — see below
  GET  /api/{site}/commerce/purchases           the learner's purchase history
  GET  /api/{site}/commerce/purchases/{id}      one purchase, with payment instructions
  POST /api/{site}/commerce/purchases/{id}/cancel
  POST /api/{site}/commerce/purchases/{id}/tx-hash   a hint for finding the deposit

What this router never does: accept a price, an amount or a payment status
from the browser. The product's price is read from the database; the amount
to pay is chosen by the server (payments/amounts.py); whether a payment has
arrived is decided by the worker from the payment provider's own records
(payments/processor.py). Nothing a learner sends can confirm a payment or
create an enrollment.
"""
from __future__ import annotations

import logging
import re
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..config import settings
from ..database import get_db
from ..deps import check_site, client_ip, get_current_user
from ..enrollment import active_enrollment, has_course_access, product_for_site
from ..models import CourseEnrollment, Payment, Product, Purchase, User
from ..ratelimit import per_account
from ..schemas import (
    CheckoutRequest, EnrollmentOut, PaymentPublicOut, ProductOut, PurchaseOut, SiteAccessOut,
    TxHashRequest,
)

log = logging.getLogger("os_academy.commerce")

public = APIRouter(prefix="/api/commerce", tags=["commerce"])
router = APIRouter(prefix="/api/{site}/commerce", tags=["commerce"])

NETWORK_LABELS = {"TRC20": "TRON (TRC-20)", "ERC20": "Ethereum (ERC-20)"}


def network_label(network: str) -> str:
    """'USDT-TRC20' or 'TRC20' -> 'TRON (TRC-20)'."""
    short = network.split("-", 1)[-1]
    return NETWORK_LABELS.get(short, short)


def price_text(cents: int) -> str:
    # int(): a SUM over PostgreSQL's BIGINT arrives as a Decimal.
    cents = int(cents)
    return f"{cents // 100}.{cents % 100:02d}"


def amount_text(micros: int) -> str:
    """Integer micro-units -> '300.437' (trailing zeros trimmed, at least 2 decimals)."""
    whole, frac = divmod(int(micros), 1_000_000)
    digits = f"{frac:06d}".rstrip("0")
    return f"{whole}.{digits.ljust(2, '0')}"


def payments_open() -> bool:
    """Whether checkout may create a payment request right now."""
    if not settings.PAYMENTS_ENABLED or not settings.PAYMENT_RECEIVING_ADDRESS:
        return False
    if settings.PAYMENT_PROVIDER == "okx":
        # Production payments also need a passing check of the OKX account
        # (network available, address belongs to the account, key read-only).
        from ..payments.checks import configuration_verified
        return configuration_verified()
    return True


def _product_out(product: Product) -> ProductOut:
    return ProductOut(
        slug=product.slug, site=product.site, title=product.title,
        description=product.description, language=product.language, level=product.level,
        price_usd=price_text(product.price_cents), currency=product.currency,
        on_sale=product.status == "active" and product.published)


def _limit(user: User, action: str, limit: int) -> None:
    if limit > 0 and not per_account.hit(f"{action}:{user.id}", limit, 60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                            detail="Too many requests. Wait a moment and try again.",
                            headers={"Retry-After": "60"})


# --------------------------------------------------------------------------
# the catalogue (public)
# --------------------------------------------------------------------------
@public.get("/products")
def list_products(db: Session = Depends(get_db)) -> dict:
    products = db.scalars(select(Product).where(Product.published.is_(True))
                          .order_by(Product.sort_order, Product.id))
    return {
        "products": [_product_out(p).model_dump() for p in products],
        "payments": {
            "enabled": payments_open(),
            "environment": settings.PAYMENT_ENVIRONMENT,
            "token": settings.PAYMENT_TOKEN,
            "network": settings.PAYMENT_NETWORK,
            "network_label": network_label(settings.PAYMENT_NETWORK),
            "window_hours": settings.PAYMENT_WINDOW_HOURS,
        },
    }


@public.get("/products/{slug}", response_model=ProductOut)
def get_product(slug: str, db: Session = Depends(get_db)) -> ProductOut:
    product = db.scalar(select(Product).where(Product.slug == slug, Product.published.is_(True)))
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such course.")
    return _product_out(product)


# --------------------------------------------------------------------------
# the learner's access
# --------------------------------------------------------------------------
@router.get("/access", response_model=SiteAccessOut)
def site_access(site: str, user: User = Depends(get_current_user),
                db: Session = Depends(get_db)) -> SiteAccessOut:
    site = check_site(site)
    enrollment = None if user.is_admin else active_enrollment(db, user, site)
    product = product_for_site(db, site)
    return SiteAccessOut(
        site=site, has_access=has_course_access(db, user, site), is_admin=user.is_admin,
        product=_product_out(product) if product else None,
        enrollment=_enrollment_out(db, enrollment) if enrollment else None)


def _enrollment_out(db: Session, row: CourseEnrollment) -> EnrollmentOut:
    product = db.get(Product, row.product_id)
    purchase = db.get(Purchase, row.purchase_id) if row.purchase_id else None
    return EnrollmentOut(
        product=_product_out(product), source=row.source, status=row.status,
        enrolled_at=row.enrolled_at, purchase_id=purchase.public_id if purchase else None)


@router.get("/enrollments", response_model=list[EnrollmentOut])
def my_enrollments(site: str, user: User = Depends(get_current_user),
                   db: Session = Depends(get_db)) -> list[EnrollmentOut]:
    check_site(site)
    rows = db.scalars(select(CourseEnrollment).where(CourseEnrollment.user_id == user.id)
                      .order_by(CourseEnrollment.enrolled_at))
    return [_enrollment_out(db, row) for row in rows
            if row.source != "purchase" or row.environment == settings.PAYMENT_ENVIRONMENT]


# --------------------------------------------------------------------------
# purchases
# --------------------------------------------------------------------------
LEARNER_STATUS = {
    "pending": "Waiting for payment",
    "detected": "Payment detected",
    "confirming": "Confirming payment",
    "confirmed": "Payment confirmed",
    "manual_review": "Payment under review",
    "failed": "Payment failed",
    "expired": "Expired",
    "cancelled": "Cancelled",
    "refund_requested": "Refund requested",
    "refund_pending": "Refund in progress",
    "refunded": "Refunded",
}


def purchase_out(db: Session, purchase: Purchase, *, instructions: bool) -> PurchaseOut:
    product = db.get(Product, purchase.product_id)
    payment = db.scalar(select(Payment).where(Payment.purchase_id == purchase.id))
    open_for_payment = purchase.status in ("pending", "detected", "confirming")
    return PurchaseOut(
        id=purchase.public_id, product=_product_out(product) if product else None,
        product_title=purchase.product_title, site=purchase.buyer_site,
        status=purchase.status, status_label=LEARNER_STATUS.get(purchase.status, purchase.status),
        status_reason=purchase.status_reason,
        price_usd=price_text(purchase.price_cents), currency=purchase.currency,
        amount_due=amount_text(purchase.amount_due_micros), token=purchase.token,
        network=purchase.network, network_label=network_label(purchase.network),
        environment=purchase.environment,
        # The address is shown only while the checkout is open: a closed one
        # must not keep inviting payments.
        receiving_address=purchase.receiving_address if (instructions and open_for_payment) else None,
        created_at=purchase.created_at, expires_at=purchase.expires_at,
        detected_at=purchase.detected_at, confirmed_at=purchase.confirmed_at,
        claimed_tx_hash=purchase.claimed_tx_hash or None,
        payment=PaymentPublicOut(
            tx_hash=payment.tx_hash or None, amount=amount_text(payment.amount_micros),
            confirmations=payment.confirmations, final=payment.final_at is not None,
        ) if payment else None,
    )


def _own_purchase(db: Session, user: User, site: str, public_id: str) -> Purchase:
    purchase = db.scalar(select(Purchase).where(Purchase.public_id == public_id))
    # Another learner's purchase is "not found", so ids cannot be probed.
    if purchase is None or purchase.user_id != user.id or purchase.buyer_site != site:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such purchase.")
    return purchase


@router.get("/purchases", response_model=list[PurchaseOut])
def my_purchases(site: str, user: User = Depends(get_current_user),
                 db: Session = Depends(get_db)) -> list[PurchaseOut]:
    site = check_site(site)
    _limit(user, "purchase-read", settings.PURCHASE_READ_LIMIT)
    rows = db.scalars(select(Purchase).where(Purchase.user_id == user.id,
                                             Purchase.buyer_site == site)
                      .order_by(Purchase.created_at.desc()).limit(100))
    return [purchase_out(db, row, instructions=False) for row in rows]


@router.get("/purchases/{public_id}", response_model=PurchaseOut)
def my_purchase(site: str, public_id: str, user: User = Depends(get_current_user),
                db: Session = Depends(get_db)) -> PurchaseOut:
    site = check_site(site)
    _limit(user, "purchase-read", settings.PURCHASE_READ_LIMIT)
    return purchase_out(db, _own_purchase(db, user, site, public_id), instructions=True)


@router.post("/checkout", response_model=PurchaseOut, status_code=status.HTTP_201_CREATED)
def checkout(site: str, payload: CheckoutRequest, request: Request,
             user: User = Depends(get_current_user),
             db: Session = Depends(get_db)) -> PurchaseOut:
    """Open a checkout for a course, or return the one already open.

    The request names the product and nothing else. Its price, the amount to
    pay, the network and the address all come from the server.
    """
    from ..payments.checkout import open_checkout
    site = check_site(site)
    _limit(user, "checkout", settings.CHECKOUT_LIMIT)
    product = db.scalar(select(Product).where(Product.slug == payload.product))
    if product is None or not product.published:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such course.")
    purchase = open_checkout(db, user=user, site=site, product=product, ip=client_ip(request))
    return purchase_out(db, purchase, instructions=True)


@router.post("/purchases/{public_id}/cancel", response_model=PurchaseOut)
def cancel_purchase(site: str, public_id: str, user: User = Depends(get_current_user),
                    db: Session = Depends(get_db)) -> PurchaseOut:
    from ..payments.checkout import cancel_checkout
    site = check_site(site)
    purchase = _own_purchase(db, user, site, public_id)
    cancel_checkout(db, purchase, user)
    return purchase_out(db, purchase, instructions=False)


TX_HASH = re.compile(r"^(0x)?[0-9a-fA-F]{64}$")


@router.post("/purchases/{public_id}/tx-hash", response_model=PurchaseOut)
def claim_tx_hash(site: str, public_id: str, payload: TxHashRequest,
                  user: User = Depends(get_current_user),
                  db: Session = Depends(get_db)) -> PurchaseOut:
    """Record the transaction hash the learner says they sent.

    A hint, never proof: the worker uses it to look the deposit up at OKX
    sooner, and an administrator sees it in a review. It cannot confirm a
    payment — the deposit must still match the checkout on every rule.
    """
    site = check_site(site)
    _limit(user, "tx-hash", 10)
    purchase = _own_purchase(db, user, site, public_id)
    value = payload.tx_hash.strip()
    if not TX_HASH.match(value):
        raise HTTPException(status_code=422, detail="That does not look like a transaction hash.")
    if purchase.status not in ("pending", "detected", "confirming", "manual_review", "expired"):
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="This purchase is not waiting for a payment.")
    purchase.claimed_tx_hash = value.lower().removeprefix("0x")
    db.commit()
    return purchase_out(db, purchase, instructions=True)


def product_by_slug(db: Session, slug: str) -> Optional[Product]:
    return db.scalar(select(Product).where(Product.slug == slug))
