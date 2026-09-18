# -*- coding: utf-8 -*-
"""The exact amount a checkout asks for.

Every learner pays the same address, and OKX does not report who sent an
on-chain deposit, so the amount is what ties a deposit to a checkout: the
product's price plus an identifier of 0.001 to 0.999, e.g. 300.437 USDT.

Rules this module guarantees:

  * the identifier is chosen here, never by the browser;
  * it is always below one dollar above the price, and never zero (a payment
    of exactly the price identifies no checkout);
  * no two checkouts at the same address and network hold the same amount at
    the same time — a slot is claimed with a conditional UPDATE, so two
    checkouts created in the same instant cannot both get it;
  * a slot stays held for the payment window and then PAYMENT_RESERVATION_HOURS
    more, so a late payment is never credited to a newer checkout.

With 999 identifiers per price and address, and each held for window +
reservation (48 hours by default), the address can take about 999 checkouts
per 48 hours per price. Beyond that, checkout answers "busy" rather than ever
reusing an amount early.
"""
from __future__ import annotations

import datetime as dt
import random
from typing import Optional

from sqlalchemy import or_, select, update
from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy.dialects.sqlite import insert as sqlite_insert
from sqlalchemy.orm import Session

from ..models import PaymentAmountSlot, utcnow

IDENTIFIERS = range(1, 1000)          # thousandths: 0.001 … 0.999
MICROS_PER_CENT = 10_000
MICROS_PER_THOUSANDTH = 1_000

_random = random.SystemRandom()


def amount_for(price_cents: int, identifier: int) -> int:
    return price_cents * MICROS_PER_CENT + identifier * MICROS_PER_THOUSANDTH


def _insert(db: Session):
    return pg_insert if db.get_bind().dialect.name == "postgresql" else sqlite_insert


def reserve_amount(db: Session, *, environment: str, network: str, address: str,
                   price_cents: int, reserved_until: dt.datetime,
                   attempts: int = 25) -> Optional[int]:
    """Claim a free amount for a new checkout. None when every one is held.

    The claim is part of the caller's transaction: if the checkout is not
    created after all, rolling back releases the amount again.
    """
    now = utcnow()
    low, high = amount_for(price_cents, 1), amount_for(price_cents, 999)
    held = set(db.scalars(select(PaymentAmountSlot.amount_micros).where(
        PaymentAmountSlot.environment == environment, PaymentAmountSlot.network == network,
        PaymentAmountSlot.receiving_address == address,
        PaymentAmountSlot.amount_micros.between(low, high),
        PaymentAmountSlot.reserved_until >= now)))
    free = [amount_for(price_cents, i) for i in IDENTIFIERS
            if amount_for(price_cents, i) not in held]
    _random.shuffle(free)

    for amount in free[:attempts]:
        db.execute(_insert(db)(PaymentAmountSlot).values(
            environment=environment, network=network, receiving_address=address,
            amount_micros=amount, purchase_id=None, reserved_until=None,
        ).on_conflict_do_nothing(
            index_elements=["environment", "network", "receiving_address", "amount_micros"]))
        claimed = db.execute(
            update(PaymentAmountSlot)
            .where(PaymentAmountSlot.environment == environment,
                   PaymentAmountSlot.network == network,
                   PaymentAmountSlot.receiving_address == address,
                   PaymentAmountSlot.amount_micros == amount,
                   or_(PaymentAmountSlot.reserved_until.is_(None),
                       PaymentAmountSlot.reserved_until < now))
            .values(reserved_until=reserved_until, purchase_id=None)
            .execution_options(synchronize_session=False)).rowcount == 1
        if claimed:
            return amount
    return None


def attach(db: Session, *, environment: str, network: str, address: str, amount: int,
           purchase_id: int) -> None:
    """Record which checkout holds a claimed amount."""
    db.execute(update(PaymentAmountSlot)
               .where(PaymentAmountSlot.environment == environment,
                      PaymentAmountSlot.network == network,
                      PaymentAmountSlot.receiving_address == address,
                      PaymentAmountSlot.amount_micros == amount)
               .values(purchase_id=purchase_id)
               .execution_options(synchronize_session=False))
