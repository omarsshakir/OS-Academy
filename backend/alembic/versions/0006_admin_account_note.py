"""An administrator's note on an account.

Revision ID: 0006
Revises: 0005
Create Date: 2026-09-23

The accounts console and the admin dashboard let an administrator record why
an account exists — who asked for it, which agreement it belongs to, what was
agreed on the telephone. Until now that had nowhere to live, so it lived in
nobody's memory.

One nullable column with an empty default: every existing row keeps working
untouched, and no learner-facing response carries it (see schemas.py — the
note is read and written only through the administrator's routes).
"""
from __future__ import annotations

from alembic import op
import sqlalchemy as sa

revision = "0006"
down_revision = "0005"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("users", sa.Column("admin_note", sa.String(2000), nullable=False,
                                     server_default=""))


def downgrade() -> None:
    # Only the note is lost, and only the note: nothing else refers to it.
    with op.batch_alter_table("users") as batch:
        batch.drop_column("admin_note")
