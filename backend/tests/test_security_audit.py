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
