"""Baseline: the schema as it stood when migrations were introduced.

Revision ID: 0001
Revises:
Create Date: 2026-09-18

This revision is the whole schema of commit c863a06. It is written so that it is
safe against a database that already exists: each table is created only if it
is missing. That is how a database that predates Alembic — the development
SQLite file, or a copy of production taken before this release — adopts
migrations without a single table being dropped or rebuilt:

    1. backend/app/migrations.py brings an old database up to this shape (the
       per-site accounts, academy-wide administrators and paper snapshot steps
       that existed before Alembic);
    2. this revision then creates whatever tables that database never had;
    3. every later revision is an ordinary, incremental change.

A fresh database simply gets every table.

Frozen: this file must never import the application's models. They describe
the schema as it is now; this describes it as it was.
"""
from __future__ import annotations

from alembic import op
import sqlalchemy as sa

revision = "0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    existing = set(sa.inspect(op.get_bind()).get_table_names())

    if 'exam_questions' not in existing:
        op.create_table('exam_questions',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('site', sa.String(length=16), nullable=False),
        sa.Column('qid', sa.String(length=32), nullable=False),
        sa.Column('level', sa.String(length=8), nullable=False),
        sa.Column('kind', sa.String(length=32), nullable=False),
        sa.Column('category', sa.String(length=48), nullable=False),
        sa.Column('difficulty', sa.String(length=16), nullable=False),
        sa.Column('prompt', sa.Text(), nullable=False),
        sa.Column('passage', sa.Text(), nullable=False),
        sa.Column('options', sa.JSON(), nullable=False),
        sa.Column('answer_index', sa.Integer(), nullable=False),
        sa.Column('explanation', sa.Text(), nullable=False),
        sa.Column('source', sa.String(length=64), nullable=False),
        sa.Column('meta', sa.JSON(), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('site', 'qid', name='uq_exam_question_site_qid')
        )
        with op.batch_alter_table('exam_questions', schema=None) as batch_op:
            batch_op.create_index(batch_op.f('ix_exam_questions_level'), ['level'], unique=False)
            batch_op.create_index('ix_exam_questions_pool', ['site', 'level', 'is_active'], unique=False)
            batch_op.create_index(batch_op.f('ix_exam_questions_site'), ['site'], unique=False)
            batch_op.create_index(batch_op.f('ix_exam_questions_source'), ['source'], unique=False)

    if 'users' not in existing:
        op.create_table('users',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('site', sa.String(length=16), nullable=False),
        sa.Column('email', sa.String(length=255), nullable=False),
        sa.Column('email_display', sa.String(length=255), nullable=False),
        sa.Column('full_name', sa.String(length=120), nullable=False),
        sa.Column('role', sa.String(length=16), nullable=False),
        sa.Column('password_hash', sa.Text(), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=False),
        sa.Column('must_change_password', sa.Boolean(), nullable=False),
        sa.Column('failed_attempts', sa.Integer(), nullable=False),
        sa.Column('locked_until', sa.DateTime(timezone=True), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('last_login_at', sa.DateTime(timezone=True), nullable=True),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('site', 'email', name='uq_users_site_email')
        )
        with op.batch_alter_table('users', schema=None) as batch_op:
            batch_op.create_index(batch_op.f('ix_users_email'), ['email'], unique=False)
            batch_op.create_index(batch_op.f('ix_users_site'), ['site'], unique=False)

    if 'audit_log' not in existing:
        op.create_table('audit_log',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('site', sa.String(length=16), nullable=False),
        sa.Column('actor_id', sa.Integer(), nullable=True),
        sa.Column('actor_email', sa.String(length=255), nullable=False),
        sa.Column('action', sa.String(length=64), nullable=False),
        sa.Column('target_email', sa.String(length=255), nullable=False),
        sa.Column('detail', sa.JSON(), nullable=False),
        sa.Column('ip', sa.String(length=64), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(['actor_id'], ['users.id'], ondelete='SET NULL'),
        sa.PrimaryKeyConstraint('id')
        )
        with op.batch_alter_table('audit_log', schema=None) as batch_op:
            batch_op.create_index(batch_op.f('ix_audit_log_action'), ['action'], unique=False)
            batch_op.create_index(batch_op.f('ix_audit_log_created_at'), ['created_at'], unique=False)
            batch_op.create_index(batch_op.f('ix_audit_log_site'), ['site'], unique=False)

    if 'exam_attempts' not in existing:
        op.create_table('exam_attempts',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('site', sa.String(length=16), nullable=False),
        sa.Column('level', sa.String(length=8), nullable=False),
        sa.Column('seed', sa.Integer(), nullable=False),
        sa.Column('question_ids', sa.JSON(), nullable=False),
        sa.Column('started_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('expires_at', sa.DateTime(timezone=True), nullable=True),
        sa.Column('submitted_at', sa.DateTime(timezone=True), nullable=True),
        sa.Column('status', sa.String(length=16), nullable=False),
        sa.Column('paper', sa.JSON(), nullable=False),
        sa.Column('score', sa.Integer(), nullable=False),
        sa.Column('percentage', sa.Integer(), nullable=False),
        sa.Column('passed', sa.Boolean(), nullable=False),
        sa.Column('time_limit_s', sa.Integer(), nullable=False),
        sa.Column('pass_mark', sa.Integer(), nullable=False),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id')
        )
        with op.batch_alter_table('exam_attempts', schema=None) as batch_op:
            batch_op.create_index(batch_op.f('ix_exam_attempts_level'), ['level'], unique=False)
            batch_op.create_index(batch_op.f('ix_exam_attempts_site'), ['site'], unique=False)
            batch_op.create_index(batch_op.f('ix_exam_attempts_status'), ['status'], unique=False)
            batch_op.create_index(batch_op.f('ix_exam_attempts_user_id'), ['user_id'], unique=False)
            batch_op.create_index('ix_exam_attempts_user_site', ['user_id', 'site', 'level'], unique=False)

    if 'papers' not in existing:
        op.create_table('papers',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('seed', sa.Integer(), nullable=False),
        sa.Column('question_ids', sa.JSON(), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('completed_at', sa.DateTime(timezone=True), nullable=True),
        sa.Column('is_active', sa.Boolean(), nullable=False),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id')
        )
        with op.batch_alter_table('papers', schema=None) as batch_op:
            batch_op.create_index(batch_op.f('ix_papers_is_active'), ['is_active'], unique=False)
            batch_op.create_index(batch_op.f('ix_papers_user_id'), ['user_id'], unique=False)

    if 'platform_progress' not in existing:
        op.create_table('platform_progress',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('platform', sa.String(length=16), nullable=False),
        sa.Column('data', sa.JSON(), nullable=False),
        sa.Column('revision', sa.Integer(), nullable=False),
        sa.Column('size_bytes', sa.Integer(), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('user_id', 'platform', name='uq_progress_user_platform')
        )
        with op.batch_alter_table('platform_progress', schema=None) as batch_op:
            batch_op.create_index(batch_op.f('ix_platform_progress_user_id'), ['user_id'], unique=False)

    if 'refresh_tokens' not in existing:
        op.create_table('refresh_tokens',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('token_hash', sa.String(length=128), nullable=False),
        sa.Column('expires_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('revoked_at', sa.DateTime(timezone=True), nullable=True),
        sa.Column('user_agent', sa.String(length=255), nullable=False),
        sa.Column('ip', sa.String(length=64), nullable=False),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id')
        )
        with op.batch_alter_table('refresh_tokens', schema=None) as batch_op:
            batch_op.create_index(batch_op.f('ix_refresh_tokens_token_hash'), ['token_hash'], unique=True)
            batch_op.create_index(batch_op.f('ix_refresh_tokens_user_id'), ['user_id'], unique=False)

    if 'answers' not in existing:
        op.create_table('answers',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('paper_id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('question_id', sa.Integer(), nullable=False),
        sa.Column('choice_index', sa.Integer(), nullable=False),
        sa.Column('is_correct', sa.Boolean(), nullable=False),
        sa.Column('answered_at', sa.DateTime(timezone=True), nullable=False),
        sa.Column('elapsed_ms', sa.Integer(), nullable=True),
        sa.ForeignKeyConstraint(['paper_id'], ['papers.id'], ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('paper_id', 'question_id', name='uq_answer_paper_question')
        )
        with op.batch_alter_table('answers', schema=None) as batch_op:
            batch_op.create_index(batch_op.f('ix_answers_paper_id'), ['paper_id'], unique=False)
            batch_op.create_index(batch_op.f('ix_answers_question_id'), ['question_id'], unique=False)
            batch_op.create_index(batch_op.f('ix_answers_user_id'), ['user_id'], unique=False)

    if 'exam_responses' not in existing:
        op.create_table('exam_responses',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('attempt_id', sa.Integer(), nullable=False),
        sa.Column('question_id', sa.Integer(), nullable=False),
        sa.Column('choice_index', sa.Integer(), nullable=True),
        sa.Column('is_correct', sa.Boolean(), nullable=False),
        sa.Column('flagged', sa.Boolean(), nullable=False),
        sa.Column('answered_at', sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(['attempt_id'], ['exam_attempts.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('attempt_id', 'question_id', name='uq_exam_response_attempt_question')
        )
        with op.batch_alter_table('exam_responses', schema=None) as batch_op:
            batch_op.create_index(batch_op.f('ix_exam_responses_attempt_id'), ['attempt_id'], unique=False)
            batch_op.create_index(batch_op.f('ix_exam_responses_question_id'), ['question_id'], unique=False)

    if 'reveals' not in existing:
        op.create_table('reveals',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('paper_id', sa.Integer(), nullable=False),
        sa.Column('user_id', sa.Integer(), nullable=False),
        sa.Column('question_id', sa.Integer(), nullable=False),
        sa.Column('revealed_at', sa.DateTime(timezone=True), nullable=False),
        sa.ForeignKeyConstraint(['paper_id'], ['papers.id'], ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('paper_id', 'question_id', name='uq_reveal_paper_question')
        )
        with op.batch_alter_table('reveals', schema=None) as batch_op:
            batch_op.create_index(batch_op.f('ix_reveals_paper_id'), ['paper_id'], unique=False)
            batch_op.create_index(batch_op.f('ix_reveals_question_id'), ['question_id'], unique=False)
            batch_op.create_index(batch_op.f('ix_reveals_user_id'), ['user_id'], unique=False)


def downgrade() -> None:
    # Going below the baseline means dropping every table, including every
    # account and every result. That is not a migration; it is data loss.
    # Restore from a backup instead (README.md, "Backups and restore").
    raise RuntimeError(
        "Refusing to downgrade below the baseline: it would drop every table. "
        "Restore a backup instead.")
