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
    # One test walks the whole announced catalogue asking each course for a
    # checkout, which is far more than the per-minute limit a person would hit.
    monkeypatch.setattr(settings, "CHECKOUT_LIMIT", 10_000)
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
    # Announced, so it has no product of its own. That is what makes it
    # unbuyable: the only thing that names it is the technology package, which
    # is an early enrolment in the whole curriculum.
    assert courses[SOON]["products"] == ["aigopath"]
    assert client.get(f"/api/commerce/products/{SOON}").status_code == 404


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


# --------------------------------------------------------------------------
# the announced roadmap
# --------------------------------------------------------------------------
#
# Seven subjects the academy has announced and does not teach. What makes every
# one of them safe is structural rather than cosmetic: no product reaches them,
# so no enrollment can, so no learner can open one however they ask.
AVAILABLE_TODAY = {
    "python-programming", "artificial-intelligence", "cybersecurity", "data-analysis",
    "application-development", "user-interface-development",
    "learn-english", "learn-turkish", "learn-kurdish",
}

ROADMAP_FAMILIES = {
    "technology": 4,      # web-development, automation, mobile-app-development, robotics
    "languages": 3,       # arabic, spanish, persian
}

# The thirty-six subjects revision 0009 withdrew. None of them is a course any
# more, which has to mean gone rather than hidden.
WITHDRAWN = (
    "ux-ui-design", "project-management", "cloud-computing", "learn-japanese",
    "learn-german", "electrical-engineering", "business-analytics", "game-development",
)


def catalogue(client):  # noqa: F811
    return {c["slug"]: c for c in client.get("/api/commerce/courses").json()["courses"]}


def test_the_courses_taught_today_are_exactly_the_nine(client):  # noqa: F811
    """The roadmap must not have promoted anything into being available."""
    rows = catalogue(client)
    available = {slug for slug, c in rows.items() if c["status"] == "available"}
    assert available == AVAILABLE_TODAY, f"available courses changed: {sorted(available)}"


def test_every_announced_course_is_marked_coming_soon(client):  # noqa: F811
    rows = catalogue(client)
    announced = {slug for slug, c in rows.items() if c["status"] == "coming_soon"}
    assert len(announced) == sum(ROADMAP_FAMILIES.values()), sorted(announced)
    assert not (announced & AVAILABLE_TODAY), "a course is both announced and available"


def test_the_roadmap_is_grouped_into_families(client):  # noqa: F811
    counts = {}
    for course in catalogue(client).values():
        if course["status"] == "coming_soon":
            counts[course["category"]] = counts.get(course["category"], 0) + 1
    assert counts == ROADMAP_FAMILIES, counts


def test_the_catalogue_is_the_approved_sixteen(client):  # noqa: F811
    """Ten technology courses and six languages, in two families and no others.

    An empty family is worse than a missing one: it offers a learner a filter
    that finds nothing.
    """
    rows = catalogue(client)
    assert len(rows) == 16, sorted(rows)
    families = {}
    for course in rows.values():
        families[course["category"]] = families.get(course["category"], 0) + 1
    assert families == {"technology": 10, "languages": 6}, families


def test_a_withdrawn_course_is_gone_rather_than_hidden(client):  # noqa: F811
    """Not listed, not addressable, not on a waitlist, not buyable."""
    _id, token = learner(client)
    rows = catalogue(client)
    for slug in WITHDRAWN:
        assert slug not in rows, f"{slug} is still in the catalogue"
        assert client.get(f"/api/commerce/products/{slug}").status_code == 404, slug
        # Asking to be told about a course that no longer exists is a 404, not
        # a row quietly written against nothing.
        asked = client.post("/api/programming/commerce/waitlist", headers=auth(token),
                            json={"course": slug})
        assert asked.status_code == 404, f"{slug} accepted a waitlist request"
        refused = client.post("/api/programming/commerce/checkout", headers=auth(token),
                              json={"product": slug})
        assert refused.status_code in (404, 422), f"{slug} reached checkout"
    client.cookies.clear()


def test_python_keeps_its_slug_and_wears_its_new_name(client):  # noqa: F811
    """The rename is a display change; the slug is what an entitlement resolves
    through, and moving it would move every enrollment with it."""
    python = catalogue(client)["python-programming"]
    assert python["title"] == "Python Programming Basics", python["title"]
    assert python["status"] == "available"
    assert python["products"] == ["aigopath", "python-programming"], python["products"]


def test_robotics_is_browsed_under_technology(client):  # noqa: F811
    """It was announced as an engineering course; Engineering is withdrawn, so
    the family it is filed under has to be one the catalogue still offers."""
    robotics = catalogue(client)["robotics"]
    assert robotics["category"] == "technology", robotics["category"]
    assert robotics["status"] == "coming_soon"
    # Included in the technology package, and sold by nothing on its own.
    assert robotics["products"] == ["aigopath"]
    assert client.get("/api/commerce/products/robotics").status_code == 404


def test_every_course_has_a_unique_slug_and_a_description(client):  # noqa: F811
    with SessionLocal() as db:
        slugs = [slug for (slug,) in db.execute(select(Course.slug))]
    assert len(slugs) == len(set(slugs)), "duplicate course slugs"
    for course in catalogue(client).values():
        assert course["title"].strip(), course["slug"]
        assert course["description"].strip(), f"{course['slug']} has no description"


def test_no_announced_course_can_be_bought_on_its_own(client):  # noqa: F811
    """The safety property, asserted for every one of them at once.

    Not "the button is hidden" — none of them has a product of its own, so the
    catalogue exposes none and a checkout has nothing to resolve. The four
    technology ones are named by the package, which is an early enrolment in
    the whole curriculum bought as one thing; that is the only way any of them
    is reached, and it is not a way to buy one of them.
    """
    _id, token = learner(client)
    for slug, course in catalogue(client).items():
        if course["status"] != "coming_soon":
            continue
        assert set(course["products"]) <= {"aigopath"},             f"{slug} is sold individually by {course['products']}"
        assert client.get(f"/api/commerce/products/{slug}").status_code == 404, slug
        refused = client.post("/api/programming/commerce/checkout", headers=auth(token),
                              json={"product": slug})
        assert refused.status_code in (404, 422), f"{slug} reached checkout: {refused.status_code}"
    client.cookies.clear()


def test_no_announced_course_carries_route_segments(client):  # noqa: F811
    """Segments are what the page guard maps a URL or a code chunk to. An
    announced course has none, so no route can serve a curriculum for it."""
    with SessionLocal() as db:
        rows = db.scalars(select(Course).where(Course.status == "coming_soon"))
        carrying = [c.slug for c in rows if c.segments]
    assert not carrying, f"announced courses with segments: {carrying}"


def test_a_newly_announced_course_takes_a_waitlist_and_grants_nothing(client):  # noqa: F811
    from backend.app.enrollment import courses_for_user
    user_id, token = learner(client)
    for slug in ("robotics", "mobile-app-development", "learn-persian", "learn-arabic"):
        joined = client.post("/api/programming/commerce/waitlist", headers=auth(token),
                             json={"course": slug})
        assert joined.status_code == 201, f"{slug}: {joined.text}"
        again = client.post("/api/programming/commerce/waitlist", headers=auth(token),
                            json={"course": slug})
        assert again.status_code == 201, f"{slug} was not idempotent"

    with SessionLocal() as db:
        rows = db.scalar(select(func.count(CourseWaitlist.id))
                         .where(CourseWaitlist.user_id == user_id))
        assert rows == 4, f"{rows} waitlist rows for four courses asked twice each"
        assert courses_for_user(db, db.get(User, user_id)) == set(), "the waitlist granted access"
    client.cookies.clear()
