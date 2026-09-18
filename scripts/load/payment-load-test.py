# -*- coding: utf-8 -*-
"""Concurrency test for checkout and payment confirmation.

    python scripts/load/payment-load-test.py                     # throwaway SQLite, 100 learners
    python scripts/load/payment-load-test.py --learners 100 --workers 4 --processors 6 \\
        --database-url postgresql+psycopg2://user:pass@host:5432/os_academy_payload

Real concurrency, in the TEST payment environment with the simulated
provider (no real address, no real transaction):

  1. every learner opens a checkout at the same moment — and asks three times
     at once, as a double-clicking learner would;
  2. every learner checks their purchase at the same moment;
  3. a deposit arrives for every checkout, and several payment workers
     (separate processes) process all of them at the same time, repeatedly —
     the "same notification many times" case;
  4. deposits that reuse already-used transaction hashes arrive for new
     checkouts, processed concurrently;
  5. every learner checks again.

Then the database is checked: one checkout per learner, distinct amounts, one
payment per purchase, no transaction settling twice, one enrollment per
learner, exactly one confirmation and one email per purchase, and gross sales
of exactly learners x price. The exit code is non-zero on any violation, any
5xx or dropped request, or an error in the server log.

--database-url must name an EMPTY PostgreSQL database whose name contains
"load"; it is left filled with test data.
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
PASSWORD = "Payment-Load-Pass-9!x"
ADDRESS = "TEST-ONLY-LOAD-ADDRESS-NOT-A-WALLET"

ap = argparse.ArgumentParser(description="Concurrency test for checkout and payments.")
ap.add_argument("--database-url", default="")
ap.add_argument("--learners", type=int, default=100)
ap.add_argument("--workers", type=int, default=1, help="uvicorn worker processes")
ap.add_argument("--processors", type=int, default=4, help="payment worker processes racing")
ap.add_argument("--port", type=int, default=0)
args = ap.parse_args()
args.port = args.port or random.randint(8200, 8999)
BASE = f"http://127.0.0.1:{args.port}"
OUT.mkdir(parents=True, exist_ok=True)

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
    DB_URL = args.database_url
else:
    run_dir = pathlib.Path(tempfile.mkdtemp(prefix="os-academy-payload-"))
    DB_URL = f"sqlite:///{(run_dir / 'load.db').as_posix()}"

ENV = {**{k: v for k, v in os.environ.items()
          if not k.startswith(("ALGOPATH_", "PAYMENT", "OKX_")) and k not in ("DATABASE_URL", "SECRET_KEY")},
       "ALGOPATH_DOTENV": "0", "ALGOPATH_DATABASE_URL": DB_URL,
       "ALGOPATH_SECRET_KEY": secrets.token_urlsafe(48), "ALGOPATH_ENV": "development",
       "ALGOPATH_SERVE_STATIC": "0", "ALGOPATH_IN_PROCESS_WORKER": "0",
       "ALGOPATH_CHECKOUT_LIMIT": "1000", "ALGOPATH_PURCHASE_READ_LIMIT": "10000",
       "ALGOPATH_EMAIL_OUTBOX_DIR": str(OUT / "outbox"),
       "PAYMENTS_ENABLED": "1", "PAYMENT_ENVIRONMENT": "test", "PAYMENT_PROVIDER": "simulated",
       "PAYMENT_RECEIVING_ADDRESS": ADDRESS, "PYTHONIOENCODING": "utf-8"}

SEED = r'''
import os, sys
sys.path.insert(0, os.getcwd())
from backend.app.database import SessionLocal, create_all
from backend.app.models import User, utcnow
from backend.app.security import hash_password
create_all()
db = SessionLocal()
h = hash_password(os.environ["LOAD_PW"])
for i in range(int(os.environ["LOAD_N"])):
    e = f"payer{i:04d}@payment-load-qa.com"
    db.add(User(site="english", email=e, email_display=e, full_name=f"Payer {i}", role="student",
                password_hash=h, signup_source="self", email_verified_at=utcnow()))
db.commit()
'''
seeded = subprocess.run([sys.executable, "-c", SEED], cwd=ROOT, capture_output=True, text=True,
                        env={**ENV, "LOAD_PW": PASSWORD, "LOAD_N": str(args.learners)})
if seeded.returncode != 0:
    sys.exit("Preparing the database failed:\n" + seeded.stderr[-2000:])

LOG = OUT / "payment-server.log"
log = open(LOG, "w", encoding="utf-8")
server = subprocess.Popen(
    [sys.executable, "-m", "uvicorn", "backend.app.main:app", "--host", "127.0.0.1",
     "--port", str(args.port), "--workers", str(args.workers), "--log-level", "info",
     "--no-access-log", "--timeout-keep-alive", "75"],
    cwd=ROOT, env=ENV, stdout=log, stderr=subprocess.STDOUT, start_new_session=(os.name != "nt"))


def stop() -> None:
    if server.poll() is not None:
        return
    if os.name == "nt":
        subprocess.run(["taskkill", "/pid", str(server.pid), "/T", "/F"], capture_output=True)
    else:
        os.killpg(server.pid, signal.SIGTERM)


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
time.sleep(2 if args.workers > 1 else 0.5)
log.flush()
serving_from = LOG.stat().st_size

FAILURES: list[str] = []
RUNS = []


class Run:
    def __init__(self, name):
        self.name, self.times, self.codes, self.errors = name, [], Counter(), Counter()

    def report(self):
        t = sorted(self.times)
        pct = lambda p: t[min(len(t) - 1, int(p * len(t)))] * 1000 if t else 0  # noqa: E731
        print(f"  {self.name:52} n={len(t):4}  p50={pct(.5):6.0f}ms  p95={pct(.95):6.0f}ms  "
              f"p99={pct(.99):6.0f}ms  codes={dict(self.codes)}"
              + (f"  errors={dict(self.errors)}" if self.errors else ""))


async def call(client, run, method, path, gate, **kw):
    await gate.wait()
    t0 = time.perf_counter()
    try:
        r = await client.request(method, path, **kw)
        run.codes[r.status_code] += 1
        return r
    except httpx.HTTPError as e:
        run.errors[type(e).__name__] += 1
    finally:
        run.times.append(time.perf_counter() - t0)
    return None


def processors(rounds: int = 3) -> float:
    """Several payment workers, as separate processes, processing at once."""
    code = ("import os,sys;sys.path.insert(0,os.getcwd())\n"
            "from backend.app.payments import jobs\n"
            f"for _ in range({rounds}): jobs.poll()\n")
    started = time.perf_counter()
    procs = [subprocess.Popen([sys.executable, "-c", code], cwd=ROOT, env=ENV,
                              stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
             for _ in range(args.processors)]
    for p in procs:
        out, err = p.communicate()
        if p.returncode != 0:
            FAILURES.append(f"a payment worker failed: {err[-400:]}")
    return time.perf_counter() - started


def add_deposits(rows: list[dict]) -> None:
    code = ("import json,os,sys;sys.path.insert(0,os.getcwd())\n"
            "from backend.app.database import SessionLocal\n"
            "from backend.app.models import TestDeposit, utcnow\n"
            "db=SessionLocal()\n"
            "for r in json.loads(os.environ['ROWS']):\n"
            "    db.add(TestDeposit(dep_id=r['dep'], tx_hash=r['tx'], ccy='USDT', chain='USDT-TRC20',\n"
            f"        to_address='{ADDRESS}', from_ref='', amount=r['amount'], state='2',\n"
            "        confirmations=30, ts=utcnow()))\n"
            "db.commit()\n")
    r = subprocess.run([sys.executable, "-c", code], cwd=ROOT, env={**ENV, "ROWS": json.dumps(rows)},
                       capture_output=True, text=True)
    if r.returncode:
        FAILURES.append("could not add deposits: " + r.stderr[-400:])


async def main() -> dict:
    limits = httpx.Limits(max_connections=1000, max_keepalive_connections=1000)
    async with httpx.AsyncClient(base_url=BASE, timeout=60, limits=limits) as c:
        async def burst(name, reqs):
            run, gate = Run(name), asyncio.Event()
            tasks = [asyncio.create_task(call(c, run, m, p, gate, **kw)) for m, p, kw in reqs]
            gate.set()
            out = await asyncio.gather(*tasks)
            run.report()
            RUNS.append(run)
            return out

        emails = [f"payer{i:04d}@payment-load-qa.com" for i in range(args.learners)]
        out = await burst("sign-in: every learner at once", [
            ("POST", "/api/english/auth/login", {"json": {"email": e, "password": PASSWORD}}) for e in emails])
        tokens = [r.json()["access_token"] for r in out if r is not None and r.status_code == 200]
        auth = [{"Authorization": f"Bearer {t}"} for t in tokens]

        # 1. checkout, three times at once per learner
        out = await burst(f"1: {len(auth)} learners open checkout, 3x each, at once", [
            ("POST", "/api/english/commerce/checkout", {"json": {"product": "englishpath", "price": 1},
                                                        "headers": h}) for h in auth for _ in range(3)])
        by_learner: dict[int, set] = {}
        for i, r in enumerate(out):
            if r is not None and r.status_code in (200, 201):
                by_learner.setdefault(i // 3, set()).add((r.json()["id"], r.json()["amount_due"]))
        doubles = [k for k, v in by_learner.items() if len(v) != 1]
        if doubles:
            FAILURES.append(f"{len(doubles)} learner(s) got more than one checkout")
        purchases = [next(iter(v)) for _, v in sorted(by_learner.items())]
        amounts = [a for _, a in purchases]
        print(f"    checkouts: {len(purchases)}; distinct amounts: {len(set(amounts))} (must equal checkouts)")
        if len(set(amounts)) != len(purchases) or len(purchases) != len(auth):
            FAILURES.append("checkout amounts are not all distinct, or a learner got none")
        if any(not a.startswith("300.") or a == "300.00" for a in amounts):
            FAILURES.append("an amount is not 300 plus an identifier")

        # 2. status checks
        await burst(f"2: {len(purchases)} status checks at once", [
            ("GET", f"/api/english/commerce/purchases/{pid}", {"headers": h})
            for (pid, _), h in zip(purchases, auth)])

        # 3. a deposit for every checkout; several workers confirm at once, repeatedly
        rows = [{"dep": f"load-{secrets.token_hex(6)}", "tx": secrets.token_hex(32), "amount": a}
                for a in amounts]
        add_deposits(rows)
        took = processors(rounds=3)
        print(f"  3: {len(rows)} deposits confirmed by {args.processors} racing workers x3 rounds: "
              f"{took:.1f} s")

        # 4. the same transactions reported again as new deposits: they must be
        #    recognised as duplicates, never settle anything a second time
        replay = [{"dep": f"replay-{secrets.token_hex(6)}", "tx": rows[i]["tx"],
                   "amount": rows[i]["amount"]} for i in range(min(20, len(rows)))]
        add_deposits(replay)
        processors(rounds=2)

        # 5. status checks again
        out = await burst(f"5: {len(purchases)} status checks after confirmation", [
            ("GET", f"/api/english/commerce/purchases/{pid}", {"headers": h})
            for (pid, _), h in zip(purchases, auth)])
        statuses = Counter(r.json()["status"] for r in out if r is not None and r.status_code == 200)
        print(f"    statuses: {dict(statuses)} (all must be confirmed)")
        if set(statuses) != {"confirmed"}:
            FAILURES.append(f"statuses after confirmation: {dict(statuses)}")
        return {"learners": len(auth)}


try:
    info = asyncio.run(main())
    CHECK = r'''
import json, os, sys
sys.path.insert(0, os.getcwd())
from sqlalchemy import text
from backend.app.database import SessionLocal
db = SessionLocal()
q = lambda s: db.execute(text(s)).all()
one = lambda s: db.execute(text(s)).scalar()
print(json.dumps({
 "learners with two open checkouts": len(q("select 1 from purchases where status in ('pending','detected','confirming') group by user_id, product_id having count(*) > 1")),
 "amounts shared by two checkouts": len(q("select 1 from purchases group by environment, network, receiving_address, amount_due_micros having count(*) > 1")),
 "purchases settled by two payments": len(q("select 1 from payments where purchase_id is not null group by purchase_id having count(*) > 1")),
 "transactions settling two purchases": len(q("select 1 from payments where purchase_id is not null and tx_hash <> '' group by tx_hash having count(*) > 1")),
 "learners with two enrollments": len(q("select 1 from course_enrollments group by user_id, product_id having count(*) > 1")),
 "purchases confirmed twice in the ledger": len(q("select 1 from commerce_events where kind = 'purchase.confirmed' group by purchase_id having count(*) > 1")),
 "confirmation emails queued twice": len(q("select 1 from email_outbox where kind = 'payment_confirmed' group by to_address having count(*) > 1")),
 "confirmed purchases": one("select count(*) from purchases where status = 'confirmed'"),
 "active purchase enrollments": one("select count(*) from course_enrollments where source = 'purchase' and status = 'active'"),
 "gross cents": one("select coalesce(sum(price_cents), 0) from purchases where status = 'confirmed'"),
 "replayed transactions sent to review": one("select count(*) from payments where provider_ref like 'replay-%' and match_status = 'review'"),
 "replayed transactions that settled": one("select count(*) from payments where provider_ref like 'replay-%' and purchase_id is not null"),
}))
'''
    checked = subprocess.run([sys.executable, "-c", CHECK], cwd=ROOT, env=ENV, capture_output=True, text=True)
    state = json.loads(checked.stdout.strip().splitlines()[-1])
    print("\n  database afterwards:")
    n = info["learners"]
    expect = {"confirmed purchases": n, "active purchase enrollments": n, "gross cents": n * 30000,
              "replayed transactions that settled": 0}
    for name, value in state.items():
        print(f"    {name:44} {value}")
        want = expect.get(name, 0)
        if name == "replayed transactions sent to review":
            if value != min(20, n):
                FAILURES.append(f"{name}: {value}, expected {min(20, n)}")
        elif value != want:
            FAILURES.append(f"{name}: {value}, expected {want}")
finally:
    stop()
    log.close()

for run in RUNS:
    broken = sum(v for k, v in run.codes.items() if k >= 500) + sum(run.errors.values())
    if broken:
        FAILURES.append(f"{run.name}: {broken} request(s) failed")
served = LOG.read_text(encoding="utf-8", errors="replace")[serving_from:]
logged = {k: served.count(k) for k in ("Traceback", "IntegrityError", "OperationalError",
                                       "database is locked", "unhandled error")}
logged = {k: v for k, v in logged.items() if v}
print(f"\n  server log while serving: {logged or 'no errors'}")
if logged:
    FAILURES.append(f"server log: {logged}")
if not args.database_url:
    shutil.rmtree(run_dir, ignore_errors=True)
print("\n  " + ("PASSED" if not FAILURES else "FAILED:\n    " + "\n    ".join(FAILURES)) + "\n")
sys.exit(1 if FAILURES else 0)
