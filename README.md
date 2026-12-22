# OS Academy

A private teaching platform. One administrator — the teacher — creates each student's account,
assigns the courses that student will study, and can withdraw a course or close an account at any
time. Students sign in, study their lessons, sit examinations and track their progress.

There is **no public registration**: nobody can create an account, and the registration endpoint
does not exist rather than being switched off. There is no payment system, no checkout and no
pricing — access is a decision the teacher makes.

Four courses are served by one application: **AIGoPath** (programming, AI and cybersecurity),
**TurkishPath**, **EnglishPath** and **KurdishPath** (Sorani) — a React web app, a FastAPI server
that owns accounts, progress and examinations, a relational database, and a small background
worker that sends email.

Licensed under the [MIT License](LICENSE).

**Contents** — [Architecture](#architecture) · [Requirements](#requirements) ·
[Quick start](#quick-start) · [Configuration](#configuration) · [Email](#email) ·
[Student accounts](#student-accounts) · [Course access](#course-access) ·
[Examinations](#examinations) · [Testing](#testing) · [Deployment](#deployment) ·
[The GitHub Pages showcase](#the-github-pages-showcase) · [Operations](#operations) ·
[Data you hold](#data-you-hold) · [Contributing](#contributing)

---

## Architecture

```
                         browser (React 18 + TypeScript + Vite)
                                        |
                                    HTTP/JSON
                                        |
                         FastAPI  (backend/app)
            ┌───────────────────────────┼───────────────────────────┐
         accounts                  examinations                  content
     auth, enrollments,         papers, answers,            courses, lessons,
     audit log                  marking, timing             question banks
                                        |
                              SQLAlchemy 2 + Alembic
                                        |
                    PostgreSQL (production)  ·  SQLite (development)
                                        |
                          background worker (backend/worker.py)
                                     sends email
```

Two Cloudflare Workers sit outside the application: an AI tutor relay and a Kurdish speech relay.
The site calls them by URL. Their source is not in this repository; it is kept and deployed
separately, with `wrangler deploy`.

**How access works.** Signing in proves who you are. Which courses you may open is an enrollment
(`course_enrollments`) — one row per course, created when the teacher assigns it. Every page,
asset and API call checks it server-side; the interface's own checks only decide what to draw.
Administrators open everything, from their role.

## Requirements

| | Development | Production |
|---|---|---|
| Python | 3.11+ | 3.11+ |
| Node.js | 22.12+ (24 LTS recommended) | same, to build the frontend |
| Database | SQLite, by default — nothing to install | PostgreSQL 14+ with `pg_dump`/`pg_restore`/`psql` |
| Web server | not needed (Vite dev server) | any reverse proxy; an nginx example is in `deploy/` |
| TLS | not needed | required — the app refuses insecure cookies in production |
| SMTP | not needed (email is written to `backend/outbox/`) | an SMTP account, so students can be sent their setup links |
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

# 1. Python dependencies
python -m venv .venv
. .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r backend/requirements.txt

# 2. Configuration — copy the example and set SECRET_KEY
cp .env.example backend/.env
python -c "import secrets; print(secrets.token_urlsafe(48))"   # paste into SECRET_KEY

# 3. Database (SQLite by default) and the language banks
python backend/manage.py migrate
npm install
npm run exams:generate

# 4. Yourself: the first administrator
python backend/manage.py create-user --email you@example.com --role admin --name 'Your Name'
# it asks for the password twice, at a hidden prompt

# 5. Run it
npm run dev                   # frontend and backend together
```

Then open the address Vite prints and sign in as the administrator you just created. Your students
come next: see [Student accounts](#student-accounts).

## Configuration

Every setting is an environment variable, read from `backend/.env` in development. `.env.example`
lists all of them with placeholder values and nothing real. Nothing in this repository hard-codes a
domain, a server address or a credential.

The ones you cannot skip:

| Variable | What it is |
|---|---|
| `SECRET_KEY` | Signs sessions. At least 32 characters, generated randomly. Production refuses to start with a placeholder or a short one. |
| `DATABASE_URL` | Defaults to a local SQLite file. Point it at PostgreSQL for production. |
| `ALGOPATH_PUBLIC_URL` | Your site's own `https://` address. Used in the links inside email, and in the Workers' allow-list. |
| `ALGOPATH_SMTP_*`, `ALGOPATH_EMAIL_FROM` | Email delivery. See [Email](#email). |

Production refuses to start on an unsafe configuration: a weak or placeholder `SECRET_KEY`, SQLite
without an explicit override, a non-HTTPS public URL, insecure cookies, or any value still left as
a `YOUR_…` placeholder. That is deliberate — failing to boot is better than running unsafely.

## Email

Email matters more here than in a public site, because it is how a new student receives the link
that lets them choose a password.

| | |
|---|---|
| **Configured** (`ALGOPATH_SMTP_HOST`, `ALGOPATH_EMAIL_FROM`) | Messages are queued in the database and sent by the worker, which retries a mail server that is down. |
| **Not configured, development** | Messages are written to `backend/outbox/` as `.eml` files instead of being sent. The interface says so rather than implying a message was delivered. |
| **Not configured, production** | Nothing is sent, and the console says so plainly. Accounts can still be created — set a password yourself and pass it on. |

Check it before you rely on it:

```bash
python backend/manage.py email-check      # does SMTP accept us?
```

A message carrying a one-time link is marked sensitive, and its body is blanked once it has been
sent, so the database does not keep usable links.

## Student accounts

Everything happens in the console at `/admin/users`, or from the command line.

### Creating one

The console's **Create account** dialog asks for an address, a name, and the courses to assign.
How the student gets in is the first choice, and the default is the better one:

| Choice | What happens |
|---|---|
| **Email a link** (default) | The account is made with a password nobody knows, and the student is emailed a single-use link that expires. They choose their own password. No password is ever written down, sent, or held by you. |
| **Generate a password** / **Set one myself** | You are shown the password once — the server keeps only its hash — and pass it on yourself. The student must change it at first sign-in. Use this when email cannot be delivered. |

The reply tells you what actually happened to the message: that it was sent, that development
wrote it to the outbox, or that nothing could be sent at all. It never shows you the link: that is
a credential, and the only copy belongs in the student's inbox.

From the command line, which always sets a password:

```bash
python backend/manage.py create-user --email student@example.com --role student \
    --site english --name 'Student Name'
```

### Afterwards

On an account's page you can edit it, set a new password, **send another setup link** if the first
expired, unlock it after too many failed sign-ins, deactivate it, or delete it.

**Deactivating** is how you close an account: it ends every session at once and refuses the next
sign-in, while keeping the account's courses, progress and examination history exactly as they
are. Reactivating opens the door again with everything still there. Deleting removes the account
itself. Both are recorded in the audit log.

An account whose standing is not `approved` — one from before this academy was private, when
visitors could sign themselves up — reaches nothing until you press **Restore access** on its
page.

Some rules worth knowing:

- Nothing a student sends can change their own role, standing, or anyone else's. The fields that
  could are only on the administrator's own routes, which refuse everyone else.
- An administrator cannot change their own standing, and cannot change another administrator's:
  an administrator's access comes from their role.
- An account an administrator creates is usable immediately; there is no queue and nothing to
  approve.

## Course access

One enrollment per course, so each can be withdrawn on its own.

```bash
# assign, from the command line
python backend/manage.py grant-course --email student@example.com --site turkish
```

In the console, an account's page lists the courses it holds, with a **Grant a course** control and
a **Revoke** control beside each one. Revoking one course leaves the others untouched, and keeps
the student's progress and examination history — if you grant it again, their work is still there.

Nobody is given every course by default. A new account holds exactly the courses you name.

## Examinations

Unchanged by any of the above, and worth stating because the numbers are settings rather than
constants:

| | |
|---|---|
| Language examinations | 300 questions per level, six levels (A1–C1+) |
| A graded paper | 40 questions drawn per attempt, 45 minutes, passed at 60% |
| The Exam Hall | 30 questions per paper, drawn from `questions.json` |

Timing and marking are server-side, questions and their order are drawn per attempt from a seed
stored with the paper, a submitted paper is frozen as a snapshot, and a second submission of the
same paper is refused. The Kurdish curriculum mapping is provisional.

## Testing

```bash
python -m pytest backend/tests -q     # backend: 354 tests
npm run typecheck                     # TypeScript
npm run lint                          # ESLint
npm run build                         # production build
npm run test:content                  # course and examination content
npm run check:portability             # case-exact imports (Windows -> Linux)
npm run test:e2e                      # browser end-to-end (needs Chrome)
npm run test:load                     # examination concurrency
```

The API, load and end-to-end suites expect the real 300-question Exam Hall bank; seven API tests
fail against the ten-question sample. GitHub Actions (`.github/workflows/ci.yml`) runs every suite
above on each push to `main` and on each pull request, so it needs the bank too. The bank never
goes into the repository, and it is too large for one GitHub secret (the limit is 48 KB), so it
travels compressed across a few secrets:

```bash
node scripts/ci/question-bank-secret.mjs encode
```

This writes one file per secret (`EXAM_HALL_QUESTIONS_1`, `EXAM_HALL_QUESTIONS_2`, …; the
current bank needs two) to a new folder outside the repository and prints the paths. Add each as
a repository secret under **Settings → Secrets and variables → Actions → New repository secret**,
with the name printed beside it and the file's whole contents as the value, then delete the
folder: it holds the answer keys. Run it again and replace every part whenever `questions.json`
changes. If a part is missing, stale or cut short, the workflow stops at its answer-bank step and
names it; it never prints the bank.

Three suites are worth knowing by name:

- `backend/tests/test_private_platform.py` — the rules this platform rests on: that registration
  does not exist on the backend, that the teacher's two ways of creating an account both work,
  that a student reaches only their own courses and only their own records, that revoking one
  course leaves the rest, that a closed account reaches nothing, and that no onboarding link is
  ever returned by the API.
- `backend/tests/test_accounts.py` — looking after an account that exists: verification links,
  password resets, one-time links stored only as hashes, and the mailer reporting failure rather
  than pretending.
- `backend/tests/test_sample_bank.py` — the shipped sample question bank really works, because for
  a fresh clone it *is* the Exam Hall.

## Deployment

OS Academy is a standard Python web application with no dependency on any particular host, domain
or provider. `deploy/` holds examples, not a configuration tied to one server:

| | |
|---|---|
| `deploy/os-academy.env.template` | the production environment file, with placeholders |
| `deploy/nginx/*.conf` | an nginx reverse-proxy and TLS example — replace `example.com` |
| `deploy/systemd/*.service`, `*.timer` | units for the app, the worker, nightly backup and health |

The shape of a deployment:

1. A server with Python, Node.js and PostgreSQL.
2. `pip install -r backend/requirements.txt`, then `npm ci && npm run build`.
3. Fill the environment file. Set `ALGOPATH_ENV=production`, a strong `SECRET_KEY`, a PostgreSQL
   `DATABASE_URL`, your `ALGOPATH_PUBLIC_URL`, and SMTP.
4. `python backend/manage.py migrate`.
5. Serve the built `dist/` and proxy `/api` to the app; terminate TLS at the proxy.
6. Run the worker as its own service — without it no email is sent, so no student receives a
   setup link.
7. Create the first administrator with `manage.py create-user --role admin`.

Keep PostgreSQL bound to localhost. Expose only the ports you need.

## The GitHub Pages showcase

GitHub Pages serves files only, so it cannot run the server, and the academy itself cannot be
hosted there. What the repository publishes there instead is the public half of the site: the home
page, the course catalogue, each course's page, How It Works, Learning Paths and About. Every page
that needs an account (signing in, a course's lessons, My Learning, the console) says that the
student area runs on the academy's own server. The showcase never calls the API, and it contains
none of the course applications or their data.

`.github/workflows/pages.yml` builds it, checks it in a browser and publishes it on every push to
`main`. It needs a one-time setting in the repository: **Settings → Pages → Build and deployment →
Source: GitHub Actions**. No workflow in the repository publishes from a branch, but until that
setting is changed GitHub runs its own "pages build and deployment" on every push as well, which
publishes the raw source files (a blank, dark page). Whichever of the two finishes last is what
the site shows, so change the setting once and the showcase is the only thing published.

Nothing is paid for at OS Academy: the academy administrator provides student accounts and
assigns their courses. The showcase says so, and publishes no prices: the catalogue export leaves
the server's price fields out and fails if any text in it talks about paying, and
`npm run test:pages` fails if any public page or course page does.

To build and check it on your own machine:

```bash
npm run build:pages     # into dist/, for the sub-path /OS-Academy/
npm run test:pages      # opens it in Chrome, served the way GitHub Pages serves it
```

The catalogue it lists is written at build time by the server's own code
(`scripts/pages/export-catalogue.py`, against a throwaway database), so the build needs the Python
dependencies too. `dist/` is the normal build's folder as well, so run `npm run build` again before
serving the full academy from it.

## Operations

```bash
python backend/manage.py health          # application, database, worker, SMTP, Cloudflare
python backend/manage.py db-status       # the schema revision
python backend/manage.py migrate         # back up, then upgrade
python backend/manage.py email-check     # does SMTP accept us?
python backend/backup.py create          # a verified backup
python backend/backup.py restore <file> --into <url>   # into a NEW database, never in place
python backend/manage.py list-users
python backend/manage.py create-user --email a@b.c --role admin --name 'Name'
python backend/manage.py grant-course --email a@b.c --site turkish
```

## Data you hold

Running this platform means holding information about your students, so it is worth knowing what
is stored. The removal of the public legal pages changed nothing about that: those pages were a
public website's terms, not the application's obligations, and depending on where you and your
students are, data-protection law may still apply to you.

What the database keeps about a student: their name and email address, a password hash (argon2id —
never the password), when they signed in last, the courses they hold, their lesson progress, their
examination papers and answers, and an audit log of what administrators did to their account. Email
that has been sent has its body blanked when it carried a one-time link.

What it does not keep: payment details of any kind, analytics or tracking of any kind, and no
third-party scripts are loaded by the application.

Deleting an account removes the account itself. Deactivating keeps everything. Both are recorded.

## Contributing

Issues and pull requests are welcome. Before opening one:

```bash
python -m pytest backend/tests -q && npm run typecheck && npm run lint && npm run build
```

Please do not commit `backend/.env`, a real `questions.json`, database dumps, or anything else
holding credentials or answer keys — `.gitignore` already excludes them, and the test suite checks
that no email address or old infrastructure is hard-coded anywhere in `backend/app` or `src`.

## What this project is not

Stated plainly, so nobody goes looking:

- **Nobody can sign themselves up.** The registration route does not exist. Accounts are created
  by an administrator, in the console or with `manage.py`.
- **It takes no payments.** There is no checkout, payment provider, webhook, price or payment
  credential anywhere.
- **It is not multi-tenant.** One deployment is one academy, with one teacher's students.
- **Historical payment tables remain** in the schema — all eight: `purchases`, `payments`,
  `payment_reviews`, `payment_amount_slots`, `installment_plans`, `installment_charges`,
  `installment_credits` and `commerce_events` — because earlier installations hold real records in
  them and `course_enrollments.purchase_id` still references `purchases`. No code reads them any
  more. A fresh installation simply never writes a row.
