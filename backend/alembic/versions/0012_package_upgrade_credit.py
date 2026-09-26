# -*- coding: utf-8 -*-
"""Credit for what a learner already bought, when they upgrade to the package.

Revision ID: 0012
Revises: 0011
Create Date: 2026-09-26

WHAT THIS IS

Somebody who has already bought six technology courses should not pay the full
$3,000 to add the other four. The package price does not move — it is a $3,000
product and stays one — but what they already paid for courses inside it is
credited against it, so they owe the difference:

    package price  $3,000
    credit        -$1,800   (what they actually paid, verified)
    ------------------------
    remaining      $1,200

Two things carry that:

  installment_plans.credit_cents   how much credit was applied when the plan
                                   opened, so the arithmetic above can be
                                   reconstructed from the record months later.
                                   `total_cents` remains what the learner must
                                   actually pay, which is what every existing
                                   rule about instalments already reads.

  installment_credits              one row per purchase that was credited,
                                   naming the purchase and the amount taken
                                   from it. A unique index on purchase_id is
                                   what stops the same purchase being credited
                                   to two plans — the protection lives in the
                                   database, not in whichever code path runs.

WHY THE PLAN'S TOTAL IS THE REMAINING BALANCE

Everything already built reads `total_cents` as "what is left to pay": the
completion rule, the instalment size, the progress a learner sees. Storing the
remaining balance there means none of it changes, and the package price is
still recoverable as `total_cents + credit_cents`. The product's own price is
untouched, which is what accounting, reporting and refunds need.

WHAT IS NOT TOUCHED

No purchase, payment, enrollment, course, product or audit row is read or
written. This revision adds one column and one table; every existing plan gets
credit_cents = 0, which is exactly what it was worth.
"""
from __future__ import annotations

import sqlalchemy as sa
from alembic import op

revision = "0012"
down_revision = "0011"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("installment_plans",
                  sa.Column("credit_cents", sa.Integer(), nullable=False, server_default="0"))

    op.create_table(
        "installment_credits",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("plan_id", sa.Integer(),
                  sa.ForeignKey("installment_plans.id", ondelete="CASCADE"), nullable=False),
        sa.Column("purchase_id", sa.Integer(),
                  sa.ForeignKey("purchases.id", ondelete="RESTRICT"), nullable=False),
        sa.Column("amount_cents", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        # A purchase is credited once, ever. This is the whole of the
        # double-credit defence, and it is the database's job rather than a
        # check in the application.
        sa.UniqueConstraint("purchase_id", name="uq_installment_credits_purchase"),
        sa.CheckConstraint("amount_cents > 0", name="ck_installment_credits_amount"),
    )
    op.create_index("ix_installment_credits_plan_id", "installment_credits", ["plan_id"])


def downgrade() -> None:
    op.drop_index("ix_installment_credits_plan_id", table_name="installment_credits")
    op.drop_table("installment_credits")
    with op.batch_alter_table("installment_plans") as batch:
        batch.drop_column("credit_cents")
