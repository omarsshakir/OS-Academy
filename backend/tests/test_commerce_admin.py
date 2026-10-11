# -*- coding: utf-8 -*-
"""The administrators' payments console: who may use it, and what each decision leaves behind."""
from __future__ import annotations

import pytest

from .test_api import ADMIN, TURKISH_LEARNER, auth, client, signin, _seed  # noqa: F401
from .helpers import access, buyer  # noqa: F401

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
    ("GET", "/overview"), ("GET", "/products"), ("GET", "/enrollments"), ("GET", "/events"), ("POST", "/enrollments"),
    ("PATCH", "/products/englishpath"),
])
def test_only_administrators_reach_the_console(client, method, path):
    assert client.request(method, BASE + path, json={}).status_code == 401
    learner = signin(client, TURKISH_LEARNER)
    assert client.request(method, "/api/turkish/admin/commerce" + path, json={},
                          headers=auth(learner)).status_code == 403
    client.cookies.clear()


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
