# -*- coding: utf-8 -*-
"""API tests.

Each test runs against a throwaway SQLite database with its own seeded users
and a stand-in build of the web application, so the suite never touches the
real database or dist/, and the order of tests does not matter.

The tests that matter most are the ones asserting what must NOT happen:
an unanswered question must not carry its answer, a student must not reach
admin routes, a learner must not open a course they are not enrolled in, a
site's pages and content must not be delivered without a session and an
enrollment that cover them, and saved progress must not leak between accounts.

Accounts are academy-wide by design: one account, one password and one session
per person, whatever courses they take (migration 0005). Enrollments alone
decide which courses open. The suite pins both halves — what one account opens,
and the rule that keeps a sign-in unambiguous (one address, one account).
"""
from __future__ import annotations

import datetime as dt
import os
import tempfile
from pathlib import Path
from urllib.parse import quote

import pytest

BACKEND_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BACKEND_DIR.parent

# Point the app at a temporary database and a stand-in build BEFORE importing it.
_tmpdir = Path(tempfile.mkdtemp(prefix="os-academy-tests-"))
_site = _tmpdir / "dist"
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
    target = _site / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8")
(_tmpdir / "outside-secret.txt").write_text("not-for-the-web", encoding="utf-8")

# SQLite in a temporary folder by default. OS_ACADEMY_TEST_DATABASE_URL runs the
# same suite against another engine — PostgreSQL, as production uses — and must
# name a THROWAWAY database: the suite writes accounts and thousands of rows.
# Its name must contain "os_academy_test" as a guard against pointing it at a
# real one by mistake.
TEST_DATABASE_URL = (os.environ.get("OS_ACADEMY_TEST_DATABASE_URL")
                     or f"sqlite:///{_tmpdir.as_posix()}/test.db")
if "OS_ACADEMY_TEST_DATABASE_URL" in os.environ and "os_academy_test" not in TEST_DATABASE_URL:
    raise RuntimeError("OS_ACADEMY_TEST_DATABASE_URL must name a throwaway database "
                       "whose name contains 'os_academy_test'.")
os.environ["ALGOPATH_DATABASE_URL"] = TEST_DATABASE_URL
os.environ["ALGOPATH_DOTENV"] = "0"          # the developer's backend/.env stays out of it
os.environ["ALGOPATH_SECRET_KEY"] = "test-only-key-not-used-anywhere-else"
os.environ["ALGOPATH_ENV"] = "development"
os.environ["ALGOPATH_LOGIN_RATE_LIMIT"] = "1000"     # don't throttle the suite
os.environ["ALGOPATH_STATIC_ROOT"] = str(_site)
os.environ["ALGOPATH_SERVE_STATIC"] = "1"
os.environ["ALGOPATH_PROGRESS_MAX_BYTES"] = "200000"
# Background work runs when a test asks for it, never on its own mid-test.
os.environ["ALGOPATH_IN_PROCESS_WORKER"] = "0"
# Email goes to a throwaway folder, never to a real SMTP server.
os.environ["ALGOPATH_EMAIL_OUTBOX_DIR"] = str(_tmpdir / "outbox")
os.environ["ALGOPATH_SMTP_HOST"] = ""
os.environ.setdefault("ALGOPATH_QUESTIONS", str(BACKEND_DIR / "questions.json"))

import sys
sys.path.insert(0, str(PROJECT_ROOT))

from fastapi.testclient import TestClient            # noqa: E402
from sqlalchemy import create_engine, inspect, text  # noqa: E402

from backend.app.database import SessionLocal, create_all  # noqa: E402
from backend.app.enrollment import grant_admin_created  # noqa: E402
from backend.app.main import app                     # noqa: E402
from backend.app.migrations import upgrade           # noqa: E402
from backend.app.models import PlatformProgress, User  # noqa: E402
from backend.app.security import hash_password, verify_password  # noqa: E402
from backend.manage import AccountError, create_user, grant_course, promote  # noqa: E402

# (site, email, password). For an administrator the site is the sign-in page
# used, not a scope: their account is academy-wide and opens all three.
ADMIN = ("programming", "admin@algopath-qa.com", "Admin-Password-9!x")
STUDENT = ("programming", "student@algopath-qa.com", "Student-Password-4#z")
TURKISH_ADMIN = ("turkish", "second.admin@osacademy-qa.com", "Turkish-Admin-8$m")
TURKISH_LEARNER = ("turkish", "learner@turkishpath-qa.com", "Turkish-Learner-6&w")
TURKISH_OTHER = ("turkish", "other@turkishpath-qa.com", "Turkish-Other-5%q")
KURDISH_LEARNER = ("kurdish", "learner@kurdishpath-qa.com", "Kurdish-Learner-3*p")
ENGLISH_LEARNER = ("english", "learner@englishpath-qa.com", "English-Learner-7!d")
# The same address as STUDENT. Accounts are academy-wide, so this is not a second
# account: it gives STUDENT's one account the Turkish course as well, and this
# password — which would have been the second account's — opens nothing.
STUDENT_ON_TURKISH = ("turkish", STUDENT[1], "Turkish-Student-2@k")

SEEDED = [
    (ADMIN, "admin"), (STUDENT, "student"), (TURKISH_ADMIN, "admin"),
    (TURKISH_LEARNER, "student"), (TURKISH_OTHER, "student"), (KURDISH_LEARNER, "student"),
    (ENGLISH_LEARNER, "student"), (STUDENT_ON_TURKISH, "student"),
]


@pytest.fixture(scope="session", autouse=True)
def _seed():
    create_all()
    db = SessionLocal()
    try:
        if db.query(User).count() == 0:
            for (site, email, password), role in SEEDED:
                # Every account is academy-wide: one per address. A learner listed
                # under a second site (STUDENT_ON_TURKISH) is the same account
                # with a second course, and keeps its first password.
                user = db.query(User).filter(User.email == email).one_or_none()
                if user is None:
                    user = User(site="all", email=email, email_display=email,
                                full_name=f"Test {site} {role}", role=role,
                                password_hash=hash_password(password),
                                # These stand for accounts that existed before
                                # administrator approval, which migration 0014
                                # grandfathers as approved. The gate itself is
                                # tested in test_approval.py, from `pending`.
                                approval_status="approved",
                                approval_decided_by="test seed")
                    db.add(user)
                    db.flush()
                # These accounts stand for learners who had access before
                # courses were sold: migration 0004 enrolls those the same way.
                grant_admin_created(db, user, None, "test seed", site=site)
            db.commit()
    finally:
        db.close()


@pytest.fixture
def client():
    with TestClient(app) as c:
        yield c


def login(client, account):
    site, email, password = account
    return client.post(f"/api/{site}/auth/login", json={"email": email, "password": password})


def signin(client, account) -> str:
    r = login(client, account)
    assert r.status_code == 200, r.text
    return r.json()["access_token"]


def auth(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}


def user_id(account) -> int:
    site, email, _ = account
    db = SessionLocal()
    try:
        rows = db.query(User).filter(User.email == email).all()
        # An administrator has one academy-wide account; a learner one per site.
        exact = [row for row in rows if row.site == site] or [row for row in rows if row.site == "all"]
        return exact[0].id
    finally:
        db.close()


# ------------------------------------------------------------------ auth ---
def test_health_is_public(client):
    r = client.get("/api/health")
    assert r.status_code == 200
    assert r.json()["questions"] == 300


def test_login_sets_the_academy_session_cookie(client):
    r = login(client, ADMIN)
    assert r.status_code == 200
    body = r.json()
    assert body["user"]["role"] == "admin"
    assert body["user"]["site"] == "all"
    assert body["expires_in"] > 0
    assert "osacademy_refresh" in r.cookies

    # A learner's account is academy-wide too, so their session is the academy's,
    # whichever course's sign-in page they used.
    client.cookies.clear()
    r = login(client, TURKISH_LEARNER)
    assert r.status_code == 200
    assert r.json()["user"]["site"] == "all"
    assert "osacademy_refresh" in r.cookies and "turkishpath_refresh" not in r.cookies
    client.cookies.clear()


def test_wrong_password_is_rejected_without_saying_why(client):
    r = client.post("/api/programming/auth/login", json={"email": ADMIN[1], "password": "wrong-password"})
    assert r.status_code == 401
    # The same message for a bad password and a missing account, so the API
    # cannot be used to enumerate which addresses have accounts.
    r2 = client.post("/api/programming/auth/login",
                     json={"email": "nobody@algopath-qa.com", "password": "wrong-password"})
    assert r2.status_code == 401
    assert r.json()["detail"] == r2.json()["detail"]


def test_protected_routes_need_a_token(client):
    assert client.get("/api/programming/auth/me").status_code == 401
    assert client.get("/api/programming/exam/paper").status_code == 401
    assert client.get("/api/programming/admin/users").status_code == 401
    assert client.get("/api/turkish/progress").status_code == 401
    assert client.get("/api/kurdish/admin/users").status_code == 401


def test_unknown_sites_do_not_exist(client):
    assert client.post("/api/chess/auth/login",
                       json={"email": ADMIN[1], "password": ADMIN[2]}).status_code == 404
    assert client.get("/api/chess/progress").status_code == 404


def test_garbage_token_is_rejected(client):
    assert client.get("/api/programming/auth/me", headers=auth("not.a.jwt")).status_code == 401


def test_refresh_rotates_the_token(client):
    client.cookies.clear()
    r = login(client, STUDENT)
    first = r.cookies["osacademy_refresh"]
    r2 = client.post("/api/programming/auth/refresh")
    assert r2.status_code == 200
    second = r2.cookies["osacademy_refresh"]
    assert second != first, "refresh token must rotate"

    # Reused within the rotation grace — two tabs opening together, or a
    # refresh retried after its response was lost — it gets a session of its
    # own, and the session it was rotated into is left alone.
    client.cookies.clear()
    client.cookies.set("osacademy_refresh", first)
    again = client.post("/api/programming/auth/refresh")
    assert again.status_code == 200
    assert again.cookies["osacademy_refresh"] not in (first, second)
    client.cookies.clear()
    client.cookies.set("osacademy_refresh", second)
    r3 = client.post("/api/programming/auth/refresh")
    assert r3.status_code == 200
    third = r3.cookies["osacademy_refresh"]

    # Reused after the grace, it is a replay: refused, and every session for
    # that account ends.
    _age_revocations(STUDENT, minutes=5)
    client.cookies.clear()
    client.cookies.set("osacademy_refresh", first)
    assert client.post("/api/programming/auth/refresh").status_code == 401
    client.cookies.clear()
    client.cookies.set("osacademy_refresh", third)
    replayed = client.post("/api/programming/auth/refresh")
    assert replayed.status_code == 401, "a replay must end every session for the account"
    client.cookies.clear()


def test_a_signed_out_token_gets_no_grace(client):
    client.cookies.clear()
    token = login(client, STUDENT).cookies["osacademy_refresh"]
    assert client.post("/api/programming/auth/logout").status_code == 204
    client.cookies.clear()
    client.cookies.set("osacademy_refresh", token)
    assert client.post("/api/programming/auth/refresh").status_code == 401
    client.cookies.clear()


def _age_revocations(account, *, minutes: int) -> None:
    """Pretend the account's revoked tokens were revoked `minutes` ago."""
    from backend.app.models import RefreshToken
    with SessionLocal() as db:
        user = db.get(User, user_id(account))
        for token in db.query(RefreshToken).filter(RefreshToken.user_id == user.id,
                                                    RefreshToken.revoked_at.isnot(None)):
            token.revoked_at = token.revoked_at - dt.timedelta(minutes=minutes)
        db.commit()


def test_cookie_endpoints_refuse_other_origins(client):
    """Sign-in, refresh and sign-out answer the academy's own pages only."""
    client.cookies.clear()
    body = {"email": STUDENT[1], "password": STUDENT[2]}
    for origin in ("https://evil.example", "null"):
        r = client.post("/api/programming/auth/login", json=body, headers={"Origin": origin})
        assert r.status_code == 403, origin
    assert client.post("/api/programming/auth/refresh",
                       headers={"Origin": "https://evil.example"}).status_code == 403
    assert client.post("/api/programming/auth/logout",
                       headers={"Origin": "https://evil.example"}).status_code == 403
    # The same origin as the server — what every real page sends — is fine.
    ok = client.post("/api/programming/auth/login", json=body,
                     headers={"Origin": "http://testserver"})
    assert ok.status_code == 200
    # And no cross-origin access is granted to anyone.
    pre = client.options("/api/programming/auth/login", headers={
        "Origin": "https://evil.example", "Access-Control-Request-Method": "POST"})
    assert "access-control-allow-origin" not in {k.lower() for k in pre.headers}
    client.cookies.clear()


# ------------------------------------------------------ separate accounts ---
def test_one_address_is_one_account_with_one_password_across_the_academy(client):
    """STUDENT takes two courses, Programming and Turkish, on one account. Its one
    password opens it from every site's sign-in page — including a site whose
    course it does not hold — and the second password the seed lists for the
    address (what used to be a separate TurkishPath account) opens nothing."""
    uid = user_id(STUDENT)
    for site in ("programming", "turkish", "kurdish", "english"):
        r = client.post(f"/api/{site}/auth/login", json={"email": STUDENT[1], "password": STUDENT[2]})
        assert r.status_code == 200, site
        assert r.json()["user"]["id"] == uid, "the same account from every site"
    assert login(client, STUDENT_ON_TURKISH).status_code == 401
    client.cookies.clear()


def test_one_session_opens_every_site_and_enrollments_decide_the_courses(client):
    both = signin(client, STUDENT)                 # Programming and Turkish
    turkish = signin(client, TURKISH_LEARNER)      # Turkish only
    # One session is good on every site's API...
    for site in ("programming", "turkish", "kurdish", "english"):
        me = client.get(f"/api/{site}/auth/me", headers=auth(turkish))
        assert me.status_code == 200 and me.json()["site"] == "all", site
    # ...and what it opens is the enrollments' decision, reported for every
    # course at once, so one shared session never reports one site's answer for
    # another.
    me = client.get("/api/programming/auth/me", headers=auth(turkish)).json()
    assert me["course_access"] == {"programming": False, "turkish": True,
                                   "kurdish": False, "english": False}
    assert me["has_course_access"] is False
    two = client.get("/api/kurdish/auth/me", headers=auth(both)).json()
    assert two["course_access"] == {"programming": True, "turkish": True,
                                    "kurdish": False, "english": False}
    # A course's own API still needs the course: refused, not "wrong site".
    assert client.get("/api/kurdish/exams", headers=auth(turkish)).status_code == 403
    assert client.get("/api/turkish/exams", headers=auth(turkish)).status_code == 200
    client.cookies.clear()


def test_one_administrator_account_signs_in_from_every_site(client):
    """The same address and password, on every sign-in page."""
    for site in ("programming", "turkish", "kurdish", "english"):
        client.cookies.clear()
        r = client.post(f"/api/{site}/auth/login", json={"email": ADMIN[1], "password": ADMIN[2]})
        assert r.status_code == 200, f"{site}: {r.text}"
        assert r.json()["user"]["site"] == "all"
        # One session in one cookie, whichever page it was opened from.
        assert "osacademy_refresh" in r.cookies
        token = r.json()["access_token"]
        for other in ("programming", "turkish", "kurdish", "english"):
            me = client.get(f"/api/{other}/auth/me", headers=auth(token))
            assert me.status_code == 200, f"{site} token -> {other}: {me.text}"
            assert me.json()["email"] == ADMIN[1]
    client.cookies.clear()


def test_an_administrator_signs_out_of_the_whole_academy_at_once(client):
    client.cookies.clear()
    signin(client, ADMIN)
    assert client.post("/api/kurdish/auth/logout").status_code == 204
    for site in ("programming", "turkish", "kurdish", "english"):
        assert client.post(f"/api/{site}/auth/refresh").status_code == 401, site
    client.cookies.clear()


def test_an_administrator_keeps_progress_on_each_site(client):
    """One academy-wide account, one record per site — never one shared record."""
    token = signin(client, ADMIN)
    for site, key in (("turkish", "turkishpath:v1:progress"), ("kurdish", "skk:v1:stats")):
        client.delete(f"/api/{site}/progress", headers=auth(token))
        saved = client.put(f"/api/{site}/progress", headers=auth(token),
                           json={"data": {key: f'"{site}"'}, "base_revision": None})
        assert saved.status_code == 200, saved.text
        assert saved.json()["platform"] == site

    turkish = client.get("/api/turkish/progress", headers=auth(token)).json()
    kurdish = client.get("/api/kurdish/progress", headers=auth(token)).json()
    assert turkish["data"] == {"turkishpath:v1:progress": '"turkish"'}
    assert kurdish["data"] == {"skk:v1:stats": '"kurdish"'}
    # And a site still refuses another site's keys, administrator or not.
    assert client.put("/api/kurdish/progress", headers=auth(token), json={
        "data": {"turkishpath:v1:progress": "{}"}, "base_revision": 1}).status_code == 422
    client.cookies.clear()


def test_only_learners_holding_the_programming_course_can_sit_the_exam(client):
    turkish = signin(client, TURKISH_LEARNER)
    assert client.get("/api/programming/exam/paper", headers=auth(turkish)).status_code == 403
    client.cookies.clear()


def test_signing_out_anywhere_ends_the_one_academy_session(client):
    client.cookies.clear()
    login(client, TURKISH_LEARNER)
    assert "osacademy_refresh" in client.cookies
    # The one session renews from every site...
    for site in ("programming", "turkish", "kurdish", "english"):
        assert client.post(f"/api/{site}/auth/refresh").status_code == 200, site
    # ...and signing out of any site ends it on all of them, as the button says.
    assert client.post("/api/kurdish/auth/logout").status_code == 204
    for site in ("programming", "turkish", "kurdish", "english"):
        assert client.post(f"/api/{site}/auth/refresh").status_code == 401, site
    client.cookies.clear()


def test_a_session_from_before_accounts_were_academy_wide_moves_to_the_academy_cookie(client):
    """A learner signed in before migration 0005 holds a site cookie. It must
    keep working, be replaced by the academy cookie the first time it is used,
    and never later look like a replayed token — which would end every session
    the learner has."""
    from backend.app.models import RefreshToken
    from backend.app.security import new_refresh_token

    raw, digest = new_refresh_token()
    db = SessionLocal()
    try:
        db.add(RefreshToken(user_id=user_id(TURKISH_LEARNER), token_hash=digest,
                            expires_at=dt.datetime.now(dt.timezone.utc) + dt.timedelta(days=5),
                            user_agent="before 0005", ip=""))
        db.commit()
    finally:
        db.close()

    client.cookies.clear()
    # Held as the server set it before 0005: this host, the whole site.
    client.cookies.set("turkishpath_refresh", raw, domain="testserver.local", path="/")
    first = client.post("/api/turkish/auth/refresh")
    assert first.status_code == 200 and first.json()["user"]["site"] == "all"
    assert any(h.startswith('turkishpath_refresh=""') and "Max-Age=0" in h
               for h in first.headers.get_list("set-cookie")), "the old site cookie is deleted"
    assert "osacademy_refresh" in client.cookies
    assert "turkishpath_refresh" not in client.cookies

    # Long after the rotation grace, the session still renews from any site.
    _age_revocations(TURKISH_LEARNER, minutes=5)
    for site in ("programming", "turkish", "kurdish", "english"):
        assert client.post(f"/api/{site}/auth/refresh").status_code == 200, site

    # Even if a browser kept the old site cookie, the academy cookie is used.
    client.cookies.set("turkishpath_refresh", raw, domain="testserver.local", path="/")
    assert client.post("/api/turkish/auth/refresh").status_code == 200
    client.cookies.clear()


def test_signing_out_leaves_no_old_site_cookie_that_could_sign_back_in(client):
    """A learner whose two accounts were merged may still hold both old site
    cookies. Signing out from a third site must end both: otherwise the next
    visit to either site would quietly sign the browser back in."""
    from backend.app.models import RefreshToken
    from backend.app.security import new_refresh_token

    held = {}
    db = SessionLocal()
    try:
        for cookie in ("turkishpath_refresh", "englishpath_refresh"):
            raw, digest = new_refresh_token()
            db.add(RefreshToken(user_id=user_id(TURKISH_LEARNER), token_hash=digest,
                                expires_at=dt.datetime.now(dt.timezone.utc) + dt.timedelta(days=5),
                                user_agent="before 0005", ip=""))
            held[cookie] = raw
        db.commit()
    finally:
        db.close()

    client.cookies.clear()
    for cookie, raw in held.items():
        client.cookies.set(cookie, raw, domain="testserver.local", path="/")
    # Renewing clears every old site cookie, not only the one it was renewed from.
    first = client.post("/api/turkish/auth/refresh")
    assert first.status_code == 200
    cleared = first.headers.get_list("set-cookie")
    for cookie in held:
        assert any(h.startswith(f'{cookie}=""') and "Max-Age=0" in h for h in cleared), cookie

    # And a sign-out ends them, even when the browser still presents them.
    token = first.json()["access_token"]
    for cookie, raw in held.items():
        client.cookies.set(cookie, raw, domain="testserver.local", path="/")
    assert client.post("/api/programming/auth/logout", headers=auth(token)).status_code == 204
    for cookie, raw in held.items():
        client.cookies.clear()
        client.cookies.set(cookie, raw, domain="testserver.local", path="/")
        site = cookie.removesuffix("path_refresh")
        assert client.post(f"/api/{site}/auth/refresh").status_code == 401, cookie
    client.cookies.clear()


# ------------------------------------------------------------------ exam ---
def test_paper_is_thirty_questions_easy_to_hard(client):
    token = signin(client, STUDENT)
    r = client.get("/api/programming/exam/paper", headers=auth(token))
    assert r.status_code == 200
    paper = r.json()
    assert paper["size"] == 30
    assert paper["bank_size"] == 300
    assert len(paper["code"]) == 6

    rank = {"Beginner": 0, "Intermediate": 1, "Advanced": 2}
    ranks = [rank[q["difficulty"]] for q in paper["questions"]]
    assert ranks == sorted(ranks), "paper must run easy to hard"
    bands = {b: ranks.count(rank[b]) for b in rank}
    assert bands == {"Beginner": 8, "Intermediate": 11, "Advanced": 11}


def test_unanswered_questions_carry_no_answer_key(client):
    """The whole reason the backend exists."""
    token = signin(client, STUDENT)
    paper = client.get("/api/programming/exam/paper", headers=auth(token)).json()
    for q in paper["questions"]:
        assert q.get("answer") is None, f"question {q['id']} leaked its answer"
        assert q.get("explanation") is None, f"question {q['id']} leaked its explanation"
    raw = client.get("/api/programming/exam/paper", headers=auth(token)).text
    assert '"explanation": "' not in raw


def test_answering_grades_server_side_and_returns_the_explanation(client):
    token = signin(client, STUDENT)
    paper = client.get("/api/programming/exam/paper", headers=auth(token)).json()
    qid = paper["questions"][0]["id"]

    r = client.post("/api/programming/exam/answer", headers=auth(token),
                    json={"question_id": qid, "choice_index": 0})
    assert r.status_code == 200
    body = r.json()
    assert body["question_id"] == qid
    assert isinstance(body["is_correct"], bool)
    assert 0 <= body["correct_index"] <= 3
    assert len(body["explanation"]) > 20
    assert body["answered"] == 1


def test_a_question_cannot_be_answered_twice(client):
    token = signin(client, STUDENT)
    paper = client.get("/api/programming/exam/paper", headers=auth(token)).json()
    qid = paper["questions"][1]["id"]
    assert client.post("/api/programming/exam/answer", headers=auth(token),
                       json={"question_id": qid, "choice_index": 1}).status_code == 200
    again = client.post("/api/programming/exam/answer", headers=auth(token),
                        json={"question_id": qid, "choice_index": 2})
    assert again.status_code == 409


def test_cannot_answer_a_question_not_on_your_paper(client):
    """Otherwise the whole bank could be walked to harvest explanations."""
    token = signin(client, STUDENT)
    paper = client.get("/api/programming/exam/paper", headers=auth(token)).json()
    on_paper = {q["id"] for q in paper["questions"]}
    off_paper = next(i for i in range(1, 301) if i not in on_paper)

    r = client.post("/api/programming/exam/answer", headers=auth(token),
                    json={"question_id": off_paper, "choice_index": 0})
    assert r.status_code == 400
    assert "not on your current paper" in r.json()["detail"]


def test_answered_questions_keep_their_key_on_reload(client):
    token = signin(client, STUDENT)
    paper = client.get("/api/programming/exam/paper", headers=auth(token)).json()
    answered = {a["question_id"] for a in paper["answers"]}
    for q in paper["questions"]:
        if q["id"] in answered:
            assert q["answer"] is not None
            assert q["explanation"]
        else:
            assert q["answer"] is None


def test_reveal_costs_the_point_but_gives_nothing_away(client):
    token = signin(client, STUDENT)
    paper = client.get("/api/programming/exam/paper", headers=auth(token)).json()
    done = {a["question_id"] for a in paper["answers"]}
    qid = next(q["id"] for q in paper["questions"] if q["id"] not in done)

    r = client.post("/api/programming/exam/reveal", headers=auth(token), json={"question_id": qid})
    assert r.status_code == 200
    assert r.json() == {"question_id": qid, "revealed": True}
    assert "explanation" not in r.text and "correct_index" not in r.text

    correct_before = client.get("/api/programming/exam/progress", headers=auth(token)).json()["unaided"]
    key = client.post("/api/programming/exam/answer", headers=auth(token),
                      json={"question_id": qid, "choice_index": 0}).json()
    right_choice = key["correct_index"]
    prog = client.get("/api/programming/exam/progress", headers=auth(token)).json()
    assert qid in client.get("/api/programming/exam/paper", headers=auth(token)).json()["revealed"]
    if key["is_correct"]:
        assert prog["unaided"] == correct_before, "a revealed question must not score"
    assert isinstance(right_choice, int)


def test_new_paper_draws_a_different_set(client):
    token = signin(client, STUDENT)
    first = client.get("/api/programming/exam/paper", headers=auth(token)).json()
    second = client.post("/api/programming/exam/paper/new", headers=auth(token)).json()
    assert second["size"] == 30
    assert second["code"] != first["code"]
    assert [q["id"] for q in second["questions"]] != [q["id"] for q in first["questions"]]
    assert second["answers"] == [], "a new paper starts empty"


def test_progress_reports_paper_and_lifetime(client):
    token = signin(client, STUDENT)
    r = client.get("/api/programming/exam/progress", headers=auth(token))
    assert r.status_code == 200
    p = r.json()
    assert p["size"] == 30
    assert p["bank_size"] == 300
    assert p["papers_sat"] >= 2
    assert p["lifetime_seen"] >= 1
    assert len(p["by_difficulty"]) == 3
    assert sum(t["total"] for t in p["by_topic"]) == 300


def test_exam_summary_reads_without_starting_a_paper(client):
    """Opening a dashboard must not count as sitting an exam."""
    admin = signin(client, ADMIN)
    created = client.post("/api/programming/admin/users", headers=auth(admin), json={
        "email": "summary@algopath-qa.com", "password": "Summary-Password-1!q",
        "role": "student", "must_change_password": False})
    assert created.status_code in (201, 409), created.text
    client.cookies.clear()

    token = signin(client, ("programming", "summary@algopath-qa.com", "Summary-Password-1!q"))
    before = client.get("/api/programming/exam/summary", headers=auth(token))
    assert before.status_code == 200
    assert before.json()["bank_size"] == 300
    papers_before = before.json()["papers_sat"]
    again = client.get("/api/programming/exam/summary", headers=auth(token)).json()
    assert again["papers_sat"] == papers_before, "reading the summary drew a paper"

    client.get("/api/programming/exam/paper", headers=auth(token))
    after = client.get("/api/programming/exam/summary", headers=auth(token)).json()
    assert after["current"] is not None
    assert after["current"]["size"] == 30
    assert "explanation" not in client.get("/api/programming/exam/summary", headers=auth(token)).text
    client.cookies.clear()


# -------------------------------------------------------------- progress ---
def test_progress_is_saved_to_the_site_account_with_revisions(client):
    token = signin(client, TURKISH_LEARNER)
    client.delete("/api/turkish/progress", headers=auth(token))

    empty = client.get("/api/turkish/progress", headers=auth(token)).json()
    assert empty == {"platform": "turkish", "revision": 0, "updated_at": None, "data": {}}

    saved = client.put("/api/turkish/progress", headers=auth(token), json={
        "data": {"turkishpath:v1:progress": '{"completedLessons":["a1-01"]}'},
        "base_revision": None})
    assert saved.status_code == 200, saved.text
    assert saved.json()["revision"] == 1

    record = client.get("/api/turkish/progress", headers=auth(token)).json()
    assert record["data"] == {"turkishpath:v1:progress": '{"completedLessons":["a1-01"]}'}
    assert record["revision"] == 1


def test_a_site_cannot_store_another_sites_keys(client):
    token = signin(client, TURKISH_LEARNER)
    current = client.get("/api/turkish/progress", headers=auth(token)).json()["revision"]
    r = client.put("/api/turkish/progress", headers=auth(token), json={
        "data": {"algopath-progress-v1": "{}"}, "base_revision": current})
    assert r.status_code == 422
    assert client.get("/api/turkish/progress", headers=auth(token)).json()["revision"] == current


def test_stale_writes_are_refused_so_devices_cannot_overwrite_each_other(client):
    token = signin(client, KURDISH_LEARNER)
    base = client.get("/api/kurdish/progress", headers=auth(token)).json()["revision"]
    first = client.put("/api/kurdish/progress", headers=auth(token), json={
        "data": {"skk:v1:exerciseStats": '{"a":1}'}, "base_revision": base})
    assert first.status_code == 200, first.text
    assert first.json()["revision"] == base + 1

    stale = client.put("/api/kurdish/progress", headers=auth(token), json={
        "data": {"skk:v1:exerciseStats": "{}"}, "base_revision": base})
    assert stale.status_code == 409
    kept = client.get("/api/kurdish/progress", headers=auth(token)).json()
    assert kept["data"] == {"skk:v1:exerciseStats": '{"a":1}'}


def test_saved_progress_is_private_to_its_account(client):
    token = signin(client, TURKISH_LEARNER)
    base = client.get("/api/turkish/progress", headers=auth(token)).json()["revision"]
    assert client.put("/api/turkish/progress", headers=auth(token), json={
        "data": {"turkishpath:v1:favorites": '["learner-only-marker"]'},
        "base_revision": base}).status_code == 200
    client.cookies.clear()
    other = signin(client, TURKISH_OTHER)
    assert "learner-only-marker" not in client.get("/api/turkish/progress", headers=auth(other)).text
    client.cookies.clear()


def test_oversized_progress_is_refused(client):
    token = signin(client, KURDISH_LEARNER)
    base = client.get("/api/kurdish/progress", headers=auth(token)).json()["revision"]
    r = client.put("/api/kurdish/progress", headers=auth(token), json={
        "data": {"skk:v1:blob": "x" * 250_000}, "base_revision": base})
    assert r.status_code == 413


def test_resetting_progress_clears_the_account(client):
    token = signin(client, TURKISH_OTHER)
    base = client.get("/api/turkish/progress", headers=auth(token)).json()["revision"]
    assert client.put("/api/turkish/progress", headers=auth(token), json={
        "data": {"turkishpath:v1:progress": "{}"}, "base_revision": base}).status_code == 200
    assert client.delete("/api/turkish/progress", headers=auth(token)).status_code == 204
    assert client.get("/api/turkish/progress", headers=auth(token)).json()["revision"] == 0


def test_deleting_an_account_deletes_its_saved_progress(client):
    admin = signin(client, TURKISH_ADMIN)
    created = client.post("/api/turkish/admin/users", headers=auth(admin), json={
        "email": "leaving@turkishpath-qa.com", "password": "Leaving-Password-5%t",
        "role": "student", "must_change_password": False})
    assert created.status_code == 201, created.text
    uid = created.json()["id"]
    assert created.json()["site"] == "all"

    client.cookies.clear()
    token = signin(client, ("turkish", "leaving@turkishpath-qa.com", "Leaving-Password-5%t"))
    assert client.put("/api/turkish/progress", headers=auth(token), json={
        "data": {"turkishpath:v1:progress": "{}"}, "base_revision": None}).status_code == 200

    client.cookies.clear()
    admin = signin(client, TURKISH_ADMIN)
    assert client.delete(f"/api/turkish/admin/users/{uid}", headers=auth(admin)).status_code == 204
    db = SessionLocal()
    try:
        assert db.query(PlatformProgress).filter(PlatformProgress.user_id == uid).count() == 0
    finally:
        db.close()
    client.cookies.clear()


# ----------------------------------------------------------------- admin ---
def test_students_cannot_reach_admin_routes(client):
    token = signin(client, STUDENT)
    assert client.get("/api/programming/admin/users", headers=auth(token)).status_code == 403
    assert client.get("/api/programming/admin/overview", headers=auth(token)).status_code == 403
    assert client.post("/api/programming/admin/users", headers=auth(token),
                       json={"email": "x@y.test", "password": "Whatever-12345!"}
                       ).status_code == 403


def test_an_administrator_manages_every_account_from_any_console(client):
    token = signin(client, ADMIN)
    learners = {user_id(account) for account in (STUDENT, TURKISH_LEARNER, KURDISH_LEARNER,
                                                ENGLISH_LEARNER)}
    for console in ("programming", "turkish", "kurdish", "english"):
        rows = client.get(f"/api/{console}/admin/users", headers=auth(token))
        assert rows.status_code == 200, f"{console}: {rows.text}"
        assert learners <= {row["id"] for row in rows.json()}, console
        assert {row["site"] for row in rows.json()} == {"all"}, "every account is academy-wide"

    # Any learner can be read and changed from any console, by id.
    learner = user_id(KURDISH_LEARNER)
    assert client.get(f"/api/turkish/admin/users/{learner}", headers=auth(token)).status_code == 200
    renamed = client.patch(f"/api/programming/admin/users/{learner}", headers=auth(token),
                           json={"full_name": "Renamed From AIGoPath"})
    assert renamed.status_code == 200 and renamed.json()["full_name"] == "Renamed From AIGoPath"
    client.cookies.clear()


def test_an_administrator_adds_an_account_for_any_course(client):
    """The console you are standing in does not limit which course an account opens."""
    token = signin(client, ADMIN)
    created = client.post("/api/programming/admin/users", headers=auth(token), json={
        "email": "added.from.aigopath@kurdishpath-qa.com", "password": "Added-Password-5!v",
        "site": "kurdish", "must_change_password": False})
    assert created.status_code == 201, created.text
    assert created.json()["site"] == "all"

    # One academy account holding the Kurdish course: it signs in anywhere, and
    # the Kurdish course is the one it opens.
    r = client.post("/api/turkish/auth/login", json={
        "email": "added.from.aigopath@kurdishpath-qa.com", "password": "Added-Password-5!v"})
    assert r.status_code == 200
    assert r.json()["user"]["course_access"] == {"programming": False, "turkish": False,
                                                 "kurdish": True, "english": False}

    # With no course named, the account is made for the console's own course.
    here = client.post("/api/turkish/admin/users", headers=auth(token), json={
        "email": "added.here@turkishpath-qa.com", "password": "Added-Password-6!v"})
    assert here.status_code == 201
    here_login = client.post("/api/programming/auth/login", json={
        "email": "added.here@turkishpath-qa.com", "password": "Added-Password-6!v"})
    assert here_login.json()["user"]["course_access"]["turkish"] is True
    assert client.post("/api/turkish/admin/users", headers=auth(token), json={
        "email": "added.nowhere@turkishpath-qa.com", "password": "Added-Password-7!v",
        "site": "chess"}).status_code == 422
    client.cookies.clear()


def test_one_address_is_one_account_whatever_its_role(client):
    """Otherwise a sign-in could mean two different accounts."""
    token = signin(client, ADMIN)
    taken = client.post("/api/kurdish/admin/users", headers=auth(token), json={
        "email": ADMIN[1], "password": "Another-Password-8!v", "site": "kurdish"})
    assert taken.status_code == 409
    as_admin = client.post("/api/programming/admin/users", headers=auth(token), json={
        "email": STUDENT[1], "password": "Another-Password-9!v", "role": "admin"})
    assert as_admin.status_code == 409
    # A learner already holding a course is not given a second account for another.
    second = client.post("/api/english/admin/users", headers=auth(token), json={
        "email": STUDENT[1], "password": "Another-Password-7!v", "site": "english"})
    assert second.status_code == 409 and "another course" in second.json()["detail"]
    client.cookies.clear()


def test_promoting_and_demoting_keeps_the_one_account_and_its_courses(client):
    token = signin(client, ADMIN)
    learner_id = user_id(TURKISH_LEARNER)

    promoted = client.patch(f"/api/kurdish/admin/users/{learner_id}", headers=auth(token),
                            json={"role": "admin"})
    assert promoted.status_code == 200, promoted.text
    assert promoted.json()["site"] == "all" and promoted.json()["role"] == "admin"
    r = client.post("/api/programming/auth/login", json={
        "email": TURKISH_LEARNER[1], "password": TURKISH_LEARNER[2]})
    assert r.status_code == 200 and all(r.json()["user"]["course_access"].values()), \
        "an administrator opens every course"

    demoted = client.patch(f"/api/kurdish/admin/users/{learner_id}", headers=auth(token),
                           json={"role": "student"})
    assert demoted.status_code == 200 and demoted.json()["site"] == "all"
    back = client.post("/api/programming/auth/login", json={
        "email": TURKISH_LEARNER[1], "password": TURKISH_LEARNER[2]})
    assert back.status_code == 200
    assert back.json()["user"]["course_access"] == {"programming": False, "turkish": True,
                                                    "kurdish": False, "english": False}, \
        "back to exactly the courses it holds"
    client.cookies.clear()


def test_exam_results_exist_only_on_aigopath(client):
    turkish_admin = signin(client, TURKISH_ADMIN)
    assert client.get("/api/turkish/admin/dashboard", headers=auth(turkish_admin)).status_code == 404
    learner_id = user_id(TURKISH_LEARNER)
    assert client.post(f"/api/turkish/admin/users/{learner_id}/reset-progress",
                       headers=auth(turkish_admin)).status_code == 404
    overview = client.get("/api/turkish/admin/overview", headers=auth(turkish_admin)).json()
    assert overview["bank_size"] == 0 and overview["users"] >= 4
    detail = client.get(f"/api/turkish/admin/users/{learner_id}", headers=auth(turkish_admin)).json()
    assert detail["papers"] == [] and detail["by_topic"] == []
    client.cookies.clear()


def test_admin_can_list_users_with_progress(client):
    token = signin(client, ADMIN)
    r = client.get("/api/programming/admin/users", headers=auth(token))
    assert r.status_code == 200
    rows = r.json()
    assert len(rows) >= 2
    student = next(u for u in rows if u["email"] == STUDENT[1])
    assert student["papers_sat"] >= 2
    assert student["answered"] >= 1
    assert student["current_paper"]


def test_admin_can_create_update_and_delete_a_user(client):
    token = signin(client, ADMIN)
    created = client.post("/api/programming/admin/users", headers=auth(token), json={
        "email": "New.Person@algopath-qa.com", "password": "Fresh-Password-7$k",
        "full_name": "New Person", "role": "student"})
    assert created.status_code == 201, created.text
    uid = created.json()["id"]

    # Email is matched case-insensitively.
    dupe = client.post("/api/programming/admin/users", headers=auth(token), json={
        "email": "new.person@algopath-qa.com", "password": "Another-Password-8$k"})
    assert dupe.status_code == 409

    assert client.post("/api/programming/auth/login", json={
        "email": "new.person@algopath-qa.com", "password": "Fresh-Password-7$k"}
        ).status_code == 200

    patched = client.patch(f"/api/programming/admin/users/{uid}", headers=auth(token),
                           json={"full_name": "Renamed", "is_active": False})
    assert patched.status_code == 200
    assert patched.json()["full_name"] == "Renamed"
    assert patched.json()["is_active"] is False

    assert client.post("/api/programming/auth/login", json={
        "email": "new.person@algopath-qa.com", "password": "Fresh-Password-7$k"}
        ).status_code == 403

    assert client.delete(f"/api/programming/admin/users/{uid}", headers=auth(token)).status_code == 204
    assert client.get(f"/api/programming/admin/users/{uid}", headers=auth(token)).status_code == 404


def test_admin_cannot_lock_themselves_out(client):
    for account in (ADMIN, TURKISH_ADMIN):
        site = account[0]
        token = signin(client, account)
        uid = client.get(f"/api/{site}/auth/me", headers=auth(token)).json()["id"]
        assert client.patch(f"/api/{site}/admin/users/{uid}", headers=auth(token),
                            json={"is_active": False}).status_code == 400
        assert client.patch(f"/api/{site}/admin/users/{uid}", headers=auth(token),
                            json={"role": "student"}).status_code == 400
        assert client.delete(f"/api/{site}/admin/users/{uid}", headers=auth(token)).status_code == 400
    client.cookies.clear()


def test_weak_passwords_are_refused(client):
    token = signin(client, ADMIN)
    r = client.post("/api/programming/admin/users", headers=auth(token),
                    json={"email": "weak@algopath-qa.com", "password": "short"})
    assert r.status_code == 422
    assert "12 characters" in r.json()["detail"]


def test_password_reset_revokes_sessions(client):
    token = signin(client, ADMIN)
    student_id = user_id(STUDENT)

    r = client.post(f"/api/programming/admin/users/{student_id}/password", headers=auth(token),
                    json={"new_password": "Reset-Password-3!q", "must_change_password": True})
    assert r.status_code == 200
    assert r.json()["must_change_password"] is True

    assert login(client, STUDENT).status_code == 401
    # One account: the new password opens it from every site's sign-in page.
    for site in ("programming", "turkish"):
        assert client.post(f"/api/{site}/auth/login", json={
            "email": STUDENT[1], "password": "Reset-Password-3!q"}).status_code == 200

    # Put the shared fixture back for the tests that follow.
    client.cookies.clear()
    admin_token = signin(client, ADMIN)
    client.post(f"/api/programming/admin/users/{student_id}/password", headers=auth(admin_token),
                json={"new_password": STUDENT[2], "must_change_password": False})
    client.cookies.clear()


def test_admin_sees_a_users_detail(client):
    token = signin(client, ADMIN)
    student_id = user_id(STUDENT)
    r = client.get(f"/api/programming/admin/users/{student_id}", headers=auth(token))
    assert r.status_code == 200
    d = r.json()
    assert d["user"]["email"] == STUDENT[1]
    assert len(d["by_difficulty"]) == 3
    assert sum(t["total"] for t in d["by_topic"]) == 300
    assert len(d["papers"]) >= 2


def test_times_are_sent_as_utc_so_browsers_do_not_shift_them(client):
    # SQLite returns stored times without a zone; sent unmarked, a browser in
    # Istanbul shows a sign-in from a moment ago as "3 h ago".
    def utc(value):
        parsed = dt.datetime.fromisoformat(value.replace("Z", "+00:00"))
        assert parsed.utcoffset() == dt.timedelta(0), value
        return parsed

    token = signin(client, ADMIN)
    me = client.get("/api/programming/auth/me", headers=auth(token)).json()
    utc(me["created_at"])
    assert dt.datetime.now(dt.timezone.utc) - utc(me["last_login_at"]) < dt.timedelta(minutes=1)

    detail = client.get(f"/api/programming/admin/users/{user_id(STUDENT)}", headers=auth(token)).json()
    utc(detail["user"]["created_at"])
    for paper in detail["papers"]:
        utc(paper["created_at"])
    for answer in detail["recent"]:
        utc(answer["answered_at"])
    for row in client.get("/api/programming/admin/audit", headers=auth(token)).json():
        utc(row["created_at"])
    for row in client.get("/api/programming/admin/dashboard", headers=auth(token)).json()["leaderboard"]:
        if row["last_seen"]:
            utc(row["last_seen"])


def test_reset_progress_keeps_the_account(client):
    token = signin(client, ADMIN)
    student_id = user_id(STUDENT)
    r = client.post(f"/api/programming/admin/users/{student_id}/reset-progress", headers=auth(token))
    assert r.status_code == 200
    assert r.json()["answered"] == 0
    assert r.json()["papers_sat"] == 0
    assert r.json()["is_active"] is True


def test_the_audit_log_covers_every_site_and_files_each_entry_under_one(client):
    token = signin(client, TURKISH_ADMIN)
    client.post("/api/turkish/admin/users", headers=auth(token), json={
        "email": "audited@turkishpath-qa.com", "password": "Audited-Password-4^h",
        "site": "kurdish"})

    rows = client.get("/api/kurdish/admin/audit", headers=auth(token)).json()
    assert rows, "administrators read one academy-wide log"
    filed = {row["target_email"]: row["site"] for row in rows if row["action"] == "user.created"}
    # The entry is filed under the site the new account belongs to, not the
    # console it was created from, and never under the academy-wide scope.
    assert filed.get("audited@turkishpath-qa.com") == "kurdish"
    assert all(row["site"] in ("programming", "turkish", "kurdish", "english") for row in rows)
    assert {"user.created", "user.password_reset", "user.progress_reset"} <= {r["action"] for r in rows}
    client.cookies.clear()


def test_change_own_password_requires_the_current_one(client):
    token = signin(client, ADMIN)
    bad = client.post("/api/programming/auth/change-password", headers=auth(token),
                      json={"current_password": "nope", "new_password": "Whatever-New-1!x"})
    assert bad.status_code == 400


def test_api_responses_are_not_cacheable(client):
    token = signin(client, ADMIN)
    r = client.get("/api/programming/auth/me", headers=auth(token))
    assert r.headers.get("cache-control") == "no-store"
    assert r.headers.get("x-content-type-options") == "nosniff"


def test_pages_carry_a_content_security_policy(client):
    r = client.get("/")
    csp = r.headers.get("content-security-policy", "")
    directives = dict(part.strip().split(" ", 1) for part in csp.split(";") if " " in part.strip())
    assert directives.get("frame-ancestors") == "'none'"
    assert directives.get("object-src") == "'none'"
    assert "'unsafe-inline'" not in directives.get("script-src", ""), "scripts must not run inline"
    assert "'unsafe-eval'" not in directives.get("script-src", "")
    assert r.headers.get("x-frame-options") == "DENY"
    assert r.headers.get("referrer-policy") == "same-origin"
    # Speaking practice (EnglishPath, TurkishPath) needs the microphone on the
    # academy's own pages; nothing needs the camera or location.
    permissions = r.headers.get("permissions-policy", "")
    assert "microphone=(self)" in permissions
    assert "camera=()" in permissions and "geolocation=()" in permissions


def test_the_inline_theme_script_is_allowed_by_hash():
    from backend.app.headers import inline_script_hashes

    page = ('<script type="module" src="/x.js"></script>'
            '<script>\n  var a = 1;\n</script>')
    hashes = inline_script_hashes(page)
    assert len(hashes) == 1 and hashes[0].startswith("'sha256-")
    import base64
    import hashlib
    expected = base64.b64encode(hashlib.sha256(b"\n  var a = 1;\n").digest()).decode()
    assert hashes[0] == f"'sha256-{expected}'"


def test_an_unexpected_error_reaches_the_learner_as_a_plain_sentence():
    from fastapi.routing import APIRoute

    def explode():
        raise RuntimeError("secret detail: /srv/os-academy/backend/app/db.py password=hunter2")

    route = APIRoute("/api/test-unexpected-error", explode, methods=["GET"])
    app.router.routes.insert(0, route)
    try:
        with TestClient(app, raise_server_exceptions=False) as quiet:
            r = quiet.get("/api/test-unexpected-error")
    finally:
        app.router.routes.remove(route)
    assert r.status_code == 500
    body = r.text
    assert "Something went wrong" in r.json()["detail"]
    for leak in ("secret detail", "hunter2", "/srv/", "Traceback", "RuntimeError"):
        assert leak not in body


# ------------------------------------------------------ admin dashboard ---
def test_dashboard_bundles_what_the_console_needs(client):
    token = signin(client, ADMIN)
    r = client.get("/api/programming/admin/dashboard", headers=auth(token))
    assert r.status_code == 200
    d = r.json()
    assert set(d) >= {"overview", "days", "leaderboard", "weakest_topics",
                      "by_difficulty", "generated_at"}
    assert len(d["days"]) == 14, "the chart covers a fortnight"
    assert d["overview"]["bank_size"] == 300
    assert all(row["email"] != ADMIN[1] for row in d["leaderboard"])
    for row in d["leaderboard"]:
        assert 0 <= row["coverage"] <= 100
        assert row["unaided"] <= row["answered"]


def test_students_cannot_read_the_dashboard(client):
    token = signin(client, STUDENT)
    assert client.get("/api/programming/admin/dashboard", headers=auth(token)).status_code == 403


# ------------------------------------------------ the web application ---
# The gate is server-side on purpose: a JavaScript redirect fires after the
# HTML has already been delivered, so it stops a person, not a `curl`.
PUBLIC_PAGES = ["/", "/login", "/signup", "/learning", "/profile", "/settings",
                "/programming/login", "/turkish/login", "/english/login",
                "/kurdish/login?next=%2Fkurdish%2Falphabet", "/python-basics.html"]
SITE_PAGES = {
    "programming": ["/programming", "/programming/python-basics", "/programming/fundamentals/print"],
    "turkish": ["/turkish", "/turkish/levels/a1", "/turkish/lesson/a1-vowel-harmony"],
    "kurdish": ["/kurdish", "/kurdish/alphabet", "/kurdish/grammar/pronouns"],
    "english": ["/english", "/english/levels", "/english/lesson/a1-01"],
}
PRIVATE_FILES = {
    "programming": ["/assets/programming/lesson-test.js"],
    "turkish": ["/assets/turkish/curriculum-test.js", "/turkish/audio/manifest.json"],
    "kurdish": ["/assets/kurdish/kurdish-test.js", "/kurdish/data/words.json"],
    "english": ["/assets/english/english-test.js"],
}
ACCOUNT_FOR = {
    "programming": STUDENT, "turkish": TURKISH_LEARNER,
    "kurdish": KURDISH_LEARNER, "english": ENGLISH_LEARNER,
}


def cookie_session(client, account):
    client.cookies.clear()
    assert login(client, account).status_code == 200


def test_public_pages_get_the_application_shell(client):
    client.cookies.clear()
    for page in PUBLIC_PAGES:
        r = client.get(page, follow_redirects=False)
        assert r.status_code == 200, page
        assert "<title>OS Academy</title>" in r.text, page
        assert r.headers["cache-control"] == "no-cache", page


def test_build_files_are_served_and_missing_files_are_real_404s(client):
    r = client.get("/assets/index-test.js")
    assert r.status_code == 200 and "shell" in r.text
    assert "immutable" in r.headers["cache-control"]
    assert client.get("/favicon.svg").status_code == 200

    missing = client.get("/assets/index-missing.js")
    assert missing.status_code == 404
    assert "<title>" not in missing.text, "a missing script must not receive the HTML shell"

    api = client.get("/api/no-such-endpoint")
    assert api.status_code == 404
    assert api.headers["content-type"].startswith("application/json")


def test_files_outside_the_build_are_never_served(client):
    for path in ["/%2e%2e/outside-secret.txt", "/assets/%2e%2e/%2e%2e/outside-secret.txt",
                 "/..%2foutside-secret.txt"]:
        r = client.get(path)
        assert "not-for-the-web" not in r.text, path


def test_signed_out_visitors_are_sent_to_each_sites_sign_in_page(client):
    client.cookies.clear()
    for site, pages in SITE_PAGES.items():
        for page in pages:
            r = client.get(page, follow_redirects=False)
            assert r.status_code == 303, f"{page} was served to a signed-out visitor"
            assert r.headers["location"] == f"/{site}/login?next=" + quote(page, safe="")

    r = client.get("/turkish/levels/a1?tab=words", follow_redirects=False)
    assert r.headers["location"] == "/turkish/login?next=" + quote("/turkish/levels/a1?tab=words", safe="")


def test_site_content_needs_that_sites_session(client):
    client.cookies.clear()
    for files in PRIVATE_FILES.values():
        for path in files:
            r = client.get(path)
            assert r.status_code == 401, path
            assert "content" not in r.text and "recording" not in r.text, path


def test_a_session_opens_only_the_courses_it_holds(client):
    """Every learner is signed in academy-wide, so this is the course boundary:
    another course's pages send them to that course's page, and its code and
    data are refused outright."""
    for site, account in ACCOUNT_FOR.items():
        cookie_session(client, account)
        held = {site} | ({"turkish"} if account == STUDENT else set())
        for other, pages in SITE_PAGES.items():
            for page in pages:
                r = client.get(page, follow_redirects=False)
                if other in held:
                    assert r.status_code == 200, f"{site} session → {page}: {r.status_code}"
                else:
                    assert r.status_code == 303, f"{site} session → {page}: {r.status_code}"
                    assert r.headers["location"] == f"/courses?site={other}&locked=1"
            for path in PRIVATE_FILES[other]:
                r = client.get(path)
                expected = 200 if other in held else 403
                assert r.status_code == expected, f"{site} session → {path}: {r.status_code}"
        chunk = client.get(PRIVATE_FILES[site][0])
        assert chunk.headers["cache-control"] == "private, no-cache"
    client.cookies.clear()


def test_accounts_pages_are_for_administrators_only(client):
    cookie_session(client, TURKISH_LEARNER)
    r = client.get("/turkish/accounts", follow_redirects=False)
    assert r.status_code == 303 and r.headers["location"] == "/turkish"

    # One administrator session opens every console, whichever page it began on.
    cookie_session(client, ADMIN)
    for site in ("programming", "turkish", "kurdish", "english"):
        assert client.get(f"/{site}/accounts", follow_redirects=False).status_code == 200, site
    client.cookies.clear()


def test_an_administrator_session_opens_every_site(client):
    """Signed in once, an administrator is signed in to all three sites."""
    cookie_session(client, ADMIN)
    assert list(client.cookies) == ["osacademy_refresh"]
    for site, pages in SITE_PAGES.items():
        for page in pages:
            assert client.get(page, follow_redirects=False).status_code == 200, page
        for path in PRIVATE_FILES[site]:
            r = client.get(path)
            assert r.status_code == 200, path
            # Still never cached in a shared cache: it is private content.
            assert r.headers["cache-control"] == "private, no-cache", path
    client.cookies.clear()


def test_api_docs_need_an_administrator_of_any_site(client):
    client.cookies.clear()
    assert client.get("/api/docs", follow_redirects=False).status_code == 303
    cookie_session(client, STUDENT)
    r = client.get("/api/docs", follow_redirects=False)
    assert r.status_code == 303 and r.headers["location"] == "/"
    cookie_session(client, TURKISH_ADMIN)
    assert client.get("/api/docs", follow_redirects=False).status_code == 200
    client.cookies.clear()


def test_signing_out_closes_the_courses_again(client):
    cookie_session(client, KURDISH_LEARNER)
    raw = client.cookies["osacademy_refresh"]
    assert client.get("/kurdish/alphabet", follow_redirects=False).status_code == 200
    client.post("/api/kurdish/auth/logout")

    assert client.get("/kurdish/alphabet", follow_redirects=False).status_code == 303
    # Even a copy of the old cookie no longer works: sign-out is server-side.
    client.cookies.clear()
    client.cookies.set("osacademy_refresh", raw)
    assert client.get("/kurdish/alphabet", follow_redirects=False).status_code == 303
    assert client.get("/kurdish/data/words.json").status_code == 401
    client.cookies.clear()


def test_a_request_racing_a_token_refresh_still_loads(client):
    """Rotation grace: a chunk requested alongside a refresh carries the old token."""
    chunk = PRIVATE_FILES["programming"][0]
    cookie_session(client, STUDENT)
    old = client.cookies["osacademy_refresh"]
    assert client.post("/api/programming/auth/refresh").status_code == 200
    new = client.cookies["osacademy_refresh"]

    client.cookies.clear()
    client.cookies.set("osacademy_refresh", old)
    assert client.get(chunk).status_code == 200

    # Once the successor is signed out, the replaced token is refused too.
    client.cookies.clear()
    client.cookies.set("osacademy_refresh", new)
    client.post("/api/programming/auth/logout")
    for token in (new, old):
        client.cookies.clear()
        client.cookies.set("osacademy_refresh", token)
        assert client.get(chunk).status_code == 401
    client.cookies.clear()


def test_a_deactivated_account_cannot_open_its_site(client):
    """Deactivating an account must lock the door immediately, not at expiry."""
    learner_id = user_id(TURKISH_OTHER)
    cookie_session(client, TURKISH_OTHER)
    assert client.get("/turkish", follow_redirects=False).status_code == 200
    learner_cookies = dict(client.cookies)

    client.cookies.clear()
    admin_token = signin(client, TURKISH_ADMIN)
    client.patch(f"/api/turkish/admin/users/{learner_id}", headers=auth(admin_token),
                 json={"is_active": False})

    client.cookies.clear()
    for name, value in learner_cookies.items():
        client.cookies.set(name, value)
    assert client.get("/turkish", follow_redirects=False).status_code == 303

    client.cookies.clear()
    admin_token = signin(client, TURKISH_ADMIN)
    client.patch(f"/api/turkish/admin/users/{learner_id}", headers=auth(admin_token),
                 json={"is_active": True})
    client.cookies.clear()


# ------------------------------------------------------ account tooling ---
def test_grant_course_adds_a_course_to_the_learners_one_account(client):
    db = SessionLocal()
    try:
        before = db.query(User).filter(User.email == KURDISH_LEARNER[1]).count()
        learner = grant_course(db, email=KURDISH_LEARNER[1], site="english")
        assert learner.id == user_id(KURDISH_LEARNER)
        assert db.query(User).filter(User.email == KURDISH_LEARNER[1]).count() == before, \
            "no second account"
        with pytest.raises(AccountError):
            grant_course(db, email=KURDISH_LEARNER[1], site="english")     # already held
        with pytest.raises(AccountError):
            grant_course(db, email="nobody@algopath-qa.com", site="turkish")
        with pytest.raises(AccountError):
            grant_course(db, email=ADMIN[1], site="kurdish")               # opens everything
    finally:
        db.close()

    r = login(client, KURDISH_LEARNER)
    assert r.json()["user"]["course_access"]["english"] is True
    client.cookies.clear()


def test_the_command_line_makes_academy_wide_accounts(client):
    db = SessionLocal()
    try:
        learner = create_user(db, site="kurdish", email="tooling@kurdishpath-qa.com",
                              password="Tooling-Password-2!z")
        assert learner.site == "all" and learner.role == "student"
        promoted = promote(db, email="tooling@kurdishpath-qa.com")
        assert promoted.site == "all" and promoted.role == "admin"
        with pytest.raises(AccountError):
            promote(db, email="tooling@kurdishpath-qa.com")      # already an administrator
        with pytest.raises(AccountError):
            # One address is one account: no second one for another course.
            create_user(db, site="turkish", email="tooling@kurdishpath-qa.com",
                        password="Tooling-Password-3!z")
        with pytest.raises(AccountError):
            create_user(db, email="no.site@osacademy-qa.com", password="Tooling-Password-4!z")
        straight = create_user(db, email="cli.admin@osacademy-qa.com",
                               password="Tooling-Password-5!z", role="admin")
        assert straight.site == "all"
    finally:
        db.close()

    assert client.post("/api/programming/auth/login", json={
        "email": "tooling@kurdishpath-qa.com", "password": "Tooling-Password-2!z"}).status_code == 200
    client.cookies.clear()


# ------------------------------------------------------------ migration ---
OLD_SCHEMA = [
    """CREATE TABLE users (
        id INTEGER NOT NULL, email VARCHAR(255) NOT NULL, email_display VARCHAR(255) NOT NULL,
        full_name VARCHAR(120) NOT NULL, role VARCHAR(16) NOT NULL, password_hash TEXT NOT NULL,
        is_active BOOLEAN NOT NULL, must_change_password BOOLEAN NOT NULL,
        failed_attempts INTEGER NOT NULL, locked_until DATETIME, created_at DATETIME NOT NULL,
        last_login_at DATETIME, PRIMARY KEY (id))""",
    "CREATE UNIQUE INDEX ix_users_email ON users (email)",
    """CREATE TABLE audit_log (
        id INTEGER NOT NULL, actor_id INTEGER, actor_email VARCHAR(255) NOT NULL,
        action VARCHAR(64) NOT NULL, target_email VARCHAR(255) NOT NULL, detail JSON NOT NULL,
        ip VARCHAR(64) NOT NULL, created_at DATETIME NOT NULL, PRIMARY KEY (id))""",
    """INSERT INTO users VALUES (1, 'old@algopath-qa.com', 'Old@algopath-qa.com', 'Old', 'admin',
        'hash', 1, 0, 0, NULL, '2026-01-01 00:00:00', NULL)""",
    """INSERT INTO audit_log VALUES (1, 1, 'Old@algopath-qa.com', 'auth.login', '', '{}', '',
        '2026-01-01 00:00:00')""",
]


def test_an_existing_aigopath_database_is_upgraded_with_a_backup():
    folder = Path(tempfile.mkdtemp(prefix="os-academy-migration-"))
    engine = create_engine(f"sqlite:///{(folder / 'old.db').as_posix()}")
    with engine.begin() as conn:
        for statement in OLD_SCHEMA:
            conn.execute(text(statement))

    upgrade(engine)
    upgrade(engine)  # running it again changes nothing

    inspector = inspect(engine)
    assert "site" in {c["name"] for c in inspector.get_columns("users")}
    assert "site" in {c["name"] for c in inspector.get_columns("audit_log")}
    with engine.begin() as conn:
        # The one account was AIGoPath's administrator, so it becomes the
        # academy's: same id, email and password hash, every site.
        assert conn.execute(text("SELECT site, email, role FROM users")).all() == [
            ("all", "old@algopath-qa.com", "admin")]
        assert conn.execute(text("SELECT site FROM audit_log")).scalar() == "programming"
        # A learner address may exist once per site...
        conn.execute(text("""INSERT INTO users (id, site, email, email_display, full_name, role,
            password_hash, is_active, must_change_password, failed_attempts, created_at)
            VALUES (2, 'turkish', 'learner@algopath-qa.com', 'x', '', 'student', 'h', 1, 0, 0, '2026-01-02')"""))
    # ...but still only once within a site.
    with pytest.raises(Exception):
        with engine.begin() as conn:
            conn.execute(text("""INSERT INTO users (id, site, email, email_display, full_name, role,
                password_hash, is_active, must_change_password, failed_attempts, created_at)
                VALUES (3, 'turkish', 'learner@algopath-qa.com', 'x', '', 'student', 'h', 1, 0, 0, '2026-01-02')"""))

    backups = list((folder / "backups").glob("old-*-before-site-accounts.db"))
    assert len(backups) == 1, "the database must be copied before it is changed"
    engine.dispose()


def test_site_administrators_become_academy_wide_with_a_backup():
    """The second upgrade: a database that already has per-site accounts."""
    folder = Path(tempfile.mkdtemp(prefix="os-academy-admins-"))
    engine = create_engine(f"sqlite:///{(folder / 'sites.db').as_posix()}")
    rows = [
        (1, 'programming', 'boss@osacademy-qa.com', 'admin'),
        (2, 'turkish', 'shared@osacademy-qa.com', 'admin'),
        (3, 'kurdish', 'shared@osacademy-qa.com', 'student'),
        (4, 'turkish', 'learner@osacademy-qa.com', 'student'),
    ]
    with engine.begin() as conn:
        conn.execute(text("""CREATE TABLE users (
            id INTEGER NOT NULL, site VARCHAR(16) NOT NULL, email VARCHAR(255) NOT NULL,
            email_display VARCHAR(255) NOT NULL, full_name VARCHAR(120) NOT NULL,
            role VARCHAR(16) NOT NULL, password_hash TEXT NOT NULL, is_active BOOLEAN NOT NULL,
            must_change_password BOOLEAN NOT NULL, failed_attempts INTEGER NOT NULL,
            locked_until DATETIME, created_at DATETIME NOT NULL, last_login_at DATETIME,
            PRIMARY KEY (id))"""))
        conn.execute(text("CREATE UNIQUE INDEX uq_users_site_email ON users (site, email)"))
        for user_id_, site, email, role in rows:
            conn.execute(text("""INSERT INTO users VALUES (:id, :site, :email, :email, '', :role,
                'h', 1, 0, 0, NULL, '2026-01-01 00:00:00', NULL)"""),
                {"id": user_id_, "site": site, "email": email, "role": role})

    upgrade(engine)
    upgrade(engine)  # running it again changes nothing

    with engine.begin() as conn:
        after = dict(conn.execute(text("SELECT id, site FROM users")).all())
    assert after[1] == "all", "an administrator opens every site"
    # This one shares its address with a learner on another site, so promoting
    # it would make a sign-in ambiguous: it is left alone and logged instead.
    assert after[2] == "turkish"
    assert after[3] == "kurdish" and after[4] == "turkish"

    backups = list((folder / "backups").glob("sites-*-before-global-admins.db"))
    assert len(backups) == 1, "the database must be copied before it is changed"
    engine.dispose()


def test_a_client_that_went_away_is_not_logged_as_a_crash(caplog):
    """Starlette reports a request whose client disconnected as "No response
    returned", wrapped in an ExceptionGroup. That is not a server fault."""
    import asyncio

    from starlette.requests import Request as StarletteRequest

    from backend.app.main import unexpected_error

    scope = {"type": "http", "method": "PUT", "path": "/api/english/progress", "headers": [],
             "query_string": b"", "server": ("test", 80), "scheme": "http", "root_path": ""}
    wrapped = ExceptionGroup("task group", [RuntimeError("No response returned.")])
    response = asyncio.run(unexpected_error(StarletteRequest(scope), wrapped))
    assert response.status_code == 499
    assert "unhandled error" not in caplog.text
    # A real error is still reported in full.
    real = asyncio.run(unexpected_error(StarletteRequest(scope), ValueError("boom")))
    assert real.status_code == 500 and "unhandled error" in caplog.text
