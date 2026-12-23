# -*- coding: utf-8 -*-
"""Production health and monitoring: what an operator sees when things go wrong.

`manage.py health` must say plainly that the database is behind or that a
Cloudflare Worker refuses the academy's domain — and never show a learner key.
"""
from __future__ import annotations

import datetime as dt

import pytest

from backend.app import health
from backend.app.config import settings
from backend.app.database import SessionLocal
from backend.app.models import ServiceStatus, utcnow

from .helpers import visitor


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


def test_the_report_has_no_worker_or_email_any_more():
    names = [c["name"] for c in health.report(include_cloudflare=True)["components"]]
    assert names == ["application", "database", "cloudflare"]


def test_the_signals_count_sittings_and_say_nothing_about_who(client):
    me = visitor()
    client.get("/api/programming/exam/paper", headers=me)
    report = health.report()
    signals = report["signals"]
    assert signals["exam_hall_papers_last_24h"] >= 1
    assert set(signals) == {"exams_in_progress", "exams_started_last_24h",
                            "exam_hall_papers_last_24h", "exam_attempts_stored",
                            "exam_hall_papers_stored"}
    assert me["X-OS-Learner"] not in str(report)


def test_an_unreachable_cloudflare_worker_is_an_alert(monkeypatch):
    import httpx
    monkeypatch.setattr(settings, "PUBLIC_URL", "https://academy.omar.dev")

    def options(url, timeout, headers):
        raise httpx.ConnectError("down")

    monkeypatch.setattr(httpx, "options", options)
    assert health.probe_cloudflare().status == health.UNAVAILABLE
    report = health.report()
    assert report["overall"] == health.UNAVAILABLE
    assert any(alert.startswith("cloudflare:") for alert in report["alerts"])
    health.record_status(health.CLOUDFLARE_KEY, True, detail={"status": health.HEALTHY,
                                                              "summary": "restored"})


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
