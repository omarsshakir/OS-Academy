# -*- coding: utf-8 -*-
"""The announced roadmap: thirty-eight subjects the academy does not teach yet.

Revision ID: 0008
Revises: 0007
Create Date: 2026-09-25

WHAT THIS IS

Catalogue rows, and nothing else. Each one is a `courses` row with
status='coming_soon', and that is the whole of it:

  * no product, so `product_courses` gains nothing and there is no price,
    no checkout and no way to pay for any of them;
  * no segments, so the page guard maps no URL or asset chunk to them and
    no route can serve a curriculum that does not exist;
  * no enrolment, no entitlement, no learner data.

What a learner can do with one is ask to be told when it opens, which the
existing waitlist already handles. That is the only behaviour these rows
enable, and it grants nothing.

WHY THE STATUS IS THE SAFETY

Access comes from an enrollment, an enrollment names a product, and a product
reaches courses through product_courses. A course with no product is therefore
unreachable by construction rather than by being hidden: there is no row that
could grant it. `status` tells the catalogue how to present it; the absence of
a product is what makes it unbuyable.

WHAT IS NOT HERE

No lesson counts, no level ranges, no release dates, no prices and no modules.
None of that material exists, and a row claiming it would be describing a
course nobody has written.

Five announced courses already exist from revision 0007 — web-development,
automation, learn-arabic, learn-german and learn-spanish. They are left
exactly as they are; this revision only inserts what is new, so re-running it
on a database that already has them is not possible by accident (the slug is
unique) and none of their records are rewritten.
"""
from __future__ import annotations

import datetime as dt

import sqlalchemy as sa
from alembic import op

revision = "0008"
down_revision = "0007"
branch_labels = None
depends_on = None

# site is NOT NULL and is the learning environment a course would live in. For
# an announced course it decides nothing — with no product, no enrollment can
# reach it — so these follow the convention 0007 set: technical subjects sit
# with the technology environment, languages with a language one. Whichever
# environment a course is eventually built in, it is set when it is built.
TECHNOLOGY = [
    ("mobile-app-development", "Mobile App Development",
     "Building applications for phones and tablets."),
    ("cloud-computing", "Cloud Computing",
     "Running and scaling software on cloud infrastructure."),
    ("devops", "DevOps", "Automating the path from code to running service."),
    ("software-engineering", "Software Engineering",
     "Designing, building and maintaining software as a discipline."),
    ("database-engineering", "Database Engineering",
     "Designing, querying and operating databases."),
    ("network-engineering", "Network Engineering",
     "Designing and operating the networks systems run on."),
    ("operating-systems", "Operating Systems",
     "How an operating system manages memory, processes and files."),
    ("algorithms-and-data-structures", "Algorithms & Data Structures",
     "The structures and methods behind efficient programs."),
    ("computer-networks", "Computer Networks",
     "How machines talk to each other, protocol by protocol."),
]

ENGINEERING = [
    ("engineering", "Engineering",
     "Engineering thinking: systems, mathematics, design and technical problem solving."),
    ("electrical-engineering", "Electrical Engineering", "Circuits, power and electrical systems."),
    ("electronics", "Electronics", "Components, circuits and the boards built from them."),
    ("mechanical-engineering", "Mechanical Engineering", "Mechanics, materials and machines."),
    ("robotics", "Robotics", "Machines that sense, decide and move."),
    ("embedded-systems", "Embedded Systems", "Software written for the hardware it runs on."),
    ("internet-of-things", "Internet of Things",
     "Connected devices, and the systems that collect from them."),
    ("computer-engineering", "Computer Engineering",
     "Where computer hardware and software meet."),
    ("systems-engineering", "Systems Engineering",
     "Designing whole systems, and the parts that must fit together."),
    ("industrial-engineering", "Industrial Engineering",
     "Processes, operations and making work more efficient."),
]

DESIGN = [
    ("ux-ui-design", "UX/UI Design",
     "Designing interfaces around what people are trying to do."),
    ("product-design", "Product Design",
     "Taking a product from a problem to something people use."),
    ("graphic-design", "Graphic Design", "Composition, type and colour in visual communication."),
    ("3d-design", "3D Design", "Modelling, texturing and rendering in three dimensions."),
    ("game-development", "Game Development",
     "Building games: mechanics, engines and interaction."),
]

BUSINESS = [
    ("business-analytics", "Business Analytics",
     "Reading business data and deciding what it means."),
    ("project-management", "Project Management", "Planning work, tracking it and delivering it."),
    ("entrepreneurship", "Entrepreneurship",
     "Starting something, and the work of keeping it running."),
    ("digital-marketing", "Digital Marketing",
     "Reaching an audience online and measuring whether it worked."),
    ("technical-writing", "Technical Writing",
     "Explaining technical work so that somebody else can act on it."),
    ("research-skills", "Research Skills",
     "Finding sources, judging them and building an argument."),
]

LANGUAGES = [
    ("learn-persian", "Learn Persian", "A Persian course is in preparation."),
    ("learn-french", "Learn French", "A French course is in preparation."),
    ("learn-italian", "Learn Italian", "An Italian course is in preparation."),
    ("learn-russian", "Learn Russian", "A Russian course is in preparation."),
    ("learn-japanese", "Learn Japanese", "A Japanese course is in preparation."),
    ("learn-korean", "Learn Korean", "A Korean course is in preparation."),
    ("learn-chinese", "Learn Chinese", "A Chinese course is in preparation."),
    ("learn-portuguese", "Learn Portuguese", "A Portuguese course is in preparation."),
]

FAMILIES = [
    ("technology", "programming", TECHNOLOGY, 100),
    ("engineering", "programming", ENGINEERING, 200),
    ("design", "programming", DESIGN, 300),
    ("business", "programming", BUSINESS, 400),
    ("languages", "english", LANGUAGES, 500),
]

ALL_SLUGS = [slug for _c, _s, rows, _o in FAMILIES for slug, _t, _d in rows]


def upgrade() -> None:
    now = dt.datetime.now(dt.timezone.utc)
    json_type = sa.JSON().with_variant(sa.dialects.postgresql.JSONB, "postgresql")
    courses = sa.table(
        "courses", sa.column("slug", sa.String), sa.column("site", sa.String),
        sa.column("title", sa.String), sa.column("description", sa.Text),
        sa.column("category", sa.String), sa.column("status", sa.String),
        sa.column("segments", json_type), sa.column("sort_order", sa.Integer),
        sa.column("created_at", sa.DateTime(timezone=True)),
        sa.column("updated_at", sa.DateTime(timezone=True)))

    rows = []
    for category, site, entries, base in FAMILIES:
        for offset, (slug, title, description) in enumerate(entries, start=1):
            rows.append(dict(
                slug=slug, site=site, title=title, description=description,
                category=category, status="coming_soon",
                # No segments: nothing maps a URL or an asset chunk to a
                # course that has no content behind it.
                segments=[], sort_order=base + offset,
                created_at=now, updated_at=now))
    op.bulk_insert(courses, rows)

    # Deliberately no product_courses rows: that absence is what makes every
    # one of these unbuyable.


def downgrade() -> None:
    op.execute(sa.text("DELETE FROM course_waitlist WHERE course_id IN "
                       "(SELECT id FROM courses WHERE slug IN :slugs)")
               .bindparams(sa.bindparam("slugs", value=tuple(ALL_SLUGS), expanding=True)))
    op.execute(sa.text("DELETE FROM courses WHERE slug IN :slugs")
               .bindparams(sa.bindparam("slugs", value=tuple(ALL_SLUGS), expanding=True)))
