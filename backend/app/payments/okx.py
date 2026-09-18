# -*- coding: utf-8 -*-
"""A read-only client for the OKX v5 REST API — only the calls payments need.

Endpoints used (official OKX API v5 documentation, docs-v5):

  GET /api/v5/account/config          the API key's own permissions ("perm")
                                      and bound IP addresses ("ip")
  GET /api/v5/asset/currencies        which chains this account's KYC entity
                                      can deposit on (canDep), and OKX's
                                      confirmation counts per chain
  GET /api/v5/asset/deposit-address   the account's deposit addresses
  GET /api/v5/asset/deposit-history   deposits: txId, chain, to, amt, state,
                                      actualDepBlkConfirm, depId, ts

All four are GET requests that need only READ permission. There is no call
here that can move funds, and the configuration check (checks.py) refuses to
start payments with a key that has trade or withdraw permission.

Signing, per the documentation: OK-ACCESS-SIGN is base64(HMAC-SHA256(secret,
timestamp + method + requestPath + body)), where requestPath includes the query
string and the timestamp is ISO 8601 UTC with milliseconds. The secret and the
passphrase are never logged; errors carry OKX's code and message only.
"""
from __future__ import annotations

import base64
import datetime as dt
import hashlib
import hmac
import json
import logging
from typing import Any, Optional
from urllib.parse import urlencode

import httpx

log = logging.getLogger("os_academy.payments.okx")


class OkxError(Exception):
    """OKX answered with an error, or could not be reached."""

    def __init__(self, message: str, *, code: str = "", unreachable: bool = False) -> None:
        super().__init__(message)
        self.code = code
        # True when the problem is the network or OKX being down — something
        # that will pass — rather than an answer from OKX saying no.
        self.unreachable = unreachable


class OkxClient:
    def __init__(self, base_url: str, api_key: str, secret: str, passphrase: str,
                 timeout: float = 15.0, transport: Optional[httpx.BaseTransport] = None) -> None:
        if not (api_key and secret and passphrase):
            raise OkxError("OKX API credentials are not configured (OKX_API_KEY, OKX_API_SECRET, "
                           "OKX_API_PASSPHRASE).")
        self._base = base_url.rstrip("/")
        self._key = api_key
        self._secret = secret.encode("utf-8")
        self._passphrase = passphrase
        self._client = httpx.Client(timeout=timeout, transport=transport)

    def close(self) -> None:
        self._client.close()

    @staticmethod
    def timestamp(now: Optional[dt.datetime] = None) -> str:
        now = now or dt.datetime.now(dt.timezone.utc)
        return now.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.") + \
            f"{now.microsecond // 1000:03d}Z"

    def sign(self, timestamp: str, method: str, request_path: str, body: str = "") -> str:
        message = f"{timestamp}{method.upper()}{request_path}{body}".encode("utf-8")
        return base64.b64encode(hmac.new(self._secret, message, hashlib.sha256).digest()).decode()

    def get(self, path: str, params: Optional[dict[str, Any]] = None) -> list[dict]:
        query = urlencode({k: v for k, v in (params or {}).items() if v not in (None, "")})
        request_path = path + (f"?{query}" if query else "")
        ts = self.timestamp()
        headers = {
            "OK-ACCESS-KEY": self._key,
            "OK-ACCESS-SIGN": self.sign(ts, "GET", request_path),
            "OK-ACCESS-TIMESTAMP": ts,
            "OK-ACCESS-PASSPHRASE": self._passphrase,
            "Content-Type": "application/json",
        }
        try:
            response = self._client.get(self._base + request_path, headers=headers)
        except httpx.HTTPError as exc:
            raise OkxError(f"OKX could not be reached: {type(exc).__name__}", unreachable=True) from None
        if response.status_code >= 500 or response.status_code == 429:
            raise OkxError(f"OKX answered HTTP {response.status_code}", unreachable=True)
        try:
            payload = response.json()
        except (json.JSONDecodeError, ValueError):
            raise OkxError(f"OKX answered HTTP {response.status_code} with no JSON",
                           unreachable=response.status_code >= 500) from None
        code = str(payload.get("code", ""))
        if code != "0":
            raise OkxError(f"OKX error {code}: {payload.get('msg', '')}"[:300], code=code)
        data = payload.get("data")
        return data if isinstance(data, list) else []

    # ---- the calls payments use ------------------------------------------
    def account_config(self) -> dict:
        rows = self.get("/api/v5/account/config")
        return rows[0] if rows else {}

    def currencies(self, ccy: str) -> list[dict]:
        return self.get("/api/v5/asset/currencies", {"ccy": ccy})

    def deposit_addresses(self, ccy: str) -> list[dict]:
        return self.get("/api/v5/asset/deposit-address", {"ccy": ccy})

    def deposit_history(self, *, ccy: Optional[str] = None, dep_id: Optional[str] = None,
                        tx_id: Optional[str] = None, after: Optional[int] = None,
                        before: Optional[int] = None, limit: int = 100) -> list[dict]:
        return self.get("/api/v5/asset/deposit-history", {
            "ccy": ccy, "depId": dep_id, "txId": tx_id,
            "after": after, "before": before, "limit": str(limit)})
