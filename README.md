# OS Academy

An open learning platform. Every course, module, lesson, exercise, level and examination is open
to everyone who visits — there is **no account, no sign-in, no enrolment and no administrator**.
A visitor opens a course and starts learning.

Four learning areas are served by one application: **Technology** (Python, AI, cybersecurity, data
analysis, application and interface development), **Turkish**, **English** and **Kurdish**
(Sorani), with explanations in English, Arabic and Kurdish. It is a React web app and a small
FastAPI server whose one job is the examinations: it draws each paper, times it and grades it, so
the answer keys never leave the server.

Licensed under the [MIT License](LICENSE).

**Contents** — [How it works](#how-it-works) · [Requirements](#requirements) ·
[Quick start](#quick-start) · [Configuration](#configuration) · [Examinations](#examinations) ·
[Progress](#progress-is-kept-in-the-browser) · [Testing](#testing) · [Deployment](#deployment) ·
[The GitHub Pages showcase](#the-github-pages-showcase) · [Operations](#operations) ·
[Data the server holds](#data-the-server-holds) · [What was removed](#what-was-removed) ·
[Contributing](#contributing)

---

## How it works

```
                 browser (React 18 + TypeScript + Vite)
                 lessons, exercises, progress (localStorage)
                                  |
                       HTTP/JSON, only for examinations
                                  |
                       FastAPI  (backend/app)
              Exam Hall papers · language examinations
           drawing · timing · marking · answer keys (server only)
                                  |
                        SQLAlchemy 2 + Alembic
                                  |
               PostgreSQL (production)  ·  SQLite (development)
```

- **Lessons need no server call.** Every course's content is part of the web app, and a learner's
  progress is written to their own browser's storage.
- **Examinations do.** A paper's questions go to the browser without their answers. An answer is
  marked on the server, and the correct answer and its explanation come back only once the
  question is answered (Exam Hall) or the paper is submitted (language examinations).
- **Each browser is anonymous.** To keep one person's papers apart from another's, the browser
  makes a random key the first time it sits an examination and sends it with each examination
  request (`X-OS-Learner`). It is not linked to a person or device, and the server stores only its
  SHA-256 hash. There are no cookies and no sessions.

Two Cloudflare Workers sit outside the application: an AI tutor relay and a Kurdish speech relay.
The site calls them by URL. Their source is not in this repository; it is kept and deployed
separately.

## Requirements

| | Development | Production |
|---|---|---|
| Python | 3.11+ | 3.11+ |
| Node.js | 22.12+ (24 LTS recommended) | same, to build the frontend |
| Database | SQLite, by default — nothing to install | PostgreSQL 14+ with `pg_dump`/`pg_restore`/`psql` |
| Web server | not needed (Vite dev server) | any reverse proxy; an nginx example is in `deploy/` |
| TLS | not needed | recommended; a public address, when set, must be `https://` |
| Chrome | only for the browser test suites | — |

**Two content files are not in this repository**, because they hold answer keys:

| File | What to do |
|---|---|
| `backend/questions.json` | The Exam Hall bank. A ten-question **sample** (`backend/questions.sample.json`) ships with the repo and is used automatically when this file is absent, so a fresh clone runs. Supply your own for real use, or point `ALGOPATH_QUESTIONS` at it. |
| `backend/exam-banks/*.json` | The language examination banks. Regenerate them — the generator is deterministic: `npm run exams:generate` |

## Quick start

```bash
git clone https://github.com/omarsshakir/OS-Academy.git
cd OS-Academy

# 1. Dependencies
python -m venv .venv
. .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r backend/requirements.txt
npm install

# 2. Database (SQLite by default) and the language examination banks
python backend/manage.py migrate
npm run exams:generate
python backend/seed_exams.py

# 3. Run it
npm run dev                   # frontend and backend together
```

Open the address Vite prints. Nothing needs to be configured, and there is nobody to sign in as.

## Configuration

Every setting is an environment variable, read from `backend/.env` in development
(`cp .env.example backend/.env`). `.env.example` lists all of them with placeholder values and
nothing real. Nothing in this repository hard-codes a domain, a server address or a credential.

In production, the ones that matter:

| Variable | What it is |
|---|---|
| `ALGOPATH_ENV=production` | Enforces the production rules below. |
| `DATABASE_URL` | A PostgreSQL database (`postgresql+psycopg2://…`). Defaults to a local SQLite file. |
| `ALGOPATH_PUBLIC_URL` | The academy's own `https://` address, used by the health check of the Cloudflare Workers. |
| `ALGOPATH_QUESTIONS` | Where the Exam Hall bank is, if not `backend/questions.json`. |
| `ALGOPATH_TRUSTED_PROXIES` | The reverse proxy's address, so per-address rate limits see the real client. |

Production refuses to start on an unsafe configuration: SQLite without an explicit override, a
non-HTTPS public URL, or any value still left as a `YOUR_…` placeholder. It also turns off the
interactive API documentation and automatic migrations.

There is no signing key, cookie or mail server to configure. A `SECRET_KEY`, cookie or SMTP
setting left over in an old environment file is ignored.

## Examinations

The numbers are settings rather than constants:

| | |
|---|---|
| Language examinations (Turkish, English, Kurdish) | 300 questions per level, six levels (A1–C1+) |
| A graded paper | 40 questions drawn per attempt, 45 minutes, passed at 60% |
| The Exam Hall (Technology) | 30 questions per paper, easy to hard, drawn from `questions.json` |

Every level is open to every visitor. What protects the examinations is on the server:

- questions and their order are drawn per attempt from a seed stored with the paper;
- a paper reaches the browser without its answers or explanations — a language paper's come back
  only once it is submitted, an Exam Hall question's once it is answered;
- timing and marking are server-side, a submitted paper is frozen as a snapshot, and submitting
  it again changes nothing;
- one browser has one live paper at a time, and cannot read, answer or submit another browser's
  (the server answers "not found");
- rate limits per browser (starts, answers, submissions per minute) and per address (new papers
  per hour) keep a script from filling the database.

The Kurdish curriculum mapping is provisional.

## Progress is kept in the browser

Completed lessons, exercise results, favourites, review cards, achievements and streaks are kept
in the visitor's own browser (`localStorage`). They are **not synchronised**: another browser or
another device starts fresh, and clearing the browser's data clears the progress. My Learning and
Settings say so, and Settings can reset one learning area at a time or forget the browser's
examination history.

The academy does not track visitors: no analytics, no third-party scripts, no cookies.

## Testing

```bash
python -m pytest backend/tests -q     # backend
npm run typecheck                     # TypeScript
npm run lint                          # ESLint
npm run build                         # production build
npm run exams:leak-check              # no answer key in dist/
npm run test:content                  # course and examination content
npm run check:portability             # case-exact imports (Windows -> Linux)
npm run test:e2e                      # browser end-to-end (needs Chrome)
npm run test:load                     # examination concurrency
```

- `npm run test:e2e` drives Chrome as a new visitor against the real server, on a throwaway
  database with synthetic examination banks: every course page, every technology, Turkish and
  English lesson, every Kurdish topic, every sidebar page, every examination level sat to a graded
  result, the answers withheld until submission, the removed account and administration pages
  and API answering "not found", My Learning and Settings, and phone layouts.
- `npm run exams:leak-check` looks through every file of a build for an answer bank, a question
  id or an Exam Hall explanation, and prints only counts and file names.
- The API suite expects the real 300-question Exam Hall bank in places; the shipped sample is too
  small for those tests.

GitHub Actions (`.github/workflows/ci.yml`) runs every suite above on each push to `main` and on
each pull request, so it needs the Exam Hall bank too. The bank never goes into the repository,
and it is too large for one GitHub secret (the limit is 48 KB), so it travels compressed across a
few secrets:

```bash
node scripts/ci/question-bank-secret.mjs encode
```

This writes one file per secret (`EXAM_HALL_QUESTIONS_1`, `EXAM_HALL_QUESTIONS_2`, …; the current
bank needs two) to a new folder outside the repository and prints the paths. Add each as a
repository secret under **Settings → Secrets and variables → Actions → New repository secret**,
with the name printed beside it and the file's whole contents as the value, then delete the
folder: it holds the answer keys. Run it again and replace every part whenever `questions.json`
changes. If a part is missing, stale or cut short, the workflow stops at its answer-bank step and
names it; it never prints the bank.

## Deployment

**The full platform is the FastAPI server.** It serves the built web app and the examination API
from one address, so a single process (or a few workers behind a reverse proxy) is the whole
academy. GitHub Pages cannot host it — see [the showcase](#the-github-pages-showcase).

`deploy/` holds examples, not a configuration tied to one server:

| | |
|---|---|
| `deploy/os-academy.env.template` | the production environment file, with placeholders |
| `deploy/nginx/*.conf` | an nginx reverse-proxy and TLS example, with rate limits — replace `example.com` |
| `deploy/systemd/*.service`, `*.timer` | units for the app, nightly backup and the health check |

The shape of a deployment:

1. A server with Python, Node.js and PostgreSQL.
2. `pip install -r backend/requirements.txt`, then `npm ci && npm run build`.
3. Put the Exam Hall bank at `backend/questions.json` (or set `ALGOPATH_QUESTIONS`), and build the
   language banks with `npm run exams:generate`.
4. Fill the environment file: `ALGOPATH_ENV=production`, a PostgreSQL `DATABASE_URL`, your
   `ALGOPATH_PUBLIC_URL` and `ALGOPATH_TRUSTED_PROXIES`.
5. `python backend/manage.py migrate` — it backs the database up first — then
   `python backend/seed_exams.py` to load the language banks.
6. Run `backend/run.py` under systemd (or any process manager) behind the reverse proxy, which
   terminates TLS.

Keep PostgreSQL bound to localhost. Expose only the ports you need.

**Upgrading an installation that had accounts.** Migration `0016` drops every account,
enrolment, progress-sync, email and commerce table, and re-keys the examination tables to the
anonymous learner key; examination history from accounts does not carry over. It cannot be
downgraded, so take a backup first (`python backend/backup.py create`; `manage.py migrate` also
copies a SQLite file before migrating). The old worker service (`os-academy-worker.service`) is
gone: stop and disable it, and remove `SECRET_KEY`, cookie and SMTP settings from the environment
file.

## The GitHub Pages showcase

GitHub Pages serves files only, so it cannot run the server, and **the showcase is not the
platform**. It publishes the home page, the course catalogue, each course's page, How It Works,
Learning Paths and About. Wherever the full site would open a lesson or an examination, the
showcase says that it runs on the full platform:

- if the repository variable `OS_ACADEMY_APP_URL` holds the full platform's `https://` address,
  every "Start learning" button and those pages link there;
- if it does not, the showcase says plainly that the full platform is not published at a public
  address, rather than linking to nothing.

The showcase never calls the API, and contains none of the course applications or their data.

`.github/workflows/pages.yml` builds it, checks it in a browser and publishes it on every push to
`main`. It needs a one-time setting in the repository: **Settings → Pages → Build and deployment →
Source: GitHub Actions**. Until that setting is changed GitHub also runs its own "pages build and
deployment", which publishes the raw source files (a blank page). The address of the full platform
is set under **Settings → Secrets and variables → Actions → Variables** as `OS_ACADEMY_APP_URL`.

To build and check it on your own machine:

```bash
npm run build:pages     # into dist/, for the sub-path /OS-Academy/
npm run test:pages      # opens it in Chrome, served the way GitHub Pages serves it
```

`dist/` is the normal build's folder as well, so run `npm run build` again before serving the full
academy from it.

## Operations

```bash
python backend/manage.py health                  # application and database
python backend/manage.py health --probe          # ... and the Cloudflare Workers
python backend/manage.py db-status               # the schema revision
python backend/manage.py migrate                 # back up, then upgrade
python backend/manage.py prune-attempts --days 365   # delete old finished anonymous sittings
python backend/seed_exams.py                     # load the language banks
python backend/backup.py create                  # a verified backup
python backend/backup.py restore <file> --into <url>   # into a NEW database, never in place
```

Every sitting is anonymous, so nobody can ask for theirs to be removed; run `prune-attempts`
from time to time (or from a timer) so finished sittings do not accumulate without end.

## Data the server holds

The server holds examination data only:

- the question banks, answer keys included;
- each sitting: the SHA-256 hash of the browser's random learner key, the questions drawn, the
  answers given and when, the score, and the frozen paper once it is submitted;
- the last result of each health check.

It holds no names, email addresses, passwords, accounts or lesson progress. Client addresses are
counted in memory for rate limiting and never stored, and the application log never records a
learner key, an address or an answer.

## What was removed

OS Academy used to be a private platform where a teacher created each student's account and
assigned their courses. That is gone, and nothing replaces it:

- **Accounts**: registration, sign-in and sign-out, passwords, password resets and setup links,
  sessions, cookies and refresh tokens, profiles, account email and the email worker.
- **Access control**: enrolments, course assignment and revocation, locked lessons and levels,
  and every "sign in to continue" redirect.
- **Administration**: the administrator console and its pages, the account, enrolment and
  examination-bank consoles, the administration API, and `manage.py` commands for users and
  courses. There is no hidden or alternative administrator route.
- **Commerce**: the long-unused product, payment and instalment tables.
- **The audit log** of administrators' actions, which had nothing left to record.
- **Server-side progress sync**: progress is the browser's own.

The recommended order of lessons and levels, the "continue where you left off" guidance, the
achievements and the learning tools are all still there, as guidance rather than gates. TurkishPath's
teacher tools (now **Öğretmen Araçları**, at `/turkish/teacher`) remain as a local authoring and
review tool that works in the visitor's own browser and controls no access.

## Contributing

Issues and pull requests are welcome. Before opening one:

```bash
python -m pytest backend/tests -q && npm run typecheck && npm run lint && npm run build
```

Please do not commit `backend/.env`, a real `questions.json`, the generated `backend/exam-banks/`,
database dumps, or anything else holding credentials or answer keys — `.gitignore` already
excludes them.
