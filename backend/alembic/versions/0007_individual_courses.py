# -*- coding: utf-8 -*-
"""Courses become the thing you buy, and a bundle becomes a bundle.

Revision ID: 0007
Revises: 0006
Create Date: 2026-09-25

WHAT WAS WRONG

Until now a product opened a SITE. One product, `aigopath`, opened
/programming — and /programming holds six separate courses, so buying any
technology course gave the learner all six. That was never a decision anybody
made; it fell out of `Product.site` being the only thing access was keyed on.

WHAT THIS DOES

Three tables:

  courses           the educational entity: Python Programming, Cybersecurity,
                    Learn Turkish, and the announced ones that are not on sale.
  product_courses   which courses a product opens. One row for an individual
                    course, six for the Technology Complete Bundle.
  course_waitlist   a learner asking to be told when a course opens. Interest,
                    never a payment.

and the products to go with them: six individual technology courses at 100 USD
each, and the existing 300 USD `aigopath` row retitled as the Technology
Complete Bundle.

WHAT IT DOES NOT DO, DELIBERATELY

It does not touch a single row of course_enrollments, purchases or payments.

Every learner holding the old `aigopath` enrollment keeps that exact row. What
changes is what the row means: `aigopath` now reaches all six technology
courses through product_courses, so its holders open the same six courses they
opened yesterday, described honestly as a bundle. Nobody is credited with
having bought Python Programming individually, because nobody did, and a
migration that invented that history would be lying in the ledger.

Progress is untouched for the same reason: it is stored per learning
environment (platform_progress.platform), not per product, and no environment
changed.

REVERSING IT

The downgrade drops the three new tables and the six new products, and puts
the `aigopath` title and description back. Enrollments are untouched in both
directions, so a learner's access survives the round trip.
"""
from __future__ import annotations

import datetime as dt

import sqlalchemy as sa
from alembic import op

revision = "0007"
down_revision = "0006"
branch_labels = None
depends_on = None

BUNDLE = "aigopath"
BUNDLE_TITLE = "Technology Complete Bundle"
BUNDLE_DESCRIPTION = (
    "All six technology courses in one bundle: Python Programming, Artificial "
    "Intelligence, Cybersecurity, Data Analysis, Application Development and "
    "User Interface Development."
)
# What the row said before, so the downgrade can put it back exactly.
OLD_BUNDLE_TITLE = "AIGoPath — Programming, AI & Cybersecurity"
OLD_BUNDLE_DESCRIPTION = (
    "Full access to AIGoPath: the complete Programming, AI and Cybersecurity "
    "course, with its lessons, references, practice and the Exam Hall."
)

INDIVIDUAL_PRICE_CENTS = 10_000

# The six technology courses, with the URL segments and built asset-chunk
# prefixes each one owns. The segments are what lets the page guard refuse
# /programming/cyber-security to someone who bought only Python Programming.
#
# Python Programming carries the shared Python reference material — the
# fundamentals, objects and libraries references, the debugging practice and
# Concept Fusion — because that material IS the Python course.
TECHNOLOGY = [
    dict(slug="python-programming", title="Python Programming", sort_order=1,
         description="From your first line of code to confident, idiomatic Python.",
         segments=["python-basics", "concept-fusion", "concept-clarity", "fundamentals",
                   "objects", "libraries", "debugging", "fundamentals-data", "oop-data",
                   "libraries-data", "bug-bounty", "bug-bounty-data"]),
    dict(slug="artificial-intelligence", title="Artificial Intelligence", sort_order=2,
         description="Machine learning, neural networks and the systems built on them.",
         segments=["artificial-intelligence", "ai-clarity"]),
    dict(slug="cybersecurity", title="Cybersecurity", sort_order=3,
         description="How systems are attacked, and how they are defended.",
         segments=["cyber-security", "security-clarity"]),
    dict(slug="data-analysis", title="Data Analysis", sort_order=4,
         description="Reading data, finding the pattern and saying what it means.",
         segments=["data-analysis", "data-clarity"]),
    dict(slug="application-development", title="Application Development", sort_order=5,
         description="Designing and building complete, working applications.",
         segments=["applications", "apps-clarity"]),
    dict(slug="user-interface-development", title="User Interface Development", sort_order=6,
         description="Interfaces people can use: components, layout and interaction.",
         segments=["user-interface", "ui-clarity"]),
]

# One course each, sold by the products that already exist.
LANGUAGES = [
    dict(slug="learn-english", title="Learn English", site="english", product="englishpath",
         sort_order=11, description="English from A1 to C1+, with graded examinations."),
    dict(slug="learn-turkish", title="Learn Turkish", site="turkish", product="turkishpath",
         sort_order=12, description="Turkish from A1 to C1+, taught in Arabic."),
    dict(slug="learn-kurdish", title="Learn Kurdish", site="kurdish", product="kurdishpath",
         sort_order=13, description="Sorani Kurdish for Arabic speakers."),
]

# Announced, not on sale. They have no product, so they cannot be bought; the
# catalogue offers the waitlist instead.
COMING_SOON = [
    dict(slug="web-development", title="Web Development", site="programming",
         category="technology", sort_order=21,
         description="HTML, CSS, JavaScript, backends and deployment."),
    dict(slug="automation", title="Automation", site="programming",
         category="technology", sort_order=22,
         description="Scripts and workflows that do the repetitive work for you."),
    dict(slug="learn-arabic", title="Learn Arabic", site="english",
         category="languages", sort_order=23, description="Modern Standard Arabic."),
    dict(slug="learn-german", title="Learn German", site="english",
         category="languages", sort_order=24, description="German from the beginning."),
    dict(slug="learn-spanish", title="Learn Spanish", site="english",
         category="languages", sort_order=25, description="Spanish from the beginning."),
]


def upgrade() -> None:
    bind = op.get_bind()
    json_type = sa.JSON().with_variant(sa.dialects.postgresql.JSONB, "postgresql")

    op.create_table(
        "courses",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("slug", sa.String(64), nullable=False),
        sa.Column("site", sa.String(16), nullable=False),
        sa.Column("title", sa.String(160), nullable=False),
        sa.Column("description", sa.Text(), nullable=False, server_default=""),
        sa.Column("category", sa.String(32), nullable=False, server_default="technology"),
        sa.Column("status", sa.String(16), nullable=False, server_default="available"),
        sa.Column("segments", json_type, nullable=False),
        sa.Column("sort_order", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("slug", name="uq_courses_slug"),
        sa.CheckConstraint("status IN ('available', 'coming_soon')", name="ck_courses_status"),
    )
    op.create_index("ix_courses_site", "courses", ["site"])

    op.create_table(
        "product_courses",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("product_id", sa.Integer(),
                  sa.ForeignKey("products.id", ondelete="CASCADE"), nullable=False),
        sa.Column("course_id", sa.Integer(),
                  sa.ForeignKey("courses.id", ondelete="CASCADE"), nullable=False),
        sa.UniqueConstraint("product_id", "course_id", name="uq_product_courses"),
    )
    op.create_index("ix_product_courses_product_id", "product_courses", ["product_id"])
    op.create_index("ix_product_courses_course", "product_courses", ["course_id"])

    op.create_table(
        "course_waitlist",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("user_id", sa.Integer(),
                  sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
        sa.Column("course_id", sa.Integer(),
                  sa.ForeignKey("courses.id", ondelete="CASCADE"), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.UniqueConstraint("user_id", "course_id", name="uq_course_waitlist_user_course"),
    )
    op.create_index("ix_course_waitlist_user_id", "course_waitlist", ["user_id"])
    op.create_index("ix_course_waitlist_course_id", "course_waitlist", ["course_id"])

    now = dt.datetime.now(dt.timezone.utc)
    courses = sa.table(
        "courses", sa.column("slug", sa.String), sa.column("site", sa.String),
        sa.column("title", sa.String), sa.column("description", sa.Text),
        sa.column("category", sa.String), sa.column("status", sa.String),
        sa.column("segments", json_type), sa.column("sort_order", sa.Integer),
        sa.column("created_at", sa.DateTime(timezone=True)),
        sa.column("updated_at", sa.DateTime(timezone=True)))

    rows = []
    for course in TECHNOLOGY:
        rows.append(dict(course, site="programming", category="technology", status="available",
                         created_at=now, updated_at=now))
    for course in LANGUAGES:
        rows.append(dict(slug=course["slug"], site=course["site"], title=course["title"],
                         description=course["description"], category="languages",
                         status="available", segments=[], sort_order=course["sort_order"],
                         created_at=now, updated_at=now))
    for course in COMING_SOON:
        rows.append(dict(course, status="coming_soon", segments=[],
                         created_at=now, updated_at=now))
    op.bulk_insert(courses, rows)

    # The bundle keeps its slug, its price and — above all — its enrollments.
    # Only what it is called and what it says about itself change.
    op.execute(sa.text(
        "UPDATE products SET title = :title, description = :description, sort_order = 10 "
        "WHERE slug = :slug"
    ).bindparams(title=BUNDLE_TITLE, description=BUNDLE_DESCRIPTION, slug=BUNDLE))

    products = sa.table(
        "products", sa.column("slug", sa.String), sa.column("site", sa.String),
        sa.column("title", sa.String), sa.column("description", sa.Text),
        sa.column("language", sa.String), sa.column("level", sa.String),
        sa.column("price_cents", sa.Integer), sa.column("currency", sa.String),
        sa.column("status", sa.String), sa.column("published", sa.Boolean),
        sa.column("sort_order", sa.Integer),
        sa.column("created_at", sa.DateTime(timezone=True)),
        sa.column("updated_at", sa.DateTime(timezone=True)))
    op.bulk_insert(products, [
        dict(slug=course["slug"], site="programming", title=course["title"],
             description=course["description"],
             language="Programming (taught in English)", level="All levels",
             price_cents=INDIVIDUAL_PRICE_CENTS, currency="USD", status="active",
             published=True, sort_order=course["sort_order"], created_at=now, updated_at=now)
        for course in TECHNOLOGY
    ])

    # Wire products to courses: each individual product to its own course, the
    # bundle to all six, each language product to its language.
    course_id = dict(bind.execute(sa.text("SELECT slug, id FROM courses")).all())
    product_id = dict(bind.execute(sa.text("SELECT slug, id FROM products")).all())
    links = []
    for course in TECHNOLOGY:
        links.append({"product_id": product_id[course["slug"]], "course_id": course_id[course["slug"]]})
        links.append({"product_id": product_id[BUNDLE], "course_id": course_id[course["slug"]]})
    for course in LANGUAGES:
        if course["product"] in product_id:
            links.append({"product_id": product_id[course["product"]],
                          "course_id": course_id[course["slug"]]})
    op.bulk_insert(
        sa.table("product_courses", sa.column("product_id", sa.Integer),
                 sa.column("course_id", sa.Integer)),
        links)


def downgrade() -> None:
    op.execute(sa.text(
        "DELETE FROM products WHERE slug IN :slugs"
    ).bindparams(sa.bindparam("slugs", value=tuple(c["slug"] for c in TECHNOLOGY), expanding=True)))
    op.execute(sa.text(
        "UPDATE products SET title = :title, description = :description, sort_order = 1 "
        "WHERE slug = :slug"
    ).bindparams(title=OLD_BUNDLE_TITLE, description=OLD_BUNDLE_DESCRIPTION, slug=BUNDLE))
    op.drop_table("course_waitlist")
    op.drop_table("product_courses")
    op.drop_index("ix_courses_site", table_name="courses")
    op.drop_table("courses")
