# -*- coding: utf-8 -*-
"""`manage.py`: migrating with a backup, and pruning old anonymous sittings.

Found while writing the deployment steps: on a new, empty PostgreSQL database
the pre-migration backup has no table data to verify, so `migrate` refused to
run and a first installation could not get past its migration step.
"""
from __future__ import annotations

import datetime as dt

import pytest

from backend import backup, manage
from backend.app.database import SessionLocal
from backend.app.models import ExamAttempt, Paper, utcnow


def _stub(monkeypatch, *, empty: bool) -> tuple[list, list]:
    backups, migrations = [], []
    monkeypatch.setattr(manage, "schema_status", lambda: (None, "0016"))
    monkeypatch.setattr(manage, "migrate", lambda **kw: migrations.append(kw) or (None, "0016"))
    monkeypatch.setattr(manage, "_database_is_empty", lambda: empty)
    monkeypatch.setattr(backup, "create", lambda **kw: backups.append(kw) or backup.BACKUP_DIR / "x.dump")
    return backups, migrations


def test_a_first_installation_migrates_without_a_backup(monkeypatch, capsys):
    backups, _ = _stub(monkeypatch, empty=True)
    assert manage._migrate(skip_backup=False) == 0
    assert backups == []
    assert "nothing to back up" in capsys.readouterr().out


def test_a_database_with_tables_is_backed_up_before_migrating(monkeypatch, capsys):
    backups, migrations = _stub(monkeypatch, empty=False)
    assert manage._migrate(skip_backup=False) == 0
    assert backups == [{"label": "before-0016"}]
    # Its own backup covers both engines, so it does not ask for a second copy.
    assert migrations == [{"backup": False}]
    assert "Backed up to" in capsys.readouterr().out


def test_the_emptiness_check_sees_real_tables(client):
    assert manage._database_is_empty() is False


def test_no_account_commands_remain():
    for gone in ("list-users", "create-user", "promote", "grant-course", "copy-user",
                 "email-check"):
        with pytest.raises(SystemExit):
            manage.main([gone, "--email", "someone@example.com"])


def test_pruning_removes_only_old_finished_sittings(client, capsys):
    old = utcnow() - dt.timedelta(days=400)
    key = "f" * 64
    with SessionLocal() as db:
        finished = ExamAttempt(learner_key=key, site="english", level="a1", seed=1,
                               question_ids=[], status="submitted", started_at=old)
        live = ExamAttempt(learner_key="e" * 64, site="english", level="a1", seed=2,
                           question_ids=[], status="in_progress", started_at=old)
        recent = ExamAttempt(learner_key="d" * 64, site="english", level="a1", seed=3,
                             question_ids=[], status="submitted")
        retired = Paper(learner_key=key, seed=4, question_ids=[], created_at=old, is_active=False)
        current = Paper(learner_key="c" * 64, seed=5, question_ids=[], created_at=old)
        db.add_all([finished, live, recent, retired, current])
        db.commit()
        ids = {name: row.id for name, row in (("finished", finished), ("live", live),
                                               ("recent", recent), ("retired", retired),
                                               ("current", current))}

    assert manage.main(["prune-attempts", "--days", "365"]) == 0
    assert "Deleted" in capsys.readouterr().out
    with SessionLocal() as db:
        assert db.get(ExamAttempt, ids["finished"]) is None
        assert db.get(Paper, ids["retired"]) is None
        # A paper still being worked on, a recent result and a browser's
        # current Exam Hall paper all stay.
        assert db.get(ExamAttempt, ids["live"]) is not None
        assert db.get(ExamAttempt, ids["recent"]) is not None
        assert db.get(Paper, ids["current"]) is not None
    assert manage.main(["prune-attempts", "--days", "0"]) == 1
