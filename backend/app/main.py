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

from .concurrency import InflightLimiter, size_thread_pool
from .config import settings
from .database import create_all
from .headers import security_headers
from .pageguard import PRIVATE_FILES, is_page, page_guard
from .questions import get_bank
from .routers import (
    academyadmin, accounts, admin, auth, commerce, commerceadmin, exam, examadmin, exams,
    progress,
)

log = logging.getLogger("os_academy")


def _configure_logging() -> None:
    """Give the application's loggers somewhere to write.

    uvicorn and gunicorn configure their own loggers only; without this, every
    os_academy INFO line (a sign-in lockout, an exam result) would be dropped.
    A deployment that configures logging itself keeps its own configuration.
    """
    if log.handlers or logging.getLogger().handlers:
        return
    handler = logging.StreamHandler()
    handler.setFormatter(logging.Formatter("%(asctime)s %(levelname)-7s %(name)s: %(message)s"))
    log.addHandler(handler)
    log.setLevel(settings.LOG_LEVEL)
    log.propagate = False


_configure_logging()


@asynccontextmanager
async def lifespan(app: FastAPI):
    size_thread_pool()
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
    if not settings.email_configured:
        log.warning(
            "Email is not configured (ALGOPATH_SMTP_HOST, ALGOPATH_EMAIL_FROM): %s",
            "verification and password-reset emails cannot be sent, and the pages say so"
            if settings.is_production else "development writes emails to %s instead"
            % settings.EMAIL_OUTBOX_DIR)
    worker = None
    if settings.IN_PROCESS_WORKER:
        from .background import InProcessWorker
        worker = InProcessWorker()
        worker.start()
    try:
        yield
    finally:
        if worker is not None:
            worker.shutdown()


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
    # Administrators only (pageguard.py), and not served at all in production
    # unless ALGOPATH_API_DOCS=1.
    docs_url="/api/docs" if settings.API_DOCS else None,
    redoc_url=None,
    openapi_url="/api/openapi.json" if settings.API_DOCS else None,
)

app.include_router(auth.router)
app.include_router(accounts.router)
app.include_router(commerce.public)
app.include_router(commerce.router)
app.include_router(commerceadmin.router)
app.include_router(academyadmin.router)
app.include_router(progress.router)
app.include_router(exam.router)
app.include_router(exams.router)
app.include_router(examadmin.router)
app.include_router(admin.router)


# Registered before security_headers, which means Starlette runs it AFTER —
# middleware is applied in reverse. The practical effect is that a redirect
# issued by the guard still gets the security headers on its way out.
app.middleware("http")(page_guard)


app.middleware("http")(security_headers)


# Outermost: added last, so it wraps everything else. See concurrency.py for
# the deadlock it makes impossible.
app.add_middleware(InflightLimiter)


@app.exception_handler(Exception)
async def unexpected_error(request: Request, exc: Exception):
    """Anything unhandled: a plain sentence for the learner, the detail in the log.

    The response never carries the exception, a stack trace, a file path or a
    query — only a short reference that finds the full trace in the server log.
    """
    import secrets

    reference = secrets.token_hex(4)
    # A browser that closes mid-request (a tab shut while progress saves)
    # surfaces from Starlette's middleware as "No response returned". It is
    # not a fault of the server, and must not look like one in the log.
    # Starlette raises it (wrapped in an ExceptionGroup by anyio) when the
    # request's handler ended without a response — the client went away.
    from .concurrency import client_went_away
    if client_went_away(exc):
        log.warning("client closed the connection before %s %s finished", request.method,
                    request.url.path)
        return JSONResponse(status_code=499, content={"detail": "Client closed the request."})
    log.error("unhandled error %s on %s %s", reference, request.method, request.url.path,
              exc_info=(type(exc), exc, exc.__traceback__))
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "Something went wrong on our side. Please try again. "
                           f"(Reference {reference})"},
        headers={"Cache-Control": "no-store"},
    )


@app.exception_handler(RequestValidationError)
async def validation_handler(request: Request, exc: RequestValidationError):
    """Turn pydantic's nested errors into one readable sentence."""
    first = exc.errors()[0] if exc.errors() else {}
    field = ".".join(str(p) for p in first.get("loc", ()) if p not in ("body", "query"))
    message = first.get("msg", "Invalid request.")
    return JSONResponse(
        status_code=422,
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
