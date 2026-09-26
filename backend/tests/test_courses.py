# -*- coding: utf-8 -*-
"""Products and course access: who opens a paid site, and who is sent to buy it.

Access is an enrollment. The tests check it at every gate — the page guard
(pages, code and data files), the language examinations' API, the AIGoPath
Exam Hall's API — and check that the learners who had access before the
commercial system existed keep it.
"""
from __future__ import annotations

import secrets

import pytest

from .test_api import (  # noqa: F401  (fixtures first: they point the app at the test database)
    ADMIN, ENGLISH_LEARNER, STUDENT, TURKISH_LEARNER, auth, client, signin, _seed,
)

from sqlalchemy import select, text  # noqa: E402

from backend.app.config import settings  # noqa: E402
from backend.app.database import SessionLocal, engine  # noqa: E402
from backend.app.enrollment import (  # noqa: E402
    grant, has_course_access, has_site_access, revoke,
)
from backend.app.models import (  # noqa: E402
    CommerceEvent, Course, CourseEnrollment, Product, ProductCourse, User,
)
from backend.app.ratelimit import per_account  # noqa: E402

PASSWORD = "Course-Learner-Pass-9!x"


@pytest.fixture(autouse=True)
def _limits(monkeypatch):
    monkeypatch.setattr(settings, "SIGNUP_LIMIT", 1000)
    per_account.reset()


def new_learner(client, site: str) -> tuple[str, str]:
    """A self-registered learner: an account, but no course."""
    email = f"buyer.{secrets.token_hex(4)}@courses-qa.com"
    r = client.post(f"/api/{site}/auth/register", json={
        "full_name": "Course Buyer", "email": email, "password": PASSWORD,
        "password_confirmation": PASSWORD, "accept_terms": True})
    assert r.status_code == 201, r.text
    return email, r.json()["access_token"]


def user_by_email(email: str, site: str) -> User:
    """The account for that address. Accounts are academy-wide, so the site the
    learner signed up from does not narrow it; it is kept for readability."""
    with SessionLocal() as db:
        return db.scalar(select(User).where(User.email == email))


# ------------------------------------------------------------- catalogue --
TECHNOLOGY_COURSES = {
    "python-programming", "artificial-intelligence", "cybersecurity",
    "data-analysis", "application-development", "user-interface-development",
}

# The whole technology curriculum, which is what the package is an early
# enrolment in: the six above, plus the four that are announced and will open
# on the same entitlement as each is released.
ALL_TECHNOLOGY = TECHNOLOGY_COURSES | {
    "web-development", "automation", "mobile-app-development", "robotics",
}


# What each technology course costs on its own, as of the 2026 price list
# (revision 0010). The prices differ by course now, so the point of this test
# is that each product asks its own price rather than one shared figure.
TECHNOLOGY_PRICES = {
    "python-programming": "100.00",
    "artificial-intelligence": "300.00",
    "cybersecurity": "300.00",
    "data-analysis": "500.00",
    "application-development": "300.00",
    "user-interface-development": "300.00",
}


def test_each_technology_course_is_sold_on_its_own_at_its_own_price(client):
    r = client.get("/api/commerce/products")
    assert r.status_code == 200
    products = {p["slug"]: p for p in r.json()["products"]}
    assert TECHNOLOGY_COURSES <= set(products), f"missing individual courses: {sorted(products)}"
    for slug in TECHNOLOGY_COURSES:
        assert products[slug]["price_usd"] == TECHNOLOGY_PRICES[slug], slug
        assert products[slug]["currency"] == "USD"
        assert products[slug]["site"] == "programming"
    # The catalogue never shows a receiving address: that belongs to a checkout.
    assert "receiving_address" not in r.text


def test_the_bundle_costs_3000_in_ten_daily_payments_and_the_languages_are_300(client):
    products = {p["slug"]: p for p in client.get("/api/commerce/products").json()["products"]}
    assert products["aigopath"]["price_usd"] == "3000.00"
    assert products["aigopath"]["title"] == "Full Technology Courses"
    # Ten payments of $300, one a day — and they add up to the price.
    terms = products["aigopath"]["installment_terms"]
    assert terms == {"installment_usd": "300.00", "installments": 10, "interval_days": 1}, terms
    for slug in ("turkishpath", "englishpath", "kurdishpath"):
        assert products[slug]["price_usd"] == "300.00", f"{slug} price changed"


def test_a_product_opens_exactly_the_courses_it_names(client):
    """The whole of the bundle mechanism, asserted: one product, one course;
    the bundle, six. Nothing reads a slug to decide."""
    with SessionLocal() as db:
        def courses_of(slug: str) -> set[str]:
            product = db.scalar(select(Product).where(Product.slug == slug))
            return {
                row for (row,) in db.execute(
                    select(Course.slug).join(ProductCourse, ProductCourse.course_id == Course.id)
                    .where(ProductCourse.product_id == product.id))
            }

        assert courses_of("python-programming") == {"python-programming"}
        assert courses_of("cybersecurity") == {"cybersecurity"}
        # The package is an early enrolment in the whole technology
        # curriculum, so it names all ten — the six taught today and the four
        # announced, which it will open as each is released.
        assert courses_of("aigopath") == ALL_TECHNOLOGY
        assert TECHNOLOGY_COURSES < courses_of("aigopath")
        assert courses_of("turkishpath") == {"learn-turkish"}


def test_buying_one_technology_course_opens_only_that_course(client):
    """The behaviour this architecture exists for: an individual purchase must
    not carry the other five courses with it."""
    email, _token = new_learner(client, "english")
    user = user_by_email(email, "english")
    with SessionLocal() as db:
        account = db.get(User, user.id)
        product = db.scalar(select(Product).where(Product.slug == "python-programming"))
        grant(db, user=account, product=product, source="admin_granted", reason="test")
        db.commit()

    with SessionLocal() as db:
        account = db.get(User, user.id)
        assert has_course_access(db, account, "python-programming")
        for other in TECHNOLOGY_COURSES - {"python-programming"}:
            assert not has_course_access(db, account, other), f"Python also opened {other}"
        # It does open the technology environment, which is where it lives.
        assert has_site_access(db, account, "programming")
        assert not has_site_access(db, account, "turkish")


def test_the_bundle_opens_all_six_and_nothing_else(client):
    email, _token = new_learner(client, "english")
    user = user_by_email(email, "english")
    with SessionLocal() as db:
        account = db.get(User, user.id)
        bundle = db.scalar(select(Product).where(Product.slug == "aigopath"))
        grant(db, user=account, product=bundle, source="admin_granted", reason="test")
        db.commit()

    with SessionLocal() as db:
        account = db.get(User, user.id)
        for slug in TECHNOLOGY_COURSES:
            assert has_course_access(db, account, slug), f"the bundle did not open {slug}"
        for slug in ("learn-turkish", "learn-english", "learn-kurdish"):
            assert not has_course_access(db, account, slug), f"the bundle opened {slug}"


def test_one_product_can_be_read_by_its_slug(client):
    assert client.get("/api/commerce/products/turkishpath").json()["site"] == "turkish"
    assert client.get("/api/commerce/products/nope").status_code == 404


# ----------------------------------------------- existing learners keep it --
def test_learners_from_before_the_commercial_system_keep_their_course(client):
    token = signin(client, TURKISH_LEARNER)
    me = client.get("/api/turkish/auth/me", headers=auth(token)).json()
    assert me["has_course_access"] is True
    assert client.get("/turkish", follow_redirects=False).status_code == 200
    assert client.get("/assets/turkish/curriculum-test.js").status_code == 200
    assert client.get("/api/turkish/exams", headers=auth(token)).status_code == 200
    access = client.get("/api/turkish/commerce/access", headers=auth(token)).json()
    assert access["has_access"] and access["enrollment"]["source"] == "admin_granted"
    client.cookies.clear()


def test_administrators_open_every_course_without_buying(client):
    token = signin(client, ADMIN)
    for site in ("programming", "turkish", "kurdish", "english"):
        assert client.get(f"/api/{site}/auth/me", headers=auth(token)).json()["has_course_access"]
        assert client.get(f"/{site}", follow_redirects=False).status_code == 200
    client.cookies.clear()


# ------------------------------------------------ a new learner is locked --
def test_a_new_learner_is_sent_to_buy_the_course(client):
    email, token = new_learner(client, "english")
    me = client.get("/api/english/auth/me", headers=auth(token)).json()
    assert me["has_course_access"] is False
    page = client.get("/english/lessons", follow_redirects=False)
    assert page.status_code == 303
    assert page.headers["location"] == "/courses?site=english&locked=1"
    # The site's code and data are refused — guessing a URL opens nothing.
    assert client.get("/assets/english/english-test.js").status_code == 403
    # And so is the course's own API.
    assert client.get("/api/english/exams", headers=auth(token)).status_code == 403
    assert client.post("/api/english/exams/start", json={"level": "a1"},
                       headers=auth(token)).status_code == 403
    client.cookies.clear()


def test_a_new_learner_keeps_the_rest_of_their_account(client):
    _, token = new_learner(client, "english")
    # Their account itself works: profile, progress, purchases.
    assert client.get("/api/english/auth/me", headers=auth(token)).status_code == 200
    assert client.get("/api/english/progress", headers=auth(token)).status_code == 200
    assert client.get("/api/english/commerce/purchases", headers=auth(token)).json() == []
    client.cookies.clear()


def test_a_new_aigopath_learner_cannot_use_the_exam_hall(client):
    _, token = new_learner(client, "programming")
    assert client.get("/api/programming/exam/paper", headers=auth(token)).status_code == 403
    assert client.get("/programming/exam", follow_redirects=False).status_code == 303
    client.cookies.clear()


def test_the_exam_hall_still_works_for_an_enrolled_learner(client):
    token = signin(client, STUDENT)
    assert client.get("/api/programming/exam/paper", headers=auth(token)).status_code == 200
    client.cookies.clear()


def test_an_enrollment_opens_its_own_course_only(client):
    email, token = new_learner(client, "kurdish")
    user = user_by_email(email, "kurdish")
    with SessionLocal() as db:
        product = db.scalar(select(Product).where(Product.slug == "kurdishpath"))
        grant(db, user=db.get(User, user.id), product=product, source="admin_granted",
              reason="test grant", actor_label="test")
        db.commit()
    assert client.get("/api/kurdish/auth/me", headers=auth(token)).json()["has_course_access"]
    assert client.get("/kurdish", follow_redirects=False).status_code == 200
    # The same session reaches every site; the English course is what it lacks.
    assert client.get("/api/english/exams", headers=auth(token)).status_code == 403
    assert client.get("/english", follow_redirects=False).status_code == 303
    client.cookies.clear()


def test_a_revoked_enrollment_closes_the_course_again(client):
    email, token = new_learner(client, "english")
    user = user_by_email(email, "english")
    with SessionLocal() as db:
        product = db.scalar(select(Product).where(Product.slug == "englishpath"))
        enrollment, changed = grant(db, user=db.get(User, user.id), product=product,
                                    source="admin_granted", reason="grant", actor_label="test")
        db.commit()
        assert changed
    assert client.get("/english", follow_redirects=False).status_code == 200
    with SessionLocal() as db:
        row = db.get(CourseEnrollment, enrollment.id)
        assert revoke(db, enrollment=row, actor=None, reason="test revoke", actor_label="test")
        db.commit()
    assert client.get("/english", follow_redirects=False).status_code == 303
    assert client.get("/api/english/exams", headers=auth(token)).status_code == 403
    client.cookies.clear()


def test_granting_twice_leaves_one_enrollment(client):
    email, _ = new_learner(client, "turkish")
    user = user_by_email(email, "turkish")
    with SessionLocal() as db:
        product = db.scalar(select(Product).where(Product.slug == "turkishpath"))
        for _ in range(3):
            grant(db, user=db.get(User, user.id), product=product, source="admin_granted",
                  reason="again", actor_label="test")
        db.commit()
        rows = db.scalars(select(CourseEnrollment).where(CourseEnrollment.user_id == user.id)).all()
        assert len(rows) == 1 and rows[0].status == "active"
        events = db.scalars(select(CommerceEvent).where(
            CommerceEvent.user_id == user.id, CommerceEvent.kind == "enrollment.granted")).all()
        assert len(events) == 1, "only the grant that changed something is recorded"
    client.cookies.clear()


def test_a_test_payment_enrollment_never_opens_a_production_course(client, monkeypatch):
    email, _ = new_learner(client, "english")
    user = user_by_email(email, "english")
    with SessionLocal() as db:
        product = db.scalar(select(Product).where(Product.slug == "englishpath"))
        grant(db, user=db.get(User, user.id), product=product, source="purchase",
              reason="bought in test", actor_label="test", environment="test")
        db.commit()
        assert has_site_access(db, db.get(User, user.id), "english")
        monkeypatch.setattr(settings, "PAYMENT_ENVIRONMENT", "production")
        assert not has_site_access(db, db.get(User, user.id), "english")
    client.cookies.clear()


# -------------------------------------------------------- administrators --
def test_an_account_made_in_the_console_opens_its_site(client):
    token = signin(client, ADMIN)
    email = f"console.{secrets.token_hex(4)}@courses-qa.com"
    r = client.post("/api/english/admin/users", headers=auth(token), json={
        "email": email, "password": "Console-Made-Pass-8#", "full_name": "Made Here",
        "role": "student", "site": "english", "must_change_password": False})
    assert r.status_code == 201, r.text
    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == email))
        row = db.scalar(select(CourseEnrollment).where(CourseEnrollment.user_id == user.id))
        assert row.status == "active" and row.source == "admin_granted"
        assert "administrator" in row.reason
    client.cookies.clear()


def test_the_console_can_create_an_account_without_the_course(client):
    token = signin(client, ADMIN)
    email = f"console.{secrets.token_hex(4)}@courses-qa.com"
    r = client.post("/api/turkish/admin/users", headers=auth(token), json={
        "email": email, "password": "Console-Made-Pass-8#", "role": "student",
        "site": "turkish", "grant_access": False})
    assert r.status_code == 201
    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == email))
        assert not has_site_access(db, user, "turkish")
    client.cookies.clear()


# ---------------------------------------------------------------- ledger --
def test_the_ledger_cannot_be_rewritten():
    with engine.connect() as conn:
        with pytest.raises(Exception):
            conn.execute(text("UPDATE commerce_events SET reason = 'rewritten'"))
        conn.rollback()
        with pytest.raises(Exception):
            conn.execute(text("DELETE FROM commerce_events"))
        conn.rollback()


# ------------------------------------------------------------- migration --
def test_migration_0004_enrolls_every_learner_who_already_had_access(tmp_path):
    """Upgrade a database at revision 0003 that has accounts in it, as the
    production database will be, and check nobody loses their course."""
    from alembic import command
    from sqlalchemy import create_engine

    from backend.app.database import _alembic_config

    target = create_engine(f"sqlite:///{(tmp_path / 'at-0003.db').as_posix()}")
    with target.connect() as conn:
        command.upgrade(_alembic_config(conn), "0003")
        conn.commit()
        for i, (site, role) in enumerate([("programming", "student"), ("turkish", "student"),
                                          ("english", "student"), ("kurdish", "student"),
                                          ("all", "admin")]):
            conn.execute(text(
                "INSERT INTO users (site, email, email_display, full_name, role, password_hash, "
                "is_active, must_change_password, failed_attempts, created_at, signup_source) "
                "VALUES (:site, :email, :email, 'Old', :role, 'x', 1, 0, 0, '2026-01-01', 'admin')"),
                {"site": site, "email": f"old{i}@legacy-qa.com", "role": role})
        conn.commit()
        # 0004 is what this test is about; 0005 then makes the accounts
        # academy-wide (see test_migration_0005.py).
        command.upgrade(_alembic_config(conn), "0004")
        conn.commit()
        rows = conn.execute(text(
            "SELECT u.site, e.source, e.status, p.site FROM course_enrollments e "
            "JOIN users u ON u.id = e.user_id JOIN products p ON p.id = e.product_id")).all()
        audits = conn.execute(text(
            "SELECT COUNT(*) FROM audit_log WHERE action = 'enrollment.migrated'")).scalar()
        events = conn.execute(text(
            "SELECT COUNT(*) FROM commerce_events WHERE kind = 'enrollment.migrated'")).scalar()
    target.dispose()
    assert len(rows) == 4, "every learner, and no administrator, is enrolled"
    assert all(user_site == product_site and source == "admin_granted" and status == "active"
               for user_site, source, status, product_site in rows)
    assert audits == 4 and events == 4


# ------------------------------------------------------------------ pages --
ADMIN_PAGES = ["/admin", "/admin/", "/admin/users", "/admin/users/12", "/admin/courses",
               "/admin/courses/turkishpath", "/admin/enrollments", "/admin/payments"]


@pytest.mark.parametrize("page", ADMIN_PAGES)
def test_the_administration_pages_are_for_administrators_only(client, page):
    client.cookies.clear()
    anonymous = client.get(page, follow_redirects=False)
    assert anonymous.status_code == 303, page
    assert anonymous.headers["location"].startswith("/login?next="), page
    signin(client, TURKISH_LEARNER)
    learner = client.get(page, follow_redirects=False)
    assert learner.status_code == 303 and learner.headers["location"] == "/", page
    client.cookies.clear()
    signin(client, ADMIN)
    assert client.get(page, follow_redirects=False).status_code == 200, page
    client.cookies.clear()


@pytest.mark.parametrize("page", ["/courses", "/courses/turkishpath", "/checkout/turkishpath",
                                  "/my-courses"])
def test_course_pages_are_open_to_everyone(client, page):
    client.cookies.clear()
    assert client.get(page, follow_redirects=False).status_code == 200
