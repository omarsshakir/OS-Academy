# -*- coding: utf-8 -*-
"""The OKX client and the account check, against a stand-in for the OKX API.

No request leaves the machine: httpx.MockTransport answers in the shapes the
OKX v5 documentation gives. The account, key and address below are made up.
"""
from __future__ import annotations

import base64
import hashlib
import hmac
import json
import re

import httpx
import pytest

from .test_api import _seed  # noqa: F401  (points the app at the test database first)

from backend.app.config import settings  # noqa: E402
from backend.app.payments import checks  # noqa: E402
from backend.app.payments.okx import OkxClient, OkxError  # noqa: E402
from backend.app.payments.provider import from_okx, parse_amount  # noqa: E402

KEY, SECRET, PASSPHRASE = "test-key-not-real", "test-secret-not-real", "test-pass-not-real"
ADDRESS = "TTestOnlyAddressNotARealWallet0000"


def fake_okx(*, perm="read_only", ip="203.0.113.7", chains=None, addresses=None,
             deposits=None, calls=None):
    chains = chains if chains is not None else [
        {"ccy": "USDT", "chain": "USDT-TRC20", "canDep": True, "minDep": "0.00000001",
         "minDepArrivalConfirm": "20", "minWdUnlockConfirm": "20", "ctAddr": "TR7NHq"},
        {"ccy": "USDT", "chain": "USDT-ERC20", "canDep": True, "minDep": "0.00000001",
         "minDepArrivalConfirm": "64", "minWdUnlockConfirm": "96", "ctAddr": "0xdac1"}]
    addresses = addresses if addresses is not None else [
        {"addr": ADDRESS, "chain": "USDT-TRC20", "ccy": "USDT", "to": "6", "selected": True}]

    def handler(request: httpx.Request) -> httpx.Response:
        if calls is not None:
            calls.append(request)
        path = request.url.path
        if path == "/api/v5/account/config":
            data = [{"uid": "1", "perm": perm, "ip": ip, "label": "os-academy"}]
        elif path == "/api/v5/asset/currencies":
            data = chains
        elif path == "/api/v5/asset/deposit-address":
            data = addresses
        elif path == "/api/v5/asset/deposit-history":
            data = deposits or []
        else:
            return httpx.Response(404, json={"code": "50000", "msg": "no such path"})
        return httpx.Response(200, json={"code": "0", "msg": "", "data": data})

    return OkxClient("https://openapi.okx.com", KEY, SECRET, PASSPHRASE,
                     transport=httpx.MockTransport(handler))


@pytest.fixture(autouse=True)
def _okx_settings(monkeypatch):
    monkeypatch.setattr(settings, "PAYMENT_PROVIDER", "okx")
    monkeypatch.setattr(settings, "PAYMENT_ENVIRONMENT", "test")
    monkeypatch.setattr(settings, "PAYMENT_NETWORK", "TRC20")
    monkeypatch.setattr(settings, "PAYMENT_RECEIVING_ADDRESS", ADDRESS)
    monkeypatch.setattr(settings, "OKX_API_BASE", "https://openapi.okx.com")


# ---------------------------------------------------------------- signing --
def test_requests_are_signed_as_the_okx_documentation_describes():
    calls = []
    client = fake_okx(calls=calls)
    client.deposit_history(ccy="USDT", limit=100)
    request = calls[0]
    assert request.method == "GET"
    ts = request.headers["OK-ACCESS-TIMESTAMP"]
    assert re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z", ts)
    path = request.url.raw_path.decode()
    expected = base64.b64encode(hmac.new(SECRET.encode(), f"{ts}GET{path}".encode(),
                                         hashlib.sha256).digest()).decode()
    assert request.headers["OK-ACCESS-SIGN"] == expected
    assert request.headers["OK-ACCESS-KEY"] == KEY
    assert request.headers["OK-ACCESS-PASSPHRASE"] == PASSPHRASE
    assert "ccy=USDT" in path and "limit=100" in path


def test_the_client_only_ever_reads():
    calls = []
    client = fake_okx(calls=calls)
    client.account_config()
    client.currencies("USDT")
    client.deposit_addresses("USDT")
    client.deposit_history(dep_id="1")
    assert {c.method for c in calls} == {"GET"}
    assert all(c.url.path.startswith(("/api/v5/asset/deposit", "/api/v5/asset/currencies",
                                      "/api/v5/account/config")) for c in calls)
    assert not any("withdraw" in c.url.path or "transfer" in c.url.path for c in calls)


def test_an_okx_error_is_reported_without_secrets():
    def handler(request):
        return httpx.Response(200, json={"code": "50113", "msg": "Invalid Sign"})
    client = OkxClient("https://openapi.okx.com", KEY, SECRET, PASSPHRASE,
                       transport=httpx.MockTransport(handler))
    with pytest.raises(OkxError) as err:
        client.currencies("USDT")
    assert err.value.code == "50113" and not err.value.unreachable
    assert SECRET not in str(err.value) and PASSPHRASE not in str(err.value)


def test_an_unreachable_okx_is_temporary_not_a_refusal():
    def handler(request):
        raise httpx.ConnectError("down")
    client = OkxClient("https://openapi.okx.com", KEY, SECRET, PASSPHRASE,
                       transport=httpx.MockTransport(handler))
    with pytest.raises(OkxError) as err:
        client.deposit_history()
    assert err.value.unreachable


def test_missing_credentials_are_refused():
    with pytest.raises(OkxError):
        OkxClient("https://openapi.okx.com", "", SECRET, PASSPHRASE)


# ---------------------------------------------------------------- parsing --
def test_an_okx_deposit_record_is_read_exactly():
    record = {"ccy": "USDT", "chain": "USDT-TRC20", "amt": "300.437", "to": ADDRESS,
              "txId": "AB" * 32, "depId": "88", "state": "2", "actualDepBlkConfirm": "21",
              "ts": "1789724411695", "from": "", "fromWdId": "", "areaCodeFrom": ""}
    d = from_okx(record)
    assert d.amount_micros == 300_437_000 and d.exact_amount
    assert d.tx_hash == "ab" * 32 and d.ref == "88" and d.is_onchain
    assert d.confirmations == 21 and d.state == "2" and d.ts.tzinfo is not None


def test_an_internal_transfer_is_recognised():
    d = from_okx({"ccy": "USDT", "chain": "USDT-TRC20", "amt": "300.5", "to": "",
                  "from": "pa***@example.com", "fromWdId": "123", "txId": "", "depId": "9",
                  "state": "2", "ts": "1789724411695"})
    assert not d.is_onchain and d.from_ref.startswith("pa***")


def test_amounts_never_go_through_floating_point():
    assert parse_amount("300.1") == (300_100_000, True)
    assert parse_amount("0.000001") == (1, True)
    assert parse_amount("300.0000001")[1] is False


# ------------------------------------------------------ the account check --
def run(**kwargs):
    return checks.run_configuration_check(client=fake_okx(**kwargs))


def test_a_read_only_key_on_the_right_network_and_address_passes():
    result = run()
    assert result["ok"], result["problems"]
    assert result["api_key_permissions"] == ["read_only"]
    assert result["address_belongs_to_account"] and result["can_deposit"]
    assert result["min_wd_unlock_confirm"] == 20
    assert checks.configuration_verified()
    assert checks.required_confirmations() == 20


@pytest.mark.parametrize("perm", ["read_only,trade", "read_only,withdraw", "trade", "read_only,trade,withdraw"])
def test_a_key_that_can_trade_or_withdraw_is_refused(perm):
    result = run(perm=perm)
    assert not result["ok"]
    assert any("READ permission only" in p for p in result["problems"])
    assert not checks.configuration_verified()


def test_the_network_is_never_replaced_by_another():
    result = run(chains=[{"ccy": "USDT", "chain": "USDT-ERC20", "canDep": True, "minDep": "1"}])
    assert not result["ok"]
    assert any("does not list USDT-TRC20" in p and "no other network" in p for p in result["problems"])


def test_a_network_closed_for_deposits_is_refused():
    result = run(chains=[{"ccy": "USDT", "chain": "USDT-TRC20", "canDep": False, "minDep": "1",
                          "minWdUnlockConfirm": "20"}])
    assert not result["ok"]


def test_an_address_that_is_not_the_accounts_is_refused():
    result = run(addresses=[{"addr": "TSomeoneElsesAddress00000000000", "chain": "USDT-TRC20"}])
    assert not result["ok"]
    assert not result["address_belongs_to_account"]


def test_an_address_on_another_network_does_not_count():
    result = run(addresses=[{"addr": ADDRESS, "chain": "USDT-ERC20"}])
    assert not result["ok"]


def test_an_address_needing_a_memo_is_refused():
    result = run(addresses=[{"addr": ADDRESS, "chain": "USDT-TRC20", "memo": "123"}])
    assert not result["ok"]


def test_an_eea_account_cannot_take_usdt(monkeypatch):
    monkeypatch.setattr(settings, "OKX_API_BASE", "https://eea.okx.com")
    result = checks.run_configuration_check(client=fake_okx())
    assert not result["ok"]
    assert any("EEA" in p for p in result["problems"])


def test_an_unknown_api_domain_is_refused(monkeypatch):
    monkeypatch.setattr(settings, "OKX_API_BASE", "https://okx.example.com")
    assert not checks.run_configuration_check(client=fake_okx())["ok"]


def test_production_needs_an_ip_bound_key(monkeypatch):
    monkeypatch.setattr(settings, "PAYMENT_ENVIRONMENT", "production")
    assert not run(ip="")["ok"]
    assert run(ip="203.0.113.7")["ok"]


def test_a_passing_check_does_not_cover_a_changed_configuration(monkeypatch):
    assert run()["ok"] and checks.configuration_verified()
    monkeypatch.setattr(settings, "PAYMENT_RECEIVING_ADDRESS", "TAnotherAddressAfterTheCheck000")
    assert not checks.configuration_verified()


def test_the_check_never_prints_the_secret(caplog):
    run(perm="read_only,withdraw")
    assert SECRET not in caplog.text and PASSPHRASE not in caplog.text
    assert SECRET not in json.dumps(checks.latest_check().detail)
