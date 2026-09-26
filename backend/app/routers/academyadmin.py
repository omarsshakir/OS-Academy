# -*- coding: utf-8 -*-
"""The academy's administration: people, courses and enrollments.

Accounts are academy-wide (one per person) and a course opens through an
enrollment, so this is the operational view an administrator needs: who has an
account, which courses each person holds and how they came to hold them, and
who holds each course.

Read-only. Granting and withdrawing a course go through the enrollment routes
in commerceadmin.py, which rate-limit, record the ledger and the audit log, and
email the learner; this router only reads, so it cannot become a second way to
change access.

Lists are paginated on the server and every page resolves its related rows
(learners, courses, purchases, the granting administrator) with one query per
table, never one per row: a page costs the same with ten learners or ten
thousand.

Nothing here returns a password hash, a session, a token or a payment
secret. The learner-facing rule — only ever your own records — lives in
commerce.py, whose routes derive the learner from the session and take no id.
"""
from __future__ import annotations

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import and_, case, func, or_, select
from sqlalchemy.orm import Session

from ..config import settings
from ..database import get_db
from ..deps import check_site, require_admin
from ..models import AuditLog, CourseEnrollment, PlatformProgress, Product, Purchase, User, utcnow
from ..schemas import as_utc
from .commerce import price_text

router = APIRouter(prefix="/api/{site}/admin/academy", tags=["academy-admin"],
                   dependencies=[Depends(require_admin)])

PER_PAGE = 25
MAX_PER_PAGE = 100
SOURCES = ("purchase", "admin_granted")
ENROLLMENT_STATES = ("active", "revoked")
# How a list of accounts may be ordered. Sorting happens in the database, so
# it orders the whole result, not the page that happens to be on screen.
USER_ORDERS = {
    "newest": (User.created_at.desc(), User.id.desc()),
    "oldest": (User.created_at.asc(), User.id.asc()),
    "name": (func.lower(User.full_name).asc(), User.id.asc()),
    "email": (func.lower(User.email).asc(), User.id.asc()),
    "recent": (User.last_login_at.desc().nulls_last(), User.id.desc()),
    "quiet": (User.last_login_at.asc().nulls_first(), User.id.asc()),
}


def _iso(value):
    value = as_utc(value)
    return value.isoformat() if value else None


def _counts_here():
    """A purchase made in the other payment environment opens nothing here
    (enrollment.active_enrollment); the same rule, as SQL."""
    return or_(CourseEnrollment.source != "purchase",
               CourseEnrollment.environment == settings.PAYMENT_ENVIRONMENT)


def _active():
    return and_(CourseEnrollment.status == "active", _counts_here())


def _state():
    """active, revoked, or other_environment: an active enrollment bought with
    the other payment environment's money, which opens nothing here."""
    return case((_active(), "active"), (CourseEnrollment.status == "revoked", "revoked"),
                else_="other_environment")


def _like(text: str) -> str:
    """A LIKE pattern for free text, with the wildcards in it taken literally."""
    escaped = text.strip().lower().replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
    return f"%{escaped}%"


def _page(page: int, per_page: int) -> tuple[int, int]:
    per_page = max(1, min(per_page, MAX_PER_PAGE))
    return max(1, page), per_page


def _search_users(stmt, q: Optional[str]):
    if q and q.strip():
        pattern = _like(q)
        stmt = stmt.where(or_(func.lower(User.email).like(pattern, escape="\\"),
                              func.lower(User.full_name).like(pattern, escape="\\")))
    return stmt


def _product_out(product: Product) -> dict:
    return {"slug": product.slug, "site": product.site, "title": product.title,
            "price_usd": price_text(product.price_cents), "currency": product.currency,
            "status": product.status, "published": product.published,
            "available": product.status == "active" and product.published}


def _user_brief(user: User) -> dict:
    return {"id": user.id, "name": user.full_name, "email": user.email_display,
            "role": user.role, "is_active": user.is_active}


def _enrollment_rows(db: Session, rows: list[CourseEnrollment]) -> list[dict]:
    """Enrollments with their learner, course, purchase and granting admin —
    one query per table for the whole list."""
    def by_id(model, ids):
        ids = {i for i in ids if i}
        return {row.id: row for row in db.scalars(select(model).where(model.id.in_(ids)))} if ids else {}

    users = by_id(User, [r.user_id for r in rows] + [r.granted_by_id for r in rows])
    products = by_id(Product, [r.product_id for r in rows])
    purchases = by_id(Purchase, [r.purchase_id for r in rows])
    out = []
    for row in rows:
        user = users.get(row.user_id)
        product = products.get(row.product_id)
        purchase = purchases.get(row.purchase_id)
        granter = users.get(row.granted_by_id)
        counts = row.source != "purchase" or row.environment == settings.PAYMENT_ENVIRONMENT
        out.append({
            "id": row.id, "status": row.status, "source": row.source,
            "counts_here": counts, "environment": row.environment, "reason": row.reason,
            "user": _user_brief(user) if user else None,
            "course": _product_out(product) if product else None,
            "purchase": {"id": purchase.public_id, "status": purchase.status,
                         "price_usd": price_text(purchase.price_cents)} if purchase else None,
            "granted_by": granter.email_display if granter else None,
            "enrolled_at": _iso(row.enrolled_at), "revoked_at": _iso(row.revoked_at),
            "updated_at": _iso(row.updated_at),
        })
    return out


# --------------------------------------------------------------------------
# summary
# --------------------------------------------------------------------------
@router.get("/summary")
def summary(site: str, db: Session = Depends(get_db)) -> dict:
    """The dashboard's figures. Every number is a count of real rows."""
    check_site(site)
    learners = db.scalar(select(func.count(User.id)).where(User.role != "admin")) or 0
    active_learners = db.scalar(select(func.count(User.id)).where(
        User.role != "admin", User.is_active.is_(True))) or 0
    admins = db.scalar(select(func.count(User.id)).where(User.role == "admin")) or 0
    enrolled = db.scalar(select(func.count(func.distinct(CourseEnrollment.user_id)))
                         .where(_active())) or 0
    by_state = dict(db.execute(
        select(case((_active(), "active"), else_="inactive"), func.count(CourseEnrollment.id))
        .group_by(case((_active(), "active"), else_="inactive"))).all())
    by_source = dict(db.execute(
        select(CourseEnrollment.source, func.count(CourseEnrollment.id)).where(_active())
        .group_by(CourseEnrollment.source)).all())
    courses = db.scalar(select(func.count(Product.id))) or 0
    on_sale = db.scalar(select(func.count(Product.id)).where(
        Product.status == "active", Product.published.is_(True))) or 0
    recent = list(db.scalars(select(CourseEnrollment)
                             .order_by(CourseEnrollment.updated_at.desc(), CourseEnrollment.id.desc())
                             .limit(8)))
    return {
        "learners": learners, "active_learners": active_learners, "admins": admins,
        "learners_with_a_course": enrolled,
        "active_enrollments": by_state.get("active", 0),
        "inactive_enrollments": by_state.get("inactive", 0),
        "active_by_source": {source: by_source.get(source, 0) for source in SOURCES},
        "courses": courses, "courses_on_sale": on_sale,
        "recent": _enrollment_rows(db, recent),
        "generated_at": _iso(utcnow()),
    }


# --------------------------------------------------------------------------
# people
# --------------------------------------------------------------------------
@router.get("/users")
def list_users(site: str, q: Optional[str] = Query(default=None, max_length=120),
               status_: str = Query(default="all", alias="status",
                                    pattern="^(all|active|inactive|locked)$"),
               role: str = Query(default="all", pattern="^(all|student|admin)$"),
               course: Optional[str] = Query(default=None, max_length=64),
               sort: str = Query(default="newest",
                                 pattern="^(newest|oldest|name|email|recent|quiet)$"),
               page: int = Query(default=1, ge=1), per_page: int = Query(default=PER_PAGE, ge=1),
               db: Session = Depends(get_db)) -> dict:
    check_site(site)
    page, per_page = _page(page, per_page)
    stmt = _search_users(select(User), q)
    if status_ == "active":
        stmt = stmt.where(User.is_active.is_(True))
    elif status_ == "inactive":
        stmt = stmt.where(User.is_active.is_(False))
    elif status_ == "locked":
        # Few accounts are ever locked; the model's own rule decides which still are,
        # rather than a timestamp comparison each database stores differently.
        locked = [u.id for u in db.scalars(select(User).where(User.locked_until.is_not(None)))
                  if u.is_locked]
        stmt = stmt.where(User.id.in_(locked))
    if role != "all":
        stmt = stmt.where(User.role == role)
    if course:
        stmt = stmt.where(User.id.in_(
            select(CourseEnrollment.user_id).join(Product, Product.id == CourseEnrollment.product_id)
            .where(Product.slug == course, _active())))

    total = db.scalar(select(func.count()).select_from(stmt.subquery())) or 0
    users = list(db.scalars(stmt.order_by(*USER_ORDERS[sort])
                            .offset((page - 1) * per_page).limit(per_page)))
    ids = [u.id for u in users]
    held: dict[int, list[str]] = {uid: [] for uid in ids}
    if ids:
        for uid, slug in db.execute(
                select(CourseEnrollment.user_id, Product.slug)
                .join(Product, Product.id == CourseEnrollment.product_id)
                .where(CourseEnrollment.user_id.in_(ids), _active())
                .order_by(Product.sort_order)):
            held[uid].append(slug)
    return {
        "items": [{
            "id": u.id, "name": u.full_name, "email": u.email_display, "role": u.role,
            "is_active": u.is_active, "is_locked": u.is_locked,
            "email_verified": u.email_verified_at is not None,
            "created_at": _iso(u.created_at), "last_login_at": _iso(u.last_login_at),
            "courses": held[u.id], "course_count": len(held[u.id]),
            "has_note": bool(u.admin_note),
        } for u in users],
        "total": total, "page": page, "per_page": per_page, "sort": sort,
    }


@router.get("/users/{user_id}")
def user_detail(site: str, user_id: int, db: Session = Depends(get_db)) -> dict:
    check_site(site)
    user = db.get(User, user_id)
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such user.")
    enrollments = list(db.scalars(select(CourseEnrollment).where(CourseEnrollment.user_id == user.id)
                                  .order_by(CourseEnrollment.enrolled_at)))
    progress = list(db.scalars(select(PlatformProgress).where(PlatformProgress.user_id == user.id)
                               .order_by(PlatformProgress.platform)))
    purchases = list(db.scalars(select(Purchase).where(Purchase.user_id == user.id)
                                .order_by(Purchase.created_at.desc()).limit(20)))
    return {
        "account": {
            "id": user.id, "name": user.full_name, "email": user.email_display,
            "role": user.role, "is_active": user.is_active, "is_locked": user.is_locked,
            "email_verified_at": _iso(user.email_verified_at),
            "signup_source": user.signup_source, "must_change_password": user.must_change_password,
            "admin_note": user.admin_note,
            "created_at": _iso(user.created_at), "last_login_at": _iso(user.last_login_at),
            # A site name here means migration 0005 left the account on one site.
            "academy_wide": user.is_global,
        },
        "enrollments": _enrollment_rows(db, enrollments),
        "progress": [{"platform": row.platform, "revision": row.revision,
                      "updated_at": _iso(row.updated_at), "size_bytes": row.size_bytes}
                     for row in progress],
        "purchases": [{"id": row.public_id, "course": row.product_title, "status": row.status,
                       "price_usd": price_text(row.price_cents), "environment": row.environment,
                       "created_at": _iso(row.created_at), "confirmed_at": _iso(row.confirmed_at)}
                      for row in purchases],
        # Where each instalment plan has got to, so an administrator can see
        # why somebody who has paid is not enrolled yet — and how much is left.
        "installment_plans": _installment_rows(db, user),
        "history": _audit_rows(db, select(AuditLog).where(or_(
            AuditLog.target_email == user.email_display, AuditLog.actor_id == user.id))
            .order_by(AuditLog.created_at.desc(), AuditLog.id.desc()).limit(25)),
    }


def _installment_rows(db: Session, user: User) -> list[dict]:
    """Each plan this learner has, and exactly how much of it is verified.

    Read from the settled charges rather than from a running total, so the
    figures cannot drift from the payments that produced them.
    """
    from ..models import InstallmentPlan
    from ..payments import installments as plans

    rows = []
    for plan in db.scalars(select(InstallmentPlan)
                           .where(InstallmentPlan.user_id == user.id)
                           .order_by(InstallmentPlan.started_at)):
        product = db.get(Product, plan.product_id)
        state = plans.state(db, plan)
        enrolled = db.scalar(select(CourseEnrollment.status).where(
            CourseEnrollment.user_id == user.id,
            CourseEnrollment.product_id == plan.product_id))
        rows.append({
            "product": product.slug if product else "",
            "product_title": product.title if product else "",
            "installment_usd": price_text(plan.installment_cents),
            "installments_paid": state["installments_paid"],
            "installments_required": state["installments_required"],
            "paid_usd": price_text(state["paid_cents"]),
            "total_usd": price_text(state["total_cents"]),
            "remaining_usd": price_text(state["remaining_cents"]),
            "next_installment": state["next_installment"],
            "next_due_at": state["next_due_at"],
            "complete": state["complete"],
            "status": state["status"],
            # What the plan has actually opened, which is nothing until it is
            # paid off: the two must agree, and an administrator can see that.
            "access": enrolled or "none",
            "charges": [{"number": charge.installment_number,
                         "amount_usd": price_text(charge.amount_cents),
                         "due_at": _iso(charge.due_at),
                         "purchase": (db.get(Purchase, charge.purchase_id).public_id
                                      if db.get(Purchase, charge.purchase_id) else ""),
                         "verified_at": _iso(charge.created_at)}
                        for charge in plans.charges(db, plan)],
        })
    return rows


# --------------------------------------------------------------------------
# the audit trail
# --------------------------------------------------------------------------
def _audit_rows(db: Session, stmt) -> list[dict]:
    """Audit entries as the console shows them. `detail` is what the action
    recorded — never a password, a hash or a token: nothing writes one."""
    return [{"id": row.id, "site": row.site, "action": row.action,
             "actor": row.actor_email or "system", "target": row.target_email,
             "detail": row.detail or {}, "ip": row.ip, "at": _iso(row.created_at)}
            for row in db.scalars(stmt)]


@router.get("/audit")
def audit_trail(site: str, q: Optional[str] = Query(default=None, max_length=120),
                action: Optional[str] = Query(default=None, max_length=64),
                page: int = Query(default=1, ge=1), per_page: int = Query(default=PER_PAGE, ge=1),
                db: Session = Depends(get_db)) -> dict:
    """Who did what, newest first: account changes, grants and revocations."""
    check_site(site)
    page, per_page = _page(page, per_page)
    stmt = select(AuditLog)
    if q and q.strip():
        pattern = _like(q)
        stmt = stmt.where(or_(func.lower(AuditLog.actor_email).like(pattern, escape="\\"),
                              func.lower(AuditLog.target_email).like(pattern, escape="\\")))
    if action:
        stmt = stmt.where(AuditLog.action == action)
    total = db.scalar(select(func.count()).select_from(stmt.subquery())) or 0
    rows = _audit_rows(db, stmt.order_by(AuditLog.created_at.desc(), AuditLog.id.desc())
                       .offset((page - 1) * per_page).limit(per_page))
    actions = sorted(db.scalars(select(AuditLog.action).distinct()))
    return {"items": rows, "total": total, "page": page, "per_page": per_page,
            "actions": actions}


# --------------------------------------------------------------------------
# courses
# --------------------------------------------------------------------------
def _course_counts(db: Session, product_ids: list[int]) -> dict[int, dict]:
    counts = {pid: {"total": 0, "active": 0, "revoked": 0, "other_environment": 0,
                    "purchase": 0, "admin_granted": 0} for pid in product_ids}
    if not product_ids:
        return counts
    rows = db.execute(
        select(CourseEnrollment.product_id, _state(), CourseEnrollment.source,
               func.count(CourseEnrollment.id))
        .where(CourseEnrollment.product_id.in_(product_ids))
        .group_by(CourseEnrollment.product_id, _state(), CourseEnrollment.source))
    for pid, state, source, n in rows:
        slot = counts[pid]
        slot["total"] += n
        slot[state] += n
        if state == "active":
            slot[source] = slot.get(source, 0) + n
    return counts


@router.get("/courses")
def list_courses(site: str, db: Session = Depends(get_db)) -> list[dict]:
    """Every product with its enrollment figures. A product may open several
    learner-facing courses (the technology product opens six); the web app
    shows those courses under it, from its own catalogue."""
    check_site(site)
    products = list(db.scalars(select(Product).order_by(Product.sort_order, Product.id)))
    counts = _course_counts(db, [p.id for p in products])
    return [dict(_product_out(p), enrollments=counts[p.id]) for p in products]


@router.get("/courses/{slug}/enrollments")
def course_enrollments(site: str, slug: str, q: Optional[str] = Query(default=None, max_length=120),
                       status_: Optional[str] = Query(default=None, alias="status",
                                                      pattern="^(active|revoked)$"),
                       source: Optional[str] = Query(default=None, pattern="^(purchase|admin_granted)$"),
                       page: int = Query(default=1, ge=1), per_page: int = Query(default=PER_PAGE, ge=1),
                       db: Session = Depends(get_db)) -> dict:
    check_site(site)
    product = db.scalar(select(Product).where(Product.slug == slug))
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such course.")
    result = _enrollment_page(db, product=product, q=q, status_=status_, source=source,
                              page=page, per_page=per_page)
    result["course"] = dict(_product_out(product),
                            enrollments=_course_counts(db, [product.id])[product.id])
    return result


# --------------------------------------------------------------------------
# enrollments
# --------------------------------------------------------------------------
def _enrollment_page(db: Session, *, product: Optional[Product], q: Optional[str],
                     status_: Optional[str], source: Optional[str], page: int,
                     per_page: int) -> dict:
    page, per_page = _page(page, per_page)
    stmt = select(CourseEnrollment).join(User, User.id == CourseEnrollment.user_id)
    if product is not None:
        stmt = stmt.where(CourseEnrollment.product_id == product.id)
    if status_ == "active":
        stmt = stmt.where(_active())
    elif status_ == "revoked":
        stmt = stmt.where(CourseEnrollment.status == "revoked")
    if source:
        stmt = stmt.where(CourseEnrollment.source == source)
    stmt = _search_users(stmt, q)
    total = db.scalar(select(func.count()).select_from(stmt.subquery())) or 0
    rows = list(db.scalars(stmt.order_by(CourseEnrollment.enrolled_at.desc(), CourseEnrollment.id.desc())
                           .offset((page - 1) * per_page).limit(per_page)))
    return {"items": _enrollment_rows(db, rows), "total": total, "page": page, "per_page": per_page}


@router.get("/enrollments")
def list_enrollments(site: str, q: Optional[str] = Query(default=None, max_length=120),
                     course: Optional[str] = Query(default=None, max_length=64),
                     status_: Optional[str] = Query(default=None, alias="status",
                                                    pattern="^(active|revoked)$"),
                     source: Optional[str] = Query(default=None, pattern="^(purchase|admin_granted)$"),
                     page: int = Query(default=1, ge=1), per_page: int = Query(default=PER_PAGE, ge=1),
                     db: Session = Depends(get_db)) -> dict:
    check_site(site)
    product = None
    if course:
        product = db.scalar(select(Product).where(Product.slug == course))
        if product is None:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such course.")
    return _enrollment_page(db, product=product, q=q, status_=status_, source=source,
                            page=page, per_page=per_page)
