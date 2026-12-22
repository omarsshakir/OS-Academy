# -*- coding: utf-8 -*-
"""The technology bundle's description stops describing a payment plan.

Revision 0010 wrote this description for `aigopath` (Full Technology Courses):

    "... Application Development and User Interface Development. Paid as 10
    daily payments of $300; the courses open once all $3,000 has been verified."

Nothing is paid for any more: the academy administrator provides student
accounts and assigns their courses. The description is public — the catalogue
endpoint returns it, and the GitHub Pages showcase publishes it — so the
sentence about payments goes, and the list of courses stays.

Only that exact text is replaced. A description an administrator has already
rewritten is left alone, and so is every price, product, enrollment, purchase
and payment row: this changes one string and nothing else.

Revision ID: 0015
Revises: 0014
"""
from __future__ import annotations

import datetime as dt

import sqlalchemy as sa
from alembic import op

revision = "0015"
down_revision = "0014"
branch_labels = None
depends_on = None

BUNDLE = "aigopath"
COURSES = (
    "Every technology course the academy teaches today, in one enrolment: Python "
    "Programming Basics, Artificial Intelligence, Cybersecurity, Data Analysis, "
    "Application Development and User Interface Development."
)
OLD_BLURB = COURSES + (
    " Paid as 10 daily payments of $300; the courses open once all $3,000 has been verified."
)
NEW_BLURB = COURSES


def _swap(old: str, new: str) -> None:
    op.get_bind().execute(
        sa.text("UPDATE products SET description = :new, updated_at = :now "
                "WHERE slug = :slug AND description = :old")
        .bindparams(new=new, old=old, slug=BUNDLE, now=dt.datetime.now(dt.timezone.utc)))


def upgrade() -> None:
    _swap(OLD_BLURB, NEW_BLURB)


def downgrade() -> None:
    _swap(NEW_BLURB, OLD_BLURB)
