# -*- coding: utf-8 -*-
"""Manage OS Academy accounts from the command line.

Each learning site has its own learner accounts: programming (AIGoPath),
turkish (TurkishPath) and kurdish (KurdishPath). Administrators are
academy-wide: one account and one password that sign in from any site and
manage every site's accounts. The first administrator has to come from
somewhere — this is where.

    python backend/manage.py list-users [--site turkish]
    python backend/manage.py create-user --role admin --email you@example.com [--name "Your Name"]
    python backend/manage.py create-user --site turkish --email learner@example.com
    python backend/manage.py promote --email someone@example.com
    python backend/manage.py copy-user --email learner@example.com --from programming --to turkish

create-user asks for the password at a hidden prompt; it is never echoed,
logged or written anywhere in plain text. promote turns an existing account
into an academy-wide administrator, keeping its password. copy-user gives a
learner a separate account on another site that starts with the same password
(it copies the password hash, so nobody has to type the password); changing
either password later does not affect the other account.
"""
from __future__ import annotations

import argparse
import getpass
import sys
from pathlib import Path
from typing import Optional

BACKEND_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BACKEND_DIR.parent))

from sqlalchemy import select                                    # noqa: E402
from sqlalchemy.orm import Session                               # noqa: E402

from backend.app.config import settings                          # noqa: E402
from backend.app.database import (                               # noqa: E402
    SessionLocal, create_all, migrate, schema_status,
)
from backend.app.deps import record_audit                       # noqa: E402
from backend.app.enrollment import grant_admin_created          # noqa: E402
from backend.app.models import User                              # noqa: E402
from backend.app.security import hash_password, password_problems  # noqa: E402


class AccountError(Exception):
    """A request that cannot be carried out, with a message for the operator."""


def _find(db: Session, site: str, email: str) -> Optional[User]:
    return db.scalar(select(User).where(User.site == site, User.email == email.strip().lower()))


def _clash(db: Session, email: str, target_site: str) -> Optional[User]:
    """An account that would make a sign-in ambiguous, if any.

    Learners may share an address across sites — separate accounts — but an
    administrator signs in from every site, so their address must be theirs
    alone across the academy.
    """
    rows = list(db.scalars(select(User).where(User.email == email.strip().lower())))
    if target_site == settings.ADMIN_SITE:
        return rows[0] if rows else None
    return next((row for row in rows if row.site in (target_site, settings.ADMIN_SITE)), None)


def _describe(user: User) -> str:
    return ("an academy-wide administrator" if user.is_global
            else f"an account on {user.site}")


def create_user(db: Session, *, site: Optional[str] = None, email: str, password: str,
                role: str = "student", full_name: str = "",
                must_change_password: bool = False) -> User:
    if role not in ("admin", "student"):
        raise AccountError("Role must be admin or student.")
    # An administrator belongs to every site, so no site is chosen for one.
    target = settings.ADMIN_SITE if role == "admin" else site
    if target is None:
        raise AccountError(f"Choose a site for a learner: {', '.join(settings.SITES)}.")
    if target not in settings.SITES and target != settings.ADMIN_SITE:
        raise AccountError(f"Unknown site {target!r}; expected one of {', '.join(settings.SITES)}.")
    clash = _clash(db, email, target)
    if clash is not None:
        raise AccountError(f"{email.strip()} is already {_describe(clash)}.")
    problems = password_problems(password)
    if problems:
        raise AccountError("Password " + "; ".join(problems) + ".")
    user = User(site=target, email=email.strip().lower(), email_display=email.strip(),
                full_name=full_name.strip(), role=role, password_hash=hash_password(password),
                must_change_password=must_change_password)
    db.add(user)
    db.flush()
    record_audit(db, actor=None, action="user.created",
                 site=settings.SITES[0] if user.is_global else target,
                 target_email=user.email_display,
                 detail={"role": role, "site": user.site, "via": "manage.py"})
    # An account made by an administrator opens its site, as it always has.
    grant_admin_created(db, user, None, "manage.py create-user")
    db.commit()
    return user


def promote(db: Session, *, email: str, site: Optional[str] = None) -> User:
    """Make an existing account an academy-wide administrator."""
    address = email.strip().lower()
    rows = list(db.scalars(select(User).where(User.email == address)))
    if site is not None:
        rows = [row for row in rows if row.site == site]
    if not rows:
        raise AccountError(f"No account for {email.strip()}"
                           + (f" on {site}." if site else " on any site."))
    if len(rows) > 1:
        raise AccountError(
            f"{email.strip()} has accounts on {', '.join(sorted(row.site for row in rows))}; "
            "name one with --site, and rename or delete the others first.")
    user = rows[0]
    if user.is_global:
        raise AccountError(f"{user.email_display} already opens every site.")
    user.role = "admin"
    user.site = settings.ADMIN_SITE
    record_audit(db, actor=None, action="user.updated", site=settings.SITES[0],
                 target_email=user.email_display,
                 detail={"role": "admin", "site": user.site, "via": "manage.py"})
    db.commit()
    return user


def copy_user(db: Session, *, email: str, source_site: str, target_site: str,
              role: Optional[str] = None) -> User:
    for site in (source_site, target_site):
        if site not in settings.SITES:
            raise AccountError(f"Unknown site {site!r}; expected one of {', '.join(settings.SITES)}.")
    if source_site == target_site:
        raise AccountError("Choose two different sites.")
    source = _find(db, source_site, email)
    if source is None:
        raise AccountError(f"{source_site} has no account for {email.strip()}.")
    clash = _clash(db, email, target_site)
    if clash is not None:
        raise AccountError(f"{email.strip()} is already {_describe(clash)}.")
    if role == "admin":
        raise AccountError(
            "Administrators already open every site — use `promote` instead of copying one.")
    if role is not None and role not in ("admin", "student"):
        raise AccountError("Role must be admin or student.")
    user = User(site=target_site, email=source.email, email_display=source.email_display,
                full_name=source.full_name, role=role or source.role,
                password_hash=source.password_hash,
                must_change_password=source.must_change_password)
    db.add(user)
    db.flush()
    record_audit(db, actor=None, action="user.created", site=target_site,
                 target_email=user.email_display,
                 detail={"role": user.role, "via": "manage.py", "copied_from": source_site})
    grant_admin_created(db, user, None, "manage.py copy-user")
    db.commit()
    return user


def _ask_password() -> str:
    first = getpass.getpass("Password (hidden): ")
    second = getpass.getpass("Repeat the password: ")
    if first != second:
        raise AccountError("The passwords do not match.")
    return first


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
    before, after = migrate()
    print(f"Schema upgraded: {before or 'none'} -> {after}")
    return 0


def _payments_check() -> int:
    """Run the same check the worker runs before any payment is accepted."""
    from backend.app.payments.checks import run_configuration_check

    create_all()
    print(f"  environment : {settings.PAYMENT_ENVIRONMENT}")
    print(f"  provider    : {settings.PAYMENT_PROVIDER}")
    print(f"  network     : {settings.payment_chain}")
    print(f"  address     : {settings.PAYMENT_RECEIVING_ADDRESS or '(not set)'}")
    print(f"  enabled     : {settings.PAYMENTS_ENABLED}")
    if settings.PAYMENT_PROVIDER == "okx":
        print(f"  OKX domain  : {settings.OKX_API_BASE}")
        print(f"  credentials : {'present' if settings.OKX_API_KEY and settings.OKX_API_SECRET and settings.OKX_API_PASSPHRASE else 'MISSING'}")
    result = run_configuration_check()
    for name in ("api_key_permissions", "api_key_ip_bound", "can_deposit", "min_deposit",
                 "min_dep_arrival_confirm", "min_wd_unlock_confirm", "address_belongs_to_account"):
        if name in result:
            print(f"  {name:28}: {result[name]}")
    if result["ok"]:
        print("\n  PASSED - the account can receive payments as configured.")
        if not settings.PAYMENTS_ENABLED:
            print("  Payments stay OFF until PAYMENTS_ENABLED=true is set.")
        return 0
    print("\n  FAILED - payments must stay disabled:")
    for problem in result["problems"]:
        print(f"    - {problem}")
    return 1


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


def _email_check(send_to: Optional[str]) -> int:
    from backend.app.golive import smtp_probe

    if not settings.email_configured:
        print("  FAILED - ALGOPATH_SMTP_HOST / ALGOPATH_EMAIL_FROM are not configured.")
        return 1
    try:
        _, detail = smtp_probe(send_to)
    except Exception as exc:  # noqa: BLE001 — report the failure, never the credentials
        print(f"  FAILED - {type(exc).__name__}: {str(exc)[:200]}")
        return 1
    print(f"  PASSED - {detail}")
    return 0


def _go_live_check() -> int:
    from backend.app import golive

    gates, ok = golive.run()
    print("\n  OS Academy go-live gate\n")
    for gate in gates:
        print(f"  [{gate.status:7}] {gate.name}")
        print(f"            {gate.detail}")
    print("\n  To confirm by hand (not checkable by a program):")
    for item in golive.MANUAL_GATES:
        print(f"  [MANUAL ] {item}")
    passed = sum(g.status == golive.PASS for g in gates)
    only_purchase_left = not ok and [g.status for g in gates if g.status != golive.PASS] == [golive.PENDING]
    if ok:
        verdict = "All automatic gates pass; complete the manual ones before announcing the courses."
    elif only_purchase_left:
        verdict = ("Every gate passes except the controlled purchase. You may set PAYMENTS_ENABLED=true, "
                   "without announcing the courses, for that one staff purchase "
                   "(README.md, Production Deployment, steps 23-27). If it does not confirm end to end, set "
                   "PAYMENTS_ENABLED=false again at once.")
    else:
        verdict = "NO-GO: leave PAYMENTS_ENABLED=false."
    print(f"\n  {passed} of {len(gates)} automatic gates passed. {verdict}")
    return 0 if ok else 3 if only_purchase_left else 1


def main(argv: Optional[list[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="Manage OS Academy accounts and its database.")
    commands = parser.add_subparsers(dest="command", required=True)

    listing = commands.add_parser("list-users", help="show accounts")
    listing.add_argument("--site", choices=(*settings.SITES, settings.ADMIN_SITE))

    create = commands.add_parser(
        "create-user", help="create a learner on one site, or an academy-wide administrator")
    create.add_argument("--site", choices=settings.SITES,
                        help="the learner's site; not used for an administrator")
    create.add_argument("--email", required=True)
    create.add_argument("--role", choices=("admin", "student"), default="student")
    create.add_argument("--name", default="")
    create.add_argument("--must-change-password", action="store_true",
                        help="ask for a new password at first sign-in")

    promotion = commands.add_parser(
        "promote", help="make an existing account an academy-wide administrator")
    promotion.add_argument("--email", required=True)
    promotion.add_argument("--site", choices=settings.SITES,
                           help="which site's account, if the address is used on more than one")

    copy = commands.add_parser("copy-user", help="give a learner a separate account on another site")
    copy.add_argument("--email", required=True)
    copy.add_argument("--from", dest="source", required=True, choices=settings.SITES)
    copy.add_argument("--to", dest="target", required=True, choices=settings.SITES)
    copy.add_argument("--role", choices=("admin", "student"))

    migration = commands.add_parser(
        "migrate", help="back up the database, then upgrade its schema to the newest revision")
    migration.add_argument(
        "--no-backup", action="store_true",
        help="skip the backup (only when the host has already snapshotted the database)")
    commands.add_parser("db-status", help="show the schema revision the database is at")
    commands.add_parser(
        "payments-check",
        help="verify the OKX account for payments (network, address, read-only key); "
             "prints no secret")
    health = commands.add_parser(
        "health", help="application, database, worker, OKX, SMTP and Cloudflare health, "
                       "with backlog and review-queue signals (exit 1 degraded, 2 unavailable)")
    health.add_argument("--probe", action="store_true",
                        help="also ask the Cloudflare Workers now whether they accept the domain")
    email = commands.add_parser(
        "email-check", help="connect and sign in to the SMTP server; --send-to also sends a test")
    email.add_argument("--send-to", default=None, help="an address to send one test message to")
    commands.add_parser(
        "go-live-check",
        help="every automatic go-live gate against the real system; exit 0 only if all pass, "
             "3 if only the controlled staff purchase is left, 1 otherwise")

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
    if args.command == "payments-check":
        return _payments_check()
    if args.command == "health":
        return _health(args.probe)
    if args.command == "email-check":
        return _email_check(args.send_to)
    if args.command == "go-live-check":
        return _go_live_check()

    create_all()
    db = SessionLocal()
    try:
        if args.command == "list-users":
            query = select(User).order_by(User.site, User.role.desc(), User.email)
            if args.site:
                query = query.where(User.site == args.site)
            users = db.scalars(query).all()
            if not users:
                print("No accounts.")
            for u in users:
                state = "active" if u.is_active else "inactive"
                print(f"{u.site:<12} {u.role:<8} {state:<9} {u.email_display}")
        elif args.command == "create-user":
            user = create_user(db, site=args.site, email=args.email, password=_ask_password(),
                               role=args.role, full_name=args.name,
                               must_change_password=args.must_change_password)
            where = "every site" if user.is_global else user.site
            print(f"Created {user.role} {user.email_display} for {where}.")
        elif args.command == "promote":
            user = promote(db, email=args.email, site=args.site)
            print(f"{user.email_display} is now an administrator and opens every site.")
        elif args.command == "copy-user":
            user = copy_user(db, email=args.email, source_site=args.source,
                             target_site=args.target, role=args.role)
            print(f"Created {user.role} {user.email_display} on {user.site} "
                  f"with the same starting password as on {args.source}.")
    except AccountError as error:
        print(f"Not done: {error}", file=sys.stderr)
        return 1
    finally:
        db.close()
    return 0


if __name__ == "__main__":
    sys.exit(main())
