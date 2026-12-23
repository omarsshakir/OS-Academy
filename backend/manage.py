# -*- coding: utf-8 -*-
"""Look after the OS Academy database from the command line.

OS Academy has no accounts: every course and examination is open to every
visitor. What is left to manage is the database itself.

    python backend/manage.py migrate            back up, then upgrade the schema
    python backend/manage.py db-status          the schema revision, and whether it is current
    python backend/manage.py health [--probe]   application, database and Cloudflare Workers
    python backend/manage.py prune-attempts --days 365
                                                delete anonymous sittings older than that

The language examination banks are loaded with `python backend/seed_exams.py`.
"""
from __future__ import annotations

import argparse
import datetime as dt
import sys
from pathlib import Path
from typing import Optional

BACKEND_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BACKEND_DIR.parent))

from backend.app.database import migrate, schema_status         # noqa: E402


def _database_is_empty() -> bool:
    """True when the database has no tables at all — not even pre-Alembic ones."""
    from sqlalchemy import inspect

    from backend.app.database import engine
    return not inspect(engine).get_table_names()


def _migrate(*, skip_backup: bool) -> int:
    """Back up, then upgrade. The deliberate, production path for schema changes."""
    current, head = schema_status()
    if current == head:
        print(f"Already at {head}. Nothing to do.")
        return 0
    if skip_backup:
        print("Skipping the backup, as asked.")
    elif _database_is_empty():
        # A first installation: there is nothing to protect, and a dump of an
        # empty database has no table data for the backup check to verify.
        print("The database is empty (a first installation): nothing to back up.")
    else:
        from backend.backup import BackupError, create as create_backup
        try:
            path = create_backup(label=f"before-{head}")
        except BackupError as error:
            print(f"Not migrated: the pre-migration backup failed: {error}", file=sys.stderr)
            print("Fix that, or take a snapshot another way and pass --no-backup.",
                  file=sys.stderr)
            return 1
        print(f"Backed up to {path}")
    # The backup above covers SQLite and PostgreSQL alike, so the automatic
    # SQLite copy that migrate() otherwise makes is not needed as well.
    before, after = migrate(backup=False)
    print(f"Schema upgraded: {before or 'none'} -> {after}")
    return 0


def _health(probe: bool) -> int:
    from backend.app import health

    if probe:
        health.probe_cloudflare()
    result = health.report()
    print(f"\n  overall: {result['overall']}\n")
    for c in result["components"]:
        print(f"  {c['name']:12} {c['status']:15} {c['summary']}")
    print("\n  signals:")
    for name, value in result["signals"].items():
        print(f"    {name:52} {value}")
    for alert in result["alerts"]:
        print(f"  ALERT: {alert}")
    return {"HEALTHY": 0, "NOT_CONFIGURED": 0, "DEGRADED": 1}.get(result["overall"], 2)


def prune_attempts(days: int) -> tuple[int, int]:
    """Delete finished sittings older than `days`. Returns (attempts, papers).

    Every sitting is anonymous, so nobody can ask for theirs to be removed;
    this keeps the tables from growing without end. A language attempt still
    in progress is left alone, and so is each browser's current Exam Hall
    paper: only finished work goes. Responses, answers and reveals go with
    their sitting (ON DELETE CASCADE).
    """
    from sqlalchemy import delete

    from backend.app.database import SessionLocal, create_all
    from backend.app.models import ExamAttempt, Paper, utcnow

    create_all()
    cutoff = utcnow() - dt.timedelta(days=days)
    with SessionLocal() as db:
        attempts = db.execute(delete(ExamAttempt).where(
            ExamAttempt.started_at < cutoff, ExamAttempt.status != "in_progress")).rowcount
        papers = db.execute(delete(Paper).where(
            Paper.created_at < cutoff, Paper.is_active.is_(False))).rowcount
        db.commit()
    return attempts or 0, papers or 0


def main(argv: Optional[list[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="Look after the OS Academy database.")
    commands = parser.add_subparsers(dest="command", required=True)

    migration = commands.add_parser(
        "migrate", help="back up the database, then upgrade its schema to the newest revision")
    migration.add_argument(
        "--no-backup", action="store_true",
        help="skip the backup (only when the host has already snapshotted the database)")
    commands.add_parser("db-status", help="show the schema revision the database is at")
    health = commands.add_parser(
        "health", help="application, database and Cloudflare health "
                       "(exit 1 degraded, 2 unavailable)")
    health.add_argument("--probe", action="store_true",
                        help="also ask the Cloudflare Workers now whether they accept the domain")
    prune = commands.add_parser(
        "prune-attempts", help="delete finished anonymous exam sittings older than --days")
    prune.add_argument("--days", type=int, required=True,
                       help="keep this many days of sittings (at least 1)")

    args = parser.parse_args(argv)

    # Schema commands run before anything touches a table, and never go
    # through create_all(): in production that only checks, and refuses.
    if args.command == "db-status":
        current, head = schema_status()
        state = "up to date" if current == head else "NEEDS `manage.py migrate`"
        print(f"database revision: {current or 'none'}   code expects: {head}   ({state})")
        return 0 if current == head else 2
    if args.command == "migrate":
        return _migrate(skip_backup=args.no_backup)
    if args.command == "health":
        return _health(args.probe)
    if args.command == "prune-attempts":
        if args.days < 1:
            print("Not done: --days must be at least 1.", file=sys.stderr)
            return 1
        attempts, papers = prune_attempts(args.days)
        print(f"Deleted {attempts} language exam attempt(s) and {papers} Exam Hall paper(s) "
              f"older than {args.days} day(s).")
        return 0
    return 1


if __name__ == "__main__":
    sys.exit(main())
