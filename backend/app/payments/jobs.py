# -*- coding: utf-8 -*-
"""The payment jobs the worker runs (background.py).

  payments.config_check  hourly: verify the OKX account (checks.py)
  payments.poll          every PAYMENT_POLL_INTERVAL_S (20 s): read deposits
  payments.expire        every minute: close checkouts nobody paid
  payments.reconcile     every 10 minutes: confirmed purchases vs. records

What an outage does. If OKX cannot be reached, the poll fails and says so on
the administrators' dashboard; it retries with backoff (20 s doubling up to
5 minutes). Nothing is marked failed and nothing is marked paid: a checkout
waiting for a payment keeps waiting, and one is only called expired once
OKX has answered after its deadline — so a payment made in the last minute
before an outage is never lost to it. After 15 minutes without a successful
poll, a "provider_issue" review is opened as well.
"""
from __future__ import annotations

import datetime as dt
import logging
import time
from typing import Optional

from sqlalchemy import select, update

from ..background import Job
from ..config import settings
from ..database import SessionLocal
from ..enrollment import record_event
from ..models import Payment, Purchase, ServiceStatus, utcnow
from .okx import OkxError

log = logging.getLogger("os_academy.payments")

POLL_KEY = "payments.poll"
# Written only when the provider actually answered — the truth about whether
# OKX has been heard from, which expiry and the dashboard rely on.
PROVIDER_KEY = "payments.provider"
OUTAGE_REVIEW_AFTER = dt.timedelta(minutes=15)
_backoff = {"failures": 0, "resume_at": 0.0}


def _aware(value):
    return value if value is None or value.tzinfo else value.replace(tzinfo=dt.timezone.utc)


def payments_active() -> Optional[str]:
    """None if payments may be processed now, else why not."""
    if not settings.PAYMENTS_ENABLED:
        return "payments are disabled (PAYMENTS_ENABLED=false)"
    if settings.PAYMENT_PROVIDER == "okx":
        from .checks import configuration_verified
        if not configuration_verified():
            return "the OKX configuration has not been verified"
    return None


def config_check() -> dict:
    from .checks import run_configuration_check
    # With payments off there is nothing to verify, whatever the provider: an
    # unset receiving address is then expected, not a failure. (`manage.py
    # payments-check` runs the same check on demand before switching them on.)
    if not settings.PAYMENTS_ENABLED:
        return {"skipped": "payments are disabled (PAYMENTS_ENABLED=false)"}
    if settings.PAYMENT_PROVIDER == "okx" and not settings.OKX_API_KEY:
        return {"skipped": "OKX is not configured"}
    result = run_configuration_check()
    if not result["ok"]:
        raise RuntimeError("; ".join(result["problems"]))
    return result


def poll() -> dict:
    """Read recent deposits from the provider and act on each."""
    from .processor import process_deposit
    from .provider import get_provider

    blocked = payments_active()
    if blocked:
        return {"skipped": blocked}
    if time.monotonic() < _backoff["resume_at"]:
        return {"skipped": "backing off after a provider error"}

    lookback = dt.timedelta(hours=settings.PAYMENT_WINDOW_HOURS
                            + settings.PAYMENT_RESERVATION_HOURS + 24)
    try:
        provider = get_provider()
        deposits = provider.recent_deposits(utcnow() - lookback)
        seen = {d.ref for d in deposits}
        with SessionLocal() as db:
            # Deposits a learner pointed at with a transaction hash, and
            # payments still confirming that have dropped out of the recent
            # list: ask for them by name.
            hashes = [h for (h,) in db.execute(select(Purchase.claimed_tx_hash).where(
                Purchase.environment == settings.PAYMENT_ENVIRONMENT,
                Purchase.claimed_tx_hash != "",
                Purchase.status.in_(("pending", "detected", "confirming")))).all()]
            pending_refs = [r for (r,) in db.execute(select(Payment.provider_ref).where(
                Payment.environment == settings.PAYMENT_ENVIRONMENT,
                Payment.provider == provider.name, Payment.final_at.is_(None),
                Payment.match_status == "matched")).all() if r not in seen]
        for tx in hashes[:20]:
            deposits.extend(d for d in provider.deposits_by_tx(tx) if d.ref not in seen)
        for ref in pending_refs[:20]:
            found = provider.deposit(ref)
            if found is not None:
                deposits.append(found)
    except OkxError as exc:
        _backoff["failures"] += 1
        delay = min(300, settings.PAYMENT_POLL_INTERVAL_S * 2 ** _backoff["failures"])
        _backoff["resume_at"] = time.monotonic() + delay
        from ..background import record_status
        record_status(PROVIDER_KEY, False, str(exc))
        _outage_review(str(exc))
        raise RuntimeError(f"{exc} (retrying in {delay} s)") from None
    _backoff.update(failures=0, resume_at=0.0)

    outcomes: dict[str, int] = {}
    with SessionLocal() as db:
        for deposit in sorted(deposits, key=lambda d: d.ts):
            outcome = process_deposit(db, deposit, provider.name)
            outcomes[outcome] = outcomes.get(outcome, 0) + 1
    # Only now, with every deposit it reported acted on, does the provider
    # count as heard from — which is what lets expiry close unpaid checkouts.
    from ..background import record_status
    record_status(PROVIDER_KEY, True, detail={"deposits": len(deposits), "provider": provider.name})
    return {"deposits": len(deposits), "outcomes": outcomes, "provider": provider.name}


def _outage_review(error: str) -> None:
    from .processor import commit, open_review
    with SessionLocal() as db:
        row = db.get(ServiceStatus, PROVIDER_KEY)
        last_ok = _aware(row.last_ok_at) if row else None
        if last_ok is not None and utcnow() - last_ok < OUTAGE_REVIEW_AFTER:
            return
        hour = utcnow().strftime("%Y-%m-%d-%H")
        open_review(db, kind="provider_issue", key_suffix=hour,
                    summary="The payment provider has not been reachable for 15 minutes or more. "
                            "Payments are waiting, not failed.",
                    detail={"error": error[:300]})
        commit(db)


def expire_overdue() -> dict:
    """Close unpaid checkouts past their deadline — but only once the provider
    has been heard from after it, so an outage never expires a paid checkout."""
    grace = dt.timedelta(minutes=settings.PAYMENT_EXPIRY_GRACE_MIN)
    with SessionLocal() as db:
        row = db.get(ServiceStatus, PROVIDER_KEY)
        heard = _aware(row.last_ok_at) if row else None
        if heard is None:
            return {"expired": 0, "note": "the provider has not answered yet"}
        cutoff = min(utcnow(), heard) - grace
        due = list(db.scalars(select(Purchase).where(
            Purchase.environment == settings.PAYMENT_ENVIRONMENT,
            Purchase.status == "pending", Purchase.expires_at < cutoff)))
        expired = 0
        for purchase in due:
            changed = db.execute(update(Purchase).where(Purchase.id == purchase.id,
                                                        Purchase.status == "pending")
                                 .values(status="expired", closed_at=utcnow(), updated_at=utcnow(),
                                         status_reason="No payment arrived within the payment window.")
                                 .execution_options(synchronize_session=False)).rowcount == 1
            if changed:
                record_event(db, kind="purchase.expired", actor_label="payments worker",
                             user_id=purchase.user_id, product_id=purchase.product_id,
                             purchase_id=purchase.id, previous_state="pending",
                             new_state="expired", environment=purchase.environment,
                             reason="No payment arrived within the payment window.")
                expired += 1
        db.commit()
    return {"expired": expired}


def reconcile_job() -> dict:
    from .reconcile import reconcile
    return reconcile()


def payment_jobs() -> list[Job]:
    return [
        Job("payments.config_check", 3600, config_check),
        Job(POLL_KEY, max(5, settings.PAYMENT_POLL_INTERVAL_S), poll),
        Job("payments.expire", 60, expire_overdue),
        Job("payments.reconcile", 600, reconcile_job),
    ]
