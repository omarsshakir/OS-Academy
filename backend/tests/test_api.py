# -*- coding: utf-8 -*-
"""The open platform, through the application.

The tests that matter most assert what must NOT happen:

* a page, lesson or content file must not be withheld from a visitor, or
  redirected to a sign-in page that no longer exists;
* no account, sign-in, password, enrollment, progress-sync or administration
  endpoint may answer — not under its old address, and not under any other
  (the complete list of routes is pinned below);
* an unanswered Exam Hall question must not carry its answer;
* one visitor must not reach another's paper.

Each test runs against the throwaway database and stand-in build that
conftest.py sets up, so the order of tests does not matter.
"""
from __future__ import annotations

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import select

from backend.app.config import settings
from backend.app.database import SessionLocal
from backend.app.main import app
from backend.app.models import Answer, Paper

from .helpers import as_learner, learner, stored, visitor

HALL = "/api/programming/exam"


# ------------------------------------------------------------------ meta ---
def test_health_is_public(client):
    r = client.get("/api/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok", "questions": 300, "paper_size": 30}


# The whole public API. A route that is not here does not exist: in
# particular there is no sign-in, account, enrollment, progress-sync,
# commerce or administration endpoint under any name.
PUBLIC_API = {
    "/api/health",
    "/api/programming/exam/paper", "/api/programming/exam/paper/new",
    "/api/programming/exam/answer", "/api/programming/exam/reveal",
    "/api/programming/exam/progress", "/api/programming/exam/summary",
    "/api/{site}/exams", "/api/{site}/exams/start", "/api/{site}/exams/attempt",
    "/api/{site}/exams/attempt/{attempt_id}", "/api/{site}/exams/attempt/{attempt_id}/answer",
    "/api/{site}/exams/attempt/{attempt_id}/submit", "/api/{site}/exams/history",
}


def test_the_api_is_exactly_the_examinations_and_health():
    paths = set(app.openapi()["paths"])
    assert paths == PUBLIC_API
    for path in paths:
        for word in ("auth", "login", "logout", "password", "account", "admin", "user",
                     "enrol", "progress/sync", "commerce", "purchase", "payment", "waitlist"):
            assert word not in path, path


REMOVED_ENDPOINTS = [
    ("POST", "/api/programming/auth/login"), ("POST", "/api/english/auth/login"),
    ("POST", "/api/turkish/auth/refresh"), ("POST", "/api/kurdish/auth/logout"),
    ("GET", "/api/programming/auth/me"), ("POST", "/api/english/auth/register"),
    ("POST", "/api/english/auth/password"), ("POST", "/api/turkish/auth/forgot-password"),
    ("POST", "/api/turkish/auth/reset-password"), ("POST", "/api/english/auth/verify-email"),
    ("GET", "/api/english/access"), ("GET", "/api/programming/accounts"),
    ("GET", "/api/programming/admin/users"), ("POST", "/api/programming/admin/users"),
    ("GET", "/api/programming/admin/dashboard"), ("GET", "/api/admin/accounts"),
    ("GET", "/api/admin/overview"), ("POST", "/api/admin/enrollments"),
    ("GET", "/api/turkish/exams/admin/bank"), ("GET", "/api/admin/exams/bank"),
    ("GET", "/api/english/progress"), ("PUT", "/api/english/progress"),
    ("GET", "/api/commerce/products"), ("POST", "/api/commerce/checkout"),
    ("GET", "/api/commerce/enrollments"), ("POST", "/api/english/waitlist"),
]


@pytest.mark.parametrize("method,path", REMOVED_ENDPOINTS)
def test_no_account_or_administration_endpoint_answers(client, method, path):
    r = client.request(method, path, json={"email": "a@b.c", "password": "x"})
    assert r.status_code == 404, f"{method} {path} answered {r.status_code}"
    assert r.headers["content-type"].startswith("application/json")


def test_nothing_sets_a_cookie(client, language_bank):
    """No session, no refresh token, no tracking: the server never sets a cookie."""
    me = visitor()
    responses = [client.get("/"), client.get("/programming/fundamentals/print"),
                 client.get("/api/health"), client.get(f"{HALL}/paper", headers=me),
                 client.get("/api/english/exams", headers=me),
                 client.post("/api/english/exams/start", headers=me, json={"level": "a1"})]
    for r in responses:
        assert "set-cookie" not in r.headers, r.url


# ------------------------------------------------ the web application ---
OPEN_PAGES = [
    "/", "/courses", "/courses/python-basics", "/learning", "/settings", "/about",
    "/python-basics.html",
    "/programming", "/programming/python-basics", "/programming/fundamentals/print",
    "/programming/exam",
    "/turkish", "/turkish/levels/a1", "/turkish/lesson/a1-vowel-harmony", "/turkish/exams",
    "/kurdish", "/kurdish/alphabet", "/kurdish/grammar/pronouns", "/kurdish/exams",
    "/english", "/english/levels", "/english/lesson/a1-01", "/english/exams",
]
CONTENT_FILES = [
    "/assets/programming/lesson-test.js", "/assets/turkish/curriculum-test.js",
    "/assets/kurdish/kurdish-test.js", "/assets/english/english-test.js",
    "/kurdish/data/words.json", "/turkish/audio/manifest.json",
]


def test_every_page_of_every_course_is_served_to_a_new_visitor():
    """No session, no cookie, no redirect: the page itself, first time."""
    with TestClient(app) as stranger:
        for page in OPEN_PAGES:
            r = stranger.get(page, follow_redirects=False)
            assert r.status_code == 200, page
            assert "<title>OS Academy</title>" in r.text, page
            assert r.headers["cache-control"] == "no-cache", page


def test_every_courses_code_and_data_files_are_served_to_a_new_visitor():
    with TestClient(app) as stranger:
        for path in CONTENT_FILES:
            r = stranger.get(path, follow_redirects=False)
            assert r.status_code == 200, path
            assert "content" in r.text or "recording" in r.text, path
            # Public now: shared caches may keep them.
            assert "private" not in r.headers["cache-control"], path


def test_old_account_and_administration_pages_are_not_served_by_the_server(client):
    """The server has no page of its own for these, and never redirects to
    one: they are ordinary unknown addresses, which the web app answers with
    its page-not-found view."""
    for page in ["/login", "/signup", "/admin", "/admin/students", "/profile",
                 "/programming/login", "/turkish/login", "/english/forgot-password",
                 "/kurdish/reset-password", "/english/verify-email",
                 "/programming/accounts", "/turkish/exam-bank"]:
        r = client.get(page, follow_redirects=False)
        assert r.status_code == 200, page   # the application shell, routed in the browser
        assert "location" not in r.headers, page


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


def test_api_responses_are_not_cacheable(client):
    r = client.get(f"{HALL}/summary", headers=visitor())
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


def test_no_cross_origin_access_is_granted(client):
    """Another website cannot call the API from a visitor's browser: the
    learner header needs a preflight, and the server grants none."""
    r = client.options(f"{HALL}/paper", headers={
        "Origin": "https://not-os-academy.invalid", "Access-Control-Request-Method": "GET",
        "Access-Control-Request-Headers": "x-os-learner"})
    assert "access-control-allow-origin" not in r.headers
    r = client.get(f"{HALL}/summary", headers={**visitor(), "Origin": "https://not-os-academy.invalid"})
    assert "access-control-allow-origin" not in r.headers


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


def test_a_client_that_went_away_is_not_logged_as_a_crash(caplog):
    """Starlette reports a request whose client disconnected as "No response
    returned", wrapped in an ExceptionGroup. That is not a server fault."""
    import asyncio

    from starlette.requests import Request as StarletteRequest

    from backend.app.main import unexpected_error

    scope = {"type": "http", "method": "POST", "path": "/api/english/exams/start", "headers": [],
             "query_string": b"", "server": ("test", 80), "scheme": "http", "root_path": ""}
    wrapped = ExceptionGroup("task group", [RuntimeError("No response returned.")])
    response = asyncio.run(unexpected_error(StarletteRequest(scope), wrapped))
    assert response.status_code == 499
    assert "unhandled error" not in caplog.text
    # A real error is still reported in full.
    real = asyncio.run(unexpected_error(StarletteRequest(scope), ValueError("boom")))
    assert real.status_code == 500 and "unhandled error" in caplog.text


# --------------------------------------------------------- learner key ---
@pytest.mark.parametrize("headers", [
    {}, {"X-OS-Learner": ""}, {"X-OS-Learner": "short"},
    {"X-OS-Learner": "x" * 31}, {"X-OS-Learner": "x" * 129},
    {"X-OS-Learner": "has spaces and punctuation!" + "x" * 20},
    {"X-OS-Learner": "../../etc/passwd" + "x" * 30},
])
def test_an_exam_request_without_a_proper_learner_key_is_refused(client, headers):
    for method, path in (("GET", f"{HALL}/paper"), ("GET", "/api/turkish/exams"),
                         ("POST", "/api/turkish/exams/start")):
        r = client.request(method, path, headers=headers, json={"level": "a1"})
        assert r.status_code == 400, (method, path, headers)
        assert "Reload the page" in r.json()["detail"]


def test_the_database_never_holds_the_learner_key_itself(client):
    key = learner()
    paper = client.get(f"{HALL}/paper", headers=as_learner(key)).json()
    with SessionLocal() as db:
        row = db.get(Paper, paper["paper_id"])
        assert row.learner_key == stored(key)
        assert key not in row.learner_key
        assert len(row.learner_key) == 64


# -------------------------------------------------------- the Exam Hall ---
def test_paper_is_thirty_questions_easy_to_hard(client):
    r = client.get(f"{HALL}/paper", headers=visitor())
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
    me = visitor()
    paper = client.get(f"{HALL}/paper", headers=me).json()
    for q in paper["questions"]:
        assert q.get("answer") is None, f"question {q['id']} leaked its answer"
        assert q.get("explanation") is None, f"question {q['id']} leaked its explanation"
    raw = client.get(f"{HALL}/paper", headers=me).text
    assert '"explanation": "' not in raw and '"explanation":"' not in raw


def test_answering_grades_server_side_and_returns_the_explanation(client):
    me = visitor()
    paper = client.get(f"{HALL}/paper", headers=me).json()
    qid = paper["questions"][0]["id"]

    r = client.post(f"{HALL}/answer", headers=me, json={"question_id": qid, "choice_index": 0})
    assert r.status_code == 200
    body = r.json()
    assert body["question_id"] == qid
    assert isinstance(body["is_correct"], bool)
    assert 0 <= body["correct_index"] <= 3
    assert len(body["explanation"]) > 20
    assert body["answered"] == 1


def test_a_question_cannot_be_answered_twice(client):
    me = visitor()
    paper = client.get(f"{HALL}/paper", headers=me).json()
    qid = paper["questions"][1]["id"]
    assert client.post(f"{HALL}/answer", headers=me,
                       json={"question_id": qid, "choice_index": 1}).status_code == 200
    again = client.post(f"{HALL}/answer", headers=me, json={"question_id": qid, "choice_index": 2})
    assert again.status_code == 409


def test_cannot_answer_a_question_not_on_your_paper(client):
    """Otherwise the whole bank could be walked to harvest explanations."""
    me = visitor()
    paper = client.get(f"{HALL}/paper", headers=me).json()
    on_paper = {q["id"] for q in paper["questions"]}
    off_paper = next(i for i in range(1, 301) if i not in on_paper)

    r = client.post(f"{HALL}/answer", headers=me, json={"question_id": off_paper, "choice_index": 0})
    assert r.status_code == 400
    assert "not on your current paper" in r.json()["detail"]


def test_answered_questions_keep_their_key_on_reload(client):
    me = visitor()
    paper = client.get(f"{HALL}/paper", headers=me).json()
    first = paper["questions"][0]["id"]
    client.post(f"{HALL}/answer", headers=me, json={"question_id": first, "choice_index": 0})
    paper = client.get(f"{HALL}/paper", headers=me).json()
    answered = {a["question_id"] for a in paper["answers"]}
    assert answered == {first}
    for q in paper["questions"]:
        if q["id"] in answered:
            assert q["answer"] is not None
            assert q["explanation"]
        else:
            assert q["answer"] is None


def test_reveal_costs_the_point_but_gives_nothing_away(client):
    me = visitor()
    paper = client.get(f"{HALL}/paper", headers=me).json()
    qid = paper["questions"][2]["id"]

    r = client.post(f"{HALL}/reveal", headers=me, json={"question_id": qid})
    assert r.status_code == 200
    assert r.json() == {"question_id": qid, "revealed": True}
    assert "explanation" not in r.text and "correct_index" not in r.text

    key = client.post(f"{HALL}/answer", headers=me, json={"question_id": qid, "choice_index": 0}).json()
    progress = client.get(f"{HALL}/progress", headers=me).json()
    assert qid in client.get(f"{HALL}/paper", headers=me).json()["revealed"]
    assert progress["unaided"] == 0, "a revealed question must not score"
    assert isinstance(key["correct_index"], int)


def test_new_paper_draws_a_different_set(client):
    me = visitor()
    first = client.get(f"{HALL}/paper", headers=me).json()
    second = client.post(f"{HALL}/paper/new", headers=me).json()
    assert second["size"] == 30
    assert second["code"] != first["code"]
    assert [q["id"] for q in second["questions"]] != [q["id"] for q in first["questions"]]
    assert second["answers"] == [], "a new paper starts empty"
    again = client.get(f"{HALL}/paper", headers=me).json()
    assert again["paper_id"] == second["paper_id"], "the new paper is now the current one"


def test_progress_reports_paper_and_lifetime(client):
    me = visitor()
    paper = client.get(f"{HALL}/paper", headers=me).json()
    client.post(f"{HALL}/answer", headers=me,
                json={"question_id": paper["questions"][0]["id"], "choice_index": 0})
    client.post(f"{HALL}/paper/new", headers=me)
    r = client.get(f"{HALL}/progress", headers=me)
    assert r.status_code == 200
    p = r.json()
    assert p["size"] == 30
    assert p["bank_size"] == 300
    assert p["papers_sat"] == 2
    assert p["lifetime_seen"] == 1
    assert len(p["by_difficulty"]) == 3
    assert sum(t["total"] for t in p["by_topic"]) == 300


def test_exam_summary_reads_without_starting_a_paper(client):
    """Opening a dashboard must not count as sitting an exam."""
    me = visitor()
    before = client.get(f"{HALL}/summary", headers=me)
    assert before.status_code == 200
    assert before.json() == {"bank_size": 300, "papers_sat": 0, "lifetime_seen": 0,
                             "lifetime_unaided": 0, "current": None}
    again = client.get(f"{HALL}/summary", headers=me).json()
    assert again["papers_sat"] == 0, "reading the summary drew a paper"

    client.get(f"{HALL}/paper", headers=me)
    after = client.get(f"{HALL}/summary", headers=me).json()
    assert after["current"] is not None
    assert after["current"]["size"] == 30
    assert "explanation" not in client.get(f"{HALL}/summary", headers=me).text


def test_each_visitor_has_their_own_paper_and_figures(client):
    ana, ben = visitor(), visitor()
    a = client.get(f"{HALL}/paper", headers=ana).json()
    b = client.get(f"{HALL}/paper", headers=ben).json()
    assert a["paper_id"] != b["paper_id"]

    shared = next((q["id"] for q in a["questions"] if q["id"] in {x["id"] for x in b["questions"]}),
                  None)
    first = a["questions"][0]["id"]
    client.post(f"{HALL}/answer", headers=ana, json={"question_id": first, "choice_index": 0})
    # Ben's paper shows none of Ana's answers, and none of her answer keys.
    b_again = client.get(f"{HALL}/paper", headers=ben).json()
    assert b_again["answers"] == []
    if shared is not None:
        assert next(q for q in b_again["questions"] if q["id"] == shared)["answer"] is None
    assert client.get(f"{HALL}/summary", headers=ben).json()["lifetime_seen"] == 0
    assert client.get(f"{HALL}/summary", headers=ana).json()["lifetime_seen"] == 1
    with SessionLocal() as db:
        owners = set(db.scalars(select(Answer.learner_key).where(Answer.paper_id == a["paper_id"])))
    assert owners == {stored(ana["X-OS-Learner"])}


# ------------------------------------------------------------ the limits ---
def test_the_address_limit_on_new_papers_stops_a_script_not_a_visitor(client, monkeypatch):
    """A script could invent a learner for every request. Past the hourly
    limit for one address, no new paper is drawn — and every visitor who
    already has a paper keeps working on it."""
    monkeypatch.setattr(settings, "EXAM_PAPER_IP_LIMIT", 3)
    early = [visitor() for _ in range(3)]
    for me in early:
        assert client.get(f"{HALL}/paper", headers=me).status_code == 200
    refused = client.get(f"{HALL}/paper", headers=visitor())
    assert refused.status_code == 429
    assert refused.headers["retry-after"] == "3600"
    assert client.post(f"{HALL}/paper/new", headers=early[0]).status_code == 429
    for me in early:
        paper = client.get(f"{HALL}/paper", headers=me)
        assert paper.status_code == 200, "an existing paper is never refused"
    qid = client.get(f"{HALL}/paper", headers=early[0]).json()["questions"][0]["id"]
    assert client.post(f"{HALL}/answer", headers=early[0],
                       json={"question_id": qid, "choice_index": 0}).status_code == 200


def test_the_address_limit_on_language_exams(client, monkeypatch, language_bank):
    monkeypatch.setattr(settings, "EXAM_START_IP_LIMIT", 2)
    first, second = visitor(), visitor()
    assert client.post("/api/english/exams/start", headers=first, json={"level": "a1"}).status_code == 201
    assert client.post("/api/english/exams/start", headers=second, json={"level": "a1"}).status_code == 201
    assert client.post("/api/english/exams/start", headers=visitor(),
                       json={"level": "a1"}).status_code == 429
    # Resuming the live paper is not a new paper, and is never refused.
    assert client.post("/api/english/exams/start", headers=first,
                       json={"level": "a1"}).status_code == 201


def test_one_browser_cannot_flood_the_exam_hall(client, monkeypatch):
    monkeypatch.setattr(settings, "EXAM_START_LIMIT", 2)
    me = visitor()
    assert client.post(f"{HALL}/paper/new", headers=me).status_code == 200
    assert client.post(f"{HALL}/paper/new", headers=me).status_code == 200
    assert client.post(f"{HALL}/paper/new", headers=me).status_code == 429
    # Another visitor is not affected.
    assert client.post(f"{HALL}/paper/new", headers=visitor()).status_code == 200
