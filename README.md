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
[Domain Configuration](#domain-configuration) · [Production Deployment](#production-deployment) ·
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

The home page (`/`) leads to each course. Each course has its own sign-up and sign-in pages and its
own learner accounts; administrators have one account for the whole academy.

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
| Python | 3.11 or newer (tested on 3.11) | same |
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
characters (`ALGOPATH_EMAIL_FROM='OS Academy <no-reply@YOUR_DOMAIN>'`) — systemd, `bash` and the
development loader all accept that.

**Required in production** (the server refuses to start without the first three, and names the problem):

| Variable | Secret | Value |
|---|---|---|
| `ALGOPATH_ENV` | no | `production` |
| `SECRET_KEY` | **yes** | 32+ random characters: `python3 -c "import secrets; print(secrets.token_urlsafe(48))"` |
| `DATABASE_URL` | **yes** (contains the password) | `postgresql+psycopg2://os_academy:PASSWORD@127.0.0.1:5432/os_academy` |
| `ALGOPATH_DOTENV` | no | `0` |
| `ALGOPATH_PUBLIC_URL` | no | `https://YOUR_DOMAIN` — links in emails; required for payments |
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

`/etc/os-academy/os-academy.env`. **Every value in `YOUR_…` form is a placeholder** — replace it with
the real value on the server, and nowhere else.

```ini
# --- the application --------------------------------------------------------
ALGOPATH_ENV=production
ALGOPATH_DOTENV=0
SECRET_KEY=YOUR_SECRET_KEY_48_RANDOM_CHARACTERS
DATABASE_URL=postgresql+psycopg2://os_academy:YOUR_DATABASE_PASSWORD@127.0.0.1:5432/os_academy
ALGOPATH_PUBLIC_URL=https://YOUR_DOMAIN
ALGOPATH_TRUSTED_PROXIES=127.0.0.1
ALGOPATH_WORKERS=4
ALGOPATH_BACKUP_DIR=/var/backups/os-academy

# --- email ------------------------------------------------------------------
ALGOPATH_SMTP_HOST=YOUR_SMTP_HOST
ALGOPATH_SMTP_PORT=587
ALGOPATH_SMTP_SECURITY=starttls
ALGOPATH_SMTP_USERNAME=YOUR_SMTP_USERNAME
ALGOPATH_SMTP_PASSWORD='YOUR_SMTP_PASSWORD'
ALGOPATH_EMAIL_FROM='OS Academy <no-reply@YOUR_DOMAIN>'

# --- payments: OFF until every go-live gate has passed ------------------------
PAYMENTS_ENABLED=false
PAYMENT_ENVIRONMENT=production
PAYMENT_PROVIDER=okx
PAYMENT_TOKEN=USDT
PAYMENT_NETWORK=TRC20
PAYMENT_RECEIVING_ADDRESS=YOUR_USDT_TRC20_ADDRESS
PAYMENT_WINDOW_HOURS=24

# --- OKX: a READ-ONLY, IP-restricted API key ----------------------------------
OKX_API_BASE=https://openapi.okx.com
OKX_API_KEY=YOUR_READ_ONLY_API_KEY
OKX_API_SECRET='YOUR_API_SECRET'
OKX_API_PASSPHRASE='YOUR_API_PASSPHRASE'
```

`OKX_API_BASE` above is the global domain — change it if your account belongs to another OKX entity
(see the table above). Generate `SECRET_KEY` and the database password with
`python3 -c "import secrets; print(secrets.token_urlsafe(48))"` (URL-safe, so no escaping is needed
inside `DATABASE_URL`).

`PAYMENTS_ENABLED` stays `false` at first. It becomes `true` only in step 23 of the
[deployment](#production-deployment), for the controlled real purchase, once every other gate has
passed — and goes back to `false` at once if that purchase does not confirm end to end.

---

## Domain Configuration

The domain is never hard-coded. Replace `YOUR_DOMAIN` (e.g. `academy.example.org`, without `https://`
or a trailing slash) in exactly these places:

| Where | What |
|---|---|
| `/etc/os-academy/os-academy.env` | `ALGOPATH_PUBLIC_URL=https://YOUR_DOMAIN`, and the address in `ALGOPATH_EMAIL_FROM` |
| `/etc/nginx/sites-available/os-academy` | both `server_name` lines and the two certificate paths |
| the `certbot` command | `-d YOUR_DOMAIN` |
| `workers/ai-tutor/worker.js` | `"https://YOUR_DOMAIN"` in `ALLOWED_ORIGINS` |
| `workers/kurdish-tts/tts-proxy.js` | `"https://YOUR_DOMAIN"` in `ALLOWED_ORIGINS` |

**DNS:** at your domain registrar or DNS provider, create an `A` record for `YOUR_DOMAIN` pointing to
the server's public IPv4 address (and an `AAAA` record for its IPv6 address, if it has one). Wait
until `dig +short YOUR_DOMAIN` returns the server's address before requesting the certificate. Serve
the academy on one host name: the sign-in origin check compares against the host the browser used.

`manage.py go-live-check` refuses `localhost`, IP addresses and reserved names as the production
domain.

---

## Production Deployment

The order matters. Commands are for **Ubuntu 24.04** and are run as an administrator with `sudo`.
Linux deployment has **not yet been performed or tested**; the nginx configuration was rehearsed on
Windows (see [nginx](#nginx)). The project's own commands (`manage.py`, `backup.py`, `seed_exams.py`,
`worker.py`, `npm run …`) are the tested ones.

**1. Register the domain.**

**2. Provision the Linux server** (Ubuntu 24.04 LTS, 2+ CPU cores, 4 GB+ RAM). Allow inbound
ports 22, 80 and 443 only — never 8000 or 5432.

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

**7. Upload the application.** A system user runs it; the code lives in `/srv/os-academy`:

```bash
sudo useradd --system --create-home --home-dir /var/lib/os-academy --shell /usr/sbin/nologin os-academy
sudo install -d -o os-academy -g os-academy /srv/os-academy
sudo -u os-academy -H git clone YOUR_REPOSITORY_URL /srv/os-academy
cd /srv/os-academy
sudo -u os-academy -H python3 -m venv .venv
sudo -u os-academy -H .venv/bin/pip install -r backend/requirements.txt

# the Exam Hall bank, copied from your secure store (e.g. scp to /tmp first):
sudo install -o os-academy -g os-academy -m 640 /tmp/questions.json backend/questions.json
rm /tmp/questions.json
```

**8. Configure the environment.**

```bash
sudo install -d -m 750 -o root -g os-academy /etc/os-academy
sudo install -m 640 -o root -g os-academy /dev/null /etc/os-academy/os-academy.env
sudo nano /etc/os-academy/os-academy.env      # paste "Production Environment Example" and fill it in
sudo install -d -m 700 -o os-academy -g os-academy /var/backups/os-academy
```

Leave SMTP and OKX values as placeholders or empty for now if you do not have them yet — steps 16
and 17 fill them in. The rest of this guide runs the project's commands as the service user with that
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
osa .venv/bin/python backend/manage.py create-user --role admin --email you@YOUR_DOMAIN --name "Your Name"
```

**11. Configure nginx** — write `/etc/nginx/os-academy-proxy.conf` and
`/etc/nginx/sites-available/os-academy` exactly as in [nginx](#nginx). Do not enable the site yet.

**12. Configure HTTPS** — obtain the certificate while Ubuntu's default site still answers on port 80,
then switch to the academy's site:

```bash
sudo certbot certonly --nginx -d YOUR_DOMAIN --deploy-hook "systemctl reload nginx"
sudo ln -s /etc/nginx/sites-available/os-academy /etc/nginx/sites-enabled/os-academy
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
sudo certbot renew --dry-run                         # renewal works
```

**13. Configure the application service** — `/etc/systemd/system/os-academy.service`, see
[systemd services and the worker](#systemd-services-and-the-worker).

**14. Configure the payment worker service** — `/etc/systemd/system/os-academy-worker.service`, plus
the backup and health timers, from the same section. Then:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now os-academy os-academy-worker os-academy-backup.timer os-academy-health.timer
curl -fsS https://YOUR_DOMAIN/api/health             # {"status":"ok",...}
```

**15. Configure the Cloudflare Workers** — put `https://YOUR_DOMAIN` in both allow-lists and deploy
both Workers: [Cloudflare Workers](#cloudflare-workers).

**16. Configure SMTP** — fill in the `ALGOPATH_SMTP_*` and `ALGOPATH_EMAIL_FROM` values, then:

```bash
sudo systemctl restart os-academy os-academy-worker
osa .venv/bin/python backend/manage.py email-check --send-to you@YOUR_DOMAIN    # PASSED, and it arrives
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
BASE=https://YOUR_DOMAIN
curl -sSI $BASE/ | grep -iE 'content-security-policy|strict-transport|x-frame-options'
curl -s -o /dev/null -w '%{http_code}\n' http://YOUR_DOMAIN/          # 301 to https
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

Two files. `/etc/nginx/os-academy-proxy.conf`:

```nginx
proxy_http_version 1.1;
proxy_set_header Connection "";
proxy_set_header Host $host;                                   # the sign-in origin check needs it
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_read_timeout 60s;
```

`/etc/nginx/sites-available/os-academy` (replace `YOUR_DOMAIN` four times):

```nginx
upstream os_academy {
    server 127.0.0.1:8000;
    keepalive 32;                      # idle connections kept open to the app
    keepalive_timeout 60s;             # MUST be shorter than ALGOPATH_KEEPALIVE (75 s)
}

# Sign-in attempts per address, on top of the application's own limits.
limit_req_zone $binary_remote_addr zone=signin:10m rate=30r/m;

server_tokens off;                     # do not announce the nginx version

server {
    listen 80;
    server_name YOUR_DOMAIN;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;              # nginx 1.25.1 and newer: "listen 443 ssl;" plus "http2 on;"
    server_name YOUR_DOMAIN;
    ssl_certificate     /etc/letsencrypt/live/YOUR_DOMAIN/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/YOUR_DOMAIN/privkey.pem;

    client_max_body_size 6m;           # progress sync accepts up to 5 MB

    location ~ ^/api/[a-z]+/auth/login$ {
        limit_req zone=signin burst=60 nodelay;   # a classroom signing in together fits in the burst
        limit_req_status 429;
        proxy_pass http://os_academy;
        include /etc/nginx/os-academy-proxy.conf;
    }

    location / {
        proxy_pass http://os_academy;
        include /etc/nginx/os-academy-proxy.conf;
    }
}
```

- **Routing.** nginx sends everything — pages, static files and `/api` — to the application, which
  serves `dist/`, answers `/api/*`, returns `index.html` for page URLs (so direct links and refresh
  work) and applies the page guard. nginx serves no files itself.
- **Security headers** (Content-Security-Policy, HSTS, X-Frame-Options, X-Content-Type-Options,
  Referrer-Policy, Permissions-Policy) are set by the application (`backend/app/headers.py`); nginx
  does not add them. A new third-party script needs `ALGOPATH_CONTENT_SECURITY_POLICY`.
- **Trusted proxy.** The app believes `X-Forwarded-For` only from `ALGOPATH_TRUSTED_PROXIES`
  (`127.0.0.1`) and only the entry nginx added, so a forged header cannot dodge rate limits.
- **Limits.** 6 MB request bodies at nginx (the app itself refuses progress over 5 MB); sign-in bursts
  over 60 per address get 429 from nginx; the app has its own per-account and per-address limits.
- **Keep-alive order.** nginx's 60 s upstream keep-alive must stay shorter than the app's
  `ALGOPATH_KEEPALIVE` (75 s), or a request can land on a connection the app is closing.

**What has been tested.** This configuration ran for real in a **Windows rehearsal** (nginx 1.31.6,
self-signed certificate, the app in production mode on PostgreSQL 16, the worker as its own process):
redirect, TLS, HTTP/2, headers, cookies (`Secure; HttpOnly; SameSite`), forged `X-Forwarded-For`
ignored, 413 and 429 limits, direct links, and the app unreachable except through nginx — all passed.
It has **not** yet run on Linux; check it with `sudo nginx -t` and step 19's smoke checks.

---

## systemd services and the worker

**The worker is required.** It is what detects deposits, confirms purchases, opens courses, expires
old checkouts, reconciles and sends every email. Without it, payments stay pending forever and no
email leaves. Running it twice by accident is safe (every job is idempotent).

`/etc/systemd/system/os-academy.service` — the application:

```ini
[Unit]
Description=OS Academy
After=network-online.target postgresql.service
Wants=network-online.target

[Service]
User=os-academy
Group=os-academy
WorkingDirectory=/srv/os-academy
EnvironmentFile=/etc/os-academy/os-academy.env
ExecStart=/srv/os-academy/.venv/bin/python backend/run.py --host 127.0.0.1 --port 8000
Restart=on-failure
RestartSec=3
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ReadWritePaths=/var/backups/os-academy
ProtectHome=true

[Install]
WantedBy=multi-user.target
```

`/etc/systemd/system/os-academy-worker.service` — the background worker:

```ini
[Unit]
Description=OS Academy background worker (email, payments)
After=network-online.target postgresql.service
Wants=network-online.target

[Service]
User=os-academy
Group=os-academy
WorkingDirectory=/srv/os-academy
EnvironmentFile=/etc/os-academy/os-academy.env
Environment=ALGOPATH_IN_PROCESS_WORKER=0
ExecStart=/srv/os-academy/.venv/bin/python backend/worker.py
Restart=always
RestartSec=5
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true

[Install]
WantedBy=multi-user.target
```

Nightly backup — `/etc/systemd/system/os-academy-backup.service` and `os-academy-backup.timer`:

```ini
# os-academy-backup.service
[Service]
Type=oneshot
User=os-academy
WorkingDirectory=/srv/os-academy
EnvironmentFile=/etc/os-academy/os-academy.env
ExecStart=/srv/os-academy/.venv/bin/python backend/backup.py create --label nightly

# os-academy-backup.timer
[Timer]
OnCalendar=*-*-* 02:30
Persistent=true
[Install]
WantedBy=timers.target
```

Health every 5 minutes — `/etc/systemd/system/os-academy-health.service` and `os-academy-health.timer`
(a non-zero exit fails the unit; point `OnFailure=` at whatever alerts a person):

```ini
# os-academy-health.service
[Unit]
# OnFailure=YOUR_ALERTING_UNIT.service
[Service]
Type=oneshot
User=os-academy
WorkingDirectory=/srv/os-academy
EnvironmentFile=/etc/os-academy/os-academy.env
ExecStart=/srv/os-academy/.venv/bin/python backend/manage.py health

# os-academy-health.timer
[Timer]
OnCalendar=*:0/5
[Install]
WantedBy=timers.target
```

Everyday commands:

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

These unit files are the documented templates; the worker was run as its own process, stopped and
restarted in the Windows rehearsal (health reported it UNAVAILABLE within two minutes, then HEALTHY),
but **systemd itself has not been executed yet** — check each unit with `systemctl status` after step 14.

---

## Cloudflare Workers

| Worker | Folder | Deployed name / URL | Secret |
|---|---|---|---|
| AI Tutor (AIGoPath lesson pages) | `workers/ai-tutor/` (`worker.js`, `wrangler.toml`) | `algopath-tutor` · `https://algopath-tutor.omar-algopath.workers.dev` | none — uses the Workers AI binding |
| Kurdish speech relay (KurdishPath) | `workers/kurdish-tts/` (`tts-proxy.js`, `wrangler.toml`) | `kurdish-tts-proxy` · `https://kurdish-tts-proxy.omar-algopath.workers.dev` | `KURDISH_TTS_API_KEY` (your kurdishtts.com key) |

Before deploying, replace `"https://YOUR_DOMAIN"` in `ALLOWED_ORIGINS` in **both** `worker.js` and
`tts-proxy.js` with the production origin (scheme and host, no trailing slash). Left as the
placeholder, the Workers fail closed: no production page may call them. The localhost entries only
serve local development. **Never use `"*"`** — it would let any website spend your quota; the Kurdish
Worker currently deployed answers `Access-Control-Allow-Origin: *` (an older copy than this
repository's), so it **must** be redeployed from this folder.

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

---

## Payment Safety

- **Price.** Each course costs **300 USD**, stored in the database (administrators can change it in
  `/admin/payments`; a new price applies to new checkouts only).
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

```bash
osa .venv/bin/python backend/backup.py create --label manual   # pg_dump, verified, then old ones pruned
osa .venv/bin/python backend/backup.py list
```

Each backup is verified after it is written; the newest 14 are kept (`ALGOPATH_BACKUP_KEEP`). Copy
`/var/backups/os-academy` off the server as well (another host or object storage): backups contain
every account's data — store them privately. A nightly dump can lose up to a day; use your host's
snapshots or PostgreSQL WAL archiving for more.

**Restoring never overwrites the live database.** Restore into a new, empty database, check it, then
switch:

```bash
sudo -u postgres createdb -O os_academy os_academy_restored
osa .venv/bin/python backend/backup.py restore /var/backups/os-academy/os-academy-<time>-nightly.dump \
    --into postgresql+psycopg2://os_academy:YOUR_DATABASE_PASSWORD@127.0.0.1:5432/os_academy_restored
# point DATABASE_URL at os_academy_restored, then:
sudo systemctl restart os-academy os-academy-worker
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

## Production Go-Live Checklist

- [ ] Linux server ready
- [ ] domain configured
- [ ] DNS configured
- [ ] real TLS certificate active (`certbot renew --dry-run` passes)
- [ ] PostgreSQL production database ready
- [ ] backup verified (`backup.py create`, `backup.py list`, and a test restore into a new database)
- [ ] nginx tested (`sudo nginx -t`, step 19's smoke checks)
- [ ] systemd app service tested
- [ ] worker tested (`systemctl status os-academy-worker`; `health` shows it HEALTHY)
- [ ] Cloudflare workers deployed
- [ ] production CORS verified (`health --probe`: both Workers allow the domain, and no other)
- [ ] SMTP tested (`email-check --send-to`, message received)
- [ ] OKX region verified
- [ ] OKX API base verified (`OKX_API_BASE` matches the account's OKX entity)
- [ ] read-only API key configured (IP-restricted to the server)
- [ ] withdrawal permission disabled
- [ ] trading permission disabled
- [ ] USDT-TRC20 deposit verified (listed under Deposit in the OKX app)
- [ ] receiving address verified (the account's own USDT-TRC20 address)
- [ ] `payments-check` PASSED
- [ ] `go-live-check` passed except final controlled payment (exit code 3)
- [ ] legal pages finalized — replace the drafts in `src/app/pages/LegalPage.tsx` (`/terms`,
      `/privacy`, `/refunds`, marked "Draft — not the final policy") with approved text, then rebuild
- [ ] legal, tax and OKX-terms review done for selling courses for USDT
- [ ] health alerts configured (the health timer's failures reach a person)
- [ ] controlled real payment completed
- [ ] OKX deposit verified
- [ ] enrollment verified
- [ ] ledger reconciled
- [ ] final production tests passed (`go-live-check` exit 0, `health` HEALTHY)
- [ ] PAYMENTS_ENABLED=true only after all gates pass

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
| `npm run test:payments-load` | concurrent checkouts and racing payment workers |
| `npm run check:portability` | case-exact imports and other Windows → Linux pitfalls |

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

- Learners have one account per course; the same email may hold separate accounts on different
  courses. Self-registered learners verify their email and open nothing until they buy the course.
- Administrators are academy-wide: one account signs in from any course and manages every course's
  accounts. Learners who existed before paid courses were given access by migration and keep it.

| Page | For |
|---|---|
| `/{site}/signup`, `/{site}/login` | learners (`site` = `programming`, `turkish`, `english`, `kurdish`) |
| `/courses`, `/my-courses` | buying and listing courses |
| `/programming/accounts`, `/turkish/accounts`, `/english/accounts`, `/kurdish/accounts` | administrators: every course's accounts |
| `/{site}/exam-bank` | administrators: the examination banks (TurkishPath, EnglishPath, KurdishPath) |
| `/admin/payments` | administrators: health, purchases, review queue, enrollments, products, ledger |

```bash
python backend/manage.py list-users [--site turkish]
python backend/manage.py create-user --role admin --email you@example.com --name "Your Name"
python backend/manage.py create-user --site turkish --email learner@example.com
python backend/manage.py promote --email someone@example.com
python backend/manage.py copy-user --email learner@example.com --from programming --to turkish
```

In production, prefix these with `osa .venv/bin/` as in the deployment steps.

### Examinations

TurkishPath, KurdishPath and EnglishPath have a graded examination at each of six levels: 300
questions per level, 40 drawn at random per attempt, 45 minutes, pass mark 60%, marked on the server;
the answer key never reaches the browser before the paper is handed in, and a handed-in paper is kept
as a record. AIGoPath's Exam Hall draws 30 questions from `backend/questions.json`.

### Security model, in short

argon2id password hashes; short-lived access tokens in memory and a rotating httpOnly, `SameSite`
refresh cookie per course (`Secure` in production); account lockout and rate limits; sign-in refuses
foreign origins; every course's pages, code and data behind its sign-in and enrollment on the server;
a strict Content-Security-Policy; errors reach learners as one sentence with a reference. Known limits:
rate-limit counters are per process (nginx's `limit_req` is the global layer), and CORS on the Workers
does not stop direct, non-browser calls.

### Where things are

```
src/app/          routes, home, sign-in and sign-up, courses and checkout, legal pages, admin payments
src/shared/       the shell, design system, auth clients, accounts console, progress sync
src/AIGoPath/  src/TurkishPath/  src/EnglishPath/  src/KurdishPath/   the four courses
public/           static files per course and the brand logos
backend/          FastAPI server (app/), migrations (alembic/), manage.py, worker.py, backup.py,
                  seed_exams.py, run.py, tests/
workers/          the two Cloudflare Workers
scripts/          dev runner, catalog and exam-bank generators, e2e and load tests, content audits
```

### History

This README replaces the earlier separate documents (deployment, payments, security, testing,
architecture and the merge report). They remain in git history, e.g.
`git show 6a4c666:documentation/PAYMENTS.md`.
