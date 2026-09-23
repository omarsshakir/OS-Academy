# -*- coding: utf-8 -*-
"""Transactional email: queued by requests, sent by the worker.

A request never talks to the mail server. It adds a row to email_outbox — in
its own short transaction, after the business change has committed, so a
duplicate or a mail-server outage can never undo a payment confirmation — and
the worker (backend/worker.py) sends it, retrying with backoff.

Where it goes:

  SMTP configured (ALGOPATH_SMTP_HOST + ALGOPATH_EMAIL_FROM)   sent over SMTP
  no SMTP, development                                          written to
                                                                backend/outbox/*.eml
  no SMTP, production                                           not sent; marked failed
                                                                with "email is not
                                                                configured", and the
                                                                features that depend on
                                                                email say so instead of
                                                                pretending

Messages that carry a one-time link (verification, password reset) are marked
sensitive; their bodies are blanked in the outbox once sent or finally failed.
Nothing here ever includes a password, a token other than the one link it
exists to deliver, or anything about a payment beyond its amount and status.
"""
from __future__ import annotations

import datetime as dt
import html
import logging
import smtplib
import ssl
from email.message import EmailMessage
from email.utils import formatdate, make_msgid
from typing import Optional

from sqlalchemy import or_, select, update
from sqlalchemy.exc import IntegrityError

from .config import settings
from .database import SessionLocal
from .models import EmailOutbox, utcnow

log = logging.getLogger("os_academy.email")

BRAND = {"programming": "OS Academy Technology", "turkish": "OS Academy Turkish",
         "kurdish": "OS Academy Kurdish", "english": "OS Academy English", "all": "OS Academy"}
# Seconds to wait before each retry; after the last, the message is failed.
BACKOFF_S = (60, 300, 900, 3600, 6 * 3600)
STALE_CLAIM = dt.timedelta(minutes=10)


def email_available() -> bool:
    """True when email can actually be delivered (or, in development, written out)."""
    return settings.email_configured or not settings.is_production


def delivery() -> str:
    """Where a message queued now would actually go: 'smtp', 'outbox' or 'none'."""
    if settings.email_configured:
        return "smtp"
    return "none" if settings.is_production else "outbox"


def link(path: str, base: str = "") -> str:
    return f"{base or settings.public_url}{path}"


def page_base(request) -> str:                       # fastapi.Request, kept untyped here
    """The address a link in an email should open — the page the learner is on.

    Production answers with ALGOPATH_PUBLIC_URL and nothing else. A host taken
    from a request's own headers is a host the caller chooses, and a password
    reset link is precisely what an attacker would point at themselves.

    Development has no public address, and the developer is on whichever
    server they started: the Vite dev server on 5173, or the built site on
    8000. Guessing one of them (the old behaviour) wrote links into the
    outbox that opened nothing. The request knows the answer, so the link
    follows the page that asked for it.
    """
    if settings.is_production or settings.PUBLIC_URL:
        return ""
    origin = (request.headers.get("origin") or "").strip().rstrip("/")
    if origin and origin != "null" and origin.split("://")[0] in ("http", "https"):
        return origin
    host = (request.headers.get("host") or "").strip()
    return f"http://{host}" if host else ""


# --------------------------------------------------------------------------
# queueing
# --------------------------------------------------------------------------
def queue(*, kind: str, to: str, subject: str, text: str, html_body: str = "",
          sensitive: bool = False, dedupe_key: Optional[str] = None) -> bool:
    """Queue one message in its own transaction. False if it was a duplicate."""
    with SessionLocal() as db:
        if dedupe_key and db.scalar(select(EmailOutbox.id).where(
                EmailOutbox.dedupe_key == dedupe_key)):
            return False
        db.add(EmailOutbox(kind=kind, to_address=to, subject=subject, body_text=text,
                           body_html=html_body, sensitive=sensitive, dedupe_key=dedupe_key,
                           status="pending", attempts=0, last_error="",
                           next_attempt_at=utcnow()))
        try:
            db.commit()
        except IntegrityError:
            db.rollback()      # the same event, queued a moment ago by a racing request
            return False
    return True


def _page(title: str, paragraphs: list[str], button: Optional[tuple[str, str]] = None) -> str:
    """A plain, readable HTML body. Every value is escaped by the caller's helpers."""
    parts = [f"<p style=\"margin:0 0 14px\">{p}</p>" for p in paragraphs]
    if button:
        label, url = button
        parts.append(
            f"<p style=\"margin:22px 0\"><a href=\"{html.escape(url, quote=True)}\" "
            "style=\"background:#2563eb;color:#ffffff;padding:11px 18px;border-radius:8px;"
            f"text-decoration:none;font-weight:600\">{html.escape(label)}</a></p>"
            f"<p style=\"margin:0 0 14px;font-size:13px;color:#555\">Or open this address: "
            f"{html.escape(url)}</p>")
    return ("<!doctype html><html><body style=\"font-family:Arial,Helvetica,sans-serif;"
            "font-size:15px;line-height:1.55;color:#1f2937;max-width:560px;margin:24px auto;"
            f"padding:0 16px\"><h1 style=\"font-size:20px\">{html.escape(title)}</h1>"
            + "".join(parts)
            + "<p style=\"margin-top:28px;font-size:12px;color:#6b7280\">OS Academy</p>"
            "</body></html>")


def _e(value: str) -> str:
    return html.escape(value or "")


# --------------------------------------------------------------------------
# the messages
# --------------------------------------------------------------------------
def send_welcome_and_verify(*, to: str, name: str, site: str, token: str, base: str = "") -> bool:
    brand = BRAND.get(site, "OS Academy")
    url = link(f"/{site}/verify-email?token={token}", base)
    hours = settings.VERIFY_TOKEN_HOURS
    text = (f"Hello {name},\n\nWelcome to OS Academy — your {brand} account has been created.\n\n"
            f"Please verify your email address by opening this link (it works for {hours} hours):\n"
            f"{url}\n\nIf you did not create this account, you can ignore this message.\n\nOS Academy\n")
    body = _page("Welcome to OS Academy", [
        f"Hello {_e(name)},",
        f"Your {_e(brand)} account has been created.",
        f"Please verify your email address. The link works for {hours} hours.",
    ], ("Verify my email address", url))
    return queue(kind="verify_email", to=to, subject=f"Welcome to OS Academy — verify your email",
                 text=text, html_body=body, sensitive=True)


def send_verify(*, to: str, name: str, site: str, token: str, base: str = "") -> bool:
    url = link(f"/{site}/verify-email?token={token}", base)
    hours = settings.VERIFY_TOKEN_HOURS
    text = (f"Hello {name},\n\nPlease verify your email address by opening this link "
            f"(it works for {hours} hours):\n{url}\n\nOS Academy\n")
    body = _page("Verify your email address", [
        f"Hello {_e(name)},", f"Please verify your email address. The link works for {hours} hours."],
        ("Verify my email address", url))
    return queue(kind="verify_email", to=to, subject="Verify your email address — OS Academy",
                 text=text, html_body=body, sensitive=True)


def send_password_reset(*, to: str, name: str, site: str, token: str, base: str = "") -> bool:
    url = link(f"/{site}/reset-password?token={token}", base)
    minutes = settings.RESET_TOKEN_MINUTES
    text = (f"Hello {name},\n\nSomeone asked to reset the password of your OS Academy account.\n"
            f"To choose a new password, open this link within {minutes} minutes:\n{url}\n\n"
            "If it was not you, ignore this message: your password stays as it is.\n\nOS Academy\n")
    body = _page("Reset your password", [
        f"Hello {_e(name)},",
        "Someone asked to reset the password of your OS Academy account.",
        f"To choose a new password, use the button below within {minutes} minutes.",
        "If it was not you, ignore this message: your password stays as it is.",
    ], ("Choose a new password", url))
    return queue(kind="password_reset", to=to, subject="Reset your password — OS Academy",
                 text=text, html_body=body, sensitive=True)


def send_password_changed(*, to: str, name: str) -> bool:
    text = (f"Hello {name},\n\nThe password of your OS Academy account has just been changed, "
            "and every device signed in to it has been signed out.\n\nIf you did not do this, "
            "reset your password straight away and contact the academy's administrators.\n\nOS Academy\n")
    body = _page("Your password was changed", [
        f"Hello {_e(name)},",
        "The password of your OS Academy account has just been changed, and every device "
        "signed in to it has been signed out.",
        "If you did not do this, reset your password straight away and contact the academy's "
        "administrators.",
    ])
    return queue(kind="password_changed", to=to, subject="Your password was changed — OS Academy",
                 text=text, html_body=body)


def _purchase_link(product_slug: str, public_id: str) -> str:
    return link(f"/checkout/{product_slug}/{public_id}")


def send_payment_detected(*, to: str, name: str, product: str, amount: str, token: str,
                          product_slug: str, public_id: str) -> bool:
    url = _purchase_link(product_slug, public_id)
    text = (f"Hello {name},\n\nYour payment of {amount} {token} for {product} has been detected "
            "and is awaiting confirmation on the blockchain. Your course opens automatically "
            f"once the payment has been independently verified.\n\nPurchase {public_id}: {url}\n\nOS Academy\n")
    body = _page("Payment detected", [
        f"Hello {_e(name)},",
        f"Your payment of {_e(amount)} {_e(token)} for {_e(product)} has been detected and is "
        "awaiting confirmation.",
        "Your course opens automatically once the payment has been independently verified.",
        f"Purchase {_e(public_id)}",
    ], ("View payment status", url))
    return queue(kind="payment_detected", to=to, subject=f"Payment detected — {product}",
                 text=text, html_body=body, dedupe_key=f"payment-detected:{public_id}")


def send_payment_confirmed(*, to: str, name: str, product: str, amount: str, token: str,
                           product_slug: str, public_id: str, site: str) -> bool:
    url = link(f"/{site}")
    text = (f"Hello {name},\n\nYour payment of {amount} {token} for {product} has been confirmed, "
            f"and your course is now available:\n{url}\n\nPurchase {public_id}\n\nOS Academy\n")
    body = _page("Your course is now available", [
        f"Hello {_e(name)},",
        f"Your payment of {_e(amount)} {_e(token)} for {_e(product)} has been confirmed.",
        "Your course is now available.",
        f"Purchase {_e(public_id)}",
    ], (f"Open {product}", url))
    return queue(kind="payment_confirmed", to=to, subject=f"Payment confirmed — {product} is available",
                 text=text, html_body=body, dedupe_key=f"payment-confirmed:{public_id}")


def send_payment_review(*, to: str, name: str, product: str, product_slug: str,
                        public_id: str) -> bool:
    url = _purchase_link(product_slug, public_id)
    text = (f"Hello {name},\n\nA payment for {product} (purchase {public_id}) needs additional "
            "review before your course can be opened — for example because the amount or its "
            "timing did not match the checkout exactly. An administrator will review it. "
            f"Please do not pay again.\n\n{url}\n\nOS Academy\n")
    body = _page("Your payment needs additional review", [
        f"Hello {_e(name)},",
        f"A payment for {_e(product)} (purchase {_e(public_id)}) needs additional review before "
        "your course can be opened — for example because the amount or its timing did not match "
        "the checkout exactly.",
        "An administrator will review it. Please do not pay again.",
    ], ("View purchase", url))
    return queue(kind="payment_review", to=to, subject=f"Your payment needs review — {product}",
                 text=text, html_body=body, dedupe_key=f"payment-review:{public_id}")


def send_enrollment_granted(*, to: str, name: str, product: str, site: str,
                            dedupe_key: str, base: str = "") -> bool:
    url = link(f"/{site}", base)
    text = (f"Hello {name},\n\n{product} has been added to your OS Academy account:\n{url}\n\nOS Academy\n")
    body = _page("Your course is now available", [
        f"Hello {_e(name)},", f"{_e(product)} has been added to your OS Academy account."],
        (f"Open {product}", url))
    return queue(kind="enrollment_granted", to=to, subject=f"{product} is now available",
                 text=text, html_body=body, dedupe_key=dedupe_key)


# --------------------------------------------------------------------------
# sending (the worker)
# --------------------------------------------------------------------------
def _message(row: EmailOutbox) -> EmailMessage:
    msg = EmailMessage()
    msg["Subject"] = row.subject
    msg["From"] = settings.EMAIL_FROM or "OS Academy <no-reply@localhost>"
    msg["To"] = row.to_address
    msg["Date"] = formatdate(localtime=False)
    msg["Message-ID"] = make_msgid(domain=(settings.EMAIL_FROM.rsplit("@", 1)[-1].strip("> ")
                                           if "@" in settings.EMAIL_FROM else "localhost"))
    if settings.EMAIL_REPLY_TO:
        msg["Reply-To"] = settings.EMAIL_REPLY_TO
    msg.set_content(row.body_text or "")
    if row.body_html:
        msg.add_alternative(row.body_html, subtype="html")
    return msg


def _deliver(msg: EmailMessage, kind: str = "email") -> str:
    """Send one message. Returns where it went; raises on failure."""
    if settings.email_configured:
        context = ssl.create_default_context()
        if settings.SMTP_SECURITY == "ssl":
            server = smtplib.SMTP_SSL(settings.SMTP_HOST, settings.SMTP_PORT,
                                      timeout=settings.SMTP_TIMEOUT_S, context=context)
        else:
            server = smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT,
                                  timeout=settings.SMTP_TIMEOUT_S)
        try:
            if settings.SMTP_SECURITY == "starttls":
                server.starttls(context=context)
            if settings.SMTP_USERNAME:
                server.login(settings.SMTP_USERNAME, settings.SMTP_PASSWORD)
            server.send_message(msg)
        finally:
            try:
                server.quit()
            except smtplib.SMTPException:
                pass
        return "smtp"
    if settings.is_production:
        raise RuntimeError("email is not configured (ALGOPATH_SMTP_HOST / ALGOPATH_EMAIL_FROM)")
    # Development: keep the message where a developer can open it. The kind is
    # in the name so "did the reset email go out?" is answered by looking.
    settings.EMAIL_OUTBOX_DIR.mkdir(parents=True, exist_ok=True)
    stamp = dt.datetime.now().strftime("%Y%m%d-%H%M%S-%f")
    path = settings.EMAIL_OUTBOX_DIR / f"{stamp}-{kind}.eml"
    path.write_bytes(bytes(msg))
    return str(path)


def send_due(limit: int = 20) -> int:
    """Send what is due. Safe with several workers: each row is claimed first."""
    sent = 0
    now = utcnow()
    with SessionLocal() as db:
        due = list(db.scalars(
            select(EmailOutbox.id).where(or_(
                (EmailOutbox.status == "pending") & (EmailOutbox.next_attempt_at <= now),
                (EmailOutbox.status == "sending") & (EmailOutbox.claimed_at < now - STALE_CLAIM),
            )).order_by(EmailOutbox.id).limit(limit)))
    for row_id in due:
        with SessionLocal() as db:
            claimed = db.execute(
                update(EmailOutbox).where(
                    EmailOutbox.id == row_id,
                    or_(EmailOutbox.status == "pending",
                        (EmailOutbox.status == "sending")
                        & (EmailOutbox.claimed_at < utcnow() - STALE_CLAIM)))
                .values(status="sending", claimed_at=utcnow())
                .execution_options(synchronize_session=False)).rowcount == 1
            db.commit()
            if not claimed:
                continue
            row = db.get(EmailOutbox, row_id)
            try:
                where = _deliver(_message(row), row.kind)
            except Exception as exc:  # noqa: BLE001 — any failure is retried or recorded
                row.attempts += 1
                row.last_error = f"{type(exc).__name__}: {exc}"[:255]
                if row.attempts > len(BACKOFF_S) or (settings.is_production
                                                     and not settings.email_configured):
                    row.status = "failed"
                    if row.sensitive:
                        row.body_text = row.body_html = ""
                else:
                    row.status = "pending"
                    row.next_attempt_at = utcnow() + dt.timedelta(
                        seconds=BACKOFF_S[row.attempts - 1])
                db.commit()
                log.warning("email %s (%s) not sent, attempt %s: %s",
                            row.id, row.kind, row.attempts, row.last_error)
                continue
            row.status = "sent"
            row.sent_at = utcnow()
            row.attempts += 1
            if row.sensitive:
                row.body_text = row.body_html = ""
            db.commit()
            sent += 1
            log.info("email %s (%s) delivered via %s", row.id, row.kind,
                     "smtp" if where == "smtp" else f"the development outbox: {where}")
    return sent
