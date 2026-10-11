# -*- coding: utf-8 -*-
"""Configuration, read from the environment with safe local defaults.

Nothing secret is hardcoded. The one value that MUST be set in production is
ALGOPATH_SECRET_KEY; if it is missing the app generates a random one at
startup, which is fine for a laptop (every restart invalidates tokens) and
refuses to start when ALGOPATH_ENV=production, because a random key there
would silently log everyone out on each deploy.
"""
from __future__ import annotations

import os
import re
import secrets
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

    The ALGOPATH_* names are this project's own; the unprefixed ones
    (DATABASE_URL, SECRET_KEY) are what hosting platforms and most deployment
    guides set. Both are honoured, the project's own name first.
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


# Values that must never be accepted as a production secret: the ones in the
# example environment file and the obvious placeholders people paste.
_PLACEHOLDER_SECRETS = {
    "change-me", "changeme", "secret", "your-secret-key", "replace-me",
    "generate-a-long-random-value", "dev", "development", "test",
}
# The documentation and deploy/os-academy.env.template write every value the
# operator must supply as YOUR_SOMETHING. Production refuses to start while
# any of them is still there: a pasted SECRET_KEY=YOUR_SECRET_KEY_… would
# otherwise sign every session with a key anyone can read.
_DOC_PLACEHOLDER = re.compile(r"YOUR_[A-Z0-9_]+")


def _int(name: str, default: int) -> int:
    try:
        return int(os.environ.get(name, default))
    except ValueError:
        return default


class Settings:
    ENV: str = os.environ.get("ALGOPATH_ENV", "development")

    # ---- security -------------------------------------------------------
    SECRET_KEY: str = _env("ALGOPATH_SECRET_KEY", "SECRET_KEY")
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_MINUTES: int = _int("ALGOPATH_ACCESS_MINUTES", 30)
    REFRESH_TOKEN_DAYS: int = _int("ALGOPATH_REFRESH_DAYS", 14)

    # Brute-force protection: N failures locks the account for M minutes.
    MAX_FAILED_LOGINS: int = _int("ALGOPATH_MAX_FAILED_LOGINS", 8)
    LOCKOUT_MINUTES: int = _int("ALGOPATH_LOCKOUT_MINUTES", 15)
    # Per-address throttle on FAILED sign-ins only, so a classroom behind one
    # school address can all sign in at once. Password spraying across many
    # accounts from one address is what this stops; guessing one account's
    # password is stopped by the lockout above.
    LOGIN_RATE_LIMIT: int = _int("ALGOPATH_LOGIN_RATE_LIMIT", 50)
    LOGIN_RATE_WINDOW_S: int = _int("ALGOPATH_LOGIN_RATE_WINDOW", 300)
    # Per-learner ceilings on exam traffic, per minute. Far above what a person
    # can do by hand; they exist to stop a script. 0 disables one.
    EXAM_START_LIMIT: int = _int("ALGOPATH_EXAM_START_LIMIT", 20)
    EXAM_ANSWER_LIMIT: int = _int("ALGOPATH_EXAM_ANSWER_LIMIT", 300)
    EXAM_SUBMIT_LIMIT: int = _int("ALGOPATH_EXAM_SUBMIT_LIMIT", 30)
    ADMIN_WRITE_LIMIT: int = _int("ALGOPATH_ADMIN_WRITE_LIMIT", 120)
    PASSWORD_CHANGE_LIMIT: int = _int("ALGOPATH_PASSWORD_CHANGE_LIMIT", 10)

    # The reverse proxies whose X-Forwarded-For is believed: comma-separated
    # addresses, or "*" when the app is only reachable through the proxy.
    # Anyone else's header is ignored, so a client cannot choose its address.
    TRUSTED_PROXIES: str = os.environ.get("ALGOPATH_TRUSTED_PROXIES", "127.0.0.1")
    # The web pages and the API share one origin, so no cross-origin access is
    # granted (there is no CORS middleware) and sign-in, refresh and sign-out
    # refuse requests from any other origin (deps.same_origin). List origins
    # here, comma-separated, only for a deliberate split front end.
    ALLOWED_ORIGINS: str = os.environ.get("ALGOPATH_ALLOWED_ORIGINS", "")
    # Seconds an idle keep-alive connection is held open. Must be LONGER than
    # the reverse proxy's upstream keep-alive (nginx: 60s), so the proxy always
    # closes an idle connection first. The other way round, the proxy can send
    # a request down a connection the server is closing at that instant, and
    # the request fails — the audit's load test saw exactly that at 5 seconds.
    KEEPALIVE_S: int = _int("ALGOPATH_KEEPALIVE", 75)

    # ---- sites ----------------------------------------------------------
    # The four learning sites. Each keeps its own sign-in page and API paths,
    # and each once had its own learner accounts and session cookie; those
    # site cookies are still read, so a session from before accounts became
    # academy-wide keeps working until it is next renewed.
    SITES: tuple[str, ...] = ("programming", "turkish", "kurdish", "english")
    # Accounts are academy-wide: one account, one password and one session for
    # the whole academy (migration 0005). Such an account belongs to no single
    # site, so it is stored with this site value, and its session has its own
    # cookie, which every site accepts. Which courses it opens is decided by
    # its enrollments alone (enrollment.has_course_access); an administrator
    # opens every course.
    ACADEMY_SITE: str = "all"
    # The same value under its older name: administrators were academy-wide
    # before learners were, and existing callers still use it.
    ADMIN_SITE: str = ACADEMY_SITE
    COOKIE_NAMES: dict[str, str] = {
        "programming": "algopath_refresh",
        "turkish": "turkishpath_refresh",
        "kurdish": "kurdishpath_refresh",
        "english": "englishpath_refresh",
        "all": "osacademy_refresh",
    }
    # Secure cookies are sent over HTTPS only. In production they are always
    # on (see __init__): the refresh token is the credential that outlives a
    # session, and it must never cross the network in clear text. Locally,
    # over plain http, they must be off or no browser would send them back.
    COOKIE_SECURE: bool = bool(_flag("ALGOPATH_COOKIE_SECURE"))
    COOKIE_SAMESITE: str = os.environ.get("ALGOPATH_COOKIE_SAMESITE", "lax")
    # Site-wide, because the page guard has to see this cookie on requests
    # for each site's pages and content files, not just on /api/{site}/auth. It stays
    # httpOnly, so widening the path does not make it readable from JavaScript.
    COOKIE_PATH: str = "/"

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
    # "the connection pool, minus two kept for the page guard", which is what
    # makes a pool/thread deadlock impossible; only set it to go lower.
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
    # The application's own log (sign-in failures, exam starts and results,
    # unhandled errors). Never passwords, tokens, hashes or answer keys.
    LOG_LEVEL: str = os.environ.get("ALGOPATH_LOG_LEVEL", "INFO").upper()
    # Content-Security-Policy (headers.py). Empty uses the built-in policy,
    # which lists every third-party host the sites really use; a value here
    # replaces it whole, and "off" sends none.
    CONTENT_SECURITY_POLICY: str = os.environ.get("ALGOPATH_CONTENT_SECURITY_POLICY", "").strip()
    # The interactive API documentation at /api/docs. Off in production unless
    # asked for: it maps every endpoint for whoever finds it.
    API_DOCS: bool = (
        bool(_flag("ALGOPATH_API_DOCS"))
        if _flag("ALGOPATH_API_DOCS") is not None
        else os.environ.get("ALGOPATH_ENV", "development") != "production"
    )

    # ---- public address and self-service accounts ------------------------
    # The address learners reach the academy at, for links in emails
    # (verification, password reset, payment status). Required in production.
    PUBLIC_URL: str = os.environ.get("ALGOPATH_PUBLIC_URL", "").strip().rstrip("/")
    # How long the links in account email stay valid. A student's first link
    # sets their password; the same machinery issues a reset link later.
    VERIFY_TOKEN_HOURS: int = _int("ALGOPATH_VERIFY_TOKEN_HOURS", 48)
    RESET_TOKEN_MINUTES: int = _int("ALGOPATH_RESET_TOKEN_MINUTES", 60)
    # Password reset requests per client address per hour, and per address.
    RESET_LIMIT: int = _int("ALGOPATH_RESET_LIMIT", 5)

    # ---- email (SMTP) ---------------------------------------------------
    # Nothing here has a real default: an SMTP password is a secret and lives
    # only in the server's environment. Without SMTP_HOST, development writes
    # each email to EMAIL_OUTBOX_DIR instead of sending it, and production
    # reports that email is not configured (password reset then says so rather
    # than pretending to have sent a link).
    SMTP_HOST: str = os.environ.get("ALGOPATH_SMTP_HOST", "").strip()
    SMTP_PORT: int = _int("ALGOPATH_SMTP_PORT", 587)
    SMTP_USERNAME: str = os.environ.get("ALGOPATH_SMTP_USERNAME", "")
    SMTP_PASSWORD: str = os.environ.get("ALGOPATH_SMTP_PASSWORD", "")
    # starttls (port 587) | ssl (port 465) | none (a local relay only)
    SMTP_SECURITY: str = os.environ.get("ALGOPATH_SMTP_SECURITY", "starttls").strip().lower()
    SMTP_TIMEOUT_S: int = _int("ALGOPATH_SMTP_TIMEOUT", 20)
    EMAIL_FROM: str = os.environ.get("ALGOPATH_EMAIL_FROM", "").strip()
    EMAIL_REPLY_TO: str = os.environ.get("ALGOPATH_EMAIL_REPLY_TO", "").strip()
    EMAIL_OUTBOX_DIR: Path = Path(os.environ.get("ALGOPATH_EMAIL_OUTBOX_DIR",
                                                 str(BACKEND_DIR / "outbox")))

    # Background work (sending email) runs in backend/worker.py. In
    # development it also runs inside the server process, so `npm run dev`
    # needs nothing else; production runs the worker as its own service.
    IN_PROCESS_WORKER: bool = (
        bool(_flag("ALGOPATH_IN_PROCESS_WORKER"))
        if _flag("ALGOPATH_IN_PROCESS_WORKER") is not None
        else os.environ.get("ALGOPATH_ENV", "development") != "production"
    )
    @property
    def email_configured(self) -> bool:
        return bool(self.SMTP_HOST and self.EMAIL_FROM)

    @property
    def public_url(self) -> str:
        return self.PUBLIC_URL or ("" if self.is_production else "http://localhost:5173")

    # ---- progress sync --------------------------------------------------
    # Per platform, per account. TurkishPath's vocabulary reviews are the
    # largest record in practice, at a few hundred kilobytes.
    PROGRESS_MAX_BYTES: int = _int("ALGOPATH_PROGRESS_MAX_BYTES", 5_000_000)
    PROGRESS_MAX_KEYS: int = _int("ALGOPATH_PROGRESS_MAX_KEYS", 2000)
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
        if not self.SECRET_KEY:
            if self.ENV == "production":
                raise RuntimeError(
                    "ALGOPATH_SECRET_KEY must be set when ALGOPATH_ENV=production. "
                    "Generate one with: python -c \"import secrets;print(secrets.token_urlsafe(48))\""
                )
            # Ephemeral key: tokens do not survive a restart, which is the
            # right trade-off for local development.
            self.SECRET_KEY = secrets.token_urlsafe(48)
            self._ephemeral_key = True
        else:
            self._ephemeral_key = False

    def _check_production(self) -> None:
        """Refuse to start in production on a setting that is unsafe there.

        Every one of these would otherwise work — silently, and badly: an
        ephemeral key that logs everyone out on each deploy, a guessable key
        anyone could forge tokens with, a cookie sent over plain http, or a
        SQLite file that locks under a class of students.
        """
        problems = []
        key = self.SECRET_KEY
        if not key:
            pass  # reported with its own message below
        elif key.strip().lower() in _PLACEHOLDER_SECRETS or len(key) < 32:
            problems.append(
                "ALGOPATH_SECRET_KEY is a placeholder or shorter than 32 characters. "
                "Generate one: python -c \"import secrets;print(secrets.token_urlsafe(48))\"")
        if self.DATABASE_URL.startswith("sqlite") and not self.ALLOW_SQLITE_IN_PRODUCTION:
            problems.append(
                "DATABASE_URL points at SQLite. Production needs PostgreSQL "
                "(postgresql+psycopg2://…). A deliberate single-server SQLite install "
                "can set ALGOPATH_ALLOW_SQLITE_IN_PRODUCTION=1.")
        if _flag("ALGOPATH_COOKIE_SECURE") is False:
            problems.append(
                "ALGOPATH_COOKIE_SECURE=0 is not allowed in production: the session "
                "cookie must only travel over HTTPS.")
        if self.PUBLIC_URL and not self.PUBLIC_URL.startswith("https://"):
            problems.append("ALGOPATH_PUBLIC_URL must be an https:// address in production.")
        unfilled = [name for name, value in (
            ("SECRET_KEY", self.SECRET_KEY), ("DATABASE_URL", self.DATABASE_URL),
            ("ALGOPATH_PUBLIC_URL", self.PUBLIC_URL), ("ALGOPATH_SMTP_HOST", self.SMTP_HOST),
            ("ALGOPATH_SMTP_USERNAME", self.SMTP_USERNAME), ("ALGOPATH_SMTP_PASSWORD", self.SMTP_PASSWORD),
            ("ALGOPATH_EMAIL_FROM", self.EMAIL_FROM), ("ALGOPATH_EMAIL_REPLY_TO", self.EMAIL_REPLY_TO),
        ) if value and _DOC_PLACEHOLDER.search(value)]
        if unfilled:
            # Names only: the values may be half-filled secrets.
            problems.append(
                "still a documentation placeholder (YOUR_...): " + ", ".join(unfilled) + ". Put in "
                "the real value, or leave the line empty until you have it.")
        if problems:
            bullet = "\n  - "
            raise RuntimeError("Unsafe production configuration:" + bullet + bullet.join(problems))
        # Always secure in production, whether or not it was asked for.
        self.COOKIE_SECURE = True

    @property
    def is_production(self) -> bool:
        return self.ENV == "production"

    @property
    def is_sqlite(self) -> bool:
        return self.DATABASE_URL.startswith("sqlite")


settings = Settings()
