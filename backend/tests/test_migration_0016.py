# -*- coding: utf-8 -*-
"""Revision 0016: the accounts go, the examinations stay, and a backup comes first.

Every test here builds its own SQLite file in a temporary folder; none of
them touches the suite's database or the developer's.
"""
from __future__ import annotations

import sqlite3
import tempfile
from pathlib import Path

import pytest
from alembic import command
from sqlalchemy import create_engine, inspect, text

from backend.app import database
from backend.app.database import _alembic_config

ACCOUNT_TABLES = {
    "users", "refresh_tokens", "account_tokens", "email_outbox", "platform_progress",
    "audit_log", "courses", "products", "product_courses", "course_waitlist",
    "course_enrollments", "purchases", "installment_plans", "installment_credits",
    "installment_charges", "commerce_events", "payment_amount_slots", "payments",
    "payment_reviews", "test_deposits",
}
KEPT_TABLES = {"exam_questions", "exam_attempts", "exam_responses", "papers", "answers",
               "reveals", "service_status", "alembic_version"}


def _engine(folder: Path, name: str):
    return create_engine(f"sqlite:///{(folder / name).as_posix()}")


def _upgrade(engine, revision: str) -> None:
    with engine.connect() as connection:
        command.upgrade(_alembic_config(connection), revision)
        connection.commit()


def _database_at_0015() -> tuple[Path, object]:
    """A database as the previous release left it, with an account and its work."""
    folder = Path(tempfile.mkdtemp(prefix="os-academy-0016-"))
    engine = _engine(folder, "academy.db")
    _upgrade(engine, "0015")
    with engine.begin() as conn:
        conn.execute(text("""INSERT INTO users (id, site, email, email_display, full_name, role,
            password_hash, is_active, must_change_password, failed_attempts, created_at,
            signup_source, admin_note, approval_status, approval_decided_by, approval_note)
            VALUES (1, 'all', 'learner@os-academy-qa.com', 'learner@os-academy-qa.com', 'L',
            'student', 'argon2-hash', 1, 0, 0, '2026-01-01', 'admin', '', 'approved', '', '')"""))
        conn.execute(text("""INSERT INTO exam_questions (site, qid, level, kind, category,
            difficulty, prompt, passage, options, answer_index, explanation, source, meta,
            is_active, created_at, updated_at) VALUES ('turkish', 'TR-A1-001', 'a1', 'meaning',
            'vocabulary', 'core', 'Merhaba?', '', '["hello", "bye"]', 0, 'Because.', 'w:1', '{}',
            1, '2026-01-01', '2026-01-01')"""))
        conn.execute(text("""INSERT INTO exam_attempts (user_id, site, level, seed, question_ids,
            started_at, status, paper, score, percentage, passed, time_limit_s, pass_mark)
            VALUES (1, 'turkish', 'a1', 7, '[1]', '2026-01-02', 'submitted', '[]', 1, 100, 1,
            2700, 60)"""))
        conn.execute(text("""INSERT INTO papers (user_id, seed, question_ids, created_at, is_active)
            VALUES (1, 9, '[1, 2, 3]', '2026-01-02', 1)"""))
        conn.execute(text("""INSERT INTO service_status (key, ok, last_error, detail) VALUES
            ('email.send', 1, '', '{}'), ('health.cloudflare', 1, '', '{"status": "HEALTHY"}')"""))
    return folder, engine


def test_the_accounts_go_and_the_examinations_stay():
    folder, engine = _database_at_0015()
    _upgrade(engine, "head")

    tables = set(inspect(engine).get_table_names())
    assert tables == KEPT_TABLES
    assert not tables & ACCOUNT_TABLES
    with engine.connect() as conn:
        # The bank is untouched: every question, with its answer key.
        assert conn.execute(text("SELECT qid, answer_index FROM exam_questions")).all() == [
            ("TR-A1-001", 0)]
        # Sittings of accounts that no longer exist are not carried over.
        assert conn.execute(text("SELECT count(*) FROM exam_attempts")).scalar() == 0
        assert conn.execute(text("SELECT count(*) FROM papers")).scalar() == 0
        # Only the Cloudflare check still records its status.
        assert conn.execute(text("SELECT key FROM service_status")).scalars().all() == [
            "health.cloudflare"]
        # Nothing, anywhere, still holds the account's address or password hash.
        dump = "\n".join(sqlite3.connect(folder / "academy.db").iterdump())
        assert "learner@os-academy-qa.com" not in dump and "argon2-hash" not in dump

    columns = {c["name"] for c in inspect(engine).get_columns("exam_attempts")}
    assert "learner_key" in columns and "user_id" not in columns
    for table in ("papers", "answers", "reveals"):
        names = {c["name"] for c in inspect(engine).get_columns(table)}
        assert "learner_key" in names and "user_id" not in names, table
    engine.dispose()


def test_one_live_paper_per_browser_is_still_enforced_by_the_database():
    _, engine = _database_at_0015()
    _upgrade(engine, "head")
    insert = text("""INSERT INTO exam_attempts (learner_key, site, level, seed, question_ids,
        started_at, status, paper, score, percentage, passed, time_limit_s, pass_mark)
        VALUES (:key, 'english', 'a1', 1, '[]', '2026-01-01', :status, '[]', 0, 0, 0, 0, 60)""")
    with engine.begin() as conn:
        conn.execute(insert, {"key": "a" * 64, "status": "in_progress"})
        conn.execute(insert, {"key": "a" * 64, "status": "submitted"})   # finished: fine
        conn.execute(insert, {"key": "b" * 64, "status": "in_progress"})  # another browser: fine
    with pytest.raises(Exception):
        with engine.begin() as conn:
            conn.execute(insert, {"key": "a" * 64, "status": "in_progress"})
    engine.dispose()


def test_it_cannot_be_undone_in_place():
    _, engine = _database_at_0015()
    _upgrade(engine, "head")
    with engine.connect() as connection:
        with pytest.raises(RuntimeError, match="restore the backup"):
            command.downgrade(_alembic_config(connection), "0015")
    engine.dispose()


def test_a_fresh_database_goes_straight_to_the_open_schema():
    folder = Path(tempfile.mkdtemp(prefix="os-academy-fresh-"))
    engine = _engine(folder, "fresh.db")
    _upgrade(engine, "head")
    assert set(inspect(engine).get_table_names()) == KEPT_TABLES
    engine.dispose()


def test_automatic_migration_copies_a_sqlite_file_first(monkeypatch):
    """Development migrates at startup. 0016 cannot be undone in place, so the
    file is copied to backups/ beside it before the upgrade runs."""
    folder, engine = _database_at_0015()
    monkeypatch.setattr(database, "engine", engine)
    before, after = database.migrate()
    assert (before, after) == ("0015", "0016")
    copies = list((folder / "backups").glob("academy-*-before-0016.db"))
    assert len(copies) == 1
    # The copy is the database as it was: the account is still in it.
    old = sqlite3.connect(copies[0])
    try:
        assert old.execute("SELECT email FROM users").fetchall() == [("learner@os-academy-qa.com",)]
        assert old.execute("SELECT version_num FROM alembic_version").fetchone() == ("0015",)
    finally:
        old.close()
    # Nothing to do the second time, so no second copy.
    database.migrate()
    assert len(list((folder / "backups").glob("*.db"))) == 1
    engine.dispose()


def test_a_database_from_before_alembic_still_upgrades(monkeypatch):
    """The oldest databases take the pre-Alembic steps first, then every revision."""
    folder = Path(tempfile.mkdtemp(prefix="os-academy-legacy-"))
    engine = _engine(folder, "old.db")
    with engine.begin() as conn:
        conn.execute(text("""CREATE TABLE users (
            id INTEGER NOT NULL, email VARCHAR(255) NOT NULL, email_display VARCHAR(255) NOT NULL,
            full_name VARCHAR(120) NOT NULL, role VARCHAR(16) NOT NULL, password_hash TEXT NOT NULL,
            is_active BOOLEAN NOT NULL, must_change_password BOOLEAN NOT NULL,
            failed_attempts INTEGER NOT NULL, locked_until DATETIME, created_at DATETIME NOT NULL,
            last_login_at DATETIME, PRIMARY KEY (id))"""))
        conn.execute(text("CREATE UNIQUE INDEX ix_users_email ON users (email)"))
        conn.execute(text("""INSERT INTO users VALUES (1, 'old@algopath-qa.com', 'Old', 'Old',
            'admin', 'hash', 1, 0, 0, NULL, '2026-01-01 00:00:00', NULL)"""))
    monkeypatch.setattr(database, "engine", engine)
    _, after = database.migrate()
    assert after == "0016"
    assert set(inspect(engine).get_table_names()) == KEPT_TABLES
    assert list((folder / "backups").glob("*.db")), "the database must be copied before it is changed"
    engine.dispose()
