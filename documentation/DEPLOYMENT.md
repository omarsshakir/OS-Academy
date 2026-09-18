# Deploying OS Academy

How to put OS Academy in front of real learners: one Linux server running the application, a
PostgreSQL database, and a reverse proxy that terminates HTTPS.

The application commands in this guide (install from `requirements.txt` into a clean environment,
build, migrate, seed, run with several workers, back up, restore) were run in the deployment readiness
audit against PostgreSQL 16 with Python 3.11 and Node 20.

The production rehearsal then ran the §8 nginx configuration for real (nginx 1.31.6, HTTPS with a
self-signed certificate) in front of the application in production mode on PostgreSQL 16, with the
worker as its own process: a pre-payments database migrated with `manage.py migrate`, the proxy
checks listed in §8, learner journeys, stopping and restarting the worker, and `go-live-check`. It found and fixed
two problems (a sign-in made on the server itself through nginx crashed; see §8) and the changes
below are in this guide. It ran on **Windows**, because no Linux server was available: **the systemd
units have still not been executed**, and nginx has not run on Linux. Test both on your server before
the first class.

```
   learners ──HTTPS──▶  nginx (TLS, HTTP/1.1 keep-alive to the app)
                          │  127.0.0.1:8000
                          ▼
                 python backend/run.py --workers N      (uvicorn; serves dist/ AND /api)
                          │  SQLAlchemy pool per worker
                          ▼
                    PostgreSQL 14+          nightly: python backend/backup.py create
```

The application must be served by its own server, never by a static host: the server is what keeps
each site's pages, code and data behind that site's sign-in (`backend/app/pageguard.py`).

---

## 1. Requirements

| | |
|---|---|
| OS | Linux (Ubuntu 22.04/24.04 or similar). Windows works for development only. |
| Python | 3.11+ |
| Node.js | 20+ (only to build the web application) |
| PostgreSQL | 14+ (tested on 16). Client tools `pg_dump`, `pg_restore`, `psql` of the same major version on the app server, for backups. |
| Reverse proxy | nginx (example below), Caddy, or a load balancer that terminates TLS |
| Memory | per worker process, plus 64 MB for each sign-in being checked (argon2id's memory cost) |

## 2. Install

```bash
sudo useradd --system --home /srv/os-academy --shell /usr/sbin/nologin os-academy
sudo -u os-academy git clone <your repository> /srv/os-academy
cd /srv/os-academy

python3.11 -m venv .venv
.venv/bin/pip install -r backend/requirements.txt

npm ci
npm run build                        # type-checks, then builds dist/
```

Two server-side files are deliberately **not** in the repository, because they hold answer keys:

| File | How to get it on the server |
|---|---|
| `backend/questions.json` | the AIGoPath Exam Hall bank. Copy it from the current installation or your secure store (`scp`, never a public URL). The server refuses to start without it. |
| `backend/exam-banks/*.json` | the TurkishPath, KurdishPath and EnglishPath banks. Rebuild them — the generator is deterministic: `node scripts/exams/generate-banks.mjs && npm run exams:validate` |

## 3. PostgreSQL

Create a database and an application role that owns it and nothing else:

```sql
CREATE ROLE os_academy LOGIN PASSWORD '<from your secret store>' NOSUPERUSER NOCREATEDB NOCREATEROLE;
CREATE DATABASE os_academy OWNER os_academy ENCODING 'UTF8';
```

Size `max_connections` for the workers: each worker keeps a pool of `ALGOPATH_DB_POOL_SIZE` +
`ALGOPATH_DB_MAX_OVERFLOW` connections (default 10 + 10). Four workers need 80; PostgreSQL's default of
100 leaves room for backups and `psql`. The application sets every session to UTC itself.

## 4. Configuration

Production reads its settings from the service environment, not from a file in the checkout. Put
them in a root-owned file only the service can read:

```bash
sudo install -d -m 750 -o root -g os-academy /etc/os-academy
sudo install -m 640 -o root -g os-academy /dev/null /etc/os-academy/os-academy.env
sudo editor /etc/os-academy/os-academy.env
```

```ini
ALGOPATH_ENV=production
ALGOPATH_DOTENV=0
SECRET_KEY=<python -c "import secrets; print(secrets.token_urlsafe(48))">
DATABASE_URL=postgresql+psycopg2://os_academy:<password>@<db-host>:5432/os_academy
ALGOPATH_TRUSTED_PROXIES=127.0.0.1
ALGOPATH_WORKERS=4
ALGOPATH_BACKUP_DIR=/var/backups/os-academy
ALGOPATH_PUBLIC_URL=https://academy.example.org
# email (password reset, verification, payment notices)
ALGOPATH_SMTP_HOST=<smtp host>
ALGOPATH_SMTP_USERNAME=<smtp user>
ALGOPATH_SMTP_PASSWORD=<from your secret store>
ALGOPATH_EMAIL_FROM=OS Academy <no-reply@academy.example.org>
# payments stay OFF until documentation/PAYMENTS.md "Before enabling payments" is complete
PAYMENTS_ENABLED=false
PAYMENT_ENVIRONMENT=production
# OKX (documentation/PAYMENTS.md): set by the owner, from the OKX account itself
# OKX_API_BASE=<the domain for your account's OKX entity>
# OKX_API_KEY=… OKX_API_SECRET=… OKX_API_PASSPHRASE=…   (a READ-ONLY key, IP-bound)
# PAYMENT_RECEIVING_ADDRESS=<the account's USDT-TRC20 deposit address>
```

Keep this file **outside the checkout**. The repository ignores every `.env` and `.env.*` file and
any `*.pem` / `*.key`, but a file that is never in the checkout cannot be committed by mistake.

Payments have their own guide, **[PAYMENTS.md](PAYMENTS.md)**, with the checklist that must be
complete before `PAYMENTS_ENABLED=true` (OKX region, network, address, a read-only API key, legal
pages). Without SMTP, production says "email is not configured" where email is needed — password
reset, for one — rather than pretending to have sent a message.

`backend/.env.example` lists every variable with its default, including the examination rules
(`ALGOPATH_EXAM_SIZE=40`, `ALGOPATH_EXAM_MINUTES=45`, `ALGOPATH_EXAM_PASS_MARK=60`). Never commit
a filled-in copy; `backend/.env` is git-ignored.

**Production refuses to start**, with a message naming the problem, when:

- the secret key is missing, a placeholder, or shorter than 32 characters;
- `DATABASE_URL` is SQLite (unless `ALGOPATH_ALLOW_SQLITE_IN_PRODUCTION=1` is set on purpose);
- `ALGOPATH_COOKIE_SECURE=0` (cookies are always `Secure` in production);
- `ALGOPATH_ENV` is anything but `development` or `production` (a typo would otherwise run with
  development defaults);
- the database schema is not at the revision the code expects (see §5).

In production the API documentation (`/api/docs`) is off unless `ALGOPATH_API_DOCS=1`, and even then
only administrators can open it.

## 5. Database schema: migrations

The schema is managed by Alembic (`backend/alembic/versions/`). Production never migrates by itself:
several workers starting at once must not race through a schema change, and a change to live data
should be deliberate. Check and apply:

```bash
set -a; . /etc/os-academy/os-academy.env; set +a        # load the environment into this shell
.venv/bin/python backend/manage.py db-status             # exit code 2 when behind
.venv/bin/python backend/manage.py migrate               # backs up first, then upgrades
```

`migrate` takes a verified backup (`os-academy-<time>-before-<revision>`) before touching anything.
No migration drops or recreates a table, and one that adds a constraint first checks the existing
rows and stops, changing nothing, if any would violate it (for example two live papers for one
learner). A database from before Alembic is adopted in place — its tables are kept, the missing ones
created.

To undo a bad migration, restore the pre-migration backup into a new database (§10) and point
`DATABASE_URL` at it. Downgrading past the baseline is refused on purpose.

## 6. First data

```bash
.venv/bin/python backend/seed_exams.py          # load the 5,400 examination questions
.venv/bin/python backend/seed_exams.py --list   # every level must read 300 / 300  ok
.venv/bin/python backend/manage.py create-user --role admin --email you@example.com --name "Your Name"
```

`seed_exams.py` is safe to run again at any time:

- It is keyed on each question's id, so a second run adds nothing — it never produces 10,800 rows.
  A corrected question is updated in place, keeping its database id.
- Questions removed from the generated bank are not deleted (old results still refer to them);
  `--prune` retires them so they are no longer drawn.
- It refuses to change the wording, options or answer of a question that is on a paper being sat
  right now, and names the questions. Run it when no examination is in progress, or pass `--force`.
- Submitted papers are never affected: each carries a snapshot of its questions.

## 7. Running the application

`/etc/systemd/system/os-academy.service`:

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
# hardening
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ReadWritePaths=/var/backups/os-academy
ProtectHome=true

[Install]
WantedBy=multi-user.target
```

**The background worker** — email delivery, payment verification, expiry and reconciliation —
runs as its own service beside the web server. It needs the same environment. Payment verification
must never depend on a learner's browser, and this is what does it.

`/etc/systemd/system/os-academy-worker.service`:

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

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now os-academy os-academy-worker
journalctl -u os-academy -f          # "OS Academy API ready" once per worker
journalctl -u os-academy-worker -f   # "background worker started: email.send, payments.poll, …"
```

Running two workers by accident is safe (every job is idempotent), just wasteful.

`run.py` starts uvicorn with `ALGOPATH_WORKERS` processes, trusts `X-Forwarded-For` only from
`ALGOPATH_TRUSTED_PROXIES`, and keeps idle connections for `ALGOPATH_KEEPALIVE` (75) seconds.

**Workers.** About one per CPU core. Sign-in hashing (argon2id) is CPU-bound, and so is how quickly a
burst of sign-ins clears: in the audit, 1,500 simultaneous sign-ins took about a minute on one
machine. Each worker admits at most `pool + overflow − 2` API requests at a time and queues the rest
(`backend/app/concurrency.py`); a request that waits longer than `ALGOPATH_QUEUE_TIMEOUT` (30 s) gets
`503` with `Retry-After`, never a hang.

## 8. HTTPS reverse proxy (nginx)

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
    server_name academy.example.org;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;              # nginx 1.25.1 and newer: "listen 443 ssl;" plus "http2 on;"
    server_name academy.example.org;
    ssl_certificate     /etc/letsencrypt/live/academy.example.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/academy.example.org/privkey.pem;

    client_max_body_size 6m;           # progress sync accepts up to 5 MB

    location ~ ^/api/[a-z]+/auth/login$ {
        limit_req zone=signin burst=60 nodelay;   # a classroom signing in together fits in the burst
        limit_req_status 429;                     # "too many requests", not nginx's default 503
        proxy_pass http://os_academy;
        include /etc/nginx/os-academy-proxy.conf;
    }

    location / {
        proxy_pass http://os_academy;
        include /etc/nginx/os-academy-proxy.conf;
    }
}
```

`/etc/nginx/os-academy-proxy.conf`:

```nginx
proxy_http_version 1.1;
proxy_set_header Connection "";
proxy_set_header Host $host;                                   # the sign-in origin check needs it
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_read_timeout 60s;
```

Why these matter:

- **Keep-alive order.** If the application closed idle connections before nginx did, nginx could send
  a request down a connection closing at that instant and the learner would see an error. The load
  test reproduced that with a 5-second application timeout; 75 s against nginx's 60 s removes it.
- **`Host`.** Sign-in, refresh and sign-out refuse requests whose `Origin` is not the site itself
  (a second lock behind the SameSite cookie). The check compares against `Host` (or
  `X-Forwarded-Host`), so the proxy must pass the public host name.
- **`X-Forwarded-For`.** Rate limits and the audit log use the client address. The application
  believes the header only from `ALGOPATH_TRUSTED_PROXIES`, and only the entry the proxy added. A
  request made on the server itself through nginx (a smoke test, a monitor) arrives with only
  trusted addresses in the header; uvicorn 0.30/0.31 then reports no address at all, which made
  sign-in fail with a 500 until the rehearsal found it (`backend/tests/test_proxy.py`). It is
  recorded as 127.0.0.1 now.
- **Security headers** (Content-Security-Policy, HSTS, X-Frame-Options, X-Content-Type-Options,
  Referrer-Policy, Permissions-Policy) are set by the application; the proxy does not need to add them.
  If you add a CDN or another third-party script, extend the policy with
  `ALGOPATH_CONTENT_SECURITY_POLICY` (the built-in one is in `backend/app/headers.py`).

**What the rehearsal checked through this configuration**, all passing: HTTP → HTTPS redirect
keeping path and query; TLS with the certificate verified; HTTP/2; the six security headers on pages
and on the API, and a CSP without wildcard or inline scripts; no nginx version in `Server`; the
public `/api/health` revealing nothing but its three fields; signed-out redirects (303), direct deep
links, course files and the API refusing without a session (401); the four courses at 300.00; shared
assets cached as immutable, no source maps published; the health dashboard closed to the public;
sign-in refused from a foreign `Origin` (403) and accepted with the site's own; the refresh cookie
`Secure; HttpOnly; SameSite`; the access token never in a cookie; a forged `X-Forwarded-For` from an
untrusted address ignored in favour of the real one; the application unreachable except through
nginx; a 7 MB body refused by nginx (413) and a 5.5 MB one refused by the application (413) while
4.9 MB is accepted; the sign-in location limited by nginx after its burst of 60 (429) with no
500/502 in the burst, and other locations unaffected.

**External services.** The AI Tutor and Kurdish text-to-speech Cloudflare Workers only answer
origins on their allow-lists. Add your production origin to `workers/ai-tutor/worker.js` and
`workers/kurdish-tts/tts-proxy.js` and redeploy them (their READMEs explain how). Then
`python backend/manage.py health --probe` asks both, from the server, whether they accept the
domain — and whether they wrongly accept any other: a Worker that answers `*` is reported as
"answers ANY origin". **The rehearsal found exactly that on the Kurdish speech Worker currently
deployed** (`kurdish-tts-proxy.omar-algopath.workers.dev` answers `Access-Control-Allow-Origin: *`),
while the repository's version answers only its allow-list: the deployed copy is older than the
repository. Redeploying `workers/kurdish-tts` with the production origin added fixes both.

## 9. Health checks and smoke tests

`GET /api/health` answers `{"status": "ok", ...}` and is never queued behind other requests, so a
load balancer's check still answers during a burst. `backend/manage.py db-status` checks the schema.

After every deployment:

```bash
BASE=https://academy.example.org
curl -fsS $BASE/api/health
curl -sSI $BASE/ | grep -iE 'content-security-policy|strict-transport|x-frame-options'
curl -s -o /dev/null -w '%{http_code}\n' $BASE/english/exams          # 303: signed-out visitors go to sign-in
curl -s -o /dev/null -w '%{http_code}\n' $BASE/api/english/exams      # 401
curl -s -o /dev/null -w '%{http_code}\n' $BASE/turkish/levels/a1/x    # 303, not 404: direct URLs work
curl -s -o /dev/null -w '%{http_code}\n' $BASE/assets/english/         # 401: course files need a session
curl -fsS $BASE/api/commerce/products | head -c 300                    # the four courses, 300.00 USD
.venv/bin/python backend/seed_exams.py --list                          # 300 / 300 everywhere
.venv/bin/python backend/manage.py payments-check                      # before PAYMENTS_ENABLED=true only
```

A new, self-registered learner who signs in and opens a site's page must land on
`/courses?site=<site>&locked=1`; an existing learner must open their site as before.

**Production health.** Three commands, run with the production environment loaded:

```bash
.venv/bin/python backend/manage.py health [--probe]      # exit 0 healthy, 1 degraded, 2 unavailable
.venv/bin/python backend/manage.py email-check [--send-to you@example.org]
.venv/bin/python backend/manage.py go-live-check        # every automatic go-live gate
```

`health` reports six components — application, database, payment worker, OKX API, SMTP and the
Cloudflare Workers — each HEALTHY, DEGRADED, UNAVAILABLE or NOT_CONFIGURED, plus the signals an
operator acts on: purchases confirming for over 2 hours, deposits unprocessed for over 10 minutes,
the review queue, and how long payment verification has been failing. The same report is at the top
of `/admin/payments` for administrators; the public `/api/health` reveals none of it. In the
rehearsal, stopping the worker process turned the worker UNAVAILABLE ("stopped", exit 2) within
two minutes, and restarting it made it HEALTHY again in seconds.

**Monitoring.** Run `health` every few minutes and alert a person on any non-zero exit — a systemd
timer, cron, or your monitoring agent's command check:

```ini
# /etc/systemd/system/os-academy-health.service
[Service]
Type=oneshot
User=os-academy
WorkingDirectory=/srv/os-academy
EnvironmentFile=/etc/os-academy/os-academy.env
ExecStart=/srv/os-academy/.venv/bin/python backend/manage.py health
# add OnFailure=<your alerting unit> under [Unit]

# /etc/systemd/system/os-academy-health.timer
[Timer]
OnCalendar=*:0/5
[Install]
WantedBy=timers.target
```

`go-live-check` is the gate for payments (documentation/PAYMENTS.md, "Before enabling payments"):
Linux, production mode, PostgreSQL, migrations, a readable recent backup, a real public domain,
HTTPS through the proxy with its headers, secure cookies, the worker, SMTP, the Cloudflare Workers,
the payment configuration, the OKX account, existing learners' access, the ledger's invariants,
final policy pages, and the controlled purchase. It exits 0 only when all pass, 3 when only the
controlled purchase is left, and 1 otherwise; it never prints a secret.

Then, in a browser, as a test learner of each language site: sign in, start an A1 examination, answer
a question, reload the page (the same paper, answers and clock return), submit, and see the result.
As an administrator, open `/{site}/exam-bank` and `/{site}/accounts`.

## 10. Backups

```bash
sudo install -d -m 700 -o os-academy -g os-academy /var/backups/os-academy
.venv/bin/python backend/backup.py create --label nightly   # pg_dump, verified, then old ones pruned
.venv/bin/python backend/backup.py list
```

Each backup is verified after it is written (a PostgreSQL dump must list its table data; a SQLite
copy must pass `integrity_check`). The newest `ALGOPATH_BACKUP_KEEP` (14) are kept. The password is
passed to `pg_dump` in its environment, never on the command line.

Nightly, with a systemd timer (`/etc/systemd/system/os-academy-backup.{service,timer}`):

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

Copy the backup directory off the server as well (object storage, another host): a backup on the
same disk does not survive the disk. Backups contain every account's data — store them privately.

**Restoring** never overwrites the database in use. Restore into a new, empty database, check it,
then switch:

```bash
sudo -u postgres createdb -O os_academy os_academy_restored
.venv/bin/python backend/backup.py restore /var/backups/os-academy/os-academy-<time>-nightly.dump \
    --into postgresql+psycopg2://os_academy:<password>@<db-host>:5432/os_academy_restored
DATABASE_URL=...os_academy_restored .venv/bin/python backend/manage.py db-status
# point DATABASE_URL at os_academy_restored, then: sudo systemctl restart os-academy
```

The restore refuses a target that already has tables, and refuses the database the installation is
using. Practise it: the audit restored a dump into a new database and compared every table's rows by
checksum — identical, constraints and the partial unique index included.

## 11. Logs

The application logs to standard output (journald under systemd): sign-in failures and lockouts (by
account id and address), examination starts and results, requests turned away when busy, and
unhandled errors with a short reference. A learner who hits an unexpected error sees only "Something
went wrong on our side… (Reference 1a2b3c4d)"; the full trace is in the log under that reference.
Passwords, password hashes, tokens and answer keys are never logged. `ALGOPATH_LOG_LEVEL` sets the
level (default `INFO`).

## 12. Updating

```bash
cd /srv/os-academy
sudo -u os-academy git pull
.venv/bin/pip install -r backend/requirements.txt
npm ci && npm run build
set -a; . /etc/os-academy/os-academy.env; set +a
.venv/bin/python backend/manage.py migrate         # backs up first; no-op when current
# only when the examination generator changed:
node scripts/exams/generate-banks.mjs && npm run exams:validate && .venv/bin/python backend/seed_exams.py
sudo systemctl restart os-academy os-academy-worker
```

A learner sitting an examination during the restart keeps every answer already saved — answers are
stored on the server as they are chosen, and the clock runs on the server. An answer chosen in the
seconds the server is down is not saved, and the page says so ("That answer could not be saved");
once the server is back, reloading resumes the same paper. Restart between sittings when you can.

## 13. Capacity measured in the audit

Real concurrent requests (asyncio + httpx, gated so they leave together) against the real server and
PostgreSQL 16 on one machine. Re-run it on your own hardware, against a new empty database, before
the first large sitting: `python scripts/load/exam-load-test.py --students 500 --workers 4
--database-url postgresql+psycopg2://…/os_academy_load` (documentation/TESTING.md).

| Scenario | 100 students, 4 workers | 500 students, 4 workers |
|---|---|---|
| All start an examination at once | 100/100, p99 3.8 s | 500/500, p99 4.9 s |
| All save an answer at once | p99 0.6 s | p99 1.8 s |
| 10 saves each, all at once | 1,000 saves, p99 4.6 s | 5,000 saves, p99 20.9 s |
| All submit at once | p99 0.8 s | p99 6.2 s |
| Errors, duplicates, double marking | none | none |

A real class produces far less than this: 100 students answering 40 questions in 45 minutes is about
1.5 saves per second. With one worker, 5,000 simultaneous saves overran the client's timeout, so run
several workers for large groups.

## 14. Known limits

- **Rate limits are per worker process.** The per-learner and per-address counters live in memory,
  so with N workers a determined client gets up to N times the limit. Account lockout is stored in
  the database and is exact. For several machines, put the counters in a shared store (e.g. Redis)
  and keep nginx's `limit_req` in front.
- **One application server.** Several machines behind a load balancer work (sessions are in the
  database), with the rate-limit caveat above.
- **Windows** is for development: on Windows, uvicorn's multi-worker mode logs `WinError 10022`
  while starting workers (the supervisor recovers). Linux does not have this problem.
