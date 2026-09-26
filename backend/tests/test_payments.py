# -*- coding: utf-8 -*-
"""Checkout and payment verification, end to end, with the simulated provider.

Every deposit here goes through the real processor (payments/processor.py),
exactly the code production runs; only the source of deposits differs — the
test_deposits table instead of OKX. The receiving address is a deliberately
invalid string: no real address, and no real transaction, appears in this
suite.

What must never happen is tested as carefully as what must: a wrong amount,
token, network or address, a late or repeated payment, or anything the
browser sends, must never open a course.
"""
from __future__ import annotations

import datetime as dt
import secrets
import threading

import pytest

from .test_api import ADMIN, STUDENT, TURKISH_LEARNER, auth, client, signin, _seed  # noqa: F401

from sqlalchemy import func, select  # noqa: E402

from backend.app.config import settings  # noqa: E402
from backend.app.database import SessionLocal  # noqa: E402
from backend.app.enrollment import grant, has_site_access  # noqa: E402
from backend.app.models import (  # noqa: E402
    CommerceEvent, CourseEnrollment, EmailOutbox, Payment, PaymentReview, Product, Purchase,
    ServiceStatus, TestDeposit, User, utcnow,
)
from backend.app.payments import jobs  # noqa: E402
from backend.app.payments.okx import OkxError  # noqa: E402
from backend.app.payments.processor import ONE_TOKEN  # noqa: E402
from backend.app.ratelimit import per_account  # noqa: E402

ADDRESS = "TEST-ONLY-RECEIVING-ADDRESS-NOT-A-WALLET"
OTHER_ADDRESS = "TEST-ONLY-OTHER-ADDRESS-NOT-A-WALLET"
PASSWORD = "Payment-Learner-Pass-9!x"


@pytest.fixture(autouse=True)
def _payments_on(monkeypatch):
    monkeypatch.setattr(settings, "PAYMENTS_ENABLED", True)
    monkeypatch.setattr(settings, "PAYMENT_ENVIRONMENT", "test")
    monkeypatch.setattr(settings, "PAYMENT_PROVIDER", "simulated")
    monkeypatch.setattr(settings, "PAYMENT_RECEIVING_ADDRESS", ADDRESS)
    monkeypatch.setattr(settings, "PAYMENT_NETWORK", "TRC20")
    monkeypatch.setattr(settings, "SIGNUP_LIMIT", 10_000)
    monkeypatch.setattr(settings, "CHECKOUT_LIMIT", 10_000)
    monkeypatch.setattr(settings, "PURCHASE_READ_LIMIT", 10_000)
    jobs._backoff.update(failures=0, resume_at=0.0)
    per_account.reset()


# --------------------------------------------------------------------------
# helpers
# --------------------------------------------------------------------------
def buyer(client, site="english", *, verified=True) -> tuple[int, str]:
    email = f"payer.{secrets.token_hex(5)}@payments-qa.com"
    r = client.post(f"/api/{site}/auth/register", json={
        "full_name": "Paying Learner", "email": email, "password": PASSWORD,
        "password_confirmation": PASSWORD, "accept_terms": True})
    assert r.status_code == 201, r.text
    user_id = r.json()["user"]["id"]
    if verified:
        with SessionLocal() as db:
            db.get(User, user_id).email_verified_at = utcnow()
            db.commit()
    client.cookies.clear()
    return user_id, r.json()["access_token"]


PRODUCT = {"english": "englishpath", "turkish": "turkishpath", "kurdish": "kurdishpath",
           "programming": "aigopath"}


def checkout(client, token, site="english", **extra) -> dict:
    r = client.post(f"/api/{site}/commerce/checkout", headers=auth(token),
                    json={"product": PRODUCT[site], **extra})
    assert r.status_code in (200, 201), r.text
    return r.json()


def deposit(amount: str, *, to=ADDRESS, ccy="USDT", chain="USDT-TRC20", state="2",
            confirmations=20, ts=None, tx=None, from_ref="", dep_id=None) -> str:
    dep_id = dep_id or f"dep-{secrets.token_hex(6)}"
    with SessionLocal() as db:
        db.add(TestDeposit(dep_id=dep_id, tx_hash=tx if tx is not None else secrets.token_hex(32),
                           ccy=ccy, chain=chain, to_address=to, from_ref=from_ref, amount=amount,
                           state=state, confirmations=confirmations, ts=ts or utcnow()))
        db.commit()
    return dep_id


def update_deposit(dep_id: str, **values) -> None:
    with SessionLocal() as db:
        row = db.scalar(select(TestDeposit).where(TestDeposit.dep_id == dep_id))
        for name, value in values.items():
            setattr(row, name, value)
        db.commit()


def poll() -> dict:
    return jobs.poll()


def purchase_row(public_id: str) -> Purchase:
    with SessionLocal() as db:
        return db.scalar(select(Purchase).where(Purchase.public_id == public_id))


def reviews_for(public_id: str | None = None, kind: str | None = None) -> list[PaymentReview]:
    with SessionLocal() as db:
        stmt = select(PaymentReview)
        if public_id:
            stmt = stmt.join(Purchase, Purchase.id == PaymentReview.purchase_id) \
                .where(Purchase.public_id == public_id)
        if kind:
            stmt = stmt.where(PaymentReview.kind == kind)
        return list(db.scalars(stmt))


def payment_for_dep(dep_id: str) -> Payment:
    with SessionLocal() as db:
        return db.scalar(select(Payment).where(Payment.provider_ref == dep_id))


def access(user_id: int, site="english") -> bool:
    with SessionLocal() as db:
        return has_site_access(db, db.get(User, user_id), site)


# --------------------------------------------------------------------------
# checkout
# --------------------------------------------------------------------------
def test_checkout_sets_the_price_and_amount_on_the_server(client):
    _, token = buyer(client)
    p = checkout(client, token, price=1, amount_due="1.00", currency="EUR", network="ERC20",
                 status="confirmed")
    assert p["status"] == "pending"
    assert p["price_usd"] == "300.00" and p["currency"] == "USD"
    whole, _, frac = p["amount_due"].partition(".")
    assert whole == "300" and 0 < int(frac.ljust(3, "0")[:3]) < 1000 and len(frac) <= 3
    assert p["token"] == "USDT" and p["network"] == "USDT-TRC20"
    assert p["receiving_address"] == ADDRESS
    assert p["environment"] == "test"
    row = purchase_row(p["id"])
    assert 300_000_000 < row.amount_due_micros < 301_000_000


def test_asking_again_returns_the_same_checkout(client):
    _, token = buyer(client)
    first = checkout(client, token)
    second = checkout(client, token)
    assert first["id"] == second["id"] and first["amount_due"] == second["amount_due"]


def test_every_open_checkout_gets_its_own_amount(client):
    amounts = set()
    for _ in range(12):
        _, token = buyer(client)
        amounts.add(checkout(client, token)["amount_due"])
    assert len(amounts) == 12


def test_checkout_needs_a_verified_address(client):
    _, token = buyer(client, verified=False)
    r = client.post("/api/english/commerce/checkout", headers=auth(token),
                    json={"product": "englishpath"})
    assert r.status_code == 403 and "Verify your email" in r.json()["detail"]


def test_a_learner_who_has_the_course_cannot_buy_it_again(client):
    token = signin(client, TURKISH_LEARNER)
    r = client.post("/api/turkish/commerce/checkout", headers=auth(token),
                    json={"product": "turkishpath"})
    assert r.status_code == 409
    client.cookies.clear()


def test_administrators_do_not_buy(client):
    token = signin(client, ADMIN)
    r = client.post("/api/english/commerce/checkout", headers=auth(token),
                    json={"product": "englishpath"})
    assert r.status_code == 400
    client.cookies.clear()


def test_a_course_is_bought_from_its_own_site(client):
    # One account buys any course, but each from that course's own site: the
    # English site does not sell the Turkish course.
    _, token = buyer(client, "english")
    r = client.post("/api/english/commerce/checkout", headers=auth(token),
                    json={"product": "turkishpath"})
    assert r.status_code == 400
    r = client.post("/api/turkish/commerce/checkout", headers=auth(token),
                    json={"product": "turkishpath"})
    assert r.status_code == 201, r.text


def test_no_payment_instructions_while_payments_are_disabled(client, monkeypatch):
    monkeypatch.setattr(settings, "PAYMENTS_ENABLED", False)
    _, token = buyer(client)
    r = client.post("/api/english/commerce/checkout", headers=auth(token),
                    json={"product": "englishpath"})
    assert r.status_code == 503
    assert client.get("/api/commerce/products").json()["payments"]["enabled"] is False


def test_nothing_is_granted_from_payments_while_disabled(client, monkeypatch):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"])
    monkeypatch.setattr(settings, "PAYMENTS_ENABLED", False)
    assert "skipped" in poll()
    assert not access(user_id)
    assert purchase_row(p["id"]).status == "pending"


def test_a_learner_cannot_see_another_learners_purchase(client):
    _, mine = buyer(client)
    p = checkout(client, mine)
    _, theirs = buyer(client)
    assert client.get(f"/api/english/commerce/purchases/{p['id']}",
                      headers=auth(theirs)).status_code == 404
    assert client.post(f"/api/english/commerce/purchases/{p['id']}/cancel",
                       headers=auth(theirs)).status_code == 404


def test_the_browser_has_no_way_to_mark_a_payment(client):
    """There is no endpoint that takes a payment status, an amount or an
    enrollment from the client. The only thing a learner can add is a
    transaction hash, and that confirms nothing by itself."""
    user_id, token = buyer(client)
    p = checkout(client, token)
    r = client.post(f"/api/english/commerce/purchases/{p['id']}/tx-hash", headers=auth(token),
                    json={"tx_hash": secrets.token_hex(32)})
    assert r.status_code == 200
    poll()
    assert purchase_row(p["id"]).status == "pending"
    assert not access(user_id)
    for path in ("/api/english/commerce/purchases/{id}/confirm", "/api/english/commerce/enroll",
                 "/api/english/commerce/purchases/{id}/status"):
        assert client.post(path.format(id=p["id"]), headers=auth(token),
                           json={"status": "confirmed"}).status_code in (404, 405)


# --------------------------------------------------------------------------
# the happy path
# --------------------------------------------------------------------------
def test_a_correct_payment_opens_the_course(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    assert not access(user_id)
    dep = deposit(p["amount_due"], state="0", confirmations=0)
    poll()
    assert purchase_row(p["id"]).status == "detected"
    update_deposit(dep, state="1", confirmations=5)
    poll()
    assert purchase_row(p["id"]).status == "confirming"
    assert not access(user_id), "not before OKX calls the deposit successful"
    update_deposit(dep, state="2", confirmations=25)
    poll()
    row = purchase_row(p["id"])
    assert row.status == "confirmed" and row.confirmed_at is not None
    assert access(user_id)

    # The learner sees it — after a refresh, or on returning later.
    seen = client.get(f"/api/english/commerce/purchases/{p['id']}", headers=auth(token)).json()
    assert seen["status"] == "confirmed" and seen["payment"]["final"] is True
    assert seen["receiving_address"] is None, "a paid checkout stops showing the address"
    assert client.get("/api/english/auth/me", headers=auth(token)).json()["has_course_access"]
    with SessionLocal() as db:
        enrollment = db.scalar(select(CourseEnrollment).where(CourseEnrollment.user_id == user_id))
        assert enrollment.source == "purchase" and enrollment.environment == "test"
        kinds = {e.kind for e in db.scalars(select(CommerceEvent).where(
            CommerceEvent.purchase_id == row.id))}
        assert {"purchase.created", "payment.matched", "purchase.confirmed",
                "enrollment.granted"} <= kinds
        emails = {m.kind for m in db.scalars(select(EmailOutbox).where(
            EmailOutbox.to_address == row.buyer_email))}
        assert {"payment_detected", "payment_confirmed"} <= emails


def test_the_course_opens_even_if_the_learner_closed_the_page(client):
    """Nothing in verification depends on the browser: the worker does it."""
    user_id, token = buyer(client)
    p = checkout(client, token)
    client.cookies.clear()                  # the learner is gone
    deposit(p["amount_due"])
    poll()
    assert access(user_id)


def test_confirmations_below_the_requirement_keep_it_confirming(client, monkeypatch):
    monkeypatch.setattr(settings, "PAYMENT_CONFIRMATIONS_REQUIRED", 30)
    user_id, token = buyer(client)
    p = checkout(client, token)
    dep = deposit(p["amount_due"], state="2", confirmations=12)
    poll()
    assert purchase_row(p["id"]).status == "confirming"
    assert not access(user_id)
    update_deposit(dep, confirmations=30)
    poll()
    assert access(user_id)


# --------------------------------------------------------------------------
# idempotency
# --------------------------------------------------------------------------
def test_the_same_deposit_seen_again_and_again_confirms_once(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"])
    for _ in range(5):
        poll()
    row = purchase_row(p["id"])
    with SessionLocal() as db:
        assert db.scalar(select(func.count(Payment.id)).where(Payment.purchase_id == row.id)) == 1
        assert db.scalar(select(func.count(CourseEnrollment.id)).where(
            CourseEnrollment.user_id == user_id)) == 1
        assert db.scalar(select(func.count(CommerceEvent.id)).where(
            CommerceEvent.purchase_id == row.id, CommerceEvent.kind == "purchase.confirmed")) == 1
        assert db.scalar(select(func.count(EmailOutbox.id)).where(
            EmailOutbox.dedupe_key == f"payment-confirmed:{row.public_id}")) == 1


def test_workers_racing_on_one_deposit_confirm_it_once(client):
    """Several workers processing the same deposit at the same moment."""
    from backend.app.payments.processor import process_deposit
    from backend.app.payments.provider import SimulatedProvider

    user_id, token = buyer(client)
    p = checkout(client, token)
    dep_id = deposit(p["amount_due"])
    record = SimulatedProvider().deposit(dep_id)
    errors = []

    def work():
        try:
            with SessionLocal() as db:
                process_deposit(db, record, "simulated")
        except Exception as exc:  # noqa: BLE001
            errors.append(exc)

    threads = [threading.Thread(target=work) for _ in range(8)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    poll()          # anything a lost race left behind is picked up next time
    row = purchase_row(p["id"])
    assert row.status == "confirmed"
    with SessionLocal() as db:
        assert db.scalar(select(func.count(CourseEnrollment.id)).where(
            CourseEnrollment.user_id == user_id)) == 1
        assert db.scalar(select(func.count(Payment.id)).where(Payment.provider_ref == dep_id)) == 1
        assert db.scalar(select(func.count(CommerceEvent.id)).where(
            CommerceEvent.purchase_id == row.id, CommerceEvent.kind == "purchase.confirmed")) == 1


# --------------------------------------------------------------------------
# payments that must NOT open a course
# --------------------------------------------------------------------------
@pytest.mark.parametrize("amount,kind", [
    ("300", "exact_base_amount"),
    ("300.000", "exact_base_amount"),
    ("250", "underpayment"),
    ("299.999", "underpayment"),
    ("305", "overpayment"),
])
def test_a_wrong_amount_goes_to_review(client, amount, kind):
    user_id, token = buyer(client)
    p = checkout(client, token)
    dep = deposit(amount)
    poll()
    assert not access(user_id)
    assert purchase_row(p["id"]).status == "pending"
    payment = payment_for_dep(dep)
    assert payment.match_status == "review" and payment.purchase_id is None
    assert any(r.payment_id == payment.id and r.kind == kind for r in reviews_for(kind=kind))


def test_an_amount_matching_no_checkout_goes_to_review_with_a_hint(client):
    """A near miss — the amount an exchange that deducted its fee would send.

    The amount is chosen so it cannot be any checkout's: a checkout's amount
    is the price plus an identifier in thousandths (amounts.amount_for), so
    every reserved amount is a whole thousandth above the price, and half a
    thousandth above it belongs to none of them — not this run's, and not one
    an earlier test left open. Deriving it from this purchase's own amount
    instead (price + i, minus a fixed offset) lands back on that grid, where
    it can collide with another open checkout and be matched to it; that made
    this test fail about once in seven full runs.
    """
    user_id, token = buyer(client)
    p = checkout(client, token)
    due = purchase_row(p["id"]).amount_due_micros
    micros = 300 * 1_000_000 + 500          # 300.000500 — below every identifier
    assert micros < due < micros + ONE_TOKEN, "the near miss must stay within a token of the checkout"
    whole, frac = divmod(micros, 1_000_000)
    dep = deposit(f"{whole}.{frac:06d}")
    poll()
    assert not access(user_id)
    assert purchase_row(p["id"]).status == "pending", "the near miss was matched to the checkout"
    review = next(r for r in reviews_for() if r.payment_id == payment_for_dep(dep).id)
    assert review.kind in ("unknown_amount", "underpayment")
    assert any(p["id"] in hint for hint in review.detail.get("near_misses", []))


def test_the_wrong_network_goes_to_review(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"], chain="USDT-ERC20", to="0xTESTONLYNOTAWALLET")
    poll()
    assert not access(user_id)
    assert purchase_row(p["id"]).status == "manual_review"
    assert [r.kind for r in reviews_for(p["id"])] == ["wrong_network"]


def test_the_wrong_token_goes_to_review(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    dep = deposit(p["amount_due"], ccy="USDC", chain="USDC-TRC20")
    poll()
    assert not access(user_id)
    assert payment_for_dep(dep).match_status == "review"
    assert any(r.kind == "wrong_token" and r.payment_id == payment_for_dep(dep).id
               for r in reviews_for(kind="wrong_token"))


def test_the_wrong_destination_goes_to_review(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"], to=OTHER_ADDRESS)
    poll()
    assert not access(user_id)
    assert [r.kind for r in reviews_for(p["id"])] == ["wrong_destination"]


def test_an_internal_okx_transfer_goes_to_review(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"], to="", from_ref="pa***@example.com", tx="")
    poll()
    assert not access(user_id)
    assert [r.kind for r in reviews_for(p["id"])] == ["internal_transfer"]


def test_a_deposit_okx_is_holding_goes_to_review(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"], state="12", confirmations=40)
    poll()
    assert not access(user_id)
    assert purchase_row(p["id"]).status == "manual_review"
    assert [r.kind for r in reviews_for(p["id"])] == ["provider_hold"]


def test_a_late_payment_goes_to_review(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    row = purchase_row(p["id"])
    with SessionLocal() as db:
        db.get(Purchase, row.id).expires_at = utcnow() - dt.timedelta(hours=2)
        db.commit()
    deposit(p["amount_due"], ts=utcnow() - dt.timedelta(minutes=5))
    poll()
    assert not access(user_id)
    assert purchase_row(p["id"]).status == "manual_review"
    assert [r.kind for r in reviews_for(p["id"])] == ["late"]


def test_a_cancelled_checkout_is_not_paid_automatically(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    r = client.post(f"/api/english/commerce/purchases/{p['id']}/cancel", headers=auth(token))
    assert r.status_code == 200 and r.json()["status"] == "cancelled"
    deposit(p["amount_due"])
    poll()
    assert not access(user_id)
    assert [r.kind for r in reviews_for(p["id"])] == ["purchase_not_payable"]


def test_a_second_payment_for_a_paid_checkout_goes_to_review(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"])
    poll()
    assert purchase_row(p["id"]).status == "confirmed"
    second = deposit(p["amount_due"])
    poll()
    assert payment_for_dep(second).purchase_id is None
    assert any(r.kind == "duplicate" for r in reviews_for(p["id"]))
    with SessionLocal() as db:
        # One sale, however many payments arrived.
        assert db.scalar(select(func.count(Payment.id)).where(
            Payment.purchase_id == purchase_row(p["id"]).id)) == 1


def test_one_transaction_can_never_pay_for_two_courses(client):
    _, token_a = buyer(client)
    _, token_b = buyer(client)
    a, b = checkout(client, token_a), checkout(client, token_b)
    tx = secrets.token_hex(32)
    deposit(a["amount_due"], tx=tx)
    poll()
    assert purchase_row(a["id"]).status == "confirmed"
    # The same transaction reported again as a deposit with B's amount.
    deposit(b["amount_due"], tx=tx)
    poll()
    assert purchase_row(b["id"]).status != "confirmed"
    with SessionLocal() as db:
        settled = db.scalar(select(func.count(Payment.id)).where(
            Payment.tx_hash == tx, Payment.purchase_id.is_not(None)))
        assert settled == 1


# --------------------------------------------------------------------------
# outages and expiry
# --------------------------------------------------------------------------
def test_a_provider_outage_leaves_payments_waiting(client, monkeypatch):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"])

    class Down:
        name = "simulated"

        def recent_deposits(self, since):
            raise OkxError("OKX could not be reached: ConnectError", unreachable=True)

    monkeypatch.setattr("backend.app.payments.provider.get_provider", lambda: Down())
    with pytest.raises(RuntimeError):
        jobs.poll()
    row = purchase_row(p["id"])
    assert row.status == "pending", "an outage is never a failure"
    assert not access(user_id)
    # Nor does the outage expire the checkout, even past its deadline.
    with SessionLocal() as db:
        db.get(Purchase, row.id).expires_at = utcnow() - dt.timedelta(hours=3)
        provider = db.get(ServiceStatus, jobs.PROVIDER_KEY)
        if provider is not None:
            provider.last_ok_at = utcnow() - dt.timedelta(hours=4)
        db.commit()
    jobs.expire_overdue()
    assert purchase_row(p["id"]).status == "pending"


def test_an_unpaid_checkout_expires_once_the_provider_has_answered(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    with SessionLocal() as db:
        db.get(Purchase, purchase_row(p["id"]).id).expires_at = utcnow() - dt.timedelta(hours=2)
        db.commit()
    poll()                      # the provider answers
    jobs.expire_overdue()
    assert purchase_row(p["id"]).status == "expired"
    # A payment arriving now is recognised as that checkout's — and reviewed.
    deposit(p["amount_due"])
    poll()
    assert not access(user_id)
    assert [r.kind for r in reviews_for(p["id"])] == ["late"]


# --------------------------------------------------------------------------
# reconciliation
# --------------------------------------------------------------------------
def test_reconciliation_accepts_clean_sales_and_flags_tampering(client):
    from backend.app.payments.reconcile import reconcile

    _, token = buyer(client)
    p = checkout(client, token)
    dep = deposit(p["amount_due"])
    poll()
    before = len(reviews_for(p["id"]))
    reconcile(verify_with_provider=False)
    assert len(reviews_for(p["id"])) == before, "a clean sale raises nothing"

    # Someone edits the recorded amount behind the application's back.
    with SessionLocal() as db:
        payment = db.scalar(select(Payment).where(Payment.provider_ref == dep))
        payment.amount_micros -= 1_000
        db.commit()
    reconcile(verify_with_provider=False)
    kinds = [r.kind for r in reviews_for(p["id"])]
    assert "reconciliation" in kinds
    assert purchase_row(p["id"]).status == "confirmed", "reconciliation never changes a sale"


def test_the_payment_switch_is_read_from_its_documented_name():
    """PAYMENTS_ENABLED is the name the deployment guide gives; it must work
    as written, and it must default to off."""
    import subprocess
    import sys
    code = ("import sys;sys.path.insert(0,'.')\n"
            "from backend.app.config import settings\nprint(settings.PAYMENTS_ENABLED)")
    base = {k: v for k, v in __import__("os").environ.items()
            if k not in ("PAYMENTS_ENABLED", "ALGOPATH_PAYMENTS_ENABLED")}
    base["ALGOPATH_DOTENV"] = "0"
    off = subprocess.run([sys.executable, "-c", code], env=base, capture_output=True, text=True)
    on = subprocess.run([sys.executable, "-c", code], env={**base, "PAYMENTS_ENABLED": "true"},
                        capture_output=True, text=True)
    assert off.stdout.strip() == "False", off.stderr
    assert on.stdout.strip() == "True", on.stderr


# --------------------------------------------------------------------------
# eligibility: which purchases a learner may still make
# --------------------------------------------------------------------------
#
# Six technology courses share the /programming environment and are sold
# separately, so "do they already have access to this site" is the wrong
# question to refuse a checkout with. It is the question the code used to ask,
# and it meant a learner who owned Python Programming could not buy any other
# technology course: the checkout answered 409 "Your account already includes
# this course" for Cybersecurity, Data Analysis and even the bundle.
#
# The right question is about the courses the PRODUCT opens: refuse only when
# the account already holds every one of them. These tests are that question,
# asked from every side.
TECHNOLOGY = ["python-programming", "artificial-intelligence", "cybersecurity",
              "data-analysis", "application-development", "user-interface-development"]


def owning(client, *product_slugs) -> tuple[int, str]:
    """A verified learner holding exactly these products."""
    user_id, token = buyer(client, "programming")
    with SessionLocal() as db:
        user = db.get(User, user_id)
        for slug in product_slugs:
            product = db.scalar(select(Product).where(Product.slug == slug))
            grant(db, user=user, product=product, source="admin_granted",
                  reason="eligibility test")
        db.commit()
    return user_id, token


def try_checkout(client, token, product: str):
    return client.post("/api/programming/commerce/checkout", headers=auth(token),
                       json={"product": product})


def test_owning_one_technology_course_does_not_block_buying_another(client):
    """A: Python Programming must not refuse a Cybersecurity checkout."""
    _id, token = owning(client, "python-programming")
    answer = try_checkout(client, token, "cybersecurity")
    assert answer.status_code in (200, 201), (
        f"a Python-only learner was refused Cybersecurity: {answer.status_code} {answer.text}")
    assert answer.json()["product"]["slug"] == "cybersecurity"


def test_owning_one_technology_course_does_not_block_buying_the_bundle(client):
    """B: the bundle would still grant five courses they do not have."""
    _id, token = owning(client, "python-programming")
    answer = try_checkout(client, token, "aigopath")
    assert answer.status_code in (200, 201), (
        f"a Python-only learner was refused the bundle: {answer.status_code} {answer.text}")


def test_buying_the_same_course_twice_is_refused(client):
    """C: nothing new is granted, so the duplicate is refused as before."""
    _id, token = owning(client, "python-programming")
    answer = try_checkout(client, token, "python-programming")
    assert answer.status_code == 409, answer.text
    assert "already includes this course" in answer.json()["detail"]


def test_the_bundle_is_allowed_to_someone_who_owns_the_six_taught_today(client):
    """D: the package opens ten, so owning the six taught today does not cover
    it — the four announced courses are still something to buy."""
    _id, token = owning(client, *TECHNOLOGY)
    answer = try_checkout(client, token, "aigopath")
    assert answer.status_code in (200, 201), (
        f"the package was refused although four of its courses are not held: {answer.text}")


def test_the_bundle_is_refused_to_someone_who_already_holds_all_ten(client):
    """And the rule itself is unchanged: a purchase that would grant nothing is
    refused. Holding the package already is the way to hold all ten."""
    _id, token = owning(client, "aigopath")
    answer = try_checkout(client, token, "aigopath")
    assert answer.status_code == 409, answer.text
    assert "every course in this bundle" in answer.json()["detail"]


def test_the_bundle_is_allowed_to_someone_who_owns_five_of_six(client):
    """E: one course short is still something to buy."""
    _id, token = owning(client, *TECHNOLOGY[:5])
    answer = try_checkout(client, token, "aigopath")
    assert answer.status_code in (200, 201), (
        f"the bundle was refused although one course was missing: {answer.text}")


def test_a_bundle_holder_is_refused_a_course_inside_it(client):
    """The other direction: the bundle already opened that course."""
    _id, token = owning(client, "aigopath")
    answer = try_checkout(client, token, "cybersecurity")
    assert answer.status_code == 409, answer.text
    assert "already includes this course" in answer.json()["detail"]


def test_a_language_course_never_blocks_a_technology_purchase(client):
    """Different sites, and nothing shared: this must stay allowed."""
    user_id, _token = buyer(client, "english")
    with SessionLocal() as db:
        user = db.get(User, user_id)
        grant(db, user=user, product=db.scalar(select(Product).where(Product.slug == "turkishpath")),
              source="admin_granted", reason="eligibility test")
        db.commit()
    token = signin(client, ("programming", db_email(user_id), PASSWORD))
    answer = try_checkout(client, token, "python-programming")
    assert answer.status_code in (200, 201), answer.text


def db_email(user_id: int) -> str:
    with SessionLocal() as db:
        return db.get(User, user_id).email_display
