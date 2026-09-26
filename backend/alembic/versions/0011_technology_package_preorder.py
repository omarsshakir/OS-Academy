# -*- coding: utf-8 -*-
"""The technology package becomes a pre-order for the whole curriculum.

Revision ID: 0011
Revises: 0010
Create Date: 2026-09-26

WHAT CHANGES

Four rows in product_courses. The Full Technology Courses package opened the
six technology courses that are taught today; it now opens all ten, including
the four that are announced and not yet written:

    web-development, automation, mobile-app-development, robotics

Nothing else. No price moves, no course is added or removed, no schema changes
and no purchase, payment, plan or enrollment row is read or written.

WHY

The package is sold as an early enrolment in the complete technology
curriculum: ten courses with an individual value of $3,600, for $3,000. A
learner who pays for it has bought the whole curriculum, so the product must
open the whole curriculum. Leaving the four out would have meant charging for
ten and delivering six, and would have made the saving a claim the data did
not support.

WHAT THIS DOES AND DOES NOT GIVE A LEARNER

It gives entitlement, not content. Those four courses carry `segments = []`,
which is what the page guard maps a URL or an asset chunk to; with none, no
route can serve them and there is nothing to open. When each is written it
gains its segments and its status, and every package holder reaches it on the
entitlement they already have — no second payment, no second enrolment, no
repurchase.

COMING SOON IS STILL SAFE

The rule that matters is unchanged: an announced course still has no product
of its own, so it still cannot be bought on its own, and its checkout still
resolves to nothing. What changes is only that the package — one product,
already paid for in full before it grants anything — now reaches them.

ACCESS IS UNCHANGED

This revision does not touch how access is granted. The package is paid in ten
instalments and grants nothing until the whole $3,000 is verified; that rule
lives in the payments worker and is not altered here.
"""
from __future__ import annotations

import sqlalchemy as sa
from alembic import op

revision = "0011"
down_revision = "0010"
branch_labels = None
depends_on = None

PACKAGE = "aigopath"
# The technology courses the package did not yet open.
ADDED = ("web-development", "automation", "mobile-app-development", "robotics")


def _ids(conn) -> tuple[int, dict[str, int]]:
    product_id = conn.execute(
        sa.text("SELECT id FROM products WHERE slug = :slug"), {"slug": PACKAGE}).scalar()
    courses = dict(conn.execute(
        sa.text("SELECT slug, id FROM courses WHERE slug IN :slugs")
        .bindparams(sa.bindparam("slugs", value=tuple(ADDED), expanding=True))).fetchall())
    return product_id, courses


def upgrade() -> None:
    conn = op.get_bind()
    product_id, courses = _ids(conn)
    if product_id is None:
        # No package in this database; nothing to extend.
        return

    held = {slug for (slug,) in conn.execute(
        sa.text("SELECT c.slug FROM product_courses pc JOIN courses c ON c.id = pc.course_id "
                "WHERE pc.product_id = :p"), {"p": product_id})}

    rows = [{"product_id": product_id, "course_id": courses[slug]}
            for slug in ADDED if slug in courses and slug not in held]
    if rows:
        op.bulk_insert(
            sa.table("product_courses",
                     sa.column("product_id", sa.Integer),
                     sa.column("course_id", sa.Integer)),
            rows)


def downgrade() -> None:
    """Put the package back to the six courses that are taught.

    Only the four rows this revision added are removed, and only from this one
    product — a learner's enrollment, purchases and instalment plan are not
    touched either way, because none of them lives here.
    """
    conn = op.get_bind()
    product_id, courses = _ids(conn)
    if product_id is None:
        return
    ids = [courses[slug] for slug in ADDED if slug in courses]
    if not ids:
        return
    conn.execute(
        sa.text("DELETE FROM product_courses WHERE product_id = :p AND course_id IN :ids")
        .bindparams(sa.bindparam("ids", value=tuple(ids), expanding=True)), {"p": product_id})
