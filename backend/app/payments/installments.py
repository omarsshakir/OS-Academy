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

from ..models import (
    InstallmentCharge, InstallmentPlan, Product, Purchase, User, utcnow,
)

log = logging.getLogger("os_academy.payments")


def is_installment_product(product: Product) -> bool:
    """Whether this product is paid for over several payments."""
    return bool(product.installments and product.installment_cents)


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
    now = utcnow()
    plan = InstallmentPlan(
        user_id=user.id, product_id=product.id, total_cents=product.price_cents,
        installment_cents=product.installment_cents,
        installments_required=product.installments, interval_days=1,
        environment=environment, status="active", started_at=now, updated_at=now)
    db.add(plan)
    try:
        db.flush()
    except IntegrityError:
        # Two checkouts opened in the same instant; one plan survives.
        db.rollback()
        plan = plan_for(db, user, product)
        if plan is None:
            raise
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
