# -*- coding: utf-8 -*-
"""Production health and monitoring: what an operator sees when things go wrong.

The dashboard must say plainly that the worker has stopped, that the database
is unreachable or that email is failing — and none of it may ever open a course.
"""
from __future__ import annotations

import datetime as dt

import pytest

from .test_api import ADMIN, TURKISH_LEARNER, auth, client, signin, _seed  # noqa: F401
from .helpers import access, buyer  # noqa: F401

from backend.app import health  # noqa: E402
from backend.app.background import record_status  # noqa: E402
from backend.app.config import settings  # noqa: E402
from backend.app.database import SessionLocal  # noqa: E402
from backend.app.models import ServiceStatus, utcnow  # noqa: E402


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
