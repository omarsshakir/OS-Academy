# -*- coding: utf-8 -*-
"""Self-service accounts: sign-up, email verification and password reset.

Every account here is created through the public API, exactly as a learner
would, and has to behave exactly like one an administrator created: same
password hashing, same session, same site isolation.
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


def register(client, site="english", *, email=None, password=PASSWORD, confirm=None,
             name="New Learner", terms=True, headers=None):
    return client.post(f"/api/{site}/auth/register", headers=headers or {}, json={
        "full_name": name, "email": email or new_email(), "password": password,
        "password_confirmation": password if confirm is None else confirm,
        "accept_terms": terms})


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
    monkeypatch.setattr(settings, "SIGNUP_LIMIT", 1000)
    monkeypatch.setattr(settings, "RESET_LIMIT", 1000)
    per_account.reset()


# ---------------------------------------------------------------- sign-up --
def test_a_learner_can_sign_up_and_is_signed_in(client):
    email = new_email()
    r = register(client, "english", email=email, name="  Amal   Hassan ")
    assert r.status_code == 201, r.text
    body = r.json()
    # One academy account, whichever course page the learner signed up from --
    # and it opens no course by itself: an enrollment does.
    assert body["user"]["site"] == "all"
    assert not any(body["user"]["course_access"].values())
    assert body["user"]["role"] == "student"
    assert body["user"]["full_name"] == "Amal Hassan"
    assert body["user"]["signup_source"] == "self"
    assert body["user"]["email_verified_at"] is None
    assert body["verification_email"] == "queued"
    assert "osacademy_refresh" in r.cookies, "signing up signs the learner in"
    assert "password" not in r.text.lower().replace("must_change_password", "")
    me = client.get("/api/english/auth/me", headers=auth(body["access_token"]))
    assert me.status_code == 200 and me.json()["email"] == email

    # The same kind of account an administrator creates: argon2id, one site.
    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == email))
        assert user.password_hash.startswith("$argon2id$")
        assert user.terms_accepted_at is not None
    client.cookies.clear()


def test_a_signed_up_learner_can_sign_out_and_in_again(client):
    email = new_email()
    assert register(client, "turkish", email=email).status_code == 201
    assert client.post("/api/turkish/auth/logout").status_code == 204
    client.cookies.clear()
    assert client.post("/api/turkish/auth/refresh").status_code == 401
    r = client.post("/api/turkish/auth/login", json={"email": email, "password": PASSWORD})
    assert r.status_code == 200
    assert r.json()["user"]["site"] == "all"
    # The one account signs in from any course's page: no second sign-up.
    assert client.post("/api/english/auth/login",
                       json={"email": email, "password": PASSWORD}).status_code == 200
    client.cookies.clear()


def test_an_address_signs_up_once_for_the_whole_academy(client):
    email = new_email()
    assert register(client, "kurdish", email=email).status_code == 201
    client.cookies.clear()
    again = register(client, "kurdish", email=email.upper())
    assert again.status_code == 409
    assert "already exists" in again.json()["detail"]
    # Not from another course's page either: the learner already has an
    # account, and takes further courses on it.
    elsewhere = register(client, "english", email=email)
    assert elsewhere.status_code == 409
    client.cookies.clear()


def test_an_administrators_address_cannot_be_registered(client):
    r = register(client, "english", email=ADMIN[1])
    assert r.status_code == 409


def test_an_existing_learners_address_is_refused_on_their_site(client):
    r = register(client, TURKISH_LEARNER[0], email=TURKISH_LEARNER[1])
    assert r.status_code == 409


@pytest.mark.parametrize("password,confirm,message", [
    ("short1!A", None, "at least 12 characters"),
    ("alllowercaseletters", None, "three of"),
    (PASSWORD, PASSWORD + "x", "do not match"),
])
def test_weak_or_mismatched_passwords_are_refused(client, password, confirm, message):
    r = register(client, password=password, confirm=confirm)
    assert r.status_code == 422
    assert message in r.json()["detail"]


def test_terms_must_be_accepted_and_a_name_given(client):
    assert register(client, terms=False).status_code == 422
    assert register(client, name="   ").status_code == 422
    r = client.post("/api/english/auth/register", json={"email": "not-an-address",
                                                         "full_name": "X", "password": PASSWORD,
                                                         "password_confirmation": PASSWORD,
                                                         "accept_terms": True})
    assert r.status_code == 422


def test_sign_up_refuses_another_websites_origin(client):
    r = register(client, headers={"Origin": "https://evil.example"})
    assert r.status_code == 403


def test_an_unknown_site_has_no_sign_up(client):
    assert register(client, "chess").status_code == 404


def test_sign_up_can_be_switched_off(client, monkeypatch):
    monkeypatch.setattr(settings, "SIGNUP_ENABLED", False)
    assert register(client).status_code == 403


def test_sign_ups_are_rate_limited_per_address(client, monkeypatch):
    monkeypatch.setattr(settings, "SIGNUP_LIMIT", 2)
    per_account.reset()
    assert register(client).status_code == 201
    client.cookies.clear()
    assert register(client).status_code == 201
    client.cookies.clear()
    blocked = register(client)
    assert blocked.status_code == 429
    assert blocked.headers.get("retry-after")
    client.cookies.clear()


# ---------------------------------------------------------- verification --
def test_the_verification_link_verifies_the_address_once(client):
    email = new_email()
    r = register(client, "english", email=email)
    token = r.json()["access_token"]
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
    email = new_email()
    register(client, "english", email=email)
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
    email = new_email()
    token = register(client, "english", email=email).json()["access_token"]
    first = link_token(outbox(email, "verify_email")[-1])
    r = client.post("/api/english/auth/verify-email/resend", headers=auth(token))
    assert r.status_code == 202
    second = link_token(outbox(email, "verify_email")[-1])
    assert first != second
    assert client.post("/api/english/auth/verify-email", json={"token": first}).status_code == 400
    assert client.post("/api/english/auth/verify-email", json={"token": second}).status_code == 200
    client.cookies.clear()


def test_only_hashes_of_links_are_stored(client):
    email = new_email()
    register(client, "english", email=email)
    raw = link_token(outbox(email, "verify_email")[-1])
    with SessionLocal() as db:
        stored = [row.token_hash for row in db.scalars(
            select(AccountToken).where(AccountToken.email == email))]
    assert stored and raw not in stored
    client.cookies.clear()


# --------------------------------------------------------- password reset --
def test_a_password_can_be_reset_by_email(client):
    email = new_email()
    register(client, "turkish", email=email)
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
    email = new_email()
    register(client, "english", email=email)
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
    register(client, "english", email=known)
    client.cookies.clear()
    unknown = new_email("nobody")
    a = client.post("/api/english/auth/password-reset", json={"email": known})
    b = client.post("/api/english/auth/password-reset", json={"email": unknown})
    assert a.status_code == b.status_code == 202
    assert a.json() == b.json()
    assert outbox(unknown, "password_reset") == []


def test_a_reset_needs_matching_strong_passwords(client):
    email = new_email()
    register(client, "english", email=email)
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
    email = new_email()
    register(client, "english", email=email)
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
    email = new_email()
    register(client, "english", email=email)
    client.cookies.clear()
    r = client.post("/api/english/auth/password-reset", json={"email": email},
                    headers={"Origin": "http://testserver"})
    assert r.status_code == 202
    assert "http://testserver/english/reset-password?token=" in outbox(email, "password_reset")[-1].body_text


def test_a_production_reset_link_ignores_the_address_the_caller_claims(client, monkeypatch):
    """A link built from the caller's own headers is a link they choose."""
    email = new_email()
    register(client, "english", email=email)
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
    register(client, "english", email=known)
    client.cookies.clear()
    mine = client.post("/api/english/auth/password-reset", json={"email": known}).json()
    theirs = client.post("/api/english/auth/password-reset", json={"email": new_email()}).json()
    assert emailer.delivery() == "outbox"
    assert "outbox" in mine["delivery"] and mine == theirs


# ------------------------------------------------------------------ email --
def test_a_written_message_is_named_after_what_it_is(client, tmp_path, monkeypatch):
    monkeypatch.setattr(settings, "EMAIL_OUTBOX_DIR", tmp_path)
    email = new_email()
    register(client, "english", email=email)
    client.cookies.clear()
    client.post("/api/english/auth/password-reset", json={"email": email})
    emailer.send_due(limit=500)
    assert [path.name for path in tmp_path.glob("*-password_reset.eml")], \
        f"no password_reset message in {[p.name for p in tmp_path.glob('*')]}"


def test_the_worker_delivers_queued_email_and_forgets_one_time_links(client, tmp_path, monkeypatch):
    monkeypatch.setattr(settings, "EMAIL_OUTBOX_DIR", tmp_path)
    email = new_email()
    register(client, "english", email=email)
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
@pytest.mark.parametrize("page", ["signup", "forgot-password", "reset-password", "verify-email",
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
