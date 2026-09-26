# -*- coding: utf-8 -*-
"""Paying for a product a day at a time, and opening it only when it is paid.

WHAT AN INSTALMENT IS HERE

An ordinary purchase, priced at one instalment instead of the whole product.
It reserves its own exact amount, goes to the same address, is matched to the
same deposit by the same worker and is verified against the same provider. No
part of the payment path is special-cased: an instalment that is not verified
is simply a purchase that never reached `confirmed`.

The academy cannot take money from anybody. There is no recurring charge and
nothing here pretends otherwise: a plan is a schedule of obligations, and each
one is discharged when the learner sends a real payment that the worker
verifies. `next_due_at` is when the next one is expected, not when anything is
collected.

WHAT OPENS THE COURSES

Nothing, until the last instalment is verified. An ordinary product grants its
enrollment the moment its purchase confirms; a product with a plan grants
nothing until `paid_cents` reaches the total that was agreed. Until then there
is no `course_enrollments` row at all, which is what makes partial payment
unable to open a course by any route — not a flag that a page consults, but
the absence of the only record that grants anything.

WHAT CANNOT BE COUNTED TWICE

A charge is written only when a purchase confirms, and two unique constraints
in the database decide the rest:

  * (plan_id, installment_number) — an instalment is settled once, so two
    payments cannot both claim to be the fourth;
  * purchase_id — a purchase settles at most one instalment, so one
    transaction can never satisfy two.

Both are enforced by the database rather than by a check in this file, so they
hold no matter which path writes.
"""
from __future__ import annotations

import datetime as dt
import logging
from typing import Optional

from sqlalchemy import func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..config import settings
from ..models import (
    Course, InstallmentCharge, InstallmentCredit, InstallmentPlan, Product,
    ProductCourse, Purchase, User, utcnow,
)

log = logging.getLogger("os_academy.payments")


def is_installment_product(product: Product) -> bool:
    """Whether this product is paid for over several payments."""
    return bool(product.installments and product.installment_cents)


def _courses_of(db: Session, product: Product) -> set[int]:
    """The course ids this product opens."""
    return {cid for (cid,) in db.execute(
        select(ProductCourse.course_id).where(ProductCourse.product_id == product.id))}


def creditable_purchases(db: Session, user: User, product: Product) -> list[Purchase]:
    """The learner's earlier purchases that count towards this package.

    What qualifies, and why each condition is there:

      * `status == "confirmed"` — the only state in which money was actually
        received and verified. Everything else is excluded by construction:
        pending, detected and confirming have not settled; failed, expired and
        cancelled never will; manual_review is unresolved; and refunded,
        refund_requested and refund_pending are money going back out. This is
        the same test the administrator's revenue figures use.
      * the same payment environment — a test-mode purchase buys nothing in
        production, and the entitlement rules already say so.
      * the purchase bought a product that opens exactly ONE course, and that
        course is in this package. A single-course purchase is the only thing
        that can be "already bought part of this"; another package is not, and
        crediting one against the other would be an accounting error rather
        than a discount.
      * not already credited — a purchase named by an `installment_credits`
        row has been spent, and the unique index on that table means the
        database refuses a second attempt even if this query missed it.

    Nothing about the learner's request influences any of this.
    """
    wanted = _courses_of(db, product)
    if not wanted:
        return []

    spent = {pid for (pid,) in db.execute(select(InstallmentCredit.purchase_id))}
    rows = db.scalars(
        select(Purchase).where(
            Purchase.user_id == user.id,
            Purchase.status == "confirmed",
            Purchase.environment == settings.PAYMENT_ENVIRONMENT,
            Purchase.product_id != product.id,
        ).order_by(Purchase.confirmed_at, Purchase.id))

    eligible: list[Purchase] = []
    for purchase in rows:
        if purchase.id in spent:
            continue
        bought = db.scalar(select(Product).where(Product.id == purchase.product_id))
        if bought is None:
            continue
        opens = _courses_of(db, bought)
        # Exactly one course, and it is one of this package's.
        if len(opens) != 1 or not (opens <= wanted):
            continue
        eligible.append(purchase)
    return eligible


def credit_for(db: Session, user: User, product: Product) -> tuple[int, list[Purchase]]:
    """How much the learner's earlier purchases are worth against this package.

    The amount is each purchase's own `price_cents` — what was actually paid at
    the time, not what the course costs today. A course bought for $100 that
    now lists at $150 credits $100: the learner is owed what they paid, and the
    historical record is what says so.

    Never more than the package price: credit cannot turn into a refund.
    """
    purchases = creditable_purchases(db, user, product)
    total = sum(p.price_cents for p in purchases)
    return min(total, product.price_cents), purchases


def quote(db: Session, user: User, product: Product) -> dict:
    """What this learner would pay for this package, worked out on the server.

    The one place the arithmetic lives. Checkout uses it to price a plan, and
    the catalogue uses it to show the same figures, so the two cannot disagree.
    """
    existing = plan_for(db, user, product)
    if existing is not None:
        credit = existing.credit_cents
        remaining = existing.total_cents
    else:
        credit, _purchases = credit_for(db, user, product)
        remaining = max(0, product.price_cents - credit)
    return {
        "price_cents": product.price_cents,
        "credit_cents": credit,
        "remaining_cents": remaining,
        "installments": product.installments,
        # What one payment would be. The package's own schedule, over the
        # remaining balance rather than the full price, so nobody is asked for
        # more than they owe.
        "installment_cents": (remaining // product.installments
                              if product.installments and remaining else remaining),
    }


def plan_for(db: Session, user: User, product: Product) -> Optional[InstallmentPlan]:
    return db.scalar(select(InstallmentPlan).where(
        InstallmentPlan.user_id == user.id, InstallmentPlan.product_id == product.id))


def open_plan(db: Session, user: User, product: Product, *, environment: str) -> InstallmentPlan:
    """The learner's plan for this product, started now if they have none.

    The terms are copied from the product as it stands today, so a later price
    change never alters what somebody already agreed to pay.
    """
    existing = plan_for(db, user, product)
    if existing is not None:
        return existing

    # The plan and the credit rows it spends are written inside one SAVEPOINT,
    # so the two cannot come apart. Either a plan exists with exactly the
    # credits it claims, or neither exists — never a plan whose credit_cents
    # names money another plan has already taken, and never credit rows with no
    # plan behind them. A conflict undoes only this savepoint, leaving the
    # caller's transaction (the checkout being opened around us) intact.
    try:
        with db.begin_nested():
            plan = _write_plan(db, user, product, environment=environment)
    except IntegrityError:
        # Somebody else got there first: either the unique plan per (learner,
        # product), or the unique purchase per credit. Both mean the same
        # thing — this learner's plan was created by the other request, and it
        # holds the credit. Resolve to it rather than writing a second one.
        settled_plan = plan_for(db, user, product)
        if settled_plan is None:
            # The winner has not committed yet. Refusing cleanly is right: a
            # retry a moment later finds their plan. Nothing is half-written.
            raise ConcurrentPlanError(
                "another checkout for this package is being opened") from None
        return settled_plan
    return plan


class ConcurrentPlanError(RuntimeError):
    """Two checkouts for one package raced and the other one is still in flight."""


def _write_plan(db: Session, user: User, product: Product, *,
                environment: str) -> InstallmentPlan:
    """The plan itself, and the purchases it spends. Called inside a savepoint."""
    now = utcnow()
    # Priced once, here, from what the learner has already paid for courses
    # inside this package. After this the plan is fixed: a later purchase does
    # not reprice it, and the same earlier purchase cannot be spent again.
    credit, purchases = credit_for(db, user, product)
    remaining = max(0, product.price_cents - credit)
    if remaining <= 0:
        raise ValueError("this package is already covered by earlier purchases")

    count = product.installments or 1
    installment = remaining // count
    if installment * count != remaining:
        # Integer cents, divided exactly or not at all. Every price the academy
        # sets is a whole number of dollars and the package is paid in ten, so
        # the balance is always a multiple of 100 cents and this cannot happen.
        # If a future price list makes it happen, stopping is right: the
        # alternatives are charging a few cents too much or too little, and
        # neither belongs in a payment plan. A test asserts it is unreachable
        # for every credit the current catalogue can produce.
        raise ValueError(
            f"{remaining} cents does not divide into {count} equal instalments")

    plan = InstallmentPlan(
        user_id=user.id, product_id=product.id, total_cents=remaining,
        credit_cents=credit, installment_cents=installment,
        installments_required=count, interval_days=1,
        environment=environment, status="active", started_at=now, updated_at=now)
    db.add(plan)
    db.flush()

    # Spend the purchases. The unique index on purchase_id is what stops the
    # same money being credited twice — enforced by the database, so it holds
    # even when two requests read the same purchases as unspent.
    for purchase in purchases:
        db.add(InstallmentCredit(plan_id=plan.id, purchase_id=purchase.id,
                                 amount_cents=purchase.price_cents, created_at=now))
    db.flush()
    return plan


# --------------------------------------------------------------------------
# where a plan has got to
# --------------------------------------------------------------------------
def settled(db: Session, plan: InstallmentPlan) -> int:
    """How many instalments have been paid and verified."""
    return int(db.scalar(select(func.count(InstallmentCharge.id))
                         .where(InstallmentCharge.plan_id == plan.id)) or 0)


def paid_cents(db: Session, plan: InstallmentPlan) -> int:
    """How much has actually been verified, summed from the settled charges."""
    return int(db.scalar(select(func.coalesce(func.sum(InstallmentCharge.amount_cents), 0))
                         .where(InstallmentCharge.plan_id == plan.id)) or 0)


def remaining_cents(db: Session, plan: InstallmentPlan) -> int:
    return max(0, plan.total_cents - paid_cents(db, plan))


def is_complete(db: Session, plan: InstallmentPlan) -> bool:
    """Whether the whole agreed total has been verified.

    Both conditions, deliberately: the right number of instalments AND the
    right amount of money. Either one alone could be satisfied by a plan whose
    terms changed underneath it.
    """
    return (settled(db, plan) >= plan.installments_required
            and paid_cents(db, plan) >= plan.total_cents)


def next_number(db: Session, plan: InstallmentPlan) -> Optional[int]:
    """Which instalment is due next, or None when the plan is paid off."""
    done = settled(db, plan)
    return None if done >= plan.installments_required else done + 1


def due_at(plan: InstallmentPlan, number: int) -> dt.datetime:
    """When instalment `number` is expected: one every `interval_days`."""
    started = plan.started_at
    if started.tzinfo is None:
        started = started.replace(tzinfo=dt.timezone.utc)
    return started + dt.timedelta(days=plan.interval_days * (number - 1))


def next_due_at(db: Session, plan: InstallmentPlan) -> Optional[dt.datetime]:
    number = next_number(db, plan)
    return None if number is None else due_at(plan, number)


def state(db: Session, plan: InstallmentPlan) -> dict:
    """The plan as an administrator or a learner should see it."""
    done = settled(db, plan)
    paid = paid_cents(db, plan)
    upcoming = next_number(db, plan)
    return {
        "credit_cents": plan.credit_cents,
        "package_cents": plan.total_cents + plan.credit_cents,
        "installment_cents": plan.installment_cents,
        "installments_required": plan.installments_required,
        "installments_paid": done,
        "total_cents": plan.total_cents,
        "paid_cents": paid,
        "remaining_cents": max(0, plan.total_cents - paid),
        "next_installment": upcoming,
        "next_due_at": due_at(plan, upcoming).isoformat() if upcoming else None,
        "interval_days": plan.interval_days,
        "complete": plan.status == "complete",
        "status": plan.status,
        "started_at": plan.started_at.isoformat() if plan.started_at else None,
        "completed_at": plan.completed_at.isoformat() if plan.completed_at else None,
    }


def charges(db: Session, plan: InstallmentPlan) -> list[InstallmentCharge]:
    return list(db.scalars(select(InstallmentCharge)
                           .where(InstallmentCharge.plan_id == plan.id)
                           .order_by(InstallmentCharge.installment_number)))


# --------------------------------------------------------------------------
# settling one instalment
# --------------------------------------------------------------------------
def settle(db: Session, plan: InstallmentPlan, purchase: Purchase) -> tuple[bool, bool]:
    """Record a verified purchase as the next instalment of this plan.

    Returns (recorded, completed): whether this call wrote a new charge, and
    whether the plan is now fully paid. Called only from the payments worker,
    only for a purchase it has just moved to `confirmed`.

    Calling it twice for the same purchase records nothing the second time —
    the unique constraint on purchase_id refuses it — so a deposit seen again
    cannot advance the plan.
    """
    already = db.scalar(select(InstallmentCharge)
                        .where(InstallmentCharge.purchase_id == purchase.id))
    if already is not None:
        return False, is_complete(db, plan)

    number = next_number(db, plan)
    if number is None:
        # Everything was already paid; this purchase settles nothing. It is
        # left for the ordinary over-payment path to deal with rather than
        # quietly becoming an eleventh instalment.
        log.warning("installment plan %s is already complete; purchase %s settles nothing",
                    plan.id, purchase.public_id)
        return False, True

    charge = InstallmentCharge(
        plan_id=plan.id, installment_number=number, amount_cents=purchase.price_cents,
        due_at=due_at(plan, number), purchase_id=purchase.id, created_at=utcnow())
    db.add(charge)
    try:
        db.flush()
    except IntegrityError:
        # Another worker settled this number first. Nothing is lost: the
        # constraint is what stops the same instalment being paid twice.
        db.rollback()
        log.warning("instalment %s of plan %s was already settled", number, plan.id)
        return False, is_complete(db, plan)

    complete = is_complete(db, plan)
    if complete and plan.status != "complete":
        plan.status = "complete"
        plan.completed_at = utcnow()
    plan.updated_at = utcnow()
    db.flush()
    return True, complete
