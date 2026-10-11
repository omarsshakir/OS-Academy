# -*- coding: utf-8 -*-
"""OS Academy is a private platform: the teacher makes every account.

This replaces the suite that tested the approval queue. That queue existed to
decide what to do about visitors who signed themselves up, and nobody can do
that any more, so the things worth proving have changed:

  1. there is no public registration, on the backend and not merely in the UI;
  2. an account the administrator creates works, by setup link or by password;
  3. a student reaches only the courses they were given;
  4. assigning several courses makes several enrollments, so revoking one
     leaves the others alone;
  5. suspending an account closes the door and keeps every record;
  6. a student cannot change their own standing, role, or anyone else's;
  7. one student cannot read another's progress or examination history;
  8. no payment code, route or setting is left;
  9. no onboarding link or token is ever handed back by the API.

Every check goes through HTTP, the way the console and a browser do, because
the rules have to hold at the API and not only in the model.
"""
from __future__ import annotations

import pathlib
import re

import pytest
from sqlalchemy import func, select

from .test_api import ADMIN, auth, client, signin, _seed  # noqa: F401
from .helpers import (  # noqa: F401
    PASSWORD, access, blocked_student, make_account, set_status, student, token_for,
)

from backend.app.config import settings  # noqa: E402
from backend.app.database import SessionLocal  # noqa: E402
from backend.app.models import AuditLog, CourseEnrollment, EmailOutbox, Product, User  # noqa: E402
from backend.app.ratelimit import per_account  # noqa: E402

ADMIN_API = "/api/programming/admin"


@pytest.fixture(autouse=True)
def _limits():
    per_account.reset()


def status_of(user_id: int) -> str:
    db = SessionLocal()
    try:
        return db.get(User, user_id).approval_status
    finally:
        db.close()


def courses_of(user_id: int) -> set[str]:
    """The product slugs this account actively holds."""
    db = SessionLocal()
    try:
        return set(db.scalars(
            select(Product.slug).join(CourseEnrollment, CourseEnrollment.product_id == Product.id)
            .where(CourseEnrollment.user_id == user_id,
                   CourseEnrollment.status == "active")))
    finally:
        db.close()


def make_student_via_console(client, admin_token, **over):  # noqa: F811
    body = {"email": f"made.{len(over)}.{id(over)}@example.com", "full_name": "Made Student",
            "role": "student", "site": "english", "password": "Console-Made-Pass-8!q", "must_change_password": False}
    body.update(over)
    return client.post(f"{ADMIN_API}/users", headers=auth(admin_token), json=body)


# ------------------------------------------- 1. no public registration
REGISTRATION_PATHS = [
    "/api/english/auth/register",
    "/api/programming/auth/register",
    "/api/turkish/auth/register",
    "/api/kurdish/auth/register",
]


@pytest.mark.parametrize("path", REGISTRATION_PATHS)
def test_the_registration_route_does_not_exist(client, path):  # noqa: F811
    """Not disabled behind a flag — absent. A visitor cannot make an account."""
    r = client.post(path, json={
        "full_name": "Uninvited", "email": "uninvited@example.com",
        "password": "Uninvited-Pass-7!q", "password_confirmation": "Uninvited-Pass-7!q",
        "accept_terms": True})
    assert r.status_code == 404, f"{path} answered {r.status_code}"


def test_no_registration_path_is_published_at_all():
    """Read from the application itself: the docs route is off in tests."""
    from backend.app.main import app
    assert [p for p in app.openapi()["paths"] if "register" in p] == []


def test_nothing_was_created_by_trying(client):  # noqa: F811
    client.post("/api/english/auth/register", json={
        "full_name": "Uninvited", "email": "uninvited@example.com",
        "password": "Uninvited-Pass-7!q", "password_confirmation": "Uninvited-Pass-7!q",
        "accept_terms": True})
    db = SessionLocal()
    try:
        assert db.scalar(select(User).where(User.email == "uninvited@example.com")) is None
    finally:
        db.close()


def test_the_signup_settings_are_gone():
    for name in ("SIGNUP_ENABLED", "SIGNUP_LIMIT", "EMAIL_VERIFICATION_REQUIRED"):
        assert not hasattr(settings, name), f"settings.{name} still exists"


# ------------------------------------- 2. the accounts the teacher makes
def test_an_account_made_with_a_password_can_sign_in(client):  # noqa: F811
    admin = signin(client, ADMIN)
    made = make_student_via_console(client, admin, email="by.password@example.com")
    assert made.status_code == 201, made.text
    assert made.json()["onboarding"] == "password_set"
    assert made.json()["approval_status"] == "approved"

    r = client.post("/api/english/auth/login",
                    json={"email": "by.password@example.com",
                          "password": "Console-Made-Pass-8!q"})
    assert r.status_code == 200, r.text


def test_an_account_made_with_a_setup_link_is_emailed_one(client):  # noqa: F811
    """Development writes the message out instead of sending it, and says so."""
    admin = signin(client, ADMIN)
    made = client.post(f"{ADMIN_API}/users", headers=auth(admin), json={
        "email": "by.link@example.com", "full_name": "By Link", "role": "student",
        "site": "english"})
    assert made.status_code == 201, made.text
    assert made.json()["onboarding"] in ("emailed", "outbox")
    # Someone who chooses their own password is not then told to change it.
    assert made.json()["must_change_password"] is False

    db = SessionLocal()
    try:
        row = db.scalars(select(EmailOutbox)
                         .where(EmailOutbox.to_address == "by.link@example.com")
                         .order_by(EmailOutbox.id.desc())).first()
    finally:
        db.close()
    assert row is not None, "no onboarding message was queued"
    assert row.kind == "account_ready"
    assert row.sensitive is True, "a message carrying a one-time link must be marked sensitive"
    assert "reset-password?token=" in row.body_text


def test_the_setup_link_lets_the_student_choose_a_password_once(client):  # noqa: F811
    admin = signin(client, ADMIN)
    client.post(f"{ADMIN_API}/users", headers=auth(admin), json={
        "email": "chooses@example.com", "full_name": "Chooses", "role": "student",
        "site": "english", "courses": ["englishpath"]})
    db = SessionLocal()
    try:
        row = db.scalars(select(EmailOutbox)
                         .where(EmailOutbox.to_address == "chooses@example.com")
                         .order_by(EmailOutbox.id.desc())).first()
    finally:
        db.close()
    token = re.search(r"reset-password\?token=([A-Za-z0-9_\-.]+)", row.body_text).group(1)

    chosen = "Chosen-By-Student-7!q"
    first = client.post("/api/english/auth/password-reset/confirm", json={
        "token": token, "new_password": chosen, "new_password_confirmation": chosen})
    assert first.status_code == 200, first.text
    again = client.post("/api/english/auth/password-reset/confirm", json={
        "token": token, "new_password": chosen, "new_password_confirmation": chosen})
    assert again.status_code != 200, "the setup link worked twice"

    signed = client.post("/api/english/auth/login",
                         json={"email": "chooses@example.com", "password": chosen})
    assert signed.status_code == 200, signed.text
    assert access(client, signed.json()["access_token"])["has_access"] is True


def test_leaving_the_password_out_is_what_asks_for_a_link(client):  # noqa: F811
    """The request says which path it wants by giving a password or not."""
    admin = signin(client, ADMIN)
    linked = client.post(f"{ADMIN_API}/users", headers=auth(admin), json={
        "email": "inferred.link@example.com", "role": "student", "site": "english"})
    assert linked.status_code == 201, linked.text
    assert linked.json()["onboarding"] in ("emailed", "outbox")

    given = client.post(f"{ADMIN_API}/users", headers=auth(admin), json={
        "email": "inferred.password@example.com", "role": "student", "site": "english",
        "password": "Given-By-Teacher-5!z"})
    assert given.status_code == 201, given.text
    assert given.json()["onboarding"] == "password_set"


def test_a_weak_password_is_still_refused(client):  # noqa: F811
    admin = signin(client, ADMIN)
    r = make_student_via_console(client, admin, email="weak@example.com", password="short")
    assert r.status_code == 422
    assert "characters" in str(r.json()["detail"])


def test_only_an_administrator_can_create_an_account(client):  # noqa: F811
    _id, token = student(client)
    r = make_student_via_console(client, token, email="by.student@example.com")
    assert r.status_code in (401, 403)
    anon = client.post(f"{ADMIN_API}/users", json={
        "email": "by.nobody@example.com", "role": "student", "site": "english", "password": "Console-Made-Pass-8!q"})
    assert anon.status_code in (401, 403)


# ----------------------------------------- 3 & 4. the courses they hold
def test_a_student_holds_only_the_course_they_were_given(client):  # noqa: F811
    _id, token = student(client, "english", courses=["englishpath"])
    assert access(client, token, "english")["has_access"] is True
    assert access(client, token, "turkish")["has_access"] is False


def test_a_student_with_no_course_holds_nothing(client):  # noqa: F811
    user_id, token = student(client, "english")
    assert courses_of(user_id) == set()
    assert access(client, token, "english")["has_access"] is False


def test_several_courses_become_several_enrollments(client):  # noqa: F811
    admin = signin(client, ADMIN)
    made = make_student_via_console(client, admin, email="many@example.com",
                                    courses=["englishpath", "turkishpath", "kurdishpath"])
    assert made.status_code == 201, made.text
    assert courses_of(made.json()["id"]) == {"englishpath", "turkishpath", "kurdishpath"}


def test_revoking_one_course_leaves_the_others(client):  # noqa: F811
    """The point of one enrollment per course, checked rather than assumed."""
    admin = signin(client, ADMIN)
    made = make_student_via_console(client, admin, email="revoke.one@example.com",
                                    courses=["englishpath", "turkishpath", "kurdishpath"])
    user_id = made.json()["id"]

    db = SessionLocal()
    try:
        enrollment_id = db.scalar(
            select(CourseEnrollment.id).join(Product, Product.id == CourseEnrollment.product_id)
            .where(CourseEnrollment.user_id == user_id, Product.slug == "turkishpath"))
    finally:
        db.close()

    gone = client.post(f"{ADMIN_API}/commerce/enrollments/{enrollment_id}/revoke",
                       headers=auth(admin), json={"reason": "no longer studying Turkish"})
    assert gone.status_code == 200, gone.text
    assert courses_of(user_id) == {"englishpath", "kurdishpath"}


def test_a_course_can_be_added_later(client):  # noqa: F811
    admin = signin(client, ADMIN)
    made = make_student_via_console(client, admin, email="later@example.com",
                                   courses=["englishpath"])
    user_id = made.json()["id"]
    added = client.post(f"{ADMIN_API}/commerce/enrollments", headers=auth(admin), json={
        "user_id": user_id, "product": "kurdishpath", "reason": "added later"})
    assert added.status_code == 201, added.text
    assert courses_of(user_id) == {"englishpath", "kurdishpath"}


def test_nobody_is_given_every_course_by_default(client):  # noqa: F811
    """A private platform assigns courses deliberately, never wholesale."""
    admin = signin(client, ADMIN)
    made = make_student_via_console(client, admin, email="default@example.com",
                                   grant_access=False)
    assert courses_of(made.json()["id"]) == set()

    db = SessionLocal()
    try:
        published = db.scalar(select(func.count(Product.id)).where(
            Product.published.is_(True), Product.status == "active")) or 0
    finally:
        db.close()
    assert published > 1, "this test needs a catalogue to be meaningful"


# --------------------------------------- 5. suspension closes the door
PROTECTED = [
    ("GET", "/api/english/commerce/enrollments"),
    ("GET", "/api/english/commerce/access"),
    ("GET", "/api/english/exams/levels"),
    ("GET", "/api/programming/progress"),
]


@pytest.mark.parametrize("state", ["suspended", "rejected", "pending"])
@pytest.mark.parametrize("method, path", PROTECTED)
def test_an_account_that_is_not_in_good_standing_reaches_nothing(client, state, method, path):  # noqa: F811,E501
    _id, token = blocked_student(client, status=state, courses=True)
    r = client.request(method, path, headers=auth(token))
    assert r.status_code in (403, 404), f"{path} answered {r.status_code} for {state}"


def test_a_blocked_account_can_still_read_its_own_standing(client):  # noqa: F811
    """So the page can say why, instead of looking broken."""
    _id, token = blocked_student(client, status="suspended")
    me = client.get("/api/english/auth/me", headers=auth(token))
    assert me.status_code == 200, me.text
    assert me.json()["approval_status"] == "suspended"


def test_suspending_and_reinstating_keeps_the_courses(client):  # noqa: F811
    admin = signin(client, ADMIN)
    made = make_student_via_console(client, admin, email="keeps@example.com",
                                    courses=["englishpath", "turkishpath"])
    user_id = made.json()["id"]
    held = courses_of(user_id)

    off = client.patch(f"{ADMIN_API}/users/{user_id}", headers=auth(admin),
                       json={"approval_status": "suspended", "approval_note": "paused"})
    assert off.status_code == 200, off.text
    assert status_of(user_id) == "suspended"
    assert courses_of(user_id) == held, "suspension removed an enrollment"

    on = client.patch(f"{ADMIN_API}/users/{user_id}", headers=auth(admin),
                      json={"approval_status": "approved"})
    assert on.status_code == 200, on.text
    assert courses_of(user_id) == held
    signed = client.post("/api/english/auth/login", json={
        "email": "keeps@example.com", "password": "Console-Made-Pass-8!q"})
    assert signed.status_code == 200, signed.text
    assert access(client, signed.json()["access_token"])["has_access"] is True


def test_a_suspension_is_recorded(client):  # noqa: F811
    admin = signin(client, ADMIN)
    made = make_student_via_console(client, admin, email="recorded@example.com")
    user_id = made.json()["id"]
    client.patch(f"{ADMIN_API}/users/{user_id}", headers=auth(admin),
                 json={"approval_status": "suspended"})
    db = SessionLocal()
    try:
        rows = db.scalars(select(AuditLog).where(
            AuditLog.target_email == "recorded@example.com")).all()
    finally:
        db.close()
    assert any("status" in str(r.detail) for r in rows), "the change was not recorded"


# --------------------------- 6. nobody changes their own standing or role
def test_a_student_cannot_change_their_own_standing(client):  # noqa: F811
    user_id, token = student(client)
    r = client.patch(f"{ADMIN_API}/users/{user_id}", headers=auth(token),
                     json={"approval_status": "approved", "role": "admin"})
    assert r.status_code in (401, 403)
    db = SessionLocal()
    try:
        assert db.get(User, user_id).role == "student"
    finally:
        db.close()


def test_an_administrator_cannot_suspend_themselves(client):  # noqa: F811
    admin = signin(client, ADMIN)
    db = SessionLocal()
    try:
        me = db.scalar(select(User).where(User.email == ADMIN[1])).id
    finally:
        db.close()
    r = client.patch(f"{ADMIN_API}/users/{me}", headers=auth(admin),
                     json={"approval_status": "suspended"})
    assert r.status_code == 409
    assert status_of(me) == "approved"


def test_an_administrators_standing_is_not_how_their_access_works(client):  # noqa: F811
    """Their access comes from the role, so the status field is refused."""
    admin = signin(client, ADMIN)
    made = make_student_via_console(client, admin, email="second.admin@example.com",
                                    role="admin", site=None)
    other = made.json()["id"]
    r = client.patch(f"{ADMIN_API}/users/{other}", headers=auth(admin),
                     json={"approval_status": "suspended"})
    assert r.status_code == 409


def test_an_administrator_works_whatever_their_standing(client):  # noqa: F811
    admin = signin(client, ADMIN)
    db = SessionLocal()
    try:
        me = db.scalar(select(User).where(User.email == ADMIN[1]))
        me.approval_status = "pending"
        db.commit()
    finally:
        db.close()
    assert client.get(f"{ADMIN_API}/academy/users", headers=auth(admin)).status_code == 200


# ----------------------------- 7. one student cannot see another's work
def test_progress_is_private_to_each_student(client):  # noqa: F811
    _a_id, a = student(client, "english", courses=["englishpath"])
    _b_id, b = student(client, "english", courses=["englishpath"])

    saved = client.put("/api/english/progress", headers=auth(a),
                       json={"data": {"englishpath:v1:lesson": "done"}, "base_revision": None})
    assert saved.status_code == 200, saved.text

    mine = client.get("/api/english/progress", headers=auth(a)).json()
    theirs = client.get("/api/english/progress", headers=auth(b)).json()
    assert mine["data"] == {"englishpath:v1:lesson": "done"}
    assert theirs["data"] == {}, "another student's progress was visible"


def test_examination_history_is_private_to_each_student(client):  # noqa: F811
    _a_id, a = student(client, "programming", courses=["aigopath"])
    _b_id, b = student(client, "programming", courses=["aigopath"])

    paper = client.post("/api/programming/exam/paper/new", headers=auth(a), json={})
    assert paper.status_code == 200, paper.text

    mine = client.get("/api/programming/exam/summary", headers=auth(a)).json()
    theirs = client.get("/api/programming/exam/summary", headers=auth(b)).json()
    assert mine["papers_sat"] >= 1
    assert theirs["papers_sat"] == 0, "another student's papers were counted"
    assert theirs.get("current") in (None, {}), "another student's paper was visible"


def test_a_student_cannot_read_the_accounts_console(client):  # noqa: F811
    _id, token = student(client, courses=True)
    for path in (f"{ADMIN_API}/academy/users", f"{ADMIN_API}/academy/summary",
                 f"{ADMIN_API}/academy/audit", f"{ADMIN_API}/academy/enrollments"):
        assert client.get(path, headers=auth(token)).status_code in (401, 403), path


# --------------------------------------- 8. nothing commercial remains
def test_no_payment_route_answers(client):  # noqa: F811
    for method, path in [
        ("POST", "/api/english/commerce/checkout"),
        ("GET", "/api/english/commerce/purchases"),
        ("POST", "/api/payments/paymegate/webhook"),
        ("POST", "/api/payments/payram/webhook"),
        ("GET", "/api/english/commerce/installment-plans"),
        ("POST", "/api/programming/admin/commerce/reconcile"),
    ]:
        r = client.request(method, path, json={})
        assert r.status_code == 404, f"{method} {path} answered {r.status_code}, not 404"


def test_no_payment_provider_module_can_be_imported():
    import importlib
    for name in ("backend.app.payments", "backend.app.payments.okx",
                 "backend.app.payments.paymegate", "backend.app.routers.paymegate",
                 "backend.app.payments.processor", "backend.app.golive"):
        with pytest.raises(ModuleNotFoundError):
            importlib.import_module(name)


def test_no_payment_setting_exists_any_more():
    for name in ("PAYMENTS_ENABLED", "PAYMENT_PROVIDER", "PAYMENT_ENVIRONMENT",
                 "PAYMENT_RECEIVING_ADDRESS", "OKX_API_KEY", "OKX_API_SECRET",
                 "PAYMEGATE_API_KEY", "PAYMEGATE_WEBHOOK_SECRET"):
        assert not hasattr(settings, name), f"settings.{name} still exists"


def test_the_catalogue_offers_no_payment_rail(client):  # noqa: F811
    body = client.get("/api/commerce/products").json()
    assert "payments" not in body
    text = str(body).lower()
    for word in ("okx", "paymegate", "payram", "usdt", "trc20", "checkout_url"):
        assert word not in text, f"the catalogue still mentions {word}"


def test_no_payment_email_can_be_sent():
    from backend.app import emailer
    for name in ("send_payment_detected", "send_payment_confirmed", "send_payment_review"):
        assert not hasattr(emailer, name), f"emailer.{name} still exists"


# ------------------------------- 9. no credential is ever handed back
def test_creating_an_account_never_returns_a_link_or_a_token(client):  # noqa: F811
    admin = signin(client, ADMIN)
    made = client.post(f"{ADMIN_API}/users", headers=auth(admin), json={
        "email": "no.leak@example.com", "full_name": "No Leak", "role": "student",
        "site": "english"})
    blob = made.text.lower()
    for leak in ("token", "reset-password", "password_hash", "secret"):
        assert leak not in blob, f"the reply mentions {leak}"


def test_the_setup_link_is_not_written_to_the_audit_log(client):  # noqa: F811
    admin = signin(client, ADMIN)
    client.post(f"{ADMIN_API}/users", headers=auth(admin), json={
        "email": "audit.clean@example.com", "full_name": "Audit", "role": "student",
        "site": "english"})
    db = SessionLocal()
    try:
        rows = db.scalars(select(AuditLog).where(
            AuditLog.target_email == "audit.clean@example.com")).all()
    finally:
        db.close()
    assert rows, "creating an account was not recorded at all"
    for row in rows:
        blob = str(row.detail).lower()
        assert "token" not in blob and "reset-password" not in blob


def test_the_console_never_shows_a_password_hash(client):  # noqa: F811
    admin = signin(client, ADMIN)
    made = make_student_via_console(client, admin, email="hashless@example.com")
    detail = client.get(f"{ADMIN_API}/academy/users/{made.json()['id']}", headers=auth(admin))
    assert detail.status_code == 200, detail.text
    blob = detail.text.lower()
    for leak in ("password_hash", "$argon2", "secret"):
        assert leak not in blob, f"the account page exposes {leak}"


def test_the_application_runs_without_a_domain_or_any_credential(client):  # noqa: F811
    assert client.get("/api/health").status_code == 200
    assert client.get("/api/commerce/products").status_code == 200
    assert client.get("/api/commerce/courses").status_code == 200


def test_the_public_legal_section_is_gone():
    """It existed to make promises to the public about a service that was sold.

    This replaces test_legal_facts.py, which checked that the figures those
    policies quoted matched the server's settings. There are no policies to
    keep in step now, so what is worth asserting is that none of it came back:
    no documents, no renderer, no owner table, and no page to read them on.
    """
    gone = [
        pathlib.Path("src/shared/legal"),
        pathlib.Path("src/app/pages/legal"),
        pathlib.Path("src/shared/legal/types.ts"),
        pathlib.Path("src/shared/legal/registry.ts"),
        pathlib.Path("src/app/pages/SignUpPage.tsx"),
    ]
    present = [str(path) for path in gone if path.exists()]
    assert present == [], f"these came back: {present}"

    routes = pathlib.Path("src/app/App.tsx").read_text(encoding="utf-8")
    for fragment in ("legal", "signup", "LegalCenterPage", "SignUpPage", "LEGACY_LEGAL_PATHS"):
        assert fragment not in routes, f"App.tsx still routes {fragment!r}"


def test_no_private_email_address_is_written_into_the_application():
    """The contact address was only ever used by those policies.

    A real address in the application would be published to every visitor in
    the bundle. Addresses in the reserved documentation domains are fine: they
    are examples and cannot receive mail.

    The scan covers the application's own code, which is where a configured
    contact address would live. The lesson content is excluded on purpose: it
    is full of deliberate example addresses, and Python decorators read as
    addresses to any pattern simple enough to be worth having. What must not
    appear anywhere at all — lessons included — is an address on a domain this
    project actually owns, and that is the test below.
    """
    allowed = re.compile(r"@(?:example\.(?:com|org|net)|[a-z-]*-qa\.com|localhost"
                         r"|your-domain\.example|osacademy-qa\.com)")
    address = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
    offenders = []
    for root in (pathlib.Path("src"), pathlib.Path("backend/app")):
        for path in root.rglob("*"):
            if path.suffix not in {".ts", ".tsx", ".py"} or "__pycache__" in path.parts:
                continue
            for found in address.findall(path.read_text(encoding="utf-8", errors="replace")):
                if not allowed.search(found):
                    offenders.append(f"{path}: {found}")
    assert offenders == [], f"a real email address is in the source: {offenders}"


def test_no_address_on_a_domain_this_project_owns_appears_anywhere():
    """Including the lesson content, which the scan above leaves alone.

    An example address at a reserved domain is harmless. An address at a
    domain the project actually holds is a mailbox someone can write to, and
    publishing one in a bundle is how it starts receiving mail nobody reads.
    """
    owned = re.compile(r"[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9-]+\.)*"
                       r"(?:algopath\.com|os-academy\.shop|osacademy\.com)",
                       re.IGNORECASE)
    offenders = []
    for root in (pathlib.Path("src"), pathlib.Path("backend")):
        for path in root.rglob("*"):
            if path.suffix not in {".ts", ".tsx", ".js", ".py", ".json"}:
                continue
            if "__pycache__" in path.parts or "-qa" in path.name:
                continue
            for found in owned.findall(path.read_text(encoding="utf-8", errors="replace")):
                offenders.append(f"{path}: {found}")
    assert offenders == [], f"an address on an owned domain is published: {offenders}"


def test_no_source_file_hard_codes_the_old_infrastructure():
    banned = re.compile(r"186\.241\.26\.235|187\.7\.30\.108|os-academy\.shop|pay\.os-academy")
    offenders = []
    for root in (pathlib.Path("backend/app"), pathlib.Path("src")):
        for path in root.rglob("*"):
            if path.suffix not in {".py", ".ts", ".tsx"} or "__pycache__" in path.parts:
                continue
            if banned.search(path.read_text(encoding="utf-8", errors="replace")):
                offenders.append(str(path))
    assert offenders == [], f"the old infrastructure is hard-coded in: {offenders}"
