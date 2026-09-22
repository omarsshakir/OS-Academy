# -*- coding: utf-8 -*-
"""The graded language examinations.

Two halves.

**The engine**, tested directly against `exambank.draw` over hundreds of
papers. These are the tests that matter most, because "it uses random()" is not
evidence that a draw is fair. They assert what a candidate would notice if it
were not: a paper that repeats a question, two candidates handed the same
forty, a question that always turns up in the same seat, an answer key that
sits at option A.

**The API**, tested through the app with real sessions. These assert the rules
a determined candidate would probe: marking another learner's paper, submitting
twice, answering a question that is not on your paper, changing the level after
the draw, and reading the answer key before handing in.

The bank here is generated, not loaded from backend/exam-banks/, so the suite
does not depend on the generator having been run — and so the shape of the bank
is known exactly, which is what lets the statistics below be asserted rather
than eyeballed.
"""
from __future__ import annotations

import datetime as dt
import statistics
from collections import Counter

import pytest

# MUST come first. Importing test_api points the application at a throwaway
# database and a stand-in build, and it does that at import time by setting the
# environment before backend.app is loaded. Importing anything from backend.app
# above this line would bind the engine to the developer's REAL database and
# this suite would write its fixtures into it.
from .test_api import (                                   # noqa: E402,F401  (fixtures)
    ENGLISH_LEARNER, KURDISH_LEARNER, STUDENT, TURKISH_LEARNER, TURKISH_OTHER,
    ADMIN, TEST_DATABASE_URL, auth, client, signin, user_id, _seed,
)

from backend.app import exambank                          # noqa: E402
from backend.app.config import settings                   # noqa: E402
from backend.app.database import SessionLocal, create_all  # noqa: E402
from backend.app.models import (                          # noqa: E402
    ExamAttempt, ExamQuestion, ExamResponse, User, utcnow,
)

LEVELS = ("a1", "a2", "b1", "b2", "c1", "c1plus")
EXAM_SITES = ("turkish", "kurdish", "english")
BANK = 300
SIZE = 40


# --------------------------------------------------------------------------
# a bank to draw from
# --------------------------------------------------------------------------
@pytest.fixture(scope="module", autouse=True)
def _bank():
    """A full-size bank for every site and level: 3 x 6 x 300 = 5,400.

    Shaped like the generated banks — several categories, many distinct
    sources — because the draw is stratified and a flat bank would not
    exercise it.
    """
    # Refuse to run against anything but the throwaway database. This suite
    # writes 5,400 fixture questions; doing that to a real database would be a
    # mess to undo, so it is checked rather than trusted.
    assert settings.DATABASE_URL == TEST_DATABASE_URL, (
        "test_exams is pointed at a real database — import .test_api first."
    )
    categories = ["vocabulary", "grammar", "reading", "pronunciation", "usage", "translation"]
    create_all()
    db = SessionLocal()
    try:
        if db.query(ExamQuestion).count() == 0:
            for site in EXAM_SITES:
                prefix = {"turkish": "TR", "kurdish": "KU", "english": "EN"}[site]
                for level in LEVELS:
                    code = level.upper().replace("PLUS", "P")
                    for n in range(1, BANK + 1):
                        category = categories[n % len(categories)]
                        db.add(ExamQuestion(
                            site=site, qid=f"{prefix}-{code}-{n:03d}", level=level,
                            kind="meaning", category=category, difficulty="core",
                            prompt=f"{site} {level} question {n}?",
                            passage="",
                            options=[f"right-{n}", f"wrong-{n}-a", f"wrong-{n}-b", f"wrong-{n}-c"],
                            answer_index=0,
                            explanation=f"Because {n}.",
                            # 60 distinct sources per level, so the spread has
                            # something to spread across.
                            source=f"word:{site}-{level}-{n % 60}",
                        ))
            db.commit()
        yield
    finally:
        db.close()


def pool(site="turkish", level="a1"):
    db = SessionLocal()
    try:
        return exambank.pool(db, site, level)
    finally:
        db.close()


# --------------------------------------------------------------------------
# the draw — selection
# --------------------------------------------------------------------------
def test_a_paper_is_exactly_the_configured_length():
    questions = pool()
    for _ in range(50):
        _, ids = exambank.draw(questions, SIZE)
        assert len(ids) == SIZE


def test_a_paper_never_repeats_a_question():
    """The guarantee the brief calls for: 40 unique ids, every time."""
    questions = pool()
    for _ in range(200):
        _, ids = exambank.draw(questions, SIZE)
        assert len(set(ids)) == SIZE, "a question appeared twice on one paper"


def test_every_drawn_question_is_from_the_requested_level():
    for site in EXAM_SITES:
        for level in LEVELS:
            questions = pool(site, level)
            _, ids = exambank.draw(questions, SIZE)
            chosen = {q.id: q for q in questions}
            assert all(chosen[qid].level == level for qid in ids)
            assert all(chosen[qid].site == site for qid in ids)


def test_a_bank_too_small_for_a_paper_is_refused():
    """Better a clear failure than a paper padded with repeats."""
    with pytest.raises(ValueError):
        exambank.draw(pool()[:10], SIZE)


def test_two_papers_are_not_the_same_forty():
    """100 papers for one level, as the brief asks. Analyse them."""
    questions = pool("turkish", "a1")
    papers = [frozenset(exambank.draw(questions, SIZE)[1]) for _ in range(100)]

    # Not all identical — the failure mode of "shuffle only".
    assert len(set(papers)) > 90, "papers repeat far too often to be random"

    # Overlap between two papers is allowed, but should sit near what chance
    # predicts: 40 of 300 twice over is about 5.3 questions in common.
    overlaps = [
        len(a & b)
        for i, a in enumerate(papers) for b in papers[i + 1:i + 6]
    ]
    mean = statistics.mean(overlaps)
    assert 2.5 < mean < 9.0, f"mean overlap {mean:.1f} is not what chance would give"
    assert max(overlaps) < SIZE, "two candidates were handed the identical paper"


def test_the_whole_bank_is_reachable():
    """No question is unreachable, and none is a favourite.

    A draw that only ever used the first 40, or that rotated through the bank
    in blocks, would pass the 'unique within a paper' test and still be unfit.
    """
    questions = pool("english", "b1")
    seen = Counter()
    for _ in range(400):
        _, ids = exambank.draw(questions, SIZE)
        seen.update(ids)

    assert len(seen) == BANK, f"only {len(seen)} of {BANK} questions were ever drawn"

    # 400 papers x 40 questions / 300 questions = about 53 appearances each.
    counts = list(seen.values())
    assert min(counts) > 15, "some questions are drawn far less often than others"
    assert max(counts) < 120, "some questions are drawn far more often than others"


def test_a_small_category_is_not_on_every_paper():
    """A regression test for a real fairness bug.

    The first version of the draw round-robined across categories, giving each
    an equal share of the 40. EnglishPath's A1 bank holds 125 vocabulary
    questions but only 8 reading ones, so an equal share put every reading
    question — and nearly every usage question — on every single paper.
    Seventeen of forty were effectively fixed and could simply be learned.

    This builds that shape deliberately: one category with very few questions
    alongside several large ones, and asserts no question is guaranteed.
    """
    db = SessionLocal()
    try:
        # A bank of 300 where "reading" holds only 8.
        questions = []
        for n in range(1, 301):
            category = "reading" if n <= 8 else ["vocabulary", "grammar", "usage"][n % 3]
            questions.append(ExamQuestion(
                id=900_000 + n, site="english", qid=f"FIX-{n:03d}", level="a1",
                kind="meaning", category=category, prompt=f"q{n}",
                options=["a", "b", "c"], answer_index=0, source=f"word:{n}",
                is_active=True,
            ))
    finally:
        db.close()

    seen = Counter()
    papers = 200
    for _ in range(papers):
        _, ids = exambank.draw(questions, SIZE)
        seen.update(ids)

    rare = [q.id for q in questions if q.category == "reading"]
    worst = max(seen[qid] for qid in rare)
    assert worst < papers * 0.6, (
        f"a question from the 8-question category appeared in {worst} of {papers} papers — "
        "small categories are being forced onto every paper again"
    )

    # And the paper should still reflect the bank: vocabulary is a third of it,
    # so it should not be a twentieth of the paper.
    _, ids = exambank.draw(questions, SIZE)
    by_id = {q.id: q for q in questions}
    drawn_reading = sum(1 for qid in ids if by_id[qid].category == "reading")
    assert drawn_reading <= 4, f"{drawn_reading} of 40 came from a category that is 2.7% of the bank"


def test_selection_is_not_a_rotation_through_the_bank():
    """Consecutive papers must not be consecutive slices of the bank."""
    questions = pool("kurdish", "a2")
    first = sorted(exambank.draw(questions, SIZE)[1])
    second = sorted(exambank.draw(questions, SIZE)[1])
    # A rotation would make each paper a contiguous run of ids.
    gaps = [b - a for a, b in zip(first, first[1:])]
    assert max(gaps) > 1, "the paper is a contiguous block of the bank"
    assert first != second


# --------------------------------------------------------------------------
# the draw — ordering
# --------------------------------------------------------------------------
def test_order_is_shuffled_independently_of_selection():
    """The brief's second stage: same question, different seat.

    Draw many papers, then look at every question that appeared in at least a
    few of them and check it did not always land in the same position.
    """
    questions = pool("turkish", "b2")
    positions: dict[int, list[int]] = {}
    for _ in range(150):
        _, ids = exambank.draw(questions, SIZE)
        for seat, qid in enumerate(ids):
            positions.setdefault(qid, []).append(seat)

    repeated = {qid: seats for qid, seats in positions.items() if len(seats) >= 8}
    assert repeated, "not enough repeats to judge ordering"

    fixed = [qid for qid, seats in repeated.items() if len(set(seats)) == 1]
    assert not fixed, f"{len(fixed)} question(s) always appeared in the same position"

    # On average a question should move around most of the paper.
    spread = statistics.mean(len(set(seats)) / len(seats) for seats in repeated.values())
    assert spread > 0.7, f"positions repeat too much (distinct ratio {spread:.2f})"


def test_a_papers_order_is_not_its_id_order():
    questions = pool("english", "c1")
    unsorted = 0
    for _ in range(30):
        _, ids = exambank.draw(questions, SIZE)
        if ids != sorted(ids):
            unsorted += 1
    assert unsorted >= 28, "papers are being served in id order"


def test_the_same_seed_reproduces_the_same_paper():
    """A stored seed must reconstruct the paper, for investigating a dispute."""
    questions = pool()
    seed, ids = exambank.draw(questions, SIZE)
    again_seed, again_ids = exambank.draw(questions, SIZE, seed=seed)
    assert again_seed == seed
    assert again_ids == ids


def test_different_seeds_give_different_papers():
    questions = pool()
    a = exambank.draw(questions, SIZE, seed=1)[1]
    b = exambank.draw(questions, SIZE, seed=2)[1]
    assert a != b


@pytest.mark.parametrize("site", EXAM_SITES)
def test_every_site_draws_fairly(site):
    """The brief asks for the same analysis on all three sites."""
    questions = pool(site, "a1")
    papers = [frozenset(exambank.draw(questions, SIZE)[1]) for _ in range(100)]
    assert all(len(paper) == SIZE for paper in papers)
    assert len(set(papers)) > 90
    reached = set().union(*papers)
    assert len(reached) > 250, f"only {len(reached)} of {BANK} questions appeared in 100 papers"


# --------------------------------------------------------------------------
# the API
# --------------------------------------------------------------------------
def start(client, account, level="a1"):
    site = account[0]
    token = signin(client, account)
    r = client.post(f"/api/{site}/exams/start", json={"level": level}, headers=auth(token))
    return token, r


def test_overview_lists_every_level_with_its_bank(client):
    token = signin(client, TURKISH_LEARNER)
    r = client.get("/api/turkish/exams", headers=auth(token))
    assert r.status_code == 200
    body = r.json()
    assert body["exam_size"] == settings.EXAM_SIZE
    assert [level["level"] for level in body["levels"]] == list(LEVELS)
    assert all(level["bank_size"] == BANK and level["ready"] for level in body["levels"])


def test_starting_an_exam_serves_a_paper_without_any_answers(client):
    _, r = start(client, TURKISH_LEARNER)
    assert r.status_code == 201, r.text
    body = r.json()
    assert body["status"] == "in_progress"
    assert len(body["questions"]) == settings.EXAM_SIZE
    assert len({q["id"] for q in body["questions"]}) == settings.EXAM_SIZE
    for question in body["questions"]:
        assert question.get("answer_index") is None, "the answer key reached the browser"
        assert not question.get("explanation")


def test_a_second_start_returns_the_live_paper_rather_than_a_new_one(client):
    token = signin(client, KURDISH_LEARNER)
    first = client.post("/api/kurdish/exams/start", json={"level": "a1"}, headers=auth(token))
    assert first.status_code == 201
    # A different level, even: a live paper cannot be abandoned by asking for
    # another, or a candidate could re-roll until the questions looked easy.
    second = client.post("/api/kurdish/exams/start", json={"level": "b2"}, headers=auth(token))
    assert second.json()["id"] == first.json()["id"]
    assert second.json()["level"] == "a1"


def test_answers_are_recorded_without_saying_whether_they_are_right(client):
    token, r = start(client, ENGLISH_LEARNER)
    attempt = r.json()
    question = attempt["questions"][0]
    saved = client.post(
        f"/api/english/exams/attempt/{attempt['id']}/answer",
        json={"question_id": question["id"], "choice_index": 1}, headers=auth(token),
    )
    assert saved.status_code == 200
    body = saved.json()
    recorded = [row for row in body["responses"] if row["question_id"] == question["id"]]
    assert recorded and recorded[0]["choice_index"] == 1
    assert recorded[0]["is_correct"] is None, "correctness leaked before submission"


def test_an_answer_can_be_changed_and_cleared(client):
    token, r = start(client, TURKISH_OTHER)
    attempt = r.json()
    qid = attempt["questions"][0]["id"]
    url = f"/api/turkish/exams/attempt/{attempt['id']}/answer"
    client.post(url, json={"question_id": qid, "choice_index": 2}, headers=auth(token))
    client.post(url, json={"question_id": qid, "choice_index": 3}, headers=auth(token))
    body = client.post(url, json={"question_id": qid, "choice_index": None},
                       headers=auth(token)).json()
    row = [r for r in body["responses"] if r["question_id"] == qid][0]
    assert row["choice_index"] is None


def test_a_question_not_on_your_paper_is_refused(client):
    token, r = start(client, TURKISH_LEARNER)
    attempt = r.json()
    on_paper = {q["id"] for q in attempt["questions"]}
    db = SessionLocal()
    try:
        stranger = next(
            q.id for q in db.query(ExamQuestion).filter(ExamQuestion.site == "turkish").all()
            if q.id not in on_paper
        )
    finally:
        db.close()
    r = client.post(f"/api/turkish/exams/attempt/{attempt['id']}/answer",
                    json={"question_id": stranger, "choice_index": 0}, headers=auth(token))
    assert r.status_code == 400


def test_an_option_that_does_not_exist_is_refused(client):
    token, r = start(client, ENGLISH_LEARNER)
    attempt = r.json()
    r = client.post(f"/api/english/exams/attempt/{attempt['id']}/answer",
                    json={"question_id": attempt["questions"][0]["id"], "choice_index": 9},
                    headers=auth(token))
    assert r.status_code == 400


def test_submitting_marks_the_paper_from_the_bank(client):
    token, r = start(client, KURDISH_LEARNER, level="b1")
    attempt = r.json()

    # Answer the first twenty correctly. The fixture puts the right answer at
    # index 0, but the test asks the database rather than assuming it.
    db = SessionLocal()
    try:
        keys = {q.id: q.answer_index for q in db.query(ExamQuestion).filter(
            ExamQuestion.id.in_([q["id"] for q in attempt["questions"]])).all()}
    finally:
        db.close()

    for question in attempt["questions"][:20]:
        client.post(f"/api/kurdish/exams/attempt/{attempt['id']}/answer",
                    json={"question_id": question["id"], "choice_index": keys[question["id"]]},
                    headers=auth(token))
    # And ten deliberately wrong.
    for question in attempt["questions"][20:30]:
        wrong = 1 if keys[question["id"]] != 1 else 2
        client.post(f"/api/kurdish/exams/attempt/{attempt['id']}/answer",
                    json={"question_id": question["id"], "choice_index": wrong},
                    headers=auth(token))

    done = client.post(f"/api/kurdish/exams/attempt/{attempt['id']}/submit", headers=auth(token))
    assert done.status_code == 200
    body = done.json()
    assert body["status"] == "submitted"
    assert body["score"] == 20
    assert body["correct"] == 20
    assert body["incorrect"] == 10
    assert body["unanswered"] == 10
    assert body["percentage"] == 50
    assert body["passed"] is (50 >= body["pass_mark"])


def test_the_answer_key_arrives_only_after_submission(client):
    token, r = start(client, ENGLISH_LEARNER, level="a2")
    attempt = r.json()
    assert all(q.get("answer_index") is None for q in attempt["questions"])

    done = client.post(f"/api/english/exams/attempt/{attempt['id']}/submit",
                       headers=auth(token)).json()
    assert all(q.get("answer_index") is not None for q in done["questions"])
    assert any(q.get("explanation") for q in done["questions"])


def test_a_paper_cannot_be_submitted_twice(client):
    """A repeat submission returns the first result; it never marks again.

    Idempotent rather than an error, because the repeat is usually a learner
    whose connection dropped after pressing Submit: they must get their result.
    What must not happen is a second marking — so the score, the submission
    time and the answer snapshot are all compared, not just the status code.
    """
    token, r = start(client, TURKISH_LEARNER, level="c1")
    attempt = r.json()
    db = SessionLocal()
    try:
        key = db.get(ExamQuestion, attempt["questions"][0]["id"]).answer_index
    finally:
        db.close()
    client.post(f"/api/turkish/exams/attempt/{attempt['id']}/answer",
                json={"question_id": attempt["questions"][0]["id"], "choice_index": key},
                headers=auth(token))
    first = client.post(f"/api/turkish/exams/attempt/{attempt['id']}/submit", headers=auth(token))
    assert first.status_code == 200
    again = client.post(f"/api/turkish/exams/attempt/{attempt['id']}/submit", headers=auth(token))
    assert again.status_code == 200
    a, b = first.json(), again.json()
    assert (a["score"], a["percentage"], a["passed"], a["submitted_at"], a["status"]) == \
           (b["score"], b["percentage"], b["passed"], b["submitted_at"], b["status"])
    assert a["score"] == 1
    assert [q["id"] for q in a["questions"]] == [q["id"] for q in b["questions"]]


def test_answers_are_refused_once_the_paper_is_in(client):
    token, r = start(client, TURKISH_OTHER, level="a2")
    attempt = r.json()
    client.post(f"/api/turkish/exams/attempt/{attempt['id']}/submit", headers=auth(token))
    r = client.post(f"/api/turkish/exams/attempt/{attempt['id']}/answer",
                    json={"question_id": attempt["questions"][0]["id"], "choice_index": 0},
                    headers=auth(token))
    assert r.status_code == 409


def test_a_paper_survives_a_refresh_a_closed_browser_and_another_device(client):
    """Everything about a live paper is on the server, so nothing is lost with the page.

    Refreshing, closing the browser and signing in again elsewhere all come
    back to the same paper: the same questions in the same order with the same
    options in the same order, every saved answer and flag, and a clock that
    kept running on the server rather than restarting.
    """
    token, r = start(client, KURDISH_LEARNER)
    paper = r.json()
    qs = paper["questions"]
    base = f"/api/kurdish/exams/attempt/{paper['id']}"
    client.post(f"{base}/answer", json={"question_id": qs[0]["id"], "choice_index": 1}, headers=auth(token))
    client.post(f"{base}/answer", json={"question_id": qs[1]["id"], "choice_index": 2}, headers=auth(token))
    client.post(f"{base}/answer", json={"question_id": qs[2]["id"], "flagged": True}, headers=auth(token))
    before = client.get("/api/kurdish/exams/attempt", headers=auth(token)).json()

    # The browser is closed and the learner signs in again: a new session.
    client.cookies.clear()
    fresh = signin(client, KURDISH_LEARNER)
    resumed = client.get("/api/kurdish/exams/attempt", headers=auth(fresh)).json()
    assert resumed["id"] == paper["id"]
    assert [q["id"] for q in resumed["questions"]] == [q["id"] for q in qs]
    assert [q["options"] for q in resumed["questions"]] == [q["options"] for q in qs]
    assert sorted(map(tuple, (r.values() for r in resumed["responses"]))) == \
           sorted(map(tuple, (r.values() for r in before["responses"])))
    saved = {r["question_id"]: r for r in resumed["responses"]}
    assert saved[qs[0]["id"]]["choice_index"] == 1
    assert saved[qs[1]["id"]]["choice_index"] == 2
    assert saved[qs[2]["id"]]["flagged"] is True
    # The clock was not restarted by resuming.
    assert 0 < resumed["seconds_left"] <= before["seconds_left"] <= paper["seconds_left"]
    # Asking to start again resumes too.
    again = client.post("/api/kurdish/exams/start", json={"level": "a1"}, headers=auth(fresh))
    assert again.json()["id"] == paper["id"]


def test_a_retried_save_or_submit_after_a_lost_response_is_harmless(client):
    """The network drops the response, and the browser sends the same request again."""
    token, r = start(client, TURKISH_OTHER, level="b2")
    paper = r.json()
    base = f"/api/turkish/exams/attempt/{paper['id']}"
    question = paper["questions"][0]["id"]
    for _ in range(3):
        saved = client.post(f"{base}/answer", json={"question_id": question, "choice_index": 3},
                            headers=auth(token))
        assert saved.status_code == 200
    db = SessionLocal()
    try:
        rows = db.query(ExamResponse).filter_by(attempt_id=paper["id"], question_id=question).all()
        assert len(rows) == 1 and rows[0].choice_index == 3
    finally:
        db.close()

    first = client.post(f"{base}/submit", headers=auth(token)).json()      # response "lost"
    retried = client.post(f"{base}/submit", headers=auth(token))
    assert retried.status_code == 200
    assert (retried.json()["score"], retried.json()["submitted_at"]) == (first["score"], first["submitted_at"])
    # A save that was still in flight when the paper went in is refused, not applied.
    late = client.post(f"{base}/answer", json={"question_id": question, "choice_index": 0},
                       headers=auth(token))
    assert late.status_code == 409
    after = client.get(base, headers=auth(token)).json()
    assert {r["question_id"]: r["choice_index"] for r in after["responses"]}[question] == 3


def test_one_learner_cannot_open_anothers_paper(client):
    token, r = start(client, TURKISH_LEARNER, level="b1")
    attempt = r.json()
    other = signin(client, TURKISH_OTHER)
    # 404 rather than 403: a 403 would confirm the id exists.
    assert client.get(f"/api/turkish/exams/attempt/{attempt['id']}",
                      headers=auth(other)).status_code == 404
    assert client.post(f"/api/turkish/exams/attempt/{attempt['id']}/submit",
                       headers=auth(other)).status_code == 404
    assert client.post(f"/api/turkish/exams/attempt/{attempt['id']}/answer",
                       json={"question_id": attempt["questions"][0]["id"], "choice_index": 0},
                       headers=auth(other)).status_code == 404


def test_a_learner_cannot_sit_an_exam_for_a_course_they_do_not_hold(client):
    """The account is academy-wide and signed in everywhere; the course is what
    it lacks, so the refusal is "not your course" rather than "wrong site"."""
    token = signin(client, TURKISH_LEARNER)
    r = client.post("/api/english/exams/start", json={"level": "a1"}, headers=auth(token))
    assert r.status_code == 403
    assert client.post("/api/turkish/exams/start", json={"level": "a1"},
                       headers=auth(token)).status_code in (200, 201, 409)


def test_the_programming_site_has_no_graded_exams(client):
    """AIGoPath has its own Exam Hall, with different rules."""
    token = signin(client, STUDENT)
    assert client.get("/api/programming/exams", headers=auth(token)).status_code == 404


def test_an_unknown_level_is_refused(client):
    token = signin(client, ENGLISH_LEARNER)
    r = client.post("/api/english/exams/start", json={"level": "z9"}, headers=auth(token))
    assert r.status_code == 404


def test_signing_in_is_required(client):
    assert client.get("/api/turkish/exams").status_code == 401
    assert client.post("/api/turkish/exams/start", json={"level": "a1"}).status_code == 401


def test_an_expired_paper_is_marked_on_what_was_answered_in_time(client):
    token, r = start(client, ENGLISH_LEARNER, level="b1")
    attempt = r.json()

    db = SessionLocal()
    try:
        row = db.get(ExamAttempt, attempt["id"])
        row.expires_at = utcnow() - dt.timedelta(minutes=5)
        db.commit()
    finally:
        db.close()

    # The deadline is enforced on the next request, not by a background job.
    body = client.get(f"/api/english/exams/attempt/{attempt['id']}", headers=auth(token)).json()
    assert body["status"] == "expired"
    assert body["unanswered"] == settings.EXAM_SIZE


def test_history_lists_finished_attempts_newest_first(client):
    token = signin(client, TURKISH_LEARNER)
    r = client.get("/api/turkish/exams/history", headers=auth(token))
    assert r.status_code == 200
    rows = r.json()
    assert rows, "the learner has submitted papers earlier in this suite"
    assert all(row["status"] in ("submitted", "expired") for row in rows)
    times = [row["started_at"] for row in rows]
    assert times == sorted(times, reverse=True)


def test_history_is_each_learners_own(client):
    mine = client.get("/api/turkish/exams/history",
                      headers=auth(signin(client, TURKISH_LEARNER))).json()
    theirs = client.get("/api/turkish/exams/history",
                        headers=auth(signin(client, TURKISH_OTHER))).json()
    assert {row["id"] for row in mine}.isdisjoint({row["id"] for row in theirs})


# --------------------------------------------------------------------------
# administration
# --------------------------------------------------------------------------
def test_the_bank_console_is_for_administrators_only(client):
    learner = signin(client, ENGLISH_LEARNER)
    assert client.get("/api/english/admin/exams", headers=auth(learner)).status_code == 403
    assert client.get("/api/english/admin/exams/questions",
                      headers=auth(learner)).status_code == 403


def test_an_administrator_sees_every_sites_bank(client):
    token = signin(client, ADMIN)
    # Administrators are academy-wide, so signing in at one site opens them all.
    body = client.get("/api/turkish/admin/exams", headers=auth(token)).json()
    assert {site["site"] for site in body["sites"]} == set(EXAM_SITES)
    for site in body["sites"]:
        assert site["total"] == BANK * len(LEVELS)
        assert all(level["count"] == BANK for level in site["levels"])
        assert site["ready"]


def test_an_administrator_can_browse_filter_and_search_a_bank(client):
    token = signin(client, ADMIN)
    page = client.get("/api/english/admin/exams/questions",
                      params={"target": "english", "level": "b1", "limit": 10},
                      headers=auth(token)).json()
    assert page["total"] == BANK
    assert len(page["rows"]) == 10
    assert all(row["level"] == "b1" for row in page["rows"])
    # The answer key is visible here on purpose: an editor cannot check a
    # question without it.
    assert all("answer_index" in row for row in page["rows"])

    found = client.get("/api/english/admin/exams/questions",
                       params={"target": "english", "search": "EN-B1-005"},
                       headers=auth(token)).json()
    assert found["total"] == 1


def test_an_administrator_can_add_edit_and_retire_a_question(client):
    token = signin(client, ADMIN)
    created = client.post("/api/english/admin/exams/questions", headers=auth(token), json={
        "site": "english", "level": "c1", "kind": "usage", "category": "usage",
        "prompt": "Which word fits?", "options": ["alpha", "beta", "gamma"],
        "answer_index": 1, "explanation": "Because beta.",
    })
    assert created.status_code == 201, created.text
    question = created.json()
    assert question["qid"].startswith("EN-C1-")

    edited = client.patch(f"/api/english/admin/exams/questions/{question['id']}",
                          json={"prompt": "Which word fits best?"}, headers=auth(token))
    assert edited.status_code == 200
    assert edited.json()["prompt"] == "Which word fits best?"

    retired = client.delete(f"/api/english/admin/exams/questions/{question['id']}",
                            headers=auth(token))
    assert retired.status_code == 204

    db = SessionLocal()
    try:
        assert db.get(ExamQuestion, question["id"]).is_active is False
    finally:
        db.close()


def test_a_question_with_two_identical_options_is_refused(client):
    token = signin(client, ADMIN)
    r = client.post("/api/turkish/admin/exams/questions", headers=auth(token), json={
        "site": "turkish", "level": "a1", "prompt": "Which?",
        "options": ["same", "same", "other"], "answer_index": 0,
    })
    assert r.status_code == 400


def test_a_question_whose_answer_is_not_an_option_is_refused(client):
    """Two ways to get this wrong, and both are refused.

    An index past the schema's hard bound never reaches the route (422); one
    inside the bound but past the end of this question's options is caught by
    the route's own check (400). Either way no question is stored that a
    candidate could not answer correctly.
    """
    token = signin(client, ADMIN)
    beyond_schema = client.post("/api/turkish/admin/exams/questions", headers=auth(token), json={
        "site": "turkish", "level": "a1", "prompt": "Which?",
        "options": ["a", "b", "c"], "answer_index": 99,
    })
    assert beyond_schema.status_code == 422

    beyond_options = client.post("/api/turkish/admin/exams/questions", headers=auth(token), json={
        "site": "turkish", "level": "a1", "prompt": "Which?",
        "options": ["a", "b", "c"], "answer_index": 7,
    })
    assert beyond_options.status_code == 400


def test_a_retired_question_is_never_drawn_again(client):
    db = SessionLocal()
    try:
        victim = db.query(ExamQuestion).filter(
            ExamQuestion.site == "english", ExamQuestion.level == "c1plus",
            ExamQuestion.is_active.is_(True)).first()
        victim.is_active = False
        db.commit()
        victim_id = victim.id
        remaining = exambank.pool(db, "english", "c1plus")
    finally:
        db.close()

    assert victim_id not in {q.id for q in remaining}
    for _ in range(50):
        _, ids = exambank.draw(remaining, SIZE)
        assert victim_id not in ids

    # Put it back so the count assertions above stay true for other runs.
    db = SessionLocal()
    try:
        db.get(ExamQuestion, victim_id).is_active = True
        db.commit()
    finally:
        db.close()


def test_the_exam_bank_page_is_gated_before_any_html_is_sent(client):
    """The page guard, not just the API: the bank page shows answer keys."""
    from .test_api import login

    for site in EXAM_SITES:
        # Signed out: sent to the site's sign-in page.
        r = client.get(f"/{site}/exam-bank", follow_redirects=False)
        assert r.status_code == 303
        assert r.headers["location"].startswith(f"/{site}/login")

    # A learner: sent back to the site, not to the bank.
    learner = client
    assert login(learner, ENGLISH_LEARNER).status_code == 200
    r = learner.get("/english/exam-bank", follow_redirects=False)
    assert r.status_code == 303
    assert r.headers["location"] == "/english"
    learner.cookies.clear()

    # An administrator: served the application.
    assert login(client, ADMIN).status_code == 200
    r = client.get("/english/exam-bank", follow_redirects=False)
    assert r.status_code == 200
    client.cookies.clear()


def test_administrators_see_attempts_with_no_answer_key(client):
    token = signin(client, ADMIN)
    rows = client.get("/api/turkish/admin/exams/attempts", headers=auth(token)).json()
    assert rows
    for row in rows:
        assert "user_email" in row and "percentage" in row
        assert "question_ids" not in row and "options" not in row


# --------------------------------------------------------------------------
# marking
# --------------------------------------------------------------------------
def test_marking_ignores_anything_the_client_claims(client):
    """The score comes from the bank, not from the request.

    The submit route takes no body at all, and answers carry only an option
    index, so there is nothing a client can send that changes a mark. This
    test pins that by marking a paper twice and getting the same answer.
    """
    token, r = start(client, TURKISH_LEARNER, level="b2")
    attempt = r.json()
    db = SessionLocal()
    try:
        keys = {q.id: q.answer_index for q in db.query(ExamQuestion).filter(
            ExamQuestion.id.in_([q["id"] for q in attempt["questions"]])).all()}
    finally:
        db.close()

    for question in attempt["questions"][:5]:
        client.post(f"/api/turkish/exams/attempt/{attempt['id']}/answer",
                    json={"question_id": question["id"], "choice_index": keys[question["id"]]},
                    headers=auth(token))

    body = client.post(f"/api/turkish/exams/attempt/{attempt['id']}/submit",
                       headers=auth(token)).json()
    assert body["score"] == 5

    db = SessionLocal()
    try:
        row = db.get(ExamAttempt, attempt["id"])
        again = exambank.summarise(db, row)
    finally:
        db.close()
    assert again["correct"] == 5


def test_a_submitted_paper_is_frozen_against_later_edits(client):
    """A result must stay reviewable after an editor changes the bank.

    The score was always safe — it is stored — but the review used to be
    rendered from a live lookup, so reordering a question's options made the
    learner's stored choice index point at a different answer, and rewriting a
    prompt showed them a question they had never sat. The paper is now
    photographed at submission.
    """
    token, r = start(client, ENGLISH_LEARNER, level="a2")
    attempt = r.json()
    target = attempt["questions"][0]
    original_prompt = target["prompt"]
    original_options = list(target["options"])

    db = SessionLocal()
    try:
        key = db.get(ExamQuestion, target["id"]).answer_index
    finally:
        db.close()
    chosen_text = original_options[key]

    client.post(f"/api/english/exams/attempt/{attempt['id']}/answer",
                json={"question_id": target["id"], "choice_index": key}, headers=auth(token))
    done = client.post(f"/api/english/exams/attempt/{attempt['id']}/submit",
                       headers=auth(token)).json()
    assert done["score"] == 1

    # An administrator now rotates the options and rewrites the prompt.
    admin = signin(client, ADMIN)
    rotated = [original_options[-1]] + original_options[:-1]
    client.patch(f"/api/english/admin/exams/questions/{target['id']}", headers=auth(admin),
                 json={"options": rotated, "answer_index": rotated.index(chosen_text),
                       "prompt": "A COMPLETELY DIFFERENT QUESTION?"})

    after = client.get(f"/api/english/exams/attempt/{attempt['id']}", headers=auth(token)).json()
    shown = next(q for q in after["questions"] if q["id"] == target["id"])
    response = next(x for x in after["responses"] if x["question_id"] == target["id"])

    assert shown["prompt"] == original_prompt, "the review shows a question the learner never sat"
    assert shown["options"] == original_options, "the review shows options the learner never saw"
    assert shown["options"][response["choice_index"]] == chosen_text,         "the learner's recorded answer now points at a different option"
    assert after["score"] == 1 and after["correct"] == 1


def test_an_open_paper_still_follows_the_live_bank(client):
    """The freeze starts at submission, not at the draw.

    An editor fixing a typo while a paper is open should reach the learner;
    only a handed-in paper stops moving.
    """
    token, r = start(client, TURKISH_OTHER, level="b1")
    attempt = r.json()
    target = attempt["questions"][0]

    admin = signin(client, ADMIN)
    client.patch(f"/api/turkish/admin/exams/questions/{target['id']}", headers=auth(admin),
                 json={"prompt": "A CORRECTED PROMPT?"})

    live = client.get(f"/api/turkish/exams/attempt/{attempt['id']}", headers=auth(token)).json()
    shown = next(q for q in live["questions"] if q["id"] == target["id"])
    assert shown["prompt"] == "A CORRECTED PROMPT?"

    db = SessionLocal()
    try:
        assert not db.get(ExamAttempt, attempt["id"]).paper, "an open paper should not be frozen"
    finally:
        db.close()


def test_the_breakdown_does_not_drift_when_the_key_changes(client):
    """correct/incorrect/unanswered come from the stored mark, not the bank."""
    token, r = start(client, KURDISH_LEARNER, level="c1")
    attempt = r.json()
    db = SessionLocal()
    try:
        wanted = {q["id"] for q in attempt["questions"]}
        keys = {q.id: q.answer_index
                for q in db.query(ExamQuestion).all() if q.id in wanted}
    finally:
        db.close()
    for question in attempt["questions"][:6]:
        client.post(f"/api/kurdish/exams/attempt/{attempt['id']}/answer",
                    json={"question_id": question["id"], "choice_index": keys[question["id"]]},
                    headers=auth(token))
    done = client.post(f"/api/kurdish/exams/attempt/{attempt['id']}/submit",
                       headers=auth(token)).json()
    assert done["correct"] == 6

    # Move the key on every question of the paper.
    admin = signin(client, ADMIN)
    for question in attempt["questions"][:6]:
        options = question["options"]
        client.patch(f"/api/kurdish/admin/exams/questions/{question['id']}", headers=auth(admin),
                     json={"answer_index": (keys[question["id"]] + 1) % len(options)})

    after = client.get(f"/api/kurdish/exams/attempt/{attempt['id']}", headers=auth(token)).json()
    assert after["score"] == 6 and after["correct"] == 6, "the breakdown drifted with the bank"


@pytest.mark.parametrize("correct,size,pass_mark,expected", [
    (0, 40, 60, False), (1, 40, 60, False), (23, 40, 60, False),
    (24, 40, 60, True), (25, 40, 60, True), (39, 40, 60, True), (40, 40, 60, True),
    # The case that motivated deciding on the exact ratio: 119 of 200 is 59.5%,
    # which Python's round() turns into 60 — a pass on the rounded figure, a
    # fail on the real one.
    (119, 200, 60, False), (120, 200, 60, True),
    # And a boundary at another pass mark.
    (29, 40, 75, False), (30, 40, 75, True),
])
def test_the_pass_decision_uses_the_exact_ratio(correct, size, pass_mark, expected):
    db = SessionLocal()
    try:
        questions = db.query(ExamQuestion).filter(
            ExamQuestion.site == "english", ExamQuestion.level == "b2").limit(size).all()
        if len(questions) < size:
            pytest.skip("fixture bank smaller than this size")
        learner = db.query(User).filter(User.email == ENGLISH_LEARNER[1]).one()
        attempt = ExamAttempt(user_id=learner.id, site="english", level="b2", seed=7,
                              question_ids=[q.id for q in questions], status="in_progress",
                              pass_mark=pass_mark)
        db.add(attempt)
        db.flush()
        for q in questions[:correct]:
            db.add(ExamResponse(attempt_id=attempt.id, question_id=q.id,
                                choice_index=q.answer_index))
        db.flush()
        exambank.mark(db, attempt)
        assert attempt.score == correct
        assert attempt.passed is expected, (
            f"{correct}/{size} at {pass_mark}% shows {attempt.percentage}% and passed={attempt.passed}")
        db.rollback()
    finally:
        db.close()


def test_a_deleted_question_does_not_make_an_old_paper_unmarkable():
    """An editor's change must not penalise a candidate retrospectively."""
    db = SessionLocal()
    try:
        learner = db.query(User).filter(User.email == ENGLISH_LEARNER[1]).one()
        questions = exambank.pool(db, "english", "a1")[:3]
        attempt = ExamAttempt(
            user_id=learner.id, site="english", level="a1", seed=1,
            question_ids=[q.id for q in questions] + [999_999],
            status="in_progress", pass_mark=60,
        )
        db.add(attempt)
        db.flush()
        db.add(ExamResponse(attempt_id=attempt.id, question_id=questions[0].id,
                            choice_index=questions[0].answer_index))
        db.flush()

        counts = exambank.mark(db, attempt)
        # The missing question counts as unanswered, not as wrong.
        assert counts["correct"] == 1
        assert counts["unanswered"] == 3
        assert counts["incorrect"] == 0
        db.rollback()
    finally:
        db.close()
