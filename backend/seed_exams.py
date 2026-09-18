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

A submitted paper is safe from all of this: it carries a snapshot of every
question as it was sat. A paper still being sat does not — it reads its
questions live. So the load refuses to change the wording, options or answer of
any question on a paper that is in progress right now, and says which. Run it
when no examination is being sat (or once those papers expire), or pass
`--force` to accept that those learners will see the corrected question.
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
from backend.app.models import ExamAttempt, ExamQuestion, utcnow      # noqa: E402

BANK_DIR = Path(__file__).resolve().parent / "exam-banks"
BRAND = {"turkish": "TurkishPath", "kurdish": "KurdishPath", "english": "EnglishPath"}
LEVEL_CODE = {"a1": "A1", "a2": "A2", "b1": "B1", "b2": "B2", "c1": "C1", "c1plus": "C+"}

REQUIRED = ("qid", "site", "level", "kind", "prompt", "options", "answer_index")

# What a learner reads and what they are marked against. A change to any of
# these under a paper being sat changes that paper mid-examination.
CONTENT = ("prompt", "passage", "options", "answer_index")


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


def on_live_papers(db, site: str) -> set[int]:
    """Ids of the questions on this site's papers that are being sat now."""
    ids: set[int] = set()
    for question_ids in db.scalars(
            select(ExamAttempt.question_ids).where(ExamAttempt.site == site,
                                                   ExamAttempt.status == "in_progress")):
        ids.update(question_ids or [])
    return ids


def existing_questions(db, site: str) -> dict[str, ExamQuestion]:
    return {q.qid: q for q in db.scalars(select(ExamQuestion).where(ExamQuestion.site == site))}


def refuse_live_changes(db, banks: dict[str, list[dict]]) -> None:
    """Stop before anything is written if a load would change a paper being sat.

    Checked for every site first, so a refusal leaves the whole database as it
    was rather than half loaded.
    """
    found: list[str] = []
    for site, rows in banks.items():
        live = on_live_papers(db, site)
        if not live:
            continue
        existing = existing_questions(db, site)
        clashes = [
            row["qid"] for row in rows
            if (question := existing.get(row["qid"])) is not None
            and question.id in live
            and any(getattr(question, name) != row.get(name, "") for name in CONTENT)
        ]
        if clashes:
            shown = ", ".join(clashes[:10]) + (" ..." if len(clashes) > 10 else "")
            found.append(f"  {BRAND[site]}: {len(clashes)} question(s) on a paper "
                         f"being sat right now would change: {shown}")
    if found:
        raise SystemExit(
            "\n" + "\n".join(found) + "\n\n"
            "  Nothing loaded. Run this when no examination is in progress, or pass\n"
            "  --force to accept that those learners will see the new wording.")


def seed(sites: list[str], prune: bool, force: bool = False) -> None:
    create_all()
    banks = {site: load_bank(site) for site in sites}
    for site, rows in banks.items():
        validate(rows, site)
    with SessionLocal() as db:
        if not force:
            refuse_live_changes(db, banks)
        for site, rows in banks.items():
            existing = existing_questions(db, site)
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
    parser.add_argument("--force", action="store_true",
                        help="rewrite questions even on papers being sat right now")
    args = parser.parse_args()

    if args.list:
        report()
        return

    sites = [args.site] if args.site else list(settings.EXAM_SITES)
    print("\n  Loading examination banks\n")
    seed(sites, args.prune, args.force)
    report()


if __name__ == "__main__":
    main()
