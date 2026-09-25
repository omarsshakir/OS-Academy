# -*- coding: utf-8 -*-
"""Coming Soon courses: announced, not sold, and safe to ask about.

The rule these tests hold to is that interest is not a transaction. A learner
may ask to be told when a course opens; nothing about that takes money, grants
access or promises a date. And a course that IS open has no waitlist, because
it has a checkout instead.
"""
from __future__ import annotations

import secrets

import pytest
from sqlalchemy import func, select

from .test_api import auth, client, _seed  # noqa: F401  (fixtures first)

from backend.app.config import settings  # noqa: E402
from backend.app.database import SessionLocal  # noqa: E402
from backend.app.ratelimit import per_account  # noqa: E402
from backend.app.models import Course, CourseWaitlist, User  # noqa: E402

PASSWORD = "a-long-enough-test-password"

@pytest.fixture(autouse=True)
def _limits(monkeypatch):
    """Registering learners is how these tests make accounts, and the default
    sign-up limit is ten per window per network. The suite's own accounts are
    not what that limit is for, so it is lifted here exactly as test_courses.py
    lifts it — otherwise the files pass alone and fail run together."""
    monkeypatch.setattr(settings, "SIGNUP_LIMIT", 10_000)
    per_account.reset()


SOON = "web-development"


def learner(client) -> tuple[int, str]:  # noqa: F811
    email = f"wait.{secrets.token_hex(4)}@courses-qa.com"
    r = client.post("/api/programming/auth/register", json={
        "full_name": "Waitlist Test", "email": email, "password": PASSWORD,
        "password_confirmation": PASSWORD, "accept_terms": True})
    assert r.status_code == 201, r.text
    with SessionLocal() as db:
        return db.scalar(select(User.id).where(User.email == email)), r.json()["access_token"]


def test_the_catalogue_says_which_courses_are_open(client):  # noqa: F811
    courses = {c["slug"]: c for c in client.get("/api/commerce/courses").json()["courses"]}
    assert courses["python-programming"]["status"] == "available"
    assert courses["python-programming"]["products"] == ["aigopath", "python-programming"]
    assert courses[SOON]["status"] == "coming_soon"
    # Announced, so nothing sells it. That is what makes it unbuyable.
    assert courses[SOON]["products"] == []


def test_a_coming_soon_course_has_no_product_to_buy(client):  # noqa: F811
    """The safety property: there is no checkout to reach, not merely a hidden
    button. A course with no product cannot be paid for by any route."""
    _id, token = learner(client)
    assert client.get(f"/api/commerce/products/{SOON}").status_code == 404
    refused = client.post("/api/programming/commerce/checkout", headers=auth(token),
                          json={"product": SOON})
    assert refused.status_code in (404, 422), refused.text
    client.cookies.clear()


def test_a_learner_can_ask_to_be_told_and_asking_twice_changes_nothing(client):  # noqa: F811
    user_id, token = learner(client)
    first = client.post("/api/programming/commerce/waitlist", headers=auth(token),
                        json={"course": SOON})
    assert first.status_code == 201, first.text
    again = client.post("/api/programming/commerce/waitlist", headers=auth(token),
                        json={"course": SOON})
    assert again.status_code == 201, "asking twice should be accepted, not an error"

    with SessionLocal() as db:
        rows = db.scalar(select(func.count(CourseWaitlist.id))
                         .join(Course, Course.id == CourseWaitlist.course_id)
                         .where(CourseWaitlist.user_id == user_id, Course.slug == SOON))
    assert rows == 1, f"asking twice created {rows} rows"
    assert client.get("/api/programming/commerce/waitlist",
                      headers=auth(token)).json()["courses"] == [SOON]
    client.cookies.clear()


def test_a_learner_can_change_their_mind(client):  # noqa: F811
    _id, token = learner(client)
    client.post("/api/programming/commerce/waitlist", headers=auth(token), json={"course": SOON})
    gone = client.delete(f"/api/programming/commerce/waitlist/{SOON}", headers=auth(token))
    assert gone.status_code == 204
    assert client.get("/api/programming/commerce/waitlist", headers=auth(token)).json()["courses"] == []
    client.cookies.clear()


def test_an_open_course_has_no_waitlist(client):  # noqa: F811
    """Nothing that is already for sale should collect interest instead of money."""
    _id, token = learner(client)
    refused = client.post("/api/programming/commerce/waitlist", headers=auth(token),
                          json={"course": "python-programming"})
    assert refused.status_code == 409, refused.text
    client.cookies.clear()


def test_the_waitlist_needs_an_account(client):  # noqa: F811
    assert client.post("/api/programming/commerce/waitlist",
                       json={"course": SOON}).status_code == 401
    client.cookies.clear()


def test_joining_a_waitlist_grants_nothing(client):  # noqa: F811
    """The whole point: interest must never look like an entitlement."""
    from backend.app.enrollment import courses_for_user
    user_id, token = learner(client)
    client.post("/api/programming/commerce/waitlist", headers=auth(token), json={"course": SOON})
    with SessionLocal() as db:
        assert courses_for_user(db, db.get(User, user_id)) == set()
    assert client.get("/programming/python-basics", follow_redirects=False).status_code == 303
    client.cookies.clear()


def test_an_unknown_course_is_not_a_waitlist(client):  # noqa: F811
    _id, token = learner(client)
    assert client.post("/api/programming/commerce/waitlist", headers=auth(token),
                       json={"course": "not-a-course"}).status_code == 404
    client.cookies.clear()
