# -*- coding: utf-8 -*-
"""Concurrency and load test for the examination API.

    python scripts/load/exam-load-test.py                       # throwaway SQLite, 100 students
    python scripts/load/exam-load-test.py --students 500 --workers 4 \\
        --database-url postgresql+psycopg2://user:pass@host:5432/os_academy_load

Real concurrency: every scenario creates all of its requests first, holds them
behind one start gate (an asyncio.Event) and releases them together, against a
real uvicorn server — several worker processes if asked — and a real database.
Nothing is a sequential loop.

There are no accounts: every student is a learner key, the random value a
browser keeps and sends as X-OS-Learner. All the students here share one
address (127.0.0.1), so the per-address ceilings on new papers, which exist
for the public site, are switched off for this run; the per-learner ones stay.

Scenarios (all by default; choose with --scenarios a,e,b,f,g,c,d,h):

  a  every student starts an A1 examination at once
  e  one student sends start x10, one answer x10 and submit x10, each at once
  b  every student saves an answer at once
  f  every student saves ten answers, all at once
  g  a mixed burst: starts on another site, saves, paper reads, history
  c  every paper's deadline passes, then every student polls twice at once
  d  a fresh set of papers, all submitted at once
  h  every student draws an Exam Hall paper at once, then answers one at once

Afterwards the database itself is checked: no learner with two live papers, no
question answered twice on one paper, no finished paper without its snapshot or
submission time, and no score that disagrees with the stored answers. The exit
code is non-zero if any of that fails, if any request got a 5xx or no answer,
or if the server logged an error while serving.

--database-url must name an EMPTY PostgreSQL database whose name contains
"load": the test fills it with examination papers and leaves them there.
Never point it at a database with real learners' papers in it.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import pathlib
import random
import secrets
import shutil
import signal
import subprocess
import sys
import tempfile
import time
from collections import Counter

try:
    import httpx
except ImportError:  # pragma: no cover
    sys.exit("This test needs httpx:  pip install -r backend/requirements.txt")

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "test-results" / "load"

ap = argparse.ArgumentParser(description="Concurrency and load test for the examination API.")
ap.add_argument("--database-url", default="", help="an EMPTY PostgreSQL database named *load*; "
                "default: a throwaway SQLite file")
ap.add_argument("--workers", type=int, default=1, help="uvicorn worker processes")
ap.add_argument("--students", type=int, default=100, help="students per language site")
ap.add_argument("--scenarios", default="a,e,b,f,g,c,d,h")
ap.add_argument("--port", type=int, default=0)
ap.add_argument("--timeout", type=float, default=60, help="client timeout per request, seconds")
args = ap.parse_args()
args.port = args.port or random.randint(8200, 8999)
BASE = f"http://127.0.0.1:{args.port}"
OUT.mkdir(parents=True, exist_ok=True)

# ----------------------------------------------------------------- database
if args.database_url:
    from sqlalchemy import create_engine, inspect
    from sqlalchemy.engine import make_url

    url = make_url(args.database_url)
    if not url.drivername.startswith("postgresql") or "load" not in (url.database or ""):
        sys.exit("--database-url must be a PostgreSQL database whose name contains 'load'.")
    probe = create_engine(args.database_url)
    try:
        if inspect(probe).get_table_names():
            sys.exit(f"{url.database} is not empty. Create a new, empty database for the load test.")
    finally:
        probe.dispose()
    DB_URL, DIALECT = args.database_url, "postgresql"
else:
    run_dir = pathlib.Path(tempfile.mkdtemp(prefix="os-academy-load-"))
    DB_URL, DIALECT = f"sqlite:///{(run_dir / 'load.db').as_posix()}", "sqlite"

ENV = {**{k: v for k, v in os.environ.items() if not k.startswith("ALGOPATH_")
          and k != "DATABASE_URL"},
       "ALGOPATH_DOTENV": "0", "ALGOPATH_DATABASE_URL": DB_URL, "ALGOPATH_ENV": "development",
       "ALGOPATH_SERVE_STATIC": "0", "PYTHONIOENCODING": "utf-8",
       # One address for every student: see the docstring.
       "ALGOPATH_EXAM_START_IP_LIMIT": "0", "ALGOPATH_EXAM_PAPER_IP_LIMIT": "0"}
# The Exam Hall bank, if this machine has it; otherwise the server uses the
# sample bank in the repository, which is enough for scenario h.
if os.environ.get("ALGOPATH_QUESTIONS"):
    ENV["ALGOPATH_QUESTIONS"] = os.environ["ALGOPATH_QUESTIONS"]

SEED = r'''
import json, os, sys
sys.path.insert(0, os.getcwd())
from backend.app.database import SessionLocal, migrate
from backend.app.models import ExamQuestion
migrate(backup=False)
db = SessionLocal()
for site in ("english", "turkish", "kurdish"):
    for row in json.load(open(f"backend/exam-banks/{site}.json", encoding="utf8")):
        db.add(ExamQuestion(**{k: row[k] for k in ("site", "qid", "level", "kind", "category",
               "difficulty", "prompt", "passage", "options", "answer_index", "explanation", "source")}))
db.commit()
'''
if not (ROOT / "backend" / "exam-banks" / "english.json").exists():
    sys.exit("Build the examination banks first:  node scripts/exams/generate-banks.mjs")
seeded = subprocess.run([sys.executable, "-c", SEED], cwd=ROOT, capture_output=True, text=True, env=ENV)
if seeded.returncode != 0:
    sys.exit("Preparing the database failed:\n" + seeded.stderr[-2000:])

# ------------------------------------------------------------------- server
LOG = OUT / "server.log"
log = open(LOG, "w", encoding="utf-8")
server = subprocess.Popen(
    [sys.executable, "-m", "uvicorn", "backend.app.main:app", "--host", "127.0.0.1",
     "--port", str(args.port), "--workers", str(args.workers), "--log-level", "info",
     "--no-access-log", "--timeout-keep-alive", "75"],
    cwd=ROOT, env=ENV, stdout=log, stderr=subprocess.STDOUT,
    start_new_session=(os.name != "nt"))


def stop() -> None:
    if server.poll() is not None:
        return
    if os.name == "nt":
        subprocess.run(["taskkill", "/pid", str(server.pid), "/T", "/F"], capture_output=True)
    else:
        os.killpg(server.pid, signal.SIGTERM)
        try:
            server.wait(15)
        except subprocess.TimeoutExpired:
            os.killpg(server.pid, signal.SIGKILL)


for _ in range(240):
    try:
        if httpx.get(f"{BASE}/api/health", timeout=2).status_code == 200:
            break
    except httpx.HTTPError:
        pass
    time.sleep(0.5)
else:
    stop()
    sys.exit(f"The server did not start; see {LOG}")
for _ in range(60):
    up = LOG.read_text(encoding="utf-8", errors="replace").count("Application startup complete")
    if up >= args.workers:
        break
    time.sleep(0.5)
# Errors are counted from here on: on Windows, uvicorn logs WinError 10022
# while starting extra workers, which is a platform quirk, not the application.
log.flush()
serving_from = LOG.stat().st_size
print(f"\n  {up} of {args.workers} worker(s) serving · {DIALECT} · {args.students} students per site\n")


# ----------------------------------------------------------------- measure
class Run:
    def __init__(self, name: str) -> None:
        self.name, self.times, self.codes, self.errors = name, [], Counter(), Counter()

    def report(self) -> None:
        t = sorted(self.times)
        pct = lambda p: t[min(len(t) - 1, int(p * len(t)))] * 1000 if t else 0  # noqa: E731
        print(f"  {self.name:48} n={len(t):5}  p50={pct(.5):7.0f}ms  p95={pct(.95):7.0f}ms  "
              f"p99={pct(.99):7.0f}ms  max={(t[-1] * 1000 if t else 0):7.0f}ms  codes={dict(self.codes)}"
              + (f"  errors={dict(self.errors)}" if self.errors else ""))


RUNS: list[Run] = []
FAILURES: list[str] = []


async def call(client, run, method, path, gate, **kw):
    await gate.wait()
    t0 = time.perf_counter()
    try:
        r = await client.request(method, path, **kw)
        run.codes[r.status_code] += 1
        return r
    except httpx.TimeoutException:
        run.errors["timeout"] += 1
    except httpx.HTTPError as e:
        run.errors[type(e).__name__] += 1
    finally:
        run.times.append(time.perf_counter() - t0)
    return None


def learner(key: str) -> dict:
    """What a browser sends: its own random learner key."""
    return {"X-OS-Learner": key}


async def main() -> None:
    limits = httpx.Limits(max_connections=2000, max_keepalive_connections=2000)
    async with httpx.AsyncClient(base_url=BASE, timeout=args.timeout, limits=limits) as c:

        async def burst(name, reqs):
            run, gate = Run(name), asyncio.Event()
            tasks = [asyncio.create_task(call(c, run, m, p, gate, **kw)) for m, p, kw in reqs]
            gate.set()
            out = await asyncio.gather(*tasks)
            run.report()
            RUNS.append(run)
            return out

        # A learner key per student and site, as separate browsers would hold.
        keys = {site: [secrets.token_urlsafe(32) for _ in range(args.students)]
                for site in ("english", "turkish", "kurdish")}
        eng = keys["english"]
        sc, S, attempts = set(args.scenarios.split(",")), "english", {}

        if "a" in sc:
            out = await burst(f"A: {len(eng)} students start A1 at once", [
                ("POST", f"/api/{S}/exams/start", {"json": {"level": "a1"}, "headers": learner(t)})
                for t in eng])
            attempts = {t: r.json() for t, r in zip(eng, out) if r is not None and r.status_code in (200, 201)}

        if "e" in sc and eng:
            t = eng[-1]
            out = await burst("E1: one student sends start x10 at once", [
                ("POST", f"/api/{S}/exams/start", {"json": {"level": "b1"}, "headers": learner(t)})] * 10)
            ids = {r.json()["id"] for r in out if r is not None and r.status_code in (200, 201)}
            print(f"    distinct papers returned: {len(ids)} (must be 1)")
            if len(ids) != 1:
                FAILURES.append(f"E1: {len(ids)} papers for one student")
            paper = attempts.get(t) or next((r.json() for r in out if r is not None and r.status_code in (200, 201)), None)
            if paper:
                q = paper["questions"][0]["id"]
                await burst("E2: one question answered x10 at once", [
                    ("POST", f"/api/{S}/exams/attempt/{paper['id']}/answer",
                     {"json": {"question_id": q, "choice_index": k % 3}, "headers": learner(t)}) for k in range(10)])
                out = await burst("E3: one paper submitted x10 at once", [
                    ("POST", f"/api/{S}/exams/attempt/{paper['id']}/submit", {"headers": learner(t)})] * 10)
                results = {(b["score"], b["submitted_at"]) for b in
                           (r.json() for r in out if r is not None and r.status_code == 200)}
                print(f"    distinct results: {len(results)} (must be 1)")
                if len(results) != 1:
                    FAILURES.append(f"E3: {len(results)} different results for one paper")
                attempts.pop(t, None)   # submitted: its later saves would rightly get 409

        live = [(t, a) for t, a in attempts.items() if a.get("status") == "in_progress"]
        if "b" in sc and live:
            await burst(f"B: {len(live)} students save an answer at once", [
                ("POST", f"/api/{S}/exams/attempt/{a['id']}/answer",
                 {"json": {"question_id": a["questions"][1]["id"], "choice_index": 1}, "headers": learner(t)})
                for t, a in live])

        if "f" in sc and live:
            await burst(f"F: {10 * len(live)} answer saves at once (10 each)", [
                ("POST", f"/api/{S}/exams/attempt/{a['id']}/answer",
                 {"json": {"question_id": a["questions"][k]["id"], "choice_index": k % 4}, "headers": learner(t)})
                for t, a in live for k in range(2, 12)])

        if "g" in sc and live:
            tur = keys["turkish"]
            reqs = [("POST", "/api/turkish/exams/start", {"json": {"level": "b1"}, "headers": learner(t)})
                    for t in tur[: args.students // 2]]
            for t, a in live:
                reqs += [("POST", f"/api/{S}/exams/attempt/{a['id']}/answer",
                          {"json": {"question_id": a["questions"][12]["id"], "choice_index": 2}, "headers": learner(t)}),
                         ("GET", f"/api/{S}/exams/attempt/{a['id']}", {"headers": learner(t)}),
                         ("GET", f"/api/{S}/exams/history", {"headers": learner(t)})]
            await burst(f"G: mixed workload ({len(reqs)} requests)", reqs)

        if "c" in sc and live:
            shift = ("expires_at - interval '2 hours'" if DIALECT == "postgresql"
                     else "datetime(expires_at, '-2 hours')")
            subprocess.run([sys.executable, "-c",
                            "import os,sys;sys.path.insert(0,os.getcwd())\n"
                            "from sqlalchemy import text\nfrom backend.app.database import SessionLocal\n"
                            "db=SessionLocal()\n"
                            f"db.execute(text(\"update exam_attempts set expires_at = {shift} "
                            "where site='english' and status='in_progress'\"))\ndb.commit()"],
                           cwd=ROOT, env=ENV, check=True)
            out = await burst(f"C: {2 * len(live)} polls hit {len(live)} papers just expired", [
                ("GET", f"/api/{S}/exams/attempt/{a['id']}", {"headers": learner(t)}) for t, a in live] * 2)
            seen = Counter(r.json()["status"] for r in out if r is not None and r.status_code == 200)
            print(f"    statuses seen: {dict(seen)} (all must be expired)")
            if set(seen) - {"expired"}:
                FAILURES.append(f"C: statuses {dict(seen)}")

        if "d" in sc:
            kur = keys["kurdish"]
            out = await burst(f"D-setup: {len(kur)} students start (KurdishPath)", [
                ("POST", "/api/kurdish/exams/start", {"json": {"level": "a2"}, "headers": learner(t)}) for t in kur])
            papers = [(t, r.json()) for t, r in zip(kur, out) if r is not None and r.status_code in (200, 201)]
            await burst(f"D: {len(papers)} students submit at once", [
                ("POST", f"/api/kurdish/exams/attempt/{a['id']}/submit", {"headers": learner(t)}) for t, a in papers])

        if "h" in sc:
            hall = keys["turkish"]
            out = await burst(f"H-setup: {len(hall)} students draw an Exam Hall paper at once", [
                ("GET", "/api/programming/exam/paper", {"headers": learner(t)}) for t in hall] * 2)
            drawn: dict[str, set] = {}
            first: dict[str, int] = {}
            for t, r in zip(hall * 2, out):
                if r is not None and r.status_code == 200:
                    body = r.json()
                    drawn.setdefault(t, set()).add(body["paper_id"])
                    first[t] = body["questions"][0]["id"]
                    if any(q.get("answer") is not None or q.get("explanation") for q in body["questions"]):
                        FAILURES.append("H: a paper carried answers before they were given")
            doubled = sum(1 for ids in drawn.values() if len(ids) > 1)
            print(f"    learners given two papers by one burst: {doubled} (must be 0)")
            if doubled:
                FAILURES.append(f"H: {doubled} learners were given two papers at once")
            await burst(f"H: {len(first)} Exam Hall answers at once", [
                ("POST", "/api/programming/exam/answer",
                 {"json": {"question_id": q, "choice_index": 0}, "headers": learner(t)}) for t, q in first.items()])


try:
    asyncio.run(main())
    CHECK = r'''
import json, os, sys
sys.path.insert(0, os.getcwd())
from sqlalchemy import text
from backend.app.database import SessionLocal
db = SessionLocal()
q = lambda s: db.execute(text(s)).all()
print(json.dumps({
 "two live papers for one learner": len(q("select 1 from exam_attempts where status='in_progress' group by learner_key, site having count(*) > 1")),
 "two live Exam Hall papers for one learner": len(q("select 1 from papers where is_active group by learner_key having count(*) > 1")),
 "an Exam Hall question answered twice": len(q("select 1 from answers group by paper_id, question_id having count(*) > 1")),
 "a question answered twice on one paper": len(q("select 1 from exam_responses group by attempt_id, question_id having count(*) > 1")),
 "finished without a snapshot": q("select count(*) from exam_attempts where status <> 'in_progress' and (paper is null or cast(paper as text) = '[]')")[0][0],
 "finished without a submission time": q("select count(*) from exam_attempts where status <> 'in_progress' and submitted_at is null")[0][0],
 "score disagreeing with the answers": q("select count(*) from exam_attempts a where status <> 'in_progress' and score <> (select count(*) from exam_responses r where r.attempt_id = a.id and r.is_correct)")[0][0],
}))
'''
    checked = subprocess.run([sys.executable, "-c", CHECK], cwd=ROOT, env=ENV, capture_output=True, text=True)
    state = json.loads(checked.stdout.strip().splitlines()[-1])
    print("\n  database afterwards:")
    for name, count in state.items():
        print(f"    {name:40} {count}")
        if count:
            FAILURES.append(f"database: {name} ({count})")
finally:
    stop()
    log.close()

for run in RUNS:
    broken = sum(n for code, n in run.codes.items() if code >= 500) + sum(run.errors.values())
    if broken:
        FAILURES.append(f"{run.name}: {broken} request(s) failed (5xx, timeout or connection error)")
served = LOG.read_text(encoding="utf-8", errors="replace")[serving_from:]
logged = {k: served.count(k) for k in ("Traceback", "IntegrityError", "OperationalError",
                                       "database is locked", "QueuePool limit", "unhandled error")}
logged = {k: v for k, v in logged.items() if v}
print(f"\n  server log while serving: {logged or 'no errors'}  ({LOG})")
if logged:
    FAILURES.append(f"server log: {logged}")
if not args.database_url:
    shutil.rmtree(run_dir, ignore_errors=True)

print("\n  " + ("PASSED" if not FAILURES else "FAILED:\n    " + "\n    ".join(FAILURES)) + "\n")
sys.exit(1 if FAILURES else 0)
