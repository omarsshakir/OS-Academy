# -*- coding: utf-8 -*-
"""Opening and cancelling a checkout.

A checkout (a Purchase in state "pending") fixes, on the server and at the
moment it is created: the price (copied from the product), the token, the
network, the receiving address, the exact amount to pay, and the deadline.
Nothing in the request can influence any of them.
"""
from __future__ import annotations

import datetime as dt
import logging
import secrets

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..config import settings
from ..enrollment import courses_for_user, courses_of_product, record_event
from ..models import PAYABLE_STATES, Product, Purchase, User, utcnow
from . import amounts, installments

log = logging.getLogger("os_academy.payments")

_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"     # no 0/O, 1/I/L


def new_public_id() -> str:
    return "OSA-" + "".join(secrets.choice(_ALPHABET) for _ in range(10))


def _refuse(code: int, detail: str) -> HTTPException:
    return HTTPException(status_code=code, detail=detail)


def open_checkout(db: Session, *, user: User, site: str, product: Product, ip: str = "") -> Purchase:
    from ..routers.commerce import payments_open
    brand = {"programming": "OS Academy Technology", "turkish": "OS Academy Turkish",
             "kurdish": "OS Academy Kurdish", "english": "OS Academy English"}.get(product.site, product.site)

    if not payments_open():
        raise _refuse(status.HTTP_503_SERVICE_UNAVAILABLE,
                      "Course purchases are not open yet. Please check back soon.")
    if user.is_admin:
        raise _refuse(status.HTTP_400_BAD_REQUEST,
                      "Administrators already open every course.")
    # The course is sold on its own site, and bought by any account that can
    # open that site: every academy-wide account can.
    if product.site != site or not user.can_open(site):
        raise _refuse(status.HTTP_400_BAD_REQUEST,
                      f"{brand} is bought from its own course page.")
    # Whether this purchase would grant anything.
    #
    # Site access is the wrong question now that six technology courses share
    # /programming and are sold separately: owning Python Programming gives
    # site access, which would have refused a Cybersecurity checkout as a
    # duplicate. The right question is about the COURSES this product opens —
    # refuse only when the account already holds every one of them.
    granted = courses_of_product(db, product)
    if not granted:
        # A product that opens nothing cannot be sold; taking money for it
        # would buy the learner no course at all.
        raise _refuse(status.HTTP_422_UNPROCESSABLE_ENTITY,
                      "This course cannot be bought yet.")
    held = courses_for_user(db, user)
    if all(slug in held for slug in granted):
        raise _refuse(status.HTTP_409_CONFLICT,
                      "Your account already includes this course." if len(granted) == 1
                      else "Your account already includes every course in this bundle.")
    if (settings.EMAIL_VERIFICATION_REQUIRED and user.signup_source == "self"
            and user.email_verified_at is None):
        raise _refuse(status.HTTP_403_FORBIDDEN,
                      "Verify your email address before buying a course — the payment "
                      "confirmation is sent there.")
    in_review = db.scalar(select(Purchase.public_id).where(
        Purchase.user_id == user.id, Purchase.product_id == product.id,
        Purchase.status == "manual_review"))
    if in_review:
        raise _refuse(status.HTTP_409_CONFLICT,
                      f"A payment for this course ({in_review}) is being reviewed. Please wait for "
                      "the review instead of paying again.")

    existing = _open_purchase(db, user, product)
    if existing is not None:
        return existing
    if product.status != "active":
        raise _refuse(status.HTTP_409_CONFLICT, "This course is not on sale right now.")

    now = utcnow()
    expires_at = now + dt.timedelta(hours=settings.PAYMENT_WINDOW_HOURS)
    reserved_until = expires_at + dt.timedelta(hours=settings.PAYMENT_RESERVATION_HOURS)
    env, network, address = (settings.PAYMENT_ENVIRONMENT, settings.payment_chain,
                             settings.PAYMENT_RECEIVING_ADDRESS)

    # What this checkout asks for. A product paid in instalments asks for one
    # of them; the purchase carries that as its own price, so the amount it is
    # matched against, the deadline it is paid by and the receipt it produces
    # are all about this payment rather than about the whole plan.
    plan = None
    due_cents = product.price_cents
    if installments.is_installment_product(product):
        # What this learner owes, worked out on the server from what they have
        # already paid for courses inside this package. Nothing in the request
        # reaches it.
        try:
            plan = installments.open_plan(db, user, product, environment=env)
        except installments.ConcurrentPlanError:
            # Another request for this same package is mid-flight. Nothing was
            # half-written; asking again in a moment finds that plan.
            db.rollback()
            raise _refuse(status.HTTP_409_CONFLICT,
                          "This checkout is already being opened. Try again in a moment.")
        except ValueError:
            db.rollback()
            raise _refuse(status.HTTP_409_CONFLICT,
                          "Your earlier purchases already cover this package.")
        number = installments.next_number(db, plan)
        if number is None:
            raise _refuse(status.HTTP_409_CONFLICT,
                          "This plan is already paid in full.")
        due_cents = plan.installment_cents

    amount = amounts.reserve_amount(db, environment=env, network=network, address=address,
                                    price_cents=due_cents, reserved_until=reserved_until)
    if amount is None:
        db.rollback()
        log.warning("checkout refused: every payment amount for %s is reserved", product.slug)
        raise _refuse(status.HTTP_503_SERVICE_UNAVAILABLE,
                      "Checkout is busy right now. Please try again in a few minutes.")

    purchase = Purchase(
        public_id=new_public_id(), user_id=user.id, buyer_site=site, buyer_email=user.email_display,
        buyer_name=user.full_name, product_id=product.id, product_title=product.title,
        price_cents=due_cents, currency=product.currency, payment_method="usdt_okx",
        token=settings.PAYMENT_TOKEN, network=network, receiving_address=address,
        amount_due_micros=amount, environment=env, status="pending", status_reason="",
        claimed_tx_hash="", created_at=now, expires_at=expires_at, updated_at=now)
    db.add(purchase)
    try:
        db.flush()
    except IntegrityError:
        # The same learner opened this checkout a moment ago in another tab:
        # the partial unique index let one through. Release this attempt's
        # amount and return that one.
        db.rollback()
        existing = _open_purchase(db, user, product)
        if existing is None:
            raise
        return existing
    amounts.attach(db, environment=env, network=network, address=address, amount=amount,
                   purchase_id=purchase.id)
    detail = {"amount_due_micros": amount, "network": network,
              "price_cents": due_cents, "ip": ip}
    if plan is not None:
        detail["installment"] = installments.next_number(db, plan)
        detail["installments_required"] = plan.installments_required
        detail["plan_total_cents"] = plan.total_cents
    record_event(db, kind="purchase.created", actor=user, user_id=user.id, product_id=product.id,
                 purchase_id=purchase.id, previous_state="", new_state="pending",
                 environment=env, detail=detail)
    db.commit()
    log.info("checkout opened: purchase=%s user=%s product=%s env=%s",
             purchase.public_id, user.id, product.slug, env)
    return purchase


def _open_purchase(db: Session, user: User, product: Product):
    return db.scalar(select(Purchase).where(
        Purchase.user_id == user.id, Purchase.product_id == product.id,
        Purchase.status.in_(PAYABLE_STATES)).order_by(Purchase.created_at.desc()))


def cancel_checkout(db: Session, purchase: Purchase, user: User) -> None:
    """A learner abandons a checkout they have not paid.

    Only while nothing has been detected. The amount stays reserved as for an
    expired checkout: a payment sent anyway is still recognised as theirs and
    goes to review, rather than to somebody else's checkout.
    """
    if purchase.status != "pending":
        raise _refuse(status.HTTP_409_CONFLICT,
                      "This purchase can no longer be cancelled."
                      if purchase.status != "cancelled" else "This purchase is already cancelled.")
    from sqlalchemy import update
    changed = db.execute(update(Purchase).where(Purchase.id == purchase.id,
                                                Purchase.status == "pending")
                         .values(status="cancelled", closed_at=utcnow(), updated_at=utcnow(),
                                 status_reason="Cancelled by the learner.")
                         .execution_options(synchronize_session=False)).rowcount == 1
    if not changed:
        db.rollback()
        raise _refuse(status.HTTP_409_CONFLICT, "This purchase can no longer be cancelled.")
    record_event(db, kind="purchase.cancelled", actor=user, user_id=user.id,
                 product_id=purchase.product_id, purchase_id=purchase.id,
                 previous_state="pending", new_state="cancelled", environment=purchase.environment,
                 reason="Cancelled by the learner.")
    db.commit()
    db.refresh(purchase)
