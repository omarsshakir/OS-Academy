# -*- coding: utf-8 -*-
"""One account, many courses: enrollments, the administrator's view of them,
and who may see or change what.

The rules pinned here:

* One academy account holds any number of courses, each its own enrollment,
  granted and withdrawn independently. Withdrawing one leaves the others, and
  keeps the record and the learner's progress, so access given back finds
  everything where it was.
* A course is granted once. A second grant, a payment for a course already
  granted, and a payment processed twice all leave one enrollment.
* The administrator's lists are paginated and searchable on the server, count
  real rows, and never carry a password hash or a token.
* A learner reaches their own enrollments and nobody else's — there is no id to
  change — and no administrative route at all, read or write.
"""
from __future__ import annotations

import secrets

from .test_api import (  # noqa: F401  (fixtures first: they point the app at the test database)
    ADMIN, ENGLISH_LEARNER, KURDISH_LEARNER, STUDENT, TURKISH_LEARNER, _seed, auth, client,
    signin, user_id,
)
from .test_payments import (  # noqa: F401,E402  (payments on, and the payment helpers)
    _payments_on, buyer, checkout, deposit, poll, purchase_row,
)

import pytest  # noqa: E402
from sqlalchemy import func, select  # noqa: E402

from backend.app.database import SessionLocal  # noqa: E402
from backend.app.models import (  # noqa: E402
    CourseEnrollment, EmailOutbox, PlatformProgress, Product, User,
)
from backend.app.ratelimit import per_account  # noqa: E402

ACADEMY = "/api/programming/admin/academy"
GRANTS = "/api/programming/admin/commerce/enrollments"
SITES = ("programming", "turkish", "kurdish", "english")


@pytest.fixture(autouse=True)
def _write_limit_reset():
    per_account.reset()


def admin(client) -> str:
    return signin(client, ADMIN)


def grant(client, token, uid, product, reason=None):
    body = {"user_id": uid, "product": product}
    if reason is not None:
        body["reason"] = reason
    return client.post(GRANTS, headers=auth(token), json=body)


def access_map(client, token) -> dict:
    return client.get("/api/programming/auth/me", headers=auth(token)).json()["course_access"]


def enrollment_rows(uid: int, product: str) -> list[CourseEnrollment]:
    with SessionLocal() as db:
        return list(db.scalars(select(CourseEnrollment).join(Product)
                               .where(CourseEnrollment.user_id == uid, Product.slug == product)))


# ------------------------------------------------------ one account, many --
def test_a_new_account_holds_no_course(client):
    _, token = buyer(client, "programming")
    assert client.get("/api/programming/commerce/enrollments", headers=auth(token)).json() == []
    assert access_map(client, token) == {site: False for site in SITES}
    client.cookies.clear()


def test_one_account_collects_courses_and_loses_only_the_one_withdrawn(client):
    uid, token = buyer(client, "programming")
    boss = admin(client)
    for product in ("aigopath", "turkishpath", "englishpath"):
        assert grant(client, boss, uid, product).status_code == 201, product
    assert access_map(client, token) == {"programming": True, "turkish": True,
                                         "kurdish": False, "english": True}
    mine = client.get("/api/turkish/commerce/enrollments", headers=auth(token)).json()
    assert sorted(e["product"]["slug"] for e in mine) == ["aigopath", "englishpath", "turkishpath"]
    assert all(e["status"] == "active" and e["source"] == "admin_granted" for e in mine)

    # Progress on the Turkish course, then the course is withdrawn.
    assert client.put("/api/turkish/progress", headers=auth(token), json={
        "data": {"turkishpath:v1:progress": '{"lesson": 12}'}, "base_revision": None}).status_code == 200
    turkish = enrollment_rows(uid, "turkishpath")[0]
    revoked = client.post(f"{GRANTS}/{turkish.id}/revoke", headers=auth(boss), json={})
    assert revoked.status_code == 200
    assert access_map(client, token) == {"programming": True, "turkish": False,
                                         "kurdish": False, "english": True}, \
        "only the withdrawn course closes"
    kept = enrollment_rows(uid, "turkishpath")
    assert len(kept) == 1 and kept[0].status == "revoked" and kept[0].revoked_at is not None, \
        "the record is kept, marked revoked"
    assert client.get("/api/turkish/exams", headers=auth(token)).status_code == 403

    # Given back: the same enrollment, and the progress is where it was.
    assert grant(client, boss, uid, "turkishpath").status_code == 201
    assert [row.id for row in enrollment_rows(uid, "turkishpath")] == [turkish.id]
    record = client.get("/api/turkish/progress", headers=auth(token)).json()
    assert record["data"]["turkishpath:v1:progress"] == '{"lesson": 12}'
    client.cookies.clear()


def test_the_technology_courses_are_one_programme_and_granted_together(client):
    """Python, AI, Cybersecurity, Data Analysis, Applications and UI are one
    product: holding one is holding all six, so granting another is a repeat."""
    uid, _ = buyer(client, "programming")
    boss = admin(client)
    assert grant(client, boss, uid, "aigopath").status_code == 201
    again = grant(client, boss, uid, "aigopath")
    assert again.status_code == 409
    assert again.json()["detail"] == "This user already has active access to this course."
    assert len(enrollment_rows(uid, "aigopath")) == 1
    client.cookies.clear()


def test_a_granted_learner_is_told_the_course_by_its_public_name(client):
    uid, _ = buyer(client, "programming")
    boss = admin(client)
    assert grant(client, boss, uid, "aigopath", "Staff scholarship.").status_code == 201
    with SessionLocal() as db:
        address = db.get(User, uid).email
        sent = db.scalar(select(EmailOutbox).where(EmailOutbox.kind == "enrollment_granted",
                                                   EmailOutbox.to_address == address))
    assert sent is not None
    assert sent.subject == "OS Academy Technology is now available"
    assert "AIGoPath" not in sent.subject + sent.body_text, "the internal product name stays internal"
    assert "Staff scholarship" not in sent.body_text, "the administrator's note is never sent to the learner"
    client.cookies.clear()


def test_a_grant_is_checked_before_anything_is_written(client):
    uid, _ = buyer(client, "english")
    boss = admin(client)
    assert grant(client, boss, 10_000_000, "englishpath").status_code == 404
    assert grant(client, boss, uid, "no-such-course").status_code == 404
    assert grant(client, boss, user_id(ADMIN), "englishpath").status_code == 422
    with SessionLocal() as db:
        db.scalar(select(Product).where(Product.slug == "kurdishpath")).status = "inactive"
        db.commit()
    try:
        withdrawn = grant(client, boss, uid, "kurdishpath")
        assert withdrawn.status_code == 422 and "not available" in withdrawn.json()["detail"]
    finally:
        with SessionLocal() as db:
            db.scalar(select(Product).where(Product.slug == "kurdishpath")).status = "active"
            db.commit()
    assert enrollment_rows(uid, "kurdishpath") == []
    client.cookies.clear()


# ------------------------------------------------------- payments + grants --
def test_a_learner_pays_for_another_course_on_the_account_they_have(client):
    uid, token = buyer(client, "programming")
    boss = admin(client)
    assert grant(client, boss, uid, "turkishpath").status_code == 201
    client.cookies.clear()
    p = checkout(client, token, "english")               # bought from the course's own site
    deposit(p["amount_due"])
    poll()
    assert purchase_row(p["id"]).status == "confirmed"
    with SessionLocal() as db:
        assert db.scalar(select(func.count(User.id)).where(User.email == db.get(User, uid).email)) == 1
    mine = {e["product"]["slug"]: e["source"] for e in client.get(
        "/api/programming/commerce/enrollments", headers=auth(token)).json()}
    assert mine == {"turkishpath": "admin_granted", "englishpath": "purchase"}
    client.cookies.clear()


def test_a_grant_and_a_payment_for_one_course_leave_one_enrollment(client):
    uid, token = buyer(client, "english")
    p = checkout(client, token, "english")
    boss = admin(client)
    assert grant(client, boss, uid, "englishpath", "Scholarship while the payment clears.").status_code == 201
    deposit(p["amount_due"])
    poll()
    assert purchase_row(p["id"]).status == "confirmed", "the payment is recorded, not lost"
    rows = enrollment_rows(uid, "englishpath")
    assert len(rows) == 1 and rows[0].status == "active"
    # The administrator sees both: the course, and the purchase on the account.
    detail = client.get(f"{ACADEMY}/users/{uid}", headers=auth(boss)).json()
    assert [e["course"]["slug"] for e in detail["enrollments"]] == ["englishpath"]
    assert [row["id"] for row in detail["purchases"]] == [p["id"]]
    client.cookies.clear()


def test_a_payment_that_does_not_verify_opens_nothing(client):
    uid, token = buyer(client, "english")
    p = checkout(client, token, "english")
    deposit("1.00")                                       # not the amount due
    poll()
    assert purchase_row(p["id"]).status == "pending"
    assert enrollment_rows(uid, "englishpath") == []
    client.cookies.clear()


# --------------------------------------------------- the administrator view --
def test_the_user_list_is_paginated_searchable_and_carries_no_secrets(client):
    tag = secrets.token_hex(3)
    made = []
    for n in range(3):
        email = f"roster.{tag}.{n}@academy-qa.com"
        r = client.post("/api/programming/auth/register", json={
            "full_name": f"Roster {tag} {n}", "email": email, "password": "Roster-Password-5!q",
            "password_confirmation": "Roster-Password-5!q", "accept_terms": True})
        assert r.status_code == 201, r.text
        made.append(r.json()["user"]["id"])
    client.cookies.clear()
    boss = admin(client)

    first = client.get(f"{ACADEMY}/users", headers=auth(boss), params={"q": tag, "per_page": 2})
    assert first.status_code == 200
    body = first.json()
    assert body["total"] == 3 and len(body["items"]) == 2 and body["page"] == 1
    second = client.get(f"{ACADEMY}/users", headers=auth(boss),
                        params={"q": tag, "per_page": 2, "page": 2}).json()
    assert len(second["items"]) == 1
    assert {row["id"] for row in body["items"] + second["items"]} == set(made)
    by_name = client.get(f"{ACADEMY}/users", headers=auth(boss), params={"q": f"Roster {tag} 1"}).json()
    assert [row["id"] for row in by_name["items"]] == [made[1]]
    # Wildcards typed into the search are taken literally.
    assert client.get(f"{ACADEMY}/users", headers=auth(boss), params={"q": "%"}).json()["total"] == 0

    assert grant(client, boss, made[0], "kurdishpath").status_code == 201
    holders = client.get(f"{ACADEMY}/users", headers=auth(boss),
                         params={"q": tag, "course": "kurdishpath"}).json()
    assert [row["id"] for row in holders["items"]] == [made[0]]
    assert holders["items"][0]["courses"] == ["kurdishpath"]

    text = first.text.lower() + client.get(f"{ACADEMY}/users/{made[0]}", headers=auth(boss)).text.lower()
    for secret in ("password_hash", "$argon2", "token_hash", "refresh"):
        assert secret not in text, secret
    client.cookies.clear()


def test_a_users_page_shows_every_course_its_source_and_who_granted_it(client):
    uid, token = buyer(client, "programming")
    boss = admin(client)
    assert grant(client, boss, uid, "aigopath", "Staff training.").status_code == 201
    client.cookies.clear()
    p = checkout(client, token, "turkish")
    deposit(p["amount_due"])
    poll()
    client.put("/api/programming/progress", headers=auth(token), json={
        "data": {"algopath-progress-v1": "{}"}, "base_revision": None})
    boss = admin(client)
    detail = client.get(f"{ACADEMY}/users/{uid}", headers=auth(boss)).json()
    rows = {e["course"]["slug"]: e for e in detail["enrollments"]}
    assert rows["aigopath"]["source"] == "admin_granted"
    assert rows["aigopath"]["granted_by"] == ADMIN[1] and rows["aigopath"]["reason"] == "Staff training."
    assert rows["turkishpath"]["source"] == "purchase" and rows["turkishpath"]["purchase"]["id"] == p["id"]
    assert detail["account"]["academy_wide"] is True
    assert [row["platform"] for row in detail["progress"]] == ["programming"]
    assert client.get(f"{ACADEMY}/users/99999999", headers=auth(boss)).status_code == 404
    client.cookies.clear()


def test_course_figures_count_real_enrollments(client):
    boss = admin(client)
    courses = {row["slug"]: row for row in client.get(f"{ACADEMY}/courses", headers=auth(boss)).json()}
    assert set(courses) >= {"aigopath", "turkishpath", "englishpath", "kurdishpath"}
    with SessionLocal() as db:
        for slug, row in courses.items():
            pid = db.scalar(select(Product.id).where(Product.slug == slug))
            total = db.scalar(select(func.count(CourseEnrollment.id))
                              .where(CourseEnrollment.product_id == pid))
            revoked = db.scalar(select(func.count(CourseEnrollment.id)).where(
                CourseEnrollment.product_id == pid, CourseEnrollment.status == "revoked"))
            figures = row["enrollments"]
            assert figures["total"] == total, slug
            assert figures["revoked"] == revoked, slug
            assert figures["active"] + figures["revoked"] + figures["other_environment"] == total
    client.cookies.clear()


def test_a_courses_learners_are_listed_page_by_page(client):
    tag = secrets.token_hex(3)
    boss = admin(client)
    ids = []
    for n in range(3):
        uid, _ = buyer(client, "kurdish")
        with SessionLocal() as db:
            db.get(User, uid).full_name = f"Kurdish {tag} {n}"
            db.commit()
        boss = admin(client)
        assert grant(client, boss, uid, "kurdishpath").status_code == 201
        ids.append(uid)
    page = client.get(f"{ACADEMY}/courses/kurdishpath/enrollments", headers=auth(boss),
                      params={"q": tag, "per_page": 2}).json()
    assert page["total"] == 3 and len(page["items"]) == 2
    assert page["course"]["slug"] == "kurdishpath"
    assert all(item["course"]["slug"] == "kurdishpath" for item in page["items"])
    assert client.get(f"{ACADEMY}/courses/chess/enrollments", headers=auth(boss)).status_code == 404

    everywhere = client.get(f"{ACADEMY}/enrollments", headers=auth(boss),
                            params={"q": tag, "status": "active", "source": "admin_granted"}).json()
    assert {item["user"]["id"] for item in everywhere["items"]} == set(ids)
    client.cookies.clear()


def test_the_summary_counts_real_rows(client):
    boss = admin(client)
    figures = client.get(f"{ACADEMY}/summary", headers=auth(boss)).json()
    with SessionLocal() as db:
        assert figures["learners"] == db.scalar(select(func.count(User.id)).where(User.role != "admin"))
        assert figures["admins"] == db.scalar(select(func.count(User.id)).where(User.role == "admin"))
        assert figures["active_enrollments"] + figures["inactive_enrollments"] == \
            db.scalar(select(func.count(CourseEnrollment.id)))
        assert figures["courses"] == db.scalar(select(func.count(Product.id)))
    assert len(figures["recent"]) <= 8
    client.cookies.clear()


# ------------------------------------------------------------- who may see --
ADMIN_READS = ["/summary", "/users", "/users/1", "/courses", "/courses/aigopath/enrollments",
               "/enrollments"]


def test_a_learner_reaches_no_administrative_route(client):
    token = signin(client, STUDENT)
    for path in ADMIN_READS:
        assert client.get(ACADEMY + path, headers=auth(token)).status_code == 403, path
    other = user_id(TURKISH_LEARNER)
    assert client.get(f"{ACADEMY}/users/{other}", headers=auth(token)).status_code == 403
    assert grant(client, token, user_id(STUDENT), "kurdishpath").status_code == 403, \
        "a learner cannot grant themselves a course"
    with SessionLocal() as db:
        someone = db.scalar(select(CourseEnrollment.id).where(CourseEnrollment.user_id == other))
    assert client.post(f"{GRANTS}/{someone}/revoke", headers=auth(token), json={}).status_code == 403
    assert access_map(client, token)["kurdish"] is False
    client.cookies.clear()


def test_signed_out_requests_reach_nothing(client):
    client.cookies.clear()
    for path in ADMIN_READS:
        assert client.get(ACADEMY + path).status_code == 401, path
    assert client.get("/api/programming/commerce/enrollments").status_code == 401


def test_a_learner_only_ever_sees_their_own_enrollments(client):
    """There is no id to change: the enrollments are always the session's own."""
    mine_token = signin(client, KURDISH_LEARNER)
    theirs = user_id(ENGLISH_LEARNER)
    for url in ("/api/kurdish/commerce/enrollments",
                f"/api/kurdish/commerce/enrollments?user_id={theirs}",
                f"/api/english/commerce/enrollments?user={theirs}"):
        rows = client.get(url, headers=auth(mine_token)).json()
        assert [row["product"]["slug"] for row in rows] == ["kurdishpath"], url
    client.cookies.clear()


def test_progress_stays_with_its_course(client):
    """One account, several courses: each course's saved progress is its own
    record, and one course's keys can never be written into another's."""
    token = signin(client, STUDENT)
    assert client.put("/api/programming/progress", headers=auth(token), json={
        "data": {"turkishpath:v1:progress": "{}"}, "base_revision": None}).status_code == 422
    uid = user_id(STUDENT)
    with SessionLocal() as db:
        platforms = sorted(db.scalars(select(PlatformProgress.platform)
                                      .where(PlatformProgress.user_id == uid)))
    assert len(platforms) == len(set(platforms)), "one record per course"
    client.cookies.clear()
