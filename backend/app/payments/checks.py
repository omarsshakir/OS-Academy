# -*- coding: utf-8 -*-
"""Verify the OKX account before accepting a single payment.

Run by the worker at start and every hour, and by `manage.py payments-check`.
Checkout stays closed (no payment instructions are shown) unless the latest
run passed, recently, for the configuration the server is running with now.

What is checked, against the account itself:

  1. The API domain is one OKX documents (openapi.okx.com; us.okx.com for US
     and Australian accounts; eea.okx.com for EEA accounts). An EEA account is
     refused for USDT: OKX states that USDT deposits by EEA users arrive
     frozen and unusable (MiCA).
  2. The API key is READ-ONLY: GET /api/v5/account/config reports its
     permissions, and any "trade" or "withdraw" permission fails the check.
     In production the key must also be bound to IP addresses.
  3. The configured network is open for deposits on THIS account:
     GET /api/v5/asset/currencies?ccy=USDT (which reflects the account's KYC
     entity) must list the chain (e.g. USDT-TRC20) with canDep = true. It is
     never replaced by another network.
  4. The configured receiving address is one of THIS account's USDT deposit
     addresses on that chain (GET /api/v5/asset/deposit-address), and needs no
     memo or tag.
  5. The course price is at least OKX's minimum deposit for the chain.
  6. The address has never been used by purchases in the other payment
     environment, so test and production accounting cannot mix.

OKX's confirmation counts for the chain are recorded too: the processor
requires at least minWdUnlockConfirm (when OKX makes a deposit withdrawable),
or PAYMENT_CONFIRMATIONS_REQUIRED if that is higher.
"""
from __future__ import annotations

import datetime as dt
import hashlib
import logging
from typing import Optional
from urllib.parse import urlsplit

from sqlalchemy import func, select

from ..background import record_status
from ..config import settings
from ..database import SessionLocal
from ..models import Product, Purchase, ServiceStatus, utcnow
from .okx import OkxClient, OkxError

log = logging.getLogger("os_academy.payments")

CHECK_KEY = "payments.config_check"
FRESH_FOR = dt.timedelta(hours=6)
OKX_DOMAINS = {"openapi.okx.com", "www.okx.com", "us.okx.com", "eea.okx.com"}


def config_fingerprint() -> str:
    """What the check was about: a passing check for another address, network
    or environment says nothing about this one."""
    parts = [settings.PAYMENT_ENVIRONMENT, settings.PAYMENT_PROVIDER, settings.payment_chain,
             settings.PAYMENT_RECEIVING_ADDRESS, settings.OKX_API_BASE, settings.OKX_API_KEY[:6]]
    return hashlib.sha256("|".join(parts).encode()).hexdigest()[:16]


def _other_environment_used_address(db) -> bool:
    other = "test" if settings.PAYMENT_ENVIRONMENT == "production" else "production"
    return bool(db.scalar(select(func.count(Purchase.id)).where(
        Purchase.environment == other,
        Purchase.receiving_address == settings.PAYMENT_RECEIVING_ADDRESS)))


def run_configuration_check(client: Optional[OkxClient] = None) -> dict:
    """Check everything, record the result, and return it."""
    problems: list[str] = []
    facts: dict = {"fingerprint": config_fingerprint(), "environment": settings.PAYMENT_ENVIRONMENT,
                   "provider": settings.PAYMENT_PROVIDER, "network": settings.payment_chain,
                   "receiving_address": settings.PAYMENT_RECEIVING_ADDRESS}

    if not settings.PAYMENT_RECEIVING_ADDRESS:
        problems.append("PAYMENT_RECEIVING_ADDRESS is not set.")
    with SessionLocal() as db:
        if settings.PAYMENT_RECEIVING_ADDRESS and _other_environment_used_address(db):
            problems.append("This receiving address was already used by the other payment "
                            "environment. Test and production must use different addresses.")
        prices = [cents for (cents,) in db.execute(
            select(Product.price_cents).where(Product.status == "active"))]

    if settings.PAYMENT_PROVIDER == "simulated":
        if settings.PAYMENT_ENVIRONMENT != "test":
            problems.append("The simulated provider is for the test environment only.")
        facts["min_wd_unlock_confirm"] = 1
        return _finish(problems, facts)

    host = urlsplit(settings.OKX_API_BASE).hostname or ""
    facts["api_domain"] = host
    if host not in OKX_DOMAINS:
        problems.append(f"OKX_API_BASE {host!r} is not an OKX API domain "
                        "(openapi.okx.com, us.okx.com, eea.okx.com).")
    if host == "eea.okx.com" and settings.PAYMENT_TOKEN == "USDT":
        problems.append("This is an EEA (OKX Europe) account. OKX states that USDT deposits by EEA "
                        "users are frozen and cannot be used or withdrawn, so USDT cannot be "
                        "accepted into it.")

    own_client = client is None
    try:
        client = client or OkxClient(settings.OKX_API_BASE, settings.OKX_API_KEY,
                                     settings.OKX_API_SECRET, settings.OKX_API_PASSPHRASE,
                                     timeout=settings.OKX_TIMEOUT_S)
        config = client.account_config()
        perms = {p.strip() for p in str(config.get("perm", "")).split(",") if p.strip()}
        facts["api_key_permissions"] = sorted(perms)
        facts["api_key_ip_bound"] = bool(config.get("ip"))
        if not perms:
            problems.append("OKX did not report the API key's permissions.")
        elif perms != {"read_only"}:
            problems.append("The OKX API key must have READ permission only; it has: "
                            f"{', '.join(sorted(perms))}. Create a read-only key.")
        if settings.PAYMENT_ENVIRONMENT == "production" and not config.get("ip"):
            problems.append("Bind the OKX API key to the server's IP address(es).")

        chains = [row for row in client.currencies(settings.PAYMENT_TOKEN)
                  if row.get("chain") == settings.payment_chain]
        if not chains:
            problems.append(f"This OKX account does not list {settings.payment_chain}. "
                            "Payments stay closed; no other network is used instead.")
        else:
            chain = chains[0]
            facts.update(can_deposit=bool(chain.get("canDep")),
                         min_deposit=str(chain.get("minDep", "")),
                         min_dep_arrival_confirm=int(chain.get("minDepArrivalConfirm") or 0),
                         min_wd_unlock_confirm=int(chain.get("minWdUnlockConfirm") or 0),
                         contract=str(chain.get("ctAddr", "")))
            if not chain.get("canDep"):
                problems.append(f"Deposits of {settings.payment_chain} are not open on this "
                                "OKX account right now.")
            try:
                min_dep_cents = int(float(chain.get("minDep") or 0) * 100)
            except ValueError:
                min_dep_cents = 0
            if prices and min(prices) < min_dep_cents:
                problems.append("A course price is below OKX's minimum deposit for this network.")

        addresses = [row for row in client.deposit_addresses(settings.PAYMENT_TOKEN)
                     if row.get("chain") == settings.payment_chain]
        match = next((row for row in addresses
                      if row.get("addr") == settings.PAYMENT_RECEIVING_ADDRESS), None)
        facts["address_belongs_to_account"] = match is not None
        if match is None:
            problems.append("PAYMENT_RECEIVING_ADDRESS is not one of this OKX account's "
                            f"{settings.payment_chain} deposit addresses.")
        elif match.get("tag") or match.get("memo") or match.get("pmtId") or match.get("addrEx"):
            problems.append("This deposit address needs a memo or tag, which this payment "
                            "system does not use. Choose an address without one.")
    except OkxError as exc:
        problems.append(f"Could not verify the OKX account: {exc}")
    finally:
        if own_client and client is not None:
            client.close()
    return _finish(problems, facts)


def _finish(problems: list[str], facts: dict) -> dict:
    ok = not problems
    facts["problems"] = problems
    facts["checked_at"] = utcnow().isoformat()
    record_status(CHECK_KEY, ok, "; ".join(problems), detail=facts)
    if ok:
        log.info("payment configuration verified: %s at %s", facts["network"],
                 facts["receiving_address"])
    else:
        log.warning("payment configuration NOT verified: %s", "; ".join(problems))
    return {"ok": ok, **facts}


def latest_check() -> Optional[ServiceStatus]:
    with SessionLocal() as db:
        return db.get(ServiceStatus, CHECK_KEY)


def configuration_verified() -> bool:
    """True when the latest check passed, recently, for the configuration in use now."""
    row = latest_check()
    if row is None or not row.ok or row.last_ok_at is None:
        return False
    last = row.last_ok_at if row.last_ok_at.tzinfo else row.last_ok_at.replace(tzinfo=dt.timezone.utc)
    return (utcnow() - last <= FRESH_FOR
            and (row.detail or {}).get("fingerprint") == config_fingerprint())


def required_confirmations() -> int:
    """Blockchain confirmations a deposit needs, beyond OKX's 'successful' state."""
    row = latest_check()
    okx_figure = int(((row.detail or {}) if row else {}).get("min_wd_unlock_confirm") or 0)
    return max(settings.PAYMENT_CONFIRMATIONS_REQUIRED, okx_figure, 1)
