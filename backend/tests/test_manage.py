# -*- coding: utf-8 -*-
"""`manage.py migrate` on a first installation and on a live database.

Found while writing the deployment steps: on a new, empty PostgreSQL database
the pre-migration backup has no table data to verify, so `migrate` refused to
run and a first installation could not get past its migration step.
"""
from __future__ import annotations

from .test_api import client  # noqa: F401  (points the application at the throwaway database first)

from backend import backup, manage  # noqa: E402


def _stub(monkeypatch, *, empty: bool) -> list:
    backups = []
    monkeypatch.setattr(manage, "schema_status", lambda: (None, "0004"))
    monkeypatch.setattr(manage, "migrate", lambda: (None, "0004"))
    monkeypatch.setattr(manage, "_database_is_empty", lambda: empty)
    monkeypatch.setattr(backup, "create", lambda **kw: backups.append(kw) or backup.BACKUP_DIR / "x.dump")
    return backups


def test_a_first_installation_migrates_without_a_backup(monkeypatch, capsys):
    backups = _stub(monkeypatch, empty=True)
    assert manage._migrate(skip_backup=False) == 0
    assert backups == []
    assert "nothing to back up" in capsys.readouterr().out


def test_a_database_with_tables_is_backed_up_before_migrating(monkeypatch, capsys):
    backups = _stub(monkeypatch, empty=False)
    assert manage._migrate(skip_backup=False) == 0
    assert backups == [{"label": "before-0004"}]
    assert "Backed up to" in capsys.readouterr().out


def test_the_emptiness_check_sees_real_tables(client):  # noqa: F811 — the fixture seeds the database
    assert manage._database_is_empty() is False
