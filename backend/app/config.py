# -*- coding: utf-8 -*-
"""Configuration, read from the environment with safe local defaults.

Nothing secret is hardcoded. OS Academy has no accounts, so there is no
signing key, session cookie or mail server to configure: production needs a
database (PostgreSQL) and, for the health check of the Cloudflare Workers, the
academy's public address. An old ALGOPATH_SECRET_KEY or SMTP setting left in an
environment file is ignored.
"""
from __future__ import annotations

import os
import re
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BACKEND_DIR.parent


def _load_dotenv(path: Path) -> None:
    """Minimal .env reader — avoids a dependency for six lines of parsing."""
    if not path.exists():
        return
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, _, value = line.partition("=")
        key, value = key.strip(), value.strip().strip('"').strip("'")
        os.environ.setdefault(key, value)


# ALGOPATH_DOTENV chooses the file: a path to read a different one, or "0" to
# read none. Production usually injects its environment directly (systemd
# EnvironmentFile, container env, a platform's secrets store), and a developer's
# stray backend/.env on the server must not be able to override that.
_DOTENV = os.environ.get("ALGOPATH_DOTENV", "")
if _DOTENV.strip().lower() not in ("0", "false", "no", "off"):
    _load_dotenv(Path(_DOTENV) if _DOTENV else BACKEND_DIR / ".env")


def _env(*names: str, default: str = "") -> str:
    """The first of several environment variables that is set.

    The ALGOPATH_* names are this project's own; the unprefixed one
    (DATABASE_URL) is what hosting platforms and most deployment guides set. Both are honoured, the project's own name first.
    """
    for name in names:
        value = os.environ.get(name)
        if value:
            return value
    return default


def _flag(name: str) -> "bool | None":
    """A yes/no variable, or None when it is not set at all."""
    raw = os.environ.get(name)
    if raw is None or raw.strip() == "":
        return None
    return raw.strip().lower() in ("1", "true", "yes", "on")


def _database_url() -> str:
    url = _env("ALGOPATH_DATABASE_URL", "DATABASE_URL",
               default=f"sqlite:///{(BACKEND_DIR / 'algopath.db').as_posix()}")
    # Heroku-style and many managed-Postgres consoles hand out postgres://,
    # which SQLAlchemy 2 rejects. It means the same thing.
    if url.startswith("postgres://"):
        url = "postgresql://" + url[len("postgres://"):]
    return url


# The documentation and deploy/os-academy.env.template write every value the
# operator must supply as YOUR_SOMETHING. Production refuses to start while
# any of them is still there: a pasted DATABASE_URL=YOUR_DATABASE_URL would
# otherwise fail later, and less clearly.
_DOC_PLACEHOLDER = re.compile(r"YOUR_[A-Z0-9_]+")


def _int(name: str, default: int) -> int:
    try:
        return int(os.environ.get(name, default))
    except ValueError:
        return default


class Settings:
    ENV: str = os.environ.get("ALGOPATH_ENV", "development")

    # ---- abuse protection -----------------------------------------------
    # Per-learner ceilings on exam traffic, per minute. Far above what a person
    # can do by hand; they exist to stop a script. 0 disables one.
    EXAM_START_LIMIT: int = _int("ALGOPATH_EXAM_START_LIMIT", 20)
    EXAM_ANSWER_LIMIT: int = _int("ALGOPATH_EXAM_ANSWER_LIMIT", 300)
    EXAM_SUBMIT_LIMIT: int = _int("ALGOPATH_EXAM_SUBMIT_LIMIT", 30)
    # Per-address ceilings, per hour, on what creates rows: language exams
    # started and Exam Hall papers drawn. Anyone can sit an exam, so a script
    # could otherwise invent a new learner for every request. Generous, as a
    # whole school can share one public address. 0 disables one.
    EXAM_START_IP_LIMIT: int = _int("ALGOPATH_EXAM_START_IP_LIMIT", 600)
    EXAM_PAPER_IP_LIMIT: int = _int("ALGOPATH_EXAM_PAPER_IP_LIMIT", 600)

    # The reverse proxies whose X-Forwarded-For is believed: comma-separated
    # addresses, or "*" when the app is only reachable through the proxy.
    # Anyone else's header is ignored, so a client cannot choose its address.
    TRUSTED_PROXIES: str = os.environ.get("ALGOPATH_TRUSTED_PROXIES", "127.0.0.1")
    # Seconds an idle keep-alive connection is held open. Must be LONGER than
    # the reverse proxy's upstream keep-alive (nginx: 60s), so the proxy always
    # closes an idle connection first. The other way round, the proxy can send
    # a request down a connection the server is closing at that instant, and
    # the request fails — the audit's load test saw exactly that at 5 seconds.
    KEEPALIVE_S: int = _int("ALGOPATH_KEEPALIVE", 75)

    # ---- sites ----------------------------------------------------------
    # The four learning sites. Every one of them is open to every visitor.
    SITES: tuple[str, ...] = ("programming", "turkish", "kurdish", "english")

    # ---- storage --------------------------------------------------------
    # SQLite for development and tests; PostgreSQL in production. Set
    # DATABASE_URL (or ALGOPATH_DATABASE_URL), e.g.
    #   postgresql+psycopg2://os_academy:<password>@db.internal:5432/os_academy
    DATABASE_URL: str = _database_url()
    # Connection pool, per worker process. Workers x (pool + overflow) must
    # stay under the server's max_connections.
    DB_POOL_SIZE: int = _int("ALGOPATH_DB_POOL_SIZE", 10)
    DB_MAX_OVERFLOW: int = _int("ALGOPATH_DB_MAX_OVERFLOW", 10)
    DB_POOL_TIMEOUT_S: int = _int("ALGOPATH_DB_POOL_TIMEOUT", 30)
    DB_POOL_RECYCLE_S: int = _int("ALGOPATH_DB_POOL_RECYCLE", 1800)
    # SQLite waits this long for a lock before reporting "database is locked".
    SQLITE_BUSY_TIMEOUT_MS: int = _int("ALGOPATH_SQLITE_BUSY_TIMEOUT_MS", 15000)
    # API requests admitted at once per worker (concurrency.py). 0 means
    # "the connection pool", which is what makes a pool/thread deadlock
    # impossible; only set it to go lower.
    MAX_INFLIGHT: int = _int("ALGOPATH_MAX_INFLIGHT", 0)
    # How long a request may wait to be admitted before it gets 503.
    QUEUE_TIMEOUT_S: int = _int("ALGOPATH_QUEUE_TIMEOUT", 30)
    # Production runs on PostgreSQL. A single-writer SQLite file cannot carry
    # a class sitting an exam at once; this flag exists only for a deliberate,
    # small, single-server install, and says so in the log when used.
    ALLOW_SQLITE_IN_PRODUCTION: bool = bool(_flag("ALGOPATH_ALLOW_SQLITE_IN_PRODUCTION"))
    # Apply schema migrations automatically at startup. On by default outside
    # production; off in production, where `manage.py migrate` is a deliberate
    # deployment step and the server refuses to start on an outdated schema.
    AUTO_MIGRATE: bool = (
        bool(_flag("ALGOPATH_AUTO_MIGRATE"))
        if _flag("ALGOPATH_AUTO_MIGRATE") is not None
        else os.environ.get("ALGOPATH_ENV", "development") != "production"
    )

    # ---- exam rules -----------------------------------------------------
    PAPER_SIZE: int = _int("ALGOPATH_PAPER_SIZE", 30)
    BAND_TARGETS = (("Beginner", 8), ("Intermediate", 11), ("Advanced", 11))

    # ---- language examinations ------------------------------------------
    # The graded exams on TurkishPath, KurdishPath and EnglishPath. Every
    # number here is a policy decision rather than a constant, so it is read
    # from the environment once and used everywhere: nothing downstream
    # hard-codes "40" or "60%".
    EXAM_SITES: tuple[str, ...] = ("turkish", "kurdish", "english")
    EXAM_LEVELS: tuple[str, ...] = ("a1", "a2", "b1", "b2", "c1", "c1plus")
    # Questions drawn per attempt, out of a bank of EXAM_BANK_TARGET.
    EXAM_SIZE: int = _int("ALGOPATH_EXAM_SIZE", 40)
    EXAM_BANK_TARGET: int = _int("ALGOPATH_EXAM_BANK_TARGET", 300)
    # Minutes allowed. 0 disables the timer entirely, for a site or level that
    # should not be timed.
    EXAM_MINUTES: int = _int("ALGOPATH_EXAM_MINUTES", 45)
    # Percentage needed to pass.
    EXAM_PASS_MARK: int = _int("ALGOPATH_EXAM_PASS_MARK", 60)
    # A submitted attempt is accepted this many seconds past the deadline, to
    # cover a slow network on the final request rather than to extend the exam.
    EXAM_GRACE_S: int = _int("ALGOPATH_EXAM_GRACE", 30)

    @property
    def exam_time_limit_s(self) -> int:
        return max(0, self.EXAM_MINUTES) * 60

    # ---- serving --------------------------------------------------------
    HOST: str = os.environ.get("ALGOPATH_HOST", "127.0.0.1")
    PORT: int = _int("ALGOPATH_PORT", 8000)
    SERVE_STATIC: bool = os.environ.get("ALGOPATH_SERVE_STATIC", "1") not in ("0", "false")
    # The built web application (`npm run build`).
    STATIC_ROOT: Path = Path(os.environ.get("ALGOPATH_STATIC_ROOT", str(PROJECT_ROOT / "dist")))
    # The application's own log (exam starts and results, unhandled errors).
    # Never a learner key, an address or an answer key.
    LOG_LEVEL: str = os.environ.get("ALGOPATH_LOG_LEVEL", "INFO").upper()
    # Content-Security-Policy (headers.py). Empty uses the built-in policy,
    # which lists every third-party host the sites really use; a value here
    # replaces it whole, and "off" sends none.
    CONTENT_SECURITY_POLICY: str = os.environ.get("ALGOPATH_CONTENT_SECURITY_POLICY", "").strip()
    # The interactive API documentation at /api/docs. Off in production unless
    # asked for: it maps every endpoint for whoever finds it, and there is no
    # longer anyone it could be limited to.
    API_DOCS: bool = (
        bool(_flag("ALGOPATH_API_DOCS"))
        if _flag("ALGOPATH_API_DOCS") is not None
        else os.environ.get("ALGOPATH_ENV", "development") != "production"
    )

    # ---- public address --------------------------------------------------
    # The address learners reach the academy at, https:// in production. The
    # health check asks the Cloudflare Workers (AI Tutor, Kurdish speech)
    # whether they accept requests from it.
    PUBLIC_URL: str = os.environ.get("ALGOPATH_PUBLIC_URL", "").strip().rstrip("/")

    # ---- the Exam Hall bank ----------------------------------------------
    # Server-side only: it holds the answers, and is never part of the build.
    QUESTIONS_PATH: Path = Path(
        os.environ.get("ALGOPATH_QUESTIONS", str(BACKEND_DIR / "questions.json"))
    )

    def __init__(self) -> None:
        # A mistyped environment ("prod", "Production ") must not quietly run
        # a live server with development defaults.
        if self.ENV not in ("development", "production"):
            raise RuntimeError(
                f"ALGOPATH_ENV must be 'development' or 'production', not {self.ENV!r}.")
        if self.ENV == "production":
            self._check_production()

    def _check_production(self) -> None:
        """Refuse to start in production on a setting that is unsafe there.

        Each of these would otherwise work — silently, and badly: a SQLite file
        that locks under a class of students, or a documentation placeholder
        standing in for a real value.
        """
        problems = []
        if self.DATABASE_URL.startswith("sqlite") and not self.ALLOW_SQLITE_IN_PRODUCTION:
            problems.append(
                "DATABASE_URL points at SQLite. Production needs PostgreSQL "
                "(postgresql+psycopg2://…). A deliberate single-server SQLite install "
                "can set ALGOPATH_ALLOW_SQLITE_IN_PRODUCTION=1.")
        if self.PUBLIC_URL and not self.PUBLIC_URL.startswith("https://"):
            problems.append("ALGOPATH_PUBLIC_URL must be an https:// address in production.")
        unfilled = [name for name, value in (
            ("DATABASE_URL", self.DATABASE_URL), ("ALGOPATH_PUBLIC_URL", self.PUBLIC_URL),
        ) if value and _DOC_PLACEHOLDER.search(value)]
        if unfilled:
            # Names only: the values may be half-filled secrets.
            problems.append(
                "still a documentation placeholder (YOUR_...): " + ", ".join(unfilled) + ". Put in "
                "the real value, or leave the line empty until you have it.")
        if problems:
            bullet = "\n  - "
            raise RuntimeError("Unsafe production configuration:" + bullet + bullet.join(problems))

    @property
    def is_production(self) -> bool:
        return self.ENV == "production"

    @property
    def is_sqlite(self) -> bool:
        return self.DATABASE_URL.startswith("sqlite")


settings = Settings()
