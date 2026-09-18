# OS Academy

**Learn. Practice. Build. Master.**

OS Academy brings four learning sites together under one interface and one design:

| Site | Brand | What it teaches | Sign-in |
|---|---|---|---|
| Programming | **AIGoPath** | Python, AI, cybersecurity, data analysis — 666 interactive levels, 3 reference libraries, Bug Bounty, Exam Hall, AI Tutor | own accounts · `/programming/login` |
| Turkish | **TurkishPath** | Turkish A1 → C1+ for Arabic and Kurdish speakers — 59 lessons, 4,880 words, grammar, pronunciation, spaced repetition | own accounts · `/turkish/login` |
| English | **EnglishPath** | English A1 → C1+ — 36 lessons, 756 words with IPA, 59 grammar points, 104 irregular verbs, the 44 sounds, reading and spaced repetition | own accounts · `/english/login` |
| Kurdish | **KurdishPath** | Sorani Kurdish for Arabic speakers — alphabet, 2,579 words, grammar, numbers, listening, 299 exercises | own accounts · `/kurdish/login` |

The home page leads to each site. Every site looks and navigates the same way — AIGoPath's
interface is the design reference — but each keeps its own content, its own sign-in page and its
own accounts, enforced by a real server.

---

## Run it

### Windows, one click

Double-click **`start-os-academy.bat`**. The first run installs what is missing, builds the app and
opens <http://127.0.0.1:8000>. Later runs start immediately.

After changing source code, run `npm run build` (or use development mode below).

### Development (hot reload)

```bash
npm install
python -m pip install -r backend/requirements.txt
npm run dev
```

Open the "Local:" address it prints (normally <http://localhost:5173>). `npm run dev` starts the API
on port 8000 and the Vite dev server (which proxies `/api` to the API). Ctrl+C stops both.

### Production-style

```bash
npm run build          # type-check and build the web app into dist/
npm start              # python backend/run.py — serves dist/ and the API on :8000
```

**Requirements:** Node.js 20+, Python 3.11+, and Chrome only for the browser test suites.

---

## Accounts

**Learners have an account per site; administrators have one for the whole academy.** AIGoPath,
TurkishPath and KurdishPath each have their own sign-in page and their own learner accounts, and each
requires signing in: one learner's AIGoPath password does not open TurkishPath, and the same address
can hold separate learner accounts on different sites.

An administrator is different on purpose. One account and one password sign in from any of the three
sign-in pages, count as signed in to every site at once, and manage every site's accounts from
any console — including adding a learner to any site. Signing out anywhere ends that one session
everywhere.

- **Existing AIGoPath accounts** carried over unchanged: learners became Programming accounts and
  administrators became academy-wide. In development the server upgrades the database on its first
  start, copying the previous database to `backend/backups/` beforehand; in production
  `python backend/manage.py migrate` does it, after a verified backup.
- **Accounts pages:** `/programming/accounts` (AIGoPath's original console, with Exam Hall results),
  `/turkish/accounts` and `/kurdish/accounts`. All three show every site's accounts.
- **The first administrator** is created from the command line — the password is typed at a hidden
  prompt:

  ```bash
  python backend/manage.py create-user --role admin --email you@example.com --name "Your Name"
  python backend/manage.py promote --email someone@example.com     # an existing account
  python backend/manage.py create-user --site turkish --email learner@example.com
  python backend/manage.py list-users
  ```

  If you already had an AIGoPath administrator, it opens every site now — nothing to create.
- **One address, one meaning.** An administrator's address is theirs across the academy: it cannot
  also be a learner's on any site, and a learner cannot be promoted while their address is in use on
  another site. Otherwise a sign-in could mean two different accounts.
- `npm run seed` creates the accounts listed in `backend/seed_accounts.json` if they are missing (an
  entry may name its `site`; without one it belongs to AIGoPath). That file and `backend/.env` are
  git-ignored — keep it that way.

Authentication is enforced by the server (argon2id passwords, short-lived in-memory access tokens,
a rotating httpOnly refresh cookie per site, lockouts, server-side gating of every site's pages, code
and data). See [`OS_ACADEMY_ARCHITECTURE.md`](OS_ACADEMY_ARCHITECTURE.md#authentication).

---

## Courses and payments

Each site is a course: AIGoPath, TurkishPath, EnglishPath and KurdishPath, **300 USD** each. Learners
create an account on a site's sign-up page (`/{site}/signup`), verify their email address, and buy the
course at `/courses`. Payment is USDT on TRON (TRC-20) straight to the academy's own OKX deposit
address; the server verifies each deposit with a read-only OKX API key before the course opens.
Learners whose accounts existed before courses were sold keep their access.

**Payments are off by default** and stay off until the checks in
**[documentation/PAYMENTS.md](documentation/PAYMENTS.md)** are complete. Administrators manage
purchases, the review queue, enrollments and prices at `/admin/payments`.

## Examinations

TurkishPath, KurdishPath and EnglishPath each have a graded examination at
every CEFR level, reached from the site's sidebar at `/{site}/exams`.

| | |
|---|---|
| Question banks | 300 per level × 6 levels × 3 sites = **5,400** |
| Questions per attempt | 40, drawn at random from that level's 300 |
| Time limit | 45 minutes (`ALGOPATH_EXAM_MINUTES`; `0` turns the clock off) |
| Pass mark | 60% (`ALGOPATH_EXAM_PASS_MARK`) |
| Marking | server-side, from the bank; a handed-in paper is frozen as a record |
| Language | EnglishPath in English; TurkishPath and KurdishPath in Arabic, interface and instructions |
| KurdishPath levels | **provisional** — derived from a three-way difficulty tag, not a CEFR ladder |

Both the selection and the order are decided on the server, per attempt, from
a random seed: two learners sitting the same level get a different forty in a
different order, and the answer key is not sent to the browser until the paper
is handed in.

The banks are derived from each site's own curriculum, so every translation,
example sentence and grammar point in a question is content the site already
teaches and already validates. They are built by a deterministic generator and
loaded into the database:

```bash
npm run exams:generate     # build backend/exam-banks/*.json from the curricula
npm run exams:validate     # check every bank: ids, options, answers, duplicates
npm run exams:seed         # load them into the database
npm run exams:report       # how many questions each level holds
```

Like `backend/questions.json`, the generated banks hold answer keys, so they
stay server-side and are not committed. Administrators manage them in the
browser at `/{site}/exam-bank`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | API + web app with hot reload |
| `npm run build` | Generate catalogs, type-check, production build to `dist/` |
| `npm start` | Run the server (API + built app) on :8000 |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm test` | API tests (pytest) + Turkish content validators |
| `npm run test:e2e` | Browser end-to-end suite against a built app (needs Chrome) |
| `npm run check:portability` | Case-exact imports and other Windows → Linux pitfalls |
| `npm run seed` | Create missing accounts from `backend/seed_accounts.json` |
| `python backend/manage.py …` | Create, copy and list accounts on a site |
| `npm run turkish:*` | TurkishPath's content, route, journey and responsive audits |

---

## Where things are

```
src/
  app/            application entry, routes, home, sign-in pages, My Learning, profile, settings
  shared/         the shell (layout), design system (theme, styles), per-site auth clients,
                  accounts console, progress aggregation and sync, components, icons, utilities
  programming/    AIGoPath: React host, dashboard, accounts console, migrated page logic, lesson data
  turkish/        TurkishPath: its React app, content and curriculum
  kurdish/        KurdishPath: React host and migrated page modules (legacy/)
  generated/      catalogs built from the content (npm run catalogs)
public/           static files, per site (programming/, turkish/, kurdish/) and brand/ logos
backend/          FastAPI server: site accounts, progress sync, Exam Hall, admin, page guard
workers/          Cloudflare Workers: AI Tutor and Kurdish text-to-speech proxy
scripts/          dev runner, catalog generator, CSS scoping, QA and audit scripts
documentation/    deployment, security and testing notes
_archive/         the pre-merge originals (with their git histories) and database backups
```

Full details: **[OS_ACADEMY_ARCHITECTURE.md](OS_ACADEMY_ARCHITECTURE.md)**.
What changed in the merge: **[OS_ACADEMY_MERGE_REPORT.md](OS_ACADEMY_MERGE_REPORT.md)**.

---

## Configuration

The server reads `backend/.env` (git-ignored) in development; production takes its environment from
the service (see [DEPLOYMENT.md](documentation/DEPLOYMENT.md)). **[`backend/.env.example`](backend/.env.example)
lists every variable with its default.** Variable names keep AIGoPath's `ALGOPATH_` prefix so existing
configuration keeps working; `SECRET_KEY` and `DATABASE_URL` are accepted unprefixed too.

| Variable | Default | Notes |
|---|---|---|
| `SECRET_KEY` / `ALGOPATH_SECRET_KEY` | random per run | **Required** in production (32+ characters) — otherwise everyone is signed out on restart |
| `ALGOPATH_ENV` | `development` | `production` enforces a real key, PostgreSQL, HTTPS-only cookies and deliberate migrations |
| `ALGOPATH_COOKIE_SECURE` | `0` | always on in production |
| `DATABASE_URL` / `ALGOPATH_DATABASE_URL` | `sqlite:///backend/algopath.db` | PostgreSQL in production: `postgresql+psycopg2://…` |
| `ALGOPATH_EXAM_SIZE` / `_MINUTES` / `_PASS_MARK` | `40` / `45` / `60` | the language examinations |
| `ALGOPATH_HOST` / `ALGOPATH_PORT` | `127.0.0.1` / `8000` | |
| `ALGOPATH_STATIC_ROOT` | `dist/` | the built web app |
| `ALGOPATH_SERVE_STATIC` | `1` | `0` for API only |
| `ALGOPATH_PROGRESS_MAX_BYTES` | `5000000` | per account |

---

## Deploying

**[documentation/DEPLOYMENT.md](documentation/DEPLOYMENT.md)** is the full procedure: PostgreSQL,
environment, `manage.py migrate` (backs up first), `seed_exams.py`, running several workers behind
an HTTPS reverse proxy, health checks, smoke tests, backups and restores. In short:

1. `pip install -r backend/requirements.txt`, `npm ci && npm run build`.
2. PostgreSQL, `SECRET_KEY`, `DATABASE_URL` and `ALGOPATH_ENV=production` in the service environment.
3. `python backend/manage.py migrate`, `python backend/seed_exams.py`, then create the first
   administrator with `backend/manage.py`.
4. `python backend/run.py --workers 4` behind nginx (or similar) with TLS. Serve the app from this
   server, never a static host: it is what keeps each site's pages, code and data behind its sign-in.
5. Add your production origin to the allow-lists in `workers/ai-tutor/worker.js` and
   `workers/kurdish-tts/tts-proxy.js`, and redeploy both workers.
