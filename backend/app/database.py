# -*- coding: utf-8 -*-
"""Engine, session factory and schema creation."""
from __future__ import annotations

import logging
from collections.abc import Iterator
from pathlib import Path
from typing import Optional

from sqlalchemy import create_engine, event
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session, sessionmaker

from .config import settings
from .models import Base  # noqa: F401  (registers the tables)

log = logging.getLogger("os_academy.database")

def _engine_options() -> dict:
    if settings.is_sqlite:
        return {
            "connect_args": {
                # FastAPI runs handlers on a threadpool, so the connection must
                # be usable from a thread other than the one that created it.
                "check_same_thread": False,
                # Wait for a lock rather than failing at once. SQLite has one
                # writer at a time; without this, two students saving an answer
                # in the same millisecond get "database is locked".
                "timeout": settings.SQLITE_BUSY_TIMEOUT_MS / 1000,
            },
            # The same pool size as PostgreSQL, so the admission limit in
            # concurrency.py holds for both engines.
            "pool_size": settings.DB_POOL_SIZE,
            "max_overflow": settings.DB_MAX_OVERFLOW,
            "pool_timeout": settings.DB_POOL_TIMEOUT_S,
            "pool_pre_ping": True,
        }
    # PostgreSQL. Each worker process keeps its own pool; size it so that
    # workers x (pool_size + max_overflow) fits the server's max_connections.
    return {
        "pool_size": settings.DB_POOL_SIZE,
        "max_overflow": settings.DB_MAX_OVERFLOW,
        "pool_timeout": settings.DB_POOL_TIMEOUT_S,
        # Recycle before a load balancer or the server drops an idle socket.
        "pool_recycle": settings.DB_POOL_RECYCLE_S,
        "pool_pre_ping": True,
        # Every session in UTC. PostgreSQL returns timestamptz values in the
        # session's time zone, which otherwise defaults to the server's — so the
        # same API would answer "+03:00" or "+00:00" depending on which machine
        # hosts the database. The API promises UTC; this makes it so.
        "connect_args": {"options": "-c timezone=UTC"},
    }


engine = create_engine(settings.DATABASE_URL, future=True, **_engine_options())


@event.listens_for(Engine, "connect")
def _sqlite_pragmas(dbapi_connection, _record):
    """SQLite ignores foreign keys unless asked, which would quietly defeat
    every ondelete="CASCADE" in the schema. WAL keeps reads from blocking
    on writes, which matters while a class is sitting an exam at once."""
    if settings.is_sqlite:
        cur = dbapi_connection.cursor()
        cur.execute("PRAGMA foreign_keys=ON")
        cur.execute("PRAGMA journal_mode=WAL")
        cur.execute("PRAGMA synchronous=NORMAL")
        cur.execute(f"PRAGMA busy_timeout={int(settings.SQLITE_BUSY_TIMEOUT_MS)}")
        cur.close()


SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False,
                            expire_on_commit=False, class_=Session)


# ---------------------------------------------------------------------------
# schema
# ---------------------------------------------------------------------------
ALEMBIC_INI = Path(__file__).resolve().parent.parent / "alembic.ini"


def _alembic_config(connection=None):
    from alembic.config import Config

    config = Config(str(ALEMBIC_INI))
    if connection is not None:
        config.attributes["connection"] = connection
    return config


def schema_status() -> tuple[Optional[str], str]:
    """(revision the database is at, revision the code expects)."""
    from alembic.runtime.migration import MigrationContext
    from alembic.script import ScriptDirectory

    head = ScriptDirectory.from_config(_alembic_config()).get_current_head()
    with engine.connect() as connection:
        current = MigrationContext.configure(connection).get_current_revision()
    return current, head


def migrate(*, backup: bool = True) -> tuple[Optional[str], str]:
    """Bring the database to the newest revision. Returns (before, after).

    A SQLite file that has revisions to apply is copied first, with SQLite's
    online backup API, to a `backups/` folder beside it: some revisions cannot
    be undone in place (0016 removed the account tables), so the copy is the
    way back. `manage.py migrate` takes its own backup, of either engine, and
    passes backup=False. A new, empty database has nothing to protect.

    A database that predates Alembic is first brought to the baseline shape by
    the pre-Alembic steps in migrations.py; the baseline revision then creates
    any tables it never had.
    """
    from alembic import command
    from sqlalchemy import inspect

    from .migrations import backup_sqlite, upgrade as legacy_upgrade

    tables = set(inspect(engine).get_table_names())
    if "users" in tables and "alembic_version" not in tables:
        legacy_upgrade(engine)

    before, head = schema_status()
    if backup and before != head and tables:
        copy = backup_sqlite(engine, f"before-{head}")
        if copy is not None:
            log.warning("Upgrading the database from %s to %s; the previous database was "
                        "copied to %s", before or "no revision", head, copy)
    with engine.connect() as connection:
        command.upgrade(_alembic_config(connection), "head")
        connection.commit()
    after, _ = schema_status()
    return before, after


def create_all() -> None:
    """Make sure the schema is current before the application uses it.

    Development and tests migrate automatically, so a fresh checkout just runs.
    Production does not: several workers starting at once must not race each
    other through a schema change, and a change to a live database should be a
    deliberate, backed-up step — `python backend/manage.py migrate`. So in
    production this only checks, and refuses to start on an out-of-date schema
    rather than running against one.
    """
    if settings.is_production and not settings.AUTO_MIGRATE:
        current, head = schema_status()
        if current != head:
            raise RuntimeError(
                f"The database schema is at {current or 'no revision'}, the code expects "
                f"{head}. Run `python backend/manage.py migrate` (it backs up first), "
                "then start the server.")
        return
    migrate()


def get_db() -> Iterator[Session]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
