"""Courses and payments: products, enrollments, purchases, payments, reviews, ledger.

Revision ID: 0004
Revises: 0003
Create Date: 2026-09-18

Creates the commercial tables (see models.py for what each one is for) and:

* seeds the four products — AIGoPath, TurkishPath, EnglishPath and
  KurdishPath, each 300 USD and each opening its whole site. They are rows,
  editable by an administrator; nothing in the code names them.

* keeps every existing learner's access. Before this revision a learner
  account opened its site because it existed; from now on access is an
  enrollment. So every existing learner account gets an ACTIVE enrollment in
  its site's product, source "admin_granted", with the reason stated, and an
  audit record (audit_log) and a ledger entry (commerce_events) for each.
  No account, password, session or progress is touched. Administrators need
  no enrollment: they open every site, as before.

* makes commerce_events append-only with database triggers (SQLite and
  PostgreSQL), so the ledger cannot be rewritten through the application.

Purely additive. The downgrade refuses to run once any purchase or payment
exists, because it would destroy financial records.
"""
from __future__ import annotations

import datetime as dt

from alembic import op
import sqlalchemy as sa

revision = "0004"
down_revision = "0003"
branch_labels = None
depends_on = None

OPEN = sa.text("status IN ('pending', 'detected', 'confirming')")
PURCHASE_STATES = ("pending", "detected", "confirming", "confirmed", "manual_review", "failed",
                   "expired", "cancelled", "refund_requested", "refund_pending", "refunded")
MIGRATION_REASON = ("Access existed before the commercial system (migration 0004): the account "
                    "opened its site before courses were sold.")

PRODUCTS = [
    dict(slug="aigopath", site="programming", sort_order=1,
         title="AIGoPath — Programming, AI & Cybersecurity",
         description="Full access to AIGoPath: the complete Programming, AI and Cybersecurity "
                     "course, with its lessons, references, practice and the Exam Hall.",
         language="Programming (taught in English)", level="All levels"),
    dict(slug="turkishpath", site="turkish", sort_order=2,
         title="TurkishPath — Turkish",
         description="Full access to TurkishPath: the complete Turkish course from A1 to C1+, "
                     "taught in Arabic, including the graded examinations.",
         language="Turkish (taught in Arabic)", level="A1–C1+"),
    dict(slug="englishpath", site="english", sort_order=3,
         title="EnglishPath — English",
         description="Full access to EnglishPath: the complete English course from A1 to C1+, "
                     "including the graded examinations.",
         language="English", level="A1–C1+"),
    dict(slug="kurdishpath", site="kurdish", sort_order=4,
         title="KurdishPath — Sorani Kurdish",
         description="Full access to KurdishPath: the complete Sorani Kurdish course, taught in "
                     "Arabic, including the graded examinations.",
         language="Sorani Kurdish (taught in Arabic)", level="All levels"),
]


def _ts(name: str, **kw) -> sa.Column:
    return sa.Column(name, sa.DateTime(timezone=True), **kw)


def upgrade() -> None:
    op.create_table(
        "products",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("slug", sa.String(64), nullable=False),
        sa.Column("site", sa.String(16), nullable=False),
        sa.Column("title", sa.String(160), nullable=False),
        sa.Column("description", sa.Text(), nullable=False),
        sa.Column("language", sa.String(80), nullable=False),
        sa.Column("level", sa.String(80), nullable=False),
        sa.Column("price_cents", sa.Integer(), nullable=False),
        sa.Column("currency", sa.String(8), nullable=False),
        sa.Column("status", sa.String(16), nullable=False),
        sa.Column("published", sa.Boolean(), nullable=False),
        sa.Column("sort_order", sa.Integer(), nullable=False),
        _ts("created_at", nullable=False),
        _ts("updated_at", nullable=False),
        sa.UniqueConstraint("slug", name="uq_products_slug"),
        sa.CheckConstraint("price_cents > 0", name="ck_products_price_positive"),
        sa.CheckConstraint("status IN ('active', 'inactive')", name="ck_products_status"),
    )
    op.create_index("ix_products_site", "products", ["site"])

    op.create_table(
        "purchases",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("public_id", sa.String(24), nullable=False),
        sa.Column("user_id", sa.Integer(), sa.ForeignKey("users.id", ondelete="SET NULL"), nullable=True),
        sa.Column("buyer_site", sa.String(16), nullable=False),
        sa.Column("buyer_email", sa.String(255), nullable=False),
        sa.Column("buyer_name", sa.String(120), nullable=False),
        sa.Column("product_id", sa.Integer(), sa.ForeignKey("products.id", ondelete="RESTRICT"),
                  nullable=False),
        sa.Column("product_title", sa.String(160), nullable=False),
        sa.Column("price_cents", sa.Integer(), nullable=False),
        sa.Column("currency", sa.String(8), nullable=False),
        sa.Column("payment_method", sa.String(32), nullable=False),
        sa.Column("token", sa.String(16), nullable=False),
        sa.Column("network", sa.String(32), nullable=False),
        sa.Column("receiving_address", sa.String(128), nullable=False),
        sa.Column("amount_due_micros", sa.BigInteger(), nullable=False),
        sa.Column("environment", sa.String(16), nullable=False),
        sa.Column("status", sa.String(24), nullable=False),
        sa.Column("status_reason", sa.String(255), nullable=False),
        sa.Column("claimed_tx_hash", sa.String(128), nullable=False),
        _ts("created_at", nullable=False),
        _ts("expires_at", nullable=False),
        _ts("detected_at", nullable=True),
        _ts("confirmed_at", nullable=True),
        _ts("closed_at", nullable=True),
        _ts("updated_at", nullable=False),
        sa.UniqueConstraint("public_id", name="uq_purchases_public_id"),
        sa.CheckConstraint("status IN (" + ", ".join(f"'{s}'" for s in PURCHASE_STATES) + ")",
                           name="ck_purchases_status"),
        sa.CheckConstraint("amount_due_micros > price_cents * 10000", name="ck_purchases_amount"),
        sa.CheckConstraint("amount_due_micros < price_cents * 10000 + 1000000",
                           name="ck_purchases_identifier_below_one"),
        sa.CheckConstraint("environment IN ('test', 'production')", name="ck_purchases_environment"),
    )
    op.create_index("uq_purchases_one_open", "purchases", ["user_id", "product_id"], unique=True,
                    sqlite_where=OPEN, postgresql_where=OPEN)
    op.create_index("ix_purchases_match", "purchases",
                    ["environment", "network", "receiving_address", "amount_due_micros"])
    op.create_index("ix_purchases_status", "purchases", ["status", "created_at"])
    op.create_index("ix_purchases_user", "purchases", ["user_id", "created_at"])

    op.create_table(
        "course_enrollments",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("user_id", sa.Integer(), sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
        sa.Column("product_id", sa.Integer(), sa.ForeignKey("products.id", ondelete="RESTRICT"),
                  nullable=False),
        sa.Column("purchase_id", sa.Integer(), sa.ForeignKey("purchases.id", ondelete="SET NULL"),
                  nullable=True),
        sa.Column("source", sa.String(24), nullable=False),
        sa.Column("environment", sa.String(16), nullable=True),
        sa.Column("status", sa.String(16), nullable=False),
        sa.Column("reason", sa.Text(), nullable=False),
        sa.Column("granted_by_id", sa.Integer(), sa.ForeignKey("users.id", ondelete="SET NULL"),
                  nullable=True),
        _ts("enrolled_at", nullable=False),
        _ts("revoked_at", nullable=True),
        _ts("updated_at", nullable=False),
        sa.UniqueConstraint("user_id", "product_id", name="uq_course_enrollments_user_product"),
        sa.CheckConstraint("source IN ('purchase', 'admin_granted')", name="ck_course_enrollments_source"),
        sa.CheckConstraint("status IN ('active', 'revoked')", name="ck_course_enrollments_status"),
    )
    op.create_index("ix_course_enrollments_product", "course_enrollments", ["product_id", "status"])

    op.create_table(
        "commerce_events",
        sa.Column("id", sa.Integer(), primary_key=True),
        _ts("created_at", nullable=False),
        sa.Column("kind", sa.String(48), nullable=False),
        sa.Column("environment", sa.String(16), nullable=False),
        sa.Column("actor_id", sa.Integer(), nullable=True),
        sa.Column("actor_email", sa.String(255), nullable=False),
        sa.Column("user_id", sa.Integer(), nullable=True),
        sa.Column("product_id", sa.Integer(), nullable=True),
        sa.Column("purchase_id", sa.Integer(), nullable=True),
        sa.Column("payment_id", sa.Integer(), nullable=True),
        sa.Column("enrollment_id", sa.Integer(), nullable=True),
        sa.Column("review_id", sa.Integer(), nullable=True),
        sa.Column("previous_state", sa.String(32), nullable=False),
        sa.Column("new_state", sa.String(32), nullable=False),
        sa.Column("reason", sa.Text(), nullable=False),
        sa.Column("detail", sa.JSON(), nullable=False),
    )
    op.create_index("ix_commerce_events_purchase", "commerce_events", ["purchase_id"])
    op.create_index("ix_commerce_events_created", "commerce_events", ["created_at"])

    op.create_table(
        "payment_amount_slots",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("environment", sa.String(16), nullable=False),
        sa.Column("network", sa.String(32), nullable=False),
        sa.Column("receiving_address", sa.String(128), nullable=False),
        sa.Column("amount_micros", sa.BigInteger(), nullable=False),
        sa.Column("purchase_id", sa.Integer(), sa.ForeignKey("purchases.id", ondelete="SET NULL"),
                  nullable=True),
        _ts("reserved_until", nullable=True),
        sa.UniqueConstraint("environment", "network", "receiving_address", "amount_micros",
                            name="uq_payment_amount_slots_amount"),
    )

    op.create_table(
        "payments",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("environment", sa.String(16), nullable=False),
        sa.Column("provider", sa.String(16), nullable=False),
        sa.Column("provider_ref", sa.String(64), nullable=False),
        sa.Column("tx_hash", sa.String(128), nullable=False),
        sa.Column("token", sa.String(16), nullable=False),
        sa.Column("network", sa.String(32), nullable=False),
        sa.Column("to_address", sa.String(128), nullable=False),
        sa.Column("from_ref", sa.String(255), nullable=False),
        sa.Column("is_onchain", sa.Boolean(), nullable=False),
        sa.Column("amount_micros", sa.BigInteger(), nullable=False),
        sa.Column("provider_state", sa.String(8), nullable=False),
        sa.Column("confirmations", sa.Integer(), nullable=False),
        _ts("provider_ts", nullable=False),
        _ts("first_seen_at", nullable=False),
        _ts("updated_at", nullable=False),
        _ts("final_at", nullable=True),
        sa.Column("purchase_id", sa.Integer(), sa.ForeignKey("purchases.id", ondelete="RESTRICT"),
                  nullable=True),
        sa.Column("match_status", sa.String(16), nullable=False),
        sa.UniqueConstraint("environment", "provider", "provider_ref", name="uq_payments_provider_ref"),
        sa.CheckConstraint("match_status IN ('unmatched', 'matched', 'review', 'unrelated', 'rejected')",
                           name="ck_payments_match_status"),
        sa.CheckConstraint("environment IN ('test', 'production')", name="ck_payments_environment"),
    )
    settles = sa.text("purchase_id IS NOT NULL")
    tx_settles = sa.text("purchase_id IS NOT NULL AND tx_hash <> ''")
    op.create_index("uq_payments_settles_one_purchase", "payments", ["purchase_id"], unique=True,
                    sqlite_where=settles, postgresql_where=settles)
    op.create_index("uq_payments_tx_settles_once", "payments", ["environment", "network", "tx_hash"],
                    unique=True, sqlite_where=tx_settles, postgresql_where=tx_settles)
    op.create_index("ix_payments_tx", "payments", ["tx_hash"])
    op.create_index("ix_payments_state", "payments", ["match_status", "provider_ts"])

    op.create_table(
        "payment_reviews",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("dedupe_key", sa.String(160), nullable=False),
        sa.Column("kind", sa.String(32), nullable=False),
        sa.Column("status", sa.String(16), nullable=False),
        sa.Column("environment", sa.String(16), nullable=False),
        sa.Column("payment_id", sa.Integer(), sa.ForeignKey("payments.id", ondelete="SET NULL"),
                  nullable=True),
        sa.Column("purchase_id", sa.Integer(), sa.ForeignKey("purchases.id", ondelete="SET NULL"),
                  nullable=True),
        sa.Column("summary", sa.String(255), nullable=False),
        sa.Column("detail", sa.JSON(), nullable=False),
        _ts("created_at", nullable=False),
        _ts("resolved_at", nullable=True),
        sa.Column("resolved_by_id", sa.Integer(), sa.ForeignKey("users.id", ondelete="SET NULL"),
                  nullable=True),
        sa.Column("resolved_by_email", sa.String(255), nullable=False),
        sa.Column("resolution", sa.String(32), nullable=False),
        sa.Column("resolution_reason", sa.Text(), nullable=False),
        sa.UniqueConstraint("dedupe_key", name="uq_payment_reviews_dedupe_key"),
        sa.CheckConstraint("status IN ('open', 'resolved')", name="ck_payment_reviews_status"),
    )
    op.create_index("ix_payment_reviews_open", "payment_reviews", ["status", "created_at"])
    op.create_index("ix_payment_reviews_payment_id", "payment_reviews", ["payment_id"])
    op.create_index("ix_payment_reviews_purchase_id", "payment_reviews", ["purchase_id"])

    op.create_table(
        "test_deposits",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("dep_id", sa.String(64), nullable=False),
        sa.Column("tx_hash", sa.String(128), nullable=False),
        sa.Column("ccy", sa.String(16), nullable=False),
        sa.Column("chain", sa.String(32), nullable=False),
        sa.Column("to_address", sa.String(128), nullable=False),
        sa.Column("from_ref", sa.String(255), nullable=False),
        sa.Column("amount", sa.String(40), nullable=False),
        sa.Column("state", sa.String(8), nullable=False),
        sa.Column("confirmations", sa.Integer(), nullable=False),
        _ts("ts", nullable=False),
        _ts("created_at", nullable=False),
        sa.UniqueConstraint("dep_id", name="uq_test_deposits_dep_id"),
    )

    _append_only_ledger()
    _seed_products_and_keep_existing_access()


def _append_only_ledger() -> None:
    bind = op.get_bind()
    if bind.dialect.name == "postgresql":
        op.execute("""
            CREATE FUNCTION commerce_events_append_only() RETURNS trigger AS $$
            BEGIN
                RAISE EXCEPTION 'commerce_events is append-only';
            END;
            $$ LANGUAGE plpgsql
        """)
        op.execute("CREATE TRIGGER commerce_events_no_change BEFORE UPDATE OR DELETE "
                   "ON commerce_events FOR EACH ROW EXECUTE FUNCTION commerce_events_append_only()")
        op.execute("CREATE TRIGGER commerce_events_no_truncate BEFORE TRUNCATE "
                   "ON commerce_events FOR EACH STATEMENT EXECUTE FUNCTION commerce_events_append_only()")
    else:
        op.execute("CREATE TRIGGER commerce_events_no_update BEFORE UPDATE ON commerce_events "
                   "BEGIN SELECT RAISE(ABORT, 'commerce_events is append-only'); END")
        op.execute("CREATE TRIGGER commerce_events_no_delete BEFORE DELETE ON commerce_events "
                   "BEGIN SELECT RAISE(ABORT, 'commerce_events is append-only'); END")


def _seed_products_and_keep_existing_access() -> None:
    bind = op.get_bind()
    now = dt.datetime.now(dt.timezone.utc)
    products = sa.table(
        "products", sa.column("slug", sa.String), sa.column("site", sa.String),
        sa.column("title", sa.String), sa.column("description", sa.Text),
        sa.column("language", sa.String), sa.column("level", sa.String),
        sa.column("price_cents", sa.Integer), sa.column("currency", sa.String),
        sa.column("status", sa.String), sa.column("published", sa.Boolean),
        sa.column("sort_order", sa.Integer), sa.column("created_at", sa.DateTime(timezone=True)),
        sa.column("updated_at", sa.DateTime(timezone=True)))
    op.bulk_insert(products, [dict(p, price_cents=30000, currency="USD", status="active",
                                   published=True, created_at=now, updated_at=now)
                              for p in PRODUCTS])

    product_by_site = dict(bind.execute(sa.text("SELECT site, id FROM products")).all())
    learners = bind.execute(sa.text(
        "SELECT id, site, email_display FROM users WHERE role <> 'admin' ORDER BY id")).all()
    learners = [row for row in learners if row.site in product_by_site]
    if not learners:
        return

    enrollments = sa.table(
        "course_enrollments", sa.column("user_id", sa.Integer), sa.column("product_id", sa.Integer),
        sa.column("source", sa.String), sa.column("status", sa.String), sa.column("reason", sa.Text),
        sa.column("enrolled_at", sa.DateTime(timezone=True)),
        sa.column("updated_at", sa.DateTime(timezone=True)))
    op.bulk_insert(enrollments, [
        dict(user_id=row.id, product_id=product_by_site[row.site], source="admin_granted",
             status="active", reason=MIGRATION_REASON, enrolled_at=now, updated_at=now)
        for row in learners])

    granted = {row.user_id: row.id for row in bind.execute(sa.text(
        "SELECT id, user_id FROM course_enrollments")).all()}
    events = sa.table(
        "commerce_events", sa.column("created_at", sa.DateTime(timezone=True)),
        sa.column("kind", sa.String), sa.column("environment", sa.String),
        sa.column("actor_email", sa.String), sa.column("user_id", sa.Integer),
        sa.column("product_id", sa.Integer), sa.column("enrollment_id", sa.Integer),
        sa.column("previous_state", sa.String), sa.column("new_state", sa.String),
        sa.column("reason", sa.Text), sa.column("detail", sa.JSON))
    op.bulk_insert(events, [
        dict(created_at=now, kind="enrollment.migrated", environment="", actor_email="migration 0004",
             user_id=row.id, product_id=product_by_site[row.site], enrollment_id=granted[row.id],
             previous_state="", new_state="active", reason=MIGRATION_REASON,
             detail={"source": "admin_granted", "site": row.site})
        for row in learners])

    audit = sa.table(
        "audit_log", sa.column("site", sa.String), sa.column("actor_email", sa.String),
        sa.column("action", sa.String), sa.column("target_email", sa.String),
        sa.column("detail", sa.JSON), sa.column("ip", sa.String),
        sa.column("created_at", sa.DateTime(timezone=True)))
    op.bulk_insert(audit, [
        dict(site=row.site, actor_email="migration 0004", action="enrollment.migrated",
             target_email=row.email_display, ip="", created_at=now,
             detail={"source": "admin_granted", "product_id": product_by_site[row.site],
                     "enrollment_id": granted[row.id], "reason": MIGRATION_REASON})
        for row in learners])


def downgrade() -> None:
    bind = op.get_bind()
    held = bind.execute(sa.text(
        "SELECT (SELECT COUNT(*) FROM purchases) + (SELECT COUNT(*) FROM payments)")).scalar()
    if held:
        raise RuntimeError(
            "Refusing to downgrade: purchases or payments exist, and removing these tables would "
            "destroy financial records. Restore a backup taken before 0004 instead.")
    if bind.dialect.name == "postgresql":
        op.execute("DROP TRIGGER IF EXISTS commerce_events_no_truncate ON commerce_events")
        op.execute("DROP TRIGGER IF EXISTS commerce_events_no_change ON commerce_events")
        op.execute("DROP FUNCTION IF EXISTS commerce_events_append_only()")
    else:
        op.execute("DROP TRIGGER IF EXISTS commerce_events_no_update")
        op.execute("DROP TRIGGER IF EXISTS commerce_events_no_delete")
    for table in ("test_deposits", "payment_reviews", "payments", "payment_amount_slots",
                  "commerce_events", "course_enrollments", "purchases", "products"):
        op.drop_table(table)
