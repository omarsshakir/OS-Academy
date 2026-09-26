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
from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from ..config import settings
from ..database import get_db
from ..deps import check_site, client_ip, get_current_user
from ..enrollment import (
    _insert, active_enrollment, courses_for_user, has_site_access, product_for_site,
)
from ..models import (
    InstallmentCredit, InstallmentPlan,
    Course, CourseEnrollment, CourseWaitlist, Payment, Product, ProductCourse, Purchase,
    User, utcnow,
)
from ..ratelimit import per_account
from ..payments import installments
from ..schemas import (
    CheckoutRequest, CourseOut, EnrollmentOut, InstallmentPlanOut, InstallmentTermsOut,
    PackageQuoteOut,
    PaymentPublicOut,
    ProductOut, PurchaseOut,
    SiteAccessOut, TxHashRequest, WaitlistRequest,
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


def _course_out(course: Course) -> CourseOut:
    return CourseOut(slug=course.slug, site=course.site, title=course.title,
                     description=course.description, category=course.category,
                     status=course.status,
                     list_price_usd=price_text(course.list_price_cents)
                     if course.list_price_cents else "")


def _product_out(product: Product, courses: Optional[list[Course]] = None) -> ProductOut:
    return ProductOut(
        slug=product.slug, site=product.site, title=product.title,
        description=product.description, language=product.language, level=product.level,
        price_usd=price_text(product.price_cents), currency=product.currency,
        on_sale=product.status == "active" and product.published,
        courses=[_course_out(course) for course in (courses or [])],
        installment_terms=InstallmentTermsOut(
            installment_usd=price_text(product.installment_cents),
            installments=product.installments, interval_days=1)
        if product.installments and product.installment_cents else None)


def _courses_by_product(db: Session, products: list[Product]) -> dict[int, list[Course]]:
    """The courses each product opens, in one query rather than one per row."""
    if not products:
        return {}
    rows = db.execute(
        select(ProductCourse.product_id, Course)
        .join(Course, Course.id == ProductCourse.course_id)
        .where(ProductCourse.product_id.in_([p.id for p in products]))
        .order_by(Course.sort_order)).all()
    out: dict[int, list[Course]] = {}
    for product_id, course in rows:
        out.setdefault(product_id, []).append(course)
    return out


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
    products = list(db.scalars(select(Product).where(Product.published.is_(True))
                               .order_by(Product.sort_order, Product.id)))
    by_product = _courses_by_product(db, products)
    return {
        "products": [_product_out(p, by_product.get(p.id)).model_dump() for p in products],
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
    return _product_out(product, _courses_by_product(db, [product]).get(product.id))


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
        site=site, has_access=has_site_access(db, user, site), is_admin=user.is_admin,
        product=(_product_out(product, _courses_by_product(db, [product]).get(product.id))
                 if product else None),
        enrollment=_enrollment_out(db, enrollment) if enrollment else None)


def _enrollment_out(db: Session, row: CourseEnrollment) -> EnrollmentOut:
    product = db.get(Product, row.product_id)
    purchase = db.get(Purchase, row.purchase_id) if row.purchase_id else None
    # The courses travel with the product: My Learning lists what this
    # enrollment actually opens — one course, or the bundle's six — rather
    # than guessing from the site, which would show all six to somebody who
    # bought one.
    return EnrollmentOut(
        product=_product_out(product, _courses_by_product(db, [product]).get(product.id)),
        source=row.source, status=row.status,
        enrolled_at=row.enrolled_at, purchase_id=purchase.public_id if purchase else None)


@router.get("/enrollments", response_model=list[EnrollmentOut])
def my_enrollments(site: str, user: User = Depends(get_current_user),
                   db: Session = Depends(get_db)) -> list[EnrollmentOut]:
    check_site(site)
    rows = db.scalars(select(CourseEnrollment).where(CourseEnrollment.user_id == user.id)
                      .order_by(CourseEnrollment.enrolled_at))
    return [_enrollment_out(db, row) for row in rows
            if row.source != "purchase" or row.environment == settings.PAYMENT_ENVIRONMENT]


@router.get("/quote/{slug}", response_model=PackageQuoteOut)
def package_quote(site: str, slug: str, user: User = Depends(get_current_user),
                  db: Session = Depends(get_db)) -> PackageQuoteOut:
    """What this learner would pay for this package, and why.

    The server answers every commercial question in one place — the price, what
    their earlier purchases are worth against it, what is left, what they
    already own and what the package would add — so the checkout page has
    nothing to work out and nothing it could get wrong.
    """
    check_site(site)
    product = db.scalar(select(Product).where(Product.slug == slug,
                                              Product.published.is_(True)))
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such product.")

    figures = installments.quote(db, user, product)
    opened = _courses_by_product(db, [product]).get(product.id, [])
    held = courses_for_user(db, user)
    _credit, purchases = installments.credit_for(db, user, product)
    existing = installments.plan_for(db, user, product)
    return PackageQuoteOut(
        product=_product_out(product, opened),
        price_usd=price_text(figures["price_cents"]),
        credit_usd=price_text(figures["credit_cents"]),
        remaining_usd=price_text(figures["remaining_cents"]),
        installments=figures["installments"],
        installment_usd=price_text(figures["installment_cents"]),
        owned=[c.slug for c in opened if c.slug in held],
        adds=[c.slug for c in opened if c.slug not in held],
        covered=figures["remaining_cents"] <= 0,
        # Named so an administrator, or the learner, can see which purchases
        # produced the credit rather than only its total.
        credited_purchases=([c.public_id for c in purchases] if existing is None
                            else [p.public_id for p in _credited(db, existing)]),
    )


def _credited(db: Session, plan) -> list[Purchase]:
    """The purchases a plan actually spent, from its own credit rows."""
    return list(db.scalars(
        select(Purchase).join(InstallmentCredit, InstallmentCredit.purchase_id == Purchase.id)
        .where(InstallmentCredit.plan_id == plan.id).order_by(Purchase.id)))


@router.get("/installment-plans", response_model=list[InstallmentPlanOut])
def my_installment_plans(site: str, user: User = Depends(get_current_user),
                         db: Session = Depends(get_db)) -> list[InstallmentPlanOut]:
    """The plans this learner is paying, and how far along each one is.

    A plan is what a learner has committed to before it grants anything, so it
    is the only honest answer to "what did I enrol in?" while instalments are
    still outstanding. It is read from the settled charges, never from a
    running total, and it grants nothing by existing: `complete` says whether
    the courses are open, and the entitlement itself lives in
    `course_enrollments`, which this endpoint does not write.
    """
    check_site(site)
    plans = db.scalars(select(InstallmentPlan)
                       .where(InstallmentPlan.user_id == user.id,
                              InstallmentPlan.environment == settings.PAYMENT_ENVIRONMENT)
                       .order_by(InstallmentPlan.started_at))
    out = []
    for plan in plans:
        product = db.get(Product, plan.product_id)
        if product is None:
            continue
        state = installments.state(db, plan)
        out.append(InstallmentPlanOut(
            product=_product_out(product, _courses_by_product(db, [product]).get(product.id)),
            credit_usd=price_text(state["credit_cents"]),
            package_usd=price_text(state["package_cents"]),
            installment_usd=price_text(plan.installment_cents),
            installments_required=state["installments_required"],
            installments_paid=state["installments_paid"],
            total_usd=price_text(state["total_cents"]),
            paid_usd=price_text(state["paid_cents"]),
            remaining_usd=price_text(state["remaining_cents"]),
            next_installment=state["next_installment"],
            next_due_at=state["next_due_at"],
            interval_days=state["interval_days"],
            complete=state["complete"],
            status=state["status"],
            started_at=state["started_at"],
        ))
    return out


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
        id=purchase.public_id,
        product=(_product_out(product, _courses_by_product(db, [product]).get(product.id))
                 if product else None),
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


# --------------------------------------------------------------------------
# the course catalogue, and the waitlist for the ones not open yet
# --------------------------------------------------------------------------
@public.get("/courses")
def list_courses(db: Session = Depends(get_db)) -> dict:
    """Every course the academy teaches or has announced.

    `status` is the whole of it: 'available' means a product sells it,
    'coming_soon' means it is announced and cannot be bought. The catalogue
    reads this rather than deciding for itself, so opening a course later is
    an UPDATE rather than a release.
    """
    courses = list(db.scalars(select(Course).order_by(Course.sort_order, Course.id)))
    sold_by: dict[int, list[str]] = {}
    for course_id, slug in db.execute(
        select(ProductCourse.course_id, Product.slug)
        .join(Product, Product.id == ProductCourse.product_id)
        .where(Product.published.is_(True))
    ):
        sold_by.setdefault(course_id, []).append(slug)
    return {"courses": [
        {**_course_out(course).model_dump(), "products": sorted(sold_by.get(course.id, []))}
        for course in courses
    ]}


def _course_or_404(db: Session, slug: str) -> Course:
    course = db.scalar(select(Course).where(Course.slug == slug))
    if course is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such course.")
    return course


@router.get("/waitlist")
def my_waitlist(site: str, user: User = Depends(get_current_user),
                db: Session = Depends(get_db)) -> dict:
    """The courses this account has asked to be told about."""
    check_site(site)
    rows = db.execute(
        select(Course.slug).join(CourseWaitlist, CourseWaitlist.course_id == Course.id)
        .where(CourseWaitlist.user_id == user.id))
    return {"courses": sorted(slug for (slug,) in rows)}


@router.post("/waitlist", status_code=status.HTTP_201_CREATED)
def join_waitlist(site: str, payload: WaitlistRequest,
                  user: User = Depends(get_current_user),
                  db: Session = Depends(get_db)) -> dict:
    """Ask to be told when a course opens.

    Interest, not a purchase: no money, no entitlement, no promised date. It is
    refused for a course that is already on sale, because that course does not
    need a waitlist — it needs a checkout.

    Asking twice is asking once (ON CONFLICT DO NOTHING against the unique
    index), so a double-tapped button cannot create two rows.
    """
    check_site(site)
    _limit(user, "waitlist", 20)
    course = _course_or_404(db, payload.course)
    if course.status != "coming_soon":
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="This course is already open. You can enroll in it now.")
    db.execute(_insert(db)(CourseWaitlist)
               .values(user_id=user.id, course_id=course.id, created_at=utcnow())
               .on_conflict_do_nothing(index_elements=["user_id", "course_id"]))
    db.commit()
    return {"course": course.slug, "waiting": True}


@router.delete("/waitlist/{slug}", status_code=status.HTTP_204_NO_CONTENT, response_model=None)
def leave_waitlist(site: str, slug: str, user: User = Depends(get_current_user),
                   db: Session = Depends(get_db)) -> None:
    check_site(site)
    course = _course_or_404(db, slug)
    db.execute(delete(CourseWaitlist).where(CourseWaitlist.user_id == user.id,
                                            CourseWaitlist.course_id == course.id))
    db.commit()


def product_by_slug(db: Session, slug: str) -> Optional[Product]:
    return db.scalar(select(Product).where(Product.slug == slug))
