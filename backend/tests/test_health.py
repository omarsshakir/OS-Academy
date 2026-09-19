# -*- coding: utf-8 -*-
"""Production health and monitoring: what an operator sees when things go wrong.

The dashboard must say plainly that the worker has stopped, that OKX cannot
be reached or that email is failing — and none of it may ever open a course.
"""
from __future__ import annotations

import datetime as dt

import pytest

from .test_api import ADMIN, TURKISH_LEARNER, auth, client, signin, _seed  # noqa: F401
from .test_payments import (  # noqa: F401
    _payments_on, access, buyer, checkout, deposit, poll, purchase_row,
)

from backend.app import health  # noqa: E402
from backend.app.background import record_status  # noqa: E402
from backend.app.config import settings  # noqa: E402
from backend.app.database import SessionLocal  # noqa: E402
from backend.app.models import ServiceStatus, utcnow  # noqa: E402
from backend.app.payments import jobs  # noqa: E402
from backend.app.payments.okx import OkxError  # noqa: E402


def set_status(key: str, ok: bool, *, ran_ago: dt.timedelta, ok_ago: dt.timedelta | None = None,
               error: str = "", detail: dict | None = None) -> None:
    with SessionLocal() as db:
        row = db.get(ServiceStatus, key) or ServiceStatus(key=key, last_error="", detail={})
        row.ok, row.last_error, row.detail = ok, error, detail or {}
        row.last_run_at = utcnow() - ran_ago
        row.last_ok_at = None if ok_ago is None else utcnow() - ok_ago
        db.merge(row)
        db.commit()


def component(name: str) -> dict:
    return next(c for c in health.report(include_cloudflare=True)["components"] if c["name"] == name)


def test_a_stopped_worker_is_reported_unavailable():
    for key in health.WORKER_JOBS:
        set_status(key, True, ran_ago=dt.timedelta(minutes=30), ok_ago=dt.timedelta(minutes=30))
    c = component("worker")
    assert c["status"] == health.UNAVAILABLE and "stopped" in c["summary"]
    for key in health.WORKER_JOBS:
        set_status(key, True, ran_ago=dt.timedelta(seconds=5), ok_ago=dt.timedelta(seconds=5))
    assert component("worker")["status"] == health.HEALTHY


def test_a_failing_worker_job_is_reported_degraded():
    for key in health.WORKER_JOBS:
        set_status(key, True, ran_ago=dt.timedelta(seconds=5), ok_ago=dt.timedelta(seconds=5))
    set_status("payments.poll", False, ran_ago=dt.timedelta(seconds=5),
               ok_ago=dt.timedelta(minutes=10), error="OKX could not be reached")
    c = component("worker")
    assert c["status"] == health.DEGRADED and "payments.poll" in c["summary"]
    signals = health.report()["signals"]
    assert signals["payment_verification_failing_since_last_success"] is not None
    set_status("payments.poll", True, ran_ago=dt.timedelta(seconds=5), ok_ago=dt.timedelta(seconds=5))


def test_an_okx_outage_is_visible_and_opens_nothing(client, monkeypatch):
    """OKX unreachable: the dashboard says so, the purchase stays pending."""
    monkeypatch.setattr(settings, "PAYMENT_PROVIDER", "okx")
    monkeypatch.setattr(settings, "OKX_API_KEY", "k")
    monkeypatch.setattr(settings, "OKX_API_SECRET", "s")
    monkeypatch.setattr(settings, "OKX_API_PASSPHRASE", "p")
    from backend.app.payments.checks import CHECK_KEY, config_fingerprint
    set_status(CHECK_KEY, True, ran_ago=dt.timedelta(minutes=1), ok_ago=dt.timedelta(minutes=1),
               detail={"fingerprint": config_fingerprint(), "min_wd_unlock_confirm": 1})
    set_status(jobs.PROVIDER_KEY, False, ran_ago=dt.timedelta(seconds=10),
               ok_ago=dt.timedelta(minutes=20), error="OKX could not be reached: ConnectError")
    c = component("okx")
    assert c["status"] == health.UNAVAILABLE and "unreachable" in c["summary"]
    assert "k" not in c["detail"].values()

    # And the payments themselves: an outage leaves the purchase pending.
    monkeypatch.setattr(settings, "PAYMENT_PROVIDER", "simulated")
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"])

    class Down:
        name = "simulated"

        def recent_deposits(self, since):
            raise OkxError("OKX could not be reached: ConnectError", unreachable=True)

    monkeypatch.setattr("backend.app.payments.provider.get_provider", lambda: Down())
    jobs._backoff.update(failures=0, resume_at=0.0)
    with pytest.raises(RuntimeError):
        jobs.poll()
    assert purchase_row(p["id"]).status == "pending"
    assert not access(user_id)
    jobs._backoff.update(failures=0, resume_at=0.0)


@pytest.mark.parametrize("provider", ["simulated", "okx"])
def test_the_hourly_payment_check_is_quiet_while_payments_are_off(monkeypatch, provider):
    """Reported from `npm run dev`: with payments off and no receiving address, the
    job logged a traceback every hour. Off means there is nothing to verify."""
    monkeypatch.setattr(settings, "PAYMENTS_ENABLED", False)
    monkeypatch.setattr(settings, "PAYMENT_PROVIDER", provider)
    monkeypatch.setattr(settings, "PAYMENT_RECEIVING_ADDRESS", "")
    assert "skipped" in jobs.config_check()


def test_the_hourly_payment_check_still_fails_loudly_when_payments_are_on(monkeypatch):
    monkeypatch.setattr(settings, "PAYMENTS_ENABLED", True)
    monkeypatch.setattr(settings, "PAYMENT_PROVIDER", "simulated")
    monkeypatch.setattr(settings, "PAYMENT_RECEIVING_ADDRESS", "")
    with pytest.raises(RuntimeError, match="PAYMENT_RECEIVING_ADDRESS"):
        jobs.config_check()


def test_okx_is_not_configured_until_credentials_exist(monkeypatch):
    monkeypatch.setattr(settings, "PAYMENT_PROVIDER", "okx")
    monkeypatch.setattr(settings, "OKX_API_KEY", "")
    assert component("okx")["status"] == health.NOT_CONFIGURED


def test_email_problems_are_reported(monkeypatch):
    monkeypatch.setattr(settings, "SMTP_HOST", "smtp.example.test")
    monkeypatch.setattr(settings, "EMAIL_FROM", "OS Academy <no-reply@example.test>")
    record_status("email.send", False, "SMTPAuthenticationError: 535")
    c = component("smtp")
    assert c["status"] == health.UNAVAILABLE
    assert "535" in c["summary"]
    record_status("email.send", True)


def test_email_not_configured_is_said_plainly(monkeypatch):
    monkeypatch.setattr(settings, "SMTP_HOST", "")
    assert component("smtp")["status"] == health.NOT_CONFIGURED


def test_the_database_is_reported():
    c = component("database")
    assert c["status"] == health.HEALTHY and c["detail"]["revision"] == c["detail"]["expected_revision"]


def test_cloudflare_needs_a_production_domain(monkeypatch):
    monkeypatch.setattr(settings, "PUBLIC_URL", "")
    assert component("cloudflare")["status"] == health.NOT_CONFIGURED


@pytest.mark.parametrize("answers, status, words", [
    ({"ours": "https://academy.omar.dev", "stranger": "https://some-other-site.example"}, health.HEALTHY, "and no other"),
    ({"ours": "https://some-other-site.example", "stranger": "https://some-other-site.example"}, health.DEGRADED, "does NOT allow"),
    ({"ours": "*", "stranger": "*"}, health.DEGRADED, "ANY origin"),
    ({"ours": "https://academy.omar.dev", "stranger": health.STRANGER_ORIGIN}, health.DEGRADED, "ANY origin"),
])
def test_the_cloudflare_probe_tells_a_missing_domain_from_an_open_worker(monkeypatch, answers, status, words):
    """Found in the rehearsal: the deployed Kurdish speech Worker answered '*'."""
    import httpx
    monkeypatch.setattr(settings, "PUBLIC_URL", "https://academy.omar.dev")

    def options(url, timeout, headers):
        who = "ours" if headers["Origin"] == "https://academy.omar.dev" else "stranger"
        return httpx.Response(200, headers={"access-control-allow-origin": answers[who]})

    monkeypatch.setattr(httpx, "options", options)
    c = health.probe_cloudflare()
    assert c.status == status and words in c.summary, c.summary


def test_the_health_dashboard_is_for_administrators_only(client):
    assert client.get("/api/english/admin/commerce/health").status_code == 401
    learner = signin(client, TURKISH_LEARNER)
    assert client.get("/api/turkish/admin/commerce/health", headers=auth(learner)).status_code == 403
    admin = signin(client, ADMIN)
    r = client.get("/api/english/admin/commerce/health", headers=auth(admin))
    assert r.status_code == 200
    body = r.json()
    assert {c["name"] for c in body["components"]} == {
        "application", "database", "worker", "okx", "smtp", "cloudflare"}
    assert body["overall"] in (health.HEALTHY, health.DEGRADED, health.UNAVAILABLE)
    # The public health check says nothing about any of it.
    public = client.get("/api/health").json()
    assert set(public) == {"status", "questions", "paper_size"}
    client.cookies.clear()


def test_go_live_refuses_the_test_setup():
    from backend.app import golive
    gates, ok = golive.run()
    assert not ok
    by_name = {g.name: g for g in gates}
    assert by_name["Production mode"].status == golive.FAIL
    assert by_name["OKX account: read-only key, domain, USDT-TRC20, address"].status == golive.FAIL
    assert by_name["Payment ledger integrity"].status == golive.PASS, by_name["Payment ledger integrity"].detail
    assert by_name["Existing learners keep access"].status == golive.PASS, by_name["Existing learners keep access"].detail


@pytest.mark.parametrize("statuses, code, words", [
    (["PASS", "PASS"], 0, "All automatic gates pass"),
    (["PASS", "PENDING"], 3, "except the controlled purchase"),
    (["FAIL", "PENDING"], 1, "NO-GO"),
    (["FAIL", "PASS"], 1, "NO-GO"),
])
def test_go_live_says_when_only_the_controlled_purchase_is_left(monkeypatch, capsys, statuses, code, words):
    from backend import manage
    from backend.app import golive
    gates = [golive.Gate(f"gate {i}", s, "") for i, s in enumerate(statuses)]
    monkeypatch.setattr(golive, "run", lambda: (gates, all(s == "PASS" for s in statuses)))
    assert manage.main(["go-live-check"]) == code
    assert words in capsys.readouterr().out


def test_the_learner_gate_follows_the_migrated_learners(client):
    """Learners carried over by migration 0004 must keep their course; an
    account made deliberately without it, or access withdrawn on record, is
    not a failure."""
    import secrets

    from sqlalchemy import select

    from backend.app import enrollment, golive
    from backend.app.models import User
    admin = signin(client, ADMIN)
    email = f"migrated.{secrets.token_hex(4)}@golive-qa.com"
    r = client.post("/api/english/admin/users", headers=auth(admin), json={
        "email": email, "password": "Migrated-Learner-7#", "role": "student",
        "site": "english", "grant_access": False})
    assert r.status_code == 201
    assert golive.existing_learners()[0] == golive.PASS    # made without the course, on purpose

    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == email))
        product = enrollment.product_for_site(db, "english")
        enrollment.record_event(db, kind="enrollment.migrated", user_id=user.id, product_id=product.id,
                                new_state="active", reason="test: carried over by migration 0004")
        db.commit()
    status, detail = golive.existing_learners()
    assert status == golive.FAIL and "no revocation on record" in detail

    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == email))
        product = enrollment.product_for_site(db, "english")
        row, _ = enrollment.grant(db, user=user, product=product, source="admin_granted", reason="test")
        db.commit()
        assert golive.existing_learners()[0] == golive.PASS
        enrollment.revoke(db, enrollment=row, actor=None, reason="test: refunded")
        db.commit()
    status, detail = golive.existing_learners()
    assert status == golive.PASS and "withdrawn by an administrator, on record" in detail
    client.cookies.clear()


@pytest.mark.parametrize("url, ok", [
    ("", False), ("http://academy.omar.dev", False), ("https://localhost", False),
    ("https://127.0.0.1", False), ("https://[::1]", False), ("https://academy.example.org", False),
    ("https://server.local", False), ("https://intranet", False), ("https://academy.test", False),
    ("https://academy.omar.dev", True), ("https://www.os-academy.com", True),
])
def test_the_production_domain_must_be_a_real_public_one(monkeypatch, url, ok):
    """A rehearsal on https://localhost must not pass the domain gate."""
    from backend.app import golive
    monkeypatch.setattr(settings, "PUBLIC_URL", url)
    status, detail = golive.public_address()
    assert (status == golive.PASS) is ok, detail
    if not ok and url.startswith("https://"):
        assert "BLOCKED: production domain required" in detail
