# -*- coding: utf-8 -*-
"""The approved sixteen: the catalogue reduced to what the academy will teach.

Revision ID: 0009
Revises: 0008
Create Date: 2026-09-26

WHAT THIS IS

A catalogue decision, applied to the catalogue table and nothing else. The
roadmap announced fifty-two subjects across five families. Sixteen are
approved, in two families; the other thirty-six are withdrawn.

  Technology (10)  Python Programming Basics, Artificial Intelligence,
                   Cybersecurity, Data Analysis, Application Development and
                   User Interface Development, which are taught today; and
                   Web Development, Automation, Mobile App Development and
                   Robotics, which are announced.
  Languages   (6)  English, Turkish and Kurdish, which are taught today; and
                   Arabic, Spanish and Persian, which are announced.

WHY THESE ROWS ARE SAFE TO DELETE

Every withdrawn course is status='coming_soon', and in this schema that means
something exact rather than cosmetic: no product_courses row reaches it, so no
product sells it, so no enrollment can name it, and no purchase, payment or
learner's progress can refer to it. What is being removed is a catalogue entry
and nothing else.

That is asserted rather than assumed. upgrade() looks for a product behind each
course before deleting it and skips any course that has one, leaving the row
untouched. A mistake in the list below therefore costs a stale catalogue row,
never a learner's entitlement.

The one relationship a withdrawn course can legitimately have is a waitlist
entry: somebody asked to be told when it opened. Interest is not a transaction,
and there is now nothing to be told, so those rows go with the course — exactly
as revision 0008's own downgrade removes them.

WHAT THIS DOES NOT TOUCH

No purchase, payment, enrollment, progress, account or audit row is read or
written here. The six technology products, the three language products and the
Technology Complete Bundle keep their prices and their product_courses rows
precisely as revision 0007 wrote them.

TWO COURSES CHANGE RATHER THAN GO

  * Robotics moves from Engineering to Technology, the only family it can be
    browsed under once Engineering is withdrawn. Its slug does not change, so
    any waitlist entry against it survives the move.
  * Python Programming is retitled "Python Programming Basics". A title is what
    a learner reads; the slug stays `python-programming`, because that is what
    product_courses, the product of the same name, the page guard's segments
    and every existing enrollment resolve through. Renaming a display string
    must never move an entitlement.

Revisions 0007 and 0008 are left exactly as they were written. They record what
the catalogue was on the day they ran, which is still true; this revision
records the day it changed.
"""
from __future__ import annotations

import datetime as dt

import sqlalchemy as sa
from alembic import op

revision = "0009"
down_revision = "0008"
branch_labels = None
depends_on = None


# The thirty-six withdrawn courses, as they stood before this revision:
# (slug, site, title, description, category, sort_order). Every one carries
# status='coming_soon' and empty segments, which is why downgrade() can restore
# them in full from this table alone.
WITHDRAWN: list[tuple[str, str, str, str, str, int]] = [
    ('learn-german', 'english', 'Learn German',
     'German from the beginning.',
     'languages', 24),
    ('cloud-computing', 'programming', 'Cloud Computing',
     'Running and scaling software on cloud infrastructure.',
     'technology', 102),
    ('devops', 'programming', 'DevOps',
     'Automating the path from code to running service.',
     'technology', 103),
    ('software-engineering', 'programming', 'Software Engineering',
     'Designing, building and maintaining software as a discipline.',
     'technology', 104),
    ('database-engineering', 'programming', 'Database Engineering',
     'Designing, querying and operating databases.',
     'technology', 105),
    ('network-engineering', 'programming', 'Network Engineering',
     'Designing and operating the networks systems run on.',
     'technology', 106),
    ('operating-systems', 'programming', 'Operating Systems',
     'How an operating system manages memory, processes and files.',
     'technology', 107),
    ('algorithms-and-data-structures', 'programming', 'Algorithms & Data Structures',
     'The structures and methods behind efficient programs.',
     'technology', 108),
    ('computer-networks', 'programming', 'Computer Networks',
     'How machines talk to each other, protocol by protocol.',
     'technology', 109),
    ('engineering', 'programming', 'Engineering',
     'Engineering thinking: systems, mathematics, design and technical problem solving.',
     'engineering', 201),
    ('electrical-engineering', 'programming', 'Electrical Engineering',
     'Circuits, power and electrical systems.',
     'engineering', 202),
    ('electronics', 'programming', 'Electronics',
     'Components, circuits and the boards built from them.',
     'engineering', 203),
    ('mechanical-engineering', 'programming', 'Mechanical Engineering',
     'Mechanics, materials and machines.',
     'engineering', 204),
    ('embedded-systems', 'programming', 'Embedded Systems',
     'Software written for the hardware it runs on.',
     'engineering', 206),
    ('internet-of-things', 'programming', 'Internet of Things',
     'Connected devices, and the systems that collect from them.',
     'engineering', 207),
    ('computer-engineering', 'programming', 'Computer Engineering',
     'Where computer hardware and software meet.',
     'engineering', 208),
    ('systems-engineering', 'programming', 'Systems Engineering',
     'Designing whole systems, and the parts that must fit together.',
     'engineering', 209),
    ('industrial-engineering', 'programming', 'Industrial Engineering',
     'Processes, operations and making work more efficient.',
     'engineering', 210),
    ('ux-ui-design', 'programming', 'UX/UI Design',
     'Designing interfaces around what people are trying to do.',
     'design', 301),
    ('product-design', 'programming', 'Product Design',
     'Taking a product from a problem to something people use.',
     'design', 302),
    ('graphic-design', 'programming', 'Graphic Design',
     'Composition, type and colour in visual communication.',
     'design', 303),
    ('3d-design', 'programming', '3D Design',
     'Modelling, texturing and rendering in three dimensions.',
     'design', 304),
    ('game-development', 'programming', 'Game Development',
     'Building games: mechanics, engines and interaction.',
     'design', 305),
    ('business-analytics', 'programming', 'Business Analytics',
     'Reading business data and deciding what it means.',
     'business', 401),
    ('project-management', 'programming', 'Project Management',
     'Planning work, tracking it and delivering it.',
     'business', 402),
    ('entrepreneurship', 'programming', 'Entrepreneurship',
     'Starting something, and the work of keeping it running.',
     'business', 403),
    ('digital-marketing', 'programming', 'Digital Marketing',
     'Reaching an audience online and measuring whether it worked.',
     'business', 404),
    ('technical-writing', 'programming', 'Technical Writing',
     'Explaining technical work so that somebody else can act on it.',
     'business', 405),
    ('research-skills', 'programming', 'Research Skills',
     'Finding sources, judging them and building an argument.',
     'business', 406),
    ('learn-french', 'english', 'Learn French',
     'A French course is in preparation.',
     'languages', 502),
    ('learn-italian', 'english', 'Learn Italian',
     'An Italian course is in preparation.',
     'languages', 503),
    ('learn-russian', 'english', 'Learn Russian',
     'A Russian course is in preparation.',
     'languages', 504),
    ('learn-japanese', 'english', 'Learn Japanese',
     'A Japanese course is in preparation.',
     'languages', 505),
    ('learn-korean', 'english', 'Learn Korean',
     'A Korean course is in preparation.',
     'languages', 506),
    ('learn-chinese', 'english', 'Learn Chinese',
     'A Chinese course is in preparation.',
     'languages', 507),
    ('learn-portuguese', 'english', 'Learn Portuguese',
     'A Portuguese course is in preparation.',
     'languages', 508),
]

WITHDRAWN_SLUGS = [row[0] for row in WITHDRAWN]

# Python's slug is deliberately absent from both sides of this rename: only the
# title moves.
PYTHON_SLUG = "python-programming"
OLD_TITLE = "Python Programming"
NEW_TITLE = "Python Programming Basics"

# The bundle's description lists the courses it opens by name, and one of those
# names is changing. It is shown at checkout, so it has to agree with the card.
BUNDLE = "aigopath"
OLD_BLURB = (
    "All six technology courses in one bundle: Python Programming, Artificial "
    "Intelligence, Cybersecurity, Data Analysis, Application Development and "
    "User Interface Development."
)
NEW_BLURB = OLD_BLURB.replace(OLD_TITLE, NEW_TITLE)

# Robotics keeps its place in the announced order, immediately after Mobile App
# Development, rather than trailing the languages on the number it was given as
# an engineering course.
ROBOTICS_ORDER = 102
ROBOTICS_WAS = ("engineering", 205)


def _sold(conn, slugs: list[str]) -> set[str]:
    """Which of these courses a product reaches — the deletion's safety net.

    An enrollment names a product and a product reaches courses through
    product_courses, so a course with a row here is one an entitlement can
    resolve to. None of the withdrawn courses should have one; if any does, the
    approved list disagrees with the commercial data and the row is left alone.
    """
    if not slugs:
        return set()
    rows = conn.execute(
        sa.text("SELECT c.slug FROM courses c "
                "JOIN product_courses pc ON pc.course_id = c.id "
                "WHERE c.slug IN :slugs")
        .bindparams(sa.bindparam("slugs", value=tuple(slugs), expanding=True)))
    return {slug for (slug,) in rows}


def upgrade() -> None:
    conn = op.get_bind()

    keep = _sold(conn, WITHDRAWN_SLUGS)
    if keep:
        # Preserved, not deleted, and said out loud: a course something sells
        # is not a catalogue entry to tidy away.
        print(f"0009: preserving {len(keep)} withdrawn course(s) that a product "
              f"still sells: {', '.join(sorted(keep))}")
    remove = [slug for slug in WITHDRAWN_SLUGS if slug not in keep]

    if remove:
        # The waitlist first: it points at the course, so it goes first.
        conn.execute(
            sa.text("DELETE FROM course_waitlist WHERE course_id IN "
                    "(SELECT id FROM courses WHERE slug IN :slugs)")
            .bindparams(sa.bindparam("slugs", value=tuple(remove), expanding=True)))
        conn.execute(
            sa.text("DELETE FROM courses WHERE slug IN :slugs")
            .bindparams(sa.bindparam("slugs", value=tuple(remove), expanding=True)))

    # Robotics changes family; its slug, and any waitlist row against it, do not.
    conn.execute(
        sa.text("UPDATE courses SET category = 'technology', sort_order = :order, "
                "updated_at = :now WHERE slug = 'robotics'")
        .bindparams(order=ROBOTICS_ORDER, now=dt.datetime.now(dt.timezone.utc)))

    # The title a learner reads. The slug is untouched, so every enrollment,
    # product_courses row and guarded segment resolves exactly as before.
    conn.execute(
        sa.text("UPDATE courses SET title = :title, updated_at = :now WHERE slug = :slug")
        .bindparams(title=NEW_TITLE, slug=PYTHON_SLUG,
                    now=dt.datetime.now(dt.timezone.utc)))
    conn.execute(
        sa.text("UPDATE products SET description = :new WHERE slug = :slug AND description = :old")
        .bindparams(new=NEW_BLURB, old=OLD_BLURB, slug=BUNDLE))


def downgrade() -> None:
    conn = op.get_bind()
    now = dt.datetime.now(dt.timezone.utc)

    conn.execute(
        sa.text("UPDATE products SET description = :old WHERE slug = :slug AND description = :new")
        .bindparams(new=NEW_BLURB, old=OLD_BLURB, slug=BUNDLE))
    conn.execute(
        sa.text("UPDATE courses SET title = :title, updated_at = :now WHERE slug = :slug")
        .bindparams(title=OLD_TITLE, slug=PYTHON_SLUG, now=now))
    conn.execute(
        sa.text("UPDATE courses SET category = :category, sort_order = :order, "
                "updated_at = :now WHERE slug = 'robotics'")
        .bindparams(category=ROBOTICS_WAS[0], order=ROBOTICS_WAS[1], now=now))

    # The withdrawn courses come back as catalogue rows: announced, sold by
    # nothing, carrying no segments — which is all they ever were. Waitlist
    # entries are not restored, because the rows that held them are gone.
    existing = {slug for (slug,) in conn.execute(
        sa.text("SELECT slug FROM courses WHERE slug IN :slugs")
        .bindparams(sa.bindparam("slugs", value=tuple(WITHDRAWN_SLUGS), expanding=True)))}
    json_type = sa.JSON().with_variant(sa.dialects.postgresql.JSONB, "postgresql")
    courses = sa.table(
        "courses", sa.column("slug", sa.String), sa.column("site", sa.String),
        sa.column("title", sa.String), sa.column("description", sa.Text),
        sa.column("category", sa.String), sa.column("status", sa.String),
        sa.column("segments", json_type), sa.column("sort_order", sa.Integer),
        sa.column("created_at", sa.DateTime(timezone=True)),
        sa.column("updated_at", sa.DateTime(timezone=True)))
    rows = [dict(slug=slug, site=site, title=title, description=description,
                 category=category, status="coming_soon", segments=[],
                 sort_order=sort_order, created_at=now, updated_at=now)
            for slug, site, title, description, category, sort_order in WITHDRAWN
            if slug not in existing]
    if rows:
        op.bulk_insert(courses, rows)
