# -*- coding: utf-8 -*-
"""Schema upgrades for databases created before Alembic, and the SQLite backup.

Historical. The steps below bring a database from before migrations existed to
the baseline revision (0001); the Alembic revisions then take it the rest of
the way, and revision 0016 removes the accounts these steps describe. They are
kept so that such a database can still be upgraded, never to bring accounts
back. `backup_sqlite` is what database.migrate() uses before every upgrade.

`Base.metadata.create_all` creates missing tables but never changes existing
ones, so changes to existing tables are applied here, once, at startup.

1. Accounts per site. AIGoPath, TurkishPath and KurdishPath each have their
   own accounts. Every account that existed before belonged to AIGoPath, so
   it moves to the programming site unchanged: same id, email, password hash
   and sessions. Emails become unique per site instead of globally, and the
   audit log records which site each entry belongs to.

2. Academy-wide administrators. An administrator is no longer an account of
   one site: one account and one password open every site and manage every
   site's accounts. Existing administrators move to the "all" site, keeping
   their id, email, password hash and sessions. An administrator whose
   address is also used by another account is left on its own site and
   logged, because moving it would make a sign-in ambiguous; resolve it by
   renaming the other account and promoting from the accounts console.

3. The examination paper snapshot. `exam_attempts` gains a `paper` column
   holding the questions exactly as they were sat, so an administrator
   correcting the bank afterwards cannot change what an old result says.
   Attempts sat before the column existed keep an empty snapshot and are
   still read from the live bank.

Before a SQLite database is changed, it is copied with SQLite's online backup
API into a `backups/` folder next to the database file, so the previous state
can always be restored.
"""
from __future__ import annotations

import datetime as dt
import logging
import sqlite3
from pathlib import Path
from typing import Optional

from sqlalchemy import inspect, text
from sqlalchemy.engine import Engine

log = logging.getLogger("os_academy.migrations")


def _sqlite_file(engine: Engine) -> Optional[Path]:
    if engine.url.get_backend_name() != "sqlite":
        return None
    database = engine.url.database
    if not database or database == ":memory:":
        return None
    return Path(database)


def backup_sqlite(engine: Engine, label: str) -> Optional[Path]:
    """Copy a SQLite database file to backups/ beside it. Returns the copy's path."""
    source = _sqlite_file(engine)
    if source is None or not source.exists():
        return None
    folder = source.parent / "backups"
    folder.mkdir(parents=True, exist_ok=True)
    target = folder / f"{source.stem}-{dt.datetime.now():%Y%m%d-%H%M%S}-{label}.db"
    src = sqlite3.connect(source)
    dst = sqlite3.connect(target)
    try:
        src.backup(dst)
    finally:
        dst.close()
        src.close()
    return target


def _site_bound_admins(conn) -> list[tuple[int, str]]:
    """Administrators still tied to one site, oldest first."""
    return [(row[0], row[1]) for row in conn.execute(text(
        "SELECT id, email FROM users WHERE role = 'admin' AND site <> 'all' "
        "ORDER BY created_at, id")).all()]


def _exam_paper_column(engine: Engine) -> None:
    """Step 3: give exam_attempts its paper snapshot.

    Attempts sat before this column existed keep an empty snapshot and are
    still rendered from the live bank, exactly as they were. Only papers sat
    from now on are frozen at submission.

    Separate from the main upgrade below because it neither needs a backup nor
    touches a row: adding a nullable JSON column to SQLite is a metadata-only
    change, and running it on every start is how a database that skipped a
    release still catches up.
    """
    inspector = inspect(engine)
    if "exam_attempts" not in set(inspector.get_table_names()):
        return  # create_all will build it with the column already present
    columns = {column["name"] for column in inspector.get_columns("exam_attempts")}
    if "paper" in columns:
        return
    with engine.begin() as conn:
        conn.execute(text("ALTER TABLE exam_attempts ADD COLUMN paper JSON"))
    log.warning("exam_attempts gained its paper snapshot; papers sat from now on "
                "are frozen at submission.")


def upgrade(engine: Engine) -> None:
    inspector = inspect(engine)
    tables = set(inspector.get_table_names())
    _exam_paper_column(engine)
    if "users" not in tables:
        return  # a new database: create_all builds the current schema

    user_columns = {column["name"] for column in inspector.get_columns("users")}
    audit_columns = ({column["name"] for column in inspector.get_columns("audit_log")}
                     if "audit_log" in tables else {"site"})
    needs_sites = "site" not in user_columns or "site" not in audit_columns
    with engine.connect() as conn:
        # Only administrators that *can* be promoted count as work to do: one
        # whose address another account also uses is left where it is, and
        # must not make every startup back up and log the same refusal.
        promotable = (
            "SELECT 1 FROM users u WHERE u.role = 'admin' AND u.site <> 'all' "
            "AND NOT EXISTS (SELECT 1 FROM users o WHERE o.email = u.email AND o.id <> u.id) "
            "LIMIT 1"
            if "site" in user_columns else
            "SELECT 1 FROM users WHERE role = 'admin' LIMIT 1")
        needs_admins = bool(conn.execute(text(promotable)).first())
    if not needs_sites and not needs_admins:
        return

    label = "before-site-accounts" if needs_sites else "before-global-admins"
    backup = backup_sqlite(engine, label)
    log.warning("Upgrading the database to %s%s.",
                "per-site accounts" if needs_sites else "academy-wide administrators",
                f"; the previous database was copied to {backup}" if backup else "")

    user_indexes = {index["name"] for index in inspector.get_indexes("users")}
    with engine.begin() as conn:
        if "site" not in user_columns:
            conn.execute(text(
                "ALTER TABLE users ADD COLUMN site VARCHAR(16) NOT NULL DEFAULT 'programming'"))
            # The email was unique across the whole database; now it is unique per site.
            if "ix_users_email" in user_indexes:
                conn.execute(text("DROP INDEX ix_users_email"))
            conn.execute(text("CREATE INDEX ix_users_email ON users (email)"))
            conn.execute(text("CREATE INDEX ix_users_site ON users (site)"))
            conn.execute(text("CREATE UNIQUE INDEX uq_users_site_email ON users (site, email)"))
        if "audit_log" in tables and "site" not in audit_columns:
            conn.execute(text(
                "ALTER TABLE audit_log ADD COLUMN site VARCHAR(16) NOT NULL DEFAULT 'programming'"))
            conn.execute(text("CREATE INDEX ix_audit_log_site ON audit_log (site)"))

        # Administrators become academy-wide. An address that another account
        # already uses is left alone: one address must mean one account on
        # any site an administrator can sign in from, which is all of them.
        promoted = set()
        for user_id, email in _site_bound_admins(conn):
            shared = conn.execute(text(
                "SELECT site FROM users WHERE email = :email AND id <> :id"),
                {"email": email, "id": user_id}).all()
            if shared or email in promoted:
                log.warning(
                    "Administrator %s stays on its own site: the address is also used by "
                    "%s. Rename that account, then promote this one from the accounts page.",
                    email, ", ".join(row[0] for row in shared) or "another administrator")
                continue
            promoted.add(email)
            conn.execute(text("UPDATE users SET site = 'all' WHERE id = :id"), {"id": user_id})
        if promoted:
            log.warning("%d administrator account(s) now open every site.", len(promoted))
