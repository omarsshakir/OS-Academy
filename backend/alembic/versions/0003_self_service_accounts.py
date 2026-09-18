"""Self-service accounts: sign-up, email verification, password reset, email outbox.

Revision ID: 0003
Revises: 0002
Create Date: 2026-09-18

* users gains signup_source, email_verified_at and terms_accepted_at. Every
  existing account is recorded as created by an administrator ("admin"),
  because that is how every account before this revision came to exist. No
  address is marked verified: nobody verified them, and the column does not
  pretend otherwise. Nothing else about an existing account changes — not its
  password, sessions, progress or access.
* account_tokens holds the one-time links sent by email (as hashes only).
* email_outbox queues email for the worker to send.
* service_status records the last run of each background job.

Purely additive: no table is dropped, rebuilt or rewritten.
"""
from __future__ import annotations

from alembic import op
import sqlalchemy as sa

revision = "0003"
down_revision = "0002"
branch_labels = None
depends_on = None


def _columns(table: str) -> set[str]:
    return {c["name"] for c in sa.inspect(op.get_bind()).get_columns(table)}


def upgrade() -> None:
    have = _columns("users")
    # add_column needs no table rebuild on SQLite or PostgreSQL. The server
    # default fills existing rows in the same statement.
    if "signup_source" not in have:
        op.add_column("users", sa.Column("signup_source", sa.String(length=16),
                                         nullable=False, server_default="admin"))
    if "email_verified_at" not in have:
        op.add_column("users", sa.Column("email_verified_at", sa.DateTime(timezone=True),
                                         nullable=True))
    if "terms_accepted_at" not in have:
        op.add_column("users", sa.Column("terms_accepted_at", sa.DateTime(timezone=True),
                                         nullable=True))

    op.create_table(
        "account_tokens",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("user_id", sa.Integer(), sa.ForeignKey("users.id", ondelete="CASCADE"),
                  nullable=False),
        sa.Column("purpose", sa.String(length=24), nullable=False),
        sa.Column("token_hash", sa.String(length=128), nullable=False),
        sa.Column("email", sa.String(length=255), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("expires_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("used_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint("purpose IN ('verify_email', 'reset_password')",
                           name="ck_account_tokens_purpose"),
        sa.UniqueConstraint("token_hash", name="uq_account_tokens_token_hash"),
    )
    op.create_index("ix_account_tokens_user_id", "account_tokens", ["user_id"])

    op.create_table(
        "email_outbox",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("dedupe_key", sa.String(length=128), nullable=True),
        sa.Column("kind", sa.String(length=48), nullable=False),
        sa.Column("to_address", sa.String(length=255), nullable=False),
        sa.Column("subject", sa.String(length=255), nullable=False),
        sa.Column("body_text", sa.Text(), nullable=False),
        sa.Column("body_html", sa.Text(), nullable=False),
        sa.Column("sensitive", sa.Boolean(), nullable=False),
        sa.Column("status", sa.String(length=16), nullable=False),
        sa.Column("attempts", sa.Integer(), nullable=False),
        sa.Column("last_error", sa.String(length=255), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("next_attempt_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("claimed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("sent_at", sa.DateTime(timezone=True), nullable=True),
        sa.CheckConstraint("status IN ('pending', 'sending', 'sent', 'failed')",
                           name="ck_email_outbox_status"),
        sa.UniqueConstraint("dedupe_key", name="uq_email_outbox_dedupe_key"),
    )
    op.create_index("ix_email_outbox_due", "email_outbox", ["status", "next_attempt_at"])

    op.create_table(
        "service_status",
        sa.Column("key", sa.String(length=64), primary_key=True),
        sa.Column("ok", sa.Boolean(), nullable=False),
        sa.Column("last_run_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("last_ok_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("last_error", sa.Text(), nullable=False),
        sa.Column("detail", sa.JSON(), nullable=False),
    )


def downgrade() -> None:
    op.drop_table("service_status")
    op.drop_index("ix_email_outbox_due", table_name="email_outbox")
    op.drop_table("email_outbox")
    op.drop_index("ix_account_tokens_user_id", table_name="account_tokens")
    op.drop_table("account_tokens")
    with op.batch_alter_table("users") as batch:
        batch.drop_column("terms_accepted_at")
        batch.drop_column("email_verified_at")
        batch.drop_column("signup_source")
