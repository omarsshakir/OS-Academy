# -*- coding: utf-8 -*-
"""Production health: is each part of the system working?

Three components, each HEALTHY, DEGRADED, UNAVAILABLE or NOT_CONFIGURED:

  application   this process answers and its configuration is safe
  database      reachable, and at the schema revision the code expects
  cloudflare    the AI Tutor and Kurdish speech Workers accept the academy's
                production origin (probed from the server, see probe_cloudflare)

and the signals an operator watches: examinations being sat, and how many
anonymous sittings the database holds (manage.py prune-attempts removes old
ones).

Only the operator sees this (`manage.py health`, on the server); the public
/api/health says nothing but "ok" and the size of the Exam Hall bank. No
secret, learner key or credential ever appears in it.

Health describes; it never acts.
"""
from __future__ import annotations

import datetime as dt
import logging
from dataclasses import asdict, dataclass, field
from typing import Optional

from sqlalchemy import func, select, text
from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy.dialects.sqlite import insert as sqlite_insert

from .config import settings
from .database import SessionLocal
from .models import ExamAttempt, Paper, ServiceStatus, utcnow

log = logging.getLogger("os_academy.health")

HEALTHY, DEGRADED, UNAVAILABLE, NOT_CONFIGURED = "HEALTHY", "DEGRADED", "UNAVAILABLE", "NOT_CONFIGURED"
RANK = {HEALTHY: 0, NOT_CONFIGURED: 1, DEGRADED: 2, UNAVAILABLE: 3}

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
def record_status(key: str, ok: bool, error: str = "", detail: Optional[dict] = None) -> None:
    """Note one run of a check. Never raises: bookkeeping must not stop the check."""
    try:
        with SessionLocal() as db:
            # Create the row race-safely. Two processes recording the same
            # check at once would otherwise both find no row and both insert
            # it, and the second would fail on the primary key.
            insert = pg_insert if db.get_bind().dialect.name == "postgresql" else sqlite_insert
            db.execute(insert(ServiceStatus).values(key=key, ok=ok, last_error="", detail={})
                       .on_conflict_do_nothing(index_elements=["key"]))
            row = db.get(ServiceStatus, key)
            now = utcnow()
            row.ok = ok
            row.last_run_at = now
            if ok:
                row.last_ok_at = now
                row.last_error = ""
            else:
                row.last_error = error[:2000]
            if detail is not None:
                row.detail = detail
            db.commit()
    except Exception:  # noqa: BLE001
        log.exception("could not record the status of %s", key)


def application() -> Component:
    problems = []
    if settings.is_production and not settings.PUBLIC_URL:
        problems.append("ALGOPATH_PUBLIC_URL is not set")
    if problems:
        return Component("application", DEGRADED, "; ".join(problems))
    mode = "production" if settings.is_production else "development"
    return Component("application", HEALTHY, f"running ({mode})",
                     {"environment": settings.ENV})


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
    """Numbers an operator should look at, not pass/fail components.

    Counts only: nothing about who sat what.
    """
    now = utcnow()
    day = now - dt.timedelta(hours=24)
    return {
        "exams_in_progress": db.scalar(select(func.count(ExamAttempt.id)).where(
            ExamAttempt.status == "in_progress")) or 0,
        "exams_started_last_24h": db.scalar(select(func.count(ExamAttempt.id)).where(
            ExamAttempt.started_at >= day)) or 0,
        "exam_hall_papers_last_24h": db.scalar(select(func.count(Paper.id)).where(
            Paper.created_at >= day)) or 0,
        "exam_attempts_stored": db.scalar(select(func.count(ExamAttempt.id))) or 0,
        "exam_hall_papers_stored": db.scalar(select(func.count(Paper.id))) or 0,
    }


# --------------------------------------------------------------------------
def report(include_cloudflare: bool = True) -> dict:
    """Everything, for `manage.py health`."""
    components = [application(), database()]
    try:
        with SessionLocal() as db:
            if include_cloudflare:
                components.append(cloudflare(db))
            watch = signals(db)
    except Exception as exc:  # noqa: BLE001 — the database is down; say so
        watch = {"error": f"signals unavailable: {type(exc).__name__}"}
    overall = max((c.status for c in components if c.status != NOT_CONFIGURED),
                  key=RANK.get, default=HEALTHY)
    alerts = [f"{c.name}: {c.summary}" for c in components if c.status == UNAVAILABLE]
    return {"overall": overall, "components": [asdict(c) for c in components],
            "signals": watch, "alerts": alerts, "checked_at": utcnow().isoformat()}


def probe_cloudflare(timeout: float = 10.0) -> Component:
    """Ask each Worker whether it accepts the production origin, from the server.

    A CORS preflight with Origin = ALGOPATH_PUBLIC_URL: the Worker must echo
    that origin back. A second preflight from an origin that is on no list
    must NOT be echoed, nor answered with "*" — that would let any web site
    spend the Worker's quota. It spends nothing — a preflight never reaches
    the AI model or the speech provider. Recorded for `manage.py health`.
    """
    import httpx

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
