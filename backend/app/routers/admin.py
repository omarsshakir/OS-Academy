# -*- coding: utf-8 -*-
"""Administration: manage the academy's accounts and read their progress.

Routes live under /api/{site}/admin, where the site is the console the
administrator is standing in. Administrators are academy-wide, so they see and
change every site's accounts from any of those consoles, and can add an
account to any site. Every route sits behind require_admin, and every change
is written to the audit log of the site it concerns. Three guard rails are
enforced rather than left to the UI, because the UI is not the security
boundary:

  * an admin cannot remove or deactivate their own account,
  * the last remaining active admin cannot be demoted or disabled, and
  * one address is one account per site, and an administrator's address is
    theirs across the academy — otherwise a sign-in could mean two accounts.

so the academy can never be left with no way in.

The results dashboard and the exam progress reset belong to AIGoPath's Exam
Hall, so they exist only on the programming site.
"""
from __future__ import annotations

import datetime as dt

import logging
import secrets

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

from .. import emailer
from ..accountrules import issue_token
from ..database import get_db
from ..deps import check_site, client_ip, record_audit, require_admin
from ..models import (
    APPROVAL_STATES, Answer, AuditLog, CourseEnrollment, Paper, PlatformProgress, Product,
    RefreshToken, Reveal, User, utcnow,
)
from ..questions import BAND_RANK, get_bank
from ..config import settings
from ..schemas import (
    AdminOverview, AdminPasswordReset, AdminUserCreate, AdminUserCreated, AdminUserDetail,
    AdminUserRow, AdminUserUpdate, AuditRow, OnboardingResult, SiteCount, TopicStat, as_utc,
)
from ..enrollment import grant, grant_admin_created
from ..security import hash_password, password_problems

log = logging.getLogger("os_academy")

router = APIRouter(prefix="/api/{site}/admin", tags=["admin"], dependencies=[Depends(require_admin)])

EXAM_SITE = "programming"


# --------------------------------------------------------------------------
# helpers
# --------------------------------------------------------------------------
def _active_admin_count(db: Session, exclude_id: int | None = None) -> int:
    """Administrators are academy-wide, so there is one count, not one per site."""
    stmt = select(func.count(User.id)).where(
        User.role == "admin", User.is_active.is_(True))
    if exclude_id is not None:
        stmt = stmt.where(User.id != exclude_id)
    return db.scalar(stmt) or 0


def _get_user(db: Session, user_id: int) -> User:
    """Any account in the academy: an administrator manages all of them."""
    user = db.get(User, user_id)
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such user.")
    return user


def _clashing_account(db: Session, email: str, target_site: str,
                      exclude_id: int | None = None) -> User | None:
    """An existing account that would make a sign-in ambiguous, if any.

    A learner address may repeat across sites — those are separate accounts —
    but never within a site, and never against an administrator's address,
    because an administrator signs in from every site.
    """
    stmt = select(User).where(User.email == email)
    if exclude_id is not None:
        stmt = stmt.where(User.id != exclude_id)
    rows = list(db.scalars(stmt))
    if target_site == settings.ADMIN_SITE:
        return rows[0] if rows else None
    return next((row for row in rows
                 if row.site in (target_site, settings.ADMIN_SITE)), None)


def _clash_error(clash: User) -> HTTPException:
    where = ("an administrator's" if clash.is_admin
             else "a learner's account" if clash.is_global
             else f"an account on {clash.site}")
    return HTTPException(status_code=status.HTTP_409_CONFLICT,
                         detail=f"That email address is already {where}. One address is one "
                                "account across the academy; give it another course from its "
                                "page instead.")


def _target_site(value: str | None, fallback: str) -> str:
    site = value or fallback
    if site not in settings.SITES:
        raise HTTPException(status_code=422,
                            detail=f"Unknown site {site!r}.")
    return site


def _audit_site(console_site: str, user: User) -> str:
    """Where a change is filed: the account's own site, or the console the
    administrator was standing in when the account belongs to every site."""
    return console_site if user.is_global else user.site


def _holds_course(site: str):
    """A WHERE clause: the user holds an active enrollment in this site's course.

    The same rule as enrollment.has_course_access, as SQL, for counting and
    listing many learners at once.
    """
    return User.id.in_(
        select(CourseEnrollment.user_id)
        .join(Product, Product.id == CourseEnrollment.product_id)
        .where(CourseEnrollment.status == "active", Product.site == site,
               or_(CourseEnrollment.source != "purchase",
                   )))


def _require_exam_site(site: str) -> None:
    if site != EXAM_SITE:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Exam results exist only on AIGoPath.")


def _setup_token(db: Session, user: User) -> tuple[OnboardingResult, str | None]:
    """Mint the single-use link a new student uses to choose their password.

    It is the same kind of token the password-reset page already spends, so
    there is one code path for "choose a password" and no second mechanism to
    keep safe. It is never logged and never returned by the API.

    Returns where the message will go and the token to put in it. When nothing
    can be delivered the account is still made — the administrator sets a
    password instead — so this answers "unavailable" rather than pretending.
    """
    where = emailer.delivery()
    if where == "none":
        return "unavailable", None
    token = issue_token(db, user, "reset_password",
                        dt.timedelta(minutes=settings.RESET_TOKEN_MINUTES))
    return ("emailed" if where == "smtp" else "outbox"), token


def _row(db: Session, user: User) -> AdminUserRow:
    answers = list(db.scalars(select(Answer).where(Answer.user_id == user.id)))
    reveals = {r.question_id for r in db.scalars(select(Reveal).where(Reveal.user_id == user.id))}
    papers = db.scalar(select(func.count(Paper.id)).where(Paper.user_id == user.id)) or 0

    correct = sum(1 for a in answers if a.is_correct)
    accuracy = round(correct / len(answers) * 100, 1) if answers else None

    current = db.scalar(
        select(Paper).where(Paper.user_id == user.id, Paper.is_active.is_(True))
        .order_by(Paper.created_at.desc()))
    current_code = current.code if current else None
    current_score = None
    if current:
        cur_answers = {a.question_id: a for a in db.scalars(
            select(Answer).where(Answer.paper_id == current.id))}
        cur_reveals = {r.question_id for r in db.scalars(
            select(Reveal).where(Reveal.paper_id == current.id))}
        unaided = sum(1 for qid, a in cur_answers.items()
                      if a.is_correct and qid not in cur_reveals)
        current_score = f"{unaided} / {len(current.question_ids)}"

    # An administrator learns on every site, so their summary is the most
    # recently saved of the records they keep.
    saved = list(db.scalars(select(PlatformProgress).where(
        PlatformProgress.user_id == user.id)))
    progress = max(saved, key=lambda row: as_utc(row.updated_at), default=None)

    return AdminUserRow(
        id=user.id, site=user.site, email=user.email_display, full_name=user.full_name,
        role=user.role, is_active=user.is_active, is_locked=user.is_locked,
        approval_status=user.approval_status,
        approval_decided_at=user.approval_decided_at,
        approval_decided_by=user.approval_decided_by,
        approval_note=user.approval_note,
        must_change_password=user.must_change_password,
        created_at=user.created_at, last_login_at=user.last_login_at,
        papers_sat=papers, answered=len(answers), correct=correct,
        revealed=len(reveals), accuracy=accuracy,
        current_paper=current_code, current_score=current_score,
        progress_revision=progress.revision if progress else None,
        progress_updated_at=progress.updated_at if progress else None,
    )


# --------------------------------------------------------------------------
# overview + users
# --------------------------------------------------------------------------
@router.get("/overview", response_model=AdminOverview)
def overview(site: str, db: Session = Depends(get_db)) -> AdminOverview:
    site = check_site(site)
    users = db.scalar(select(func.count(User.id))) or 0
    active = db.scalar(select(func.count(User.id)).where(User.is_active.is_(True))) or 0
    admins = db.scalar(select(func.count(User.id)).where(User.role == "admin")) or 0
    # A site's learners are the accounts holding its course: accounts are
    # academy-wide, and the course is what ties a learner to a site.
    by_site = [
        SiteCount(
            site=one,
            users=db.scalar(select(func.count(func.distinct(User.id)))
                            .where(_holds_course(one))) or 0,
            active_users=db.scalar(select(func.count(func.distinct(User.id)))
                                   .where(_holds_course(one), User.is_active.is_(True))) or 0,
        )
        for one in settings.SITES
    ]
    # Papers exist only on AIGoPath, so these are its figures wherever read.
    papers = db.scalar(select(func.count(Paper.id))) or 0
    answers = db.scalar(select(func.count(Answer.id))) or 0
    correct = db.scalar(select(func.count(Answer.id)).where(Answer.is_correct.is_(True))) or 0
    since = utcnow() - dt.timedelta(days=7)
    recent = db.scalar(select(func.count(func.distinct(Answer.user_id))).where(
        Answer.answered_at >= since)) or 0
    return AdminOverview(
        users=users, active_users=active, admins=admins, sites=by_site,
        bank_size=len(get_bank()) if site == EXAM_SITE else 0,
        papers_sat=papers, answers_recorded=answers,
        overall_accuracy=round(correct / answers * 100, 1) if answers else None,
        active_last_7d=recent,
    )


@router.get("/dashboard")
def dashboard(site: str, db: Session = Depends(get_db)) -> dict:
    """Everything the Exam Hall dashboard shows, in one round trip.

    Assembled server-side rather than as five separate calls: the console
    reloads on every action, and five requests per reload turns a snappy
    panel into a flickering one.
    """
    site = check_site(site)
    _require_exam_site(site)
    bank = get_bank()
    now = utcnow()

    # ---- daily activity for the last 14 days ----------------------------
    days: list[dict] = []
    for offset in range(13, -1, -1):
        start = (now - dt.timedelta(days=offset)).replace(
            hour=0, minute=0, second=0, microsecond=0)
        end = start + dt.timedelta(days=1)
        answers = db.scalar(select(func.count(Answer.id)).where(
            Answer.answered_at >= start, Answer.answered_at < end)) or 0
        correct = db.scalar(select(func.count(Answer.id)).where(
            Answer.answered_at >= start, Answer.answered_at < end,
            Answer.is_correct.is_(True))) or 0
        actives = db.scalar(select(func.count(func.distinct(Answer.user_id))).where(
            Answer.answered_at >= start, Answer.answered_at < end)) or 0
        days.append({
            "date": start.strftime("%Y-%m-%d"),
            "label": start.strftime("%d %b"),
            "answers": answers,
            "correct": correct,
            "users": actives,
        })

    # ---- per-student standings ------------------------------------------
    # The Exam Hall's learners: every learner holding this site's course.
    students = db.scalars(select(User).where(User.role == "student", _holds_course(site))
                          .order_by(User.id)).all()
    leaderboard = []
    for u in students:
        answers = list(db.scalars(select(Answer).where(Answer.user_id == u.id)))
        reveals = {r.question_id for r in db.scalars(
            select(Reveal).where(Reveal.user_id == u.id))}
        correct_ids = {a.question_id for a in answers if a.is_correct}
        unaided = len(correct_ids - reveals)
        leaderboard.append({
            "id": u.id,
            "email": u.email_display,
            "name": u.full_name or u.email_display.split("@")[0],
            "answered": len(answers),
            "unaided": unaided,
            "revealed": len(reveals),
            "accuracy": round(len(correct_ids) / len(answers) * 100, 1) if answers else None,
            "coverage": round(len({a.question_id for a in answers}) / len(bank) * 100, 1),
            "last_seen": as_utc(u.last_login_at).isoformat() if u.last_login_at else None,
            "is_active": u.is_active,
        })
    leaderboard.sort(key=lambda r: (-r["unaided"], -(r["accuracy"] or 0)))

    # ---- where the cohort as a whole is struggling ----------------------
    all_answers = list(db.scalars(select(Answer)))
    per_topic: dict[str, list[int]] = {}
    per_difficulty: dict[str, list[int]] = {}
    for a in all_answers:
        q = bank.get(a.question_id)
        if q is None:
            continue
        for bucket, key in ((per_topic, q["topic"]), (per_difficulty, q["difficulty"])):
            slot = bucket.setdefault(key, [0, 0])
            slot[1] += 1
            if a.is_correct:
                slot[0] += 1

    def as_rows(bucket: dict) -> list[dict]:
        return [{"topic": k, "solved": v[0], "total": v[1],
                 "accuracy": round(v[0] / v[1] * 100, 1) if v[1] else None}
                for k, v in bucket.items()]

    topics = sorted(as_rows(per_topic), key=lambda r: (r["accuracy"] is None, r["accuracy"]))
    difficulty = sorted(as_rows(per_difficulty),
                        key=lambda r: BAND_RANK.get(r["topic"], 1))

    return {
        "overview": overview(site, db).model_dump(),
        "days": days,
        "leaderboard": leaderboard,
        "weakest_topics": topics,
        "by_difficulty": difficulty,
        "generated_at": now.isoformat(),
    }


@router.get("/users", response_model=list[AdminUserRow])
def list_users(site: str, db: Session = Depends(get_db)) -> list[AdminUserRow]:
    check_site(site)
    # Every account in the academy: administrators first, then site by site.
    users = db.scalars(select(User).order_by(User.site, User.role.desc(), User.email)).all()
    return [_row(db, u) for u in users]


@router.post("/users", response_model=AdminUserCreated, status_code=status.HTTP_201_CREATED)
def create_user(site: str, payload: AdminUserCreate, request: Request,
                admin: User = Depends(require_admin),
                db: Session = Depends(get_db)) -> AdminUserCreated:
    site = check_site(site)
    # Every account is academy-wide. For a student, `site` names the course the
    # account is made for — this console's own unless another is chosen.
    course_site = None if payload.role == "admin" else _target_site(payload.site, site)
    target = settings.ACADEMY_SITE
    email = payload.email.strip().lower()
    clash = _clashing_account(db, email, target)
    if clash is not None:
        raise _clash_error(clash)

    by_link = payload.password is None
    if by_link:
        # A password nobody knows, replaced by whatever the student chooses
        # through the link. It exists only so the column is never empty and
        # the account is never reachable without the link.
        initial = secrets.token_urlsafe(32)
    else:
        problems = password_problems(payload.password)
        if problems:
            raise HTTPException(status_code=422,
                                detail="Password " + "; ".join(problems) + ".")
        initial = payload.password

    user = User(
        site=target, email=email, email_display=payload.email.strip(),
        full_name=payload.full_name, role=payload.role,
        password_hash=hash_password(initial),
        # Someone who sets their own password through the link has already
        # chosen it, so they are not asked to change it again.
        must_change_password=False if by_link else payload.must_change_password,
        admin_note=payload.admin_note.strip(),
        # Creating the account IS the approval: the queue exists for visitors
        # who sign themselves up, not for accounts an administrator makes.
        approval_status="approved",
        approval_decided_at=utcnow(),
        approval_decided_by=admin.email_display,
        approval_note="Created by an administrator.",
    )
    db.add(user)
    db.flush()
    record_audit(db, actor=admin, action="user.created", target_email=user.email_display,
                 detail={"role": user.role, "site": user.site, "course": course_site},
                 ip=client_ip(request), site=course_site or site)
    if payload.courses:
        # Named courses win: each one becomes its own enrollment, so revoking
        # any of them later leaves the others exactly as they were.
        wanted = list(dict.fromkeys(payload.courses))
        products = {p.slug: p for p in db.scalars(
            select(Product).where(Product.slug.in_(wanted)))}
        missing = [slug for slug in wanted if slug not in products]
        if missing:
            raise HTTPException(status_code=422,
                                detail=f"No such course: {', '.join(missing)}.")
        closed = [slug for slug, p in products.items()
                  if p.status != "active" or not p.published]
        if closed:
            raise HTTPException(status_code=422,
                                detail=f"Not available to grant: {', '.join(sorted(closed))}.")
        for slug in wanted:
            grant(db, user=user, product=products[slug], source="admin_granted",
                  reason="Granted when the account was created.", actor=admin,
                  ip=client_ip(request))
    elif payload.grant_access and course_site:
        grant_admin_created(db, user, admin, "accounts console", ip=client_ip(request),
                            site=course_site)
    onboarding: OnboardingResult = "password_set"
    setup_token: str | None = None
    if by_link:
        onboarding, setup_token = _setup_token(db, user)
    db.commit()
    db.refresh(user)
    # Queued only now: emailer.queue() commits in a transaction of its own, and
    # starting one while this request still held an open write would deadlock.
    if setup_token is not None:
        emailer.send_account_ready(to=user.email_display, name=user.full_name or "there",
                                   site=course_site or site, token=setup_token,
                                   base=emailer.page_base(request))
    log.info("account created: user=%s role=%s onboarding=%s", user.id, user.role, onboarding)
    return AdminUserCreated(**_row(db, user).model_dump(), onboarding=onboarding)


@router.get("/users/{user_id}", response_model=AdminUserDetail)
def user_detail(site: str, user_id: int, db: Session = Depends(get_db)) -> AdminUserDetail:
    site = check_site(site)
    user = _get_user(db, user_id)
    if site != EXAM_SITE or not user.can_open(EXAM_SITE):
        return AdminUserDetail(user=_row(db, user), by_topic=[], by_difficulty=[],
                               papers=[], recent=[])

    bank = get_bank()
    answers = {a.question_id: a for a in db.scalars(
        select(Answer).where(Answer.user_id == user.id).order_by(Answer.answered_at))}
    reveals = {r.question_id for r in db.scalars(select(Reveal).where(Reveal.user_id == user.id))}
    solved = {qid for qid, a in answers.items() if a.is_correct} - reveals

    def group(key) -> list[TopicStat]:
        buckets: dict[str, list[int]] = {}
        for q in bank.all():
            b = buckets.setdefault(key(q), [0, 0])
            b[1] += 1
            if q["id"] in solved:
                b[0] += 1
        return [TopicStat(topic=k, solved=v[0], total=v[1]) for k, v in buckets.items()]

    by_topic = sorted(group(lambda q: q["topic"]),
                      key=lambda s: (-(s.solved / s.total if s.total else 0), -s.total))
    by_difficulty = sorted(group(lambda q: q["difficulty"]),
                           key=lambda s: BAND_RANK.get(s.topic, 1))

    papers = []
    for p in db.scalars(select(Paper).where(Paper.user_id == user.id)
                        .order_by(Paper.created_at.desc()).limit(20)):
        pa = {a.question_id: a for a in db.scalars(select(Answer).where(Answer.paper_id == p.id))}
        pr = {r.question_id for r in db.scalars(select(Reveal).where(Reveal.paper_id == p.id))}
        papers.append({
            "code": p.code,
            "created_at": as_utc(p.created_at).isoformat(),
            "completed_at": as_utc(p.completed_at).isoformat() if p.completed_at else None,
            "is_active": p.is_active,
            "size": len(p.question_ids),
            "answered": len(pa),
            "unaided": sum(1 for qid, a in pa.items() if a.is_correct and qid not in pr),
            "revealed": len(pr),
        })

    recent = []
    for a in list(answers.values())[-25:][::-1]:
        q = bank.get(a.question_id)
        recent.append({
            "question_id": a.question_id,
            "title": q["title"] if q else f"#{a.question_id}",
            "difficulty": q["difficulty"] if q else "",
            "topic": q["topic"] if q else "",
            "is_correct": a.is_correct,
            "revealed": a.question_id in reveals,
            "answered_at": as_utc(a.answered_at).isoformat(),
        })

    return AdminUserDetail(user=_row(db, user), by_topic=by_topic,
                           by_difficulty=by_difficulty, papers=papers, recent=recent)


@router.patch("/users/{user_id}", response_model=AdminUserRow)
def update_user(site: str, user_id: int, payload: AdminUserUpdate, request: Request,
                admin: User = Depends(require_admin),
                db: Session = Depends(get_db)) -> AdminUserRow:
    site = check_site(site)
    user = _get_user(db, user_id)

    changes: dict[str, object] = {}
    if payload.full_name is not None and payload.full_name.strip() != user.full_name:
        user.full_name = payload.full_name.strip()
        changes["full_name"] = user.full_name

    if payload.email is not None:
        email = str(payload.email).strip().lower()
        if email != user.email:
            clash = _clashing_account(db, email, settings.ACADEMY_SITE, exclude_id=user.id)
            if clash is not None:
                raise _clash_error(clash)
            # The address they sign in with changes, so the old verification no
            # longer says anything about the new one.
            changes["email"] = email
            changes["email_was"] = user.email_display
            user.email = email
            user.email_display = str(payload.email).strip()
            user.email_verified_at = None

    if payload.email_verified is not None:
        verified = user.email_verified_at is not None
        if payload.email_verified != verified:
            user.email_verified_at = utcnow() if payload.email_verified else None
            changes["email_verified"] = payload.email_verified

    if payload.admin_note is not None and payload.admin_note.strip() != user.admin_note:
        user.admin_note = payload.admin_note.strip()
        # The note itself is not copied into the log; that it changed is enough.
        changes["admin_note"] = "set" if user.admin_note else "cleared"

    if payload.approval_status is not None and payload.approval_status != user.approval_status:
        # Suspending an account is what closes the door on a student who should
        # not be studying for now; reinstating it opens the door again and
        # their courses, progress and exam history are exactly as they were,
        # because nothing was removed to begin with.
        if user.id == admin.id:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                                detail="You cannot change your own account's status.")
        if user.is_admin:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=(
                "An administrator's access comes from their role, not from this status. "
                "Change the role instead if that is what you mean."))
        was = user.approval_status
        user.approval_status = payload.approval_status
        user.approval_decided_at = utcnow()
        user.approval_decided_by = admin.email_display
        if payload.approval_note is not None:
            user.approval_note = payload.approval_note.strip()
        changes["status"] = {"from": was, "to": payload.approval_status}

    if payload.role is not None and payload.role != user.role:
        if user.id == admin.id:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                                detail="You cannot change your own role.")
        if user.role == "admin" and _active_admin_count(db, exclude_id=user.id) == 0:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                                detail="That is the last active administrator.")
        # Every account is academy-wide, so a change of role never moves it; a
        # learner's courses are enrollments, granted from their page.
        target = settings.ACADEMY_SITE
        clash = _clashing_account(db, user.email, target, exclude_id=user.id)
        if clash is not None:
            raise _clash_error(clash)
        user.role = payload.role
        user.site = target
        changes["role"] = user.role
        changes["site"] = user.site

    if payload.is_active is not None and payload.is_active != user.is_active:
        if user.id == admin.id:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                                detail="You cannot deactivate your own account.")
        if (not payload.is_active and user.role == "admin"
                and _active_admin_count(db, exclude_id=user.id) == 0):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                                detail="That is the last active administrator.")
        user.is_active = payload.is_active
        changes["is_active"] = user.is_active
        if not user.is_active:
            for t in db.scalars(select(RefreshToken).where(
                    RefreshToken.user_id == user.id, RefreshToken.revoked_at.is_(None))):
                t.revoked_at = utcnow()

    if payload.must_change_password is not None:
        user.must_change_password = payload.must_change_password
        changes["must_change_password"] = user.must_change_password

    if changes:
        record_audit(db, actor=admin, action="user.updated", target_email=user.email_display,
                     detail=changes, ip=client_ip(request), site=_audit_site(site, user))
    db.commit()
    db.refresh(user)
    return _row(db, user)


@router.post("/users/{user_id}/password", response_model=AdminUserRow)
def reset_password(site: str, user_id: int, payload: AdminPasswordReset, request: Request,
                   admin: User = Depends(require_admin),
                   db: Session = Depends(get_db)) -> AdminUserRow:
    site = check_site(site)
    user = _get_user(db, user_id)
    problems = password_problems(payload.new_password)
    if problems:
        raise HTTPException(status_code=422,
                            detail="Password " + "; ".join(problems) + ".")

    user.password_hash = hash_password(payload.new_password)
    user.must_change_password = payload.must_change_password
    user.failed_attempts = 0
    user.locked_until = None
    for t in db.scalars(select(RefreshToken).where(
            RefreshToken.user_id == user.id, RefreshToken.revoked_at.is_(None))):
        t.revoked_at = utcnow()

    record_audit(db, actor=admin, action="user.password_reset",
                 target_email=user.email_display, ip=client_ip(request),
                 site=_audit_site(site, user))
    db.commit()
    db.refresh(user)
    return _row(db, user)


@router.post("/users/{user_id}/setup-link", response_model=AdminUserCreated)
def send_setup_link(site: str, user_id: int, request: Request,
                    admin: User = Depends(require_admin),
                    db: Session = Depends(get_db)) -> AdminUserCreated:
    """Send the student another single-use link for choosing their password.

    For the ordinary cases: the first link expired before they opened it, or
    they have forgotten their password and would rather the teacher sent a new
    link than use the reset page themselves.

    The reply says where the message actually went. It never contains the link:
    that belongs in the student's inbox and nowhere else. If email cannot be
    delivered, set a password with /users/{id}/password and pass it on instead.
    """
    site = check_site(site)
    user = _get_user(db, user_id)
    onboarding, token = _setup_token(db, user)
    if token is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="This server cannot send email, so no link could be sent. Set a password "
                   "for the account instead and pass it on yourself.")
    record_audit(db, actor=admin, action="user.setup_link_sent",
                 target_email=user.email_display, ip=client_ip(request),
                 site=_audit_site(site, user))
    db.commit()
    db.refresh(user)
    emailer.send_account_ready(to=user.email_display, name=user.full_name or "there",
                               site=_audit_site(site, user), token=token,
                               base=emailer.page_base(request))
    log.info("setup link sent: user=%s by=%s", user.id, admin.id)
    return AdminUserCreated(**_row(db, user).model_dump(), onboarding=onboarding)


@router.post("/users/{user_id}/unlock", response_model=AdminUserRow)
def unlock_user(site: str, user_id: int, request: Request, admin: User = Depends(require_admin),
                db: Session = Depends(get_db)) -> AdminUserRow:
    site = check_site(site)
    user = _get_user(db, user_id)
    user.failed_attempts = 0
    user.locked_until = None
    record_audit(db, actor=admin, action="user.unlocked", target_email=user.email_display,
                 ip=client_ip(request), site=_audit_site(site, user))
    db.commit()
    db.refresh(user)
    return _row(db, user)


@router.post("/users/{user_id}/reset-progress", response_model=AdminUserRow)
def reset_progress(site: str, user_id: int, request: Request,
                   admin: User = Depends(require_admin),
                   db: Session = Depends(get_db)) -> AdminUserRow:
    """Wipe every Exam Hall paper and answer for one student, keeping the account."""
    site = check_site(site)
    _require_exam_site(site)
    user = _get_user(db, user_id)
    if not user.can_open(EXAM_SITE):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="That account is not on AIGoPath.")
    for p in db.scalars(select(Paper).where(Paper.user_id == user.id)):
        db.delete(p)                      # cascades to answers and reveals
    record_audit(db, actor=admin, action="user.progress_reset",
                 target_email=user.email_display, ip=client_ip(request),
                 site=_audit_site(site, user))
    db.commit()
    db.refresh(user)
    return _row(db, user)


@router.delete("/users/{user_id}", status_code=status.HTTP_204_NO_CONTENT,
               response_model=None)
def delete_user(site: str, user_id: int, request: Request, admin: User = Depends(require_admin),
                db: Session = Depends(get_db)) -> None:
    site = check_site(site)
    user = _get_user(db, user_id)
    if user.id == admin.id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="You cannot delete your own account.")
    if user.role == "admin" and _active_admin_count(db, exclude_id=user.id) == 0:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="That is the last active administrator.")
    email, filed_under = user.email_display, _audit_site(site, user)
    db.delete(user)
    record_audit(db, actor=admin, action="user.deleted", target_email=email,
                 ip=client_ip(request), site=filed_under)
    db.commit()


@router.get("/audit", response_model=list[AuditRow])
def audit(site: str, limit: int = Query(default=100, ge=1, le=500),
          db: Session = Depends(get_db)) -> list[AuditRow]:
    check_site(site)
    # Academy-wide, like the administrators reading it; each row names its site.
    rows = db.scalars(select(AuditLog)
                      .order_by(AuditLog.created_at.desc()).limit(limit)).all()
    return [AuditRow(id=r.id, site=r.site, actor_email=r.actor_email, action=r.action,
                     target_email=r.target_email, detail=r.detail or {},
                     created_at=r.created_at) for r in rows]
