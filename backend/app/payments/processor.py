# -*- coding: utf-8 -*-
"""Deciding what a deposit is, and whether it opens a course.

A deposit opens a course AUTOMATICALLY only when every one of these holds,
read from the payment provider's record — never from anything a browser sent:

  token        = PAYMENT_TOKEN (USDT)
  network      = the configured chain (e.g. USDT-TRC20)
  destination  = PAYMENT_RECEIVING_ADDRESS
  source       = an on-chain deposit (not an internal OKX transfer)
  amount       = exactly the amount of one checkout (price + its identifier)
  arrival      = inside that checkout's payment window
  purchase     = still payable (pending / detected / confirming)
  transaction  = not already used to settle any purchase
  provider     = OKX state 2, "deposit successful" (credited and withdrawable)
  confirmations >= the required number (checks.required_confirmations)

Anything else — exactly 300.000, too little, too much, late, the wrong network
or token or address, an internal transfer, a second payment, a deposit OKX is
holding — is recorded and sent to the administrators' review queue. It never
opens a course by itself, and it is never discarded.

Idempotency and races. The same deposit arrives again on every poll, and
several workers may run at once:

  * a deposit is one Payment row (unique per provider deposit id), created with
    INSERT … ON CONFLICT DO NOTHING;
  * a payment is attached to a purchase by a conditional UPDATE, and partial
    unique indexes forbid one payment settling two purchases, one purchase
    being settled twice, and one transaction settling more than one purchase;
  * a purchase is confirmed by a conditional UPDATE (… WHERE status IN the
    payable states), so exactly one worker confirms it and grants the
    enrollment, and the enrollment itself is unique per learner and product;
  * reviews are unique per dedupe key.

Seeing a deposit a hundred times therefore confirms once, enrolls once, emails
once and opens one review.
"""
from __future__ import annotations

import datetime as dt
import logging
from typing import Optional

from sqlalchemy import select, update
from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy.dialects.sqlite import insert as sqlite_insert
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .. import emailer
from ..config import settings
from ..database import SessionLocal
from ..enrollment import grant, record_event
from ..models import (
    PAYABLE_STATES, Payment, PaymentReview, Product, Purchase, User, utcnow,
)
from . import installments
from .provider import Deposit

log = logging.getLogger("os_academy.payments")

WAITING, CREDITED, SUCCESSFUL = "0", "1", "2"
# OKX deposit states in which OKX is holding the funds: temporary suspension,
# address blacklist, frozen account, sub-account interception, KYC limit,
# Travel Rule vendor. Not a failure, not a success: an administrator looks.
HOLD_STATES = {"8", "11", "12", "13", "14", "17"}
ONE_TOKEN = 1_000_000          # micro-units


def _aware(value: Optional[dt.datetime]) -> Optional[dt.datetime]:
    if value is None:
        return None
    return value if value.tzinfo else value.replace(tzinfo=dt.timezone.utc)


def _insert(db: Session):
    return pg_insert if db.get_bind().dialect.name == "postgresql" else sqlite_insert


def money(micros: int) -> str:
    whole, frac = divmod(int(micros), ONE_TOKEN)
    return f"{whole}.{f'{frac:06d}'.rstrip('0').ljust(2, '0')}"


# --------------------------------------------------------------------------
# recording deposits
# --------------------------------------------------------------------------
def record_deposit(db: Session, deposit: Deposit, provider: str) -> Payment:
    """The Payment row for this deposit, created once and kept current."""
    now = utcnow()
    env = settings.PAYMENT_ENVIRONMENT
    db.execute(_insert(db)(Payment).values(
        environment=env, provider=provider, provider_ref=deposit.ref, tx_hash=deposit.tx_hash,
        token=deposit.token, network=deposit.network, to_address=deposit.to_address,
        from_ref=deposit.from_ref, is_onchain=deposit.is_onchain,
        amount_micros=deposit.amount_micros, provider_state=deposit.state,
        confirmations=deposit.confirmations, provider_ts=deposit.ts, first_seen_at=now,
        updated_at=now, final_at=now if deposit.state == SUCCESSFUL else None,
        purchase_id=None, match_status="unmatched",
    ).on_conflict_do_nothing(index_elements=["environment", "provider", "provider_ref"]))
    payment = db.scalar(select(Payment).where(
        Payment.environment == env, Payment.provider == provider,
        Payment.provider_ref == deposit.ref).execution_options(populate_existing=True))
    # What can legitimately change as a deposit progresses.
    changed = (payment.provider_state != deposit.state
               or payment.confirmations != deposit.confirmations
               or (deposit.tx_hash and payment.tx_hash != deposit.tx_hash))
    if changed:
        payment.provider_state = deposit.state
        payment.confirmations = max(payment.confirmations, deposit.confirmations)
        if deposit.tx_hash:
            payment.tx_hash = deposit.tx_hash
        payment.updated_at = now
        if deposit.state == SUCCESSFUL and payment.final_at is None:
            payment.final_at = now
    if payment.amount_micros != deposit.amount_micros:
        # A provider changing a deposit's amount is not something to act on
        # automatically: note it for reconciliation, keep the first figure.
        open_review(db, kind="reconciliation", payment=payment,
                    summary="The provider reported a different amount for a known deposit.",
                    detail={"recorded": money(payment.amount_micros),
                            "reported": money(deposit.amount_micros)},
                    key_suffix="amount-changed")
    db.flush()
    return payment


def open_review(db: Session, *, kind: str, summary: str, payment: Optional[Payment] = None,
                purchase: Optional[Purchase] = None, detail: Optional[dict] = None,
                key_suffix: str = "") -> bool:
    """Put something in front of an administrator — once, whatever the retries."""
    key = f"{kind}:{payment.id if payment else '-'}:{purchase.id if purchase else '-'}"
    if key_suffix:
        key += f":{key_suffix}"
    result = db.execute(_insert(db)(PaymentReview).values(
        dedupe_key=key[:160], kind=kind, status="open", environment=settings.PAYMENT_ENVIRONMENT,
        payment_id=payment.id if payment else None, purchase_id=purchase.id if purchase else None,
        summary=summary[:255], detail=detail or {}, created_at=utcnow(),
        resolved_by_email="", resolution="", resolution_reason="",
    ).on_conflict_do_nothing(index_elements=["dedupe_key"]))
    created = result.rowcount == 1
    if created:
        record_event(db, kind="review.opened", actor_label="payments worker",
                     purchase_id=purchase.id if purchase else None,
                     payment_id=payment.id if payment else None,
                     user_id=purchase.user_id if purchase else None,
                     product_id=purchase.product_id if purchase else None,
                     new_state="open", reason=summary, environment=settings.PAYMENT_ENVIRONMENT,
                     detail={"kind": kind, **(detail or {})})
        log.warning("payment review opened: %s — %s", kind, summary)
    return created


def _to_review(db: Session, payment: Payment, kind: str, summary: str,
               purchase: Optional[Purchase] = None, detail: Optional[dict] = None) -> str:
    payment.match_status = "review"
    if open_review(db, kind=kind, summary=summary, payment=payment, purchase=purchase,
                   detail=_evidence(payment, detail)):
        record_event(db, kind="payment.review", actor_label="payments worker",
                     payment_id=payment.id, purchase_id=purchase.id if purchase else None,
                     previous_state="unmatched", new_state="review", reason=summary,
                     environment=payment.environment)
    # A purchase whose own payment is in doubt waits for the administrator.
    if purchase is not None and purchase.status in ("pending", "detected", "confirming", "expired",
                                                    "cancelled"):
        if _set_purchase_status(db, purchase, "manual_review", summary):
            after_commit(db, lambda p=purchase: _notify_review(p))
    return "review"


def _evidence(payment: Payment, extra: Optional[dict]) -> dict:
    return {"amount": money(payment.amount_micros), "token": payment.token,
            "network": payment.network, "to_address": payment.to_address,
            "tx_hash": payment.tx_hash, "provider_ref": payment.provider_ref,
            "provider_state": payment.provider_state, "confirmations": payment.confirmations,
            "onchain": payment.is_onchain, "provider_ts": _aware(payment.provider_ts).isoformat(),
            **(extra or {})}


# --------------------------------------------------------------------------
# finding the checkout a deposit belongs to
# --------------------------------------------------------------------------
def _purchase_in_window(db: Session, deposit: Payment, *, any_network: bool = False) -> Optional[Purchase]:
    """The checkout whose exact amount this is and whose window the deposit arrived in."""
    stmt = select(Purchase).where(
        Purchase.environment == deposit.environment,
        Purchase.amount_due_micros == deposit.amount_micros,
        Purchase.created_at <= deposit.provider_ts, Purchase.expires_at >= deposit.provider_ts)
    if not any_network:
        stmt = stmt.where(Purchase.network == settings.payment_chain,
                          Purchase.receiving_address == settings.PAYMENT_RECEIVING_ADDRESS)
    rows = list(db.scalars(stmt.order_by(Purchase.created_at.desc()).limit(2)))
    return rows[0] if len(rows) == 1 else None


def _purchase_after_window(db: Session, deposit: Payment) -> Optional[Purchase]:
    """A checkout for this exact amount whose window closed before the deposit
    arrived, within the reservation period — a late payment."""
    grace = dt.timedelta(hours=settings.PAYMENT_RESERVATION_HOURS)
    return db.scalar(select(Purchase).where(
        Purchase.environment == deposit.environment,
        Purchase.network == settings.payment_chain,
        Purchase.receiving_address == settings.PAYMENT_RECEIVING_ADDRESS,
        Purchase.amount_due_micros == deposit.amount_micros,
        Purchase.expires_at < deposit.provider_ts,
        Purchase.expires_at >= deposit.provider_ts - grace,
    ).order_by(Purchase.expires_at.desc()).limit(1))


def _course_prices(db: Session) -> list[int]:
    return sorted({cents * 10_000 for (cents,) in db.execute(select(Product.price_cents))})


def _near_misses(db: Session, payment: Payment) -> list[str]:
    """Open checkouts within one token of this amount — a hint for the reviewer
    (an exchange that deducted its fee from the amount, a typo)."""
    rows = db.scalars(select(Purchase).where(
        Purchase.environment == payment.environment,
        Purchase.status.in_(PAYABLE_STATES + ("expired", "manual_review")),
        Purchase.amount_due_micros.between(payment.amount_micros - ONE_TOKEN,
                                           payment.amount_micros + ONE_TOKEN))
        .order_by(Purchase.created_at.desc()).limit(10))
    return [f"{row.public_id} expects {money(row.amount_due_micros)}" for row in rows]


def _classify_amount(db: Session, payment: Payment) -> tuple[str, str]:
    """Why an amount at the right address matched no checkout."""
    prices = _course_prices(db)
    amount = payment.amount_micros
    if amount in prices:
        return ("exact_base_amount",
                f"{money(amount)} {payment.token} — the course price exactly, without the "
                "checkout's identifier, so it cannot be matched to a checkout.")
    if any(price < amount < price + ONE_TOKEN for price in prices):
        return ("unknown_amount",
                f"{money(amount)} {payment.token} matches no open checkout's exact amount.")
    if not prices:
        return "unknown_amount", f"{money(amount)} {payment.token} matches no checkout."
    # Judged against the course price it is closest to: 250 is short of 300,
    # not "more than" a cheaper course that happens to exist.
    nearest = min(prices, key=lambda price: abs(amount - price))
    if amount < nearest:
        return ("underpayment", f"{money(amount)} {payment.token} is less than the course price "
                                f"of {money(nearest)}.")
    return ("overpayment", f"{money(amount)} {payment.token} is more than the course price of "
                           f"{money(nearest)} plus its identifier.")


# --------------------------------------------------------------------------
# the decision
# --------------------------------------------------------------------------
def after_commit(db: Session, action) -> None:
    """Run `action` once the current transaction has committed (emails)."""
    db.info.setdefault("after_commit", []).append(action)


def commit(db: Session) -> None:
    db.commit()
    for action in db.info.pop("after_commit", []):
        try:
            action()
        except Exception:  # noqa: BLE001 — a notification must never undo a payment
            log.exception("a payment notification could not be queued")


def process_deposit(db: Session, deposit: Deposit, provider: str) -> str:
    """Record one deposit and act on it. Commits. Returns what happened.

    The deposit is committed on its own first, so a race lost later (another
    worker attaching it, say) never loses the record of the deposit itself.
    """
    payment = record_deposit(db, deposit, provider)
    commit(db)
    outcome = _decide(db, payment)
    commit(db)
    return outcome


def _decide(db: Session, payment: Payment) -> str:
    if payment.match_status == "matched":
        purchase = db.get(Purchase, payment.purchase_id)
        return _advance(db, purchase, payment)
    if payment.match_status in ("review", "unrelated", "rejected"):
        return payment.match_status          # decided already; the record stays current

    address = settings.PAYMENT_RECEIVING_ADDRESS
    ours = payment.to_address == address and bool(address)

    if payment.token != settings.PAYMENT_TOKEN:
        if ours:
            return _to_review(db, payment, "wrong_token",
                              f"{payment.token} was sent to the payment address; only "
                              f"{settings.PAYMENT_TOKEN} is accepted.")
        payment.match_status = "unrelated"
        return "unrelated"

    if payment.network != settings.payment_chain:
        suspect = _purchase_in_window(db, payment, any_network=True)
        if suspect is not None:
            return _to_review(db, payment, "wrong_network",
                              f"The amount of checkout {suspect.public_id} arrived on "
                              f"{payment.network}, not {settings.payment_chain}.", suspect)
        payment.match_status = "unrelated"
        return "unrelated"

    if not payment.is_onchain:
        suspect = _purchase_in_window(db, payment, any_network=True)
        if suspect is not None or payment.amount_micros in _course_prices(db):
            return _to_review(db, payment, "internal_transfer",
                              "An internal OKX transfer, not an on-chain deposit: it carries no "
                              "receiving address to verify.", suspect,
                              {"from": payment.from_ref})
        payment.match_status = "unrelated"
        return "unrelated"

    if not ours:
        suspect = _purchase_in_window(db, payment, any_network=True)
        if suspect is not None:
            return _to_review(db, payment, "wrong_destination",
                              f"The amount of checkout {suspect.public_id} went to another deposit "
                              "address of the account.", suspect)
        payment.match_status = "unrelated"
        return "unrelated"

    # Right token, network and address, on-chain: is there a checkout for it?
    purchase = _purchase_in_window(db, payment)
    if purchase is None:
        late = _purchase_after_window(db, payment)
        if late is not None:
            return _to_review(db, payment, "late",
                              f"Arrived after checkout {late.public_id}'s payment window closed.",
                              late, {"window_closed": _aware(late.expires_at).isoformat()})
        kind, summary = _classify_amount(db, payment)
        return _to_review(db, payment, kind, summary, None, {"near_misses": _near_misses(db, payment)})

    if purchase.status not in PAYABLE_STATES:
        if purchase.status == "confirmed" or db.scalar(
                select(Payment.id).where(Payment.purchase_id == purchase.id)):
            return _to_review(db, payment, "duplicate",
                              f"A second payment for checkout {purchase.public_id}, which is "
                              "already paid.", purchase)
        return _to_review(db, payment, "purchase_not_payable",
                          f"Checkout {purchase.public_id} is {purchase.status}; it can no longer "
                          "be paid automatically.", purchase)

    if payment.tx_hash and db.scalar(select(Payment.id).where(
            Payment.environment == payment.environment, Payment.network == payment.network,
            Payment.tx_hash == payment.tx_hash, Payment.purchase_id.is_not(None))):
        return _to_review(db, payment, "duplicate",
                          "This transaction already settled another purchase.", purchase)

    # Attach — once. The conditional update and the unique indexes decide a race.
    try:
        attached = db.execute(
            update(Payment).where(Payment.id == payment.id, Payment.purchase_id.is_(None))
            .values(purchase_id=purchase.id, match_status="matched", updated_at=utcnow())
            .execution_options(synchronize_session=False)).rowcount == 1
        db.flush()
    except IntegrityError:
        db.rollback()
        db.info.pop("after_commit", None)
        payment = db.get(Payment, payment.id)
        purchase = db.get(Purchase, purchase.id)
        return _to_review(db, payment, "duplicate",
                          f"Checkout {purchase.public_id} is already settled by another payment.",
                          purchase)
    if not attached:
        db.refresh(payment)
        return _decide(db, payment)
    db.refresh(payment)
    record_event(db, kind="payment.matched", actor_label="payments worker", user_id=purchase.user_id,
                 product_id=purchase.product_id, purchase_id=purchase.id, payment_id=payment.id,
                 previous_state="unmatched", new_state="matched", environment=payment.environment,
                 detail=_evidence(payment, None))
    return _advance(db, purchase, payment)


def _set_purchase_status(db: Session, purchase: Purchase, new: str, reason: str = "") -> bool:
    """Move a purchase on, from whatever it is now, recording the change."""
    old = purchase.status
    if old == new:
        return False
    changed = db.execute(update(Purchase).where(Purchase.id == purchase.id, Purchase.status == old)
                         .values(status=new, status_reason=reason[:255], updated_at=utcnow())
                         .execution_options(synchronize_session=False)).rowcount == 1
    if changed:
        db.refresh(purchase)
        record_event(db, kind=f"purchase.{new}", actor_label="payments worker",
                     user_id=purchase.user_id, product_id=purchase.product_id,
                     purchase_id=purchase.id, previous_state=old, new_state=new, reason=reason,
                     environment=purchase.environment)
    return changed


def _advance(db: Session, purchase: Purchase, payment: Payment) -> str:
    """Move a matched purchase along as its payment is confirmed."""
    from .checks import required_confirmations
    if purchase.status == "confirmed":
        return "confirmed"
    if purchase.status not in PAYABLE_STATES:
        return purchase.status
    if payment.provider_state in HOLD_STATES:
        return _to_review(db, payment, "provider_hold",
                          f"OKX is holding this deposit (state {payment.provider_state}).", purchase)

    needed = required_confirmations()
    if payment.provider_state == SUCCESSFUL and payment.confirmations >= needed:
        return _confirm(db, purchase, payment)

    stage = "confirming" if (payment.confirmations > 0 or payment.provider_state == CREDITED) \
        else "detected"
    first_sight = purchase.detected_at is None
    if first_sight:
        db.execute(update(Purchase).where(Purchase.id == purchase.id)
                   .values(detected_at=utcnow()).execution_options(synchronize_session=False))
    if purchase.status == "pending" or (purchase.status == "detected" and stage == "confirming"):
        _set_purchase_status(db, purchase, stage,
                             f"{payment.confirmations} of {needed} confirmations")
    if first_sight:
        after_commit(db, lambda p=purchase, pay=payment: _notify_detected(p, pay))
    return stage


def _confirm(db: Session, purchase: Purchase, payment: Payment) -> str:
    old = purchase.status
    confirmed = db.execute(
        update(Purchase).where(Purchase.id == purchase.id, Purchase.status.in_(PAYABLE_STATES))
        .values(status="confirmed", confirmed_at=utcnow(), closed_at=utcnow(),
                detected_at=purchase.detected_at or utcnow(), updated_at=utcnow(),
                status_reason="Payment verified with the payment provider.")
        .execution_options(synchronize_session=False)).rowcount == 1
    if not confirmed:
        db.refresh(purchase)
        return purchase.status              # another worker got there first
    db.refresh(purchase)
    record_event(db, kind="purchase.confirmed", actor_label="payments worker",
                 user_id=purchase.user_id, product_id=purchase.product_id,
                 purchase_id=purchase.id, payment_id=payment.id, previous_state=old,
                 new_state="confirmed", environment=purchase.environment,
                 reason="Payment independently verified.", detail=_evidence(payment, None))
    user = db.get(User, purchase.user_id) if purchase.user_id else None
    product = db.get(Product, purchase.product_id)
    if user is not None and product is not None:
        _settle(db, user=user, product=product, purchase=purchase, payment=payment)
    log.info("purchase confirmed: %s (payment %s, %s confirmations)",
             purchase.public_id, payment.id, payment.confirmations)
    after_commit(db, lambda p=purchase, pay=payment: _notify_confirmed(p, pay))
    return "confirmed"


def _settle(db: Session, *, user: User, product: Product, purchase: Purchase,
            payment: Payment) -> None:
    """What a verified payment opens — and, for a plan, what it does not.

    An ordinary product is granted the moment its purchase confirms: one
    payment, one entitlement, access straight away.

    A product paid in instalments grants nothing until the whole agreed total
    has been verified. The instalment is recorded, and only when the last one
    lands is `grant` called at all — so a learner who has paid nine of ten has
    no `course_enrollments` row, and there is therefore no record anywhere that
    could open the courses for them. That is the access rule: not a check a
    page makes, but an entitlement that does not exist yet.
    """
    if not installments.is_installment_product(product):
        grant(db, user=user, product=product, source="purchase",
              reason=f"Purchase {purchase.public_id}: payment verified.",
              actor_label="payments worker", purchase_id=purchase.id,
              environment=purchase.environment)
        return

    plan = installments.plan_for(db, user, product)
    if plan is None:
        # A payment against a plan product with no plan: the learner never
        # opened one here. Nothing is granted and a human looks at it.
        log.warning("purchase %s has no installment plan; not granting", purchase.public_id)
        open_review(db, kind="installment_without_plan",
                    summary=f"{purchase.public_id} paid for {product.slug} with no plan",
                    payment=payment, purchase=purchase)
        return

    recorded, complete = installments.settle(db, plan, purchase)
    paid = installments.paid_cents(db, plan)
    done = installments.settled(db, plan)
    record_event(db, kind="installment.settled" if recorded else "installment.duplicate",
                 actor_label="payments worker", user_id=user.id, product_id=product.id,
                 purchase_id=purchase.id, payment_id=payment.id,
                 previous_state=f"{max(0, done - 1)}/{plan.installments_required}",
                 new_state=f"{done}/{plan.installments_required}",
                 environment=purchase.environment,
                 reason=("Instalment verified." if recorded
                         else "Payment did not settle a new instalment."),
                 detail={"paid_cents": paid, "total_cents": plan.total_cents,
                         "remaining_cents": max(0, plan.total_cents - paid),
                         "installments_paid": done,
                         "installments_required": plan.installments_required})
    log.info("instalment %s/%s settled for %s: %s of %s paid",
             done, plan.installments_required, product.slug, money(paid * 10_000),
             money(plan.total_cents * 10_000))
    if not complete:
        return

    grant(db, user=user, product=product, source="purchase",
          reason=(f"Purchase {purchase.public_id}: final instalment verified "
                  f"({plan.installments_required} x {money(plan.installment_cents * 10_000)} "
                  f"= {money(plan.total_cents * 10_000)})."),
          actor_label="payments worker", purchase_id=purchase.id,
          environment=purchase.environment)


# --------------------------------------------------------------------------
# notifications (queued after the change is committed)
# --------------------------------------------------------------------------
def _product_slug(purchase: Purchase) -> str:
    with SessionLocal() as db:
        product = db.get(Product, purchase.product_id)
        return product.slug if product else ""


def _notify_detected(purchase: Purchase, payment: Payment) -> None:
    emailer.send_payment_detected(
        to=purchase.buyer_email, name=purchase.buyer_name or "there",
        product=purchase.product_title, amount=money(payment.amount_micros), token=purchase.token,
        product_slug=_product_slug(purchase), public_id=purchase.public_id)


def _notify_confirmed(purchase: Purchase, payment: Payment) -> None:
    emailer.send_payment_confirmed(
        to=purchase.buyer_email, name=purchase.buyer_name or "there",
        product=purchase.product_title, amount=money(payment.amount_micros), token=purchase.token,
        product_slug=_product_slug(purchase), public_id=purchase.public_id,
        site=purchase.buyer_site)


def _notify_review(purchase: Purchase) -> None:
    emailer.send_payment_review(
        to=purchase.buyer_email, name=purchase.buyer_name or "there",
        product=purchase.product_title, product_slug=_product_slug(purchase),
        public_id=purchase.public_id)
