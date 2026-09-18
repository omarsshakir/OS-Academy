# -*- coding: utf-8 -*-
"""Where deposits come from.

  OkxProvider        the academy's OKX account, read through the API (production)
  SimulatedProvider  the test_deposits table (PAYMENT_ENVIRONMENT=test only)

Both hand the processor the same thing: a Deposit, normalised from OKX's
deposit-history record. The processor never learns which provider it came
from except by name, so the rules a payment must meet are the same code in
tests and in production.
"""
from __future__ import annotations

import datetime as dt
import logging
from dataclasses import dataclass
from decimal import Decimal, InvalidOperation
from typing import Optional

from sqlalchemy import select

from ..config import settings
from ..database import SessionLocal
from ..models import TestDeposit
from .okx import OkxClient, OkxError

log = logging.getLogger("os_academy.payments")

PAGE = 100            # OKX returns at most 100 deposit records per request
MAX_PAGES = 20


@dataclass(frozen=True)
class Deposit:
    ref: str                  # OKX depId: unique per deposit
    tx_hash: str              # normalised: lower case, no 0x
    token: str                # OKX ccy, e.g. USDT
    network: str              # OKX chain, e.g. USDT-TRC20
    to_address: str           # the receiving address, for on-chain deposits
    from_ref: str             # OKX's masked sender, for internal transfers only
    is_onchain: bool
    amount_micros: int
    exact_amount: bool        # False if OKX reported more than 6 decimals
    state: str                # OKX deposit state code
    confirmations: int
    ts: dt.datetime           # when OKX created the deposit record (UTC)


def normalise_tx(value: str) -> str:
    value = (value or "").strip().lower()
    return value[2:] if value.startswith("0x") else value


def parse_amount(text: str) -> tuple[int, bool]:
    """'300.437' -> (300437000, True). Micro-units, as USDT has 6 decimals."""
    try:
        value = Decimal(str(text).strip())
    except InvalidOperation:
        return 0, False
    micros = value * 1_000_000
    whole = int(micros)
    return whole, micros == whole


def from_okx(row: dict) -> Deposit:
    """One OKX deposit-history record (docs-v5, Get deposit history)."""
    amount, exact = parse_amount(row.get("amt", "0"))
    # On-chain deposits carry the receiving address in "to"; internal
    # transfers between OKX users carry the sender in "from" and a
    # withdrawal id in "fromWdId", and no "to".
    internal = bool(row.get("fromWdId")) or not row.get("to")
    try:
        ts = dt.datetime.fromtimestamp(int(row.get("ts", "0")) / 1000, tz=dt.timezone.utc)
    except (TypeError, ValueError):
        ts = dt.datetime.now(dt.timezone.utc)
    try:
        confirmations = int(row.get("actualDepBlkConfirm") or 0)
    except (TypeError, ValueError):
        confirmations = 0
    return Deposit(
        ref=str(row.get("depId", "")), tx_hash=normalise_tx(row.get("txId", "")),
        token=str(row.get("ccy", "")).upper(), network=str(row.get("chain", "")),
        to_address=str(row.get("to", "")).strip(), from_ref=str(row.get("from", ""))[:255],
        is_onchain=not internal, amount_micros=amount, exact_amount=exact,
        state=str(row.get("state", "")), confirmations=confirmations, ts=ts)


class OkxProvider:
    name = "okx"

    def __init__(self, client: Optional[OkxClient] = None) -> None:
        self.client = client or OkxClient(settings.OKX_API_BASE, settings.OKX_API_KEY,
                                          settings.OKX_API_SECRET, settings.OKX_API_PASSPHRASE,
                                          timeout=settings.OKX_TIMEOUT_S)

    def recent_deposits(self, since: dt.datetime) -> list[Deposit]:
        """Every deposit newer than `since`, newest first, across all currencies —
        so a wrong token sent to the academy's address is seen, not missed."""
        since_ms = int(since.timestamp() * 1000)
        out: list[Deposit] = []
        after: Optional[int] = None
        for _ in range(MAX_PAGES):
            rows = self.client.deposit_history(after=after, limit=PAGE)
            batch = [from_okx(row) for row in rows]
            out.extend(d for d in batch if d.ts.timestamp() * 1000 >= since_ms)
            if len(rows) < PAGE or not batch:
                break
            oldest = min(int(row.get("ts", "0")) for row in rows)
            if oldest < since_ms:
                break
            after = oldest
        return out

    def deposit(self, ref: str) -> Optional[Deposit]:
        rows = self.client.deposit_history(dep_id=ref, limit=1)
        return from_okx(rows[0]) if rows else None

    def deposits_by_tx(self, tx_hash: str) -> list[Deposit]:
        # Hashes are stored without "0x"; TRON writes them that way, EVM
        # chains with the prefix.
        tx = normalise_tx(tx_hash)
        query = tx if settings.PAYMENT_NETWORK.upper() == "TRC20" else "0x" + tx
        return [from_okx(row) for row in self.client.deposit_history(tx_id=query, limit=PAGE)]


class SimulatedProvider:
    """Reads test_deposits. Exists only in the test payment environment."""
    name = "simulated"

    def __init__(self) -> None:
        if settings.PAYMENT_ENVIRONMENT != "test":
            raise RuntimeError("The simulated payment provider is for PAYMENT_ENVIRONMENT=test only.")

    @staticmethod
    def _deposit(row: TestDeposit) -> Deposit:
        amount, exact = parse_amount(row.amount)
        ts = row.ts if row.ts.tzinfo else row.ts.replace(tzinfo=dt.timezone.utc)
        return Deposit(ref=row.dep_id, tx_hash=normalise_tx(row.tx_hash), token=row.ccy.upper(),
                       network=row.chain, to_address=row.to_address, from_ref=row.from_ref,
                       is_onchain=bool(row.to_address) and not row.from_ref,
                       amount_micros=amount, exact_amount=exact, state=row.state,
                       confirmations=row.confirmations, ts=ts)

    def recent_deposits(self, since: dt.datetime) -> list[Deposit]:
        with SessionLocal() as db:
            rows = db.scalars(select(TestDeposit).where(TestDeposit.ts >= since)
                              .order_by(TestDeposit.ts.desc()))
            return [self._deposit(row) for row in rows]

    def deposit(self, ref: str) -> Optional[Deposit]:
        with SessionLocal() as db:
            row = db.scalar(select(TestDeposit).where(TestDeposit.dep_id == ref))
            return self._deposit(row) if row else None

    def deposits_by_tx(self, tx_hash: str) -> list[Deposit]:
        with SessionLocal() as db:
            rows = db.scalars(select(TestDeposit))
            return [self._deposit(row) for row in rows
                    if normalise_tx(row.tx_hash) == normalise_tx(tx_hash)]


def get_provider():
    if settings.PAYMENT_PROVIDER == "simulated":
        return SimulatedProvider()
    return OkxProvider()


__all__ = ["Deposit", "OkxProvider", "SimulatedProvider", "get_provider", "OkxError",
           "normalise_tx", "parse_amount", "from_okx"]
