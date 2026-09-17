# -*- coding: utf-8 -*-
"""Request and response shapes.

Pydantic validates everything crossing the wire, which is both the input
sanitation layer and the source of the OpenAPI docs at /api/docs.
"""
from __future__ import annotations

import datetime as dt
from typing import Annotated, Any, Literal, Optional

from pydantic import AfterValidator, BaseModel, ConfigDict, EmailStr, Field, field_validator


def as_utc(value: Any) -> Any:
    """Every stored time is UTC, but SQLite hands it back without a zone.

    Sent as-is, "2026-09-14T14:00:00" is read by browsers as *local* time, so
    a sign-in a moment ago shows as "3 h ago" in Istanbul. Mark it UTC.
    """
    if isinstance(value, dt.datetime) and value.tzinfo is None:
        return value.replace(tzinfo=dt.timezone.utc)
    return value


UtcDateTime = Annotated[dt.datetime, AfterValidator(as_utc)]


# ---------------------------------------------------------------- auth ----
class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=200)


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    site: str
    email: str
    full_name: str
    role: str
    is_active: bool
    must_change_password: bool
    created_at: UtcDateTime
    last_login_at: Optional[UtcDateTime] = None


class LoginResponse(BaseModel):
    access_token: str
    token_type: Literal["bearer"] = "bearer"
    expires_in: int
    user: UserOut


class ChangePasswordRequest(BaseModel):
    current_password: str = Field(min_length=1, max_length=200)
    new_password: str = Field(min_length=1, max_length=200)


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


# ------------------------------------------------------------ progress ----
class ProgressRecord(BaseModel):
    platform: str
    revision: int
    updated_at: Optional[UtcDateTime] = None
    data: dict[str, str]


class ProgressWrite(BaseModel):
    # The platform's storage keys and their raw string values.
    data: dict[str, str]
    # The revision this device last synced; null when it never has.
    base_revision: Optional[int] = Field(default=None, ge=0)


class ProgressSaved(BaseModel):
    platform: str
    revision: int
    updated_at: UtcDateTime


# --------------------------------------------------------------- admin ----
class AdminUserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=200)
    full_name: str = Field(default="", max_length=120)
    role: Literal["admin", "student"] = "student"
    must_change_password: bool = True
    # Which site the learner belongs to; defaults to the console's own site.
    # Administrators are academy-wide, so this is ignored for them.
    site: Optional[str] = None

    @field_validator("full_name")
    @classmethod
    def _strip(cls, v: str) -> str:
        return v.strip()


class AdminUserUpdate(BaseModel):
    full_name: Optional[str] = Field(default=None, max_length=120)
    role: Optional[Literal["admin", "student"]] = None
    is_active: Optional[bool] = None
    must_change_password: Optional[bool] = None
    # Only used when an administrator becomes a learner: an administrator
    # belongs to every site, a learner to one, so this says which.
    site: Optional[str] = None


class AdminPasswordReset(BaseModel):
    new_password: str = Field(min_length=1, max_length=200)
    must_change_password: bool = True


class AdminUserRow(BaseModel):
    id: int
    site: str
    email: str
    full_name: str
    role: str
    is_active: bool
    is_locked: bool
    must_change_password: bool
    created_at: UtcDateTime
    last_login_at: Optional[UtcDateTime]
    papers_sat: int
    answered: int
    correct: int
    revealed: int
    accuracy: Optional[float]
    current_paper: Optional[str]
    current_score: Optional[str]
    # Learning progress saved to the account on its site (all sites).
    progress_revision: Optional[int] = None
    progress_updated_at: Optional[UtcDateTime] = None


class SiteCount(BaseModel):
    site: str
    users: int
    active_users: int


class AdminOverview(BaseModel):
    # Academy-wide, because administrators are: every site's accounts.
    users: int
    active_users: int
    admins: int
    sites: list[SiteCount] = []
    bank_size: int
    papers_sat: int
    answers_recorded: int
    overall_accuracy: Optional[float]
    active_last_7d: int


class AdminUserDetail(BaseModel):
    user: AdminUserRow
    by_topic: list[TopicStat]
    by_difficulty: list[TopicStat]
    papers: list[dict[str, Any]]
    recent: list[dict[str, Any]]


class AuditRow(BaseModel):
    id: int
    site: str
    actor_email: str
    action: str
    target_email: str
    detail: dict[str, Any]
    created_at: UtcDateTime
