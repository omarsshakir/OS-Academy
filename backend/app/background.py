# -*- coding: utf-8 -*-
"""Background jobs: sending email, checking payments, reconciling.

None of this may depend on a browser staying open. Production runs it as its
own process — `python backend/worker.py`, a separate systemd service — and
development runs the same loop in a thread inside the server
(ALGOPATH_IN_PROCESS_WORKER), so `npm run dev` needs nothing else.

Every job is safe to run in several processes at once: email rows are claimed
before they are sent, and payment processing is idempotent (unique
constraints and conditional updates, see payments/processor.py). Two workers
only cost a few extra API calls, never a second enrollment.

Each run is recorded in service_status, which the administrators' payments
dashboard shows: when did this last work, and what went wrong since.
"""
from __future__ import annotations

import logging
import threading
import time
from dataclasses import dataclass, field
from typing import Callable, Optional

from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy.dialects.sqlite import insert as sqlite_insert

from .database import SessionLocal
from .models import ServiceStatus, utcnow

log = logging.getLogger("os_academy.worker")


def record_status(key: str, ok: bool, error: str = "", detail: Optional[dict] = None) -> None:
    """Note one run of a job. Never raises: bookkeeping must not stop the job."""
    try:
        with SessionLocal() as db:
            # Create the row race-safely. Two processes recording the same job at
            # once — workers starting together, or `manage.py health --probe`
            # beside the worker — would otherwise both find no row and both
            # insert it, and the second would fail on the primary key.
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


@dataclass
class Job:
    name: str
    every_s: float
    run: Callable[[], Optional[dict]]
    next_at: float = field(default=0.0)


def _send_email() -> Optional[dict]:
    from .emailer import send_due
    return {"sent": send_due()}


def _probe_cloudflare() -> Optional[dict]:
    from .config import settings
    from .health import probe_cloudflare
    if not settings.PUBLIC_URL:
        return {"skipped": "no production domain (ALGOPATH_PUBLIC_URL)"}
    result = probe_cloudflare()
    return {"status": result.status}


def jobs() -> list[Job]:
    """The jobs, in the order they run: email, then payments (payments/jobs.py),
    then the hourly check that the Cloudflare Workers accept the production origin."""
    from .payments.jobs import payment_jobs
    return ([Job("email.send", 5, _send_email)] + payment_jobs()
            + [Job("health.cloudflare.probe", 3600, _probe_cloudflare)])


def run_job(job: Job) -> None:
    try:
        detail = job.run()
    except Exception as exc:  # noqa: BLE001 — one failing job must not stop the others
        log.exception("background job %s failed", job.name)
        record_status(job.name, False, f"{type(exc).__name__}: {exc}")
        return
    record_status(job.name, True, detail=detail)


def run_forever(stop: threading.Event, only: Optional[set[str]] = None) -> None:
    schedule = [job for job in jobs() if only is None or job.name in only]
    log.info("background worker started: %s", ", ".join(job.name for job in schedule))
    while not stop.is_set():
        now = time.monotonic()
        for job in schedule:
            if stop.is_set():
                break
            if now >= job.next_at:
                run_job(job)
                job.next_at = time.monotonic() + job.every_s
        stop.wait(1.0)
    log.info("background worker stopped")


def run_once(only: Optional[set[str]] = None) -> None:
    for job in jobs():
        if only is None or job.name in only:
            run_job(job)


class InProcessWorker:
    """The development convenience: the worker loop in a daemon thread."""

    def __init__(self) -> None:
        self.stop = threading.Event()
        self.thread = threading.Thread(target=run_forever, args=(self.stop,),
                                       name="os-academy-worker", daemon=True)

    def start(self) -> None:
        self.thread.start()

    def shutdown(self) -> None:
        self.stop.set()
        self.thread.join(timeout=10)
