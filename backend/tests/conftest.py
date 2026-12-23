# -*- coding: utf-8 -*-
"""The test environment, set up before the application is imported.

pytest loads this file before any test module, which is what makes it the one
safe place to point the application at a throwaway database and a stand-in
build: the engine binds to ALGOPATH_DATABASE_URL when backend.app is first
imported, so setting it any later would let a suite write into the
developer's REAL database.

The suite never touches backend/algopath.db or dist/, and the order of tests
does not matter.
"""
from __future__ import annotations

import os
import sys
import tempfile
from pathlib import Path

import pytest

BACKEND_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BACKEND_DIR.parent

# A stand-in build: the shell, a shared bundle, each site's own chunks and the
# sites' data files — everything the server has to deliver to every visitor.
TMPDIR = Path(tempfile.mkdtemp(prefix="os-academy-tests-"))
SITE = TMPDIR / "dist"
STAND_IN_FILES = {
    "index.html": '<!doctype html><title>OS Academy</title><div id="root"></div>',
    "favicon.svg": "<svg xmlns='http://www.w3.org/2000/svg'/>",
    "assets/index-test.js": "console.log('shell');",
    "assets/programming/lesson-test.js": "export default 'programming lesson content';",
    "assets/turkish/curriculum-test.js": "export default 'turkish curriculum content';",
    "assets/kurdish/kurdish-test.js": "export default 'kurdish page content';",
    "assets/english/english-test.js": "export default 'english curriculum content';",
    "kurdish/data/words.json": '{"words": "kurdish dictionary content"}',
    "turkish/audio/manifest.json": '{"merhaba": "turkish recording"}',
}
for relative, content in STAND_IN_FILES.items():
    target = SITE / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8")
(TMPDIR / "outside-secret.txt").write_text("not-for-the-web", encoding="utf-8")

# SQLite in a temporary folder by default. OS_ACADEMY_TEST_DATABASE_URL runs the
# same suite against another engine — PostgreSQL, as production uses — and must
# name a THROWAWAY database: the suite writes thousands of rows. Its name must
# contain "os_academy_test" as a guard against pointing it at a real one.
TEST_DATABASE_URL = (os.environ.get("OS_ACADEMY_TEST_DATABASE_URL")
                     or f"sqlite:///{TMPDIR.as_posix()}/test.db")
if "OS_ACADEMY_TEST_DATABASE_URL" in os.environ and "os_academy_test" not in TEST_DATABASE_URL:
    raise RuntimeError("OS_ACADEMY_TEST_DATABASE_URL must name a throwaway database "
                       "whose name contains 'os_academy_test'.")
os.environ["ALGOPATH_DATABASE_URL"] = TEST_DATABASE_URL
os.environ["ALGOPATH_DOTENV"] = "0"          # the developer's backend/.env stays out of it
os.environ["ALGOPATH_ENV"] = "development"
os.environ["ALGOPATH_STATIC_ROOT"] = str(SITE)
os.environ["ALGOPATH_SERVE_STATIC"] = "1"
# Every TestClient request comes from one address. The per-address limits are
# tested on their own (test_api.py), with the limit set by the test.
os.environ["ALGOPATH_EXAM_START_IP_LIMIT"] = "0"
os.environ["ALGOPATH_EXAM_PAPER_IP_LIMIT"] = "0"
os.environ.setdefault("ALGOPATH_QUESTIONS", str(BACKEND_DIR / "questions.json"))

sys.path.insert(0, str(PROJECT_ROOT))

from fastapi.testclient import TestClient  # noqa: E402

from backend.app.config import settings  # noqa: E402
from backend.app.database import create_all  # noqa: E402
from backend.app.main import app  # noqa: E402

assert settings.DATABASE_URL == TEST_DATABASE_URL, "the suite is not on its throwaway database"


@pytest.fixture(scope="session", autouse=True)
def _schema():
    create_all()
    yield


LEVELS = ("a1", "a2", "b1", "b2", "c1", "c1plus")
EXAM_SITES = ("turkish", "kurdish", "english")
BANK = 300


@pytest.fixture(scope="session")
def language_bank():
    """A full-size bank for every site and level: 3 x 6 x 300 = 5,400.

    Generated, not loaded from backend/exam-banks/, so the suite does not
    depend on the generator having been run. Shaped like the generated banks —
    several categories, many distinct sources — because the draw is stratified
    and a flat bank would not exercise it. The right answer is option 0.
    """
    from backend.app.database import SessionLocal
    from backend.app.models import ExamQuestion

    # Refuse to run against anything but the throwaway database: this writes
    # 5,400 fixture questions.
    assert settings.DATABASE_URL == TEST_DATABASE_URL
    categories = ["vocabulary", "grammar", "reading", "pronunciation", "usage", "translation"]
    with SessionLocal() as db:
        if db.query(ExamQuestion).count() == 0:
            for site in EXAM_SITES:
                prefix = {"turkish": "TR", "kurdish": "KU", "english": "EN"}[site]
                for level in LEVELS:
                    code = level.upper().replace("PLUS", "P")
                    for n in range(1, BANK + 1):
                        db.add(ExamQuestion(
                            site=site, qid=f"{prefix}-{code}-{n:03d}", level=level,
                            kind="meaning", category=categories[n % len(categories)],
                            difficulty="core", prompt=f"{site} {level} question {n}?",
                            passage="",
                            options=[f"right-{n}", f"wrong-{n}-a", f"wrong-{n}-b", f"wrong-{n}-c"],
                            answer_index=0, explanation=f"Because {n}.",
                            # 60 distinct sources per level, so the spread has
                            # something to spread across.
                            source=f"word:{site}-{level}-{n % 60}",
                        ))
            db.commit()
    yield


@pytest.fixture
def client():
    with TestClient(app) as c:
        yield c


@pytest.fixture(autouse=True)
def _fresh_limits():
    """Rate-limit counters start empty for every test."""
    from backend.app.ratelimit import per_address, per_learner

    per_learner.reset()
    per_address.reset()
    yield
