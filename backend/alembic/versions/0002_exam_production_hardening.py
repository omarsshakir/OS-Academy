"""Examination tables: constraints and indexes for many students at once.

Revision ID: 0002
Revises: 0001
Create Date: 2026-09-18

Every change here answers a specific query or race in routers/exams.py:

* uq_exam_attempts_one_live — a partial unique index: at most one
  in-progress attempt per (learner, site). Two "start" requests arriving in the
  same instant used to be able to insert two live papers; now the second insert
  fails and the API returns the first paper.
* ix_exam_attempts_history (user_id, site, status, started_at) — the live-paper
  lookup and the history list, newest first. Replaces ix_exam_attempts_user_site
  (user_id, site, level), which no query used in that order.
* ix_exam_attempts_started_at — the administrators' list of recent sittings.
* exam_responses loses ix_exam_responses_attempt_id and
  ix_exam_responses_question_id. The unique (attempt_id, question_id)
  constraint already indexes every lookup by attempt, nothing looks responses up
  by question alone, and this table takes a write on every answer a student
  saves — the hottest write path in an exam.
* CHECK constraints on attempt status, percentage, and answer/choice indexes:
  the application already never writes anything else, and now neither can
  anything else.
* exam_attempts.last_activity_at — when the learner last saved something.
* exam_attempts.paper becomes NOT NULL. Databases upgraded by the pre-Alembic
  step 3 added it as nullable; any NULL becomes an empty snapshot first.

Nothing is deleted or rewritten silently. If the data would violate a new
constraint — two live papers for one learner, an unknown status — the
migration stops and says so, and nothing is changed.

SQLite note: the batch operations below rebuild tables. env.py switches
foreign keys off around the migration, because a rebuild drops the old table
and ON DELETE CASCADE would otherwise empty exam_responses along with it. The
partial unique index is created after the rebuilds, because a later rebuild of
exam_attempts would need to recreate it explicitly.
"""
from __future__ import annotations

from alembic import op
import sqlalchemy as sa

revision = "0002"
down_revision = "0001"
branch_labels = None
depends_on = None

LIVE = sa.text("status = 'in_progress'")
STATUSES = "('in_progress', 'submitted', 'expired')"


def _indexes(table: str) -> set[str]:
    return {ix["name"] for ix in sa.inspect(op.get_bind()).get_indexes(table)}


def _columns(table: str) -> set[str]:
    return {c["name"] for c in sa.inspect(op.get_bind()).get_columns(table)}


def upgrade() -> None:
    bind = op.get_bind()

    # ---- refuse to proceed on data a new constraint would reject ----------
    duplicates = bind.execute(sa.text(
        "SELECT user_id, site, COUNT(*) FROM exam_attempts "
        "WHERE status = 'in_progress' GROUP BY user_id, site HAVING COUNT(*) > 1"
    )).all()
    if duplicates:
        raise RuntimeError(
            "Cannot add the one-live-paper constraint: these learners have more than "
            f"one exam in progress on a site: {duplicates[:10]}. Submit or remove the "
            "extra attempts, then run the migration again. Nothing was changed.")
    unknown = bind.execute(sa.text(
        f"SELECT COUNT(*) FROM exam_attempts WHERE status NOT IN {STATUSES}")).scalar()
    if unknown:
        raise RuntimeError(
            f"{unknown} exam attempt(s) have a status outside {STATUSES}. "
            "Nothing was changed.")

    # ---- users: one shape of the (site, email) rule -------------------------
    # Databases upgraded by the pre-Alembic per-site step enforce "one account
    # per address per site" with a unique INDEX; fresh ones with a unique
    # CONSTRAINT. The rule is the same, but a migrated schema should not depend
    # on how old the database is, so the index form becomes the constraint.
    # Nothing about the data changes; duplicates cannot exist, the index
    # already forbade them.
    inspector = sa.inspect(bind)
    has_index = "uq_users_site_email" in _indexes("users")
    has_constraint = any(u["name"] == "uq_users_site_email"
                         for u in inspector.get_unique_constraints("users"))
    if has_index and not has_constraint:
        with op.batch_alter_table("users") as batch:
            batch.drop_index("uq_users_site_email")
            batch.create_unique_constraint("uq_users_site_email", ["site", "email"])

    # ---- exam_attempts ------------------------------------------------------
    bind.execute(sa.text("UPDATE exam_attempts SET paper = '[]' WHERE paper IS NULL"))
    existing = _indexes("exam_attempts")
    with op.batch_alter_table("exam_attempts") as batch:
        # 32 random bits do not fit a signed 32-bit INTEGER. SQLite never
        # noticed; PostgreSQL rejected about half of all exam starts.
        batch.alter_column("seed", existing_type=sa.Integer(), type_=sa.BigInteger(),
                           existing_nullable=False)
        if "last_activity_at" not in _columns("exam_attempts"):
            batch.add_column(sa.Column("last_activity_at", sa.DateTime(timezone=True),
                                       nullable=True))
        batch.alter_column("paper", existing_type=sa.JSON(), nullable=False)
        if "ix_exam_attempts_user_site" in existing:
            batch.drop_index("ix_exam_attempts_user_site")
        batch.create_index("ix_exam_attempts_history",
                           ["user_id", "site", "status", "started_at"])
        batch.create_index("ix_exam_attempts_started_at", ["started_at"])
        batch.create_check_constraint("ck_exam_attempts_status", f"status IN {STATUSES}")
        batch.create_check_constraint("ck_exam_attempts_percentage",
                                      "percentage >= 0 AND percentage <= 100")

    # After the rebuild (see the note above).
    op.create_index("uq_exam_attempts_one_live", "exam_attempts", ["user_id", "site"],
                    unique=True, sqlite_where=LIVE, postgresql_where=LIVE)

    # ---- exam_responses -----------------------------------------------------
    existing = _indexes("exam_responses")
    with op.batch_alter_table("exam_responses") as batch:
        for name in ("ix_exam_responses_attempt_id", "ix_exam_responses_question_id"):
            if name in existing:
                batch.drop_index(name)
        batch.create_check_constraint("ck_exam_responses_choice_index",
                                      "choice_index IS NULL OR choice_index >= 0")

    # ---- exam_questions -----------------------------------------------------
    with op.batch_alter_table("exam_questions") as batch:
        batch.create_check_constraint("ck_exam_questions_answer_index", "answer_index >= 0")

    # ---- papers (AIGoPath's Exam Hall) --------------------------------------
    # The same 32-bit seed, the same overflow: without this the Exam Hall would
    # fail about half of its paper draws on PostgreSQL. The column type only;
    # the Exam Hall's behaviour is unchanged.
    with op.batch_alter_table("papers") as batch:
        batch.alter_column("seed", existing_type=sa.Integer(), type_=sa.BigInteger(),
                           existing_nullable=False)


def downgrade() -> None:
    # Seeds stay BIGINT on the way down: narrowing them could not hold the
    # values already stored.
    with op.batch_alter_table("exam_questions") as batch:
        batch.drop_constraint("ck_exam_questions_answer_index", type_="check")

    with op.batch_alter_table("exam_responses") as batch:
        batch.drop_constraint("ck_exam_responses_choice_index", type_="check")
        batch.create_index("ix_exam_responses_attempt_id", ["attempt_id"])
        batch.create_index("ix_exam_responses_question_id", ["question_id"])

    op.drop_index("uq_exam_attempts_one_live", table_name="exam_attempts")
    with op.batch_alter_table("exam_attempts") as batch:
        batch.drop_constraint("ck_exam_attempts_percentage", type_="check")
        batch.drop_constraint("ck_exam_attempts_status", type_="check")
        batch.drop_index("ix_exam_attempts_started_at")
        batch.drop_index("ix_exam_attempts_history")
        batch.create_index("ix_exam_attempts_user_site", ["user_id", "site", "level"])
        batch.drop_column("last_activity_at")
