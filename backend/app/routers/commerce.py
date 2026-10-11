# -*- coding: utf-8 -*-
"""Courses for learners: the catalogue, their access, and the waitlist.

  GET    /api/commerce/products              public: the catalogue
  GET    /api/commerce/products/{slug}       public: one product
  GET    /api/commerce/courses               public: every course
  GET    /api/{site}/commerce/access         the signed-in learner's access to the site
  GET    /api/{site}/commerce/enrollments    the learner's courses
  GET    /api/{site}/commerce/waitlist       courses this learner is waiting for
  POST   /api/{site}/commerce/waitlist       join the waitlist for an announced course
  DELETE /api/{site}/commerce/waitlist/{slug}

Access is not sold. A learner reaches a course when an administrator has
approved their account and granted them the course, which is an enrollment --
see enrollment.py for the rule and routers/admin.py for the approval queue.

What this router never does: accept access, enrollment or approval from the
browser. Every protected route above is behind `get_current_user`, which
refuses an account an administrator has not approved.
"""
from __future__ import annotations

import logging
import re
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from ..config import settings
from ..database import get_db
from ..deps import check_site, client_ip, get_current_user
from ..enrollment import (
    _insert, active_enrollment, courses_for_user, has_site_access, product_for_site,
)
from ..models import (
    Course, CourseEnrollment, CourseWaitlist, Product, ProductCourse,
    User, utcnow,
)
from ..ratelimit import per_account
from ..schemas import (
    CourseOut, EnrollmentOut,
    ProductOut,
    SiteAccessOut, WaitlistRequest,
)

log = logging.getLogger("os_academy.commerce")

public = APIRouter(prefix="/api/commerce", tags=["commerce"])
router = APIRouter(prefix="/api/{site}/commerce", tags=["commerce"])

NETWORK_LABELS = {"TRC20": "TRON (TRC-20)", "ERC20": "Ethereum (ERC-20)"}


def price_text(cents: int) -> str:
    # int(): a SUM over PostgreSQL's BIGINT arrives as a Decimal.
    cents = int(cents)
    return f"{cents // 100}.{cents % 100:02d}"


def _course_out(course: Course) -> CourseOut:
    return CourseOut(slug=course.slug, site=course.site, title=course.title,
                     description=course.description, category=course.category,
                     status=course.status,
                     list_price_usd=price_text(course.list_price_cents)
                     if course.list_price_cents else "")


def _product_out(product: Product, courses: Optional[list[Course]] = None) -> ProductOut:
    return ProductOut(
        slug=product.slug, site=product.site, title=product.title,
        description=product.description, language=product.language, level=product.level,
        price_usd=price_text(product.price_cents), currency=product.currency,
        on_sale=product.status == "active" and product.published,
        courses=[_course_out(course) for course in (courses or [])],
        )


def _courses_by_product(db: Session, products: list[Product]) -> dict[int, list[Course]]:
    """The courses each product opens, in one query rather than one per row."""
    if not products:
        return {}
    rows = db.execute(
        select(ProductCourse.product_id, Course)
        .join(Course, Course.id == ProductCourse.course_id)
        .where(ProductCourse.product_id.in_([p.id for p in products]))
        .order_by(Course.sort_order)).all()
    out: dict[int, list[Course]] = {}
    for product_id, course in rows:
        out.setdefault(product_id, []).append(course)
    return out


def _limit(user: User, action: str, limit: int) -> None:
    if limit > 0 and not per_account.hit(f"{action}:{user.id}", limit, 60):
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                            detail="Too many requests. Wait a moment and try again.",
                            headers={"Retry-After": "60"})


# --------------------------------------------------------------------------
# the catalogue (public)
# --------------------------------------------------------------------------
@public.get("/products")
def list_products(db: Session = Depends(get_db)) -> dict:
    products = list(db.scalars(select(Product).where(Product.published.is_(True))
                               .order_by(Product.sort_order, Product.id)))
    by_product = _courses_by_product(db, products)
    return {
        "products": [_product_out(p, by_product.get(p.id)).model_dump() for p in products],
    }


@public.get("/products/{slug}", response_model=ProductOut)
def get_product(slug: str, db: Session = Depends(get_db)) -> ProductOut:
    product = db.scalar(select(Product).where(Product.slug == slug, Product.published.is_(True)))
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such course.")
    return _product_out(product, _courses_by_product(db, [product]).get(product.id))


# --------------------------------------------------------------------------
# the learner's access
# --------------------------------------------------------------------------
@router.get("/access", response_model=SiteAccessOut)
def site_access(site: str, user: User = Depends(get_current_user),
                db: Session = Depends(get_db)) -> SiteAccessOut:
    site = check_site(site)
    enrollment = None if user.is_admin else active_enrollment(db, user, site)
    product = product_for_site(db, site)
    return SiteAccessOut(
        site=site, has_access=has_site_access(db, user, site), is_admin=user.is_admin,
        product=(_product_out(product, _courses_by_product(db, [product]).get(product.id))
                 if product else None),
        enrollment=_enrollment_out(db, enrollment) if enrollment else None)


def _enrollment_out(db: Session, row: CourseEnrollment) -> EnrollmentOut:
    product = db.get(Product, row.product_id)
    # The courses travel with the product: My Learning lists what this
    # enrollment actually opens — one course, or the bundle's six — rather
    # than guessing from the site, which would show all six to somebody who
    # bought one.
    return EnrollmentOut(
        product=_product_out(product, _courses_by_product(db, [product]).get(product.id)),
        source=row.source, status=row.status,
        enrolled_at=row.enrolled_at, purchase_id=None)


@router.get("/enrollments", response_model=list[EnrollmentOut])
def my_enrollments(site: str, user: User = Depends(get_current_user),
                   db: Session = Depends(get_db)) -> list[EnrollmentOut]:
    check_site(site)
    rows = db.scalars(select(CourseEnrollment).where(CourseEnrollment.user_id == user.id)
                      .order_by(CourseEnrollment.enrolled_at))
    return [_enrollment_out(db, row) for row in rows]




# --------------------------------------------------------------------------
# the course catalogue, and the waitlist for the ones not open yet
# --------------------------------------------------------------------------
@public.get("/courses")
def list_courses(db: Session = Depends(get_db)) -> dict:
    """Every course the academy teaches or has announced.

    `status` is the whole of it: 'available' means a product sells it,
    'coming_soon' means it is announced and cannot be bought. The catalogue
    reads this rather than deciding for itself, so opening a course later is
    an UPDATE rather than a release.
    """
    courses = list(db.scalars(select(Course).order_by(Course.sort_order, Course.id)))
    sold_by: dict[int, list[str]] = {}
    for course_id, slug in db.execute(
        select(ProductCourse.course_id, Product.slug)
        .join(Product, Product.id == ProductCourse.product_id)
        .where(Product.published.is_(True))
    ):
        sold_by.setdefault(course_id, []).append(slug)
    return {"courses": [
        {**_course_out(course).model_dump(), "products": sorted(sold_by.get(course.id, []))}
        for course in courses
    ]}


def _course_or_404(db: Session, slug: str) -> Course:
    course = db.scalar(select(Course).where(Course.slug == slug))
    if course is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No such course.")
    return course


@router.get("/waitlist")
def my_waitlist(site: str, user: User = Depends(get_current_user),
                db: Session = Depends(get_db)) -> dict:
    """The courses this account has asked to be told about."""
    check_site(site)
    rows = db.execute(
        select(Course.slug).join(CourseWaitlist, CourseWaitlist.course_id == Course.id)
        .where(CourseWaitlist.user_id == user.id))
    return {"courses": sorted(slug for (slug,) in rows)}


@router.post("/waitlist", status_code=status.HTTP_201_CREATED)
def join_waitlist(site: str, payload: WaitlistRequest,
                  user: User = Depends(get_current_user),
                  db: Session = Depends(get_db)) -> dict:
    """Ask to be told when a course opens.

    Interest, not a purchase: no money, no entitlement, no promised date. It is
    refused for a course that is already on sale, because that course does not
    need a waitlist — it needs a checkout.

    Asking twice is asking once (ON CONFLICT DO NOTHING against the unique
    index), so a double-tapped button cannot create two rows.
    """
    check_site(site)
    _limit(user, "waitlist", 20)
    course = _course_or_404(db, payload.course)
    if course.status != "coming_soon":
        raise HTTPException(status_code=status.HTTP_409_CONFLICT,
                            detail="This course is already open. You can enroll in it now.")
    db.execute(_insert(db)(CourseWaitlist)
               .values(user_id=user.id, course_id=course.id, created_at=utcnow())
               .on_conflict_do_nothing(index_elements=["user_id", "course_id"]))
    db.commit()
    return {"course": course.slug, "waiting": True}


@router.delete("/waitlist/{slug}", status_code=status.HTTP_204_NO_CONTENT, response_model=None)
def leave_waitlist(site: str, slug: str, user: User = Depends(get_current_user),
                   db: Session = Depends(get_db)) -> None:
    check_site(site)
    course = _course_or_404(db, slug)
    db.execute(delete(CourseWaitlist).where(CourseWaitlist.user_id == user.id,
                                            CourseWaitlist.course_id == course.id))
    db.commit()


def product_by_slug(db: Session, slug: str) -> Optional[Product]:
    return db.scalar(select(Product).where(Product.slug == slug))
