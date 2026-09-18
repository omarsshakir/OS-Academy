# -*- coding: utf-8 -*-
"""Question-bank and exam-result management, for administrators.

This hangs off the existing academy-wide admin gate: `require_admin` is the
same dependency the accounts console uses, so there is one notion of
"administrator" in the application and no second set of privileges to keep in
step. Every mutation is written to the existing audit log, filed under the site
whose bank it changed.

Answer keys DO appear here, deliberately — an editor cannot check a question
without seeing which option is right. That is why every route in this file is
behind `require_admin`, and why the page that renders it (/{site}/exam-bank)
is one the page guard already restricts to administrators.
"""
from __future__ import annotations

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

from ..config import settings
from ..database import get_db
from ..deps import client_ip, record_audit, require_admin
from ..ratelimit import per_account
from ..exambank import CATEGORIES, KINDS
from ..models import ExamAttempt, ExamQuestion, User, utcnow
from ..schemas import (
    AdminExamAttemptRow, AdminExamQuestion, AdminExamQuestionCreate,
    AdminExamQuestionPage, AdminExamQuestionUpdate, ExamBankLevel,
    ExamBankOverview, ExamBankSite,
)
from .exams import LEVEL_META

# Mounted per site like the rest of the admin API, so an administrator opening
# TurkishPath manages from /api/turkish/…. Administrators are academy-wide, so
# the `site` in the path selects which bank to work on rather than granting
# access to it — hence `target` below, which lets one console edit them all.
router = APIRouter(prefix="/api/{site}/admin/exams", tags=["exam-admin"])

BRANDS = {"turkish": "TurkishPath", "kurdish": "KurdishPath", "english": "EnglishPath"}


def _target_site(site: str) -> str:
    if site not in settings.EXAM_SITES:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="This site has no graded examinations.")
    return site


def _check_level(level: str) -> str:
    if level not in settings.EXAM_LEVELS:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Unknown level.")
    return level


def _next_qid(db: Session, site: str, level: str) -> str:
    """The next stable id for a bank, e.g. TR-A1-301.

    Numbers are never reused: the highest existing number is incremented, so a
    deleted question's id cannot be handed to a different question and make an
    old attempt's record ambiguous.
    """
    prefix = {"turkish": "TR", "kurdish": "KU", "english": "EN"}[site]
    code = LEVEL_META[level][0].replace("+", "PLUS")
    stem = f"{prefix}-{code}-"
    highest = 0
    for (qid,) in db.execute(
        select(ExamQuestion.qid).where(ExamQuestion.site == site,
                                       ExamQuestion.qid.like(f"{stem}%"))
    ).all():
        tail = qid[len(stem):]
        if tail.isdigit():
            highest = max(highest, int(tail))
    return f"{stem}{highest + 1:03d}"


def _validate(options: list[str], answer_index: int) -> None:
    cleaned = [o.strip() for o in options]
    if any(not o for o in cleaned):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Every option needs text.")
    if len(set(cleaned)) != len(cleaned):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Two options are identical, so the question has no single answer.")
    if not 0 <= answer_index < len(cleaned):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="The correct answer is not one of the options.")


# ---------------------------------------------------------------------------
# overview
# ---------------------------------------------------------------------------
@router.get("", response_model=ExamBankOverview)
def overview(site: str, admin: User = Depends(require_admin),
             db: Session = Depends(get_db)) -> ExamBankOverview:
    """Every bank at a glance: is each level at its target of 300?"""
    _target_site(site)

    rows = db.execute(
        select(ExamQuestion.site, ExamQuestion.level, func.count(ExamQuestion.id))
        .where(ExamQuestion.is_active.is_(True))
        .group_by(ExamQuestion.site, ExamQuestion.level)
    ).all()
    counts: dict[tuple[str, str], int] = {(s, level): n for s, level, n in rows}

    sites = []
    for target in settings.EXAM_SITES:
        levels = []
        total = 0
        for level in settings.EXAM_LEVELS:
            count = counts.get((target, level), 0)
            total += count
            levels.append(ExamBankLevel(
                level=level, code=LEVEL_META[level][0], count=count,
                target=settings.EXAM_BANK_TARGET,
                ready=count >= settings.EXAM_BANK_TARGET,
            ))
        sites.append(ExamBankSite(
            site=target, brand=BRANDS[target], total=total,
            target=settings.EXAM_BANK_TARGET * len(settings.EXAM_LEVELS),
            ready=all(level.ready for level in levels),
            levels=levels,
        ))

    attempts = db.scalar(select(func.count(ExamAttempt.id))) or 0
    submitted = db.scalar(select(func.count(ExamAttempt.id)).where(
        ExamAttempt.status.in_(("submitted", "expired")))) or 0
    passed = db.scalar(select(func.count(ExamAttempt.id)).where(
        ExamAttempt.status.in_(("submitted", "expired")), ExamAttempt.passed.is_(True))) or 0

    return ExamBankOverview(
        exam_size=settings.EXAM_SIZE,
        bank_target=settings.EXAM_BANK_TARGET,
        sites=sites,
        attempts=attempts,
        submitted=submitted,
        pass_rate=round(passed * 100 / submitted, 1) if submitted else None,
    )


# ---------------------------------------------------------------------------
# questions
# ---------------------------------------------------------------------------
@router.get("/questions", response_model=AdminExamQuestionPage)
def list_questions(
    site: str,
    target: Optional[str] = Query(default=None, description="Which bank; defaults to the site in the path."),
    level: Optional[str] = Query(default=None),
    category: Optional[str] = Query(default=None),
    kind: Optional[str] = Query(default=None),
    search: Optional[str] = Query(default=None, max_length=120),
    offset: int = Query(default=0, ge=0),
    limit: int = Query(default=50, ge=1, le=200),
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> AdminExamQuestionPage:
    """Browse a bank. Paginated — 5,400 questions never load at once."""
    _target_site(site)
    bank = _target_site(target) if target else site

    query = select(ExamQuestion).where(ExamQuestion.site == bank)
    if level:
        query = query.where(ExamQuestion.level == _check_level(level))
    if category:
        query = query.where(ExamQuestion.category == category)
    if kind:
        query = query.where(ExamQuestion.kind == kind)
    if search:
        like = f"%{search.strip()}%"
        query = query.where(or_(ExamQuestion.prompt.like(like),
                                ExamQuestion.qid.like(like),
                                ExamQuestion.source.like(like)))

    total = db.scalar(select(func.count()).select_from(query.subquery())) or 0
    rows = db.scalars(
        query.order_by(ExamQuestion.level, ExamQuestion.qid).offset(offset).limit(limit)
    )
    return AdminExamQuestionPage(
        total=total, offset=offset, limit=limit,
        rows=[AdminExamQuestion.model_validate(row) for row in rows],
    )


@router.post("/questions", response_model=AdminExamQuestion, status_code=status.HTTP_201_CREATED)
def create_question(site: str, payload: AdminExamQuestionCreate, request: Request,
                    admin: User = Depends(require_admin),
                    db: Session = Depends(get_db)) -> AdminExamQuestion:
    _target_site(site)
    if settings.ADMIN_WRITE_LIMIT and not per_account.hit(
            f"admin-write:{admin.id}", settings.ADMIN_WRITE_LIMIT, 60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                            detail="Too many changes at once. Wait a moment.",
                            headers={"Retry-After": "60"})
    bank = _target_site(payload.site)
    level = _check_level(payload.level)
    _validate(payload.options, payload.answer_index)

    qid = payload.qid or _next_qid(db, bank, level)
    if db.scalar(select(ExamQuestion).where(ExamQuestion.site == bank, ExamQuestion.qid == qid)):
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail=f"{qid} already exists in the {BRANDS[bank]} bank.")

    question = ExamQuestion(
        site=bank, qid=qid, level=level,
        kind=payload.kind if payload.kind in KINDS else "meaning",
        category=payload.category if payload.category in CATEGORIES else "vocabulary",
        difficulty=payload.difficulty,
        prompt=payload.prompt.strip(),
        passage=payload.passage.strip(),
        options=[o.strip() for o in payload.options],
        answer_index=payload.answer_index,
        explanation=payload.explanation.strip(),
        source=payload.source.strip(),
        meta={"authored_by": admin.email_display},
    )
    db.add(question)
    record_audit(db, actor=admin, action="exam_question_create", target_email="",
                 detail={"site": bank, "level": level, "qid": qid},
                 ip=client_ip(request), site=bank)
    db.commit()
    db.refresh(question)
    return AdminExamQuestion.model_validate(question)


@router.patch("/questions/{question_id}", response_model=AdminExamQuestion)
def update_question(site: str, question_id: int, payload: AdminExamQuestionUpdate,
                    request: Request, admin: User = Depends(require_admin),
                    db: Session = Depends(get_db)) -> AdminExamQuestion:
    _target_site(site)
    if settings.ADMIN_WRITE_LIMIT and not per_account.hit(
            f"admin-write:{admin.id}", settings.ADMIN_WRITE_LIMIT, 60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                            detail="Too many changes at once. Wait a moment.",
                            headers={"Retry-After": "60"})
    question = db.get(ExamQuestion, question_id)
    if question is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Unknown question.")

    data = payload.model_dump(exclude_unset=True)
    options = data.get("options", question.options)
    answer_index = data.get("answer_index", question.answer_index)
    if "options" in data or "answer_index" in data:
        _validate(list(options), answer_index)
    if "level" in data:
        _check_level(data["level"])

    for field, value in data.items():
        if field in ("prompt", "passage", "explanation") and isinstance(value, str):
            value = value.strip()
        if field == "options":
            value = [o.strip() for o in value]
        setattr(question, field, value)
    question.updated_at = utcnow()

    record_audit(db, actor=admin, action="exam_question_update", target_email="",
                 detail={"site": question.site, "qid": question.qid,
                         "fields": sorted(data)},
                 ip=client_ip(request), site=question.site)
    db.commit()
    db.refresh(question)
    return AdminExamQuestion.model_validate(question)


@router.delete("/questions/{question_id}", status_code=status.HTTP_204_NO_CONTENT,
               response_model=None)
def delete_question(site: str, question_id: int, request: Request,
                    admin: User = Depends(require_admin),
                    db: Session = Depends(get_db)) -> None:
    """Retire a question.

    It is deactivated rather than deleted: attempts already sat name it by id,
    and removing the row would leave those papers unmarkable. A deactivated
    question is never drawn again.
    """
    _target_site(site)
    if settings.ADMIN_WRITE_LIMIT and not per_account.hit(
            f"admin-write:{admin.id}", settings.ADMIN_WRITE_LIMIT, 60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                            detail="Too many changes at once. Wait a moment.",
                            headers={"Retry-After": "60"})
    question = db.get(ExamQuestion, question_id)
    if question is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Unknown question.")
    question.is_active = False
    question.updated_at = utcnow()
    record_audit(db, actor=admin, action="exam_question_retire", target_email="",
                 detail={"site": question.site, "qid": question.qid},
                 ip=client_ip(request), site=question.site)
    db.commit()


# ---------------------------------------------------------------------------
# attempts
# ---------------------------------------------------------------------------
@router.get("/attempts", response_model=list[AdminExamAttemptRow])
def list_attempts(
    site: str,
    target: Optional[str] = Query(default=None),
    level: Optional[str] = Query(default=None),
    limit: int = Query(default=100, ge=1, le=500),
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db),
) -> list[AdminExamAttemptRow]:
    """Recent sittings across the academy, newest first.

    Shows who sat what and how they did. It deliberately carries no password
    material and no answer key — a result, not a paper.
    """
    _target_site(site)

    query = select(ExamAttempt, User).join(User, User.id == ExamAttempt.user_id)
    if target:
        query = query.where(ExamAttempt.site == _target_site(target))
    if level:
        query = query.where(ExamAttempt.level == _check_level(level))

    rows = db.execute(
        query.order_by(ExamAttempt.started_at.desc(), ExamAttempt.id.desc()).limit(limit)
    ).all()
    return [
        AdminExamAttemptRow(
            id=attempt.id, code=attempt.code, site=attempt.site, level=attempt.level,
            status=attempt.status, score=attempt.score, percentage=attempt.percentage,
            passed=attempt.passed, size=len(attempt.question_ids or []),
            started_at=attempt.started_at, submitted_at=attempt.submitted_at,
            user_email=user.email_display, user_name=user.full_name,
        )
        for attempt, user in rows
    ]
