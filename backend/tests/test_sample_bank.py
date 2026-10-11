# -*- coding: utf-8 -*-
"""The sample question bank must work, because for a fresh clone it is the bank.

backend/questions.json holds answer keys, so it is not published. In its
absence the server falls back to backend/questions.sample.json and says so in
the log — which means the ten sample questions are the first and only Exam Hall
a new installation has. If they are malformed, the Exam Hall answers 500 on a
fresh clone and the first thing anyone sees of this project is a stack trace.

That is not hypothetical: the first version of the sample bank used string ids
("sample-001"), a list for codeOptions and its own difficulty words, none of
which the server accepts. Everything else passed — the file is valid JSON, the
tests used the real bank, and nothing compared the two. This test is what
notices.

It deliberately does not read backend/questions.json. That file is absent from
a clone, so a test that compared the two would pass here and skip there, which
is exactly backwards: the conventions are asserted literally instead.
"""
from __future__ import annotations

import json
from pathlib import Path

import pytest

from backend.app.config import settings
from backend.app.questions import BAND_RANK, PUBLIC_FIELDS, QuestionBank
from backend.app.schemas import PublicQuestion

SAMPLE_FILE = Path(__file__).resolve().parents[1] / "questions.sample.json"


@pytest.fixture(scope="module")
def sample() -> list[dict]:
    assert SAMPLE_FILE.exists(), f"the shipped sample bank is missing: {SAMPLE_FILE}"
    return json.loads(SAMPLE_FILE.read_text(encoding="utf-8"))


def test_it_is_a_non_empty_list_of_questions(sample):
    assert isinstance(sample, list)
    assert sample, "a bank with no questions cannot answer a paper request"


def test_every_question_serialises_as_the_api_sends_it(sample):
    """The failure the first sample bank actually caused: a 500 from the route.

    PublicQuestion is what /exam/paper/new validates its response against, so
    building one per question is the same check the live route performs.
    """
    for q in sample:
        missing = [f for f in PUBLIC_FIELDS if f not in q]
        assert not missing, f"question {q.get('id')!r} is missing {missing}"
        PublicQuestion(**{field: q[field] for field in PUBLIC_FIELDS})


def test_ids_are_whole_numbers_and_unique(sample):
    """The bank indexes by id and a paper stores ids, so a string id breaks both."""
    for q in sample:
        assert isinstance(q["id"], int) and not isinstance(q["id"], bool), \
            f"id {q['id']!r} is {type(q['id']).__name__}, not int"
    ids = [q["id"] for q in sample]
    assert len(set(ids)) == len(ids), "two questions share an id"


def test_difficulties_are_the_bands_the_drawer_knows(sample):
    """draw() matches difficulty against BAND_TARGETS exactly.

    A band name it does not recognise is not an error — the question simply
    never satisfies a quota and is only ever picked by the top-up pass. The
    paper still comes out the right length, which is why this needs asserting
    rather than waiting to be noticed.
    """
    for q in sample:
        assert q["difficulty"] in BAND_RANK, (
            f"question {q['id']} has difficulty {q['difficulty']!r}; "
            f"the drawer knows {sorted(BAND_RANK)}"
        )


def test_question_types_are_the_two_the_exam_hall_renders(sample):
    """The Exam Hall labels options T/F for 'truefalse' and A, B, C… otherwise."""
    for q in sample:
        assert q["type"] in ("mcq", "truefalse"), \
            f"question {q['id']} has type {q['type']!r}"
        if q["type"] == "truefalse":
            assert q["options"] == ["True", "False"], (
                f"question {q['id']} is truefalse but offers {q['options']!r}"
            )


def test_code_options_is_a_flag(sample):
    """It styles the options as code; anything but a bool is a mistake."""
    for q in sample:
        assert isinstance(q["codeOptions"], bool), (
            f"question {q['id']} has codeOptions={q['codeOptions']!r} "
            f"({type(q['codeOptions']).__name__}), not a bool"
        )


def test_each_answer_points_at_one_of_its_own_options(sample):
    for q in sample:
        assert isinstance(q["answer"], int) and not isinstance(q["answer"], bool), \
            f"question {q['id']} has a non-integer answer"
        assert 0 <= q["answer"] < len(q["options"]), (
            f"question {q['id']} answers index {q['answer']} of "
            f"{len(q['options'])} options"
        )


def test_a_learner_can_be_given_a_paper_from_it(sample):
    """The end the rest of this file is a means to: a paper can be drawn.

    A ten-question bank cannot fill a thirty-question paper, and is not meant
    to — draw() tops up with whatever is left and returns a shorter paper. What
    must hold is that it returns real, distinct questions and does not raise.
    """
    bank = QuestionBank(sample)
    seed, ids = bank.draw()
    assert ids, "draw() returned no questions"
    assert len(set(ids)) == len(ids), "the same question was drawn twice"
    assert len(ids) == min(len(sample), settings.PAPER_SIZE)
    for qid in ids:
        assert bank.get(qid) is not None, f"draw() returned unknown id {qid}"
        # What the browser is allowed to see must not carry the answer key.
        public = bank.public_question(bank.get(qid))
        assert not public.get("answer"), "an unanswered question revealed its answer"
        assert not public.get("explanation"), "an unanswered question revealed its explanation"
