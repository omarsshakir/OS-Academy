# -*- coding: utf-8 -*-
"""The question bank, and the drawing of a paper from it.

This module is the reason the backend exists at all. The bank holds the
correct option index and the explanation for all 300 questions, and it lives
ONLY here: `public_question()` is the single place a question is turned into
something safe to send to a browser, and it drops both fields. A student's
browser cannot be shown an answer it was never sent.

Paper drawing moved here from the client for the same reason. If the browser
chose its own questions it could keep re-drawing until it got an easy paper,
and the server would have no idea which 30 questions it had actually asked.
"""
from __future__ import annotations

import json
import logging
import random
import re
import secrets
from functools import lru_cache
from typing import Any, Iterable

from .config import settings

log = logging.getLogger("os_academy")

# Mirrors the grouping used by the front end's progress dashboard, so the
# Exam Hall and the student's dashboard see the same topic names. Most specific first.
TOPIC_RULES: list[tuple[str, re.Pattern]] = [
    ("Metaprogramming & ABCs",     re.compile(r"metaclass|abstract|\babc\b|__init_subclass__|dataclass|__mro__", re.I)),
    ("Async Protocols",            re.compile(r"async|await|__a(enter|exit|iter|next)", re.I)),
    ("Attributes & Descriptors",   re.compile(r"__(get|set|del)attr|__getattribute__|__dir__|__slots__|descriptor|propert|attribute", re.I)),
    ("Callables & Context",        re.compile(r"__call__|__enter__|__exit__|context manager|callable", re.I)),
    ("Hashing & Truthiness",       re.compile(r"__hash__|hashab|__bool__|truth", re.I)),
    ("Containers & Iteration",     re.compile(r"__(get|set|del)item__|__len__|__contains__|__iter__|__next__|__reversed__|slice|sequence|container|generator|iterat|stopiteration", re.I)),
    ("Operators",                  re.compile(r"__(add|radd|iadd|sub|rsub|mul|rmul|truediv|floordiv|mod|pow|matmul|neg|pos|abs|invert|lt|le|gt|ge|eq|ne)__|operator|arithmetic|comparison|unary|reflected|in-place|notimplemented|total_ordering", re.I)),
    ("Representation",             re.compile(r"__str__|__repr__|__format__|represent", re.I)),
    ("Duck Typing & Polymorphism", re.compile(r"duck|polymorph|protocol|interface", re.I)),
]
TOPIC_FALLBACK = "Classes & Instances"

BAND_RANK = {"Beginner": 0, "Intermediate": 1, "Advanced": 2}

# Fields that may cross the wire before a question has been answered.
PUBLIC_FIELDS = ("id", "title", "difficulty", "concepts", "description",
                 "code", "question", "type", "codeOptions", "options")


def topic_of(question: dict) -> str:
    hay = " | ".join(question.get("concepts") or ())
    for name, pattern in TOPIC_RULES:
        if pattern.search(hay):
            return name
    return TOPIC_FALLBACK


class QuestionBank:
    def __init__(self, questions: list[dict]) -> None:
        self._by_id: dict[int, dict] = {}
        for q in questions:
            q = dict(q)
            q["topic"] = topic_of(q)
            self._by_id[q["id"]] = q
        self._ids = sorted(self._by_id)

    # ---- reading -------------------------------------------------------
    def __len__(self) -> int:
        return len(self._by_id)

    def __contains__(self, qid: object) -> bool:
        return qid in self._by_id

    def get(self, qid: int) -> dict | None:
        return self._by_id.get(qid)

    def all(self) -> list[dict]:
        return [self._by_id[i] for i in self._ids]

    def topics(self) -> list[str]:
        seen = {}
        for q in self.all():
            seen[q["topic"]] = True
        return list(seen)

    # ---- the only sanctioned way to send a question to a browser -------
    @staticmethod
    def public_question(q: dict, *, reveal_answer: bool = False) -> dict:
        """Strip the answer key unless the student has already answered.

        `reveal_answer` is set only for questions this paper has a recorded
        answer for, so reloading mid-paper restores the marked-up review
        state without ever leaking an unanswered question's key.
        """
        out: dict[str, Any] = {k: q[k] for k in PUBLIC_FIELDS if k in q}
        out["topic"] = q.get("topic", TOPIC_FALLBACK)
        if reveal_answer:
            out["answer"] = q["answer"]
            out["explanation"] = q["explanation"]
        return out

    # ---- drawing -------------------------------------------------------
    def draw(self, seed: int | None = None) -> tuple[int, list[int]]:
        """Pick PAPER_SIZE questions, stratified by band, spread by topic.

        Returns (seed, ids). The seed is stored with the paper so a sitting
        is reproducible and identifiable by its code.
        """
        if seed is None:
            seed = secrets.randbits(32)
        rng = random.Random(seed)

        chosen: list[dict] = []
        taken: set[int] = set()

        for band, want in settings.BAND_TARGETS:
            pool = [q for q in self.all() if q["difficulty"] == band and q["id"] not in taken]
            for q in self._spread(pool, want, rng):
                chosen.append(q)
                taken.add(q["id"])

        # Top up if a band could not fill its quota, so a paper is always
        # exactly PAPER_SIZE long even on a differently-shaped bank.
        if len(chosen) < settings.PAPER_SIZE:
            rest = [q for q in self.all() if q["id"] not in taken]
            rng.shuffle(rest)
            for q in rest:
                if len(chosen) >= settings.PAPER_SIZE:
                    break
                chosen.append(q)
                taken.add(q["id"])

        chosen.sort(key=lambda q: BAND_RANK.get(q["difficulty"], 1))
        return seed, [q["id"] for q in chosen]

    @staticmethod
    def _spread(pool: Iterable[dict], want: int, rng: random.Random) -> list[dict]:
        """Round-robin across topics so a paper is not eleven questions on
        operators and nothing on iteration."""
        buckets: dict[str, list[dict]] = {}
        for q in pool:
            buckets.setdefault(q["topic"], []).append(q)
        lists = list(buckets.values())
        rng.shuffle(lists)
        for lst in lists:
            rng.shuffle(lst)

        out: list[dict] = []
        round_no = 0
        while len(out) < want:
            took = False
            for lst in lists:
                if len(out) >= want:
                    break
                if len(lst) > round_no:
                    out.append(lst[round_no])
                    took = True
            if not took:
                break
            round_no += 1
        return out


@lru_cache(maxsize=1)
def get_bank() -> QuestionBank:
    path = settings.QUESTIONS_PATH
    if not path.exists():
        # A real bank holds the answer key for every question, so it is not in
        # the repository. A small sample is, which is what makes a fresh clone
        # runnable: the Exam Hall works, with ten obviously-sample questions.
        sample = path.with_name("questions.sample.json")
        if sample.exists():
            log.warning(
                "Question bank not found at %s; using the sample bank (%s). "
                "The Exam Hall will serve ten sample questions. Put your own "
                "bank at %s, or point ALGOPATH_QUESTIONS at it.",
                path, sample.name, path)
            path = sample
        else:
            raise RuntimeError(
                f"Question bank not found at {path}, and no sample at {sample}.\n"
                "A real bank is not in the repository because it holds the answer "
                "key: put yours at that path, or set ALGOPATH_QUESTIONS to where "
                "it is (README.md, \"Requirements\")."
            )
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, list) or not data:
        raise RuntimeError(f"{path} does not contain a list of questions.")
    return QuestionBank(data)
