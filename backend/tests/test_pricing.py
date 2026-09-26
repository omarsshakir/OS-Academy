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
    Course, CourseEnrollment, InstallmentCharge, InstallmentPlan, Payment, Product,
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


def test_the_bundle_opens_the_technology_courses_that_are_taught(client):  # noqa: F811
    """The announced four are not in it: a product_courses row is what an
    entitlement resolves through, and giving one to a course with no curriculum
    would make an announced course reachable."""
    bundle = products(client)[BUNDLE]
    opened = sorted(c["slug"] for c in bundle["courses"])
    assert opened == sorted(slug for slug in TECHNOLOGY if slug not in ANNOUNCED)
    assert not (set(opened) & ANNOUNCED)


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
            assert held == set(slug for slug in TECHNOLOGY if slug not in ANNOUNCED), sorted(held)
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
def test_an_announced_course_has_a_price_and_still_cannot_be_bought(client):  # noqa: F811
    _user_id, token = learner(client)
    rows = catalogue(client)
    for slug in sorted(ANNOUNCED):
        assert rows[slug]["list_price_usd"] == "300.00" if PRICES[slug] == 30_000 \
            else rows[slug]["list_price_usd"] == "500.00"
        assert rows[slug]["status"] == "coming_soon"
        # Priced, and sold by nothing.
        assert rows[slug]["products"] == [], f"{slug} is sold by {rows[slug]['products']}"
        assert client.get(f"/api/commerce/products/{slug}").status_code == 404, slug
        refused = client.post("/api/programming/commerce/checkout", headers=auth(token),
                              json={"product": slug})
        assert refused.status_code in (404, 422), f"{slug} reached checkout"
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
        product.price_cents = 99_900
        db.commit()
    with SessionLocal() as db:
        purchase = db.scalar(select(Purchase).where(Purchase.public_id == opened["id"]))
        assert purchase.price_cents == was, "an old purchase was repriced"
        assert purchase.status == "confirmed"
    # And the learner still holds what they bought.
    assert "cybersecurity" in holds(user_id)
    client.cookies.clear()


def test_a_plan_keeps_the_terms_it_was_opened_on(client):  # noqa: F811
    """A price change must not alter what somebody already agreed to pay."""
    user_id, token = learner(client)
    opened = checkout(client, token, BUNDLE)
    pay(opened["amount_due"])
    with SessionLocal() as db:
        product = db.scalar(select(Product).where(Product.slug == BUNDLE))
        product.price_cents = 500_000
        product.installment_cents = 50_000
        db.commit()
    plan = plan_of(user_id)
    with SessionLocal() as db:
        fresh = db.get(InstallmentPlan, plan.id)
        assert fresh.total_cents == BUNDLE_TOTAL, "the plan's total moved with the product"
        assert fresh.installment_cents == INSTALLMENT
        assert fresh.installments_required == INSTALLMENTS
    client.cookies.clear()
