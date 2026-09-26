# -*- coding: utf-8 -*-
"""The 2026 price list, and paying for the technology bundle a day at a time.

Revision ID: 0010
Revises: 0009
Create Date: 2026-09-26

WHAT CHANGES

Prices. Every course gets an official price of its own, whether or not
anything sells it yet, and the products that do sell one are moved onto it:

  Python Programming Basics   $100      (unchanged)
  Artificial Intelligence     $300      was $100
  Cybersecurity               $300      was $100
  Data Analysis               $500      was $100
  Application Development     $300      was $100
  User Interface Development  $300      was $100
  Web Development             $300      announced — priced, not sold
  Automation                  $500      announced — priced, not sold
  Mobile App Development      $500      announced — priced, not sold
  Robotics                    $500      announced — priced, not sold
  English, Turkish, Kurdish   $300 each (unchanged)
  Arabic, Spanish, Persian    $300 each announced — priced, not sold

  Full Technology Courses     $3,000    was $300, and was called the
                                        Technology Complete Bundle

A PRICE IS NOT A PRODUCT

Seven of those courses are announced and not taught. They get
`courses.list_price_cents` and nothing else: no product, no product_courses
row, so no enrollment can reach them and no checkout can resolve one. That is
the same structural rule revisions 0007 and 0008 rely on, and this revision
does not weaken it — it only writes down what each course will cost.

The price lives on the course so that the academy can quote a bundle against
the sum of its courses without the total being typed in a second place. The
ten technology courses add up to $3,600; the bundle is $3,000.

WHAT THE BUNDLE OPENS

The six technology courses that are taught today, exactly as before. The four
announced ones are not added to it: a product_courses row is what an
entitlement resolves through, and giving one to a course with no curriculum
would make an announced course reachable. They join the bundle when they open,
which is a catalogue change, not a pricing one.

PAYING IN INSTALMENTS

The bundle is paid as ten payments of $300, one a day, and the courses open
only when all $3,000 has been verified. Two new tables carry that:

  installment_plans     what was agreed: the total, one payment's size, how
                        many are required. Copied from the product when the
                        plan opens, so a later price change cannot alter what
                        an existing learner owes.
  installment_charges   one row per instalment, naming the purchase that pays
                        it. Two unique constraints do the work that matters:
                        an instalment exists once per plan, and a purchase
                        settles at most one instalment — so no payment is
                        counted twice and no single transaction satisfies two.

Neither table records whether money arrived. That is read from the purchase,
which only the payments worker moves to `confirmed`, and only from a deposit
verified against the provider. Nothing here can mark itself paid.

WHAT IS NOT TOUCHED

No purchase, payment, enrollment, progress, account or audit row is read or
written. A purchase copies its price at checkout (`purchases.price_cents`), so
every historical sale keeps the amount it was actually made at; changing a
product's price today cannot reach backwards into one.
"""
from __future__ import annotations

import datetime as dt

import sqlalchemy as sa
from alembic import op

revision = "0010"
down_revision = "0009"
branch_labels = None
depends_on = None


# course slug -> what the course costs on its own, in cents.
COURSE_PRICES = {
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

# product slug -> (price before this revision, price after).
PRODUCT_PRICES = {
    "python-programming": (10_000, 10_000),
    "artificial-intelligence": (10_000, 30_000),
    "cybersecurity": (10_000, 30_000),
    "data-analysis": (10_000, 50_000),
    "application-development": (10_000, 30_000),
    "user-interface-development": (10_000, 30_000),
    "turkishpath": (30_000, 30_000),
    "englishpath": (30_000, 30_000),
    "kurdishpath": (30_000, 30_000),
    "aigopath": (30_000, 300_000),
}

BUNDLE = "aigopath"
BUNDLE_TITLE = ("Technology Complete Bundle", "Full Technology Courses")
BUNDLE_INSTALLMENT = 30_000
BUNDLE_INSTALLMENTS = 10
BUNDLE_BLURB = (
    "All six technology courses in one bundle: Python Programming Basics, Artificial "
    "Intelligence, Cybersecurity, Data Analysis, Application Development and "
    "User Interface Development.",
    "Every technology course the academy teaches today, in one enrolment: Python "
    "Programming Basics, Artificial Intelligence, Cybersecurity, Data Analysis, "
    "Application Development and User Interface Development. Paid as 10 daily "
    "payments of $300; the courses open once all $3,000 has been verified.",
)


def _now() -> dt.datetime:
    return dt.datetime.now(dt.timezone.utc)


def upgrade() -> None:
    conn = op.get_bind()
    now = _now()

    # ---------------------------------------------------------- new columns --
    op.add_column("courses", sa.Column("list_price_cents", sa.Integer(), nullable=False,
                                       server_default="0"))
    with op.batch_alter_table("products") as batch:
        batch.add_column(sa.Column("installment_cents", sa.Integer(), nullable=False,
                                   server_default="0"))
        batch.add_column(sa.Column("installments", sa.Integer(), nullable=False,
                                   server_default="0"))
        # Either a product is paid in one go, or its instalments add up to
        # exactly its price. Anything else overcharges or opens access early.
        batch.create_check_constraint(
            "ck_products_installments_sum",
            "(installment_cents = 0 AND installments = 0) OR "
            "(installment_cents > 0 AND installments > 1 AND "
            " installment_cents * installments = price_cents)")

    # ----------------------------------------------------------- new tables --
    op.create_table(
        "installment_plans",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("user_id", sa.Integer(),
                  sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
        sa.Column("product_id", sa.Integer(),
                  sa.ForeignKey("products.id", ondelete="RESTRICT"), nullable=False),
        sa.Column("total_cents", sa.Integer(), nullable=False),
        sa.Column("installment_cents", sa.Integer(), nullable=False),
        sa.Column("installments_required", sa.Integer(), nullable=False),
        sa.Column("interval_days", sa.Integer(), nullable=False, server_default="1"),
        sa.Column("environment", sa.String(16), nullable=False),
        sa.Column("status", sa.String(16), nullable=False, server_default="active"),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("completed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("user_id", "product_id", name="uq_installment_plans_user_product"),
        sa.CheckConstraint("installment_cents > 0", name="ck_installment_plans_amount"),
        sa.CheckConstraint("installments_required > 1", name="ck_installment_plans_count"),
        sa.CheckConstraint("total_cents = installment_cents * installments_required",
                           name="ck_installment_plans_total"),
        sa.CheckConstraint("status IN ('active', 'complete', 'cancelled')",
                           name="ck_installment_plans_status"),
    )
    op.create_index("ix_installment_plans_user_id", "installment_plans", ["user_id"])

    op.create_table(
        "installment_charges",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("plan_id", sa.Integer(),
                  sa.ForeignKey("installment_plans.id", ondelete="CASCADE"), nullable=False),
        sa.Column("installment_number", sa.Integer(), nullable=False),
        sa.Column("amount_cents", sa.Integer(), nullable=False),
        sa.Column("due_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("purchase_id", sa.Integer(),
                  sa.ForeignKey("purchases.id", ondelete="RESTRICT"), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        # An instalment exists once per plan, and a purchase settles at most
        # one instalment. These two are the whole of the double-count defence.
        sa.UniqueConstraint("plan_id", "installment_number", name="uq_installment_charges_number"),
        sa.UniqueConstraint("purchase_id", name="uq_installment_charges_purchase"),
        sa.CheckConstraint("installment_number > 0", name="ck_installment_charges_number"),
    )
    op.create_index("ix_installment_charges_plan_id", "installment_charges", ["plan_id"])

    # --------------------------------------------------------------- prices --
    for slug, cents in COURSE_PRICES.items():
        conn.execute(
            sa.text("UPDATE courses SET list_price_cents = :cents, updated_at = :now "
                    "WHERE slug = :slug").bindparams(cents=cents, slug=slug, now=now))

    for slug, (_was, now_cents) in PRODUCT_PRICES.items():
        conn.execute(
            sa.text("UPDATE products SET price_cents = :cents, updated_at = :now "
                    "WHERE slug = :slug").bindparams(cents=now_cents, slug=slug, now=now))

    # ------------------------------------------------------------- the plan --
    conn.execute(
        sa.text("UPDATE products SET title = :title, description = :blurb, "
                "installment_cents = :amount, installments = :count, updated_at = :now "
                "WHERE slug = :slug")
        .bindparams(title=BUNDLE_TITLE[1], blurb=BUNDLE_BLURB[1], amount=BUNDLE_INSTALLMENT,
                    count=BUNDLE_INSTALLMENTS, slug=BUNDLE, now=now))


def downgrade() -> None:
    conn = op.get_bind()
    now = _now()

    conn.execute(
        sa.text("UPDATE products SET title = :title, description = :blurb, "
                "installment_cents = 0, installments = 0, updated_at = :now WHERE slug = :slug")
        .bindparams(title=BUNDLE_TITLE[0], blurb=BUNDLE_BLURB[0], slug=BUNDLE, now=now))
    for slug, (was, _now_cents) in PRODUCT_PRICES.items():
        conn.execute(
            sa.text("UPDATE products SET price_cents = :cents, updated_at = :now "
                    "WHERE slug = :slug").bindparams(cents=was, slug=slug, now=now))

    op.drop_index("ix_installment_charges_plan_id", table_name="installment_charges")
    op.drop_table("installment_charges")
    op.drop_index("ix_installment_plans_user_id", table_name="installment_plans")
    op.drop_table("installment_plans")

    with op.batch_alter_table("products") as batch:
        batch.drop_constraint("ck_products_installments_sum", type_="check")
        batch.drop_column("installments")
        batch.drop_column("installment_cents")
    op.drop_column("courses", "list_price_cents")
