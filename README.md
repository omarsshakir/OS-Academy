# OS Academy

OS Academy is a paid online learning platform with four courses — **AIGoPath** (programming, AI and
cybersecurity), **TurkishPath**, **EnglishPath** and **KurdishPath** (Sorani) — served by one
application: a React web app, a FastAPI server that owns accounts, progress, examinations and
payments, PostgreSQL, and a background worker that verifies USDT payments against the academy's own
OKX account. This file is the complete manual: how it is built, how to run it locally, where every
setting and secret goes, and how to deploy it to a Linux server in the right order.

**Contents** — [Architecture](#architecture) · [Requirements](#requirements) ·
[Local Development](#local-development) · [Environment Configuration](#environment-configuration) ·
[Secrets](#secrets) · [OKX Payment Configuration](#okx-payment-configuration) ·
[Production Environment Example](#production-environment-example) ·
[Domain Configuration](#domain-configuration) · [SMTP](#smtp) ·
[Production Deployment](#production-deployment) ·
[nginx](#nginx) · [systemd services and the worker](#systemd-services-and-the-worker) ·
[Cloudflare Workers](#cloudflare-workers) · [Payment Safety](#payment-safety) ·
[Operations](#operations) · [Production Go-Live Checklist](#production-go-live-checklist) ·
[Troubleshooting](#troubleshooting) · [Tests](#tests) · [Reference](#reference)

---

## Architecture

| Course | Path | Teaches |
|---|---|---|
| **AIGoPath** | `/programming` | Python, AI, cybersecurity, data analysis; interactive levels, reference libraries, Bug Bounty, Exam Hall, AI Tutor |
| **TurkishPath** | `/turkish` | Turkish A1 → C1+ for Arabic and Kurdish speakers; graded examinations |
| **EnglishPath** | `/english` | English A1 → C1+; graded examinations |
| **KurdishPath** | `/kurdish` | Sorani Kurdish for Arabic speakers; graded examinations |

The home page (`/`) leads to each course. One OS Academy account per person holds every course it is
enrolled in; each course's pages open only for an account enrolled in it (or an administrator).

```
learners ──HTTPS──▶ nginx  (TLS, HTTP→HTTPS redirect, sign-in rate limit, 6 MB body limit)
                      │ 127.0.0.1:8000
                      ▼
      backend/run.py  (FastAPI on uvicorn): the built web app (dist/) AND the API (/api)
                      │
                      ▼
                  PostgreSQL ◀──── backend/worker.py  (email, payment verification,
                                          │             expiry, reconciliation)
                                          │ read-only API key, HTTPS
                                          ▼
                                       OKX API

learner's browser ──▶ Cloudflare Workers: AI Tutor (Workers AI) · Kurdish speech (kurdishtts.com relay)
```

- **Frontend** — React + TypeScript, built by Vite into `dist/` (`src/`). One app for all four
  courses; each course's code is a separate bundle under `dist/assets/<site>/`.
- **Backend** — FastAPI + SQLAlchemy + Alembic (`backend/`). It serves the built app itself, so
  pages and API share one origin. Its page guard keeps each course's pages, code and data behind
  that course's sign-in **and** enrollment — which is why the app must never be put on a static host.
- **PostgreSQL** — accounts, progress, examinations, purchases, payments and the append-only
  commercial ledger. (SQLite is used only for development and tests; production refuses it.)
- **nginx** — terminates HTTPS and forwards to the app on `127.0.0.1:8000`.
- **Background worker** — `backend/worker.py`, its own service. It sends email, polls OKX for
  deposits, confirms purchases, expires stale checkouts and reconciles. **Payments are never
  confirmed without it.**
- **Cloudflare Workers** (`workers/`) — the AI Tutor on AIGoPath lesson pages, and a relay for the
  Kurdish text-to-speech API. Both are called from the learner's browser.
- **OKX** — learners pay USDT on TRON (TRC-20) directly to the academy's own OKX deposit address. The
  server only *reads* the account's deposit history with a read-only API key. No payment gateway, no
  wallet keys, no ability to move funds.

---

## Requirements

| | Production | Local development |
|---|---|---|
| OS | Linux — Ubuntu 24.04 LTS is what these instructions use | Windows, macOS or Linux |
| Python | 3.11 or newer (tested on 3.11 and 3.12; Ubuntu 24.04's `python3` is 3.12) | same |
| Node.js | **24 LTS** recommended; 22.12 or newer required (`package.json`: `>=22.12.0`). Odd-numbered releases such as 21 and 23 are short-lived and unsupported | same |
| PostgreSQL | 14 or newer (tested on 16), plus its client tools `pg_dump`, `pg_restore`, `psql` of the same major version for backups | optional (SQLite by default) |
| nginx | any current version (Ubuntu 24.04 ships 1.24) | not needed |
| Domain | a registered domain whose DNS you control | not needed |
| TLS certificate | e.g. Let's Encrypt (`certbot`) | not needed |
| SMTP | an SMTP account for verification, password-reset and payment emails | not needed (emails are written to `backend/outbox/`) |
| OKX | an OKX account that can receive USDT-TRC20 deposits, and a **read-only** API key | not needed (a simulated provider) |
| Cloudflare | an account to deploy the two Workers, and a kurdishtts.com API key for the speech relay | not needed |
| Chrome | — | only for the browser test suites |

Two data files hold answer keys and are **not in the repository** (they are git-ignored on purpose):

| File | How to get it |
|---|---|
| `backend/questions.json` | the AIGoPath Exam Hall bank. Copy it from your secure store (e.g. `scp`, never a public URL). **The server refuses to start without it.** |
| `backend/exam-banks/*.json` | the TurkishPath, KurdishPath and EnglishPath banks. Rebuild them — the generator is deterministic: `npm run exams:generate` |

---

## Local Development

Everything runs from the project root.

### Backend

```bash
python -m pip install -r backend/requirements.txt
cp backend/.env.example backend/.env        # optional: every setting has a development default
# put backend/questions.json in place (see Requirements)
python backend/run.py --reload              # API + built app on http://127.0.0.1:8000
```

### Frontend

```bash
npm install
npm run dev        # the API (port 8000) AND Vite with hot reload: open http://localhost:5173
npm run build      # type-check and build the production app into dist/
npm start          # python backend/run.py: serves dist/ and the API on http://127.0.0.1:8000
```

`npm run dev` is the normal way to work: it starts both processes and Vite forwards `/api` to the
server. On Windows, double-clicking `start-os-academy.bat` installs what is missing, builds once and
opens `http://127.0.0.1:8000`.

The Vite dev server does **not** run the server's page guard. Never expose it; production always
serves the built `dist/` through `backend/run.py`.

### Database

By default development uses SQLite at `backend/algopath.db`, created and migrated automatically on
the first start. To develop against PostgreSQL instead:

```bash
createuser --pwprompt os_academy_dev
createdb -O os_academy_dev os_academy_dev
# in backend/.env:
DATABASE_URL=postgresql+psycopg2://os_academy_dev:YOUR_LOCAL_PASSWORD@localhost:5432/os_academy_dev
```

### Exam banks and the first accounts

```bash
npm run exams:generate     # build backend/exam-banks/*.json from the curricula
npm run exams:validate     # check every bank
npm run exams:seed         # load them into the database (safe to repeat)
python backend/manage.py create-user --role admin --email you@example.com --name "Your Name"
```

`create-user` asks for the password at a hidden prompt.

### Environment variables (local)

The server reads **`backend/.env`** automatically in development (git-ignored). Start from
`backend/.env.example`, which lists every variable with its default and a comment. With no `.env` at
all, development runs with: SQLite, a random secret key per run (restarts sign everyone out), emails
written to `backend/outbox/` instead of sent, the payment worker inside the server process, and
payments **off** in the `test` environment with a simulated provider — never real money.

---

## Environment Configuration

| | Local development | Production |
|---|---|---|
| Where | `backend/.env` in the checkout (git-ignored) | `/etc/os-academy/os-academy.env`, read by systemd (`EnvironmentFile=`) |
| How | read automatically at start | `ALGOPATH_DOTENV=0` so no `.env` file in the checkout is ever read |
| Template | `backend/.env.example` | [Production Environment Example](#production-environment-example) |

**Variable names are exact.** Most keep AIGoPath's `ALGOPATH_` prefix; `SECRET_KEY` and
`DATABASE_URL` are also accepted with it (`ALGOPATH_SECRET_KEY`, `ALGOPATH_DATABASE_URL`); the payment
and OKX variables have no prefix. Wrap a value in single quotes when it contains spaces or special
characters (`ALGOPATH_EMAIL_FROM='OS Academy <no-reply@os-academy.shop>'`) — systemd, `bash` and the
development loader all accept that.

**Required in production** (the server refuses to start without the first three, and names the problem):

| Variable | Secret | Value |
|---|---|---|
| `ALGOPATH_ENV` | no | `production` |
| `SECRET_KEY` | **yes** | 32+ random characters: `python3 -c "import secrets; print(secrets.token_urlsafe(48))"` |
| `DATABASE_URL` | **yes** (contains the password) | `postgresql+psycopg2://os_academy:PASSWORD@127.0.0.1:5432/os_academy` |
| `ALGOPATH_DOTENV` | no | `0` |
| `ALGOPATH_PUBLIC_URL` | no | `https://os-academy.shop` — links in emails; required for payments |
| `ALGOPATH_TRUSTED_PROXIES` | no | `127.0.0.1` — nginx's address, the only source of `X-Forwarded-For` the app believes |
| `ALGOPATH_WORKERS` | no | web worker processes, about one per CPU core |
| `ALGOPATH_BACKUP_DIR` | no | `/var/backups/os-academy` |

**Email** (production): `ALGOPATH_SMTP_HOST`, `ALGOPATH_SMTP_PORT` (587), `ALGOPATH_SMTP_SECURITY`
(`starttls` for 587, `ssl` for 465), `ALGOPATH_SMTP_USERNAME`, `ALGOPATH_SMTP_PASSWORD` (**secret**),
`ALGOPATH_EMAIL_FROM`, optional `ALGOPATH_EMAIL_REPLY_TO`. Without SMTP, production says "email is not
configured" wherever email is needed instead of pretending to send.

**Payments** (see [OKX Payment Configuration](#okx-payment-configuration)): `PAYMENTS_ENABLED`,
`PAYMENT_ENVIRONMENT`, `PAYMENT_PROVIDER`, `PAYMENT_TOKEN`, `PAYMENT_NETWORK`,
`PAYMENT_RECEIVING_ADDRESS`, `OKX_API_BASE`, `OKX_API_KEY` (**secret**), `OKX_API_SECRET` (**secret**),
`OKX_API_PASSPHRASE` (**secret**).

**Optional** — examinations (`ALGOPATH_EXAM_SIZE` 40, `ALGOPATH_EXAM_MINUTES` 45,
`ALGOPATH_EXAM_PASS_MARK` 60), sessions, abuse limits, database pool sizes, sign-up switches and
backup retention all have safe defaults; `backend/.env.example` documents each one.

Production also refuses to start with SQLite, with `ALGOPATH_COOKIE_SECURE=0`, with an `http://`
`ALGOPATH_PUBLIC_URL`, with a database schema older than the code, or with `PAYMENTS_ENABLED=true`
while any payment setting is missing.

---

## Secrets

| Secret | Local development | Production |
|---|---|---|
| `SECRET_KEY` | `backend/.env`, or leave empty | `/etc/os-academy/os-academy.env` |
| database password (in `DATABASE_URL`) | `backend/.env` | `/etc/os-academy/os-academy.env` |
| `ALGOPATH_SMTP_PASSWORD` | not needed | `/etc/os-academy/os-academy.env` |
| `OKX_API_KEY`, `OKX_API_SECRET`, `OKX_API_PASSPHRASE` | not needed | `/etc/os-academy/os-academy.env` |
| `KURDISH_TTS_API_KEY` | — | Cloudflare's secret store for the Worker, never in this repository |
| TLS private key | — | `/etc/letsencrypt/` (managed by certbot) |
| `backend/seed_accounts.json` (initial passwords, optional) | git-ignored | delete it after first use |

`/etc/os-academy/os-academy.env` is owned by `root`, readable by the `os-academy` group only (mode
640) and outside the checkout. It is a plain file protected by file permissions — it is **not**
encrypted, so keep the server's root access and backups of `/etc` private.

**Never commit** `.env`, `.env.production` or any other `.env*`/`*.env` file, certificates or private
keys (`*.pem`, `*.key`, `*.crt`, `*.p12`, `*.pfx`), OKX secrets, SMTP passwords, database passwords,
session secrets, `backend/seed_accounts.json`, `backend/questions.json` or `backend/exam-banks/`.
`.gitignore` covers every one of these; `backend/.env.example` is the only env file in the repository
and contains no credential.

---

## OKX Payment Configuration

The application verifies payments by **reading** the academy's OKX account. It must only ever be
given these four things — set as environment variables on the server:

| Variable | What it is | Where it comes from |
|---|---|---|
| `OKX_API_KEY` | the API key | OKX → API management, a key with **Read** permission only |
| `OKX_API_SECRET` | the key's secret | shown once when the key is created |
| `OKX_API_PASSPHRASE` | the passphrase you chose for the key | you |
| `PAYMENT_RECEIVING_ADDRESS` | the account's public USDT deposit address on TRC20 | OKX app → **Assets → Deposit → USDT → TRC20** (no memo/tag) |

> **DO NOT** put the OKX account password in the application.
> **DO NOT** put the OKX 2FA secret in the application.
> **DO NOT** put any private key in the application.
> **DO NOT** put a seed or recovery phrase in the application.
>
> None of these is ever needed. Never paste any credential into a source file; put the four values
> above in `/etc/os-academy/os-academy.env` only.

**The API key must have READ permission only.** It must **not** have Trade permission and must
**not** have Withdraw permission — the server checks the key's permissions and refuses a key that
can trade or withdraw. Bind the key to the production server's public IP address; in production the
server refuses a key without an IP binding.

The other payment settings, with their production values:

| Variable | Production value | Meaning |
|---|---|---|
| `PAYMENTS_ENABLED` | `false` | the switch. Stays `false` until the [go-live checklist](#production-go-live-checklist) is complete |
| `PAYMENT_ENVIRONMENT` | `production` | `test` is for development and uses a simulated provider |
| `PAYMENT_PROVIDER` | `okx` (the default in production) | `simulated` is refused in production |
| `PAYMENT_TOKEN` | `USDT` | the only supported token |
| `PAYMENT_NETWORK` | `TRC20` | **USDT on TRON (TRC-20).** One network, set explicitly; the application never switches to another |
| `OKX_API_BASE` | the API domain for **your account's OKX entity** | see below |
| `PAYMENT_WINDOW_HOURS` | `24` | how long a checkout accepts its payment |

**`OKX_API_BASE` depends on where the OKX account is registered.** Confirm the account's OKX entity
yourself — the application cannot tell which entity an account belongs to:

| Account | `OKX_API_BASE` |
|---|---|
| global OKX | `https://openapi.okx.com` |
| OKX US / Australia | `https://us.okx.com` |
| OKX EEA | `https://eea.okx.com` — **cannot be used**: OKX states USDT deposits by EEA users arrive frozen, and the check refuses it |
| OKX TR or another entity | its API domain is not in OKX's global API documentation — confirm with OKX before using it |

**The receiving address must be a deposit address of the same OKX account the API key belongs to.**
Before accepting any payment, the server checks, with the key:

- the key is read-only (no trade, no withdraw) and, in production, IP-bound;
- USDT deposits on TRC20 are open for this account (`canDep`);
- `PAYMENT_RECEIVING_ADDRESS` is one of this account's own deposit addresses;
- the address has not been used by the other payment environment.

Run that check with `manage.py payments-check` (it prints no secret). The worker repeats it every
hour; if it ever fails, checkout closes by itself. Also confirm in the OKX app that USDT → TRC20 is
listed under Deposit, that your identity-verification level allows deposits, and that OKX's terms
allow receiving customer payments into this kind of account.

---

## Production Environment Example

The template is **[`deploy/os-academy.env.template`](deploy/os-academy.env.template)**. Install it
outside the checkout as `/etc/os-academy/os-academy.env` (owned by root, readable only by the
`os-academy` group), then fill it in on the server and nowhere else:

```bash
sudo install -d -m 750 -o root -g os-academy /etc/os-academy
sudo install -m 640 -o root -g os-academy deploy/os-academy.env.template /etc/os-academy/os-academy.env
sudo nano /etc/os-academy/os-academy.env
```

Every value written `YOUR_…` is a placeholder, and **production refuses to start while any placeholder
is left**. It names the variables but never prints their values. Put in the real value, or leave the
line empty until you have it (SMTP and OKX can come later). In outline:

| Block | Variables | Values |
|---|---|---|
| application | `ALGOPATH_ENV`, `ALGOPATH_DOTENV`, `SECRET_KEY`, `DATABASE_URL`, `ALGOPATH_PUBLIC_URL`, `ALGOPATH_TRUSTED_PROXIES`, `ALGOPATH_WORKERS`, `ALGOPATH_BACKUP_DIR` | `production`, `0`, a new random key, the PostgreSQL URL, `https://os-academy.shop`, `127.0.0.1`, cores, `/var/backups/os-academy` |
| email | `ALGOPATH_SMTP_HOST`, `_PORT`, `_SECURITY`, `_USERNAME`, `_PASSWORD`, `ALGOPATH_EMAIL_FROM`, `ALGOPATH_EMAIL_REPLY_TO` | see [SMTP](#smtp) |
| payments | `PAYMENTS_ENABLED`, `PAYMENT_ENVIRONMENT`, `PAYMENT_PROVIDER`, `PAYMENT_TOKEN`, `PAYMENT_NETWORK`, `PAYMENT_RECEIVING_ADDRESS`, `PAYMENT_WINDOW_HOURS` | `false`, `production`, `okx`, `USDT`, `TRC20`, the account's address, `24` |
| OKX | `OKX_API_BASE`, `OKX_API_KEY`, `OKX_API_SECRET`, `OKX_API_PASSPHRASE` | see [OKX Payment Configuration](#okx-payment-configuration) |

Generate `SECRET_KEY` and the database password with
`python3 -c "import secrets; print(secrets.token_urlsafe(48))"` (URL-safe, so no escaping is needed
inside `DATABASE_URL`). Nothing about Cloudflare goes in this file: the Workers are configured in
`workers/` and in Cloudflare itself ([Cloudflare Workers](#cloudflare-workers)).

`PAYMENTS_ENABLED` stays `false` at first. It becomes `true` only in step 23 of the
[deployment](#production-deployment), for the controlled real purchase, once every other gate has
passed — and goes back to `false` at once if that purchase does not confirm end to end. Switching
payments on needs **only** this file: the OKX values, `PAYMENT_RECEIVING_ADDRESS` and
`PAYMENTS_ENABLED=true`, then a restart. No code changes.

---

## Domain Configuration

The production domain is **`os-academy.shop`**. It is never hard-coded into the application — the
application reads it from `ALGOPATH_PUBLIC_URL` — but it is set in the deployment artifacts, which
are copied to the server as they are:

| Where | What | Set? |
|---|---|---|
| `deploy/nginx/os-academy.conf` | both `server_name` lines and the two certificate paths | ✅ already `os-academy.shop` |
| `deploy/os-academy.env.template` | `ALGOPATH_PUBLIC_URL`, and the address in `ALGOPATH_EMAIL_FROM` | ✅ already `os-academy.shop` |
| `workers/ai-tutor/worker.js` | `"https://os-academy.shop"` in `ALLOWED_ORIGINS` | ✅ already set |
| `workers/kurdish-tts/tts-proxy.js` | `"https://os-academy.shop"` in `ALLOWED_ORIGINS` | ✅ already set |
| the `certbot` command | `-d os-academy.shop` | you run it |

To deploy on a different host name, replace `os-academy.shop` in those four files.

**DNS:** at the registrar for `os-academy.shop`, create an `A` record for `os-academy.shop` pointing
to the server's public IPv4 address (and an `AAAA` record for its IPv6 address, if it has one). Wait
until `dig +short os-academy.shop` returns the server's address before requesting the certificate.
Serve the academy on one host name: the sign-in origin check compares against the host the browser
used. If you also want `www.os-academy.shop` to work, point it at the same server and redirect it to
the bare host in nginx rather than serving the academy on both.

`manage.py go-live-check` refuses `localhost`, IP addresses and reserved names as the production
domain.

---

## SMTP

The application sends verification, password-reset, password-changed and payment emails through any
standard SMTP provider:

| Variable | Value |
|---|---|
| `ALGOPATH_SMTP_HOST` | the provider's SMTP host |
| `ALGOPATH_SMTP_PORT` | `587` (or `465`) |
| `ALGOPATH_SMTP_SECURITY` | `starttls` for 587, `ssl` for 465 (`none` only for a local relay) |
| `ALGOPATH_SMTP_USERNAME` / `ALGOPATH_SMTP_PASSWORD` | the provider's credentials (secret) |
| `ALGOPATH_EMAIL_FROM` | `'OS Academy <no-reply@os-academy.shop>'`, an address the provider may send for |
| `ALGOPATH_EMAIL_REPLY_TO` | optional: where replies should go |

For delivery, publish the DNS records your provider gives you for the sending domain: **SPF** (a
`TXT` record naming the provider), **DKIM** (the provider's key, usually `TXT` or `CNAME`), and
**DMARC** (`TXT` at `_dmarc.os-academy.shop`, e.g. `v=DMARC1; p=quarantine`). Test with
`manage.py email-check --send-to you@os-academy.shop`, and check that the message arrives, not in spam.

Without SMTP, production says "email is not configured" where email is needed. Development never
sends: it writes each message to `backend/outbox/`, named after what it is
(`20260923-085055-891724-password_reset.eml`); open the file to follow the link. The page that asked
for it says so too, rather than leaving you waiting for an email that was never going to arrive, and
`manage.py email-check` reports the outbox, drains the queue and says whether anything is stuck —
messages are sent by the worker, which development runs inside the server process.

Links in those messages point at `ALGOPATH_PUBLIC_URL`. Development has no public address, so the
link follows the page that asked for it: ask for a password reset on `http://127.0.0.1:8000` and the
link opens `http://127.0.0.1:8000`, on the Vite dev server it opens the Vite dev server. Production
uses `ALGOPATH_PUBLIC_URL` and nothing else — a link built from a request's own headers is a link
the caller chooses.

---

## Production Deployment

The order matters. Commands are for **Ubuntu 24.04** and are run as an administrator with `sudo`.
Linux deployment has **not yet been performed or tested**; the nginx configuration was rehearsed on
Windows (see [nginx](#nginx)). The project's own commands (`manage.py`, `backup.py`, `seed_exams.py`,
`worker.py`, `npm run …`) are the tested ones.

**1. Register the domain.**

**2. Provision the Linux server** (Ubuntu 24.04 LTS, 2+ CPU cores, 4 GB+ RAM). Open SSH, HTTP and
HTTPS only. The app (8000) and PostgreSQL (5432) listen on 127.0.0.1 and must stay closed. Check the
clock is synchronised, because payment windows and token expiry depend on it:

```bash
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status            # 22, 80, 443 only
timedatectl                # "System clock synchronized: yes"
```

**3. Configure DNS** — see [Domain Configuration](#domain-configuration).

**4. Install the system packages.**

```bash
sudo apt update
sudo apt install -y git nginx postgresql postgresql-client python3 python3-venv \
                    certbot python3-certbot-nginx
# Node.js 24 LTS: Ubuntu 24.04's own "nodejs" package is 18, which is too old.
# Install Node.js 24 LTS from https://nodejs.org (or NodeSource's packages), then:
node --version        # v24 (at least v22.12)
python3 --version     # 3.11 or newer
```

**5. Start PostgreSQL.**

```bash
sudo systemctl enable --now postgresql
```

**6. Create the production database and its user.** The password is typed at a prompt, never on the
command line:

```bash
sudo -u postgres createuser --no-superuser --no-createdb --no-createrole --pwprompt os_academy
sudo -u postgres createdb --owner=os_academy --encoding=UTF8 os_academy
```

PostgreSQL on Ubuntu listens on 127.0.0.1 only; keep it that way. Each web worker holds at most about
18 connections, so keep `ALGOPATH_WORKERS × 18 + 10` below `max_connections`
(`sudo -u postgres psql -c 'SHOW max_connections;'`, 100 by default): up to 4 web workers. For more,
raise `max_connections` in `/etc/postgresql/16/main/postgresql.conf` and restart PostgreSQL.

**7. Upload the application.** A system user runs it; the code lives in `/srv/os-academy`:

```bash
sudo useradd --system --create-home --home-dir /var/lib/os-academy --shell /usr/sbin/nologin os-academy
sudo install -d -o os-academy -g os-academy /srv/os-academy
sudo -u os-academy -H git clone YOUR_REPOSITORY_URL /srv/os-academy
cd /srv/os-academy
sudo -u os-academy -H python3 -m venv .venv
sudo -u os-academy -H .venv/bin/pip install -r backend/requirements.txt

# The Exam Hall bank, from your secure store. It holds the correct answer and
# the explanation for all 300 questions, so it is staged in /root (mode 700),
# never /tmp, which every user on the machine can read.
sudo install -o os-academy -g os-academy -m 640 /root/questions.json backend/questions.json
sudo shred -u /root/questions.json
```

Better still, stream it into place from your own machine and stage nothing at all:

```bash
ssh root@YOUR_SERVER 'umask 027 && cat > /srv/os-academy/backend/questions.json \
    && chown os-academy:os-academy /srv/os-academy/backend/questions.json \
    && chmod 640 /srv/os-academy/backend/questions.json' < questions.json
```

**8. Configure the environment.**

```bash
sudo install -d -m 750 -o root -g os-academy /etc/os-academy
sudo install -m 640 -o root -g os-academy deploy/os-academy.env.template /etc/os-academy/os-academy.env
sudo nano /etc/os-academy/os-academy.env      # see "Production Environment Example"
sudo install -d -m 700 -o os-academy -g os-academy /var/backups/os-academy
```

Fill in `SECRET_KEY` and the password in `DATABASE_URL` now — the domain is already set. Leave the SMTP and OKX
lines **empty** (not `YOUR_…`) until steps 16 and 17: production refuses to start while a placeholder
remains. The rest of this guide runs the project's commands as the service user with that
environment loaded, through this shell helper (paste it into your shell first):

```bash
osa() { sudo -u os-academy -H bash -c 'set -a; . /etc/os-academy/os-academy.env; set +a; cd /srv/os-academy && exec "$@"' osa "$@"; }
```

**9. Run the migrations.**

```bash
osa .venv/bin/python backend/manage.py db-status     # "NEEDS manage.py migrate" (exit 2)
osa .venv/bin/python backend/manage.py migrate       # an empty database: creates the schema
osa .venv/bin/python backend/manage.py db-status     # "up to date"
```

On a database that already has data, `migrate` takes a verified backup first
(`/var/backups/os-academy/os-academy-<time>-before-<revision>.dump`); on a new, empty database it says
there is nothing to back up. It never drops or recreates a table.

**10. Build the frontend and load the examinations.**

```bash
sudo -u os-academy -H npm ci
sudo -u os-academy -H npm run build                  # type-checks, then builds dist/
sudo -u os-academy -H npm run exams:generate         # backend/exam-banks/*.json
sudo -u os-academy -H npm run exams:validate
osa .venv/bin/python backend/seed_exams.py           # load the 5,400 questions
osa .venv/bin/python backend/seed_exams.py --list    # every level: 300 / 300 ok
osa .venv/bin/python backend/manage.py create-user --role admin --email you@os-academy.shop --name "Your Name"
```

**11. Configure nginx** from `deploy/nginx/` (see [nginx](#nginx)). Do not enable the site yet:

```bash
sudo install -m 644 deploy/nginx/os-academy-proxy.conf /etc/nginx/snippets/os-academy-proxy.conf
sudo install -m 644 deploy/nginx/os-academy.conf /etc/nginx/sites-available/os-academy
```

**12. Configure HTTPS** — obtain the certificate while Ubuntu's default site still answers on port 80,
then switch to the academy's site:

```bash
sudo certbot certonly --nginx -d os-academy.shop --deploy-hook "systemctl reload nginx"
sudo ln -s /etc/nginx/sites-available/os-academy /etc/nginx/sites-enabled/os-academy
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
sudo certbot renew --dry-run                         # renewal works
```

**13. Configure the application service** and **14. the payment worker service**, with the backup
and health timers. All six unit files are in `deploy/systemd/`
([systemd services and the worker](#systemd-services-and-the-worker)):

```bash
sudo install -m 644 deploy/systemd/*.service deploy/systemd/*.timer /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now os-academy os-academy-worker os-academy-backup.timer os-academy-health.timer
curl -fsS https://os-academy.shop/api/health             # {"status":"ok",...}
```

**15. Configure the Cloudflare Workers** — both allow-lists already carry `https://os-academy.shop`; deploy
both Workers: [Cloudflare Workers](#cloudflare-workers).

**16. Configure SMTP** — fill in the `ALGOPATH_SMTP_*` and `ALGOPATH_EMAIL_FROM` values, then:

```bash
sudo systemctl restart os-academy os-academy-worker
osa .venv/bin/python backend/manage.py email-check --send-to you@os-academy.shop    # PASSED, and it arrives
```

**17. Configure OKX** — follow [OKX Payment Configuration](#okx-payment-configuration): confirm the
account's region, set `OKX_API_BASE`, the read-only IP-bound key and `PAYMENT_RECEIVING_ADDRESS`, keep
`PAYMENTS_ENABLED=false`, then `sudo systemctl restart os-academy os-academy-worker`.

**18. Run the health checks.**

```bash
osa .venv/bin/python backend/manage.py health --probe
```

Every component should be HEALTHY: application, database, worker, OKX, SMTP, Cloudflare.

**19. Run the tests and smoke checks.** The test suite uses its own throwaway SQLite database — run it
**without** the production environment (never through `osa`), so it cannot reach real SMTP or OKX:

```bash
cd /srv/os-academy
sudo -u os-academy -H .venv/bin/python -m pytest backend/tests -q -p no:cacheprovider
BASE=https://os-academy.shop
curl -sSI $BASE/ | grep -iE 'content-security-policy|strict-transport|x-frame-options'
curl -s -o /dev/null -w '%{http_code}\n' http://os-academy.shop/          # 301 to https
curl -s -o /dev/null -w '%{http_code}\n' $BASE/english/exams          # 303: signed-out visitors go to sign-in
curl -s -o /dev/null -w '%{http_code}\n' $BASE/api/english/exams      # 401
curl -s -o /dev/null -w '%{http_code}\n' $BASE/assets/english/        # 401: course files need a session
curl -fsS $BASE/api/commerce/products | head -c 300                   # the four courses at 300.00
```

Then, in a browser: sign in as the administrator; open `/admin/payments` (the system health panel is
at the top), `/english/accounts` and `/english/exam-bank`.

**20. Run `payments-check`.**

```bash
osa .venv/bin/python backend/manage.py payments-check     # must print PASSED
```

**21. Run `go-live-check`.**

```bash
osa .venv/bin/python backend/manage.py go-live-check
```

It must pass every automatic gate except "Real controlled purchase confirmed" (PENDING), say so, and
exit with code **3**. Any FAIL: stop and fix it (see [Troubleshooting](#troubleshooting)).

**22. Keep payments disabled** until step 21 gives exit code 3 and every checklist item before
"controlled real payment" is ticked.

**23. Perform the controlled real payment.** There is no staff-only or test checkout in production,
on purpose — so this is done with payments switched on while the courses are **not yet announced**:

1. set `PAYMENTS_ENABLED=true` in `/etc/os-academy/os-academy.env`, then
   `sudo systemctl restart os-academy os-academy-worker`;
2. sign up on one course's page with a staff learner account and verify its email address;
3. buy that course at its real price, and pay **exactly** the amount shown, on **TRC20**, to the
   address shown.

If anything in steps 23–26 goes wrong, set `PAYMENTS_ENABLED=false` again at once and restart.

**24. Verify the OKX deposit** — in the OKX app, the deposit shows the same amount, network (TRC20),
receiving address and transaction id as the purchase in `/admin/payments`.

**25. Verify the enrollment** — the purchase page reports the payment confirmed, the course opens for
the staff account and stays open after a reload, "My courses" lists it as paid, and the confirmation
email arrived.

**26. Verify the ledger** — `/admin/payments` → Ledger shows the purchase's history (created → detected
→ confirming → confirmed, enrollment granted), the review queue is empty, and:

```bash
osa .venv/bin/python backend/manage.py go-live-check     # now every automatic gate passes: exit 0
osa .venv/bin/python backend/manage.py health            # HEALTHY
```

Refund the staff purchase by hand if you want the money back, and record it in `/admin/payments`.

**27. Only then open payments to the public:** complete the manual items `go-live-check` lists and the
[checklist](#production-go-live-checklist), then announce the courses.

---

## nginx

Two files, installed in step 11:

| Repository file | Installed as |
|---|---|
| [`deploy/nginx/os-academy.conf`](deploy/nginx/os-academy.conf) | `/etc/nginx/sites-available/os-academy` (enabled in step 12) |
| [`deploy/nginx/os-academy-proxy.conf`](deploy/nginx/os-academy-proxy.conf) | `/etc/nginx/snippets/os-academy-proxy.conf` |

- **HTTPS only.** Port 80 answers with a 301 to `https://` (keeping the path and query); port 443
  serves TLS 1.2/1.3 with the Let's Encrypt certificate, HTTP/2, over IPv4 and IPv6.
- **Routing.** nginx sends everything (pages, static files, `/api`, the admin pages) to the
  application. The application serves `dist/`, answers `/api/*`, returns `index.html` for page URLs
  (so direct links and refresh work) and applies the page guard. **nginx must never serve `dist/`
  itself:** each course's code under `/assets/<site>/` is only released to that course's learners by
  the application. The application uses no WebSockets or server-sent events, so no upgrade headers
  are needed.
- **Security headers** (Content-Security-Policy, HSTS, X-Frame-Options, X-Content-Type-Options,
  Referrer-Policy, Permissions-Policy) are set by the application (`backend/app/headers.py`); nginx
  adds none and hides its version (`server_tokens off`). A new third-party script needs
  `ALGOPATH_CONTENT_SECURITY_POLICY`.
- **Trusted proxy.** The app believes `X-Forwarded-For` only from `ALGOPATH_TRUSTED_PROXIES`
  (`127.0.0.1`) and only the entry nginx added, so a forged header cannot dodge rate limits.
- **Limits.** 6 MB request bodies at nginx (the app itself refuses progress over 5 MB); sign-in bursts
  over 60 per address get 429 from nginx; the app has its own per-account and per-address limits.
- **Keep-alive order.** nginx's 60 s upstream keep-alive must stay shorter than the app's
  `ALGOPATH_KEEPALIVE` (75 s), or a request can land on a connection the app is closing.
- **Cloudflare proxy.** Serve the domain **DNS-only** (grey cloud). If you proxy it through Cloudflare
  (orange cloud), uncomment the `real_ip_header` / `set_real_ip_from` lines in the site file and list
  Cloudflare's current ranges. Otherwise every learner appears to come from a Cloudflare address, and
  the sign-in limits and lockouts hit everyone at once. Use SSL mode **Full (strict)**.

**What has been tested.** These exact files passed `nginx -t` and the proxy test suite in a **Windows
rehearsal** (nginx 1.31.6, self-signed certificate, the app in production mode on PostgreSQL 16).
The suite covers the redirect, TLS, HTTP/2, headers, `Secure; HttpOnly; SameSite` cookies, a forged
`X-Forwarded-For` being ignored (IPv4 and IPv6 addresses recorded correctly), the 413 and 429 limits,
direct links, and the app being unreachable except through nginx. They have **not** yet run on Linux;
check them with `sudo nginx -t` and step 19's smoke checks.

---

## systemd services and the worker

Six unit files in [`deploy/systemd/`](deploy/systemd/), installed in steps 13–14 into
`/etc/systemd/system/`. These are the only services the application needs:

| Unit | Runs | Why |
|---|---|---|
| `os-academy.service` | `backend/run.py` on 127.0.0.1:8000, `ALGOPATH_WORKERS` processes | the website and the API |
| `os-academy-worker.service` | `backend/worker.py` | email, OKX deposit polling, purchase confirmation, expiry, reconciliation, the hourly Cloudflare check |
| `os-academy-backup.service` + `.timer` | `backend/backup.py create --label nightly` at 02:30 | verified nightly `pg_dump` with retention |
| `os-academy-health.service` + `.timer` | `backend/manage.py health` every 5 minutes | fails when degraded; point its `OnFailure=` at your alerting |

**The worker is required.** It is what detects deposits, confirms purchases, opens courses, expires
old checkouts, reconciles, and sends every email. Without it, payments stay pending forever and no
email leaves. Running it twice by accident is safe (every job is idempotent).

Every unit runs as the unprivileged `os-academy` user and reads `/etc/os-academy/os-academy.env`. The
web and worker units start after PostgreSQL and the network, restart on failure, write
unbuffered logs to the journal, and run with a read-only system (`ProtectSystem=strict`,
`ProtectHome`, `PrivateTmp`, `NoNewPrivileges`). No unit prints the environment. The application
logs never contain passwords, tokens, keys or answer keys.

```bash
sudo systemctl daemon-reload                               # after editing a unit file
sudo systemctl enable --now os-academy os-academy-worker   # start now and at boot
sudo systemctl status  os-academy os-academy-worker
sudo systemctl restart os-academy os-academy-worker        # after changing the environment or the code
sudo systemctl stop    os-academy os-academy-worker
journalctl -u os-academy -f          # "OS Academy API ready"
journalctl -u os-academy-worker -f   # "background worker started: email.send, payments.poll, …"
systemctl list-timers 'os-academy-*'
```

The worker ran as its own process, and was stopped and restarted, in the Windows rehearsal: health
reported it UNAVAILABLE within two minutes, then HEALTHY again. **systemd itself has not been executed
yet.** Check each unit with `systemctl status` after step 14.

---

## Cloudflare Workers

Two Workers talk to OS Academy. Both are called from the learner's browser and answer only the origins
on their allow-lists:

| | AI Tutor (AIGoPath lesson pages) | Kurdish speech relay (KurdishPath) |
|---|---|---|
| Folder | `workers/ai-tutor/` (`worker.js`, `wrangler.toml`) | `workers/kurdish-tts/` (`tts-proxy.js`, `wrangler.toml`) |
| Endpoint | `https://algopath-tutor.omar-algopath.workers.dev` | `https://kurdish-tts-proxy.omar-algopath.workers.dev` |
| Secret | none: uses the Workers AI binding | `KURDISH_TTS_API_KEY` (your kurdishtts.com key), in Cloudflare only |
| Repository allow-list | `https://os-academy.shop` only; **no `*`** | `https://os-academy.shop` only; **no `*`** |
| Deployed copy today | older: allows only the retired GitHub Pages site, so the tutor answers neither local development nor the production domain | older: answers **`*`**, so any website can spend your quota |
| Redeploy needed | **yes** | **yes** |

`ALLOWED_ORIGINS` carries `"https://os-academy.shop"` and nothing else in **both** `worker.js` and
`tts-proxy.js`. These files are what gets deployed, so anything listed there is allowed in
production — which is why the local development origins are **not** in it. **Never use `"*"`.**

To work on a Worker locally, start it with the development flag instead; a deployed Worker never has
that variable, so it answers the site alone:

```bash
npx wrangler dev --var ALLOW_LOCAL_DEV:1     # adds localhost:5173 / :8000 for this run only
```

```bash
cd workers/ai-tutor
npx wrangler login                               # once
npx wrangler deploy

cd ../kurdish-tts
npx wrangler secret put KURDISH_TTS_API_KEY      # prompts for the kurdishtts.com key
npx wrangler deploy
```

Then, on the server: `osa .venv/bin/python backend/manage.py health --probe` must report both
Workers as "allows the production origin, and no other".

If a Worker is deployed under a different address, update it in all four places and rebuild
(`npm run build`) and restart: `src/AIGoPath/legacy/chat-tutor.js` (`WORKER_URL`),
`src/KurdishPath/legacy/config.js` (`TTS_API_URL`), `backend/app/headers.py` (`WORKER_HOSTS`, the
Content-Security-Policy) and `backend/app/health.py` (`WORKER_ORIGINS`). CORS stops other websites,
not scripts calling a Worker directly: add a Cloudflare rate-limiting rule if the quotas matter.

**The domain's DNS** may also be at Cloudflare. Keep the `A`/`AAAA` records **DNS-only** (grey
cloud) unless you set up the proxy as described under [nginx](#nginx).

---

## Payment Safety

- **Price.** Every price is stored in the database, not in code (administrators change them in
  `/admin/payments`; a new price applies to new checkouts only). As configured today: Python
  Programming Basics **$100**; Artificial Intelligence, Cybersecurity, Application Development and
  User Interface Development **$300** each; Data Analysis **$500**; English, Turkish and Kurdish
  **$300** each. The **Full Technology Courses** package is **$3,000** and opens all ten technology
  courses, whose individual list value is **$3,600** — a $600 difference.
- **Instalments and upgrade credit.** The package is paid in **10 daily payments**, each a real
  verified payment; nothing is charged automatically. It opens nothing until the whole balance is
  verified. A learner who already bought technology courses is credited what they actually paid, so
  they owe the difference (six courses at $1,800 paid leaves $1,200, or 10 x $120). The credit is
  calculated on the server from confirmed, non-refunded purchases, and each purchase is credited
  once — see `installment_credits`.
- **Unique amount.** Every checkout gets its own exact amount, chosen by the server: the price plus a
  fraction under $1 (e.g. 300.437 USDT), reserved for its 24-hour window and 24 hours more.
- **One network.** USDT on TRON (TRC-20), to the academy's own OKX deposit address. The network is
  never switched automatically.
- **The browser is not trusted.** No endpoint accepts a price, an amount, a payment status or an
  enrollment from the browser. A transaction id a learner types is a hint, never proof.
- **Server-side OKX verification.** A course opens only when the worker finds, in OKX's own deposit
  history: USDT, TRC20, the configured address, an on-chain deposit, exactly one checkout's amount,
  inside its window, OKX state "successful", and enough confirmations.
- **No replay.** One deposit settles at most one purchase and one transaction settles once — enforced
  by unique database indexes, not only code.
- **Everything else goes to review:** wrong network, token or address, too little or too much, exactly
  300.000, late payments, duplicates, internal transfers. Recorded, never discarded, never opening a
  course by itself; an administrator decides, with a written reason.
- **OKX outages** leave purchases pending — nothing is marked failed or paid; the worker backs off and
  retries, and the health dashboard says so.
- **The application cannot withdraw funds.** It holds no private key, seed phrase, OKX password or
  2FA secret, and refuses an API key that can trade or withdraw.
- **Refunds are manual**: paid by hand from the OKX account, then recorded in `/admin/payments`.
- **Audit.** Every change of state is written to the append-only ledger (`commerce_events`; database
  triggers refuse UPDATE, DELETE and TRUNCATE) and every administrative action to the audit log.

This is a verification system, not a guarantee: a payment can arrive wrong, late or not at all, and
some will need an administrator's decision in the review queue.

---

## Operations

### Health and monitoring

```bash
osa .venv/bin/python backend/manage.py health [--probe]    # exit 0 healthy, 1 degraded, 2 unavailable
```

Six components — application, database, payment worker, OKX API, SMTP, Cloudflare Workers — each
HEALTHY, DEGRADED, UNAVAILABLE or NOT_CONFIGURED, plus signals: purchases confirming for over 2 hours,
deposits unprocessed for over 10 minutes, the review queue, and how long payment verification has
been failing. The same panel heads `/admin/payments` for administrators; the public `/api/health`
shows none of it. The health timer runs it every 5 minutes — wire its failures to a person.

### Backups and restore

| What | How | When | Kept |
|---|---|---|---|
| PostgreSQL | `backup.py create` (`pg_dump`, verified by reading it back) via `os-academy-backup.timer` | nightly at 02:30, and automatically before every migration | newest 14 on the server (`ALGOPATH_BACKUP_KEEP`) |
| the same dumps, **off the server** | pulled by another machine (below), or your VPS provider's backup/snapshot service | daily | 30 days or more |
| `/etc/os-academy/os-academy.env` | a copy in your password manager: it holds every secret, so never in the backup folder or in git | whenever it changes | the current one |
| nginx and systemd files | already in the repository (`deploy/`); only the domain is substituted | — | — |
| TLS certificates | not backed up: certbot issues new ones | — | — |
| `backend/questions.json` | your secure store (it is not in git) | when it changes | the current one |

```bash
osa .venv/bin/python backend/backup.py create --label manual   # a backup now
osa .venv/bin/python backend/backup.py list
```

**Off the server.** Pull, so the server holds no credentials for your backup store. Give one
administrator account read access once, on the server:

```bash
sudo apt install -y acl
sudo setfacl -m u:YOUR_ADMIN_USER:rx /var/backups/os-academy
sudo setfacl -d -m u:YOUR_ADMIN_USER:r /var/backups/os-academy
```

then, daily from the other machine:
`rsync -a YOUR_ADMIN_USER@os-academy.shop:/var/backups/os-academy/ ~/os-academy-backups/`. The dumps
contain every account's data: keep that copy private and encrypted at rest. A nightly dump can lose up
to a day; your host's snapshots or PostgreSQL WAL archiving narrow that.

**Restoring never overwrites the live database.** Restore into a new, empty database, check it, then
switch. Start the command with a space, so the password stays out of your shell history:

```bash
sudo -u postgres createdb -O os_academy os_academy_restored
 osa .venv/bin/python backend/backup.py restore /var/backups/os-academy/os-academy-<time>-nightly.dump \
    --into postgresql+psycopg2://os_academy:YOUR_DATABASE_PASSWORD@127.0.0.1:5432/os_academy_restored
# point DATABASE_URL at os_academy_restored, then:
sudo systemctl restart os-academy os-academy-worker
```

**Restore drill, monthly.** Restore the newest dump into `os_academy_restoretest` as above, then:

```bash
osa env DATABASE_URL=postgresql+psycopg2://os_academy:YOUR_DATABASE_PASSWORD@127.0.0.1:5432/os_academy_restoretest \
    .venv/bin/python backend/manage.py db-status                    # "up to date"
sudo -u postgres psql -d os_academy_restoretest -c "select count(*) from users"   # compare with os_academy
sudo -u postgres dropdb os_academy_restoretest                      # the test copy only, never os_academy
```

### Updating

```bash
cd /srv/os-academy
sudo -u os-academy -H git pull
sudo -u os-academy -H .venv/bin/pip install -r backend/requirements.txt
sudo -u os-academy -H npm ci
sudo -u os-academy -H npm run build
osa .venv/bin/python backend/manage.py migrate      # backs up first; does nothing when current
# only when the examination content changed:
sudo -u os-academy -H npm run exams:generate && osa .venv/bin/python backend/seed_exams.py
sudo systemctl restart os-academy os-academy-worker
```

A learner sitting an examination keeps every saved answer and the server's clock across a restart;
restart between sittings when you can.

### Dependency security

```bash
npm audit                                   # JavaScript packages
pip install pip-audit && pip-audit -r backend/requirements.txt   # Python packages
```

For each advisory, first ask **where the package runs**. Only `react`, `react-dom`,
`react-router`/`react-router-dom`, `lucide-react`, `codemirror` and `qrcode-generator` (with the
packages they depend on) are built into the website that learners download. Everything else in `package.json` (`vite`, `esbuild`, `eslint`,
`typescript`, `puppeteer-core`, …) runs only on a developer's machine or at build time — never on the
production server, which runs Python and serves prebuilt files.

Fix an advisory with a **targeted** upgrade to the lowest patched version that fits the rest of the
project (`npm install <package>@<version>`), then run `npm run typecheck`, `npm run lint`,
`npm run build`, `npm test` and `npm run test:e2e`, and commit `package.json` and `package-lock.json`
together. **Never run `npm audit fix --force`:** it jumps packages across major versions without
checking that the rest of the project is compatible. Here it once moved Vite 5 → 8 (which needs a newer
Node.js and stopped the build) and React Router 6 → 7 in one step.

### Logs

`journalctl -u os-academy` and `journalctl -u os-academy-worker`. Sign-in failures and lockouts,
examination starts and results, payment state changes and unhandled errors (with a short reference the
learner also sees) are logged. Passwords, hashes, tokens, answer keys and credentials never are.
`ALGOPATH_LOG_LEVEL` sets the level (default `INFO`). nginx logs are in `/var/log/nginx/`.

---

## Load and concurrency on PostgreSQL

Both load harnesses run against SQLite by default, which is what CI uses. **PostgreSQL is the
production database, and the harnesses must be run against it on the server before real learners
arrive** — SQLite takes one writer at a time, so it cannot show how the real database behaves under
concurrent load.

Create an **empty** database whose name contains `load` (the harnesses refuse anything else, so they
cannot be pointed at production by accident), then run both:

```bash
sudo -u postgres createdb os_academy_load
sudo -u postgres psql -c "GRANT ALL ON DATABASE os_academy_load TO os_academy;"

# Examinations: 500 students, four web workers.
osa .venv/bin/python scripts/load/exam-load-test.py --students 500 --workers 4 \
    --database-url postgresql+psycopg2://os_academy:PASSWORD@127.0.0.1:5432/os_academy_load

# Checkouts and payment settlement: 200 learners, six racing payment processors.
osa .venv/bin/python scripts/load/payment-load-test.py --learners 200 --workers 4 --processors 6 \
    --database-url postgresql+psycopg2://os_academy:PASSWORD@127.0.0.1:5432/os_academy_load
```

Both must end in `PASSED`, with every database invariant at zero: no learner with two live papers,
no question answered twice, no purchase settled by two payments, no duplicate enrollment. Record the
response times — they are the baseline to compare against later. Drop the load database afterwards
(`sudo -u postgres dropdb os_academy_load`).

Until this has been run **on the server**, the application is not verified for production load.

---

## Production Go-Live Checklist

Run it on the real server, top to bottom.

**Infrastructure**
- [ ] **load and concurrency run on PostgreSQL, on this server** (`scripts/load/exam-load-test.py` and `payment-load-test.py` against an empty `…_load` database) — both `PASSED`, every invariant zero
- [ ] Ubuntu 24.04 installed and updated
- [ ] `node --version` is v24 (at least v22.12); `python3 --version` is 3.11 or newer
- [ ] PostgreSQL running (`systemctl status postgresql`), listening on 127.0.0.1 only
- [ ] nginx running; `sudo nginx -t` passes
- [ ] `os-academy` and `os-academy-worker` running; `os-academy-backup.timer` and
      `os-academy-health.timer` listed by `systemctl list-timers`
- [ ] firewall allows 22, 80 and 443 only (`sudo ufw status`); clock synchronised (`timedatectl`)
- [ ] domain DNS points at the server (`dig +short os-academy.shop`)
- [ ] HTTPS certificate valid; `sudo certbot renew --dry-run` passes

**Application**
- [ ] `manage.py db-status`: up to date (migrations successful)
- [ ] production build deployed (`npm run build`); `seed_exams.py --list`: 300 / 300 everywhere
- [ ] API reachable: `curl -fsS https://os-academy.shop/api/health`
- [ ] administrator signs in; `/admin/payments` and `/{site}/accounts` open
- [ ] registration, email verification and password reset work end to end (real emails)
- [ ] progress saves and appears on a second device
- [ ] an examination starts, saves, resumes after a reload, and submits
- [ ] a new learner is locked out of a course; an existing or granted learner is let in

**Security**
- [ ] secrets only in `/etc/os-academy/os-academy.env` (root:os-academy, 640); none in git
      (`git status` clean, no `.env` files in the checkout)
- [ ] HTTP redirects to HTTPS; security headers present (step 19)
- [ ] sign-in refuses a foreign `Origin`; no CORS headers on the API
- [ ] `health --probe`: both Workers allow the production origin, and no other
- [ ] `journalctl -u os-academy -u os-academy-worker` shows no passwords, tokens or keys
- [ ] a learner gets 403 on `/api/{site}/admin/...`; admin pages need an administrator

**Payments**
- [ ] `PAYMENTS_ENABLED=false` during the initial deployment
- [ ] OKX region confirmed; `OKX_API_BASE` matches it
- [ ] API key is READ-only (no Trade, no Withdraw) and IP-restricted to the server
- [ ] `PAYMENT_RECEIVING_ADDRESS` is this account's own USDT deposit address on TRC20
- [ ] `PAYMENT_TOKEN=USDT`, `PAYMENT_NETWORK=TRC20`
- [ ] `payments-check` prints PASSED
- [ ] `go-live-check` passes everything except the controlled purchase (exit code 3)
- [ ] health alerts reach a person
- [ ] controlled real staff purchase confirmed; OKX deposit, enrollment and ledger verified
      (steps 23–26); payment verification stayed server-side throughout

**Legal — owner decisions, not server checks**

Everything above is verified by running something. Nothing in this section is: each item is a
decision only the academy's owner can make, and no command will tell you it is done. The software
is complete without them — the Legal Center is built, tested and consistent with the application —
but the policies it publishes are not, and they say so in plain sight until these are settled.

- [ ] `OWNER` in `src/shared/legal/types.ts` is filled in: the operating entity, a contact address
      for legal and privacy enquiries, a postal address if one is published, the governing law and
      the place disputes are heard, and the commercial refund terms. The published pages do **not**
      advertise these gaps — each token carries a neutral fallback (`{{contactEmail|us}}`), so an
      unset value reads as ordinary prose rather than a placeholder. Run
      `pendingOwnerDetails()` from `src/shared/legal/types.ts` to list what is still unset
- [ ] a governing-law and jurisdiction clause is added to the Terms once the jurisdiction is
      settled. There is none today: the Terms deliberately carry no such clause rather than a
      placeholder standing in for one
- [ ] the refund terms in `OWNER.refundTerms` are the terms the academy will actually honour — not
      a figure copied from another site. The Payments & Refund Policy describes the mechanics
      (a refund is recorded by an administrator and paid by hand; the application holds no key that
      can move funds) and takes its commercial terms from this one value
- [ ] the retention period for financial records is established from the tax and accounting law of
      the place the academy operates in, and stated in the Privacy Policy, which currently says the
      period is outstanding rather than inventing one
- [ ] liability and warranty wording reviewed. The Terms disclaim warranties and preserve liability
      that cannot be excluded; they deliberately contain no liability cap, because none has been
      approved
- [ ] the whole Legal Center reviewed by a qualified legal adviser, and the tax position and the
      exchange's own terms reviewed, before payments are taken from the public

These documents were written and audited against the source code, so they describe this application
accurately. That is not the same as legal review, and being accurate about the software does not
make them correct for any jurisdiction. Do not treat an audit — by a person or by a tool — as a
substitute for advice from someone qualified to give it, and do not claim compliance with any law,
standard or certification that has not actually been assessed.

**Final GO criteria.** Production is **not** GO until the real VPS, the production PostgreSQL, the
domain, HTTPS, nginx, the systemd services, SMTP, the redeployed Cloudflare Workers and the
production environment are all verified; the OKX configuration is validated (`payments-check`
PASSED); `go-live-check` exits 0 after the controlled purchase; a backup has been restored in a
drill; and every item under **Legal** above is settled. Until then: **NO-GO — infrastructure prerequisites not yet validated.** Only then set
`PAYMENTS_ENABLED=true` for the public and announce the courses.

---

## Troubleshooting

| Problem | Look at |
|---|---|
| Database connection failure | `journalctl -u os-academy`; `DATABASE_URL` (host, port, password URL-safe); `sudo systemctl status postgresql`; `osa .venv/bin/python backend/manage.py db-status` |
| Migration failure | the `migrate` output — it stops before changing anything if its backup fails or a constraint would break existing rows; restore the `before-<revision>` backup into a new database if needed ([Backups and restore](#backups-and-restore)) |
| Server refuses to start | `journalctl -u os-academy` names the unsafe setting (secret key, SQLite, cookies, out-of-date schema, missing `backend/questions.json`) |
| nginx 502 | the app is not running or not on `127.0.0.1:8000`: `systemctl status os-academy`, `journalctl -u os-academy`, `/var/log/nginx/error.log` |
| TLS failure | `sudo certbot certificates`; the certificate paths in the nginx site; DNS points at this server; `sudo nginx -t` |
| Worker stopped | `health` shows worker UNAVAILABLE "stopped": `systemctl status os-academy-worker`, `journalctl -u os-academy-worker` |
| SMTP unavailable | `email-check` prints the SMTP error; host, port and `ALGOPATH_SMTP_SECURITY` (587 = `starttls`, 465 = `ssl`), username, password |
| OKX API unavailable | `health` OKX UNAVAILABLE "unreachable": the server's outbound HTTPS, OKX status; purchases stay pending and resume by themselves |
| OKX region mismatch | `payments-check` cannot authenticate (OKX rejects the key on another entity's domain): set `OKX_API_BASE` to your account's domain (EEA cannot take USDT) |
| TRC20 unavailable | `payments-check`: "not open for deposits" — check USDT → TRC20 under Deposit in the OKX app and the account's verification level |
| Receiving address mismatch | `payments-check`: the address is not one of the account's deposit addresses — copy it again from Assets → Deposit → USDT → TRC20 |
| Payment stuck pending | `health` signals and the worker log; `/admin/payments` → the purchase's history and the review queue (wrong amount, network, late payment) |
| Cloudflare CORS failure | `health --probe`: "does NOT allow" → add the domain to `ALLOWED_ORIGINS` and redeploy; "answers ANY origin" → redeploy from `workers/`. Meanwhile the AI Tutor does not answer, and KurdishPath falls back to the browser's own speech synthesis |
| Checkout says purchases are not open | `PAYMENTS_ENABLED`, `payments-check`, and the worker's hourly OKX check (it closes checkout when a check fails) |

---

## Tests

| Command | Checks |
|---|---|
| `npm run lint` · `npm run typecheck` | ESLint · TypeScript (strict) |
| `npm run build` | catalogs, types and the production bundle |
| `npm run test:api` | the server suite: accounts, sessions, page guard, examinations, courses, payments (simulated provider, OKX client against a stand-in), health, go-live, proxy handling |
| `npm run test:content` | TurkishPath and EnglishPath curriculum validators, the exam banks |
| `npm test` | `test:api` + `test:content` |
| `npm run test:e2e` | browser end-to-end (needs a build and Chrome; `E2E_PYODIDE=1` also runs in-browser Python) |
| `npm run test:load` | concurrent load on the examination API |
| `python scripts/load/payment-load-test.py` | concurrent checkouts and payment settlement |
| `npm run test:payments-load` | concurrent checkouts and racing payment workers |
| `npm run check:portability` | case-exact imports and other Windows → Linux pitfalls |

### A known intermittent in the end-to-end suite

`npm run test:e2e` occasionally fails one test with `Navigation timeout of 30000 ms exceeded`, and a
different test each time. It is **pre-existing and environmental, not a regression**: three
consecutive runs at a clean checkout produced one such failure, in a test unrelated to any change.

What has been ruled out, so the next person does not repeat it:

- **Leaked browser contexts.** Every context the harness opens is closed, including those inside
  `finally` blocks.
- **Server errors.** The server log for a failing run carries no 500, no `OperationalError` and no
  `database is locked`. The only traceback is a Windows `ConnectionResetError` from
  `_ProactorBasePipeTransport._call_connection_lost` — asyncio noise when a browser context tears
  down mid-request, a symptom rather than a cause.

The remaining suspicion is socket handling under many short-lived Chrome contexts on Windows'
proactor event loop. It has not been chased further because the fix is not obvious and the
alternatives — longer timeouts, added waits, retries — would hide it rather than solve it. Re-run
the suite; if the same test fails twice in a row, that is a real failure and not this.

On PostgreSQL (a new, empty database whose name contains `os_academy_test`):

```bash
OS_ACADEMY_TEST_DATABASE_URL=postgresql+psycopg2://USER:PASSWORD@localhost:5432/os_academy_test python -m pytest backend/tests -q
python scripts/load/payment-load-test.py --learners 100 --workers 4 --processors 6 \
    --database-url postgresql+psycopg2://USER:PASSWORD@localhost:5432/os_academy_load   # an EMPTY *load* database
```

The suites never use real addresses, transactions, SMTP servers or OKX credentials. CI
(`.github/workflows/ci.yml`) runs lint, types, build, both test databases, the load tests and the
end-to-end suite.

---

## Reference

### Accounts and administration

- **One account per person.** An account is academy-wide (`users.site = 'all'`): one address, one
  password, one session that every course accepts. Signing in is not enrolling.
- **Courses are enrollments.** `course_enrollments` holds one row per (account, product), with its
  source (`purchase` or `admin_granted`), status (`active` / `revoked`), dates, the granting
  administrator, the purchase and an internal note. A unique constraint on (account, product) allows
  one enrollment per account and product; a payment and a grant for the same product leave one row.
  Revoking keeps the row and the learner's progress; granting again restores the same row.
- **Products, not pages, are sold.** Each course is sold on its own at its own price — Python
  Programming Basics $100, Artificial Intelligence $300, Cybersecurity $300, Data Analysis $500,
  Application Development $300, User Interface Development $300, and Turkish, English and Kurdish
  $300 each. The Full Technology Courses package (`aigopath`, $3,000) opens all six technology
  courses together. Every course page, file and API call is checked on the server
  (`enrollment.has_course_access`); the web app only chooses which door to show.
- **The technology package is paid a day at a time.** Ten payments of $300, each a real verified
  payment — nothing is charged automatically, because the academy cannot take money from anybody.
  The courses open only when the whole $3,000 has been verified: until then there is no
  `course_enrollments` row at all, so partial payment cannot open a course by any route. See
  `payments/installments.py`, and `courses.list_price_cents` for what a course costs on its own
  (announced courses have a price and no product, which is why they still cannot be bought).
- **An entitlement is not a course.** That one product opens six courses, and a learner never meets
  it: they see six standalone courses, each with its own landing page, curriculum, Concept Clarity
  library, progress page (`/programming/{course}/progress`) and navigation. Nothing learner-facing
  presents them as one “Technology course”; “Technology” names the learning area, and the product's
  own name stays in the administrator's pages and at checkout, where it is what is being bought.
- Self-registered learners verify their email and open nothing until they enroll. Administrators open
  every course and are never enrolled.

| Page | For |
|---|---|
| `/login`, `/signup` (and `/{site}/login`, `/{site}/signup` in a course's colours) | everyone: one account |
| `/learning`, `/profile`, `/settings` (`#security`) | learners: their courses, account, purchases, password |
| `/courses`, `/courses/{slug}`, `/checkout/{product}` | browsing and enrolling |
| `/admin`, `/admin/users`, `/admin/users/{id}`, `/admin/courses`, `/admin/courses/{product}`, `/admin/enrollments`, `/admin/audit` | administrators: people, courses, enrollments and the record of every change |
| `/programming/accounts`, `/turkish/accounts`, `/english/accounts`, `/kurdish/accounts` | the older per-course consoles (Exam Hall results live in the technology one) |
| `/{site}/exam-bank` | administrators: the examination banks (TurkishPath, EnglishPath, KurdishPath) |
| `/admin/payments` | administrators: health, purchases, review queue, enrollments, products, ledger |

The admin pages read `/api/{site}/admin/academy/*` (read-only, paginated, sorted and filtered in the
database, one query per table per page), grant or revoke through
`/api/{site}/admin/commerce/enrollments`, and create, edit, deactivate and delete accounts through
`/api/{site}/admin/users` — the same routes the older consoles have always used. A learner's own
enrollments are `/api/{site}/commerce/enrollments`, which takes the account from the session and no id.

**Passwords.** An administrator can give an account a new password, generated in the browser from
`crypto.getRandomValues` (20 characters) or typed, and it is shown once, on that screen. Nothing can
read an existing password: the server stores an argon2id hash, no route returns it, and no audit
entry records one. Setting a password ends every session that account had.

**Exam Hall results.** An account's page can clear every Exam Hall paper and answer the learner has
(`POST /api/programming/admin/users/{id}/reset-progress`, behind a typed confirmation). The account,
its courses and its lesson progress stay; the audit log records `user.progress_reset`.

**The record.** `/admin/audit` is the audit log: who did what, to whom, when — accounts created,
changed, deactivated and deleted, passwords set, roles changed, courses granted, revoked and
restored. Each account's page shows its own slice of it.

```bash
python backend/manage.py list-users [--site turkish]
python backend/manage.py create-user --role admin --email you@example.com --name "Your Name"
python backend/manage.py create-user --site turkish --email learner@example.com
python backend/manage.py promote --email someone@example.com
python backend/manage.py grant-course --email learner@example.com --site english
```

**Migration 0006** adds `users.admin_note`, one nullable column holding an administrator's note about
an account (why it exists, who asked for it). It is additive — every existing row keeps working — and
the note is read and written only through the administrator's routes, never a learner's.

**Upgrading to academy-wide accounts (migration 0005).** Run `manage.py migrate` as for any
release; it takes a verified backup first. The migration keeps every account, enrollment, purchase,
progress record and examination attempt. Accounts that shared an address on different sites become
one: the survivor is the most recently used *trusted* account (created by an administrator, or with a
verified email) — an unverified self-sign-up never supplies the password — and everything the others
owned moves to it. An address shared with an administrator is left alone and logged. If two merged
accounts would collide (progress for the same course, two open checkouts for one product, two
examinations in progress), the migration stops and changes nothing. It cannot be reversed; restore the
`before-0005` backup instead. Sessions of merged-away accounts end, so those learners sign in once more.

In production, prefix these with `osa .venv/bin/` as in the deployment steps.

### Examinations

TurkishPath, KurdishPath and EnglishPath have a graded examination at each of six levels: 300
questions per level, 40 drawn at random per attempt, 45 minutes, pass mark 60%, marked on the server;
the answer key never reaches the browser before the paper is handed in, and a handed-in paper is kept
as a record. AIGoPath's Exam Hall draws 30 questions from `backend/questions.json`.

> **KurdishPath's levels are a provisional curriculum mapping, not a CEFR certification.** Turkish
> and English are organised against the published CEFR descriptors for those languages. Sorani
> Kurdish has no official CEFR alignment, so its six levels are the academy's own progression,
> labelled in the same shape for consistency. Nothing here certifies a CEFR level for Kurdish, and
> the interface should not be changed to imply that it does.

### The Legal Center

`/legal` holds every policy: Terms of Service, Privacy, Course & Enrollment, Payments & Refunds,
Examination, Account & Security, and Cookies & Technology. `/terms`, `/privacy` and `/refunds`
redirect into it.

| To change | Edit |
|---|---|
| the wording of one policy | `src/shared/legal/documents/<slug>.ts` |
| the version and the two dates (all pages share them) | `LEGAL_VERSION`, `LEGAL_EFFECTIVE_DATE`, `LEGAL_LAST_UPDATED` in `src/shared/legal/types.ts` |
| the operating entity, contact address, governing law, refund terms | `OWNER` in `src/shared/legal/types.ts` |
| a number a policy quotes (paper size, pass mark, payment window …) | `FACTS` in `src/shared/legal/types.ts`, beside the setting it mirrors |
| which policies exist, and their order | `LEGAL_DOCUMENTS` in `src/shared/legal/registry.ts` |

Every field of `OWNER` is `null` until the owner supplies it. A policy that needs one writes
`{{token}}`, and the page prints a visible `[… — to be provided]` in its place rather than
inventing a company name, an address or a refund window; the Legal Center lists what is outstanding
until the last one is filled in. `FACTS` mirrors the defaults in `backend/app/config.py` — change a
setting on your server and change it there too, or the policy quotes a number that is no longer true.

### Security model, in short

argon2id password hashes; short-lived access tokens in memory and a rotating httpOnly, `SameSite`
refresh cookie per course (`Secure` in production); account lockout and rate limits; sign-in refuses
foreign origins; every course's pages, code and data behind its sign-in and enrollment on the server;
a strict Content-Security-Policy; errors reach learners as one sentence with a reference. Known limits:
rate-limit counters are per process (nginx's `limit_req` is the global layer), and CORS on the Workers
does not stop direct, non-browser calls.

### Where things are

```
src/app/          routes, home, sign-in and sign-up, courses and checkout, Legal Center, admin payments
src/shared/       the shell, design system, auth clients, accounts console, progress sync, legal/
src/AIGoPath/  src/TurkishPath/  src/EnglishPath/  src/KurdishPath/   the four courses
public/           static files per course and the brand logos
backend/          FastAPI server (app/), migrations (alembic/), manage.py, worker.py, backup.py,
                  seed_exams.py, run.py, tests/
workers/          the two Cloudflare Workers
deploy/           production files: env template, nginx site, systemd units and timers
scripts/          dev runner, catalog and exam-bank generators, e2e and load tests, content audits
```

### History

This README replaces the earlier separate documents (deployment, payments, security, testing,
architecture and the merge report). They remain in git history, e.g.
`git show 6a4c666:documentation/PAYMENTS.md`.
