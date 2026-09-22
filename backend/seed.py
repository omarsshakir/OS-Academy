# -*- coding: utf-8 -*-
"""Create the initial accounts.

Idempotent: running it again reports what already exists and changes
nothing. It never overwrites a password — if an account is present, the
password in seed_accounts.json is ignored, so re-seeding cannot silently
undo a password someone has since changed.

Every account is academy-wide: one per address. A learner entry's site
("programming", "turkish", "kurdish" or "english"; programming when left out)
names the course that account opens, so the same address listed under two
sites is one account with two courses — the password of its first entry is
the one set. An entry with "role": "admin" opens every course, so its site is
ignored.

    python backend/seed.py               create anything missing
    python backend/seed.py --list        show what is in the database
    python backend/seed.py --force-reset re-apply the seeded passwords

To create a single account without writing its password to a file, use
`python backend/manage.py create-user` instead.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BACKEND_DIR.parent))

from backend.app.config import settings                          # noqa: E402
from backend.app.database import SessionLocal, create_all       # noqa: E402
from backend.app.enrollment import grant_admin_created, has_course_access  # noqa: E402
from backend.app.models import User                              # noqa: E402
from backend.app.security import hash_password, password_problems  # noqa: E402

SEED_FILE = BACKEND_DIR / "seed_accounts.json"


def load_accounts() -> list[dict]:
    if not SEED_FILE.exists():
        sys.exit(f"No seed file at {SEED_FILE}. Nothing to create.")
    data = json.loads(SEED_FILE.read_text(encoding="utf-8"))
    accounts = data.get("accounts", [])
    if not accounts:
        sys.exit("seed_accounts.json contains no accounts.")
    return accounts


def main() -> None:
    parser = argparse.ArgumentParser(description="Seed OS Academy accounts.")
    parser.add_argument("--list", action="store_true", help="show existing accounts and exit")
    parser.add_argument("--force-reset", action="store_true",
                        help="re-apply the seeded password to accounts that already exist")
    args = parser.parse_args()

    create_all()
    db = SessionLocal()
    try:
        if args.list:
            users = db.query(User).order_by(User.site, User.role.desc(), User.email).all()
            if not users:
                print("No accounts yet. Run without --list to create them.")
                return
            width = max(len(u.email_display) for u in users)
            print(f"{'SITE'.ljust(12)}  {'EMAIL'.ljust(width)}  ROLE      ACTIVE  LAST SIGN-IN")
            for u in users:
                last = u.last_login_at.strftime("%Y-%m-%d %H:%M") if u.last_login_at else "never"
                print(f"{u.site.ljust(12)}  {u.email_display.ljust(width)}  {u.role.ljust(8)}  "
                      f"{'yes' if u.is_active else 'no ':<6}  {last}")
            return

        created, existing, reset = [], [], []
        for entry in load_accounts():
            role = entry.get("role", "student")
            site = entry.get("site", "programming")
            if site not in settings.SITES:
                sys.exit(f"{entry.get('email', '?')}: unknown site {site!r} "
                         f"(expected one of {', '.join(settings.SITES)}).")
            # An administrator belongs to every site, so a named site is
            # theirs to ignore rather than to obey.
            if role == "admin":
                site = settings.ADMIN_SITE
            email_display = entry["email"].strip()
            email = email_display.lower()
            password = entry["password"]

            problems = password_problems(password)
            if problems:
                sys.exit(f"{site}/{email_display}: password " + "; ".join(problems) + ".")

            # One address is one account across the academy.
            matches = db.query(User).filter(User.email == email).all()
            user = next((row for row in matches if row.is_global), matches[0] if matches else None)
            if user is not None and user.role != role:
                sys.exit(f"{email_display}: that address already belongs to "
                         f"{'an administrator' if user.is_admin else 'a learner'}; "
                         "one address is one account across the academy.")
            label = f"{site}/{email_display}"
            if user is None:
                user = User(
                    site=settings.ACADEMY_SITE,
                    email=email,
                    email_display=email_display,
                    full_name=entry.get("full_name", "").strip(),
                    role=role,
                    password_hash=hash_password(password),
                    must_change_password=False,
                )
                db.add(user)
                db.flush()
                # Seeded accounts are made by the administrator who runs this,
                # so they open their course, as they always have.
                grant_admin_created(db, user, None, "seed.py", site=site)
                created.append(label)
            elif role == "student" and not has_course_access(db, user, site):
                # The same learner listed under another site: that course too.
                grant_admin_created(db, user, None, "seed.py", site=site)
                created.append(label + " (course added)")
            elif args.force_reset:
                user.password_hash = hash_password(password)
                user.failed_attempts = 0
                user.locked_until = None
                reset.append(label)
            else:
                existing.append(label)

        db.commit()

        for e in created:
            print(f"  created  {e}")
        for e in reset:
            print(f"  reset    {e}")
        for e in existing:
            print(f"  exists   {e}  (password left alone; --force-reset to re-apply)")

        for site in settings.SITES:
            total = db.query(User).filter(User.site == site).count()
            print(f"{site}: {total} learner account(s).")
        print(f"administrators (every site): "
              f"{db.query(User).filter(User.role == 'admin').count()}.")
        if created:
            print("\nThese passwords were supplied in plain text and are also in "
                  "seed_accounts.json.\nChange them from each site's accounts page once "
                  "everyone has signed in, and delete that file.")
    finally:
        db.close()


if __name__ == "__main__":
    main()
