"""Academy-wide learner accounts: one account per person, many courses.

Revision ID: 0005
Revises: 0004
Create Date: 2026-09-22

Until this revision a learner's account belonged to one site. The same
address could hold a separate account, with a separate password and separate
progress, on Programming, Turkish, Kurdish and English. Since 0004, access to
a course has been an enrollment rather than the account itself, so the site on
the account no longer decided anything that the enrollment did not.

From this revision every learner account is academy-wide (site 'all', which
administrators have had since the per-site upgrade): one sign-in opens the
academy, and enrollments alone decide which courses open.

Accounts that shared an address are merged into one:

* The surviving account is the most recently used TRUSTED one — created by an
  administrator, or with a verified address — and its password is kept. An
  unverified self-sign-up never supplies the password, even if it is the most
  recent: anyone can register an address they do not own, so letting that
  password win would hand them the real owner's merged account. Only when no
  account in the group is trusted does the most recently used one survive.
* Everything the others owned moves to the survivor: enrollments, purchases,
  saved progress, examination attempts, practice papers, answers and reveals.
  None of these can collide in practice, because a site account could only
  ever act on its own site. Each collision is nevertheless checked before
  anything changes, and the migration stops rather than guess.
* The others' sessions and unused email links are deleted, not moved: an old
  cookie then reads as "no such session" instead of looking like a replayed
  token, which would end the survivor's sessions too.
* The address counts as verified if any of the accounts verified it. The
  merged account is deactivated if any of them was, because an
  administrator's deactivation must not be undone by a migration.
* An address that also belongs to an administrator is left exactly as it is.
  Merging a learner into an administrator would give a learner's password the
  administrator's rights. Such accounts keep working as site accounts, and the
  migration names them so an administrator can resolve them.

Every learner gets an audit entry, and every merge a ledger entry that records
which account ids became which, so the history stays traceable in the
append-only ledger whose older rows still name the merged ids.

There is no downgrade: accounts that were merged cannot be split again. Restore
the backup `manage.py migrate` takes before running this revision instead.
"""
from __future__ import annotations

import datetime as dt
import logging
from collections import defaultdict

from alembic import op
import sqlalchemy as sa

revision = "0005"
down_revision = "0004"
branch_labels = None
depends_on = None

ACADEMY = "all"
EPOCH = dt.datetime(1970, 1, 1, tzinfo=dt.timezone.utc)
log = logging.getLogger("alembic.runtime.migration")

USERS = sa.table(
    "users",
    sa.column("id", sa.Integer), sa.column("site", sa.String), sa.column("email", sa.String),
    sa.column("email_display", sa.String), sa.column("full_name", sa.String),
    sa.column("role", sa.String), sa.column("is_active", sa.Boolean),
    sa.column("signup_source", sa.String),
    sa.column("email_verified_at", sa.DateTime(timezone=True)),
    sa.column("terms_accepted_at", sa.DateTime(timezone=True)),
    sa.column("created_at", sa.DateTime(timezone=True)),
    sa.column("last_login_at", sa.DateTime(timezone=True)))

# Tables whose rows follow their owner into the surviving account.
MOVED = ("course_enrollments", "purchases", "platform_progress", "exam_attempts",
         "papers", "answers", "reveals")


def _aware(value):
    if value is None:
        return None
    if isinstance(value, str):
        value = dt.datetime.fromisoformat(value)
    return value if value.tzinfo is not None else value.replace(tzinfo=dt.timezone.utc)


def _trusted(row) -> bool:
    return row.signup_source != "self" or row.email_verified_at is not None


def _recency(row):
    return (_aware(row.last_login_at) or EPOCH, _aware(row.created_at) or EPOCH, row.id)


def choose_survivor(accounts):
    """The account whose password and identity the merged account keeps."""
    pool = [row for row in accounts if _trusted(row)] or list(accounts)
    return max(pool, key=_recency)


def _ids(rows) -> str:
    return ", ".join(str(row) for row in rows)


def _collisions(bind, survivor_id: int, other_ids: list[int]) -> list[str]:
    """Rows that could not all belong to one account. Checked before any change."""
    everyone = [survivor_id, *other_ids]
    problems = []
    checks = {
        "saved progress": ("platform_progress", "platform", ""),
        "a live examination": ("exam_attempts", "site", "AND status = 'in_progress'"),
        "an open checkout": ("purchases", "product_id",
                             "AND status IN ('pending', 'detected', 'confirming')"),
    }
    for label, (table, column, where) in checks.items():
        clash = bind.execute(sa.text(
            f"SELECT {column} FROM {table} WHERE user_id IN ({_ids(everyone)}) {where} "
            f"GROUP BY {column} HAVING COUNT(*) > 1")).all()
        if clash:
            problems.append(f"{label} for {', '.join(str(row[0]) for row in clash)}")
    return problems


def _merge_enrollments(bind, survivor_id: int, other_ids: list[int]) -> list[dict]:
    """Move the others' enrollments over; where both hold a product, keep the
    better one — active before revoked, a purchase before a grant, earliest
    first — and drop the other. Returns what was dropped, for the record."""
    dropped = []
    rows = bind.execute(sa.text(
        "SELECT id, user_id, product_id, status, source, enrolled_at FROM course_enrollments "
        f"WHERE user_id IN ({_ids([survivor_id, *other_ids])})")).all()
    by_product = defaultdict(list)
    for row in rows:
        by_product[row.product_id].append(row)
    for product_id, held in by_product.items():
        if len(held) < 2:
            continue
        keep = min(held, key=lambda r: (r.status != "active", r.source != "purchase",
                                        _aware(r.enrolled_at) or EPOCH, r.id))
        for row in held:
            if row.id != keep.id:
                bind.execute(sa.text("DELETE FROM course_enrollments WHERE id = :id"),
                             {"id": row.id})
                dropped.append({"enrollment_id": row.id, "product_id": product_id,
                                "status": row.status, "source": row.source,
                                "kept_enrollment_id": keep.id})
    return dropped


def upgrade() -> None:
    bind = op.get_bind()
    now = dt.datetime.now(dt.timezone.utc)

    bound = bind.execute(sa.select(USERS).where(USERS.c.site != ACADEMY)
                         .order_by(USERS.c.email, USERS.c.id)).all()
    academy_addresses = set(bind.execute(
        sa.select(USERS.c.email).where(USERS.c.site == ACADEMY)).scalars())

    by_email = defaultdict(list)
    for row in bound:
        by_email[row.email].append(row)

    plans, skipped = [], []
    for email, group in sorted(by_email.items()):
        learners = [row for row in group if row.role != "admin"]
        if not learners:
            continue
        if len(learners) < len(group) or email in academy_addresses:
            skipped.append(email)
            continue
        survivor = choose_survivor(learners)
        others = [row for row in learners if row.id != survivor.id]
        plans.append((survivor, others))

    # Every merge is checked before any row changes, so a problem stops the
    # whole revision with nothing half-done.
    problems = []
    for survivor, others in plans:
        if others:
            found = _collisions(bind, survivor.id, [row.id for row in others])
            if found:
                problems.append(f"{survivor.email}: {'; '.join(found)}")
    if problems:
        raise RuntimeError(
            "Accounts that share an address could not be merged, because they hold records "
            "that cannot belong to one account: " + " | ".join(problems) + ". Resolve these "
            "accounts in the administrator console, then run the migration again.")

    audit_rows, ledger_rows = [], []
    for survivor, others in plans:
        other_ids = [row.id for row in others]
        members = [survivor, *others]
        dropped = []
        if other_ids:
            dropped = _merge_enrollments(bind, survivor.id, other_ids)
            for table in MOVED:
                bind.execute(sa.text(f"UPDATE {table} SET user_id = :survivor "
                                     f"WHERE user_id IN ({_ids(other_ids)})"),
                             {"survivor": survivor.id})
            bind.execute(sa.text(f"UPDATE audit_log SET actor_id = :survivor "
                                 f"WHERE actor_id IN ({_ids(other_ids)})"),
                         {"survivor": survivor.id})
            for table in ("refresh_tokens", "account_tokens"):
                bind.execute(sa.text(f"DELETE FROM {table} WHERE user_id IN ({_ids(other_ids)})"))
            bind.execute(sa.text(f"DELETE FROM users WHERE id IN ({_ids(other_ids)})"))

        verified = [_aware(row.email_verified_at) for row in members if row.email_verified_at]
        accepted = [_aware(row.terms_accepted_at) for row in members if row.terms_accepted_at]
        logins = [_aware(row.last_login_at) for row in members if row.last_login_at]
        bind.execute(USERS.update().where(USERS.c.id == survivor.id).values(
            site=ACADEMY,
            full_name=survivor.full_name or next((r.full_name for r in others if r.full_name), ""),
            email_verified_at=min(verified) if verified else None,
            terms_accepted_at=min(accepted) if accepted else None,
            created_at=min(_aware(row.created_at) or now for row in members),
            last_login_at=max(logins) if logins else None,
            is_active=all(row.is_active for row in members)))

        sites = sorted({row.site for row in members})
        detail = {"from_sites": sites, "account_id": survivor.id}
        if other_ids:
            detail.update(merged_account_ids=other_ids, kept_password_of=survivor.site,
                          deactivated=not all(row.is_active for row in members))
            if dropped:
                detail["duplicate_enrollments_dropped"] = dropped
            ledger_rows.append(dict(
                created_at=now, kind="account.merged", environment="",
                actor_email="migration 0005", user_id=survivor.id,
                previous_state=",".join(sites), new_state=ACADEMY,
                reason="Accounts sharing an address became one academy-wide account.",
                detail={"merged_account_ids": other_ids, "into_account_id": survivor.id,
                        "sites": sites}))
        audit_rows.append(dict(
            site=survivor.site, actor_email="migration 0005",
            action="account.merged" if other_ids else "account.unified",
            target_email=survivor.email_display, ip="", created_at=now, detail=detail))

    if audit_rows:
        op.bulk_insert(sa.table(
            "audit_log", sa.column("site", sa.String), sa.column("actor_email", sa.String),
            sa.column("action", sa.String), sa.column("target_email", sa.String),
            sa.column("detail", sa.JSON), sa.column("ip", sa.String),
            sa.column("created_at", sa.DateTime(timezone=True))), audit_rows)
    if ledger_rows:
        op.bulk_insert(sa.table(
            "commerce_events", sa.column("created_at", sa.DateTime(timezone=True)),
            sa.column("kind", sa.String), sa.column("environment", sa.String),
            sa.column("actor_email", sa.String), sa.column("user_id", sa.Integer),
            sa.column("previous_state", sa.String), sa.column("new_state", sa.String),
            sa.column("reason", sa.Text), sa.column("detail", sa.JSON)), ledger_rows)

    merged = sum(1 for _, others in plans if others)
    log.info("Academy-wide accounts: %d learner account(s) unified, %d address(es) merged.",
             len(plans), merged)
    for email in skipped:
        log.warning("Left on its own site: %s is also an administrator's address. Give the "
                    "learner account a different address, then it can become academy-wide.", email)


def downgrade() -> None:
    raise RuntimeError(
        "Migration 0005 merged accounts that shared an address, and merged accounts cannot be "
        "split again. Restore the backup taken before 0005 instead.")
