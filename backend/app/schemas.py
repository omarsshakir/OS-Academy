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

    PostgreSQL hands back an aware time in the session's zone instead; that is
    converted, so the API answers in UTC whichever database is behind it.
    """
    if isinstance(value, dt.datetime):
        if value.tzinfo is None:
            return value.replace(tzinfo=dt.timezone.utc)
        return value.astimezone(dt.timezone.utc)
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
    # "admin" (created by an administrator) or "self" (the sign-up page).
    signup_source: str = "admin"
    email_verified_at: Optional[UtcDateTime] = None
    # Whether this account opens the site's paid course: an active enrollment,
    # or an administrator. Filled in by the auth routes, which know the site.
    has_course_access: Optional[bool] = None
    # The same answer for every site at once. An academy-wide account has one
    # session that every site's pages share, so the answer for the site that
    # happened to renew the session must not stand in for the others.
    course_access: dict[str, bool] = Field(default_factory=dict)


class LoginResponse(BaseModel):
    access_token: str
    token_type: Literal["bearer"] = "bearer"
    expires_in: int
    user: UserOut


class ChangePasswordRequest(BaseModel):
    current_password: str = Field(min_length=1, max_length=200)
    new_password: str = Field(min_length=1, max_length=200)


class RegisterRequest(BaseModel):
    full_name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    password: str = Field(min_length=1, max_length=200)
    password_confirmation: str = Field(min_length=1, max_length=200)
    accept_terms: bool = False

    @field_validator("full_name")
    @classmethod
    def _name(cls, value: str) -> str:
        value = " ".join(value.split())
        if not value:
            raise ValueError("Enter your name.")
        return value


class RegisterResponse(LoginResponse):
    # "queued" when the verification email is on its way; "unavailable" when
    # this server cannot send email — said plainly rather than pretended.
    verification_email: Literal["queued", "unavailable", "not_required"]


class TokenRequest(BaseModel):
    token: str = Field(min_length=16, max_length=200)


class PasswordResetRequest(BaseModel):
    email: EmailStr


class PasswordResetConfirm(BaseModel):
    token: str = Field(min_length=16, max_length=200)
    new_password: str = Field(min_length=1, max_length=200)
    new_password_confirmation: str = Field(min_length=1, max_length=200)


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
    # An internal note for administrators; never shown to the learner.
    admin_note: str = Field(default="", max_length=2000)
    # Which site the learner belongs to; defaults to the console's own site.
    # Administrators are academy-wide, so this is ignored for them.
    site: Optional[str] = None
    # A learner created here opens their site's course, as accounts made by
    # an administrator always have (recorded as an admin-granted enrollment).
    # False creates the account without access: it can then buy the course.
    grant_access: bool = True
    # The courses to open, named by the product that sells each one: any of
    # the individual courses, the Technology Complete Bundle, a language. An
    # administrator picks as many as the learner should have, and each becomes
    # its own recorded enrollment.
    #
    # Left empty, `site` and grant_access decide as they always did, so every
    # existing caller keeps working.
    courses: list[str] = Field(default_factory=list, max_length=24)

    @field_validator("full_name")
    @classmethod
    def _strip(cls, v: str) -> str:
        return v.strip()


class AdminUserUpdate(BaseModel):
    full_name: Optional[str] = Field(default=None, max_length=120)
    # Changing the address moves the sign-in with it, so the account has to
    # verify the new one again (the server clears the verification).
    email: Optional[EmailStr] = None
    role: Optional[Literal["admin", "student"]] = None
    is_active: Optional[bool] = None
    must_change_password: Optional[bool] = None
    # True records the address as verified by an administrator; False takes
    # that back. The password is never part of this.
    email_verified: Optional[bool] = None
    admin_note: Optional[str] = Field(default=None, max_length=2000)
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


# ---- administration -------------------------------------------------------
class ExamBankLevel(BaseModel):
    level: str
    code: str
    count: int
    target: int
    ready: bool


class ExamBankSite(BaseModel):
    site: str
    brand: str
    total: int
    target: int
    ready: bool
    levels: list[ExamBankLevel]


class ExamBankOverview(BaseModel):
    exam_size: int
    bank_target: int
    sites: list[ExamBankSite]
    attempts: int
    submitted: int
    pass_rate: Optional[float] = None


class AdminExamQuestion(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    site: str
    qid: str
    level: str
    kind: str
    category: str
    difficulty: str
    prompt: str
    passage: str
    options: list[str]
    answer_index: int
    explanation: str
    source: str
    is_active: bool
    updated_at: UtcDateTime


class AdminExamQuestionPage(BaseModel):
    total: int
    offset: int
    limit: int
    rows: list[AdminExamQuestion]


class AdminExamQuestionCreate(BaseModel):
    site: str
    level: str
    kind: str = "meaning"
    category: str = "vocabulary"
    difficulty: str = "core"
    prompt: str = Field(min_length=1, max_length=2000)
    passage: str = Field(default="", max_length=4000)
    options: list[str] = Field(min_length=2, max_length=8)
    answer_index: int = Field(ge=0, le=7)
    explanation: str = Field(default="", max_length=2000)
    source: str = Field(default="", max_length=64)
    qid: Optional[str] = None


class AdminExamQuestionUpdate(BaseModel):
    level: Optional[str] = None
    kind: Optional[str] = None
    category: Optional[str] = None
    difficulty: Optional[str] = None
    prompt: Optional[str] = Field(default=None, min_length=1, max_length=2000)
    passage: Optional[str] = Field(default=None, max_length=4000)
    options: Optional[list[str]] = Field(default=None, min_length=2, max_length=8)
    answer_index: Optional[int] = Field(default=None, ge=0, le=7)
    explanation: Optional[str] = Field(default=None, max_length=2000)
    is_active: Optional[bool] = None


class AdminExamAttemptRow(BaseModel):
    id: int
    code: str
    site: str
    level: str
    status: str
    score: int
    percentage: int
    passed: bool
    size: int
    started_at: UtcDateTime
    submitted_at: Optional[UtcDateTime] = None
    user_email: str
    user_name: str


# ------------------------------------------------------------- commerce ---
class WaitlistRequest(BaseModel):
    """Asking to be told when a course opens. A slug, and nothing else."""
    course: str = Field(min_length=1, max_length=64)


class CourseOut(BaseModel):
    slug: str
    site: str
    title: str
    description: str
    category: str
    status: str
    # What the course costs on its own, as a decimal string. An announced
    # course has a price and no product: it says what it will cost without
    # becoming buyable, because only a product makes anything buyable.
    list_price_usd: str = ""


class InstallmentTermsOut(BaseModel):
    """How a product is paid for, when it is not paid for in one go."""
    # A decimal string, like every other amount that leaves the server.
    installment_usd: str
    installments: int
    interval_days: int = 1


class ProductOut(BaseModel):
    slug: str
    site: str
    title: str
    description: str
    language: str
    level: str
    # A decimal string ("300.00"): money never travels as a float.
    price_usd: str
    currency: str
    on_sale: bool
    # The courses this product opens: one for an individual course, six for the
    # Full Technology Courses package. The server decides; the browser displays.
    courses: list[CourseOut] = []
    # Present only for a product paid in instalments. Its presence is what
    # tells the browser that buying this does not open anything until the
    # whole total is verified — the server enforces that either way.
    installment_terms: Optional[InstallmentTermsOut] = None


class PackageQuoteOut(BaseModel):
    """What one learner would pay for one package, calculated on the server.

    Every figure here is derived from the product's price and the learner's own
    verified purchases. The browser displays it; it never computes it, and
    nothing it sends can change it.
    """
    product: ProductOut
    price_usd: str
    credit_usd: str
    remaining_usd: str
    installments: int
    installment_usd: str
    # The courses this learner already holds among the package's own, and the
    # ones the package would add.
    owned: list[str] = []
    adds: list[str] = []
    # True when their earlier purchases already cover it: there is nothing to
    # buy, and checkout refuses.
    covered: bool = False
    credited_purchases: list[str] = []


class InstallmentPlanOut(BaseModel):
    """A plan a learner is part way through, as they should see it.

    It is a record of an obligation, not of access: a plan that is not paid off
    has granted nothing, and `complete` is the only thing that says otherwise.
    """
    product: ProductOut
    # What earlier purchases were credited against the package, and the
    # package's own price — remaining + credit — so the arithmetic a learner
    # was shown stays reconstructable from the record.
    credit_usd: str = "0.00"
    package_usd: str = "0.00"
    installment_usd: str
    installments_required: int
    installments_paid: int
    total_usd: str
    paid_usd: str
    remaining_usd: str
    next_installment: Optional[int] = None
    next_due_at: Optional[str] = None
    interval_days: int = 1
    complete: bool
    status: str
    started_at: Optional[str] = None


class EnrollmentOut(BaseModel):
    product: ProductOut
    source: str
    status: str
    enrolled_at: UtcDateTime
    purchase_id: Optional[str] = None


class SiteAccessOut(BaseModel):
    site: str
    has_access: bool
    is_admin: bool
    product: Optional[ProductOut] = None
    enrollment: Optional[EnrollmentOut] = None


class PaymentPublicOut(BaseModel):
    """What a learner may see of the deposit that settles their purchase."""
    tx_hash: Optional[str] = None
    amount: str
    confirmations: int
    final: bool


class PurchaseOut(BaseModel):
    id: str
    product: Optional[ProductOut] = None
    product_title: str
    site: str
    status: str
    status_label: str
    status_reason: str = ""
    price_usd: str
    currency: str
    amount_due: str
    token: str
    network: str
    network_label: str
    environment: str
    receiving_address: Optional[str] = None
    created_at: UtcDateTime
    expires_at: UtcDateTime
    detected_at: Optional[UtcDateTime] = None
    confirmed_at: Optional[UtcDateTime] = None
    claimed_tx_hash: Optional[str] = None
    payment: Optional[PaymentPublicOut] = None


class CheckoutRequest(BaseModel):
    # The product, by slug — and nothing else. Any price or amount a client
    # adds is ignored by construction: the model has nowhere to put it.
    model_config = ConfigDict(extra="ignore")
    product: str = Field(min_length=1, max_length=64)


class TxHashRequest(BaseModel):
    tx_hash: str = Field(min_length=10, max_length=130)
