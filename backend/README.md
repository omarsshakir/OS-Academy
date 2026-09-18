# OS Academy server

FastAPI + SQLAlchemy. One process serves the **account API** and the **built web application**
(`dist/`), so pages and API share an origin: no CORS, and each site's refresh token can live in a
same-site httpOnly cookie.

This began as AIGoPath's backend. In OS Academy it serves four sites — AIGoPath (`programming`),
TurkishPath (`turkish`) and KurdishPath (`kurdish`) — **each with its own accounts**, plus progress
sync, the Exam Hall, administration and the server-side gate for every site.

## Run it

```bash
python -m pip install -r backend/requirements.txt
npm run build                              # the web app, into dist/
python backend/run.py                      # http://127.0.0.1:8000   (npm start)
python backend/run.py --reload             # restart on Python changes
```

For development use `npm run dev` from the project root (API + Vite with hot reload).

### Accounts

```bash
python backend/manage.py list-users [--site turkish]
python backend/manage.py create-user --role admin --email you@example.com [--name "Your Name"]
python backend/manage.py create-user --site turkish --email learner@example.com
python backend/manage.py promote --email someone@example.com [--site turkish]
python backend/manage.py copy-user --email learner@example.com --from programming --to turkish
python backend/seed.py [--list | --force-reset]      # accounts from seed_accounts.json
```

`create-user` asks for the password at a hidden prompt and never echoes or stores it in plain text;
with `--role admin` it creates an academy-wide administrator, so no site is chosen. `promote` makes
an existing account one, keeping its password. `copy-user` gives a learner a separate account on
another site with the same starting password, by copying the password hash. After that,
administrators manage every site's accounts in the web app.

| URL | What | Who |
|---|---|---|
| `/`, `/login`, `/learning`, `/profile`, `/settings` | the academy home and account pages | everyone |
| `/programming/login`, `/turkish/login`, `/kurdish/login` | each site's sign-in page | everyone |
| `/programming/*`, `/turkish/*`, `/kurdish/*` | the sites | that site's learners, and any administrator |
| `/programming/accounts`, `/turkish/accounts`, `/kurdish/accounts` | account administration, every site | administrators |
| `/api/docs` | interactive OpenAPI docs | administrators |
| `/api/health` | liveness + exam bank size | everyone |

## Accounts per site, administrators across them

- A learner account belongs to one site (`users.site`). An address is unique within a site and may
  exist, with a different password, on another.
- An administrator's account belongs to every site: `users.site` is `all` (`settings.ADMIN_SITE`).
  Their address is theirs alone across the academy, so a sign-in is never ambiguous — the server
  refuses to create or promote an account that would break that.
- Sign-in, refresh, sign-out and password changes live under `/api/{site}/auth`. Each site has its own
  refresh cookie — `algopath_refresh` (kept from AIGoPath, so existing sessions survive),
  `turkishpath_refresh`, `kurdishpath_refresh` — and an administrator's session has its own,
  `osacademy_refresh`, which every site accepts.
- Sign-in looks for this site's account first and an administrator's second, so one administrator
  password works from every sign-in page. Signing out anywhere ends their one session.
- Access tokens carry the scope that issued them: a learner's opens its own site, an administrator's
  opens all three.
- Administrators manage every site's accounts from any console, and can create an account for any
  site (`site` in the create payload; ignored for administrators, who belong to all).
- The audit log covers the academy, and each entry names the site it concerns.

### Upgrading an existing database

The schema is versioned with Alembic (`alembic/versions/`): `0001` is the baseline (it creates only
the tables a database lacks, so an existing database is adopted as it is), `0002` hardens the
examination tables (one live paper per learner and site enforced by a partial unique index, check
constraints, 64-bit seeds, history indexes). Development and tests migrate at startup; production
does not — `python backend/manage.py migrate` backs up, then upgrades, and the server refuses to start
on an out-of-date schema (`manage.py db-status` reports it). Nothing drops or recreates a table.

A database from before Alembic first gets `app/migrations.py`, in two steps. A database from before per-site accounts gets a
`site` column on `users` and `audit_log` (existing rows become `programming`), and email uniqueness
becomes per site. Then every administrator moves to the academy-wide scope (`site = 'all'`), keeping
its id, address, password hash and sessions — except one whose address another account also uses,
which is left alone and logged, because promoting it would make a sign-in ambiguous.
The SQLite file is first copied with SQLite's backup API to `backend/backups/`.

## What the server enforces

`app/pageguard.py` runs before every request:

| Request | Without a session of that site |
|---|---|
| a page under `/programming`, `/turkish` or `/kurdish` (except its `/login`) | 303 → that site's `/login?next=…` |
| `/assets/programming/*`, `/assets/turkish/*`, `/assets/kurdish/*` (each site's code and content) | 401 |
| `/kurdish/data/*`, `/turkish/audio/*` | 401 |
| `/{site}/accounts` | sign in; a learner is sent to the site's home |
| `/api/docs`, `/api/openapi.json` | an administrator of any site |

Everything under `/api/*` authenticates in its router with the Bearer access token of the site in
the path.

Static serving (`app/main.py`): files in `dist/` are served as they are; any other page URL returns
`index.html` for the browser router; missing files are real 404s; `/api/*` never falls through to the
app. Hashed public assets are cached for a year, each site's chunks and data are `private, no-cache`,
everything else revalidates. If `dist/` has not been built, pages explain how to build it and the API
still works.

## API

| Router | Endpoints |
|---|---|
| `auth` | `POST /api/{site}/auth/login`, `/refresh`, `/logout`, `/change-password`; `GET /api/{site}/auth/me` |
| `progress` | `GET`, `PUT`, `DELETE /api/{site}/progress` |
| `exam` | `GET /api/programming/exam/paper`, `POST …/paper/new`, `POST …/answer`, `POST …/reveal`, `GET …/progress`, `GET …/summary` |
| `accounts` | `POST /api/{site}/auth/register`, `POST …/verify-email`, `POST …/verify-email/resend`, `POST …/password-reset`, `POST …/password-reset/confirm` — the same account and session as `login` |
| `commerce` | `GET /api/commerce/products[/{slug}]` (public); `GET /api/{site}/commerce/access`, `…/enrollments`, `…/purchases[/{id}]`, `POST …/checkout`, `POST …/purchases/{id}/cancel`, `POST …/purchases/{id}/tx-hash` |
| `commerceadmin` | `/api/{site}/admin/commerce/…`: overview, products, purchases, payments, reviews (resolve), refunds, enrollments (grant/revoke), reconcile, provider check, ledger — administrators only; see documentation/PAYMENTS.md |
| `exams` | `GET /api/{site}/exams`, `POST …/start`, `GET …/attempt`, `GET …/attempt/{id}`, `POST …/attempt/{id}/answer`, `POST …/attempt/{id}/submit`, `GET …/history` — turkish, kurdish and english only |
| `examadmin` | `GET /api/{site}/admin/exams`, `GET/POST …/questions`, `PATCH/DELETE …/questions/{id}`, `GET …/attempts` |
| `admin` | `/api/{site}/admin/`: overview, users (create, update, password reset, unlock, delete), audit log; on programming also the results dashboard and exam progress reset |

### Progress sync

A signed-in account's learning progress is one row (`platform_progress`). A `PUT` carries
`{ "data": { key: value }, "base_revision": n }`:

- keys must start with the site's prefix (`algopath-`, `turkishpath:v1:`, `skk:v1:`) (422 otherwise);
- the write succeeds only if `base_revision` matches the stored revision (compare-and-set), else 409
  so the learner can choose which copy to keep;
- size is capped (`ALGOPATH_PROGRESS_MAX_BYTES`, default 5 MB; 413 otherwise).

### Exam integrity

The 300-question bank (`questions.json`) stays on the server. `GET …/exam/paper` returns 30 questions
with **no** answer and **no** explanation; `POST …/exam/answer` grades server-side and returns the key
only in its reply; answering a question that is not on your own paper is refused.
`GET …/exam/summary` reports headline figures without drawing a paper. Only AIGoPath accounts can use
the exam routes.

`questions.json` is generated data; its generator is not part of this repository.

### The graded language examinations

TurkishPath, KurdishPath and EnglishPath have a separate, stricter system
(`app/exambank.py`, `routers/exams.py`). A paper is 40 questions drawn from a
level's bank of 300, with a server-side deadline and a pass mark.

- **Selection and ordering are two independent random stages**, both server-side,
  from one `secrets`-derived seed stored on the attempt. Overlap between two
  candidates' papers is expected; identical papers, or a shared question at the
  same position, are not.
- **The answer key never leaves for an open paper.** `exambank.public_question()`
  drops `answer_index` and `explanation` until the attempt is submitted, and
  `POST …/answer` reports no correctness.
- **Marking reads the bank**, by the question ids stored on the attempt. The only
  value taken from the client is an option index.
- **The clock is the server's.** `expires_at` is set when the attempt is created;
  a late paper is marked on what was answered in time.
- Starting while a paper is live returns the live paper, so a candidate cannot
  abandon a hard draw and re-roll.
- **A handed-in paper is a record.** Submission snapshots the questions onto
  `exam_attempts.paper`; later edits to the bank change neither the review nor
  the breakdown.
- **Pass or fail is decided on the exact ratio** (`correct × 100 ≥ pass_mark ×
  size`), not on the rounded percentage shown to the learner.
- **Safe under concurrency, not just under one click.** Marking happens exactly
  once: submission claims the attempt with a conditional update, so ten
  simultaneous submits (or a timer firing as the learner presses Submit) mark it
  once, and every one of them gets that same result — a repeated submit is `200`
  with the stored result, because it is usually a retry after a lost response.
  Saves are an upsert on `(attempt, question)`, and a save that arrives after
  the paper is in gets `409`. Two simultaneous starts give one paper (a partial
  unique index backs the check).

Load the banks with `python backend/seed_exams.py` after building them with
`node scripts/exams/generate-banks.mjs`. The load is keyed on `(site, qid)`, so
it updates in place and a second run adds nothing; questions that vanish from a
rebuilt bank are deactivated with `--prune` rather than deleted, because sat
attempts name them by id. It refuses (unless `--force`) to change a question on
a paper that is being sat at that moment.

`backend/exam-banks/` holds answer keys and is git-ignored, like
`questions.json`. The generator is in the repository and is deterministic.

## Security posture

| Concern | Handling |
|---|---|
| Password storage | argon2id, rehashed on sign-in when parameters change; never stored or logged in plain text |
| Session | 30-minute JWT access token held in browser memory; 14-day opaque refresh token in an httpOnly, SameSite=Lax cookie per site |
| Site separation | learner accounts, cookies, tokens and saved progress are per site; administrators are academy-wide by design |
| Refresh tokens | stored as SHA-256 only; rotated on every use; replaying a used token revokes every session of that account |
| Rotation race | a token replaced by rotation in the last 60 s — two tabs opening together, a refresh retried after its response was lost — still loads pages and gets a session of its own, only if its successor is live; a token revoked by sign-out, reset or deactivation gets nothing |
| Brute force | 8 failed sign-ins lock an account for 15 minutes; 50 failed sign-ins per address per 5 minutes (successful ones never count, so a classroom behind one address signs in together) |
| Cross-site requests | no CORS grants; sign-in, refresh and sign-out refuse a foreign `Origin` (behind the SameSite=Lax cookie) |
| Client address | `request.client.host` only; uvicorn fills it from `X-Forwarded-For` only for `ALGOPATH_TRUSTED_PROXIES` |
| Abuse limits | per learner per minute: 20 exam starts, 300 answer saves, 30 submissions; 120 admin writes; 10 password changes per 15 minutes (429 with `Retry-After`) |
| Enumeration | identical response and comparable timing for a wrong password and an unknown address |
| Authorisation | `require_admin` on the admin router; the page guard for every site |
| Lockout-proofing | an admin cannot demote, disable or delete themselves; the last active admin cannot be removed |
| Injection | SQLAlchemy ORM; Pydantic validation on every payload |
| Static files | Starlette path checks; files outside `dist/` are never served (tested) |
| Audit | admin actions, sign-ins and lockouts with actor, target, site and IP |
| Headers | Content-Security-Policy listing exactly the hosts the sites use (`app/headers.py`), `nosniff`, `DENY` framing and `frame-ancestors 'none'`, `same-origin` referrer, Permissions-Policy (microphone for the academy's own speaking practice only; no camera or location), COOP, `no-store` on the API; HSTS in production |
| Errors | an unhandled error returns one plain sentence with a reference; the trace goes to the log only |
| Overload | at most pool + overflow − 2 API requests per worker at once (`app/concurrency.py`); the rest queue, then 503 with `Retry-After` — never a pool/thread deadlock |
| Deletion | `PRAGMA foreign_keys=ON`; deleting an account removes its papers, answers and saved progress; the audit log survives |

## Configuration

`backend/.env` (git-ignored). Variable names keep the `ALGOPATH_` prefix so existing configuration
keeps working. The full list is in the root [README](../README.md#configuration).

## Tests

```bash
python -m pytest backend/tests -q        # npm run test:api
# the same suite on PostgreSQL (the database name must contain "os_academy_test"):
OS_ACADEMY_TEST_DATABASE_URL=postgresql+psycopg2://…/os_academy_test python -m pytest backend/tests -q
```

They run against a throwaway database and a stand-in `dist/`, so they never touch `algopath.db`.

## Before this goes on the internet

Follow [documentation/DEPLOYMENT.md](../documentation/DEPLOYMENT.md): PostgreSQL, the environment
(`.env.example` lists every variable), `manage.py migrate`, `seed_exams.py`, the first administrator,
HTTPS through a reverse proxy, backups and the smoke tests. Production refuses to start without a
real secret key, on SQLite, with insecure cookies, or on an out-of-date schema.
