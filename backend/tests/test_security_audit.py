# -*- coding: utf-8 -*-
"""Regressions for what the final pre-production audit found."""
from __future__ import annotations

import statistics
import time

import pytest
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

from .test_api import client  # noqa: F401  (points the application at the throwaway database first)

from backend.app.background import record_status  # noqa: E402
from backend.app.database import SessionLocal  # noqa: E402
from backend.app.models import ServiceStatus, User  # noqa: E402
from backend.app.security import DUMMY_PASSWORD_HASH, hash_password  # noqa: E402


def test_the_unknown_address_hash_does_real_work():
    """The placeholder used for unknown addresses was malformed, so argon2
    refused it without hashing anything: 0 ms against 40 ms for a wrong
    password, which told anyone timing sign-ins which addresses have accounts."""
    hasher = PasswordHasher()
    assert not hasher.check_needs_rehash(DUMMY_PASSWORD_HASH)   # same parameters as real accounts
    with pytest.raises(VerifyMismatchError):                     # a real comparison, not a parse error
        hasher.verify(DUMMY_PASSWORD_HASH, "any password at all")


def test_an_unknown_address_costs_as_much_as_a_wrong_password(client):  # noqa: F811
    email = "timing.probe@audit-qa.com"
    with SessionLocal() as db:
        if db.query(User).filter_by(site="english", email=email).first() is None:
            db.add(User(site="english", email=email, email_display=email, role="student",
                        password_hash=hash_password("Timing-Probe-Pass-7#")))
            db.commit()

    def attempt_ms(address: str) -> float:
        start = time.perf_counter()
        r = client.post("/api/english/auth/login", json={"email": address, "password": "Not-The-Password-1#"},
                        headers={"Origin": "http://testserver"})
        elapsed = time.perf_counter() - start
        assert r.status_code == 401 and r.json()["detail"] == "Incorrect email or password."
        return elapsed * 1000

    # Alternate the two, so a busy machine slows both alike.
    known, unknown = [], []
    for _ in range(7):
        known.append(attempt_ms(email))
        unknown.append(attempt_ms("nobody.here@audit-qa.com"))
    wrong_password, unknown_address = statistics.median(known), statistics.median(unknown)
    with SessionLocal() as db:   # five wrong passwords must not leave the probe account half-locked
        db.query(User).filter_by(site="english", email=email).update({"failed_attempts": 0})
        db.commit()
    assert unknown_address > wrong_password * 0.5, (unknown_address, wrong_password)


def test_jobs_recording_their_status_at_once_do_not_collide(client, caplog):  # noqa: F811
    """Found by the exam load test on PostgreSQL: background workers starting
    together on a fresh database each found no status row for a job, each
    inserted one, and all but one failed on the primary key — an ERROR with a
    traceback in the log, and a lost status write."""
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
    """Found while preparing deployment: SECRET_KEY=YOUR_SECRET_KEY_48_RANDOM_CHARACTERS,
    as printed in the README, was long enough to be accepted — every session
    would have been signed with a key anyone could read."""
    values = _template_values()
    assert values["ALGOPATH_ENV"] == "production" and values["PAYMENTS_ENABLED"] == "false"
    out = _production_settings(values)
    assert out.startswith("REFUSED"), out
    # Every value that is still a placeholder must be named. ALGOPATH_PUBLIC_URL
    # is not among them: the production domain is set in the template, so it is
    # a real value rather than something waiting to be filled in.
    for name in ("SECRET_KEY", "DATABASE_URL", "ALGOPATH_SMTP_PASSWORD",
                 "OKX_API_KEY", "OKX_API_SECRET", "PAYMENT_RECEIVING_ADDRESS"):
        assert name in out, name
    assert "YOUR_DATABASE_PASSWORD" not in out and "YOUR_API_SECRET" not in out   # names only


def test_the_template_carries_the_production_domain():
    """The domain is configuration, not a secret, and it is already set.

    A template that still said YOUR_DOMAIN would refuse to start for a reason
    that has nothing to do with safety, and would invite someone to paste a
    guess into the one field the sign-in origin check is compared against.
    """
    values = _template_values()
    assert values["ALGOPATH_PUBLIC_URL"] == "https://os-academy.shop", values["ALGOPATH_PUBLIC_URL"]
    assert "YOUR_" not in values["ALGOPATH_PUBLIC_URL"]
    assert "os-academy.shop" in values["ALGOPATH_EMAIL_FROM"]
    # And nothing secret was ever written into the template.
    for name in ("SECRET_KEY", "OKX_API_KEY", "OKX_API_SECRET", "OKX_API_PASSPHRASE",
                 "PAYMENT_RECEIVING_ADDRESS"):
        assert values[name].startswith("YOUR_") or not values[name], f"{name} holds a real value"


def test_the_old_readme_secret_key_example_is_refused():
    values = {"ALGOPATH_ENV": "production", "ALGOPATH_DOTENV": "0",
              "SECRET_KEY": "YOUR_SECRET_KEY_48_RANDOM_CHARACTERS",
              "DATABASE_URL": "postgresql+psycopg2://os_academy:test-only-not-a-secret@127.0.0.1:5432/os_academy"}
    out = _production_settings(values)
    assert out.startswith("REFUSED") and "SECRET_KEY" in out, out


def test_a_filled_in_production_environment_starts():
    """Real values, with SMTP and OKX simply left empty until they are known."""
    values = {k: ("" if "YOUR_" in v else v) for k, v in _template_values().items()}
    values.update({"SECRET_KEY": "test-only-not-a-secret-" + "x" * 24,
                   "DATABASE_URL": "postgresql+psycopg2://os_academy:test-only-not-a-secret@127.0.0.1:5432/os_academy",
                   "ALGOPATH_PUBLIC_URL": "https://academy.omar.dev"})
    assert _production_settings(values).strip() == "ACCEPTED"
