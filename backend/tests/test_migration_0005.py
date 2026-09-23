# -*- coding: utf-8 -*-
"""Migration 0005: learner accounts become academy-wide, and accounts that
shared an address become one.

Each test builds a database at revision 0004 holding the accounts a real
production database could hold, upgrades it, and checks the result. The cases
are the rules the migration states: which account's password survives, that
an unverified self-sign-up can never take over the real owner's account, that
nothing a learner owned is lost or duplicated, and that an address shared
with an administrator is left alone.
"""
from __future__ import annotations

from .test_api import (  # noqa: F401  (fixtures first: they point the app at the test database)
    _seed, client,
)

import pytest  # noqa: E402
from alembic import command  # noqa: E402
from sqlalchemy import create_engine, text  # noqa: E402

from backend.app.database import _alembic_config  # noqa: E402


def _database_at_0004(tmp_path):
    engine = create_engine(f"sqlite:///{(tmp_path / 'at-0004.db').as_posix()}")
    with engine.connect() as conn:
        command.upgrade(_alembic_config(conn), "0004")
        conn.commit()
    return engine


def _product(conn, slug: str) -> int:
    return conn.execute(text("SELECT id FROM products WHERE slug = :s"), {"s": slug}).scalar()


def _user(conn, *, site, email, password_hash, role="student", signup="admin", verified=None,
          last_login=None, created="2026-01-01 00:00:00", active=True, name="") -> int:
    conn.execute(text(
        "INSERT INTO users (site, email, email_display, full_name, role, password_hash, is_active, "
        "must_change_password, failed_attempts, created_at, last_login_at, signup_source, "
        "email_verified_at) VALUES (:site, :email, :email, :name, :role, :pw, :active, 0, 0, "
        ":created, :login, :signup, :verified)"),
        {"site": site, "email": email, "name": name, "role": role, "pw": password_hash,
         "active": active, "created": created, "login": last_login, "signup": signup,
         "verified": verified})
    return conn.execute(text("SELECT id FROM users WHERE site = :site AND email = :email"),
                        {"site": site, "email": email}).scalar()


def _enroll(conn, user_id, product_id, status="active", source="admin_granted") -> int:
    conn.execute(text(
        "INSERT INTO course_enrollments (user_id, product_id, source, status, reason, enrolled_at, "
        "updated_at) VALUES (:u, :p, :source, :status, '', '2026-01-02', '2026-01-02')"),
        {"u": user_id, "p": product_id, "source": source, "status": status})
    return conn.execute(text("SELECT id FROM course_enrollments WHERE user_id = :u AND product_id = :p"),
                        {"u": user_id, "p": product_id}).scalar()


def _progress(conn, user_id, platform, revision):
    conn.execute(text(
        "INSERT INTO platform_progress (user_id, platform, data, revision, size_bytes, updated_at) "
        "VALUES (:u, :p, :d, :r, 10, '2026-01-03')"),
        {"u": user_id, "p": platform, "d": f'{{"{platform}-key": "{revision}"}}', "r": revision})


def _session(conn, user_id, token_hash):
    conn.execute(text(
        "INSERT INTO refresh_tokens (user_id, token_hash, expires_at, created_at, user_agent, ip) "
        "VALUES (:u, :h, '2099-01-01', '2026-01-04', '', '')"), {"u": user_id, "h": token_hash})


def _upgrade(engine):
    with engine.connect() as conn:
        command.upgrade(_alembic_config(conn), "head")
        conn.commit()


def _rows(engine, sql, **params):
    with engine.connect() as conn:
        return conn.execute(text(sql), params).all()


# ---------------------------------------------------------------------------
def test_a_learner_with_one_account_keeps_everything_and_becomes_academy_wide(tmp_path):
    engine = _database_at_0004(tmp_path)
    with engine.connect() as conn:
        uid = _user(conn, site="programming", email="solo@qa.test", password_hash="hash-solo")
        _enroll(conn, uid, _product(conn, "aigopath"))
        _progress(conn, uid, "programming", 7)
        _session(conn, uid, "session-solo")
        conn.commit()
    _upgrade(engine)

    assert _rows(engine, "SELECT id, site, password_hash FROM users WHERE email = 'solo@qa.test'") == \
        [(uid, "all", "hash-solo")], "same account id, same password, now academy-wide"
    assert _rows(engine, "SELECT user_id, status FROM course_enrollments") == [(uid, "active")]
    assert _rows(engine, "SELECT user_id, platform, revision FROM platform_progress") == \
        [(uid, "programming", 7)]
    assert _rows(engine, "SELECT user_id FROM refresh_tokens") == [(uid,)], "their session survives"
    assert _rows(engine, "SELECT action FROM audit_log WHERE target_email = 'solo@qa.test'") == \
        [("account.unified",)]
    engine.dispose()


def test_accounts_sharing_an_address_merge_into_the_most_recently_used_trusted_one(tmp_path):
    engine = _database_at_0004(tmp_path)
    with engine.connect() as conn:
        older = _user(conn, site="programming", email="shared@qa.test", password_hash="hash-P",
                      signup="admin", last_login="2026-03-01 00:00:00", name="Omar")
        newer = _user(conn, site="turkish", email="shared@qa.test", password_hash="hash-T",
                      signup="self", verified="2026-02-01 00:00:00",
                      last_login="2026-05-01 00:00:00")
        _enroll(conn, older, _product(conn, "aigopath"))
        _enroll(conn, newer, _product(conn, "turkishpath"))
        _progress(conn, older, "programming", 7)
        _progress(conn, newer, "turkish", 3)
        _session(conn, older, "session-P")
        _session(conn, newer, "session-T")
        conn.execute(text(
            "INSERT INTO account_tokens (user_id, purpose, token_hash, email, created_at, expires_at) "
            "VALUES (:u, 'reset_password', 'link-P', 'shared@qa.test', '2026-01-01', '2099-01-01')"),
            {"u": older})
        conn.commit()
    _upgrade(engine)

    users = _rows(engine, "SELECT id, site, password_hash, full_name, email_verified_at IS NOT NULL "
                          "FROM users WHERE email = 'shared@qa.test'")
    assert users == [(newer, "all", "hash-T", "Omar", True)], \
        "one account: the most recent trusted one's password, the other's name, verified"
    assert sorted(_rows(engine, "SELECT user_id, p.slug, e.status FROM course_enrollments e "
                                "JOIN products p ON p.id = e.product_id")) == \
        [(newer, "aigopath", "active"), (newer, "turkishpath", "active")], "both courses kept"
    assert sorted(_rows(engine, "SELECT user_id, platform, revision FROM platform_progress")) == \
        [(newer, "programming", 7), (newer, "turkish", 3)], "both progress records kept, intact"
    assert _rows(engine, "SELECT token_hash FROM refresh_tokens") == [("session-T",)], \
        "the merged-away account's session is gone, not moved"
    assert _rows(engine, "SELECT COUNT(*) FROM account_tokens") == [(0,)]
    ledger = _rows(engine, "SELECT user_id, detail FROM commerce_events WHERE kind = 'account.merged'")
    assert len(ledger) == 1 and ledger[0][0] == newer and str(older) in ledger[0][1]
    engine.dispose()


def test_an_unverified_self_sign_up_never_supplies_the_merged_password(tmp_path):
    """Anyone can sign up with an address they do not own. If the most recent
    account won regardless, registering the victim's address on another site
    and signing in once would take over the real owner's merged account."""
    engine = _database_at_0004(tmp_path)
    with engine.connect() as conn:
        owner = _user(conn, site="programming", email="victim@qa.test", password_hash="hash-owner",
                      signup="admin", last_login="2026-01-01 00:00:00")
        _user(conn, site="english", email="victim@qa.test", password_hash="hash-attacker",
              signup="self", verified=None, last_login="2026-06-01 00:00:00")
        conn.commit()
    _upgrade(engine)
    assert _rows(engine, "SELECT id, password_hash FROM users WHERE email = 'victim@qa.test'") == \
        [(owner, "hash-owner")]
    engine.dispose()


def test_with_no_trusted_account_the_most_recently_used_one_survives(tmp_path):
    engine = _database_at_0004(tmp_path)
    with engine.connect() as conn:
        _user(conn, site="turkish", email="fresh@qa.test", password_hash="hash-old", signup="self",
              last_login="2026-01-01 00:00:00")
        recent = _user(conn, site="kurdish", email="fresh@qa.test", password_hash="hash-new",
                       signup="self", last_login="2026-04-01 00:00:00")
        conn.commit()
    _upgrade(engine)
    assert _rows(engine, "SELECT id, password_hash, email_verified_at FROM users "
                         "WHERE email = 'fresh@qa.test'") == [(recent, "hash-new", None)], \
        "still unverified: nobody has proven the address"
    engine.dispose()


def test_a_deactivation_is_not_undone_by_merging(tmp_path):
    engine = _database_at_0004(tmp_path)
    with engine.connect() as conn:
        _user(conn, site="programming", email="paused@qa.test", password_hash="a", active=False)
        _user(conn, site="turkish", email="paused@qa.test", password_hash="b",
              last_login="2026-05-01 00:00:00")
        conn.commit()
    _upgrade(engine)
    assert _rows(engine, "SELECT is_active FROM users WHERE email = 'paused@qa.test'") == [(False,)]
    engine.dispose()


def test_an_address_shared_with_an_administrator_is_left_as_it_is(tmp_path):
    """Merging a learner into an administrator would give the learner's
    password the administrator's rights."""
    engine = _database_at_0004(tmp_path)
    with engine.connect() as conn:
        admin = _user(conn, site="programming", email="both@qa.test", password_hash="hash-admin",
                      role="admin")
        learner = _user(conn, site="turkish", email="both@qa.test", password_hash="hash-learner")
        conn.commit()
    _upgrade(engine)
    assert sorted(_rows(engine, "SELECT id, site, role, password_hash FROM users "
                                "WHERE email = 'both@qa.test'")) == \
        [(admin, "programming", "admin", "hash-admin"), (learner, "turkish", "student", "hash-learner")]
    engine.dispose()


def test_records_that_cannot_belong_to_one_account_stop_the_migration_untouched(tmp_path):
    """Two accounts with progress on the same site cannot happen through the
    application, since a site account could only save its own site. If a
    database holds it anyway, nothing is changed and the operator is told."""
    engine = _database_at_0004(tmp_path)
    with engine.connect() as conn:
        one = _user(conn, site="programming", email="odd@qa.test", password_hash="a")
        two = _user(conn, site="turkish", email="odd@qa.test", password_hash="b")
        _progress(conn, one, "programming", 1)
        _progress(conn, two, "programming", 2)
        conn.commit()
    with pytest.raises(RuntimeError, match="could not be merged"):
        _upgrade(engine)
    assert _rows(engine, "SELECT version_num FROM alembic_version") == [("0004",)]
    assert sorted(_rows(engine, "SELECT id, site FROM users")) == \
        [(one, "programming"), (two, "turkish")], "nothing changed"
    engine.dispose()


def test_there_is_no_downgrade_because_merged_accounts_cannot_be_split(tmp_path):
    engine = _database_at_0004(tmp_path)
    _upgrade(engine)
    with engine.connect() as conn, pytest.raises(RuntimeError, match="cannot be split"):
        command.downgrade(_alembic_config(conn), "0004")
    engine.dispose()


def test_running_the_migration_again_changes_nothing(tmp_path):
    """An operator who runs the revision a second time (a retried deployment,
    a database restored and re-stamped) must not get a second merge, duplicate
    audit entries or duplicate ledger entries."""
    engine = _database_at_0004(tmp_path)
    with engine.connect() as conn:
        admin = _user(conn, site="all", email="boss@qa.test", password_hash="hash-admin",
                      role="admin")
        shared_admin = _user(conn, site="kurdish", email="boss@qa.test", password_hash="hash-K")
        older = _user(conn, site="programming", email="twice@qa.test", password_hash="hash-P",
                      signup="admin", last_login="2026-03-01 00:00:00")
        newer = _user(conn, site="turkish", email="twice@qa.test", password_hash="hash-T",
                      signup="admin", last_login="2026-05-01 00:00:00")
        _enroll(conn, older, _product(conn, "aigopath"))
        _enroll(conn, newer, _product(conn, "turkishpath"))
        _progress(conn, older, "programming", 7)
        conn.commit()
    _upgrade(engine)

    def state():
        return {
            "users": sorted(_rows(engine, "SELECT id, site, email, password_hash FROM users")),
            "enrollments": sorted(_rows(engine, "SELECT user_id, product_id, status "
                                                "FROM course_enrollments")),
            "progress": sorted(_rows(engine, "SELECT user_id, platform, revision "
                                             "FROM platform_progress")),
            "audit": sorted(_rows(engine, "SELECT action, target_email FROM audit_log")),
            "ledger": sorted(_rows(engine, "SELECT kind, user_id FROM commerce_events")),
        }

    after_first = state()
    assert (admin, "all", "boss@qa.test", "hash-admin") in after_first["users"], \
        "the administrator is untouched"
    assert (shared_admin, "kurdish", "boss@qa.test", "hash-K") in after_first["users"], \
        "an address shared with an administrator stays where it was"

    # Run this revision again over its own result, as a retried deployment would.
    with engine.connect() as conn:
        command.stamp(_alembic_config(conn), "0004", purge=True)
        conn.commit()
    with engine.connect() as conn:
        command.upgrade(_alembic_config(conn), "0005")
        conn.commit()

    assert state() == after_first, "a second run changed something"
    assert _rows(engine, "SELECT COUNT(*) FROM commerce_events WHERE kind = 'account.merged'") == \
        [(1,)], "one merge recorded, not two"
    engine.dispose()
