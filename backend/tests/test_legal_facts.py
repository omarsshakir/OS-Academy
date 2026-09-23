# -*- coding: utf-8 -*-
"""The numbers the published policies quote must be the numbers the server uses.

The Legal Center states concrete values: an examination draws 40 questions,
lasts 45 minutes and is passed at 60%; a reset link expires after an hour; a
checkout accepts its payment for 24 hours. Each of those is a promise to a
learner, and each is a setting in backend/app/config.py that an operator can
change.

So the policies do not restate them. They read them from one table, FACTS in
src/shared/legal/types.ts, whose whole purpose is to mirror this module — and
this test is what makes "mirror" mean something. Change a default in config.py
without changing FACTS and this fails, naming both values, before a policy can
quietly start lying to the people it is addressed to.

It reads the TypeScript rather than importing it because the alternative is
duplicating the numbers a third time, in a fixture, which is the problem.
"""
from __future__ import annotations

import re
from pathlib import Path

import pytest

from backend.app.config import settings

FACTS_FILE = Path(__file__).resolve().parents[2] / "src" / "shared" / "legal" / "types.ts"

# Each policy value, and the setting it must equal.
MIRRORED = {
    "examQuestions": "EXAM_SIZE",
    "examBank": "EXAM_BANK_TARGET",
    "examMinutes": "EXAM_MINUTES",
    "examPassMark": "EXAM_PASS_MARK",
    "examGraceSeconds": "EXAM_GRACE_S",
    "examHallQuestions": "PAPER_SIZE",
    "accessMinutes": "ACCESS_TOKEN_MINUTES",
    "refreshDays": "REFRESH_TOKEN_DAYS",
    "maxFailedLogins": "MAX_FAILED_LOGINS",
    "lockoutMinutes": "LOCKOUT_MINUTES",
    "resetMinutes": "RESET_TOKEN_MINUTES",
    "verifyHours": "VERIFY_TOKEN_HOURS",
    "paymentWindowHours": "PAYMENT_WINDOW_HOURS",
    "paymentToken": "PAYMENT_TOKEN",
    "paymentNetwork": "PAYMENT_NETWORK",
}


def published_facts() -> dict[str, object]:
    """The FACTS table, as the policy pages will render it."""
    source = FACTS_FILE.read_text(encoding="utf-8")
    body = source[source.index("export const FACTS = {"):]
    body = body[:body.index("} as const;")]
    found: dict[str, object] = {}
    for name, raw in re.findall(r"^\s*(\w+):\s*('[^']*'|\d+),", body, re.M):
        found[name] = raw[1:-1] if raw.startswith("'") else int(raw)
    return found


def test_every_number_a_policy_quotes_is_a_number_the_server_uses():
    facts = published_facts()
    assert facts, f"no FACTS table could be read from {FACTS_FILE}"

    wrong = []
    for key, setting in MIRRORED.items():
        assert key in facts, f"FACTS is missing {key}, which the policies quote"
        expected = getattr(settings, setting)
        if facts[key] != expected:
            wrong.append(f"{key}={facts[key]!r} but settings.{setting}={expected!r}")
    assert not wrong, (
        "the Legal Center quotes values the server does not use:\n  "
        + "\n  ".join(wrong)
        + f"\nUpdate FACTS in {FACTS_FILE.name} so the published policies stay true."
    )


def test_the_table_carries_nothing_the_policies_cannot_justify():
    """A value in FACTS with no setting behind it is a number nobody is checking."""
    extra = set(published_facts()) - set(MIRRORED)
    assert not extra, (
        f"FACTS holds {sorted(extra)}, which mirror no setting. Either point each one at the "
        "setting it comes from in MIRRORED, or take it out of the published policies."
    )


@pytest.mark.parametrize("setting", sorted(set(MIRRORED.values())))
def test_each_mirrored_setting_still_exists(setting: str):
    """A renamed setting must not leave the policies quoting a value silently."""
    assert hasattr(settings, setting), (
        f"settings.{setting} no longer exists, but the Legal Center still quotes it."
    )
