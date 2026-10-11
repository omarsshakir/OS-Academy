# -*- coding: utf-8 -*-
"""PayMeGate: an order reference and a hosted checkout URL on each purchase.

Additive only. Two columns are added with a server default of '' so every
existing row — including historical crypto-rail purchases — stays valid and
keeps its meaning, and a partial unique index guards the new reference without
treating the empty crypto-rail value as a duplicate.

Nothing is dropped and no data is rewritten. The downgrade removes only what
the upgrade added.

Revision ID: 0013
Revises: 0012
"""
from __future__ import annotations

import sqlalchemy as sa
from alembic import op

revision = "0013"
down_revision = "0012"
branch_labels = None
depends_on = None

_INDEX = "uq_purchases_provider_reference"


def upgrade() -> None:
    columns = {c["name"] for c in sa.inspect(op.get_bind()).get_columns("purchases")}
    if "provider_reference" not in columns:
        op.add_column("purchases", sa.Column(
            "provider_reference", sa.String(length=64), nullable=False, server_default=""))
    if "checkout_url" not in columns:
        op.add_column("purchases", sa.Column(
            "checkout_url", sa.String(length=512), nullable=False, server_default=""))

    # One open order id per environment. Partial, because every crypto-rail
    # purchase carries '' and those must not collide.
    bind = op.get_bind()
    existing = {ix["name"] for ix in sa.inspect(bind).get_indexes("purchases")}
    if _INDEX not in existing:
        op.create_index(_INDEX, "purchases", ["environment", "provider_reference"],
                        unique=True,
                        sqlite_where=sa.text("provider_reference <> ''"),
                        postgresql_where=sa.text("provider_reference <> ''"))


    # The two amount CHECKs protect the crypto rail's in-band identifier
    # (price + 0.001 … price + 0.999). The hosted rail has no identifier, so
    # each is scoped to the rail it is about instead of being relaxed for both,
    # and a third requires the hosted rail's amount to be exactly the price.
    #
    # No row is rewritten. On PostgreSQL this is a metadata-only change; on
    # SQLite Alembic rebuilds the table, copying the rows as they are.
    with op.batch_alter_table("purchases", schema=None) as batch:
        batch.drop_constraint("ck_purchases_amount", type_="check")
        batch.drop_constraint("ck_purchases_identifier_below_one", type_="check")
        batch.create_check_constraint(
            "ck_purchases_amount",
            "payment_method <> 'usdt_okx' OR amount_due_micros > price_cents * 10000")
        batch.create_check_constraint(
            "ck_purchases_identifier_below_one",
            "payment_method <> 'usdt_okx' OR amount_due_micros < price_cents * 10000 + 1000000")
        batch.create_check_constraint(
            "ck_purchases_hosted_amount_is_price",
            "payment_method = 'usdt_okx' OR amount_due_micros = price_cents * 10000")


def downgrade() -> None:
    bind = op.get_bind()

    # Going back restores the old amount constraint, which requires every
    # purchase's amount to be strictly above its price. A hosted-rail purchase
    # stores the price exactly, so it would violate that constraint the moment
    # it came back. Rather than delete those rows or rewrite their amounts into
    # something untrue, this refuses and says what to do instead.
    hosted = bind.execute(sa.text(
        "SELECT count(*) FROM purchases WHERE payment_method = 'paymegate'")).scalar() or 0
    if hosted:
        raise RuntimeError(
            f"{hosted} purchase(s) were made through the hosted rail, and their amount is the "
            "price exactly. Revision 0012's constraint requires the amount to be above the "
            "price, so those rows cannot exist under it. Nothing has been changed. Restore the "
            "backup taken before 0013 instead, or decide what should happen to those purchases "
            "first; deleting them would destroy payment history.")

    with op.batch_alter_table("purchases", schema=None) as batch:
        batch.drop_constraint("ck_purchases_hosted_amount_is_price", type_="check")
        batch.drop_constraint("ck_purchases_amount", type_="check")
        batch.drop_constraint("ck_purchases_identifier_below_one", type_="check")
        batch.create_check_constraint(
            "ck_purchases_amount", "amount_due_micros > price_cents * 10000")
        batch.create_check_constraint(
            "ck_purchases_identifier_below_one",
            "amount_due_micros < price_cents * 10000 + 1000000")
    if _INDEX in {ix["name"] for ix in sa.inspect(bind).get_indexes("purchases")}:
        op.drop_index(_INDEX, table_name="purchases")
    columns = {c["name"] for c in sa.inspect(bind).get_columns("purchases")}
    if "checkout_url" in columns:
        op.drop_column("purchases", "checkout_url")
    if "provider_reference" in columns:
        op.drop_column("purchases", "provider_reference")
