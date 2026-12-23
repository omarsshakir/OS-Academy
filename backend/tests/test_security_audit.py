# -*- coding: utf-8 -*-
"""Regressions for what the pre-production audits found."""
from __future__ import annotations

from backend.app.database import SessionLocal
from backend.app.health import record_status
from backend.app.models import ServiceStatus


def test_jobs_recording_their_status_at_once_do_not_collide(client, caplog):
    """Found by the exam load test on PostgreSQL: processes recording a check
    together on a fresh database each found no status row, each inserted one,
    and all but one failed on the primary key — an ERROR with a traceback in
    the log, and a lost status write."""
    import logging
    import secrets
    import threading

    caplog.set_level(logging.ERROR)
    for _ in range(25):
        key = f"race.{secrets.token_hex(4)}"
        start = threading.Barrier(6)

        def record():
            start.wait()
            record_status(key, True)

        threads = [threading.Thread(target=record) for _ in range(6)]
        for t in threads:
            t.start()
        for t in threads:
            t.join()
        with SessionLocal() as db:
            assert db.get(ServiceStatus, key).ok
    assert "could not record the status" not in caplog.text


# --------------------------------------------------------------------------
# production refuses documentation placeholders
# --------------------------------------------------------------------------
def _production_settings(values: dict) -> str:
    """Build Settings in a clean production-mode process with exactly these values."""
    import os
    import subprocess
    import sys
    from pathlib import Path

    env = {k: v for k, v in os.environ.items()
           if not k.startswith(("ALGOPATH_", "PAYMENT", "OKX_", "OS_ACADEMY_"))
           and k not in ("SECRET_KEY", "DATABASE_URL")}
    env.update(values)
    # The settings are built when the module is imported, so the import is the test.
    code = ("import sys; sys.path.insert(0, '.')\n"
            "try:\n    import backend.app.config; print('ACCEPTED')\n"
            "except RuntimeError as e:\n    print('REFUSED', e)\n")
    root = Path(__file__).resolve().parents[2]
    return subprocess.run([sys.executable, "-c", code], cwd=root, env=env,
                          capture_output=True, text=True).stdout


def _template_values() -> dict:
    from pathlib import Path
    values = {}
    template = Path(__file__).resolve().parents[2] / "deploy" / "os-academy.env.template"
    for line in template.read_text(encoding="utf-8").splitlines():
        if line.strip() and not line.lstrip().startswith("#") and "=" in line:
            key, _, value = line.partition("=")
            values[key.strip()] = value.strip().strip("'").strip('"')
    return values


def test_production_refuses_to_start_on_the_unfilled_template():
    """The database password is still YOUR_DATABASE_PASSWORD: refused, by name."""
    values = _template_values()
    assert values["ALGOPATH_ENV"] == "production"
    out = _production_settings(values)
    assert out.startswith("REFUSED"), out
    assert "DATABASE_URL" in out
    assert "YOUR_DATABASE_PASSWORD" not in out   # names only, never the value


def test_the_template_carries_the_production_domain_and_no_account_settings():
    """The domain is configuration, not a secret, and it is already set. And
    nothing in it belongs to the accounts that no longer exist."""
    values = _template_values()
    assert values["ALGOPATH_PUBLIC_URL"].startswith("https://"), values["ALGOPATH_PUBLIC_URL"]
    assert "YOUR_" not in values["ALGOPATH_PUBLIC_URL"]
    for gone in ("SECRET_KEY", "ALGOPATH_SMTP_HOST", "ALGOPATH_SMTP_PASSWORD",
                 "ALGOPATH_EMAIL_FROM", "ALGOPATH_COOKIE_SECURE"):
        assert gone not in values, gone


def test_production_refuses_sqlite_and_plain_http():
    out = _production_settings({"ALGOPATH_ENV": "production", "ALGOPATH_DOTENV": "0",
                                "DATABASE_URL": "sqlite:///somewhere.db",
                                "ALGOPATH_PUBLIC_URL": "http://academy.omar.dev"})
    assert out.startswith("REFUSED"), out
    assert "SQLite" in out and "https://" in out


def test_a_filled_in_production_environment_starts():
    """Real values only. No signing key or mail server is needed any more."""
    values = {k: ("" if "YOUR_" in v else v) for k, v in _template_values().items()}
    values.update({"DATABASE_URL": "postgresql+psycopg2://os_academy:test-only-not-a-secret@127.0.0.1:5432/os_academy",
                   "ALGOPATH_PUBLIC_URL": "https://academy.omar.dev"})
    assert _production_settings(values).strip() == "ACCEPTED"


def test_production_serves_no_api_documentation_unless_asked():
    code = ("import sys; sys.path.insert(0, '.')\n"
            "from backend.app.config import settings; print(settings.API_DOCS)\n")
    import os
    import subprocess
    import sys
    from pathlib import Path
    env = {k: v for k, v in os.environ.items() if not k.startswith("ALGOPATH_")}
    env.update({"ALGOPATH_ENV": "production", "ALGOPATH_DOTENV": "0",
                "DATABASE_URL": "postgresql+psycopg2://x:y@127.0.0.1:5432/os_academy"})
    root = Path(__file__).resolve().parents[2]
    out = subprocess.run([sys.executable, "-c", code], cwd=root, env=env,
                         capture_output=True, text=True).stdout.strip()
    assert out == "False"
