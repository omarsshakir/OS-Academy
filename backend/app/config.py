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


_load_dotenv(BACKEND_DIR / ".env")


def _int(name: str, default: int) -> int:
    try:
        return int(os.environ.get(name, default))
    except ValueError:
        return default


class Settings:
    ENV: str = os.environ.get("ALGOPATH_ENV", "development")

    # ---- security -------------------------------------------------------
    SECRET_KEY: str = os.environ.get("ALGOPATH_SECRET_KEY", "")
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_MINUTES: int = _int("ALGOPATH_ACCESS_MINUTES", 30)
    REFRESH_TOKEN_DAYS: int = _int("ALGOPATH_REFRESH_DAYS", 14)

    # Brute-force protection: N failures locks the account for M minutes.
    MAX_FAILED_LOGINS: int = _int("ALGOPATH_MAX_FAILED_LOGINS", 8)
    LOCKOUT_MINUTES: int = _int("ALGOPATH_LOCKOUT_MINUTES", 15)
    # Per-IP throttle, independent of which account is targeted.
    LOGIN_RATE_LIMIT: int = _int("ALGOPATH_LOGIN_RATE_LIMIT", 20)
    LOGIN_RATE_WINDOW_S: int = _int("ALGOPATH_LOGIN_RATE_WINDOW", 300)

    # ---- sites ----------------------------------------------------------
    # Each learning site has its own learner accounts and its own session
    # cookie, so a learner signing in to one is not signed in to another.
    # AIGoPath keeps its original cookie name, which keeps its existing
    # sessions valid.
    SITES: tuple[str, ...] = ("programming", "turkish", "kurdish", "english")
    # Administrators are academy-wide: one account and one password that open
    # every site and manage every site's accounts. Their account belongs to no
    # single site, so it is stored with this site value and its session gets
    # its own cookie, which every site accepts.
    ADMIN_SITE: str = "all"
    COOKIE_NAMES: dict[str, str] = {
        "programming": "algopath_refresh",
        "turkish": "turkishpath_refresh",
        "kurdish": "kurdishpath_refresh",
        "english": "englishpath_refresh",
        "all": "osacademy_refresh",
    }
    COOKIE_SECURE: bool = os.environ.get("ALGOPATH_COOKIE_SECURE", "").lower() in ("1", "true", "yes")
    COOKIE_SAMESITE: str = os.environ.get("ALGOPATH_COOKIE_SAMESITE", "lax")
    # Site-wide, because the page guard has to see this cookie on requests
    # for each site's pages and content files, not just on /api/{site}/auth. It stays
    # httpOnly, so widening the path does not make it readable from JavaScript.
    COOKIE_PATH: str = "/"

    # ---- storage --------------------------------------------------------
    DATABASE_URL: str = os.environ.get(
        "ALGOPATH_DATABASE_URL", f"sqlite:///{(BACKEND_DIR / 'algopath.db').as_posix()}"
    )

    # ---- exam rules -----------------------------------------------------
    PAPER_SIZE: int = _int("ALGOPATH_PAPER_SIZE", 30)
    BAND_TARGETS = (("Beginner", 8), ("Intermediate", 11), ("Advanced", 11))

    # ---- serving --------------------------------------------------------
    HOST: str = os.environ.get("ALGOPATH_HOST", "127.0.0.1")
    PORT: int = _int("ALGOPATH_PORT", 8000)
    SERVE_STATIC: bool = os.environ.get("ALGOPATH_SERVE_STATIC", "1") not in ("0", "false")
    # The built web application (`npm run build`).
    STATIC_ROOT: Path = Path(os.environ.get("ALGOPATH_STATIC_ROOT", str(PROJECT_ROOT / "dist")))

    # ---- progress sync --------------------------------------------------
    # Per platform, per account. TurkishPath's vocabulary reviews are the
    # largest record in practice, at a few hundred kilobytes.
    PROGRESS_MAX_BYTES: int = _int("ALGOPATH_PROGRESS_MAX_BYTES", 5_000_000)
    PROGRESS_MAX_KEYS: int = _int("ALGOPATH_PROGRESS_MAX_KEYS", 2000)
    QUESTIONS_PATH: Path = Path(
        os.environ.get("ALGOPATH_QUESTIONS", str(BACKEND_DIR / "questions.json"))
    )

    def __init__(self) -> None:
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

    @property
    def is_production(self) -> bool:
        return self.ENV == "production"


settings = Settings()
