# -*- coding: utf-8 -*-
"""Production health: is each part of the system working, and is anything piling up?

Six components, each HEALTHY, DEGRADED, UNAVAILABLE or NOT_CONFIGURED:

  application   this process answers and its configuration is safe
  database      reachable, and at the schema revision the code expects
  worker        the background worker (backend/worker.py) is running: its
                jobs have run recently and are not failing
  okx           the OKX account check has passed recently and OKX has
                answered the worker recently
  smtp          email is configured and being delivered
  cloudflare    the AI Tutor and Kurdish speech Workers accept the academy's
                production origin (probed from the server, see probe_cloudflare)

and the signals an operator watches (monitoring): a payment backlog, the
review queue and its growth, repeated verification failures, undelivered
email.

Only administrators see this (the payments console, `manage.py health`); the
public /api/health says nothing but "ok". No secret, address book or
credential ever appears in it.

Health describes; it never acts. A failing component can close checkout
(the OKX check does that by itself) but nothing here can open a course.
"""
from __future__ import annotations

import datetime as dt
import logging
from dataclasses import asdict, dataclass, field
from typing import Optional

from sqlalchemy import func, select, text

from .config import settings
from .database import SessionLocal
from .models import EmailOutbox, Payment, PaymentReview, Purchase, ServiceStatus, utcnow

log = logging.getLogger("os_academy.health")

HEALTHY, DEGRADED, UNAVAILABLE, NOT_CONFIGURED = "HEALTHY", "DEGRADED", "UNAVAILABLE", "NOT_CONFIGURED"
RANK = {HEALTHY: 0, NOT_CONFIGURED: 1, DEGRADED: 2, UNAVAILABLE: 3}

WORKER_JOBS = ("email.send", "payments.poll", "payments.expire", "payments.reconcile")
WORKER_STALE = dt.timedelta(minutes=2)
OKX_STALE = dt.timedelta(minutes=5)
BACKLOG_AFTER = dt.timedelta(hours=2)
EMAIL_STUCK_AFTER = dt.timedelta(minutes=15)
CLOUDFLARE_KEY = "health.cloudflare"
WORKER_ORIGINS = {
    "AI Tutor": "https://algopath-tutor.omar-algopath.workers.dev",
    "Kurdish speech": "https://kurdish-tts-proxy.omar-algopath.workers.dev",
}
# An origin on no allow-list (.invalid can never be registered).
STRANGER_ORIGIN = "https://not-os-academy.invalid"


@dataclass
class Component:
    name: str
    status: str
    summary: str
    detail: dict = field(default_factory=dict)


def _aware(value: Optional[dt.datetime]) -> Optional[dt.datetime]:
    if value is None:
        return None
    return value if value.tzinfo else value.replace(tzinfo=dt.timezone.utc)


def _age(value: Optional[dt.datetime]) -> Optional[dt.timedelta]:
    value = _aware(value)
    return None if value is None else utcnow() - value


def _ago(value: Optional[dt.datetime]) -> str:
    age = _age(value)
    if age is None:
        return "never"
    seconds = int(age.total_seconds())
    if seconds < 90:
        return f"{seconds} s ago"
    if seconds < 5400:
        return f"{seconds // 60} min ago"
    return f"{seconds // 3600} h ago"


# --------------------------------------------------------------------------
# components
# --------------------------------------------------------------------------
def application() -> Component:
    problems = []
    if settings.is_production and not settings.COOKIE_SECURE:
        problems.append("cookies are not HTTPS-only")
    if settings.is_production and not settings.PUBLIC_URL:
        problems.append("ALGOPATH_PUBLIC_URL is not set")
    if settings.PAYMENTS_ENABLED and settings.PAYMENT_ENVIRONMENT != "production" and settings.is_production:
        problems.append("payments enabled outside the production payment environment")
    if problems:
        return Component("application", DEGRADED, "; ".join(problems))
    mode = "production" if settings.is_production else "development"
    return Component("application", HEALTHY, f"running ({mode})",
                     {"environment": settings.ENV, "payments_enabled": settings.PAYMENTS_ENABLED,
                      "payment_environment": settings.PAYMENT_ENVIRONMENT})


def database() -> Component:
    from .database import engine, schema_status
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
            version = ""
            if engine.dialect.name == "postgresql":
                version = conn.execute(text("SHOW server_version")).scalar() or ""
                tz = conn.execute(text("SHOW timezone")).scalar()
            else:
                version = conn.execute(text("select sqlite_version()")).scalar() or ""
                tz = "UTC"
        current, head = schema_status()
    except Exception as exc:  # noqa: BLE001 — health must report, not raise
        return Component("database", UNAVAILABLE, f"unreachable: {type(exc).__name__}")
    detail = {"engine": engine.dialect.name, "version": version, "revision": current,
              "expected_revision": head, "session_timezone": tz}
    if current != head:
        return Component("database", DEGRADED, f"schema at {current}, code expects {head}", detail)
    if settings.is_production and engine.dialect.name != "postgresql":
        return Component("database", DEGRADED, "production is not running on PostgreSQL", detail)
    return Component("database", HEALTHY, f"{engine.dialect.name} {version}, schema {current}", detail)


def worker(db) -> Component:
    rows = {row.key: row for row in db.scalars(select(ServiceStatus).where(
        ServiceStatus.key.in_(WORKER_JOBS)))}
    if not rows:
        return Component("worker", UNAVAILABLE, "the background worker has never run")
    newest = max((_aware(r.last_run_at) for r in rows.values() if r.last_run_at), default=None)
    failing = sorted(key for key, row in rows.items() if not row.ok)
    detail = {key: {"ok": row.ok, "last_run": _ago(row.last_run_at), "last_ok": _ago(row.last_ok_at)}
              for key, row in rows.items()}
    if newest is None or utcnow() - newest > WORKER_STALE:
        return Component("worker", UNAVAILABLE,
                         f"stopped — last job ran {_ago(newest)}", detail)
    if failing:
        return Component("worker", DEGRADED, "failing: " + ", ".join(failing), detail)
    return Component("worker", HEALTHY, f"running — last job {_ago(newest)}", detail)


def okx(db) -> Component:
    if settings.PAYMENT_PROVIDER != "okx":
        return Component("okx", NOT_CONFIGURED,
                         f"not used — the {settings.PAYMENT_PROVIDER} provider "
                         f"({settings.PAYMENT_ENVIRONMENT} environment)")
    if not (settings.OKX_API_KEY and settings.OKX_API_SECRET and settings.OKX_API_PASSPHRASE):
        return Component("okx", NOT_CONFIGURED, "OKX API credentials are not configured")
    from .payments.checks import CHECK_KEY, configuration_verified
    from .payments.jobs import PROVIDER_KEY
    check = db.get(ServiceStatus, CHECK_KEY)
    provider = db.get(ServiceStatus, PROVIDER_KEY)
    detail = {"account_check": "never run" if check is None else ("passed" if check.ok else "FAILED"),
              "account_check_at": _ago(check.last_run_at if check else None),
              "api_domain": settings.OKX_API_BASE,
              "last_answer": _ago(provider.last_ok_at if provider else None)}
    if check is None or not check.ok:
        problems = (check.detail or {}).get("problems", []) if check else []
        return Component("okx", DEGRADED if check is None else UNAVAILABLE,
                         "account check not passed: " + ("; ".join(problems) or "never run"), detail)
    if not configuration_verified():
        return Component("okx", DEGRADED, "the account check is stale or for another configuration",
                         detail)
    if not settings.PAYMENTS_ENABLED:
        return Component("okx", HEALTHY, "account verified; payments are switched off", detail)
    if provider is None or _age(provider.last_ok_at) is None or _age(provider.last_ok_at) > OKX_STALE:
        error = provider.last_error if provider else ""
        return Component("okx", UNAVAILABLE,
                         f"OKX unreachable — last answer {_ago(provider.last_ok_at if provider else None)}"
                         + (f": {error[:160]}" if error else ""), detail)
    return Component("okx", HEALTHY, f"verified; answering ({_ago(provider.last_ok_at)})", detail)


def smtp(db) -> Component:
    since = utcnow() - dt.timedelta(hours=24)
    failed = db.scalar(select(func.count(EmailOutbox.id)).where(
        EmailOutbox.status == "failed", EmailOutbox.created_at >= since)) or 0
    stuck = db.scalar(select(func.count(EmailOutbox.id)).where(
        EmailOutbox.status.in_(("pending", "sending")),
        EmailOutbox.created_at < utcnow() - EMAIL_STUCK_AFTER)) or 0
    detail = {"failed_last_24h": failed, "undelivered_over_15_min": stuck}
    if not settings.email_configured:
        where = "not configured" if settings.is_production else \
            "not configured — development writes emails to the outbox folder"
        return Component("smtp", NOT_CONFIGURED, where, detail)
    job = db.get(ServiceStatus, "email.send")
    if job is not None and not job.ok:
        return Component("smtp", UNAVAILABLE, f"sending fails: {job.last_error[:160]}", detail)
    if failed or stuck:
        return Component("smtp", DEGRADED, f"{failed} failed in 24 h, {stuck} waiting over 15 min",
                         detail)
    return Component("smtp", HEALTHY, f"configured ({settings.SMTP_HOST})", detail)


def cloudflare(db) -> Component:
    if not settings.PUBLIC_URL:
        return Component("cloudflare", NOT_CONFIGURED,
                         "no production domain (ALGOPATH_PUBLIC_URL) to check the Workers against")
    row = db.get(ServiceStatus, CLOUDFLARE_KEY)
    if row is None:
        return Component("cloudflare", DEGRADED, "not probed yet (manage.py health --probe)")
    status = (row.detail or {}).get("status", UNAVAILABLE)
    return Component("cloudflare", status, (row.detail or {}).get("summary", row.last_error),
                     {"probed": _ago(row.last_run_at), **(row.detail or {}).get("workers", {})})


# --------------------------------------------------------------------------
# signals
# --------------------------------------------------------------------------
def signals(db) -> dict:
    env = settings.PAYMENT_ENVIRONMENT
    now = utcnow()
    stuck_purchases = db.scalar(select(func.count(Purchase.id)).where(
        Purchase.environment == env, Purchase.status.in_(("detected", "confirming")),
        Purchase.detected_at < now - BACKLOG_AFTER)) or 0
    unmatched = db.scalar(select(func.count(Payment.id)).where(
        Payment.environment == env, Payment.match_status == "unmatched",
        Payment.first_seen_at < now - dt.timedelta(minutes=10))) or 0
    open_reviews = db.scalar(select(func.count(PaymentReview.id)).where(
        PaymentReview.environment == env, PaymentReview.status == "open")) or 0
    new_reviews = db.scalar(select(func.count(PaymentReview.id)).where(
        PaymentReview.environment == env, PaymentReview.created_at >= now - dt.timedelta(hours=24))) or 0
    oldest = db.scalar(select(func.min(PaymentReview.created_at)).where(
        PaymentReview.environment == env, PaymentReview.status == "open"))
    poll = db.get(ServiceStatus, "payments.poll")
    failing_since = None if poll is None or poll.ok else _ago(poll.last_ok_at)
    return {
        "purchases_confirming_over_2h": stuck_purchases,
        "deposits_unprocessed_over_10_min": unmatched,
        "open_reviews": open_reviews,
        "reviews_opened_last_24h": new_reviews,
        "oldest_open_review": _ago(oldest) if oldest else None,
        "payment_verification_failing_since_last_success": failing_since,
    }


# --------------------------------------------------------------------------
def report(include_cloudflare: bool = True) -> dict:
    """Everything, for the console and for `manage.py health`."""
    components = [application(), database()]
    try:
        with SessionLocal() as db:
            components += [worker(db), okx(db), smtp(db)]
            if include_cloudflare:
                components.append(cloudflare(db))
            watch = signals(db)
    except Exception as exc:  # noqa: BLE001 — the database is down; say so
        watch = {"error": f"signals unavailable: {type(exc).__name__}"}
    overall = max((c.status for c in components if c.status != NOT_CONFIGURED),
                  key=RANK.get, default=HEALTHY)
    alerts = []
    if watch.get("purchases_confirming_over_2h"):
        alerts.append(f"{watch['purchases_confirming_over_2h']} purchase(s) confirming for over 2 hours")
    if watch.get("deposits_unprocessed_over_10_min"):
        alerts.append(f"{watch['deposits_unprocessed_over_10_min']} deposit(s) unprocessed for over 10 minutes")
    if watch.get("open_reviews"):
        alerts.append(f"{watch['open_reviews']} payment review(s) open")
    if watch.get("payment_verification_failing_since_last_success"):
        alerts.append("payment verification is failing "
                      f"(last success {watch['payment_verification_failing_since_last_success']})")
    return {"overall": overall, "components": [asdict(c) for c in components],
            "signals": watch, "alerts": alerts, "checked_at": utcnow().isoformat()}


def probe_cloudflare(timeout: float = 10.0) -> Component:
    """Ask each Worker whether it accepts the production origin, from the server.

    A CORS preflight with Origin = ALGOPATH_PUBLIC_URL: the Worker must echo
    that origin back. A second preflight from an origin that is on no list
    must NOT be echoed, nor answered with "*" — that would let any web site
    spend the Worker's quota. It spends nothing — a preflight never reaches
    the AI model or the speech provider. Recorded for the dashboard.
    """
    import httpx

    from .background import record_status
    if not settings.PUBLIC_URL:
        return Component("cloudflare", NOT_CONFIGURED, "no production domain to check")
    origin = settings.PUBLIC_URL

    def allow_origin(url: str, asking: str) -> Optional[str]:
        return httpx.options(url, timeout=timeout, headers={
            "Origin": asking, "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type"}).headers.get("access-control-allow-origin")

    results, worst = {}, HEALTHY
    for name, url in WORKER_ORIGINS.items():
        try:
            ours, stranger = allow_origin(url, origin), allow_origin(url, STRANGER_ORIGIN)
            problems = []
            if stranger in ("*", STRANGER_ORIGIN):
                problems.append(f"answers ANY origin ({stranger!r}): the deployed Worker is not the "
                                f"repository version; redeploy it")
            if ours != origin and ours != "*":
                problems.append(f"does NOT allow {origin} (answers {ours!r})")
            results[name] = "; ".join(problems) or "allows the production origin, and no other"
            if problems:
                worst = max(worst, DEGRADED, key=RANK.get)
        except httpx.HTTPError as exc:
            results[name] = f"unreachable: {type(exc).__name__}"
            worst = UNAVAILABLE
    summary = "; ".join(f"{k}: {v}" for k, v in results.items())
    record_status(CLOUDFLARE_KEY, worst == HEALTHY, "" if worst == HEALTHY else summary,
                  detail={"status": worst, "summary": summary, "workers": results})
    return Component("cloudflare", worst, summary, results)
