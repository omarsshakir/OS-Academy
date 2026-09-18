# -*- coding: utf-8 -*-
"""Back up and restore the OS Academy database.

    python backend/backup.py create [--label nightly]    take a verified backup
    python backend/backup.py list                        show backups, newest first
    python backend/backup.py prune                       apply the retention policy
    python backend/backup.py restore FILE --into URL     restore into a database

What a backup is, per engine:

* PostgreSQL — `pg_dump --format=custom`, verified by reading its table of
  contents back with `pg_restore --list`. Restored with `pg_restore` into an
  EMPTY database, never over the live one (see restore below).
* SQLite — SQLite's online backup API (a consistent copy even while the
  server is writing), verified with `PRAGMA integrity_check`.

This is the logical, application-level layer. Production PostgreSQL should also
have the host's own continuous protection — a managed service's automated
snapshots and point-in-time recovery, or WAL archiving on a self-hosted server.
A nightly dump alone can lose up to a day. documentation/DEPLOYMENT.md sets out
both layers and the restore drill.

Passwords never appear on a command line (where any user of the machine could
read them from the process list): they are handed to pg_dump / pg_restore
through the PGPASSWORD environment variable of the child process only.

Configuration:

    ALGOPATH_BACKUP_DIR    where backups go         (default: backend/backups)
    ALGOPATH_BACKUP_KEEP   how many to keep         (default: 14)
    ALGOPATH_PG_DUMP       path to pg_dump          (default: from PATH)
    ALGOPATH_PG_RESTORE    path to pg_restore       (default: from PATH)
    ALGOPATH_PSQL          path to psql             (default: from PATH)
"""
from __future__ import annotations

import argparse
import datetime as dt
import os
import shutil
import sqlite3
import subprocess
import sys
from pathlib import Path
from typing import Optional

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from sqlalchemy.engine import make_url                     # noqa: E402

from backend.app.config import BACKEND_DIR, settings       # noqa: E402

BACKUP_DIR = Path(os.environ.get("ALGOPATH_BACKUP_DIR", str(BACKEND_DIR / "backups")))
KEEP = int(os.environ.get("ALGOPATH_BACKUP_KEEP", "14"))
PREFIX = "os-academy-"


class BackupError(RuntimeError):
    pass


def _tool(env_name: str, default: str) -> str:
    path = os.environ.get(env_name) or shutil.which(default)
    if not path:
        raise BackupError(
            f"{default} was not found. Install the PostgreSQL client tools, or set "
            f"{env_name} to its full path.")
    return path


def _pg_args(url: str) -> tuple[list[str], dict]:
    """Connection arguments for the pg_* tools, with the password kept off argv."""
    u = make_url(url)
    args = ["--host", u.host or "localhost", "--port", str(u.port or 5432),
            "--username", u.username or "postgres", "--dbname", u.database or ""]
    env = dict(os.environ)
    if u.password:
        env["PGPASSWORD"] = u.password
    return args, env


def create(label: str = "manual", url: Optional[str] = None) -> Path:
    """Take a backup and verify it. Returns its path."""
    url = url or settings.DATABASE_URL
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    stamp = dt.datetime.now().strftime("%Y%m%d-%H%M%S")

    if url.startswith("sqlite"):
        source = Path(make_url(url).database or "")
        if not source.exists():
            raise BackupError(f"No SQLite database at {source}.")
        target = BACKUP_DIR / f"{PREFIX}{stamp}-{label}.db"
        src, dst = sqlite3.connect(source), sqlite3.connect(target)
        try:
            src.backup(dst)
            ok = dst.execute("PRAGMA integrity_check").fetchone()[0]
        finally:
            src.close()
            dst.close()
        if ok != "ok":
            target.unlink(missing_ok=True)
            raise BackupError(f"The backup failed its integrity check: {ok}")
        return target

    target = BACKUP_DIR / f"{PREFIX}{stamp}-{label}.dump"
    args, env = _pg_args(url)
    dump = subprocess.run(
        [_tool("ALGOPATH_PG_DUMP", "pg_dump"), "--format=custom", "--no-owner",
         "--no-privileges", "--file", str(target), *args],
        env=env, capture_output=True, text=True)
    if dump.returncode != 0:
        target.unlink(missing_ok=True)
        raise BackupError(f"pg_dump failed: {dump.stderr.strip()[:500]}")
    check = subprocess.run(
        [_tool("ALGOPATH_PG_RESTORE", "pg_restore"), "--list", str(target)],
        capture_output=True, text=True)
    if check.returncode != 0 or "TABLE DATA" not in check.stdout:
        raise BackupError("The dump was written but could not be read back.")
    return target


def verify(path: Path) -> str:
    """Read a backup back without restoring it. Returns what was found; raises
    BackupError if the file cannot be read as a complete backup."""
    if path.suffix == ".db":
        con = sqlite3.connect(f"file:{path.as_posix()}?mode=ro", uri=True)
        try:
            ok = con.execute("PRAGMA integrity_check").fetchone()[0]
            tables = con.execute("SELECT count(*) FROM sqlite_master WHERE type='table'").fetchone()[0]
        finally:
            con.close()
        if ok != "ok":
            raise BackupError(f"{path.name} fails its integrity check: {ok}")
        return f"SQLite backup, integrity ok, {tables} tables"
    check = subprocess.run([_tool("ALGOPATH_PG_RESTORE", "pg_restore"), "--list", str(path)],
                           capture_output=True, text=True)
    if check.returncode != 0 or "TABLE DATA" not in check.stdout:
        raise BackupError(f"{path.name} could not be read back by pg_restore.")
    return f"PostgreSQL dump, {check.stdout.count('TABLE DATA')} tables of data"


def backups() -> list[Path]:
    if not BACKUP_DIR.exists():
        return []
    files = [p for p in BACKUP_DIR.iterdir()
             if p.name.startswith(PREFIX) and p.suffix in (".db", ".dump")]
    return sorted(files, key=lambda p: p.stat().st_mtime, reverse=True)


def prune(keep: int = KEEP) -> list[Path]:
    """Delete all but the newest `keep` backups. Returns what was removed.

    Only files this tool wrote (os-academy-*.db / .dump) are ever touched, so
    older hand-made copies in the same folder are left alone.
    """
    removed = backups()[keep:]
    for path in removed:
        path.unlink()
    return removed


def restore(file: Path, into: str) -> None:
    """Restore a backup into a database — never over the running one.

    For PostgreSQL the target must exist and be EMPTY; restoring over live data
    is refused, because a half-finished restore on top of a live database is
    worse than either. Restore into a new database, check it, then repoint
    DATABASE_URL at it (documentation/DEPLOYMENT.md, "Restoring").
    """
    if into == settings.DATABASE_URL:
        raise BackupError(
            "Refusing to restore over the database this installation is using. "
            "Restore into a new database, verify it, then switch DATABASE_URL.")
    if file.suffix == ".db":
        target = Path(make_url(into).database or "")
        if target.exists():
            raise BackupError(f"{target} already exists. Restore into a new file.")
        src, dst = sqlite3.connect(file), sqlite3.connect(target)
        try:
            src.backup(dst)
        finally:
            src.close()
            dst.close()
        return

    args, env = _pg_args(into)
    probe = subprocess.run(
        [_tool("ALGOPATH_PSQL", "psql"), *args, "-tAc",
         "select count(*) from information_schema.tables where table_schema='public'"],
        env=env, capture_output=True, text=True)
    if probe.returncode != 0:
        # Unable to look is not the same as empty: never restore blind.
        raise BackupError(f"Could not inspect the target database: {probe.stderr.strip()[:300]}")
    if probe.stdout.strip() not in ("", "0"):
        raise BackupError("The target database is not empty. Restore into an empty one.")
    run = subprocess.run(
        [_tool("ALGOPATH_PG_RESTORE", "pg_restore"), "--no-owner", "--no-privileges",
         "--exit-on-error", *args, str(file)],
        env=env, capture_output=True, text=True)
    if run.returncode != 0:
        raise BackupError(f"pg_restore failed: {run.stderr.strip()[:500]}")


def main(argv: Optional[list[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="Back up and restore the OS Academy database.")
    sub = parser.add_subparsers(dest="command", required=True)
    make = sub.add_parser("create", help="take a verified backup")
    make.add_argument("--label", default="manual")
    sub.add_parser("list", help="list backups, newest first")
    sub.add_parser("prune", help=f"keep only the newest {KEEP}")
    back = sub.add_parser("restore", help="restore a backup into a NEW database")
    back.add_argument("file", type=Path)
    back.add_argument("--into", required=True, help="database URL to restore into")
    args = parser.parse_args(argv)

    try:
        if args.command == "create":
            path = create(args.label)
            print(f"  backup written and verified: {path}  ({path.stat().st_size:,} bytes)")
            removed = prune()
            if removed:
                print(f"  retention: removed {len(removed)} older backup(s), keeping {KEEP}")
        elif args.command == "list":
            for path in backups():
                when = dt.datetime.fromtimestamp(path.stat().st_mtime)
                print(f"  {when:%Y-%m-%d %H:%M}  {path.stat().st_size:>12,}  {path.name}")
        elif args.command == "prune":
            for path in prune():
                print(f"  removed {path.name}")
        elif args.command == "restore":
            restore(args.file, args.into)
            print(f"  restored {args.file.name}. Verify it before pointing DATABASE_URL at it.")
    except BackupError as error:
        print(f"  {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
