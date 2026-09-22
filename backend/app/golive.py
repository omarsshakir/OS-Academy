# -*- coding: utf-8 -*-
"""The go-live gate: `python backend/manage.py go-live-check`.

Run on the production server, with the production environment, before
PAYMENTS_ENABLED=true is even considered. Every gate that a program can check
is checked against the real system — the real database, the real public
address over HTTPS, the real OKX account, the real SMTP server, the real
Cloudflare Workers. What only a person can confirm (legal review, that the
OKX app shows the test deposit) is listed as MANUAL.

The exit code is 0 only when every automatic gate passes. It never prints a
secret: credentials are reported as present or missing, never shown.

Nothing here changes anything, with two small exceptions that are safe to
repeat: the OKX check and the Cloudflare probe record their result for the
dashboard, exactly as the worker does.
"""
from __future__ import annotations

import datetime as dt
import platform
import smtplib
import ssl
from dataclasses import dataclass
from typing import Callable, Optional

from sqlalchemy import func, select, text

from .config import settings
from .database import SessionLocal, engine

PASS, FAIL, PENDING, MANUAL = "PASS", "FAIL", "PENDING", "MANUAL"


@dataclass
class Gate:
    name: str
    status: str
    detail: str


def _run(name: str, fn: Callable[[], tuple[str, str]]) -> Gate:
    try:
        status, detail = fn()
    except Exception as exc:  # noqa: BLE001 — a gate that errors has failed
        status, detail = FAIL, f"{type(exc).__name__}: {str(exc)[:200]}"
    return Gate(name, status, detail)


# --------------------------------------------------------------------------
# infrastructure
# --------------------------------------------------------------------------
def linux():
    system = platform.system()
    return (PASS if system == "Linux" else FAIL,
            f"{system} {platform.release()}" + ("" if system == "Linux" else
                                                 " — production runs on Linux"))


def production_mode():
    ok = settings.is_production
    return (PASS if ok else FAIL,
            f"ALGOPATH_ENV={settings.ENV}" + ("" if ok else " — must be production"))


def postgresql():
    if engine.dialect.name != "postgresql":
        return FAIL, f"the database is {engine.dialect.name}; production payments need PostgreSQL"
    with engine.connect() as conn:
        version = conn.execute(text("SHOW server_version")).scalar()
        num = int(conn.execute(text("SHOW server_version_num")).scalar())
        tz = conn.execute(text("SHOW timezone")).scalar()
        iso = conn.execute(text("SHOW transaction_isolation")).scalar()
    problems = []
    if num < 140000:
        problems.append("PostgreSQL 14 or newer is required")
    if tz != "UTC":
        problems.append(f"sessions run in {tz}, not UTC")
    detail = f"PostgreSQL {version}, session time zone {tz}, isolation {iso}"
    return (FAIL, detail + " — " + "; ".join(problems)) if problems else (PASS, detail)


def migrations():
    from .database import schema_status
    current, head = schema_status()
    return (PASS if current == head else FAIL,
            f"database at {current or 'no revision'}, code expects {head}")


def backup():
    import sys
    from pathlib import Path
    sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
    from backend import backup as backups_mod
    found = backups_mod.backups()
    if not found:
        return FAIL, f"no backup in {backups_mod.BACKUP_DIR} — run: python backend/backup.py create"
    newest = found[0]
    age = dt.datetime.now() - dt.datetime.fromtimestamp(newest.stat().st_mtime)
    what = backups_mod.verify(newest)
    if age > dt.timedelta(days=2):
        return FAIL, f"newest backup {newest.name} is {age.days} days old ({what})"
    return PASS, f"{newest.name}: readable — {what}"


RESERVED_SUFFIXES = (".localhost", ".local", ".test", ".example", ".invalid", ".internal",
                     ".lan", ".home.arpa", "example.com", "example.org", "example.net")


def not_a_public_domain(host: str) -> str:
    """Why `host` cannot be the production domain, or "" when it can."""
    import ipaddress
    host = (host or "").lower().rstrip(".")
    if not host:
        return "no host name"
    try:
        ipaddress.ip_address(host.strip("[]"))
        return "an IP address, not a domain name"
    except ValueError:
        pass
    if host == "localhost" or "." not in host or host.endswith(RESERVED_SUFFIXES):
        return "a local or reserved name, not a public domain"
    return ""


def public_address():
    from urllib.parse import urlsplit
    url = settings.PUBLIC_URL
    if not url:
        return FAIL, "ALGOPATH_PUBLIC_URL is not set — BLOCKED: production domain required"
    if not url.startswith("https://"):
        return FAIL, f"{url} is not an https:// address"
    why = not_a_public_domain(urlsplit(url).hostname or "")
    if why:
        return FAIL, f"{url} is {why} — BLOCKED: production domain required"
    return PASS, url


def https_live():
    import httpx
    url = settings.PUBLIC_URL
    if not url.startswith("https://"):
        return FAIL, "no https:// production address to test"
    r = httpx.get(f"{url}/api/health", timeout=15, follow_redirects=False)
    problems = []
    if r.status_code != 200:
        problems.append(f"/api/health answered {r.status_code}")
    home = httpx.get(url + "/", timeout=15, follow_redirects=False)
    for header in ("strict-transport-security", "content-security-policy", "x-frame-options",
                   "x-content-type-options", "referrer-policy", "permissions-policy"):
        if header not in home.headers:
            problems.append(f"missing {header}")
    plain = httpx.get("http://" + url[len("https://"):] + "/", timeout=15, follow_redirects=False)
    if plain.status_code not in (301, 308) or not plain.headers.get("location", "").startswith("https://"):
        problems.append(f"http:// answered {plain.status_code} instead of redirecting to https://")
    if problems:
        return FAIL, "; ".join(problems)
    return PASS, "HTTPS answers, HTTP redirects to HTTPS, security headers present"


def secure_cookies():
    return (PASS if settings.COOKIE_SECURE else FAIL,
            "session cookies are HTTPS-only" if settings.COOKIE_SECURE
            else "session cookies would travel over plain HTTP")


def worker_running():
    from . import health
    with SessionLocal() as db:
        c = health.worker(db)
    return (PASS if c.status == health.HEALTHY else FAIL, c.summary)


def smtp_login():
    if not settings.email_configured:
        return FAIL, "ALGOPATH_SMTP_HOST / ALGOPATH_EMAIL_FROM are not configured"
    return smtp_probe()


def smtp_probe(send_to: Optional[str] = None) -> tuple[str, str]:
    """Connect, secure, sign in — and, if asked, send one test message."""
    from email.message import EmailMessage
    context = ssl.create_default_context()
    if settings.SMTP_SECURITY == "ssl":
        server = smtplib.SMTP_SSL(settings.SMTP_HOST, settings.SMTP_PORT,
                                  timeout=settings.SMTP_TIMEOUT_S, context=context)
    else:
        server = smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=settings.SMTP_TIMEOUT_S)
    try:
        if settings.SMTP_SECURITY == "starttls":
            server.starttls(context=context)
        if settings.SMTP_USERNAME:
            server.login(settings.SMTP_USERNAME, settings.SMTP_PASSWORD)
        if send_to:
            msg = EmailMessage()
            msg["Subject"] = "OS Academy email check"
            msg["From"] = settings.EMAIL_FROM
            msg["To"] = send_to
            msg.set_content("This is a test message from `manage.py email-check`. No action is needed.")
            server.send_message(msg)
    finally:
        try:
            server.quit()
        except smtplib.SMTPException:
            pass
    return PASS, (f"{settings.SMTP_HOST}:{settings.SMTP_PORT} accepted the connection and sign-in"
                  + (f"; a test message was sent to {send_to}" if send_to else ""))


def cloudflare():
    from . import health
    if not settings.PUBLIC_URL:
        return FAIL, "BLOCKED: production domain required to check the Workers' allow-lists"
    c = health.probe_cloudflare()
    return (PASS if c.status == health.HEALTHY else FAIL, c.summary)


# --------------------------------------------------------------------------
# payments
# --------------------------------------------------------------------------
def payment_environment():
    problems = []
    if settings.PAYMENT_ENVIRONMENT != "production":
        problems.append(f"PAYMENT_ENVIRONMENT={settings.PAYMENT_ENVIRONMENT}")
    if settings.PAYMENT_PROVIDER != "okx":
        problems.append(f"PAYMENT_PROVIDER={settings.PAYMENT_PROVIDER}")
    if settings.payment_chain != "USDT-TRC20":
        problems.append(f"network {settings.payment_chain}, expected USDT-TRC20")
    if not settings.PAYMENT_RECEIVING_ADDRESS:
        problems.append("PAYMENT_RECEIVING_ADDRESS is not set")
    if problems:
        return FAIL, "; ".join(problems)
    return PASS, f"production, OKX, {settings.payment_chain}, address configured"


def okx_account():
    """The real OKX account: credentials, read-only IP-bound key, region
    domain, USDT-TRC20 open for deposits, the address is the account's own."""
    if settings.PAYMENT_PROVIDER != "okx":
        return FAIL, "the payment provider is not OKX"
    if not (settings.OKX_API_KEY and settings.OKX_API_SECRET and settings.OKX_API_PASSPHRASE):
        return FAIL, "OKX API credentials are not configured on this server"
    from .payments.checks import run_configuration_check
    result = run_configuration_check()
    facts = (f"domain {result.get('api_domain')}, permissions {result.get('api_key_permissions')}, "
             f"IP-bound {result.get('api_key_ip_bound')}, {result.get('network')} canDep "
             f"{result.get('can_deposit')}, address is the account's {result.get('address_belongs_to_account')}")
    if not result["ok"]:
        return FAIL, facts + " — " + "; ".join(result["problems"])
    return PASS, facts


def existing_learners():
    """Every learner migration 0004 carried over from before the commercial
    system still holds the course they had — unless an administrator withdrew
    it, which enrollment.revoke() records in the ledger and the audit log.

    0004's `enrollment.migrated` ledger entries name each learner and the
    product they held. Accounts that migration 0005 merged are followed to the
    account they became (its `account.merged` entries), because the ledger is
    append-only and its older rows still name the merged ids.

    Not "every account an administrator made": the console may deliberately
    create an account without the course.
    """
    from .models import CommerceEvent, CourseEnrollment, User
    with SessionLocal() as db:
        pairs = set(db.execute(select(CommerceEvent.user_id, CommerceEvent.product_id)
                               .where(CommerceEvent.kind == "enrollment.migrated")).all())
        merged_into = {}
        for into, detail in db.execute(select(CommerceEvent.user_id, CommerceEvent.detail)
                                       .where(CommerceEvent.kind == "account.merged")):
            for old in (detail or {}).get("merged_account_ids", []):
                merged_into[old] = into
        pairs = {(merged_into.get(uid, uid), pid) for uid, pid in pairs}
        owners = {uid for uid, _ in pairs}
        present = set(db.scalars(select(User.id).where(User.id.in_(owners)))) if owners else set()
        held = {(row.user_id, row.product_id): row.status for row in db.scalars(
            select(CourseEnrollment).where(CourseEnrollment.user_id.in_(present)))} if present else {}
    if not pairs:
        return PASS, "no learners from before paid courses (a new installation)"
    live = [pair for pair in pairs if pair[0] in present]
    without = [pair for pair in live if held.get(pair) != "active"]
    missing = [pair for pair in without if held.get(pair) != "revoked"]
    notes = []
    if len(without) > len(missing):
        notes.append(f"{len(without) - len(missing)} withdrawn by an administrator, on record")
    if len(live) < len(pairs):
        notes.append(f"{len(pairs) - len(live)} belonging to account(s) since deleted")
    note = "; " + "; ".join(notes) if notes else ""
    if missing:
        return FAIL, (f"{len(missing)} of {len(pairs)} course(s) held before paid courses were "
                      f"lost with no revocation on record{note}")
    return PASS, (f"all {len(live) - len(without)} course(s) held before paid courses are "
                  f"still held{note}")


def ledger_integrity():
    """The invariants the payment system promises, checked on the real data."""
    q = {
        "purchases settled by two payments": "select count(*) from (select purchase_id from payments "
            "where purchase_id is not null group by purchase_id having count(*) > 1) x",
        "transactions settling two purchases": "select count(*) from (select environment, network, tx_hash "
            "from payments where purchase_id is not null and tx_hash <> '' "
            "group by environment, network, tx_hash having count(*) > 1) x",
        "learners with two open checkouts": "select count(*) from (select user_id, product_id from purchases "
            "where status in ('pending','detected','confirming') group by user_id, product_id "
            "having count(*) > 1) x",
        "confirmed purchases without a payment": "select count(*) from purchases p where p.status = 'confirmed' "
            "and not exists (select 1 from payments y where y.purchase_id = p.id)",
        "confirmed purchases without a ledger entry": "select count(*) from purchases p where p.status = "
            "'confirmed' and not exists (select 1 from commerce_events e where e.purchase_id = p.id "
            "and e.kind = 'purchase.confirmed')",
    }
    with engine.connect() as conn:
        found = {name: conn.execute(text(sql)).scalar() for name, sql in q.items()}
    bad = {k: v for k, v in found.items() if v}
    if bad:
        return FAIL, "; ".join(f"{k}: {v}" for k, v in bad.items())
    return PASS, "no double settlement, no reused transaction, no confirmation without payment or record"


def controlled_purchase():
    """The real staff purchase: a production purchase confirmed from an OKX deposit."""
    from .models import Payment, Purchase
    with SessionLocal() as db:
        n = db.scalar(select(func.count(Purchase.id)).join(Payment, Payment.purchase_id == Purchase.id)
                      .where(Purchase.environment == "production", Purchase.status == "confirmed",
                             Payment.provider == "okx")) or 0
    if n:
        return PASS, f"{n} production purchase(s) confirmed from real OKX deposits"
    return PENDING, ("no real purchase yet — make one controlled staff purchase "
                     "(README.md, Production Deployment, steps 23-27)")


def policies():
    index = settings.STATIC_ROOT / "assets"
    marker = "Draft — not the final policy"
    drafts = [p.name for p in index.rglob("*.js") if marker in p.read_text(encoding="utf-8", errors="ignore")] \
        if index.exists() else []
    if drafts:
        return FAIL, "the Terms, Privacy and Refund pages are still the marked drafts — BLOCKED: " \
                     "final approved text required"
    if not index.exists():
        return FAIL, "the web application is not built"
    return PASS, "the policy pages are no longer the drafts"


GATES: list[tuple[str, Callable]] = [
    ("Production Linux server", linux),
    ("Production mode", production_mode),
    ("PostgreSQL (version, UTC sessions)", postgresql),
    ("Alembic migrations at head", migrations),
    ("Backup present and readable", backup),
    ("Production domain configured", public_address),
    ("HTTPS / nginx / security headers (live)", https_live),
    ("Secure session cookies", secure_cookies),
    ("Background worker running", worker_running),
    ("SMTP connects and signs in", smtp_login),
    ("Cloudflare Workers accept the domain", cloudflare),
    ("Payment configuration (production, OKX, USDT-TRC20)", payment_environment),
    ("OKX account: read-only key, domain, USDT-TRC20, address", okx_account),
    ("Existing learners keep access", existing_learners),
    ("Payment ledger integrity", ledger_integrity),
    ("Policy pages are final", policies),
    ("Real controlled purchase confirmed", controlled_purchase),
]

MANUAL_GATES = [
    "OKX account region confirmed by you, and the API domain matches it (the check proves the key works "
    "on that domain, not which OKX entity the account belongs to)",
    "The controlled purchase's deposit seen in the OKX app: amount, network (TRC20), receiving address, "
    "transaction id",
    "OKX account terms allow receiving customer payments into this account",
    "Local legal, tax, invoicing and business requirements reviewed",
    "Terms of Service, Privacy Policy and Refund Policy text approved",
    "Alerts from `manage.py health` wired to someone who will act on them",
]


def run() -> tuple[list[Gate], bool]:
    gates = [_run(name, fn) for name, fn in GATES]
    ok = all(g.status == PASS for g in gates)
    return gates, ok
