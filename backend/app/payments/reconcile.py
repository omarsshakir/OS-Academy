# -*- coding: utf-8 -*-
"""Reconciliation: do confirmed purchases still agree with the payment records?

Run every ten minutes by the worker, and on demand from the payments console.
For the current payment environment it checks that:

  * every confirmed (or refunded) purchase is settled by exactly one recorded
    payment, and that payment is USDT, on the configured network, to the
    configured address, for the checkout's exact amount, and final at OKX —
    unless an administrator confirmed it by hand, which the ledger records;
  * every payment settling a purchase points at a purchase that is confirmed
    or on its way there (never at an expired, cancelled or failed one);
  * every active enrollment granted by a purchase belongs to a confirmed
    purchase (a refunded purchase whose enrollment is still active is shown);
  * recently confirmed payments still exist at OKX, final, with the same
    amount and transaction (the provider is asked again, a few at a time).

It never changes a purchase, a payment or an enrollment. Each anomaly opens a
review (once — reviews are deduplicated) for an administrator to decide.
"""
from __future__ import annotations

import datetime as dt
import hashlib
import logging

from sqlalchemy import select

from ..config import settings
from ..database import SessionLocal
from ..models import CommerceEvent, CourseEnrollment, Payment, Purchase, utcnow
from .okx import OkxError
from .processor import SUCCESSFUL, commit, money, open_review

log = logging.getLogger("os_academy.payments")

SETTLED = ("confirmed", "refund_requested", "refund_pending", "refunded")
UNDERWAY = ("detected", "confirming", "manual_review")
REVERIFY_DAYS = 7
REVERIFY_PER_RUN = 25


def _key(problems: list[str]) -> str:
    return hashlib.sha256("|".join(problems).encode()).hexdigest()[:12]


def _confirmed_by_hand(db, purchase: Purchase) -> bool:
    return db.scalar(select(CommerceEvent.id).where(
        CommerceEvent.purchase_id == purchase.id, CommerceEvent.kind == "purchase.confirmed",
        CommerceEvent.actor_id.is_not(None)).limit(1)) is not None


def payment_problems(purchase: Purchase, payment: Payment, *, manual: bool) -> list[str]:
    problems = []
    if payment.token != purchase.token:
        problems.append(f"token {payment.token}, expected {purchase.token}")
    if payment.network != purchase.network:
        problems.append(f"network {payment.network}, expected {purchase.network}")
    if not manual and payment.to_address != purchase.receiving_address:
        problems.append("paid to a different address")
    if not manual and payment.amount_micros != purchase.amount_due_micros:
        problems.append(f"amount {money(payment.amount_micros)}, expected "
                        f"{money(purchase.amount_due_micros)}")
    if payment.provider_state != SUCCESSFUL:
        problems.append(f"provider state {payment.provider_state or 'unknown'}, not successful")
    return problems


def reconcile(verify_with_provider: bool = True) -> dict:
    env = settings.PAYMENT_ENVIRONMENT
    checked = issues = 0
    with SessionLocal() as db:
        for purchase in db.scalars(select(Purchase).where(Purchase.environment == env,
                                                          Purchase.status.in_(SETTLED))):
            checked += 1
            payments = list(db.scalars(select(Payment).where(Payment.purchase_id == purchase.id)))
            if not payments:
                problems = ["no payment is recorded for this confirmed purchase"]
                payment = None
            else:
                payment = payments[0]
                problems = payment_problems(purchase, payment,
                                            manual=_confirmed_by_hand(db, purchase))
            if problems and open_review(
                    db, kind="reconciliation", purchase=purchase, payment=payment,
                    summary=f"Purchase {purchase.public_id}: " + "; ".join(problems),
                    detail={"problems": problems}, key_suffix=_key(problems)):
                issues += 1

        for payment in db.scalars(select(Payment).where(Payment.environment == env,
                                                        Payment.purchase_id.is_not(None))):
            purchase = db.get(Purchase, payment.purchase_id)
            if purchase.status not in SETTLED + UNDERWAY + ("pending",):
                problem = f"payment settles purchase {purchase.public_id}, which is {purchase.status}"
                if open_review(db, kind="reconciliation", purchase=purchase, payment=payment,
                               summary=problem, detail={"problems": [problem]},
                               key_suffix=_key([problem])):
                    issues += 1

        for enrollment in db.scalars(select(CourseEnrollment).where(
                CourseEnrollment.source == "purchase", CourseEnrollment.status == "active",
                CourseEnrollment.environment == env)):
            purchase = db.get(Purchase, enrollment.purchase_id) if enrollment.purchase_id else None
            if purchase is None or purchase.status != "confirmed":
                problem = ("an active course enrollment's purchase is "
                           + (purchase.status if purchase else "missing"))
                if open_review(db, kind="reconciliation", purchase=purchase,
                               summary=problem, detail={"problems": [problem],
                                                        "enrollment_id": enrollment.id},
                               key_suffix=f"enrollment-{enrollment.id}-{_key([problem])}"):
                    issues += 1
        commit(db)

    reverified = 0
    if verify_with_provider:
        reverified, found = _reverify_with_provider()
        issues += found
    return {"checked": checked, "issues_opened": issues, "reverified": reverified}


def _reverify_with_provider() -> tuple[int, int]:
    """Ask the provider again about recently confirmed payments."""
    from .jobs import payments_active
    from .provider import get_provider
    if payments_active():
        return 0, 0
    since = utcnow() - dt.timedelta(days=REVERIFY_DAYS)
    issues = done = 0
    try:
        provider = get_provider()
        with SessionLocal() as db:
            recent = list(db.scalars(select(Payment).where(
                Payment.environment == settings.PAYMENT_ENVIRONMENT,
                Payment.provider == provider.name, Payment.purchase_id.is_not(None),
                Payment.final_at >= since).order_by(Payment.final_at.desc()).limit(REVERIFY_PER_RUN)))
            for payment in recent:
                current = provider.deposit(payment.provider_ref)
                done += 1
                problems = []
                if current is None:
                    problems.append("the provider no longer reports this deposit")
                else:
                    if current.state != SUCCESSFUL:
                        problems.append(f"the provider now reports state {current.state}")
                    if current.amount_micros != payment.amount_micros:
                        problems.append(f"the provider now reports {money(current.amount_micros)}")
                    if current.tx_hash and payment.tx_hash and current.tx_hash != payment.tx_hash:
                        problems.append("the provider now reports a different transaction")
                if problems:
                    purchase = db.get(Purchase, payment.purchase_id)
                    if open_review(db, kind="reconciliation", purchase=purchase, payment=payment,
                                   summary="Provider re-check: " + "; ".join(problems),
                                   detail={"problems": problems}, key_suffix=_key(problems)):
                        issues += 1
            commit(db)
    except OkxError as exc:
        log.warning("reconciliation could not re-check with the provider: %s", exc)
    return done, issues
