# -*- coding: utf-8 -*-
"""Shared test helpers for a platform where the teacher makes every account.

There is no public registration, so a test cannot start by signing someone up.
It makes the account the way the administrator does and signs in with it. Two
helpers cover almost everything:

  `student()` — an ordinary student who can sign in, holding no course until
  one is granted. Pass courses=True for every published course, or a list of
  slugs for particular ones.

  `blocked_student()` — an account that exists but must reach nothing:
  suspended, rejected, or left at the legacy `pending` state. This is the
  starting point for the tests about the gate.

Accounts are written straight to the database rather than through the admin
API, so a test about courses does not also depend on the console's routes. The
console's own routes are tested in test_admin_console.py and test_private.py.
"""
from __future__ import annotations

import secrets

from sqlalchemy import select

from backend.app.database import SessionLocal
from backend.app.enrollment import grant
from backend.app.models import Product, User, utcnow
from backend.app.security import hash_password

PASSWORD = "Learner-Test-Pass-9!x"

PRODUCT = {"english": "englishpath", "turkish": "turkishpath", "kurdish": "kurdishpath",
           "programming": "aigopath"}


def make_account(*, status: str = "approved", role: str = "student", verified: bool = True,
                 courses: bool | list[str] = False, name: str = "Test Student",
                 email: str | None = None) -> tuple[int, str]:
    """Create an account the way the administrator's console does.

    Returns (user_id, email). `courses` is False for none, True for every
    published course, or a list of product slugs for particular ones — which
    is how a teacher actually assigns them: one enrollment each, so revoking
    one leaves the rest alone.
    """
    email = email or f"learner.{secrets.token_hex(5)}@os-academy-qa.com"
    db = SessionLocal()
    try:
        user = User(site="all", email=email, email_display=email, full_name=name, role=role,
                    password_hash=hash_password(PASSWORD), must_change_password=False,
                    approval_status=status, approval_decided_at=utcnow(),
                    approval_decided_by="test-administrator",
                    email_verified_at=utcnow() if verified else None)
        db.add(user)
        db.flush()
        user_id = user.id
        if courses:
            stmt = select(Product).where(Product.published.is_(True), Product.status == "active")
            if isinstance(courses, list):
                stmt = stmt.where(Product.slug.in_(courses))
            for product in db.scalars(stmt):
                grant(db, user=user, product=product, source="admin_granted",
                      reason="Assigned in a test.", actor_label="test")
        db.commit()
    finally:
        db.close()
    return user_id, email


def token_for(client, email: str, site: str = "english") -> str:
    r = client.post(f"/api/{site}/auth/login", json={"email": email, "password": PASSWORD})
    assert r.status_code == 200, r.text
    return r.json()["access_token"]


def student(client, site: str = "english", *, courses: bool | list[str] = False,
            verified: bool = True) -> tuple[int, str]:
    """An ordinary student, signed in. Returns (user_id, access_token)."""
    user_id, email = make_account(courses=courses, verified=verified)
    return user_id, token_for(client, email, site)


def blocked_student(client, site: str = "english", *, status: str = "suspended",
                    courses: bool | list[str] = False) -> tuple[int, str]:
    """An account that exists and can sign in, but must reach nothing.

    Signing in deliberately still works: the gate is on what the account may
    reach, so the student is told they have no access rather than that their
    password is wrong. Every protected route must answer 403.
    """
    user_id, email = make_account(status=status, courses=courses)
    return user_id, token_for(client, email, site)


def set_status(user_id: int, status: str) -> None:
    db = SessionLocal()
    try:
        db.get(User, user_id).approval_status = status
        db.commit()
    finally:
        db.close()


def approve(user_id: int, *, by: str = "test-administrator", courses: bool = True) -> None:
    """Reinstate an account, optionally assigning every published course.

    Kept because several suites use it to put an account back in good standing
    after testing the gate.
    """
    db = SessionLocal()
    try:
        user = db.get(User, user_id)
        user.approval_status = "approved"
        user.approval_decided_at = utcnow()
        user.approval_decided_by = by
        if courses:
            for product in db.scalars(select(Product).where(
                    Product.published.is_(True), Product.status == "active")):
                grant(db, user=user, product=product, source="admin_granted",
                      reason="Reinstated in a test.", actor_label="test")
        db.commit()
    finally:
        db.close()


def buyer(client, site: str = "english", *, verified: bool = True,
          courses: bool = False) -> tuple[int, str]:
    """An ordinary signed-in student holding no course unless asked.

    The name is what the suites called it before anything was bought; it is
    kept so those suites keep reading the same way.
    """
    return student(client, site, courses=courses, verified=verified)


def access(client, token, site="english") -> dict:
    from .test_api import auth
    r = client.get(f"/api/{site}/commerce/access", headers=auth(token))
    assert r.status_code == 200, r.text
    return r.json()
