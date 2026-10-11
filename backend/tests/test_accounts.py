# -*- coding: utf-8 -*-
"""Looking after an account that exists: verification, reset, and the mailer.

Nobody signs themselves up, so every account here is made the way the
administrator makes one. What these tests cover is what the holder of an
account can then do with it, and the email machinery underneath: a
verification link, a password-reset link, one-time links that are stored only
as hashes and forgotten once sent, and a worker that reports failure instead
of pretending.

That public registration is absent from the backend — not merely hidden — is
proved in test_private_platform.py.
"""
from __future__ import annotations

import datetime as dt
import re
import secrets

import pytest

# MUST come first: importing test_api points the application at the throwaway
# database before anything from backend.app is loaded.
from .test_api import ADMIN, TURKISH_LEARNER, auth, client, _seed  # noqa: F401

from sqlalchemy import select  # noqa: E402

from backend.app import emailer  # noqa: E402
from backend.app.config import settings  # noqa: E402
from backend.app.database import SessionLocal  # noqa: E402
from backend.app.models import AccountToken, EmailOutbox, RefreshToken, User  # noqa: E402
from backend.app.ratelimit import per_account  # noqa: E402

PASSWORD = "Learner-Password-9!x"


def new_email(prefix: str = "learner") -> str:
    return f"{prefix}.{secrets.token_hex(4)}@signup-qa.com"


def learner(client, site="english", *, email=None, verified=False) -> tuple[str, str]:
    """An account the administrator made, signed in. Returns (email, token).

    Unverified by default, because the tests below are about confirming an
    address and the link that does it.
    """
    from .helpers import PASSWORD as HELPER_PASSWORD, make_account
    address = email or new_email()
    make_account(name="New Student", email=address, verified=verified)
    r = client.post(f"/api/{site}/auth/login",
                    json={"email": address, "password": HELPER_PASSWORD})
    assert r.status_code == 200, r.text
    return address, r.json()["access_token"]


def ask_for_verification(client, token, site="english") -> None:
    """Send the holder of the account a verification link.

    An account an administrator creates is not asked to confirm its address
    before it can be used, so the message exists only once it is asked for —
    which is what the account page's "resend" button does.
    """
    r = client.post(f"/api/{site}/auth/verify-email/resend", headers=auth(token))
    assert r.status_code == 202, r.text


def outbox(to: str, kind: str) -> list[EmailOutbox]:
    with SessionLocal() as db:
        return list(db.scalars(select(EmailOutbox).where(
            EmailOutbox.to_address == to, EmailOutbox.kind == kind).order_by(EmailOutbox.id)))


def link_token(message: EmailOutbox) -> str:
    match = re.search(r"token=([A-Za-z0-9_-]+)", message.body_text)
    assert match, "the email carries no link"
    return match.group(1)


@pytest.fixture(autouse=True)
def _generous_limits(monkeypatch):
    monkeypatch.setattr(settings, "RESET_LIMIT", 1000)
    per_account.reset()


# ---------------------------------------------------------------- sign-up --
# The sign-up tests that stood here are gone with the route they tested. That
# nothing can create an account from outside is proved in
# test_private_platform.py, which also covers the two ways the administrator
# makes one.

# ------------------------------------------------------ email verification --
def test_the_verification_link_verifies_the_address_once(client):
    email, token = learner(client, "english")
    ask_for_verification(client, token)
    message = outbox(email, "verify_email")[-1]
    assert message.sensitive
    raw = link_token(message)
    assert "/english/verify-email?token=" in message.body_text

    ok = client.post("/api/english/auth/verify-email", json={"token": raw})
    assert ok.status_code == 200 and ok.json()["verified"] is True
    me = client.get("/api/english/auth/me", headers=auth(token)).json()
    assert me["email_verified_at"] is not None
    # A second click on the same link: still verified, nothing new happens.
    again = client.post("/api/english/auth/verify-email", json={"token": raw})
    assert again.status_code == 200 and again.json()["verified"] is True
    client.cookies.clear()


def test_a_forged_or_expired_verification_link_is_refused(client):
    email, token = learner(client, "english")
    ask_for_verification(client, token)
    raw = link_token(outbox(email, "verify_email")[-1])
    assert client.post("/api/english/auth/verify-email",
                       json={"token": "x" * 43}).status_code == 400
    with SessionLocal() as db:
        for row in db.scalars(select(AccountToken).where(AccountToken.email == email)):
            row.expires_at = row.created_at - dt.timedelta(minutes=1)
        db.commit()
    assert client.post("/api/english/auth/verify-email", json={"token": raw}).status_code == 400
    client.cookies.clear()


def test_verification_can_be_resent_and_only_the_newest_link_works(client):
    email, token = learner(client, "english")
    ask_for_verification(client, token)
    first = link_token(outbox(email, "verify_email")[-1])
    r = client.post("/api/english/auth/verify-email/resend", headers=auth(token))
    assert r.status_code == 202
    second = link_token(outbox(email, "verify_email")[-1])
    assert first != second
    assert client.post("/api/english/auth/verify-email", json={"token": first}).status_code == 400
    assert client.post("/api/english/auth/verify-email", json={"token": second}).status_code == 200
    client.cookies.clear()


def test_only_hashes_of_links_are_stored(client):
    email, token = learner(client, "english")
    ask_for_verification(client, token)
    raw = link_token(outbox(email, "verify_email")[-1])
    with SessionLocal() as db:
        stored = [row.token_hash for row in db.scalars(
            select(AccountToken).where(AccountToken.email == email))]
    assert stored and raw not in stored
    client.cookies.clear()


# --------------------------------------------------------- password reset --
def test_a_password_can_be_reset_by_email(client):
    email, _token = learner(client, "turkish")
    client.cookies.clear()
    r = client.post("/api/turkish/auth/password-reset", json={"email": email})
    assert r.status_code == 202
    message = outbox(email, "password_reset")[-1]
    raw = link_token(message)
    assert "/turkish/reset-password?token=" in message.body_text

    new_password = "Brand-New-Password-7$q"
    done = client.post("/api/turkish/auth/password-reset/confirm", json={
        "token": raw, "new_password": new_password, "new_password_confirmation": new_password})
    assert done.status_code == 200, done.text
    assert client.post("/api/turkish/auth/login",
                       json={"email": email, "password": PASSWORD}).status_code == 401
    assert client.post("/api/turkish/auth/login",
                       json={"email": email, "password": new_password}).status_code == 200
    # The link works once.
    again = client.post("/api/turkish/auth/password-reset/confirm", json={
        "token": raw, "new_password": new_password, "new_password_confirmation": new_password})
    assert again.status_code == 400
    # And a confirmation, without any link in it, goes to the learner.
    changed = outbox(email, "password_changed")
    assert changed and "token=" not in changed[-1].body_text
    client.cookies.clear()


def test_a_reset_ends_every_existing_session(client):
    email, _token = learner(client, "english")
    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == email))
        live_before = db.query(RefreshToken).filter(RefreshToken.user_id == user.id,
                                                    RefreshToken.revoked_at.is_(None)).count()
    assert live_before >= 1
    client.cookies.clear()
    client.post("/api/english/auth/password-reset", json={"email": email})
    raw = link_token(outbox(email, "password_reset")[-1])
    new_password = "Another-New-Password-1#z"
    client.post("/api/english/auth/password-reset/confirm", json={
        "token": raw, "new_password": new_password, "new_password_confirmation": new_password})
    with SessionLocal() as db:
        live_after = db.query(RefreshToken).filter(RefreshToken.user_id == user.id,
                                                   RefreshToken.revoked_at.is_(None)).count()
        assert live_after == 0
        assert db.get(User, user.id).email_verified_at is not None


def test_a_reset_request_answers_the_same_for_unknown_addresses(client):
    known = new_email()
    learner(client, "english", email=known)
    client.cookies.clear()
    unknown = new_email("nobody")
    a = client.post("/api/english/auth/password-reset", json={"email": known})
    b = client.post("/api/english/auth/password-reset", json={"email": unknown})
    assert a.status_code == b.status_code == 202
    assert a.json() == b.json()
    assert outbox(unknown, "password_reset") == []


def test_a_reset_needs_matching_strong_passwords(client):
    email, _token = learner(client, "english")
    client.cookies.clear()
    client.post("/api/english/auth/password-reset", json={"email": email})
    raw = link_token(outbox(email, "password_reset")[-1])
    weak = client.post("/api/english/auth/password-reset/confirm", json={
        "token": raw, "new_password": "short", "new_password_confirmation": "short"})
    assert weak.status_code == 422
    mismatch = client.post("/api/english/auth/password-reset/confirm", json={
        "token": raw, "new_password": "Good-Password-12!", "new_password_confirmation": "Other-1!"})
    assert mismatch.status_code == 422
    # A refused attempt did not spend the link.
    ok = client.post("/api/english/auth/password-reset/confirm", json={
        "token": raw, "new_password": "Good-Password-12!",
        "new_password_confirmation": "Good-Password-12!"})
    assert ok.status_code == 200


def test_an_expired_reset_link_is_refused(client):
    email, _token = learner(client, "english")
    client.cookies.clear()
    client.post("/api/english/auth/password-reset", json={"email": email})
    raw = link_token(outbox(email, "password_reset")[-1])
    with SessionLocal() as db:
        for row in db.scalars(select(AccountToken).where(AccountToken.email == email,
                                                         AccountToken.purpose == "reset_password")):
            row.expires_at = row.created_at - dt.timedelta(seconds=1)
        db.commit()
    r = client.post("/api/english/auth/password-reset/confirm", json={
        "token": raw, "new_password": "Good-Password-12!",
        "new_password_confirmation": "Good-Password-12!"})
    assert r.status_code == 400


def test_reset_is_refused_honestly_when_production_cannot_send_email(client, monkeypatch):
    monkeypatch.setattr(settings, "ENV", "production")
    monkeypatch.setattr(settings, "SMTP_HOST", "")
    r = client.post("/api/english/auth/password-reset", json={"email": new_email()})
    assert r.status_code == 503
    assert "not available" in r.json()["detail"]


def test_reset_requests_are_rate_limited(client, monkeypatch):
    monkeypatch.setattr(settings, "RESET_LIMIT", 2)
    per_account.reset()
    email = new_email()
    codes = [client.post("/api/english/auth/password-reset", json={"email": email}).status_code
             for _ in range(3)]
    assert codes == [202, 202, 429]


def test_the_reset_link_opens_the_server_the_learner_asked_from(client):
    """Development has no public address, so the link follows the page.

    The old fallback wrote http://localhost:5173 into every development link,
    whatever port the server was on, so the message arrived with a link that
    opened nothing.
    """
    email, _token = learner(client, "english")
    client.cookies.clear()
    r = client.post("/api/english/auth/password-reset", json={"email": email},
                    headers={"Origin": "http://testserver"})
    assert r.status_code == 202
    assert "http://testserver/english/reset-password?token=" in outbox(email, "password_reset")[-1].body_text


def test_a_production_reset_link_ignores_the_address_the_caller_claims(client, monkeypatch):
    """A link built from the caller's own headers is a link they choose."""
    email, _token = learner(client, "english")
    client.cookies.clear()
    monkeypatch.setattr(settings, "ENV", "production")
    monkeypatch.setattr(settings, "SMTP_HOST", "smtp.example.com")
    monkeypatch.setattr(settings, "EMAIL_FROM", "OS Academy <no-reply@example.com>")
    monkeypatch.setattr(settings, "PUBLIC_URL", "https://osacademy.example")
    r = client.post("/api/english/auth/password-reset", json={"email": email},
                    headers={"Origin": "http://testserver"})
    assert r.status_code == 202
    body = outbox(email, "password_reset")[-1].body_text
    assert "https://osacademy.example/english/reset-password?token=" in body
    assert "testserver" not in body


def test_development_says_the_message_was_written_not_sent(client):
    """And says it identically for an address with no account."""
    known = new_email()
    learner(client, "english", email=known)
    client.cookies.clear()
    mine = client.post("/api/english/auth/password-reset", json={"email": known}).json()
    theirs = client.post("/api/english/auth/password-reset", json={"email": new_email()}).json()
    assert emailer.delivery() == "outbox"
    assert "outbox" in mine["delivery"] and mine == theirs


# ------------------------------------------------------------------ email --
def test_a_written_message_is_named_after_what_it_is(client, tmp_path, monkeypatch):
    monkeypatch.setattr(settings, "EMAIL_OUTBOX_DIR", tmp_path)
    email, _token = learner(client, "english")
    client.cookies.clear()
    client.post("/api/english/auth/password-reset", json={"email": email})
    emailer.send_due(limit=500)
    assert [path.name for path in tmp_path.glob("*-password_reset.eml")], \
        f"no password_reset message in {[p.name for p in tmp_path.glob('*')]}"


def test_the_worker_delivers_queued_email_and_forgets_one_time_links(client, tmp_path, monkeypatch):
    monkeypatch.setattr(settings, "EMAIL_OUTBOX_DIR", tmp_path)
    email, token = learner(client, "english")
    # Something has to be queued for the worker to deliver; a verification
    # link is the one-time kind whose body must not survive being sent.
    ask_for_verification(client, token)
    client.cookies.clear()
    assert emailer.send_due(limit=500) >= 1
    written = list(tmp_path.glob("*.eml"))
    assert any(email in path.read_text(encoding="utf-8", errors="replace") for path in written)
    message = outbox(email, "verify_email")[-1]
    assert message.status == "sent"
    assert message.body_text == "" and message.body_html == "", "a sent link must not stay stored"


def test_production_without_smtp_marks_email_failed_instead_of_pretending(monkeypatch):
    emailer.queue(kind="test", to=new_email(), subject="s", text="t")
    monkeypatch.setattr(settings, "ENV", "production")
    monkeypatch.setattr(settings, "SMTP_HOST", "")
    emailer.send_due(limit=500)
    with SessionLocal() as db:
        rows = list(db.scalars(select(EmailOutbox).where(EmailOutbox.kind == "test")))
    assert rows and all(row.status == "failed" for row in rows)
    assert all("not configured" in row.last_error for row in rows)


def test_a_duplicate_event_queues_one_email():
    key = f"dedupe-{secrets.token_hex(4)}"
    assert emailer.queue(kind="t2", to=new_email(), subject="s", text="t", dedupe_key=key)
    assert not emailer.queue(kind="t2", to=new_email(), subject="s", text="t", dedupe_key=key)


# ------------------------------------------------------------ the gate ---
@pytest.mark.parametrize("page", ["forgot-password", "reset-password", "verify-email",
                                  "login"])
def test_account_pages_open_without_a_session(client, page):
    client.cookies.clear()
    for site in ("programming", "turkish", "kurdish", "english"):
        r = client.get(f"/{site}/{page}", follow_redirects=False)
        assert r.status_code == 200, (site, page, r.status_code)


def test_the_sites_own_pages_stay_closed_without_a_session(client):
    client.cookies.clear()
    r = client.get("/english/lessons", follow_redirects=False)
    assert r.status_code == 303
    assert client.get("/english/signup-extra", follow_redirects=False).status_code == 303


@pytest.mark.parametrize("page", ["terms", "privacy", "refunds"])
def test_policy_pages_are_public(client, page):
    client.cookies.clear()
    assert client.get(f"/{page}", follow_redirects=False).status_code == 200
