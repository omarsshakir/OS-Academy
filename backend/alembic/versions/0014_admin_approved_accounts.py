# -*- coding: utf-8 -*-
"""Administrator approval becomes the gate for learner access.

Adds four columns to `users`. New accounts are "pending" by the column default
and reach nothing protected until an administrator approves them.

WHAT HAPPENS TO ACCOUNTS THAT ALREADY EXIST
-------------------------------------------
Every account present when this migration runs is set to "approved", and one
audit-log row records that it was this migration which did it.

The reasoning, so a later reader does not have to guess: these people
registered under the previous rules, and some of them paid for a course. A
column default of "pending" would lock all of them out of content they already
hold, without anyone deciding that — an unexpected lockout, which is worse than
the alternative. Approving them is not silent either: it is written here, it is
in the audit log, and it is in the release notes.

This is reversible by hand and the downgrade restores it exactly:

    -- to review existing learners instead of grandfathering them
    UPDATE users SET approval_status = 'pending'
     WHERE role <> 'admin' AND approval_status = 'approved';

Administrators are never touched: `role` is what makes an administrator, and
`is_approved` exempts them, so an administrator can always sign in and approve
the first learner.

Revision ID: 0014
Revises: 0013
"""
from __future__ import annotations

import json

import sqlalchemy as sa
from alembic import op

revision = "0014"
down_revision = "0013"
branch_labels = None
depends_on = None

COLUMNS = ("approval_status", "approval_decided_at", "approval_decided_by", "approval_note")


def upgrade() -> None:
    bind = op.get_bind()
    existing = {c["name"] for c in sa.inspect(bind).get_columns("users")}

    if "approval_status" not in existing:
        op.add_column("users", sa.Column(
            "approval_status", sa.String(length=16), nullable=False, server_default="pending"))
    if "approval_decided_at" not in existing:
        op.add_column("users", sa.Column(
            "approval_decided_at", sa.DateTime(timezone=True), nullable=True))
    if "approval_decided_by" not in existing:
        op.add_column("users", sa.Column(
            "approval_decided_by", sa.String(length=255), nullable=False, server_default=""))
    if "approval_note" not in existing:
        op.add_column("users", sa.Column(
            "approval_note", sa.String(length=500), nullable=False, server_default=""))

    indexes = {ix["name"] for ix in sa.inspect(bind).get_indexes("users")}
    if "ix_users_approval_status" not in indexes:
        op.create_index("ix_users_approval_status", "users", ["approval_status"])

    # Grandfather the accounts that already exist. See the module docstring.
    count = bind.execute(sa.text("SELECT count(*) FROM users")).scalar() or 0
    if count:
        bind.execute(sa.text(
            "UPDATE users SET approval_status = 'approved', "
            "       approval_decided_by = 'migration 0014', "
            "       approval_note = 'Registered before administrator approval existed.' "
            " WHERE approval_status = 'pending'"))
        admins = bind.execute(sa.text(
            "SELECT count(*) FROM users WHERE role = 'admin'")).scalar() or 0
        # One audit row, so the decision is visible where every other
        # account decision is.
        _audit(bind, action="accounts.grandfathered_by_migration", detail={
            "migration": "0014",
            "accounts_approved": count,
            "administrators": admins,
            "why": "registered before administrator approval existed; "
                   "defaulting them to pending would have locked them out",
            "how_to_review_instead": "UPDATE users SET approval_status='pending' "
                                     "WHERE role <> 'admin'",
        })

    # The CHECK goes on last, once every row holds a value it allows.
    with op.batch_alter_table("users", schema=None) as batch:
        batch.create_check_constraint(
            "ck_users_approval_status",
            "approval_status IN ('pending', 'approved', 'rejected', 'suspended')")


def downgrade() -> None:
    bind = op.get_bind()
    with op.batch_alter_table("users", schema=None) as batch:
        batch.drop_constraint("ck_users_approval_status", type_="check")
    indexes = {ix["name"] for ix in sa.inspect(bind).get_indexes("users")}
    if "ix_users_approval_status" in indexes:
        op.drop_index("ix_users_approval_status", table_name="users")
    existing = {c["name"] for c in sa.inspect(bind).get_columns("users")}
    for name in reversed(COLUMNS):
        if name in existing:
            op.drop_column("users", name)
    # No user row is deleted and no role is changed, so going back simply
    # removes the gate and leaves every account exactly as it was.


def _audit(bind, *, action: str, detail: dict) -> None:
    """Write one audit row, if this database has the table and its columns."""
    inspector = sa.inspect(bind)
    if "audit_log" not in inspector.get_table_names():
        return
    columns = {c["name"] for c in inspector.get_columns("audit_log")}
    values = {"action": action, "detail": json.dumps(detail)}
    if "site" in columns:
        values["site"] = "all"
    for name, blank in (("actor_email", ""), ("target_email", ""), ("ip", "")):
        if name in columns:
            values[name] = blank
    if "created_at" in columns:
        values["created_at"] = sa.func.now()
    names = ", ".join(values)
    binds = ", ".join(
        ":" + k if not isinstance(v, sa.sql.elements.ColumnElement) else "CURRENT_TIMESTAMP"
        for k, v in values.items())
    params = {k: v for k, v in values.items()
              if not isinstance(v, sa.sql.elements.ColumnElement)}
    bind.execute(sa.text(f"INSERT INTO audit_log ({names}) VALUES ({binds})"), params)
