# -*- coding: utf-8 -*-
"""Request and response shapes.

Pydantic validates everything crossing the wire, which is both the input
sanitation layer and the source of the OpenAPI docs at /api/docs.
"""
from __future__ import annotations

import datetime as dt
from typing import Annotated, Any, Optional

from pydantic import AfterValidator, BaseModel, Field


def as_utc(value: Any) -> Any:
    """Every stored time is UTC, but SQLite hands it back without a zone.

    Sent as-is, "2026-09-14T14:00:00" is read by browsers as *local* time, so
    a paper started a moment ago shows as "3 h ago" in Istanbul. Mark it UTC.

    PostgreSQL hands back an aware time in the session's zone instead; that is
    converted, so the API answers in UTC whichever database is behind it.
    """
    if isinstance(value, dt.datetime):
        if value.tzinfo is None:
            return value.replace(tzinfo=dt.timezone.utc)
        return value.astimezone(dt.timezone.utc)
    return value


UtcDateTime = Annotated[dt.datetime, AfterValidator(as_utc)]


# ---------------------------------------------------------------- exam ----
class PublicQuestion(BaseModel):
    """A question as the browser is allowed to see it.

    `answer` and `explanation` are absent until the student has answered;
    the server adds them to the response of the submit call and to already
    answered questions when a paper is reloaded.
    """
    id: int
    title: str
    difficulty: str
    concepts: list[str] = []
    description: str = ""
    code: str
    question: str
    type: str
    codeOptions: bool = False
    options: list[str]
    topic: str = ""
    answer: Optional[int] = None
    explanation: Optional[str] = None


class PaperAnswer(BaseModel):
    question_id: int
    choice_index: int
    is_correct: bool


class PaperOut(BaseModel):
    paper_id: int
    code: str
    size: int
    bank_size: int
    created_at: UtcDateTime
    completed_at: Optional[UtcDateTime] = None
    questions: list[PublicQuestion]
    # A list rather than a dict keyed by id: JSON object keys are always
    # strings, so a dict[int, int] would arrive with "12" where the client
    # looks up 12 and quietly find nothing.
    answers: list[PaperAnswer] = []
    revealed: list[int] = []


class AnswerRequest(BaseModel):
    question_id: int
    choice_index: int = Field(ge=0, le=9)
    elapsed_ms: Optional[int] = Field(default=None, ge=0, le=86_400_000)


class AnswerResponse(BaseModel):
    question_id: int
    is_correct: bool
    correct_index: int
    explanation: str
    revealed: bool
    score: int
    answered: int
    size: int


class RevealRequest(BaseModel):
    question_id: int


class RevealResponse(BaseModel):
    question_id: int
    revealed: bool


class TopicStat(BaseModel):
    topic: str
    solved: int
    total: int


class ProgressOut(BaseModel):
    paper_code: str
    size: int
    answered: int
    correct: int
    revealed: int
    unaided: int
    lifetime_seen: int
    lifetime_correct: int
    lifetime_unaided: int
    bank_size: int
    papers_sat: int
    by_topic: list[TopicStat]
    by_difficulty: list[TopicStat]


class ExamSummaryPaper(BaseModel):
    code: str
    size: int
    answered: int
    unaided: int


class ExamSummary(BaseModel):
    """Headline figures for dashboards; reading them never starts a paper."""
    bank_size: int
    papers_sat: int
    lifetime_seen: int
    lifetime_unaided: int
    current: Optional[ExamSummaryPaper] = None


# ------------------------------------------------- language examinations ----
class ExamQuestionPublic(BaseModel):
    """A question as the learner's browser sees it while sitting the exam.

    `answer_index` and `explanation` are absent until the attempt is
    submitted; see exambank.public_question(), which builds this.
    """
    id: int
    qid: str
    kind: str
    category: str
    level: str
    passage: str = ""
    prompt: str
    options: list[str]
    answer_index: Optional[int] = None
    explanation: Optional[str] = None


class ExamResponseOut(BaseModel):
    question_id: int
    choice_index: Optional[int] = None
    flagged: bool = False
    is_correct: Optional[bool] = None


class ExamAttemptOut(BaseModel):
    id: int
    code: str
    site: str
    level: str
    status: str
    size: int
    started_at: UtcDateTime
    submitted_at: Optional[UtcDateTime] = None
    seconds_left: Optional[int] = None
    time_limit_s: int
    pass_mark: int
    score: int
    percentage: int
    passed: bool
    correct: int = 0
    incorrect: int = 0
    unanswered: int = 0
    questions: list[ExamQuestionPublic] = []
    responses: list[ExamResponseOut] = []


class ExamLevelInfo(BaseModel):
    level: str
    code: str
    name: str
    bank_size: int
    ready: bool
    best_percentage: Optional[int] = None
    attempts: int = 0
    passed: bool = False


class ExamOverviewOut(BaseModel):
    site: str
    exam_size: int
    bank_target: int
    time_limit_s: int
    pass_mark: int
    levels: list[ExamLevelInfo]
    active_attempt: Optional[ExamAttemptOut] = None


class ExamAnswerRequest(BaseModel):
    question_id: int
    # None clears an answer, which is how a learner un-picks an option.
    choice_index: Optional[int] = Field(default=None, ge=0, le=25)
    flagged: Optional[bool] = None


class ExamStartRequest(BaseModel):
    level: str = Field(min_length=1, max_length=8)


class ExamHistoryRow(BaseModel):
    id: int
    code: str
    level: str
    status: str
    score: int
    percentage: int
    passed: bool
    started_at: UtcDateTime
    submitted_at: Optional[UtcDateTime] = None
    size: int
