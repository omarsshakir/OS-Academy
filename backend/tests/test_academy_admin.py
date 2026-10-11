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
from .helpers import buyer  # noqa: F401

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


def test_the_user_list_is_paginated_searchable_and_carries_no_secrets(client):
    from .helpers import make_account
    tag = secrets.token_hex(3)
    made = []
    for n in range(3):
        user_id, _email = make_account(name=f"Roster {tag} {n}")
        made.append(user_id)
    # The search below matches on the name, which is what carries the tag.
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
