# -*- coding: utf-8 -*-
"""The administrator's console: accounts, passwords, privileges and the record.

What is pinned here is what an administrator may do and what they may never
see. An administrator creates and edits accounts, resets passwords, changes
roles, deactivates and deletes — and every one of those is written to the
audit log with who did it. No response, log entry or audit detail ever carries
a password or its hash: a password can be replaced, never read back.

A learner reaches none of it, whatever id they put in the request.
"""
from __future__ import annotations

import secrets

from .test_api import (  # noqa: F401  (fixtures first: they point the app at the test database)
    ADMIN, ENGLISH_LEARNER, STUDENT, TURKISH_LEARNER, _seed, auth, client, login, signin, user_id,
)

import pytest  # noqa: E402
from sqlalchemy import func, select  # noqa: E402

from backend.app.database import SessionLocal  # noqa: E402
from backend.app.models import (  # noqa: E402
    Answer, AuditLog, CourseEnrollment, Paper, PlatformProgress, Product, Purchase, User, utcnow,
)
from backend.app.ratelimit import per_account  # noqa: E402

CONSOLE = "/api/programming/admin"
ACADEMY = "/api/programming/admin/academy"
STRONG = "Console-Made-Pass-9!x"


@pytest.fixture(autouse=True)
def _write_limit_reset():
    per_account.reset()


def admin(client) -> str:
    return signin(client, ADMIN)


def new_address(tag: str = "") -> str:
    return f"console.{tag}{secrets.token_hex(4)}@academy-qa.com"


def create(client, token, **overrides) -> dict:
    # "password" rather than the default setup link: these tests sign in with
    # the password straight afterwards, which is the path a teacher uses when
    # email cannot be delivered.
    body = {"email": new_address(), "onboarding": "password", "password": STRONG,
            "full_name": "Console Learner",
            "role": "student", "site": "turkish", "must_change_password": True}
    body.update(overrides)
    return client.post(f"{CONSOLE}/users", headers=auth(token), json=body)


def account(client, token, uid: int) -> dict:
    r = client.get(f"{ACADEMY}/users/{uid}", headers=auth(token))
    assert r.status_code == 200, r.text
    return r.json()


def audit_actions(target: str) -> list[str]:
    with SessionLocal() as db:
        return list(db.scalars(select(AuditLog.action).where(AuditLog.target_email == target)
                               .order_by(AuditLog.id)))


# ------------------------------------------------------------ creating ----
def test_an_administrator_creates_an_account_that_can_sign_in(client):
    token = admin(client)
    address = new_address("made.")
    made = create(client, token, email=address, admin_note="Scholarship agreed by the director.")
    assert made.status_code == 201, made.text
    body = made.json()
    assert body["email"] == address and body["role"] == "student"
    assert "password" not in made.text.lower() or "must_change_password" in made.text
    assert "$argon2" not in made.text, "no hash in the answer"

    # The password the administrator chose is the one that signs in, and the
    # account holds the course it was made for.
    client.cookies.clear()
    signed_in = client.post("/api/turkish/auth/login", json={"email": address, "password": STRONG})
    assert signed_in.status_code == 200
    me = signed_in.json()["user"]
    assert me["course_access"] == {"programming": False, "turkish": True,
                                   "kurdish": False, "english": False}
    assert me["must_change_password"] is True
    assert "admin_note" not in signed_in.text, "the administrator's note is not the learner's to read"
    client.cookies.clear()

    boss = admin(client)
    detail = account(client, boss, body["id"])
    assert detail["account"]["admin_note"] == "Scholarship agreed by the director."
    assert "user.created" in audit_actions(address)
    client.cookies.clear()


def test_an_account_can_be_made_without_a_course(client):
    token = admin(client)
    made = create(client, token, grant_access=False)
    assert made.status_code == 201, made.text
    assert account(client, token, made.json()["id"])["enrollments"] == []
    client.cookies.clear()


def test_two_accounts_cannot_share_an_address(client):
    token = admin(client)
    address = new_address("twice.")
    assert create(client, token, email=address).status_code == 201
    again = create(client, token, email=address)
    assert again.status_code == 409
    assert "already" in again.json()["detail"]
    client.cookies.clear()


def test_a_weak_password_is_refused(client):
    token = admin(client)
    refused = create(client, token, password="short")
    assert refused.status_code == 422
    client.cookies.clear()


# ------------------------------------------------------------- editing ----
def test_an_administrator_edits_an_account_without_touching_its_password(client):
    token = admin(client)
    address = new_address("edit.")
    uid = create(client, token, email=address).json()["id"]

    moved = new_address("moved.")
    edited = client.patch(f"{CONSOLE}/users/{uid}", headers=auth(token), json={
        "full_name": "Renamed Learner", "email": moved, "admin_note": "Moved address on request."})
    assert edited.status_code == 200, edited.text

    detail = account(client, token, uid)["account"]
    assert detail["name"] == "Renamed Learner" and detail["email"] == moved
    assert detail["email_verified_at"] is None, "a new address is not verified by moving it"
    assert detail["admin_note"] == "Moved address on request."

    # An administrator may record that they checked the address themselves.
    assert client.patch(f"{CONSOLE}/users/{uid}", headers=auth(token),
                        json={"email_verified": True}).status_code == 200
    assert account(client, token, uid)["account"]["email_verified_at"] is not None

    # The password still signs in: editing the account never changed it.
    client.cookies.clear()
    assert client.post("/api/turkish/auth/login",
                       json={"email": moved, "password": STRONG}).status_code == 200
    client.cookies.clear()
    assert "user.updated" in audit_actions(moved)


def test_an_address_another_account_holds_is_refused(client):
    token = admin(client)
    mine = create(client, token).json()
    theirs = create(client, token).json()
    clash = client.patch(f"{CONSOLE}/users/{mine['id']}", headers=auth(token),
                         json={"email": theirs["email"]})
    assert clash.status_code == 409
    assert account(client, token, mine["id"])["account"]["email"] == mine["email"]
    client.cookies.clear()


def test_deactivating_an_account_ends_its_sessions_and_reactivating_restores_it(client):
    token = admin(client)
    address = new_address("off.")
    uid = create(client, token, email=address).json()["id"]
    client.cookies.clear()

    learner = client.post("/api/turkish/auth/login", json={"email": address, "password": STRONG})
    learner_token = learner.json()["access_token"]
    assert client.get("/api/turkish/auth/me", headers=auth(learner_token)).status_code == 200
    client.cookies.clear()

    boss = admin(client)
    off = client.patch(f"{CONSOLE}/users/{uid}", headers=auth(boss), json={"is_active": False})
    assert off.status_code == 200 and off.json()["is_active"] is False
    assert client.get("/api/turkish/auth/me", headers=auth(learner_token)).status_code == 401, \
        "the session ends the moment the account is deactivated"
    client.cookies.clear()
    refused = client.post("/api/turkish/auth/login", json={"email": address, "password": STRONG})
    assert refused.status_code == 403

    client.cookies.clear()
    boss = admin(client)
    assert client.patch(f"{CONSOLE}/users/{uid}", headers=auth(boss),
                        json={"is_active": True}).status_code == 200
    client.cookies.clear()
    assert client.post("/api/turkish/auth/login",
                       json={"email": address, "password": STRONG}).status_code == 200
    client.cookies.clear()
    assert audit_actions(address).count("user.updated") >= 2


def test_an_administrator_cannot_lock_the_academy_out_of_itself(client):
    """Guards that protect the console: your own role, your own account, and
    the last administrator standing."""
    token = admin(client)
    me = user_id(ADMIN)
    assert client.patch(f"{CONSOLE}/users/{me}", headers=auth(token),
                        json={"role": "student"}).status_code == 400
    assert client.patch(f"{CONSOLE}/users/{me}", headers=auth(token),
                        json={"is_active": False}).status_code == 400
    assert client.delete(f"{CONSOLE}/users/{me}", headers=auth(token)).status_code == 400
    client.cookies.clear()


# ------------------------------------------------------------ passwords ----
def test_an_administrator_resets_a_password_but_can_never_read_one(client):
    token = admin(client)
    address = new_address("reset.")
    uid = create(client, token, email=address).json()["id"]

    # Nothing an administrator can read carries the password or its hash.
    for url in (f"{CONSOLE}/users", f"{CONSOLE}/users/{uid}", f"{ACADEMY}/users/{uid}",
                f"{ACADEMY}/users?q={address}", f"{ACADEMY}/audit"):
        text = client.get(url, headers=auth(token)).text.lower()
        for secret in ("password_hash", "$argon2", STRONG.lower(), "token_hash"):
            assert secret not in text, f"{url} exposed {secret}"

    replacement = "Replaced-Pass-4!zq"
    reset = client.post(f"{CONSOLE}/users/{uid}/password", headers=auth(token),
                        json={"new_password": replacement, "must_change_password": True})
    assert reset.status_code == 200
    assert replacement not in reset.text and "$argon2" not in reset.text

    client.cookies.clear()
    assert client.post("/api/turkish/auth/login",
                       json={"email": address, "password": STRONG}).status_code == 401, \
        "the old password stops working"
    fresh = client.post("/api/turkish/auth/login", json={"email": address, "password": replacement})
    assert fresh.status_code == 200 and fresh.json()["user"]["must_change_password"] is True
    client.cookies.clear()

    with SessionLocal() as db:
        rows = list(db.scalars(select(AuditLog).where(AuditLog.target_email == address)))
    assert any(row.action == "user.password_reset" for row in rows)
    for row in rows:
        recorded = f"{row.detail}".lower()
        assert replacement.lower() not in recorded and "argon2" not in recorded, \
            "a password never reaches the audit log"


def test_a_password_reset_that_does_not_meet_the_policy_is_refused(client):
    token = admin(client)
    uid = create(client, token).json()["id"]
    weak = client.post(f"{CONSOLE}/users/{uid}/password", headers=auth(token),
                       json={"new_password": "password", "must_change_password": True})
    assert weak.status_code == 422
    client.cookies.clear()


# ------------------------------------------------------------- deleting ----
def test_deleting_an_account_keeps_the_money_and_the_record(client):
    """Deletion removes the account and what belongs to it, but a purchase is
    a financial record: it stays, with no account attached."""
    token = admin(client)
    address = new_address("gone.")
    uid = create(client, token, email=address).json()["id"]
    with SessionLocal() as db:
        product_id = db.scalar(select(Product.id).where(Product.slug == "turkishpath"))
        db.add(Purchase(public_id=f"OSA-{secrets.token_hex(4).upper()}", user_id=uid,
                        buyer_site="turkish", buyer_email=address, product_id=product_id,
                        product_title="Turkish", price_cents=30000, currency="USD", token="USDT",
                        network="TRX", receiving_address="TEST-ONLY",
                        amount_due_micros=300_137_000, environment="test", status="confirmed",
                        expires_at=utcnow()))
        db.commit()

    # Something saved in every table that belongs to an account.
    learner = client.post("/api/turkish/auth/login", json={"email": address, "password": STRONG})
    learner_token = learner.json()["access_token"]
    assert client.put("/api/turkish/progress", headers=auth(learner_token), json={
        "data": {"turkishpath:v1:gone": "x"}, "base_revision": None}).status_code == 200
    client.cookies.clear()
    token = admin(client)

    assert client.delete(f"{CONSOLE}/users/{uid}", headers=auth(token)).status_code == 204
    with SessionLocal() as db:
        assert db.get(User, uid) is None
        # What belonged to the account goes with it...
        assert db.scalars(select(CourseEnrollment).where(CourseEnrollment.user_id == uid)).all() == []
        assert db.scalars(select(PlatformProgress).where(PlatformProgress.user_id == uid)).all() == []
        # ...and what the academy has to keep, stays.
        kept = list(db.scalars(select(Purchase).where(Purchase.buyer_email == address)))
        assert len(kept) == 1 and kept[0].user_id is None, "the purchase survives the account"
        # This sale was made up for the test: take it back out, so the academy's
        # own figures (the payments overview, the go-live check) still add up.
        db.delete(kept[0])
        db.commit()
    assert "user.deleted" in audit_actions(address), "the record of the account remains"
    assert "user.created" in audit_actions(address)
    client.cookies.clear()


# ------------------------------------------------------- the audit trail ----
def test_an_administrator_clears_exam_results_and_keeps_everything_else(client):
    """The one administrative route that had no interface, end to end.

    The papers and their answers go; the account, its courses and its saved
    lesson progress stay, and the audit log says who did it.
    """
    token = admin(client)
    made = create(client, token, site="programming", must_change_password=False)
    assert made.status_code == 201, made.text
    learner = made.json()
    learner_token = signin(client, ("programming", learner["email"], STRONG))

    # The learner sits a paper, and answers a question on it.
    paper = client.get("/api/programming/exam/paper", headers=auth(learner_token))
    assert paper.status_code == 200, paper.text
    question = paper.json()["questions"][0]
    client.post("/api/programming/exam/answer", headers=auth(learner_token),
                json={"question_id": question["id"], "choice_index": 0})
    with SessionLocal() as db:
        before = db.scalar(select(func.count(Paper.id)).where(Paper.user_id == learner["id"]))
    assert before == 1, "the learner has no paper to clear"

    cleared = client.post(f"{CONSOLE}/users/{learner['id']}/reset-progress", headers=auth(token))
    assert cleared.status_code == 200, cleared.text
    assert cleared.json()["papers_sat"] == 0 and cleared.json()["answered"] == 0

    with SessionLocal() as db:
        assert db.scalar(select(func.count(Paper.id)).where(Paper.user_id == learner["id"])) == 0
        assert db.scalar(select(func.count(Answer.id)).where(Answer.user_id == learner["id"])) == 0
    after = account(client, token, learner["id"])
    assert after["account"]["is_active"] is True
    assert [row["course"]["slug"] for row in after["enrollments"]] == ["aigopath"], \
        "clearing results took the course away"
    assert "user.progress_reset" in audit_actions(learner["email"])
    # And the account still signs in: nothing about it was changed.
    assert login(client, ("programming", learner["email"], STRONG)).status_code == 200


def test_a_learner_cannot_clear_anyones_exam_results(client):
    token = admin(client)
    victim = create(client, token, site="programming", must_change_password=False).json()
    learner_token = signin(client, STUDENT)
    refused = client.post(f"{CONSOLE}/users/{victim['id']}/reset-progress", headers=auth(learner_token))
    assert refused.status_code == 403


def test_the_audit_trail_lists_what_administrators_did_and_never_a_secret(client):
    token = admin(client)
    address = new_address("trail.")
    uid = create(client, token, email=address).json()["id"]
    client.patch(f"{CONSOLE}/users/{uid}", headers=auth(token), json={"full_name": "Trail"})
    client.post(f"{CONSOLE}/users/{uid}/password", headers=auth(token),
                json={"new_password": "Another-Pass-7!kq", "must_change_password": False})

    page = client.get(f"{ACADEMY}/audit", headers=auth(token), params={"q": address}).json()
    assert page["total"] >= 3
    actions = [row["action"] for row in page["items"]]
    assert {"user.created", "user.updated", "user.password_reset"} <= set(actions)
    for row in page["items"]:
        assert row["actor"] == ADMIN[1] and row["target"] == address
        assert row["at"]
    assert "user.created" in page["actions"], "the filter offers the actions actually recorded"

    only = client.get(f"{ACADEMY}/audit", headers=auth(token),
                      params={"q": address, "action": "user.created"}).json()
    assert [row["action"] for row in only["items"]] == ["user.created"]

    body = client.get(f"{ACADEMY}/audit", headers=auth(token), params={"per_page": 100}).text.lower()
    for secret in ("password_hash", "$argon2", "another-pass", "token_hash"):
        assert secret not in body, secret
    client.cookies.clear()


def test_an_accounts_page_shows_its_own_history(client):
    token = admin(client)
    address = new_address("history.")
    uid = create(client, token, email=address).json()["id"]
    client.patch(f"{CONSOLE}/users/{uid}", headers=auth(token), json={"full_name": "Historic"})
    history = account(client, token, uid)["history"]
    actions = [row["action"] for row in history]
    assert actions[0] == "user.updated", "newest first"
    assert "user.created" in actions and "enrollment.granted" in actions
    assert all(row["target"] == address for row in history)
    assert all(row["actor"] == ADMIN[1] for row in history)
    client.cookies.clear()


# ----------------------------------------------------------- the listing ----
def test_the_account_list_sorts_on_the_server(client):
    token = admin(client)
    tag = secrets.token_hex(3)
    names = ["Zoe Last", "Adam First", "Mary Middle"]
    for name in names:
        create(client, token, email=new_address(f"{tag}."), full_name=f"{name} {tag}")
    by_name = client.get(f"{ACADEMY}/users", headers=auth(token),
                         params={"q": tag, "sort": "name"}).json()
    assert [row["name"].split()[0] for row in by_name["items"]] == ["Adam", "Mary", "Zoe"]
    assert by_name["sort"] == "name"
    newest = client.get(f"{ACADEMY}/users", headers=auth(token),
                        params={"q": tag, "sort": "newest"}).json()
    assert [row["name"].split()[0] for row in newest["items"]] == ["Mary", "Adam", "Zoe"]
    assert all(row["course_count"] == len(row["courses"]) for row in newest["items"])
    assert client.get(f"{ACADEMY}/users", headers=auth(token),
                      params={"sort": "sideways"}).status_code == 422
    client.cookies.clear()


# --------------------------------------------------------- who may do it ----
def test_a_learner_can_do_none_of_it(client):
    """Every administrative route, with a learner's session and other people's
    ids in the path."""
    token = signin(client, STUDENT)
    victim = user_id(TURKISH_LEARNER)
    attempts = [
        ("POST", f"{CONSOLE}/users", {"email": new_address("evil."), "password": STRONG,
                                      "role": "admin"}),
        ("PATCH", f"{CONSOLE}/users/{victim}", {"full_name": "Taken over"}),
        ("PATCH", f"{CONSOLE}/users/{user_id(STUDENT)}", {"role": "admin"}),
        ("POST", f"{CONSOLE}/users/{victim}/password", {"new_password": "Hijacked-Pass-9!x"}),
        ("POST", f"{CONSOLE}/users/{victim}/unlock", {}),
        ("POST", f"{CONSOLE}/users/{victim}/reset-progress", {}),
        ("DELETE", f"{CONSOLE}/users/{victim}", None),
        ("GET", f"{ACADEMY}/audit", None),
    ]
    for method, url, body in attempts:
        r = client.request(method, url, headers=auth(token),
                           json=body if body is not None else None)
        assert r.status_code == 403, f"{method} {url} answered {r.status_code}"

    # Nothing moved: the learner is still a learner, and the other account is intact.
    with SessionLocal() as db:
        assert db.get(User, user_id(STUDENT)).role == "student"
        assert db.get(User, victim).full_name != "Taken over"
    client.cookies.clear()


def test_the_console_refuses_anonymous_requests(client):
    client.cookies.clear()
    for method, url in [("GET", f"{CONSOLE}/users"), ("POST", f"{CONSOLE}/users"),
                        ("PATCH", f"{CONSOLE}/users/1"), ("DELETE", f"{CONSOLE}/users/1"),
                        ("POST", f"{CONSOLE}/users/1/password"), ("GET", f"{ACADEMY}/audit")]:
        assert client.request(method, url, json={}).status_code == 401, url
