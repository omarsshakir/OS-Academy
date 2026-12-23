"""Open access: no accounts, no enrollments; examinations belong to a browser.

Revision ID: 0016
Revises: 0015

OS Academy became an open learning platform. Every course, lesson and
examination is open to every visitor without signing in, so the server no
longer has accounts, sessions, password and verification links, emails,
enrollments, products, payments, saved progress or an audit log of
administrators' actions. Their tables are dropped:

    users, refresh_tokens, account_tokens, email_outbox, platform_progress,
    audit_log, courses, products, product_courses, course_waitlist,
    course_enrollments, purchases, installment_plans, installment_credits,
    installment_charges, commerce_events, payment_amount_slots, payments,
    payment_reviews, test_deposits

The examination tables stay, re-keyed. A sitting used to belong to a user; it
now belongs to an anonymous learner key — the SHA-256 of a random value the
browser keeps (app/deps.py). `papers`, `answers`, `reveals`, `exam_attempts`
and `exam_responses` are recreated with a `learner_key` column in place of
`user_id`. Their old rows belonged to accounts that no longer exist and that no
browser could be matched to, so they are not carried over.

`exam_questions` (the language banks) is untouched, and so is
`service_status`, apart from the rows of the email worker, which is gone.

This cannot be undone in place: the accounts are not recoverable from what is
left. `python backend/manage.py migrate` backs the database up before applying
it, and so does the automatic migration of a development SQLite file
(database.migrate). To go back, restore that backup and the previous release.

Frozen: this file must never import the application's models.
"""
from __future__ import annotations

import sqlalchemy as sa
from alembic import op

revision = "0016"
down_revision = "0015"
branch_labels = None
depends_on = None

# Children before parents, so PostgreSQL's foreign keys never object.
DROPPED = (
    "payment_reviews", "payments", "payment_amount_slots",
    "installment_charges", "installment_credits", "installment_plans",
    "course_enrollments", "course_waitlist", "purchases",
    "product_courses", "products", "courses",
    "commerce_events", "test_deposits",
    "account_tokens", "email_outbox", "refresh_tokens", "platform_progress", "audit_log",
    # Recreated below with a learner key.
    "exam_responses", "exam_attempts", "reveals", "answers", "papers",
    "users",
)
KEY = 64   # a SHA-256 in hex


def upgrade() -> None:
    bind = op.get_bind()
    existing = set(sa.inspect(bind).get_table_names())
    for table in DROPPED:
        if table in existing:
            op.drop_table(table)

    if "service_status" in existing:
        # Only the Cloudflare check still records its status.
        op.execute(sa.text("DELETE FROM service_status WHERE key <> 'health.cloudflare'"))

    op.create_table(
        "papers",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("learner_key", sa.String(length=KEY), nullable=False),
        sa.Column("seed", sa.BigInteger(), nullable=False),
        sa.Column("question_ids", sa.JSON(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("completed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("is_active", sa.Boolean(), nullable=False),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("ix_papers_learner_active", "papers", ["learner_key", "is_active"])
    op.create_index("ix_papers_created_at", "papers", ["created_at"])

    op.create_table(
        "answers",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("paper_id", sa.Integer(), nullable=False),
        sa.Column("learner_key", sa.String(length=KEY), nullable=False),
        sa.Column("question_id", sa.Integer(), nullable=False),
        sa.Column("choice_index", sa.Integer(), nullable=False),
        sa.Column("is_correct", sa.Boolean(), nullable=False),
        sa.Column("answered_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("elapsed_ms", sa.Integer(), nullable=True),
        sa.ForeignKeyConstraint(["paper_id"], ["papers.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("paper_id", "question_id", name="uq_answer_paper_question"),
    )
    op.create_index("ix_answers_paper_id", "answers", ["paper_id"])
    op.create_index("ix_answers_learner_key", "answers", ["learner_key"])
    op.create_index("ix_answers_question_id", "answers", ["question_id"])

    op.create_table(
        "reveals",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("paper_id", sa.Integer(), nullable=False),
        sa.Column("learner_key", sa.String(length=KEY), nullable=False),
        sa.Column("question_id", sa.Integer(), nullable=False),
        sa.Column("revealed_at", sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(["paper_id"], ["papers.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("paper_id", "question_id", name="uq_reveal_paper_question"),
    )
    op.create_index("ix_reveals_paper_id", "reveals", ["paper_id"])
    op.create_index("ix_reveals_learner_key", "reveals", ["learner_key"])
    op.create_index("ix_reveals_question_id", "reveals", ["question_id"])

    op.create_table(
        "exam_attempts",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("learner_key", sa.String(length=KEY), nullable=False),
        sa.Column("site", sa.String(length=16), nullable=False),
        sa.Column("level", sa.String(length=8), nullable=False),
        sa.Column("seed", sa.BigInteger(), nullable=False),
        sa.Column("question_ids", sa.JSON(), nullable=False),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("expires_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("submitted_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("last_activity_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("status", sa.String(length=16), nullable=False),
        sa.Column("paper", sa.JSON(), nullable=False),
        sa.Column("score", sa.Integer(), nullable=False),
        sa.Column("percentage", sa.Integer(), nullable=False),
        sa.Column("passed", sa.Boolean(), nullable=False),
        sa.Column("time_limit_s", sa.Integer(), nullable=False),
        sa.Column("pass_mark", sa.Integer(), nullable=False),
        sa.CheckConstraint("status IN ('in_progress', 'submitted', 'expired')",
                           name="ck_exam_attempts_status"),
        sa.CheckConstraint("percentage >= 0 AND percentage <= 100",
                           name="ck_exam_attempts_percentage"),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index("uq_exam_attempts_one_live", "exam_attempts", ["learner_key", "site"],
                    unique=True,
                    sqlite_where=sa.text("status = 'in_progress'"),
                    postgresql_where=sa.text("status = 'in_progress'"))
    op.create_index("ix_exam_attempts_history", "exam_attempts",
                    ["learner_key", "site", "status", "started_at"])
    op.create_index("ix_exam_attempts_started_at", "exam_attempts", ["started_at"])
    op.create_index("ix_exam_attempts_site", "exam_attempts", ["site"])
    op.create_index("ix_exam_attempts_level", "exam_attempts", ["level"])
    op.create_index("ix_exam_attempts_status", "exam_attempts", ["status"])

    op.create_table(
        "exam_responses",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("attempt_id", sa.Integer(), nullable=False),
        sa.Column("question_id", sa.Integer(), nullable=False),
        sa.Column("choice_index", sa.Integer(), nullable=True),
        sa.Column("is_correct", sa.Boolean(), nullable=False),
        sa.Column("flagged", sa.Boolean(), nullable=False),
        sa.Column("answered_at", sa.DateTime(timezone=True), nullable=False),
        sa.CheckConstraint("choice_index IS NULL OR choice_index >= 0",
                           name="ck_exam_responses_choice_index"),
        sa.ForeignKeyConstraint(["attempt_id"], ["exam_attempts.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("attempt_id", "question_id",
                            name="uq_exam_response_attempt_question"),
    )


def downgrade() -> None:
    raise RuntimeError(
        "Revision 0016 removed the accounts, enrollments and payment records, and they cannot "
        "be rebuilt from what is left. To go back, restore the backup taken before the "
        "upgrade (manage.py migrate writes one; a development SQLite file is copied to "
        "backend/backups/) and run the previous release.")
