# -*- coding: utf-8 -*-
"""The 2026 price list, and paying for the technology bundle a day at a time.

Two things are proved here. First that every course costs what the academy
says it costs, in one authoritative place, and that the bundle's quoted value
is derived from those prices rather than typed in twice. Second — and this is
the part that matters — that nine payments of $300 open nothing at all, and
the tenth opens everything.

The access rule is not tested by asking a page what it would draw. It is
tested by asking the entitlement module, which is the only thing that grants
anything, and by checking that no `course_enrollments` row exists until the
plan is paid off. A learner nine tenths of the way through has no record
anywhere that could open a course.
"""
from __future__ import annotations

import secrets

import pytest
from sqlalchemy import func, select

from .test_api import auth, client, _seed  # noqa: F401  (fixtures first)

from backend.app.config import settings  # noqa: E402
from backend.app.database import SessionLocal  # noqa: E402
from backend.app.enrollment import (  # noqa: E402
    courses_for_user, has_course_access, has_site_access,
)
from backend.app.models import (  # noqa: E402
    Course, CourseEnrollment, InstallmentCharge, InstallmentCredit, InstallmentPlan,
    Payment, Product,
    ProductCourse, Purchase, TestDeposit, User, utcnow,
)
from backend.app.payments import installments, jobs  # noqa: E402
from backend.app.ratelimit import per_account  # noqa: E402

ADDRESS = "TEST-ONLY-RECEIVING-ADDRESS-NOT-A-WALLET"
PASSWORD = "Pricing-Learner-Pass-9!x"

BUNDLE = "aigopath"
BUNDLE_TOTAL = 300_000          # $3,000
INSTALLMENT = 30_000            # $300
INSTALLMENTS = 10

# The official price of every course, in cents. This is the list the brief
# gives; the database is held to it.
PRICES = {
    "python-programming": 10_000,
    "artificial-intelligence": 30_000,
    "cybersecurity": 30_000,
    "data-analysis": 50_000,
    "application-development": 30_000,
    "user-interface-development": 30_000,
    "web-development": 30_000,
    "automation": 50_000,
    "mobile-app-development": 50_000,
    "robotics": 50_000,
    "learn-english": 30_000,
    "learn-turkish": 30_000,
    "learn-kurdish": 30_000,
    "learn-arabic": 30_000,
    "learn-spanish": 30_000,
    "learn-persian": 30_000,
}
TECHNOLOGY = [slug for slug in PRICES if not slug.startswith("learn-")]
LANGUAGES = [slug for slug in PRICES if slug.startswith("learn-")]
# Announced: priced, but nothing sells them.
ANNOUNCED = {"web-development", "automation", "mobile-app-development", "robotics",
             "learn-arabic", "learn-spanish", "learn-persian"}
SOLD = [slug for slug in PRICES if slug not in ANNOUNCED]


@pytest.fixture(autouse=True)
def _payments_on(monkeypatch):
    monkeypatch.setattr(settings, "PAYMENTS_ENABLED", True)
    monkeypatch.setattr(settings, "PAYMENT_ENVIRONMENT", "test")
    monkeypatch.setattr(settings, "PAYMENT_PROVIDER", "simulated")
    monkeypatch.setattr(settings, "PAYMENT_RECEIVING_ADDRESS", ADDRESS)
    monkeypatch.setattr(settings, "PAYMENT_NETWORK", "TRC20")
    # Ten checkouts in one test is far more than a person would open in a
    # minute; the limit is what it is for, not for the suite's own accounts.
    monkeypatch.setattr(settings, "SIGNUP_LIMIT", 10_000)
    monkeypatch.setattr(settings, "CHECKOUT_LIMIT", 10_000)
    monkeypatch.setattr(settings, "PURCHASE_READ_LIMIT", 10_000)
    jobs._backoff.update(failures=0, resume_at=0.0)
    per_account.reset()


# --------------------------------------------------------------------------
# helpers
# --------------------------------------------------------------------------
def learner(client) -> tuple[int, str]:  # noqa: F811
    email = f"price.{secrets.token_hex(5)}@pricing-qa.com"
    r = client.post("/api/programming/auth/register", json={
        "full_name": "Pricing Learner", "email": email, "password": PASSWORD,
        "password_confirmation": PASSWORD, "accept_terms": True})
    assert r.status_code == 201, r.text
    user_id = r.json()["user"]["id"]
    with SessionLocal() as db:
        db.get(User, user_id).email_verified_at = utcnow()
        db.commit()
    client.cookies.clear()
    return user_id, r.json()["access_token"]


def checkout(client, token, product: str) -> dict:  # noqa: F811
    r = client.post("/api/programming/commerce/checkout", headers=auth(token),
                    json={"product": product})
    assert r.status_code in (200, 201), r.text
    return r.json()


def pay(amount: str, *, tx: str | None = None) -> str:
    """A verified deposit of exactly this amount, seen by the worker."""
    dep_id = f"dep-{secrets.token_hex(6)}"
    with SessionLocal() as db:
        db.add(TestDeposit(dep_id=dep_id, tx_hash=tx or secrets.token_hex(32), ccy="USDT",
                           chain="USDT-TRC20", to_address=ADDRESS, from_ref="", amount=amount,
                           state="2", confirmations=25, ts=utcnow()))
        db.commit()
    jobs.poll()
    return dep_id


def catalogue(client) -> dict:  # noqa: F811
    return {c["slug"]: c for c in client.get("/api/commerce/courses").json()["courses"]}


def products(client) -> dict:  # noqa: F811
    return {p["slug"]: p for p in client.get("/api/commerce/products").json()["products"]}


def plan_of(user_id: int):
    with SessionLocal() as db:
        product = db.scalar(select(Product).where(Product.slug == BUNDLE))
        return db.scalar(select(InstallmentPlan).where(
            InstallmentPlan.user_id == user_id, InstallmentPlan.product_id == product.id))


def holds(user_id: int) -> set[str]:
    with SessionLocal() as db:
        return courses_for_user(db, db.get(User, user_id))


def enrollments(user_id: int) -> int:
    with SessionLocal() as db:
        return int(db.scalar(select(func.count(CourseEnrollment.id))
                             .where(CourseEnrollment.user_id == user_id)) or 0)


# ==========================================================================
# the price list
# ==========================================================================
def test_every_course_carries_its_official_price(client):  # noqa: F811
    with SessionLocal() as db:
        rows = {c.slug: c.list_price_cents for c in db.scalars(select(Course))}
    assert rows == PRICES, {k: v for k, v in rows.items() if PRICES.get(k) != v}


def test_the_catalogue_serves_those_prices(client):  # noqa: F811
    rows = catalogue(client)
    seen = {slug: row["list_price_usd"] for slug, row in rows.items()}
    expected = {slug: f"{cents // 100}.{cents % 100:02d}" for slug, cents in PRICES.items()}
    assert seen == expected, {k: v for k, v in seen.items() if expected.get(k) != v}


def test_a_product_asks_exactly_what_its_course_costs(client):  # noqa: F811
    """A course sold on its own must not be priced in two different places."""
    rows = products(client)
    with SessionLocal() as db:
        courses = {c.slug: c.list_price_cents for c in db.scalars(select(Course))}
        for product in db.scalars(select(Product)):
            opened = [s for (s,) in db.execute(
                select(Course.slug).join(ProductCourse, ProductCourse.course_id == Course.id)
                .where(ProductCourse.product_id == product.id))]
            if len(opened) != 1:
                continue
            assert product.price_cents == courses[opened[0]], (
                f"{product.slug} asks {product.price_cents} for a course listed at "
                f"{courses[opened[0]]}")
    # And the same figure reaches the browser.
    assert rows["python-programming"]["price_usd"] == "100.00"
    assert rows["data-analysis"]["price_usd"] == "500.00"
    assert rows["artificial-intelligence"]["price_usd"] == "300.00"


def test_every_language_course_is_three_hundred(client):  # noqa: F811
    with SessionLocal() as db:
        rows = {c.slug: c.list_price_cents for c in db.scalars(select(Course))
                if c.category == "languages"}
    assert set(rows) == set(LANGUAGES)
    assert all(cents == 30_000 for cents in rows.values()), rows


def test_no_language_bundle_was_created(client):  # noqa: F811
    """Each language is sold on its own; nothing bundles them."""
    with SessionLocal() as db:
        for product in db.scalars(select(Product)):
            opened = [s for (s,) in db.execute(
                select(Course.slug).join(ProductCourse, ProductCourse.course_id == Course.id)
                .where(ProductCourse.product_id == product.id))]
            languages = [s for s in opened if s.startswith("learn-")]
            assert len(languages) <= 1, f"{product.slug} bundles {languages}"


# ==========================================================================
# the bundle
# ==========================================================================
def test_the_technology_courses_add_up_to_three_thousand_six_hundred(client):  # noqa: F811
    """Derived from the ten course prices, never typed in on its own."""
    with SessionLocal() as db:
        total = int(db.scalar(select(func.sum(Course.list_price_cents))
                              .where(Course.category == "technology")) or 0)
    assert total == 360_000, f"${total / 100:,.2f}"
    assert total == sum(PRICES[slug] for slug in TECHNOLOGY)


def test_the_bundle_is_three_thousand_paid_in_ten_daily_installments(client):  # noqa: F811
    with SessionLocal() as db:
        bundle = db.scalar(select(Product).where(Product.slug == BUNDLE))
    assert bundle.price_cents == BUNDLE_TOTAL
    assert bundle.installment_cents == INSTALLMENT
    assert bundle.installments == INSTALLMENTS
    # The terms must add up to the price, or somebody is over- or under-charged.
    assert bundle.installment_cents * bundle.installments == bundle.price_cents
    assert bundle.title == "Full Technology Courses"


def test_the_browser_is_told_the_terms(client):  # noqa: F811
    bundle = products(client)[BUNDLE]
    assert bundle["price_usd"] == "3000.00"
    assert bundle["installment_terms"] == {
        "installment_usd": "300.00", "installments": 10, "interval_days": 1}
    # An ordinary product says nothing about instalments, because it has none.
    assert products(client)["python-programming"]["installment_terms"] is None


def test_the_package_opens_the_whole_technology_curriculum(client):  # noqa: F811
    """All ten, because the package is sold as an early enrolment in the whole
    curriculum: ten courses worth $3,600 for $3,000. Four of them are announced
    and carry no content yet, so what a buyer gets today is the entitlement —
    which is what opens them, with no second payment, as each is released."""
    bundle = products(client)[BUNDLE]
    opened = sorted(c["slug"] for c in bundle["courses"])
    assert opened == sorted(TECHNOLOGY), opened
    assert ANNOUNCED - set(LANGUAGES) <= set(opened)


def test_the_package_saving_is_the_arithmetic_of_its_own_courses(client):  # noqa: F811
    """$3,600 - $3,000 = $600, derived from the ten course prices rather than
    stated anywhere."""
    rows = catalogue(client)
    bundle = products(client)[BUNDLE]
    individually = sum(int(round(float(rows[c["slug"]]["list_price_usd"]) * 100))
                       for c in bundle["courses"])
    together = int(round(float(bundle["price_usd"]) * 100))
    assert individually == 360_000, individually
    assert together == BUNDLE_TOTAL
    assert individually - together == 60_000, individually - together


# ==========================================================================
# the access rule
# ==========================================================================
def test_nine_payments_open_nothing_and_the_tenth_opens_everything(client):  # noqa: F811
    """The whole point of the plan, walked one payment at a time."""
    user_id, token = learner(client)
    assert holds(user_id) == set()

    for number in range(1, INSTALLMENTS + 1):
        opened = checkout(client, token, BUNDLE)
        # Every instalment asks for $300, never the $3,000 total.
        assert opened["price_usd"] == "300.00", f"instalment {number}: {opened['price_usd']}"
        pay(opened["amount_due"])

        with SessionLocal() as db:
            purchase = db.scalar(select(Purchase).where(Purchase.public_id == opened["id"]))
            assert purchase.status == "confirmed", f"instalment {number}: {purchase.status}"

        plan = plan_of(user_id)
        with SessionLocal() as db:
            paid = installments.paid_cents(db, plan)
            done = installments.settled(db, plan)
        assert done == number, f"after payment {number} the plan counts {done}"
        assert paid == number * INSTALLMENT

        held = holds(user_id)
        if number < INSTALLMENTS:
            # Nothing at all: not a hidden course, no enrollment row to hide.
            assert held == set(), f"{number}/10 paid opened {sorted(held)}"
            assert enrollments(user_id) == 0, f"{number}/10 paid created an enrollment"
            with SessionLocal() as db:
                user = db.get(User, user_id)
                assert not has_course_access(db, user, "python-programming")
                assert not has_site_access(db, user, "programming")
        else:
            assert held == set(TECHNOLOGY), sorted(held)
            with SessionLocal() as db:
                user = db.get(User, user_id)
                assert has_course_access(db, user, "python-programming")
                assert has_site_access(db, user, "programming")

    plan = plan_of(user_id)
    with SessionLocal() as db:
        fresh = db.get(InstallmentPlan, plan.id)
        assert installments.paid_cents(db, fresh) == BUNDLE_TOTAL
        assert installments.remaining_cents(db, fresh) == 0
        assert installments.is_complete(db, fresh)
        assert installments.next_number(db, fresh) is None
        assert fresh.status == "complete" and fresh.completed_at is not None
    client.cookies.clear()


def test_a_part_paid_plan_grants_nothing_however_it_is_asked(client):  # noqa: F811
    """Three payments in: every route that could open a course is asked."""
    user_id, token = learner(client)
    for _ in range(3):
        opened = checkout(client, token, BUNDLE)
        pay(opened["amount_due"])

    with SessionLocal() as db:
        user = db.get(User, user_id)
        assert courses_for_user(db, user) == set()
        for slug in TECHNOLOGY:
            assert not has_course_access(db, user, slug), slug
        for site in ("programming", "turkish", "english", "kurdish"):
            assert not has_site_access(db, user, site), site
        assert db.scalar(select(func.count(CourseEnrollment.id))
                         .where(CourseEnrollment.user_id == user_id)) == 0

    # And the pages agree, because they ask the same module.
    assert client.get("/programming/python-basics", follow_redirects=False).status_code == 303
    mine = client.get("/api/programming/commerce/enrollments", headers=auth(token))
    assert mine.status_code == 200
    body = mine.json()
    listed = body["enrollments"] if isinstance(body, dict) else body
    assert listed == [], mine.text
    client.cookies.clear()


def test_the_plan_says_where_it_has_got_to(client):  # noqa: F811
    user_id, token = learner(client)
    for expected in range(1, 4):
        opened = checkout(client, token, BUNDLE)
        pay(opened["amount_due"])
        plan = plan_of(user_id)
        with SessionLocal() as db:
            state = installments.state(db, plan)
        assert state["installments_paid"] == expected
        assert state["installments_required"] == INSTALLMENTS
        assert state["paid_cents"] == expected * INSTALLMENT
        assert state["remaining_cents"] == BUNDLE_TOTAL - expected * INSTALLMENT
        assert state["next_installment"] == expected + 1
        assert state["next_due_at"] is not None
        assert state["complete"] is False
    client.cookies.clear()


def test_each_installment_is_due_a_day_after_the_last(client):  # noqa: F811
    user_id, token = learner(client)
    opened = checkout(client, token, BUNDLE)
    pay(opened["amount_due"])
    plan = plan_of(user_id)
    with SessionLocal() as db:
        first = installments.due_at(plan, 1)
        tenth = installments.due_at(plan, 10)
    assert (tenth - first).days == 9, f"{first} .. {tenth}"
    client.cookies.clear()


# ==========================================================================
# what must not be possible
# ==========================================================================
def test_one_payment_cannot_settle_two_installments(client):  # noqa: F811
    """The database refuses it: a purchase settles at most one instalment."""
    user_id, token = learner(client)
    opened = checkout(client, token, BUNDLE)
    pay(opened["amount_due"])
    plan = plan_of(user_id)

    with SessionLocal() as db:
        purchase = db.scalar(select(Purchase).where(Purchase.public_id == opened["id"]))
        fresh = db.get(InstallmentPlan, plan.id)
        # Ask the settler to count the very same purchase again.
        recorded, _complete = installments.settle(db, fresh, purchase)
        assert recorded is False, "the same purchase settled a second instalment"
        assert installments.settled(db, fresh) == 1
        assert installments.paid_cents(db, fresh) == INSTALLMENT
    client.cookies.clear()


def test_the_same_deposit_seen_again_advances_nothing(client):  # noqa: F811
    """Replay protection, from the plan's point of view."""
    user_id, token = learner(client)
    opened = checkout(client, token, BUNDLE)
    dep = pay(opened["amount_due"])
    for _ in range(3):
        jobs.poll()                       # the worker sees the same deposit again
    plan = plan_of(user_id)
    with SessionLocal() as db:
        assert installments.settled(db, plan) == 1
        assert installments.paid_cents(db, plan) == INSTALLMENT
        assert db.scalar(select(func.count(Payment.id))
                         .where(Payment.provider_ref == dep)) == 1
    assert holds(user_id) == set()
    client.cookies.clear()


def test_two_charges_cannot_claim_the_same_installment_number(client):  # noqa: F811
    """Held by a unique constraint, not by whichever code path runs."""
    from sqlalchemy.exc import IntegrityError
    user_id, token = learner(client)
    opened = checkout(client, token, BUNDLE)
    pay(opened["amount_due"])
    plan = plan_of(user_id)
    with SessionLocal() as db:
        purchase = db.scalar(select(Purchase).where(Purchase.public_id == opened["id"]))
        db.add(InstallmentCharge(plan_id=plan.id, installment_number=1,
                                 amount_cents=INSTALLMENT, due_at=utcnow(),
                                 purchase_id=purchase.id, created_at=utcnow()))
        with pytest.raises(IntegrityError):
            db.flush()
        db.rollback()
    client.cookies.clear()


def test_underpaying_an_installment_settles_nothing(client):  # noqa: F811
    user_id, token = learner(client)
    opened = checkout(client, token, BUNDLE)
    short = f"{float(opened['amount_due']) - 10:.6f}"
    pay(short)
    with SessionLocal() as db:
        purchase = db.scalar(select(Purchase).where(Purchase.public_id == opened["id"]))
        assert purchase.status != "confirmed", purchase.status
    plan = plan_of(user_id)
    if plan is not None:
        with SessionLocal() as db:
            assert installments.settled(db, plan) == 0
            assert installments.paid_cents(db, plan) == 0
    assert holds(user_id) == set()
    assert enrollments(user_id) == 0
    client.cookies.clear()


def test_one_payment_of_the_whole_total_does_not_open_the_bundle(client):  # noqa: F811
    """$3,000 sent in one go is not ten instalments: the checkout asked for
    $300, so a $3,000 deposit matches no open checkout and is reviewed."""
    user_id, token = learner(client)
    opened = checkout(client, token, BUNDLE)
    assert opened["price_usd"] == "300.00"
    pay("3000.437")
    with SessionLocal() as db:
        purchase = db.scalar(select(Purchase).where(Purchase.public_id == opened["id"]))
        assert purchase.status != "confirmed", purchase.status
    assert holds(user_id) == set()
    assert enrollments(user_id) == 0
    client.cookies.clear()


def test_the_browser_cannot_name_its_own_price(client):  # noqa: F811
    """Anything the request says about money is ignored."""
    _user_id, token = learner(client)
    r = client.post("/api/programming/commerce/checkout", headers=auth(token),
                    json={"product": BUNDLE, "price_cents": 1, "amount": "0.01",
                          "installments": 1, "price_usd": "1.00"})
    assert r.status_code in (200, 201), r.text
    body = r.json()
    assert body["price_usd"] == "300.00", body
    with SessionLocal() as db:
        purchase = db.scalar(select(Purchase).where(Purchase.public_id == body["id"]))
        assert purchase.price_cents == INSTALLMENT
    client.cookies.clear()


def test_a_finished_plan_cannot_be_paid_an_eleventh_time(client):  # noqa: F811
    user_id, token = learner(client)
    for _ in range(INSTALLMENTS):
        opened = checkout(client, token, BUNDLE)
        pay(opened["amount_due"])
    assert holds(user_id)
    refused = client.post("/api/programming/commerce/checkout", headers=auth(token),
                          json={"product": BUNDLE})
    assert refused.status_code == 409, refused.text
    plan = plan_of(user_id)
    with SessionLocal() as db:
        assert installments.settled(db, plan) == INSTALLMENTS
        assert installments.paid_cents(db, plan) == BUNDLE_TOTAL
    client.cookies.clear()


# ==========================================================================
# individual courses are unchanged: one payment, immediate access
# ==========================================================================
def test_an_individual_course_opens_as_soon_as_its_payment_is_verified(client):  # noqa: F811
    user_id, token = learner(client)
    opened = checkout(client, token, "data-analysis")
    assert opened["price_usd"] == "500.00"
    pay(opened["amount_due"])
    assert holds(user_id) == {"data-analysis"}
    with SessionLocal() as db:
        user = db.get(User, user_id)
        assert has_course_access(db, user, "data-analysis")
        assert not has_course_access(db, user, "python-programming")
    # And it created no instalment plan.
    assert plan_of(user_id) is None
    client.cookies.clear()


def test_an_individual_course_has_no_installments(client):  # noqa: F811
    with SessionLocal() as db:
        for product in db.scalars(select(Product).where(Product.slug != BUNDLE)):
            assert product.installments == 0, f"{product.slug} was given instalments"
            assert product.installment_cents == 0, product.slug


# ==========================================================================
# a price is not a product
# ==========================================================================
def test_an_announced_course_has_a_price_and_still_cannot_be_bought_alone(client):  # noqa: F811
    """A price is not a product.

    The technology four are included in the package, which is an early
    enrolment in the whole curriculum. None of the seven has a product of its
    own, so none can be bought by itself — which is the rule that keeps an
    unwritten course from being sold as if it were ready.
    """
    _user_id, token = learner(client)
    rows = catalogue(client)
    for slug in sorted(ANNOUNCED):
        expected = "300.00" if PRICES[slug] == 30_000 else "500.00"
        assert rows[slug]["list_price_usd"] == expected, slug
        assert rows[slug]["status"] == "coming_soon"
        # No product of its own: nothing sells it except, for the technology
        # four, the package that covers the whole curriculum.
        sold_by = set(rows[slug]["products"])
        assert sold_by <= {BUNDLE}, f"{slug} is sold individually by {sorted(sold_by)}"
        assert client.get(f"/api/commerce/products/{slug}").status_code == 404, slug
        refused = client.post("/api/programming/commerce/checkout", headers=auth(token),
                              json={"product": slug})
        assert refused.status_code in (404, 422), f"{slug} reached checkout"
    # And the languages are not in any package at all.
    for slug in ("learn-arabic", "learn-spanish", "learn-persian"):
        assert rows[slug]["products"] == [], f"{slug} is sold by {rows[slug]['products']}"
    client.cookies.clear()


# ==========================================================================
# what an administrator can see, and what history keeps
# ==========================================================================
def test_an_administrator_can_see_where_a_plan_has_got_to(client):  # noqa: F811
    """Paid, remaining, which instalment is next — and that it opened nothing."""
    from backend.app.routers.academyadmin import _installment_rows
    user_id, token = learner(client)
    for _ in range(4):
        opened = checkout(client, token, BUNDLE)
        pay(opened["amount_due"])

    with SessionLocal() as db:
        rows = _installment_rows(db, db.get(User, user_id))
    assert len(rows) == 1, rows
    row = rows[0]
    assert row["product"] == BUNDLE
    assert row["installments_paid"] == 4
    assert row["installments_required"] == INSTALLMENTS
    assert row["paid_usd"] == "1200.00"
    assert row["total_usd"] == "3000.00"
    assert row["remaining_usd"] == "1800.00"
    assert row["next_installment"] == 5
    assert row["next_due_at"] is not None
    assert row["complete"] is False
    # The two must agree: four payments in, the plan has opened nothing.
    assert row["access"] == "none", row["access"]
    assert len(row["charges"]) == 4
    assert [c["number"] for c in row["charges"]] == [1, 2, 3, 4]
    assert all(c["amount_usd"] == "300.00" for c in row["charges"])
    # Every instalment names the purchase that paid it.
    assert all(c["purchase"] for c in row["charges"])
    client.cookies.clear()


def test_a_finished_plan_reads_as_finished_and_enrolled(client):  # noqa: F811
    from backend.app.routers.academyadmin import _installment_rows
    user_id, token = learner(client)
    for _ in range(INSTALLMENTS):
        opened = checkout(client, token, BUNDLE)
        pay(opened["amount_due"])
    with SessionLocal() as db:
        row = _installment_rows(db, db.get(User, user_id))[0]
    assert row["complete"] is True and row["status"] == "complete"
    assert row["paid_usd"] == "3000.00" and row["remaining_usd"] == "0.00"
    assert row["next_installment"] is None
    assert row["access"] == "active"
    client.cookies.clear()


def test_a_new_price_does_not_reach_backwards_into_an_old_purchase(client):  # noqa: F811
    """A purchase copies its price at checkout, so history keeps what was paid."""
    user_id, token = learner(client)
    opened = checkout(client, token, "cybersecurity")
    pay(opened["amount_due"])
    with SessionLocal() as db:
        purchase = db.scalar(select(Purchase).where(Purchase.public_id == opened["id"]))
        was = purchase.price_cents
        assert was == 30_000
        # The academy puts the price up.
        product = db.scalar(select(Product).where(Product.slug == "cybersecurity"))
        listed = product.price_cents
        product.price_cents = 99_900
        db.commit()
    try:
        with SessionLocal() as db:
            purchase = db.scalar(select(Purchase).where(Purchase.public_id == opened["id"]))
            assert purchase.price_cents == was, "an old purchase was repriced"
            assert purchase.status == "confirmed"
        # And the learner still holds what they bought.
        assert "cybersecurity" in holds(user_id)
    finally:
        # The product is shared by every test in this module; put it back.
        with SessionLocal() as db:
            product = db.scalar(select(Product).where(Product.slug == "cybersecurity"))
            product.price_cents = listed
            db.commit()
    client.cookies.clear()


def test_a_plan_keeps_the_terms_it_was_opened_on(client):  # noqa: F811
    """A price change must not alter what somebody already agreed to pay."""
    user_id, token = learner(client)
    opened = checkout(client, token, BUNDLE)
    pay(opened["amount_due"])
    with SessionLocal() as db:
        product = db.scalar(select(Product).where(Product.slug == BUNDLE))
        was = (product.price_cents, product.installment_cents)
        product.price_cents = 500_000
        product.installment_cents = 50_000
        db.commit()
    try:
        plan = plan_of(user_id)
        with SessionLocal() as db:
            fresh = db.get(InstallmentPlan, plan.id)
            assert fresh.total_cents == BUNDLE_TOTAL, "the plan's total moved with the product"
            assert fresh.installment_cents == INSTALLMENT
            assert fresh.installments_required == INSTALLMENTS
    finally:
        # The product is shared by every test in this module; put it back.
        with SessionLocal() as db:
            product = db.scalar(select(Product).where(Product.slug == BUNDLE))
            product.price_cents, product.installment_cents = was
            db.commit()
    client.cookies.clear()


# ==========================================================================
# the package as an early enrolment in the whole curriculum
# ==========================================================================
def test_the_package_is_an_enrolment_in_all_ten_technology_courses(client):  # noqa: F811
    """What a completed package opens: the six taught today and the four that
    are announced, on one entitlement and one enrollment row."""
    user_id, token = learner(client)
    for _ in range(INSTALLMENTS):
        opened = checkout(client, token, BUNDLE)
        pay(opened["amount_due"])

    held = holds(user_id)
    assert held == set(TECHNOLOGY), sorted(held)
    assert len(held) == 10
    # One enrollment row, not ten.
    assert enrollments(user_id) == 1
    with SessionLocal() as db:
        user = db.get(User, user_id)
        for slug in TECHNOLOGY:
            assert has_course_access(db, user, slug), slug
    client.cookies.clear()


def test_an_included_course_needs_no_second_payment_when_it_opens(client):  # noqa: F811
    """The point of a pre-order: the entitlement is already there, so releasing
    a course opens it without the learner paying or enrolling again."""
    user_id, token = learner(client)
    for _ in range(INSTALLMENTS):
        opened = checkout(client, token, BUNDLE)
        pay(opened["amount_due"])
    before = enrollments(user_id)

    # The academy releases Robotics: it gains its content and its status.
    with SessionLocal() as db:
        course = db.scalar(select(Course).where(Course.slug == "robotics"))
        course.status = "available"
        course.segments = ["robotics"]
        db.commit()
    try:
        with SessionLocal() as db:
            user = db.get(User, user_id)
            assert has_course_access(db, user, "robotics")
        # No new purchase, no new enrollment, nothing to buy.
        assert enrollments(user_id) == before
        refused = client.post("/api/programming/commerce/checkout", headers=auth(token),
                              json={"product": "robotics"})
        assert refused.status_code in (404, 422)
    finally:
        with SessionLocal() as db:
            course = db.scalar(select(Course).where(Course.slug == "robotics"))
            course.status = "coming_soon"
            course.segments = []
            db.commit()
    client.cookies.clear()


def test_a_part_paid_package_opens_none_of_the_ten(client):  # noqa: F811
    """Including the four that have nothing to open anyway: partial payment is
    not partial access."""
    user_id, token = learner(client)
    for _ in range(4):
        opened = checkout(client, token, BUNDLE)
        pay(opened["amount_due"])
    with SessionLocal() as db:
        user = db.get(User, user_id)
        for slug in TECHNOLOGY:
            assert not has_course_access(db, user, slug), slug
    assert enrollments(user_id) == 0
    client.cookies.clear()


def test_the_learner_can_see_the_plan_they_are_paying(client):  # noqa: F811
    """A durable record of the enrolment, before it opens anything.

    The figures are compared with the plan itself rather than with constants,
    so this asserts that the endpoint reports what the database holds for this
    learner — which is the thing that could go wrong — instead of restating
    how many payments the test happened to make.
    """
    user_id, token = learner(client)
    for _ in range(3):
        opened = checkout(client, token, BUNDLE)
        pay(opened["amount_due"])

    plan_row = plan_of(user_id)
    with SessionLocal() as db:
        truth = installments.state(db, db.get(InstallmentPlan, plan_row.id))

    r = client.get("/api/programming/commerce/installment-plans", headers=auth(token))
    assert r.status_code == 200, r.text
    rows = r.json()
    assert len(rows) == 1, rows
    plan = rows[0]
    assert plan["product"]["slug"] == BUNDLE
    assert plan["product"]["title"] == "Full Technology Courses"
    # The enrolment is in the whole curriculum, not only what is taught today.
    assert len(plan["product"]["courses"]) == 10
    assert plan["installments_required"] == INSTALLMENTS
    assert plan["total_usd"] == "3000.00"
    assert plan["installment_usd"] == "300.00"
    assert plan["complete"] is False
    # And it agrees, to the cent, with the charges the payments worker settled.
    assert plan["installments_paid"] == truth["installments_paid"]
    assert plan["paid_usd"] == f'{truth["paid_cents"] // 100}.{truth["paid_cents"] % 100:02d}'
    assert plan["remaining_usd"] ==         f'{truth["remaining_cents"] // 100}.{truth["remaining_cents"] % 100:02d}'
    assert plan["next_installment"] == truth["next_installment"]
    assert truth["installments_paid"] >= 3
    client.cookies.clear()


def test_the_plan_endpoint_shows_only_your_own(client):  # noqa: F811
    _a, token_a = learner(client)
    opened = checkout(client, token_a, BUNDLE)
    pay(opened["amount_due"])
    client.cookies.clear()
    _b, token_b = learner(client)
    mine = client.get("/api/programming/commerce/installment-plans", headers=auth(token_b))
    assert mine.status_code == 200
    assert mine.json() == [], mine.text
    assert client.get("/api/programming/commerce/installment-plans").status_code == 401
    client.cookies.clear()


# ==========================================================================
# upgrading: credit for what was already bought
# ==========================================================================
def quote(client, token, slug=BUNDLE):  # noqa: F811
    r = client.get(f"/api/programming/commerce/quote/{slug}", headers=auth(token))
    assert r.status_code == 200, r.text
    return r.json()


def buy(client, token, slug):  # noqa: F811
    """Buy one individual course outright, and verify the payment."""
    opened = checkout(client, token, slug)
    pay(opened["amount_due"])
    with SessionLocal() as db:
        row = db.scalar(select(Purchase).where(Purchase.public_id == opened["id"]))
        assert row.status == "confirmed", row.status
    return opened


def test_a_new_customer_pays_the_whole_package(client):  # noqa: F811
    _user_id, token = learner(client)
    q = quote(client, token)
    assert q["price_usd"] == "3000.00"
    assert q["credit_usd"] == "0.00"
    assert q["remaining_usd"] == "3000.00"
    assert q["installments"] == 10
    assert q["installment_usd"] == "300.00"
    assert q["covered"] is False
    assert len(q["adds"]) == 10 and q["owned"] == []
    client.cookies.clear()


def test_one_earlier_course_is_credited(client):  # noqa: F811
    _user_id, token = learner(client)
    buy(client, token, "python-programming")            # $100
    q = quote(client, token)
    assert q["credit_usd"] == "100.00"
    assert q["remaining_usd"] == "2900.00"
    assert q["installment_usd"] == "290.00"
    assert q["owned"] == ["python-programming"]
    assert len(q["adds"]) == 9
    client.cookies.clear()


def test_two_earlier_courses_are_credited(client):  # noqa: F811
    _user_id, token = learner(client)
    buy(client, token, "python-programming")            # $100
    buy(client, token, "artificial-intelligence")       # $300
    q = quote(client, token)
    assert q["credit_usd"] == "400.00"
    assert q["remaining_usd"] == "2600.00"
    assert q["installment_usd"] == "260.00"
    client.cookies.clear()


def test_the_six_taught_today_leave_twelve_hundred(client):  # noqa: F811
    """The example in the brief: $1,800 paid, $1,200 left — the package
    discount preserved rather than destroyed."""
    _user_id, token = learner(client)
    for slug in ("python-programming", "artificial-intelligence", "cybersecurity",
                 "data-analysis", "application-development", "user-interface-development"):
        buy(client, token, slug)
    q = quote(client, token)
    assert q["credit_usd"] == "1800.00"
    assert q["remaining_usd"] == "1200.00"
    assert q["installment_usd"] == "120.00"
    # $1,800 already paid plus $1,200 to come is the $3,000 package, not $3,600.
    assert (int(round(float(q["credit_usd"]) * 100))
            + int(round(float(q["remaining_usd"]) * 100))) == BUNDLE_TOTAL
    client.cookies.clear()


def test_a_learner_who_owns_everything_is_not_sold_it_again(client):  # noqa: F811
    _user_id, token = learner(client)
    for _ in range(INSTALLMENTS):
        opened = checkout(client, token, BUNDLE)
        pay(opened["amount_due"])
    refused = client.post("/api/programming/commerce/checkout", headers=auth(token),
                          json={"product": BUNDLE})
    assert refused.status_code == 409, refused.text
    client.cookies.clear()


def test_an_unpaid_checkout_is_not_credit(client):  # noqa: F811
    _user_id, token = learner(client)
    checkout(client, token, "data-analysis")            # opened, never paid
    q = quote(client, token)
    assert q["credit_usd"] == "0.00", "a pending checkout was credited"
    assert q["remaining_usd"] == "3000.00"
    client.cookies.clear()


def test_a_failed_or_refunded_purchase_is_not_credit(client):  # noqa: F811
    """Only money actually received and still held counts."""
    for state in ("failed", "cancelled", "expired", "refunded", "manual_review"):
        _user_id, token = learner(client)
        opened = buy(client, token, "data-analysis")    # $500, confirmed
        assert quote(client, token)["credit_usd"] == "500.00"
        with SessionLocal() as db:
            row = db.scalar(select(Purchase).where(Purchase.public_id == opened["id"]))
            row.status = state
            db.commit()
        q = quote(client, token)
        assert q["credit_usd"] == "0.00", f"a {state} purchase was credited"
        assert q["remaining_usd"] == "3000.00"
        client.cookies.clear()


def test_a_language_purchase_is_not_technology_credit(client):  # noqa: F811
    _user_id, token = learner(client)
    r = client.post("/api/english/commerce/checkout", headers=auth(token),
                    json={"product": "englishpath"})
    assert r.status_code in (200, 201), r.text
    pay(r.json()["amount_due"])
    q = quote(client, token)
    assert q["credit_usd"] == "0.00", "a language purchase reduced the technology package"
    assert q["remaining_usd"] == "3000.00"
    client.cookies.clear()


def test_the_credit_is_what_was_paid_not_the_price_today(client):  # noqa: F811
    """A course bought for $100 credits $100 even after it is repriced."""
    _user_id, token = learner(client)
    buy(client, token, "python-programming")            # $100
    with SessionLocal() as db:
        product = db.scalar(select(Product).where(Product.slug == "python-programming"))
        was = product.price_cents
        product.price_cents = 90_000
        db.commit()
    try:
        q = quote(client, token)
        assert q["credit_usd"] == "100.00", "the credit followed today's price"
        assert q["remaining_usd"] == "2900.00"
    finally:
        with SessionLocal() as db:
            product = db.scalar(select(Product).where(Product.slug == "python-programming"))
            product.price_cents = was
            db.commit()
    client.cookies.clear()


def test_a_purchase_cannot_be_credited_twice(client):  # noqa: F811
    """Opening the checkout twice spends the credit once, and the database
    refuses a second allocation of the same purchase by any route."""
    from sqlalchemy.exc import IntegrityError
    user_id, token = learner(client)
    buy(client, token, "python-programming")
    first = checkout(client, token, BUNDLE)
    again = checkout(client, token, BUNDLE)
    assert first["id"] == again["id"], "a second checkout was opened"
    assert first["price_usd"] == "290.00"

    plan = plan_of(user_id)
    with SessionLocal() as db:
        fresh = db.get(InstallmentPlan, plan.id)
        assert fresh.credit_cents == 10_000
        assert fresh.total_cents == 290_000
        rows = list(db.scalars(select(InstallmentCredit)
                               .where(InstallmentCredit.plan_id == fresh.id)))
        assert len(rows) == 1 and rows[0].amount_cents == 10_000
        db.add(InstallmentCredit(plan_id=fresh.id, purchase_id=rows[0].purchase_id,
                                 amount_cents=10_000, created_at=utcnow()))
        with pytest.raises(IntegrityError):
            db.flush()
        db.rollback()
    client.cookies.clear()


def test_a_later_purchase_does_not_reprice_an_open_plan(client):  # noqa: F811
    """A plan is priced once, when it opens."""
    user_id, token = learner(client)
    buy(client, token, "python-programming")
    checkout(client, token, BUNDLE)                     # the plan opens at $2,900
    buy(client, token, "cybersecurity")                 # bought afterwards
    with SessionLocal() as db:
        fresh = db.get(InstallmentPlan, plan_of(user_id).id)
        assert fresh.total_cents == 290_000, "the open plan was repriced"
        assert fresh.credit_cents == 10_000
    client.cookies.clear()


def test_an_upgrade_opens_everything_when_it_is_paid_off(client):  # noqa: F811
    """Six owned, $1,200 paid, all ten open — and the courses already owned
    were never taken away along the way."""
    user_id, token = learner(client)
    owned = ("python-programming", "artificial-intelligence", "cybersecurity",
             "data-analysis", "application-development", "user-interface-development")
    for slug in owned:
        buy(client, token, slug)
    assert holds(user_id) == set(owned)

    paid = 0
    for _ in range(INSTALLMENTS):
        opened = checkout(client, token, BUNDLE)
        assert opened["price_usd"] == "120.00"
        paid += 12_000
        pay(opened["amount_due"])
        # Access already held is never withdrawn part way through an upgrade.
        assert set(owned) <= holds(user_id)
    assert paid == 120_000, paid
    assert holds(user_id) == set(TECHNOLOGY)
    with SessionLocal() as db:
        fresh = db.get(InstallmentPlan, plan_of(user_id).id)
        assert fresh.status == "complete"
        assert fresh.credit_cents == 180_000
        assert fresh.total_cents + fresh.credit_cents == BUNDLE_TOTAL
    client.cookies.clear()


def test_the_browser_cannot_name_its_own_credit(client):  # noqa: F811
    """Everything commercial is decided on the server."""
    _user_id, token = learner(client)
    buy(client, token, "python-programming")
    r = client.post("/api/programming/commerce/checkout", headers=auth(token),
                    json={"product": BUNDLE, "credit_cents": 290_000,
                          "price_cents": 1, "remaining_cents": 1, "discount": 999_999})
    assert r.status_code in (200, 201), r.text
    assert r.json()["price_usd"] == "290.00", r.json()
    client.cookies.clear()


# ==========================================================================
# two requests at once
# ==========================================================================
def test_two_simultaneous_upgrades_spend_the_credit_once(client):  # noqa: F811
    """Real concurrency: two threads, two sessions, one learner, one package.

    Each thread opens its own database session and tries to open the plan at
    the same moment, released together by a barrier. Whatever the interleaving,
    the database must end with one plan, one set of credit rows, and the same
    purchase spent exactly once — because that is enforced by unique indexes
    rather than by the order the threads happen to run in.
    """
    import threading

    user_id, token = learner(client)
    buy(client, token, "python-programming")            # $100 of credit

    with SessionLocal() as db:
        product = db.scalar(select(Product).where(Product.slug == BUNDLE))
        product_id = product.id

    start = threading.Barrier(2, timeout=30)
    results: list[object] = []
    lock = threading.Lock()

    def upgrade():
        try:
            with SessionLocal() as db:
                user = db.get(User, user_id)
                product = db.get(Product, product_id)
                start.wait()
                plan = installments.open_plan(db, user, product, environment="test")
                db.commit()
                outcome: object = plan.id
        except Exception as error:                      # noqa: BLE001 - recorded, not hidden
            outcome = error
        with lock:
            results.append(outcome)

    threads = [threading.Thread(target=upgrade) for _ in range(2)]
    for thread in threads:
        thread.start()
    for thread in threads:
        thread.join(timeout=30)

    assert len(results) == 2, results
    # Whatever each thread saw, the database is the thing that must be right.
    with SessionLocal() as db:
        plans = list(db.scalars(select(InstallmentPlan).where(
            InstallmentPlan.user_id == user_id,
            InstallmentPlan.product_id == product_id)))
        assert len(plans) == 1, f"{len(plans)} plans were created"
        plan = plans[0]

        credits = list(db.scalars(select(InstallmentCredit)
                                  .where(InstallmentCredit.plan_id == plan.id)))
        assert len(credits) == 1, f"{len(credits)} credit rows"
        assert credits[0].amount_cents == 10_000

        # No purchase is credited twice, anywhere.
        spent = [pid for (pid,) in db.execute(select(InstallmentCredit.purchase_id))]
        assert len(spent) == len(set(spent)), f"a purchase was credited twice: {spent}"

        # And the money adds up: the plan asks for the balance, not the price.
        assert plan.credit_cents == 10_000
        assert plan.total_cents == 290_000
        assert plan.total_cents + plan.credit_cents == BUNDLE_TOTAL
        assert plan.installment_cents * plan.installments_required == plan.total_cents

    # A thread that lost the race either got the same plan or failed cleanly —
    # never a corrupt one, and never a second plan. Two clean losses are
    # possible: ConcurrentPlanError, when the unique index refused the second
    # write; and SQLite's "database is locked", because SQLite takes a single
    # writer lock for the whole file and the loser never begins. Both leave
    # nothing half-written, which is what the assertions above just proved.
    ids = [r for r in results if isinstance(r, int)]
    errors = [r for r in results if isinstance(r, Exception)]
    unexpected = [e for e in errors
                  if not isinstance(e, installments.ConcurrentPlanError)
                  and "database is locked" not in str(e).lower()]
    assert not unexpected, unexpected
    assert ids, f"neither thread produced a plan: {errors}"
    assert all(i == plan.id for i in ids), f"{ids} against {plan.id}"
    client.cookies.clear()


def test_a_second_session_cannot_spend_a_purchase_already_credited(client):  # noqa: F811
    """The same guarantee, without depending on thread timing.

    Two independent sessions, interleaved by hand: the first opens a plan and
    commits; the second — which read the purchase as unspent before that
    happened — then tries to spend it. The unique index on purchase_id is what
    refuses it, so the guarantee holds no matter how the two are scheduled.
    """
    from sqlalchemy.exc import IntegrityError

    user_id, token = learner(client)
    buy(client, token, "python-programming")
    with SessionLocal() as db:
        product_id = db.scalar(select(Product.id).where(Product.slug == BUNDLE))
        purchase_id = db.scalar(select(Purchase.id).where(
            Purchase.user_id == user_id, Purchase.status == "confirmed"))

    # Session one opens the plan and commits, spending the purchase.
    with SessionLocal() as first:
        plan = installments.open_plan(first, first.get(User, user_id),
                                      first.get(Product, product_id), environment="test")
        first.commit()
        winner = plan.id

    # Session two acts on what it read before that: the same purchase, unspent.
    with SessionLocal() as second:
        second.add(InstallmentCredit(plan_id=winner, purchase_id=purchase_id,
                                     amount_cents=10_000, created_at=utcnow()))
        with pytest.raises(IntegrityError):
            second.flush()
        second.rollback()

    with SessionLocal() as db:
        spent = [pid for (pid,) in db.execute(select(InstallmentCredit.purchase_id))]
        assert spent.count(purchase_id) == 1, f"the purchase was credited {spent.count(purchase_id)} times"
        plans = list(db.scalars(select(InstallmentPlan).where(
            InstallmentPlan.user_id == user_id, InstallmentPlan.product_id == product_id)))
        assert len(plans) == 1
    client.cookies.clear()


def test_every_credit_the_catalogue_can_produce_divides_exactly(client):  # noqa: F811
    """The guard in _write_plan is unreachable for this price list.

    Every subset of the package's courses is a possible credit, so every
    resulting balance must divide into the package's instalments with no cents
    left over. Checked exhaustively rather than argued.
    """
    from itertools import combinations

    with SessionLocal() as db:
        product = db.scalar(select(Product).where(Product.slug == BUNDLE))
        count = product.installments
        price = product.price_cents
        prices = [c.list_price_cents for c in db.scalars(
            select(Course).join(ProductCourse, ProductCourse.course_id == Course.id)
            .where(ProductCourse.product_id == product.id))]

    assert len(prices) == 10 and count == 10
    seen = 0
    for size in range(len(prices) + 1):
        for owned in combinations(prices, size):
            credit = min(sum(owned), price)
            remaining = price - credit
            if remaining <= 0:
                continue
            assert remaining % count == 0, (
                f"a credit of {credit} leaves {remaining}, which is not divisible by {count}")
            seen += 1
    assert seen > 500, seen


# ==========================================================================
# security: whose credit is it, and who decides the amount
# ==========================================================================
def test_a_quote_is_always_about_the_caller(client):  # noqa: F811
    """One learner's purchases can never price another learner's package.

    The server takes the learner from the session; there is no user id in the
    request, so there is nothing to tamper with.
    """
    _rich_id, rich = learner(client)
    for slug in ("python-programming", "artificial-intelligence"):
        buy(client, rich, slug)
    assert quote(client, rich)["credit_usd"] == "400.00"
    client.cookies.clear()

    _poor_id, poor = learner(client)
    mine = quote(client, poor)
    assert mine["credit_usd"] == "0.00", "another learner's purchases were credited"
    assert mine["remaining_usd"] == "3000.00"
    assert mine["owned"] == []
    assert mine["credited_purchases"] == []
    client.cookies.clear()


def test_a_quote_needs_a_session(client):  # noqa: F811
    assert client.get(f"/api/programming/commerce/quote/{BUNDLE}").status_code == 401
    client.cookies.clear()


def test_a_quote_cannot_be_steered_by_the_request(client):  # noqa: F811
    """Query parameters are not part of the calculation."""
    _user_id, token = learner(client)
    buy(client, token, "python-programming")
    tampered = client.get(
        f"/api/programming/commerce/quote/{BUNDLE}"
        "?credit_cents=290000&price_cents=1&remaining_cents=1&user_id=1",
        headers=auth(token))
    assert tampered.status_code == 200, tampered.text
    body = tampered.json()
    assert body["credit_usd"] == "100.00", body
    assert body["remaining_usd"] == "2900.00", body
    client.cookies.clear()


def test_a_learner_cannot_reach_another_learners_plan(client):  # noqa: F811
    _a_id, a = learner(client)
    buy(client, a, "python-programming")
    checkout(client, a, BUNDLE)
    client.cookies.clear()

    _b_id, b = learner(client)
    theirs = client.get("/api/programming/commerce/installment-plans", headers=auth(b))
    assert theirs.status_code == 200
    assert theirs.json() == [], theirs.text
    client.cookies.clear()


def test_the_amount_charged_is_the_servers_however_the_request_is_dressed(client):  # noqa: F811
    """The purchase that is created carries the server's figure, not the
    browser's — checked on the row itself, not on the response."""
    user_id, token = learner(client)
    buy(client, token, "python-programming")            # $100 credit -> $290 instalments
    r = client.post("/api/programming/commerce/checkout", headers=auth(token),
                    json={"product": BUNDLE, "price_cents": 1, "credit_cents": 299_000,
                          "amount_due_micros": 1, "installment_cents": 1,
                          "remaining_cents": 1, "user_id": 1})
    assert r.status_code in (200, 201), r.text
    with SessionLocal() as db:
        row = db.scalar(select(Purchase).where(Purchase.public_id == r.json()["id"]))
        assert row.price_cents == 29_000, row.price_cents
        assert row.user_id == user_id
        assert row.amount_due_micros > row.price_cents * 10_000
        plan = db.get(InstallmentPlan, plan_of(user_id).id)
        assert plan.credit_cents == 10_000
        assert plan.total_cents == 290_000
    client.cookies.clear()


def test_a_stale_quote_cannot_be_spent(client):  # noqa: F811
    """The quote is informational; the plan is priced when it is created.

    A learner reads a quote, then buys another course before finishing. The
    plan must be priced from what is true when it opens, not from the figure
    the page happened to be showing.
    """
    user_id, token = learner(client)
    buy(client, token, "python-programming")
    stale = quote(client, token)
    assert stale["credit_usd"] == "100.00" and stale["remaining_usd"] == "2900.00"

    # The world moves on: another course is bought and verified.
    buy(client, token, "artificial-intelligence")

    opened = checkout(client, token, BUNDLE)
    with SessionLocal() as db:
        plan = db.get(InstallmentPlan, plan_of(user_id).id)
        # Priced from the truth at creation, not from the stale $2,900.
        assert plan.credit_cents == 40_000, plan.credit_cents
        assert plan.total_cents == 260_000, plan.total_cents
    assert opened["price_usd"] == "260.00"
    client.cookies.clear()


def test_a_refund_before_checkout_is_not_credited(client):  # noqa: F811
    """The other direction of a stale quote: credit that has gone away."""
    user_id, token = learner(client)
    bought = buy(client, token, "data-analysis")        # $500
    assert quote(client, token)["credit_usd"] == "500.00"

    with SessionLocal() as db:
        row = db.scalar(select(Purchase).where(Purchase.public_id == bought["id"]))
        row.status = "refunded"
        db.commit()

    opened = checkout(client, token, BUNDLE)
    with SessionLocal() as db:
        plan = db.get(InstallmentPlan, plan_of(user_id).id)
        assert plan.credit_cents == 0, "a refunded purchase was credited at checkout"
        assert plan.total_cents == BUNDLE_TOTAL
    assert opened["price_usd"] == "300.00"
    client.cookies.clear()


def test_every_credit_row_names_the_purchase_it_came_from(client):  # noqa: F811
    """Auditability: which purchase, which plan, how much, and when."""
    user_id, token = learner(client)
    first = buy(client, token, "python-programming")
    second = buy(client, token, "artificial-intelligence")
    checkout(client, token, BUNDLE)

    with SessionLocal() as db:
        plan = db.get(InstallmentPlan, plan_of(user_id).id)
        rows = list(db.scalars(select(InstallmentCredit)
                               .where(InstallmentCredit.plan_id == plan.id)))
        assert len(rows) == 2
        by_purchase = {
            db.get(Purchase, row.purchase_id).public_id: row.amount_cents for row in rows}
        assert by_purchase == {first["id"]: 10_000, second["id"]: 30_000}, by_purchase
        assert sum(by_purchase.values()) == plan.credit_cents
        assert all(row.created_at is not None for row in rows)
    # And the learner is told the same thing.
    listed = quote(client, token)["credited_purchases"]
    assert sorted(listed) == sorted([first["id"], second["id"]]), listed
    client.cookies.clear()
