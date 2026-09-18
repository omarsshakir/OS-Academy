# -*- coding: utf-8 -*-
"""Alembic environment for OS Academy.

Two ways in:

* From the application (`backend/app/database.py`, `manage.py migrate`), which
  passes its own open connection in `config.attributes["connection"]`. The
  migration then runs on exactly the engine the server uses.
* From the `alembic` command line, which builds an engine from the same
  settings the server reads.

SQLite needs two things PostgreSQL does not:

* `render_as_batch=True`, because SQLite cannot ALTER most things in place;
  Alembic rebuilds the table instead.
* Foreign keys switched OFF for the duration. A batch rebuild drops the old
  table, and with foreign keys on, `ON DELETE CASCADE` would delete every
  child row as it goes — rebuilding exam_attempts would empty exam_responses.
  The pragma cannot change inside a transaction, so it is set on the
  connection before the migration transaction begins, and restored after.
"""
from __future__ import annotations

from alembic import context
from sqlalchemy import create_engine, pool

from backend.app.config import settings
from backend.app.models import Base

config = context.config
target_metadata = Base.metadata


def _configure(connection) -> None:
    context.configure(
        connection=connection,
        target_metadata=target_metadata,
        render_as_batch=connection.dialect.name == "sqlite",
        compare_type=True,
        compare_server_default=False,
    )


def _run(connection) -> None:
    sqlite = connection.dialect.name == "sqlite"
    if sqlite:
        connection.exec_driver_sql("PRAGMA foreign_keys=OFF")
    try:
        _configure(connection)
        with context.begin_transaction():
            context.run_migrations()
    finally:
        if sqlite:
            # Commit whatever the migration left open before touching the
            # pragma, which SQLite ignores inside a transaction.
            if connection.in_transaction():
                connection.commit()
            connection.exec_driver_sql("PRAGMA foreign_keys=ON")


def run_migrations_offline() -> None:
    context.configure(
        url=settings.DATABASE_URL,
        target_metadata=target_metadata,
        literal_binds=True,
        render_as_batch=settings.is_sqlite,
    )
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    connection = config.attributes.get("connection")
    if connection is not None:
        _run(connection)
        return
    engine = create_engine(settings.DATABASE_URL, poolclass=pool.NullPool, future=True)
    with engine.connect() as connection:
        _run(connection)
        connection.commit()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
