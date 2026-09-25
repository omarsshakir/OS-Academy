# -*- coding: utf-8 -*-
"""Course access: who may open a paid site, and the record of every change.

An account is academy-wide (one per person); a course is opened by an
enrollment, and a learner holds as many enrollments as courses they take.
The rule, in one place (has_course_access), used by every gate:

  * an administrator opens every site, as before;
  * a learner opens a site when they hold an ACTIVE enrollment in a product
    that opens it;
  * an enrollment granted by a purchase counts only in the payment
    environment it was bought in, so a TEST payment can never open a course
    on a server taking production payments.

The gates that use it: the page guard (pages, code chunks and data files),
the language examinations' API, the AIGoPath Exam Hall's API, and the
account data the browser receives (has_course_access), which only decides
what the learner is shown.

grant() and revoke() are the only ways an enrollment changes. Both write the
commerce ledger (append-only) and the audit log.
"""
from __future__ import annotations

from typing import Optional

from sqlalchemy import func, or_, select
from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy.dialects.sqlite import insert as sqlite_insert
from sqlalchemy.orm import Session

from .config import settings
from .deps import record_audit
from .models import (
    CommerceEvent, Course, CourseEnrollment, Product, ProductCourse, User, utcnow,
)


def products_for_site(db: Session, site: str) -> list[Product]:
    return list(db.scalars(select(Product).where(Product.site == site)
                           .order_by(Product.sort_order, Product.id)))


def product_for_site(db: Session, site: str) -> Optional[Product]:
    """The product that opens the whole of a site: its widest one.

    A site used to sell exactly one product, so "the site's product" was
    unambiguous. /programming now sells seven — six individual courses and the
    Technology Complete Bundle — and the one that opens the site entire is the
    bundle. Widest wins, ties broken by sort order, so this keeps answering
    what it always answered: for a language site, its single product; for
    technology, the bundle.

    Callers wanting one particular course ask for that course's product by
    slug instead.
    """
    rows = [p for p in products_for_site(db, site) if p.status == "active" and p.published]
    if not rows:
        rows = products_for_site(db, site)
    if not rows:
        return None
    breadth = dict(db.execute(
        select(ProductCourse.product_id, func.count(ProductCourse.course_id))
        .where(ProductCourse.product_id.in_([p.id for p in rows]))
        .group_by(ProductCourse.product_id)).all())
    return max(rows, key=lambda p: (breadth.get(p.id, 0), -p.sort_order))


def _counts_here() -> object:
    """An enrollment from the other payment environment opens nothing here."""
    return or_(CourseEnrollment.source != "purchase",
               CourseEnrollment.environment == settings.PAYMENT_ENVIRONMENT)


def active_enrollment(db: Session, user: User, site: str) -> Optional[CourseEnrollment]:
    """Any active enrollment of this learner in a product belonging to a site."""
    return db.scalar(
        select(CourseEnrollment).join(Product, Product.id == CourseEnrollment.product_id)
        .where(CourseEnrollment.user_id == user.id, CourseEnrollment.status == "active",
               Product.site == site, _counts_here())
        .order_by(CourseEnrollment.enrolled_at).limit(1))


def courses_for_user(db: Session, user: User) -> set[str]:
    """Every course slug this learner's active enrollments open.

    One query, through the join that defines a bundle: an enrollment in an
    individual product yields its one course, an enrollment in the Technology
    Complete Bundle yields all six, and an administrator's grant behaves like
    whichever product was granted. Nothing here knows which is which.

    An administrator opens everything, as they always have.
    """
    if user.is_admin:
        return {slug for (slug,) in db.execute(select(Course.slug))}
    rows = db.execute(
        select(Course.slug)
        .select_from(CourseEnrollment)
        .join(ProductCourse, ProductCourse.product_id == CourseEnrollment.product_id)
        .join(Course, Course.id == ProductCourse.course_id)
        .where(CourseEnrollment.user_id == user.id, CourseEnrollment.status == "active",
               _counts_here())
    )
    return {slug for (slug,) in rows}


def courses_of_product(db: Session, product: Product) -> list[str]:
    """The course slugs a product opens: one for an individual course, six for
    the Technology Complete Bundle.

    The same join that decides access, asked the other way round. Checkout uses
    it to tell a purchase that would grant something new from one that would
    grant nothing.
    """
    return [slug for (slug,) in db.execute(
        select(Course.slug)
        .join(ProductCourse, ProductCourse.course_id == Course.id)
        .where(ProductCourse.product_id == product.id)
        .order_by(Course.sort_order, Course.id))]


def has_course_access(db: Session, user: User, course: str) -> bool:
    """THE access rule. Whether this learner may open one named course.

    `course` is a course slug (python-programming, learn-turkish). Everything
    that guards content asks this: the page guard, the examination APIs, the
    progress API and the account payload. There is no second rule anywhere,
    and the server is the only place it is evaluated.
    """
    if user.is_admin:
        return True
    return db.scalar(
        select(CourseEnrollment.id)
        .join(ProductCourse, ProductCourse.product_id == CourseEnrollment.product_id)
        .join(Course, Course.id == ProductCourse.course_id)
        .where(CourseEnrollment.user_id == user.id, CourseEnrollment.status == "active",
               Course.slug == course, _counts_here())
        .limit(1)) is not None


def has_site_access(db: Session, user: User, site: str) -> bool:
    """Whether the learner may enter a learning environment at all.

    True when they hold ANY course of that site. It opens the site's shell and
    its course-selection page; which course inside it they may open is
    has_course_access, and the page guard checks both.
    """
    if user.is_admin:
        return True
    return db.scalar(
        select(CourseEnrollment.id)
        .join(ProductCourse, ProductCourse.product_id == CourseEnrollment.product_id)
        .join(Course, Course.id == ProductCourse.course_id)
        .where(CourseEnrollment.user_id == user.id, CourseEnrollment.status == "active",
               Course.site == site, _counts_here())
        .limit(1)) is not None


def course_for_segment(db: Session, site: str, segment: str) -> Optional[Course]:
    """The course that owns a URL segment or an asset-chunk name on a site.

    /programming/cyber-security and assets/programming/cyber-security-<hash>.js
    both belong to Cybersecurity. Courses declare their own segments (see the
    model), so a new course is a row rather than an edit here.

    None means the segment belongs to no course in particular — the site's
    shell, its course-selection page, a shared chunk — and site access decides.
    """
    if not segment:
        return None
    for course in db.scalars(select(Course).where(Course.site == site)):
        if segment in (course.segments or []):
            return course
    return None


def record_event(db: Session, *, kind: str, actor: Optional[User] = None,
                 actor_label: str = "", user_id: Optional[int] = None,
                 product_id: Optional[int] = None, purchase_id: Optional[int] = None,
                 payment_id: Optional[int] = None, enrollment_id: Optional[int] = None,
                 review_id: Optional[int] = None, previous_state: str = "", new_state: str = "",
                 reason: str = "", detail: Optional[dict] = None, environment: str = "") -> None:
    """One line in the append-only commercial ledger. The caller commits."""
    db.add(CommerceEvent(
        kind=kind, environment=environment, created_at=utcnow(),
        actor_id=actor.id if actor else None,
        actor_email=actor.email_display if actor else actor_label,
        user_id=user_id, product_id=product_id, purchase_id=purchase_id, payment_id=payment_id,
        enrollment_id=enrollment_id, review_id=review_id, previous_state=previous_state,
        new_state=new_state, reason=reason, detail=detail or {}))


def _insert(db: Session):
    return pg_insert if db.get_bind().dialect.name == "postgresql" else sqlite_insert


def grant(db: Session, *, user: User, product: Product, source: str, reason: str,
          actor: Optional[User] = None, actor_label: str = "", purchase_id: Optional[int] = None,
          environment: Optional[str] = None, ip: str = "") -> tuple[CourseEnrollment, bool]:
    """Give a learner access to a product. Returns (enrollment, changed).

    Idempotent and race-safe: the row is created with INSERT … ON CONFLICT DO
    NOTHING on (learner, product), so two grants arriving together — a
    payment confirming while an administrator grants access — leave one
    enrollment. An enrollment that is already active is left as it is (its
    original source stands); a revoked one is reactivated. The caller commits.
    """
    if source not in ("purchase", "admin_granted"):
        raise ValueError(f"unknown enrollment source {source!r}")
    now = utcnow()
    created = db.execute(_insert(db)(CourseEnrollment).values(
        user_id=user.id, product_id=product.id, purchase_id=purchase_id, source=source,
        environment=environment if source == "purchase" else None, status="revoked",
        reason="", granted_by_id=actor.id if actor else None, enrolled_at=now,
        updated_at=now).on_conflict_do_nothing(
            index_elements=["user_id", "product_id"])).rowcount == 1
    row = db.scalar(select(CourseEnrollment).where(CourseEnrollment.user_id == user.id,
                                                   CourseEnrollment.product_id == product.id)
                    .execution_options(populate_existing=True))
    # A purchase-granted enrollment from the other payment environment does
    # not open anything here, so it is replaced like a revoked one.
    counts_here = row.source != "purchase" or row.environment == settings.PAYMENT_ENVIRONMENT
    if row.status == "active" and counts_here:
        return row, False

    previous = "" if created else (row.status if counts_here else f"{row.status}:{row.environment}")
    # Access given back after it was withdrawn is recorded as a restoration,
    # so the ledger and the audit log tell it apart from a first grant.
    kind = "enrollment.restored" if previous == "revoked" else "enrollment.granted"
    row.status = "active"
    row.source = source
    row.environment = environment if source == "purchase" else None
    row.purchase_id = purchase_id
    row.reason = reason
    row.granted_by_id = actor.id if actor else None
    row.enrolled_at = now
    row.revoked_at = None
    row.updated_at = now
    db.flush()
    record_event(db, kind=kind, actor=actor, actor_label=actor_label,
                 user_id=user.id, product_id=product.id, purchase_id=purchase_id,
                 enrollment_id=row.id, previous_state=previous, new_state="active",
                 reason=reason, environment=environment or "",
                 detail={"source": source, "site": product.site})
    record_audit(db, actor=actor, action=kind, site=product.site,
                 target_email=user.email_display, ip=ip,
                 detail={"product": product.slug, "source": source, "reason": reason,
                         "purchase_id": purchase_id})
    return row, True


def revoke(db: Session, *, enrollment: CourseEnrollment, actor: Optional[User], reason: str,
           actor_label: str = "", ip: str = "") -> bool:
    """End a learner's access. The caller commits. False if it was not active."""
    if enrollment.status != "active":
        return False
    user = db.get(User, enrollment.user_id)
    product = db.get(Product, enrollment.product_id)
    enrollment.status = "revoked"
    enrollment.revoked_at = utcnow()
    enrollment.updated_at = utcnow()
    record_event(db, kind="enrollment.revoked", actor=actor, actor_label=actor_label,
                 user_id=enrollment.user_id, product_id=enrollment.product_id,
                 purchase_id=enrollment.purchase_id, enrollment_id=enrollment.id,
                 previous_state="active", new_state="revoked", reason=reason,
                 environment=enrollment.environment or "")
    record_audit(db, actor=actor, action="enrollment.revoked", site=product.site if product else None,
                 target_email=user.email_display if user else "", ip=ip,
                 detail={"product": product.slug if product else None, "reason": reason})
    return True


def grant_admin_created(db: Session, user: User, actor: Optional[User], via: str,
                        ip: str = "", site: Optional[str] = None) -> None:
    """An account an administrator creates opens the course it was made for.

    `site` names that course. An account left on one site by migration 0005
    opens its own site when none is named, as site accounts always did.
    """
    site = site or (user.site if user.site in settings.SITES else None)
    if user.is_admin or site not in settings.SITES:
        return
    product = product_for_site(db, site)
    if product is None:
        return
    grant(db, user=user, product=product, source="admin_granted",
          reason=f"Account created by an administrator ({via}).", actor=actor,
          actor_label=via, ip=ip)
