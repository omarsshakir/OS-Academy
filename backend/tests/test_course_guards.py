# -*- coding: utf-8 -*-
"""Six technology courses on one site, entitled one at a time.

The technology courses share the /programming environment, so the session that
opens one opens the door to all six directories. What keeps them apart is the
page guard asking, for every page and every built chunk, which course this
segment belongs to and whether the account holds THAT course.

These tests come at it the way an attacker would: with a valid session for a
course they did buy, asking directly for the URL of one they did not. Hiding
the link in the web app is not a control, and none of this goes near the web
app.
"""
from __future__ import annotations

import secrets

import pytest
from sqlalchemy import func, select

from .test_api import ADMIN, auth, client, signin, _seed  # noqa: F401  (fixtures first)

from backend.app.config import settings  # noqa: E402
from backend.app.database import SessionLocal  # noqa: E402
from backend.app.ratelimit import per_account  # noqa: E402
from backend.app.enrollment import (  # noqa: E402
    courses_for_user, grant, has_course_access, revoke,
)
from backend.app.models import CourseEnrollment, Product, User  # noqa: E402

PASSWORD = "a-long-enough-test-password"

@pytest.fixture(autouse=True)
def _limits(monkeypatch):
    """Registering learners is how these tests make accounts, and the default
    sign-up limit is ten per window per network. The suite's own accounts are
    not what that limit is for, so it is lifted here exactly as test_courses.py
    lifts it — otherwise the files pass alone and fail run together."""
    monkeypatch.setattr(settings, "SIGNUP_LIMIT", 10_000)
    per_account.reset()



# The course a learner buys, and the segments that belong to somebody else.
PYTHON = "python-programming"
OTHERS = {
    "artificial-intelligence": "artificial-intelligence",
    "cybersecurity": "cyber-security",
    "data-analysis": "data-analysis",
    "application-development": "applications",
    "user-interface-development": "user-interface",
}


def learner(client) -> tuple[int, str]:  # noqa: F811
    email = f"guard.{secrets.token_hex(4)}@courses-qa.com"
    r = client.post("/api/programming/auth/register", json={
        "full_name": "Guard Test", "email": email, "password": PASSWORD,
        "password_confirmation": PASSWORD, "accept_terms": True})
    assert r.status_code == 201, r.text
    with SessionLocal() as db:
        user_id = db.scalar(select(User.id).where(User.email == email))
    return user_id, r.json()["access_token"]


def give(user_id: int, product_slug: str) -> None:
    with SessionLocal() as db:
        product = db.scalar(select(Product).where(Product.slug == product_slug))
        grant(db, user=db.get(User, user_id), product=product,
              source="admin_granted", reason="guard test")
        db.commit()


def test_one_course_does_not_open_another_courses_pages(client):  # noqa: F811
    """The headline rule: Python opens Python, and refuses the other five."""
    user_id, token = learner(client)
    give(user_id, PYTHON)

    opened = client.get("/programming/python-basics", follow_redirects=False)
    assert opened.status_code == 200, "the course they bought did not open"

    for course, segment in OTHERS.items():
        answer = client.get(f"/programming/{segment}", follow_redirects=False)
        assert answer.status_code == 303, (
            f"a Python-only learner reached the {course} page ({answer.status_code})")
        assert "/courses/" in answer.headers.get("location", ""), answer.headers
    client.cookies.clear()


def test_one_course_does_not_open_another_courses_code(client):  # noqa: F811
    """The pages are only half of it: the built chunk is the lesson content.

    A guard that redirects the page but serves assets/programming/cyber-security
    has not protected anything — the curriculum is in the chunk.
    """
    user_id, token = learner(client)
    give(user_id, PYTHON)

    mine = client.get("/assets/programming/python-basics-A1b2C3d4.js", follow_redirects=False)
    assert mine.status_code != 403, "the learner's own course code was refused"

    for course, segment in OTHERS.items():
        answer = client.get(f"/assets/programming/{segment}-A1b2C3d4.js", follow_redirects=False)
        assert answer.status_code == 403, (
            f"a Python-only learner downloaded {course} code ({answer.status_code})")
    client.cookies.clear()


def test_the_bundle_opens_every_technology_course(client):  # noqa: F811
    user_id, token = learner(client)
    give(user_id, "aigopath")
    for segment in ["python-basics", *OTHERS.values()]:
        answer = client.get(f"/programming/{segment}", follow_redirects=False)
        assert answer.status_code == 200, f"the bundle did not open /programming/{segment}"
        chunk = client.get(f"/assets/programming/{segment}-A1b2C3d4.js", follow_redirects=False)
        assert chunk.status_code != 403, f"the bundle did not open the {segment} chunk"
    client.cookies.clear()


def test_courses_accumulate_without_touching_each_other(client):  # noqa: F811
    """Buying a second course adds exactly that one."""
    user_id, token = learner(client)
    give(user_id, PYTHON)
    give(user_id, "cybersecurity")

    with SessionLocal() as db:
        account = db.get(User, user_id)
        assert has_course_access(db, account, PYTHON)
        assert has_course_access(db, account, "cybersecurity")
        for course in ("artificial-intelligence", "data-analysis",
                       "application-development", "user-interface-development"):
            assert not has_course_access(db, account, course), f"also opened {course}"
    client.cookies.clear()


def test_revoking_one_course_leaves_the_others_alone(client):  # noqa: F811
    user_id, token = learner(client)
    for slug in (PYTHON, "cybersecurity", "data-analysis"):
        give(user_id, slug)

    with SessionLocal() as db:
        account = db.get(User, user_id)
        product = db.scalar(select(Product).where(Product.slug == "cybersecurity"))
        enrollment = db.scalar(select(CourseEnrollment).where(
            CourseEnrollment.user_id == user_id, CourseEnrollment.product_id == product.id))
        assert revoke(db, enrollment=enrollment, actor=None, reason="guard test")
        db.commit()

    with SessionLocal() as db:
        account = db.get(User, user_id)
        assert not has_course_access(db, account, "cybersecurity"), "revoke did not close the course"
        assert has_course_access(db, account, PYTHON), "revoking Cybersecurity closed Python"
        assert has_course_access(db, account, "data-analysis"), "revoking Cybersecurity closed Data Analysis"

    # And the guard agrees, not just the rule.
    assert client.get("/programming/cyber-security", follow_redirects=False).status_code == 303
    assert client.get("/programming/python-basics", follow_redirects=False).status_code == 200
    client.cookies.clear()


def test_holding_no_technology_course_opens_nothing_on_the_site(client):  # noqa: F811
    _user_id, token = learner(client)
    assert client.get("/programming/python-basics", follow_redirects=False).status_code == 303
    assert client.get("/assets/programming/python-basics-A1b2C3d4.js",
                      follow_redirects=False).status_code == 403
    client.cookies.clear()


def test_an_administrator_opens_every_course(client):  # noqa: F811
    token = signin(client, ADMIN)
    assert token
    for segment in ["python-basics", *OTHERS.values()]:
        assert client.get(f"/programming/{segment}", follow_redirects=False).status_code == 200
    client.cookies.clear()


def test_a_language_course_does_not_open_a_technology_course(client):  # noqa: F811
    user_id, token = learner(client)
    give(user_id, "turkishpath")
    with SessionLocal() as db:
        account = db.get(User, user_id)
        assert has_course_access(db, account, "learn-turkish")
        for course in [PYTHON, *OTHERS]:
            assert not has_course_access(db, account, course), f"Turkish opened {course}"
    assert client.get("/programming/python-basics", follow_redirects=False).status_code == 303
    client.cookies.clear()


# --------------------------------------------------------------------------
# an administrator assigning courses
# --------------------------------------------------------------------------
def test_an_administrator_creates_an_account_holding_several_courses(client):  # noqa: F811
    """One learner, four courses, chosen individually — the §14 requirement."""
    token = signin(client, ADMIN)
    email = f"multi.{secrets.token_hex(4)}@courses-qa.com"
    wanted = ["python-programming", "artificial-intelligence", "turkishpath", "englishpath"]
    made = client.post("/api/programming/admin/users", headers=auth(token), json={
        "email": email, "password": "a-long-enough-admin-set-password",
        "full_name": "Multi Course", "role": "student", "courses": wanted})
    assert made.status_code == 201, made.text

    with SessionLocal() as db:
        account = db.scalar(select(User).where(User.email == email))
        held = courses_for_user(db, account)
    assert held == {"python-programming", "artificial-intelligence",
                    "learn-turkish", "learn-english"}, held
    client.cookies.clear()


def test_an_administrator_grants_the_bundle_as_a_bundle(client):  # noqa: F811
    token = signin(client, ADMIN)
    email = f"bundle.{secrets.token_hex(4)}@courses-qa.com"
    made = client.post("/api/programming/admin/users", headers=auth(token), json={
        "email": email, "password": "a-long-enough-admin-set-password",
        "full_name": "Bundle Holder", "role": "student", "courses": ["aigopath"]})
    assert made.status_code == 201, made.text

    with SessionLocal() as db:
        account = db.scalar(select(User).where(User.email == email))
        held = courses_for_user(db, account)
        # Ten courses opened by ONE enrollment: the package is not ten rows.
        # Four of them are announced and have nothing to open yet; the
        # entitlement is what the learner bought, and it is one row.
        rows = db.scalar(select(func.count(CourseEnrollment.id))
                         .where(CourseEnrollment.user_id == account.id))
    assert len(held) == 10 and rows == 1, f"{len(held)} courses from {rows} enrollment rows"
    client.cookies.clear()


def test_an_administrator_cannot_grant_a_course_that_is_not_open(client):  # noqa: F811
    token = signin(client, ADMIN)
    refused = client.post("/api/programming/admin/users", headers=auth(token), json={
        "email": f"soon.{secrets.token_hex(4)}@courses-qa.com",
        "password": "a-long-enough-admin-set-password", "full_name": "Too Early",
        "role": "student", "courses": ["web-development"]})
    assert refused.status_code == 422, refused.text
    client.cookies.clear()
