# -*- coding: utf-8 -*-
"""The administrators' payments console: who may use it, and what each decision leaves behind."""
from __future__ import annotations

import pytest

from .test_api import ADMIN, TURKISH_LEARNER, auth, client, signin, _seed  # noqa: F401
from .test_payments import (  # noqa: F401  (the payment fixture and helpers)
    ADDRESS, _payments_on, access, buyer, checkout, deposit, poll, purchase_row, reviews_for,
)

from sqlalchemy import select  # noqa: E402

from backend.app.config import settings  # noqa: E402
from backend.app.database import SessionLocal  # noqa: E402
from backend.app.models import AuditLog, CommerceEvent, CourseEnrollment, Product  # noqa: E402

BASE = "/api/english/admin/commerce"
REASON = "Checked the transaction on the explorer and with the learner by email."


def admin_token(client) -> str:
    token = signin(client, ADMIN)
    client.cookies.clear()
    return token


# ------------------------------------------------------------------ access --
@pytest.mark.parametrize("method,path", [
    ("GET", "/overview"), ("GET", "/products"), ("GET", "/purchases"), ("GET", "/payments"),
    ("GET", "/reviews"), ("GET", "/enrollments"), ("GET", "/events"),
    ("POST", "/reconcile"), ("POST", "/reviews/1/resolve"), ("POST", "/enrollments"),
    ("PATCH", "/products/englishpath"), ("POST", "/test/deposits"),
])
def test_only_administrators_reach_the_console(client, method, path):
    assert client.request(method, BASE + path, json={}).status_code == 401
    learner = signin(client, TURKISH_LEARNER)
    assert client.request(method, "/api/turkish/admin/commerce" + path, json={},
                          headers=auth(learner)).status_code == 403
    client.cookies.clear()


def test_the_overview_keeps_sales_and_settlement_apart_and_shows_no_secret(client, monkeypatch):
    monkeypatch.setattr(settings, "OKX_API_SECRET", "SECRET-VALUE-THAT-MUST-NOT-LEAK")
    monkeypatch.setattr(settings, "OKX_API_PASSPHRASE", "PASSPHRASE-THAT-MUST-NOT-LEAK")
    _, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"])
    poll()
    r = client.get(BASE + "/overview", headers=auth(admin_token(client)))
    assert r.status_code == 200
    body = r.json()
    for field in ("gross_confirmed_sales_usd", "settled_for_confirmed_sales",
                  "received_at_address_final", "in_review_amount"):
        assert field in body
    assert body["purchases"]["confirmed"] >= 1
    assert float(body["settled_for_confirmed_sales"]) > float(body["gross_confirmed_sales_usd"]) - 1
    assert "MUST-NOT-LEAK" not in r.text
    assert "password" not in r.text.lower()
    assert body["configuration"]["refunds"].startswith("manual")


# ------------------------------------------------------------ the queue --
def test_an_exact_300_payment_can_be_confirmed_by_hand_with_a_reason(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit("300.000")
    poll()
    assert not access(user_id)
    admin = admin_token(client)
    review = next(r for r in client.get(BASE + "/reviews", headers=auth(admin)).json()
                  if r["kind"] == "exact_base_amount" and r["payment"]["amount"] == "300.00"
                  and r["status"] == "open")

    no_reason = client.post(f"{BASE}/reviews/{review['id']}/resolve", headers=auth(admin),
                            json={"action": "confirm_purchase", "purchase_id": p["id"], "reason": ""})
    assert no_reason.status_code == 422

    r = client.post(f"{BASE}/reviews/{review['id']}/resolve", headers=auth(admin),
                    json={"action": "confirm_purchase", "purchase_id": p["id"], "reason": REASON})
    assert r.status_code == 200, r.text
    assert r.json()["status"] == "resolved" and r.json()["resolution"] == "confirm_purchase"
    assert purchase_row(p["id"]).status == "confirmed"
    assert access(user_id)

    with SessionLocal() as db:
        events = db.scalars(select(CommerceEvent).where(
            CommerceEvent.purchase_id == purchase_row(p["id"]).id)).all()
        manual = [e for e in events if e.kind == "purchase.confirmed"]
        assert manual and manual[0].actor_email == ADMIN[1] and manual[0].reason == REASON
        assert manual[0].previous_state == "pending" and manual[0].new_state == "confirmed"
        assert db.scalar(select(AuditLog).where(AuditLog.action == "payment_review.confirm_purchase",
                                                AuditLog.actor_email == ADMIN[1]))

    again = client.post(f"{BASE}/reviews/{review['id']}/resolve", headers=auth(admin),
                        json={"action": "confirm_purchase", "purchase_id": p["id"], "reason": REASON})
    assert again.status_code == 409


def test_a_payment_cannot_be_confirmed_twice_through_the_queue(client):
    _, token_a = buyer(client)
    _, token_b = buyer(client)
    a, b = checkout(client, token_a), checkout(client, token_b)
    deposit("300.000")
    poll()
    admin = admin_token(client)
    review = next(r for r in client.get(BASE + "/reviews", headers=auth(admin)).json()
                  if r["kind"] == "exact_base_amount" and r["status"] == "open")
    ok = client.post(f"{BASE}/reviews/{review['id']}/resolve", headers=auth(admin),
                     json={"action": "confirm_purchase", "purchase_id": a["id"], "reason": REASON})
    assert ok.status_code == 200
    # The same deposit can never pay for a second checkout.
    assert purchase_row(b["id"]).status == "pending"


def test_a_rejected_payment_opens_nothing(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"], chain="USDT-ERC20", to="0xTESTONLYNOTAWALLET")
    poll()
    admin = admin_token(client)
    review = next(r for r in client.get(BASE + "/reviews", headers=auth(admin)).json()
                  if r["purchase"] and r["purchase"]["id"] == p["id"])
    r = client.post(f"{BASE}/reviews/{review['id']}/resolve", headers=auth(admin),
                    json={"action": "reject", "reason": "Wrong network; refund arranged by email."})
    assert r.status_code == 200
    assert purchase_row(p["id"]).status == "failed"
    assert not access(user_id)


def test_confirming_needs_a_real_payment(client):
    admin = admin_token(client)
    r = client.post(f"{BASE}/reviews/999999/resolve", headers=auth(admin),
                    json={"action": "confirm_purchase", "reason": REASON})
    assert r.status_code == 404


# ------------------------------------------------------------ enrollments --
def test_a_manual_enrollment_is_recorded_with_or_without_a_note(client):
    user_id, _ = buyer(client)
    admin = admin_token(client)
    # The note is optional; who granted it and when are recorded either way.
    r = client.post(BASE + "/enrollments", headers=auth(admin),
                    json={"user_id": user_id, "product": "englishpath"})
    assert r.status_code == 201, r.text
    assert access(user_id)
    enrollment_id = r.json()["id"]
    assert r.json()["source"] == "admin_granted" and r.json()["granted_by"] == ADMIN[1]

    again = client.post(BASE + "/enrollments", headers=auth(admin),
                        json={"user_id": user_id, "product": "englishpath"})
    assert again.status_code == 409
    assert again.json()["detail"] == "This user already has active access to this course."

    # One account takes any number of courses: a second course is granted to the
    # same account, not refused as "another site".
    second = client.post(BASE + "/enrollments", headers=auth(admin),
                         json={"user_id": user_id, "product": "turkishpath",
                               "reason": "Scholarship approved by the director."})
    assert second.status_code == 201, second.text

    revoked = client.post(f"{BASE}/enrollments/{enrollment_id}/revoke", headers=auth(admin),
                          json={})
    assert revoked.status_code == 200 and revoked.json()["status"] == "revoked"
    assert not access(user_id)

    # Granted again, the same enrollment comes back: restored, not duplicated.
    restored = client.post(BASE + "/enrollments", headers=auth(admin),
                           json={"user_id": user_id, "product": "englishpath"})
    assert restored.status_code == 201 and restored.json()["id"] == enrollment_id
    with SessionLocal() as db:
        kinds = [row.kind for row in db.scalars(select(CommerceEvent).where(
            CommerceEvent.enrollment_id == enrollment_id).order_by(CommerceEvent.id))]
    assert kinds == ["enrollment.granted", "enrollment.revoked", "enrollment.restored"]


# ---------------------------------------------------------------- refunds --
def test_refund_states_follow_in_order_and_can_end_access(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"])
    poll()
    admin = admin_token(client)
    url = f"{BASE}/purchases/{p['id']}/refund"
    skip = client.post(url, headers=auth(admin), json={"state": "refunded", "reason": "Refund sent by hand",
                                                       "revoke_access": True})
    # refunded is allowed directly from confirmed; a second time is not.
    assert skip.status_code == 200
    assert purchase_row(p["id"]).status == "refunded"
    assert not access(user_id)
    again = client.post(url, headers=auth(admin), json={"state": "refund_pending",
                                                        "reason": "Out of order on purpose"})
    assert again.status_code == 409


def test_a_refund_request_is_recorded_without_touching_access(client):
    user_id, token = buyer(client)
    p = checkout(client, token)
    deposit(p["amount_due"])
    poll()
    admin = admin_token(client)
    r = client.post(f"{BASE}/purchases/{p['id']}/refund", headers=auth(admin),
                    json={"state": "refund_requested", "reason": "Learner asked by email."})
    assert r.status_code == 200 and r.json()["status"] == "refund_requested"
    assert access(user_id)


# --------------------------------------------------------------- products --
def test_a_price_change_applies_to_new_checkouts_only(client):
    _, early = buyer(client)
    first = checkout(client, early)
    admin = admin_token(client)
    try:
        r = client.patch(BASE + "/products/englishpath", headers=auth(admin),
                         json={"price_usd": "350", "reason": "Price review for next term."})
        assert r.status_code == 200 and r.json()["price_usd"] == "350.00"
        _, late = buyer(client)
        second = checkout(client, late)
        assert second["price_usd"] == "350.00" and second["amount_due"].startswith("350.")
        assert purchase_row(first["id"]).price_cents == 30000, "an open checkout keeps its price"
        with SessionLocal() as db:
            assert db.scalar(select(AuditLog).where(AuditLog.action == "product.updated"))
    finally:
        client.patch(BASE + "/products/englishpath", headers=auth(admin),
                     json={"price_usd": "300.00", "reason": "Restore the test price."})


def test_a_price_is_never_zero_or_garbled(client):
    admin = admin_token(client)
    for bad in ("0", "-5", "abc", "300.555"):
        r = client.patch(BASE + "/products/englishpath", headers=auth(admin),
                         json={"price_usd": bad, "reason": "Bad price on purpose."})
        assert r.status_code == 422, bad


def test_a_new_product_can_be_added_without_code(client):
    admin = admin_token(client)
    r = client.post(BASE + "/products", headers=auth(admin), json={
        "slug": "englishpath-business", "site": "english", "title": "Business English",
        "price_usd": "120", "reason": "New product for the spring term.", "published": False})
    assert r.status_code == 201
    with SessionLocal() as db:
        assert db.scalar(select(Product).where(Product.slug == "englishpath-business")).price_cents == 12000


# ---------------------------------------------------- test deposits only --
def test_simulated_deposits_exist_only_in_the_test_environment(client, monkeypatch):
    admin = admin_token(client)
    ok = client.post(BASE + "/test/deposits", headers=auth(admin), json={"amount": "1.00"})
    assert ok.status_code == 201
    monkeypatch.setattr(settings, "PAYMENT_ENVIRONMENT", "production")
    monkeypatch.setattr(settings, "PAYMENT_PROVIDER", "okx")
    assert client.post(BASE + "/test/deposits", headers=auth(admin),
                       json={"amount": "1.00"}).status_code == 404


def test_the_ledger_and_reconciliation_are_reachable(client):
    admin = admin_token(client)
    assert client.get(BASE + "/events", headers=auth(admin)).status_code == 200
    result = client.post(BASE + "/reconcile", headers=auth(admin))
    assert result.status_code == 200 and "checked" in result.json()
