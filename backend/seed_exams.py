# -*- coding: utf-8 -*-
"""Load the generated examination banks into the database.

    python backend/seed_exams.py                 # load every site
    python backend/seed_exams.py --site english  # one site
    python backend/seed_exams.py --list          # report what is loaded
    python backend/seed_exams.py --prune         # retire questions no longer
                                                 # in the generated bank

Build the banks first with:

    node scripts/exams/generate-banks.mjs

The load is keyed on (site, qid), so running it twice updates rather than
duplicates: a question whose wording was corrected in the generator is
rewritten in place, keeping its integer id. That matters because sat attempts
name their questions by integer id — reseeding must never repoint an old paper
at different content.

Questions that have disappeared from the generated bank are NOT deleted, for
the same reason. `--prune` deactivates them instead, so they stop being drawn
while old attempts stay markable.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from sqlalchemy import func, select                                   # noqa: E402

from backend.app.config import settings                               # noqa: E402
from backend.app.database import SessionLocal, create_all             # noqa: E402
from backend.app.models import ExamQuestion, utcnow                   # noqa: E402

BANK_DIR = Path(__file__).resolve().parent / "exam-banks"
BRAND = {"turkish": "TurkishPath", "kurdish": "KurdishPath", "english": "EnglishPath"}
LEVEL_CODE = {"a1": "A1", "a2": "A2", "b1": "B1", "b2": "B2", "c1": "C1", "c1plus": "C+"}

REQUIRED = ("qid", "site", "level", "kind", "prompt", "options", "answer_index")


def load_bank(site: str) -> list[dict]:
    path = BANK_DIR / f"{site}.json"
    if not path.exists():
        raise SystemExit(
            f"No bank at {path}.\n"
            "Build it first:  node scripts/exams/generate-banks.mjs"
        )
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, list) or not data:
        raise SystemExit(f"{path} does not contain a list of questions.")
    return data


def validate(rows: list[dict], site: str) -> None:
    """Refuse to load a bank that would produce an unanswerable question."""
    problems: list[str] = []
    seen: set[str] = set()
    for row in rows:
        missing = [field for field in REQUIRED if field not in row]
        if missing:
            problems.append(f"{row.get('qid', '?')}: missing {', '.join(missing)}")
            continue
        if row["qid"] in seen:
            problems.append(f"{row['qid']}: duplicate id")
        seen.add(row["qid"])
        if row["site"] != site:
            problems.append(f"{row['qid']}: site is {row['site']}, expected {site}")
        if row["level"] not in settings.EXAM_LEVELS:
            problems.append(f"{row['qid']}: unknown level {row['level']}")
        options = row["options"]
        if not isinstance(options, list) or len(options) < 3:
            problems.append(f"{row['qid']}: needs at least three options")
            continue
        if len(set(options)) != len(options):
            problems.append(f"{row['qid']}: two options are identical")
        if not 0 <= row["answer_index"] < len(options):
            problems.append(f"{row['qid']}: answer_index out of range")
    if problems:
        for problem in problems[:25]:
            print(f"  {problem}")
        raise SystemExit(f"\n{len(problems)} problem(s) in the {site} bank. Nothing loaded.")


def seed(sites: list[str], prune: bool) -> None:
    create_all()
    with SessionLocal() as db:
        for site in sites:
            rows = load_bank(site)
            validate(rows, site)

            existing = {
                q.qid: q for q in db.scalars(
                    select(ExamQuestion).where(ExamQuestion.site == site))
            }
            added = updated = revived = 0
            for row in rows:
                question = existing.get(row["qid"])
                fields = dict(
                    level=row["level"], kind=row["kind"],
                    category=row.get("category", "vocabulary"),
                    difficulty=row.get("difficulty", "core"),
                    prompt=row["prompt"], passage=row.get("passage", ""),
                    options=row["options"], answer_index=row["answer_index"],
                    explanation=row.get("explanation", ""),
                    source=row.get("source", ""),
                )
                if question is None:
                    db.add(ExamQuestion(site=site, qid=row["qid"], **fields))
                    added += 1
                    continue
                changed = any(getattr(question, name) != value
                              for name, value in fields.items())
                if not question.is_active:
                    question.is_active = True
                    revived += 1
                if changed:
                    for name, value in fields.items():
                        setattr(question, name, value)
                    question.updated_at = utcnow()
                    updated += 1

            retired = 0
            if prune:
                wanted = {row["qid"] for row in rows}
                for qid, question in existing.items():
                    if qid not in wanted and question.is_active:
                        question.is_active = False
                        retired += 1

            db.commit()
            note = f"  {BRAND[site]:14} {len(rows):5} questions   "
            note += f"added {added}, updated {updated}"
            if revived:
                note += f", reactivated {revived}"
            if retired:
                note += f", retired {retired}"
            print(note)


def report() -> None:
    create_all()
    with SessionLocal() as db:
        rows = db.execute(
            select(ExamQuestion.site, ExamQuestion.level, func.count(ExamQuestion.id))
            .where(ExamQuestion.is_active.is_(True))
            .group_by(ExamQuestion.site, ExamQuestion.level)
        ).all()
    counts = {(site, level): n for site, level, n in rows}
    target = settings.EXAM_BANK_TARGET
    print(f"\n  Examination banks  ·  {settings.EXAM_SIZE} questions per attempt\n")
    for site in settings.EXAM_SITES:
        total = sum(counts.get((site, level), 0) for level in settings.EXAM_LEVELS)
        print(f"  {BRAND[site]}  —  {total} questions")
        for level in settings.EXAM_LEVELS:
            count = counts.get((site, level), 0)
            mark = "ok" if count >= target else "SHORT"
            print(f"    {LEVEL_CODE[level]:3} {count:5} / {target}  {mark}")
        print("")


def main() -> None:
    parser = argparse.ArgumentParser(description="Load the language examination banks.")
    parser.add_argument("--site", choices=settings.EXAM_SITES, help="only this site")
    parser.add_argument("--prune", action="store_true",
                        help="deactivate questions no longer in the generated bank")
    parser.add_argument("--list", action="store_true", help="report what is loaded")
    args = parser.parse_args()

    if args.list:
        report()
        return

    sites = [args.site] if args.site else list(settings.EXAM_SITES)
    print("\n  Loading examination banks\n")
    seed(sites, args.prune)
    report()


if __name__ == "__main__":
    main()
