# -*- coding: utf-8 -*-
"""The OS Academy server: the account API and the built web application.

The site is served by this app rather than a separate file server, so the
pages and the API share an origin. That removes CORS from the picture
entirely and lets the refresh token live in a same-site httpOnly cookie,
which is the shape that is actually hard to steal.

The web application is built by Vite into dist/. Files that exist there are
served as they are; every other page URL (/programming/python-basics,
/turkish/levels/a1, …) is answered with dist/index.html and routed in the
browser. The page guard (pageguard.py) runs in front of both.
"""
from __future__ import annotations

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from starlette.exceptions import HTTPException as StarletteHTTPException

from .config import settings
from .database import create_all
from .pageguard import PRIVATE_FILES, is_page, page_guard
from .questions import get_bank
from .routers import admin, auth, exam, examadmin, exams, progress

log = logging.getLogger("os_academy")


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_all()
    bank = get_bank()
    log.info("OS Academy API ready — %d Exam Hall questions, %d per paper",
             len(bank), settings.PAPER_SIZE)
    _log_exam_banks()
    if getattr(settings, "_ephemeral_key", False):
        log.warning(
            "ALGOPATH_SECRET_KEY is not set: using a random key for this run, "
            "so everyone is signed out when the server restarts.")
    if settings.SERVE_STATIC and not (settings.STATIC_ROOT / "index.html").exists():
        log.warning("The web application has not been built (%s is missing). "
                    "Run `npm run build`; the API works without it.",
                    settings.STATIC_ROOT / "index.html")
    yield


def _log_exam_banks() -> None:
    """Report each language bank at startup, so a half-seeded bank is visible.

    Read-only and failure-tolerant: a missing table on a database that has not
    been migrated yet must not stop the server booting.
    """
    from sqlalchemy import func, select

    from .database import SessionLocal
    from .models import ExamQuestion

    try:
        with SessionLocal() as db:
            rows = db.execute(
                select(ExamQuestion.site, func.count(ExamQuestion.id))
                .where(ExamQuestion.is_active.is_(True))
                .group_by(ExamQuestion.site)
            ).all()
    except Exception:  # noqa: BLE001 — never block startup on a report
        log.warning("Language exam banks could not be read.")
        return

    counts = {site: total for site, total in rows}
    wanted = settings.EXAM_BANK_TARGET * len(settings.EXAM_LEVELS)
    for site in settings.EXAM_SITES:
        have = counts.get(site, 0)
        log.info("  %-8s exam bank: %d / %d questions%s", site, have, wanted,
                 "" if have >= wanted else "  — run `python backend/seed_exams.py`")


app = FastAPI(
    title="OS Academy API",
    version="2.0.0",
    description=(
        "Accounts, progress sync, the Programming Exam Hall and administration "
        "for OS Academy (AIGoPath, TurkishPath and KurdishPath).\n\n"
        "Answer keys never leave this service for an unanswered question: "
        "grading happens server-side and the correct option is returned only "
        "in the response to a submitted answer."
    ),
    lifespan=lifespan,
    docs_url="/api/docs",
    redoc_url=None,
    openapi_url="/api/openapi.json",
)

app.include_router(auth.router)
app.include_router(progress.router)
app.include_router(exam.router)
app.include_router(exams.router)
app.include_router(examadmin.router)
app.include_router(admin.router)


# Registered before security_headers, which means Starlette runs it AFTER —
# middleware is applied in reverse. The practical effect is that a redirect
# issued by the guard still gets the security headers on its way out.
app.middleware("http")(page_guard)


@app.middleware("http")
async def security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "DENY")
    response.headers.setdefault("Referrer-Policy", "same-origin")
    response.headers.setdefault("Permissions-Policy", "geolocation=(), microphone=(), camera=()")
    if settings.is_production:
        response.headers.setdefault(
            "Strict-Transport-Security", "max-age=31536000; includeSubDomains")
    # The API's own responses must never be cached — a stale /me or /paper
    # would show one student another's state on a shared machine.
    if request.url.path.startswith("/api/"):
        response.headers["Cache-Control"] = "no-store"
    return response


@app.exception_handler(RequestValidationError)
async def validation_handler(request: Request, exc: RequestValidationError):
    """Turn pydantic's nested errors into one readable sentence."""
    first = exc.errors()[0] if exc.errors() else {}
    field = ".".join(str(p) for p in first.get("loc", ()) if p not in ("body", "query"))
    message = first.get("msg", "Invalid request.")
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={"detail": f"{field}: {message}" if field else message},
    )


@app.get("/api/health", tags=["meta"])
def health() -> dict:
    return {"status": "ok", "questions": len(get_bank()), "paper_size": settings.PAPER_SIZE}


# --------------------------------------------------------------------------
# the web application
# --------------------------------------------------------------------------
NOT_BUILT = """<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>OS Academy is not built yet</title>
<style>body{font:16px/1.6 system-ui,sans-serif;background:#07111f;color:#eef4ff;
display:grid;place-items:center;min-height:100vh;margin:0}main{max-width:36rem;padding:2rem}
code{background:#13233a;padding:.15rem .4rem;border-radius:.3rem}</style></head>
<body><main><h1>OS Academy has not been built yet</h1>
<p>The API is running, but the web application is missing. From the project folder run
<code>npm install</code> and <code>npm run build</code>, then reload this page.</p>
<p>For development, run <code>npm run dev</code> and open <code>http://localhost:5173</code>.</p>
</main></body></html>"""


class SiteFiles(StaticFiles):
    """dist/ served as a single-page application.

    * A file that exists is served as it is.
    * Any other page URL gets index.html, and the browser routes it.
    * A missing file (an outdated chunk, a mistyped image) is a real 404 —
      never the application shell, which a browser would try to run as
      JavaScript.
    * /api/* never falls through to the shell.

    Caching: Vite's hashed bundles under /assets/ never change, so they are
    cached for a year — except each site's own chunks and data files, which
    belong to that site's signed-in learners and are revalidated through the
    page guard on every use. Everything else (index.html, images) revalidates.
    """

    async def check_config(self) -> None:
        # The API must start before the first build; get_response explains.
        if settings.STATIC_ROOT.is_dir():
            await super().check_config()

    async def get_response(self, path: str, scope):
        rel = path.replace("\\", "/")
        if rel == "api" or rel.startswith("api/"):
            raise StarletteHTTPException(status_code=status.HTTP_404_NOT_FOUND)

        index = settings.STATIC_ROOT / "index.html"
        if not index.exists():
            return HTMLResponse(NOT_BUILT, status_code=status.HTTP_503_SERVICE_UNAVAILABLE)

        try:
            response = await super().get_response(path, scope)
        except StarletteHTTPException as exc:
            page = "/" if rel in ("", ".") else "/" + rel
            if exc.status_code != status.HTTP_404_NOT_FOUND or not is_page(page):
                raise
            response = FileResponse(index, headers={"Cache-Control": "no-cache"})
            return response

        if any(("/" + rel).startswith(prefix) for prefix in PRIVATE_FILES):
            # A site's own code and data: never kept by shared caches, and
            # revalidated through the page guard on every use.
            response.headers["Cache-Control"] = "private, no-cache"
        elif rel.startswith("assets/"):
            response.headers["Cache-Control"] = "public, max-age=31536000, immutable"
        else:
            response.headers["Cache-Control"] = "no-cache"
        return response


if settings.SERVE_STATIC:
    # Mounted last so every /api route is matched first.
    app.mount("/", SiteFiles(directory=str(settings.STATIC_ROOT), check_dir=False), name="site")
