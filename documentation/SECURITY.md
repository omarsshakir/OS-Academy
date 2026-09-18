# Security

How OS Academy protects accounts and content, what it deliberately does not protect, and what must
be done before it faces the internet.

## What is protected, and by what

| Asset | Protection | Enforced by |
|---|---|---|
| Passwords | argon2id hashes only; same answer for unknown email and wrong password; account lockout; a per-address limit on failed sign-ins only | server (`backend/app/routers/auth.py`, `security.py`) |
| Separation of the sites | each learner account belongs to one site; each site has its own refresh cookie; a learner's access token names its site and every other site refuses it | server (`deps.py`, `routers/auth.py`) |
| Administrators across the sites | an administrator's account belongs to every site, with its own cookie and a token all three accept; their address is theirs alone across the academy, so a sign-in is never ambiguous | server (`routers/auth.py`, `routers/admin.py`, `migrations.py`) |
| Sessions | access token in memory only; httpOnly, SameSite=Lax refresh cookie per site (`Secure` always in production); rotation with replay detection and a 60-second grace for a token just replaced by rotation (two tabs, a retried request); revocation on sign-out, password change, reset and deactivation | server |
| Cross-site requests | no CORS grants at all; sign-in, refresh and sign-out also refuse any foreign `Origin` | server (`deps.same_origin`) |
| The browser | Content-Security-Policy naming only the hosts the sites use, no inline or eval'd script; framing refused; Permissions-Policy allows the microphone to the academy's own pages only | server (`backend/app/headers.py`) |
| Abuse | per-learner limits on exam starts, answer saves and submissions, admin writes and password changes (429 with `Retry-After`); a per-worker admission limit that answers 503 instead of hanging under a burst | server (`ratelimit.py`, `concurrency.py`) |
| Errors | an unexpected error reaches the learner as one sentence and a reference; traces, paths and queries stay in the server log, which never records passwords, hashes, tokens or answer keys | server (`main.py`) |
| Site content | every site's pages redirect to its sign-in page, and its code chunks and data files return 401, without that site's session | server (`backend/app/pageguard.py`) |
| Exam answer keys | never sent for an unanswered question; grading server-side; answers limited to your own paper; AIGoPath accounts only | server (`backend/app/routers/exam.py`) |
| Administration | the admin role on every admin API route and on `/{site}/accounts` and `/{site}/exam-bank`; `/api/docs` for administrators, and off in production unless enabled. One administrator credential opens every site and manages every site's accounts — the deliberate trade-off of an academy-wide administrator | server |
| Saved progress | per account; key prefixes of the account's site validated; compare-and-set revisions | server (`backend/app/routers/progress.py`) |
| Secrets | none in source code; every `.env` / `.env.*` file (except the examples), `*.pem`, `*.key` and `backend/seed_accounts.json` are git-ignored; `manage.py` reads passwords at a hidden prompt; worker API keys live in Cloudflare secrets | repository layout |
| Existing data | `manage.py migrate` takes a verified backup before any schema upgrade; migrations never drop or recreate a table; production refuses to start on an out-of-date schema instead of migrating itself | server (`backend/manage.py`, `backend/alembic/`) |

The browser also hides what an account cannot use (`RequireSite`, admin links). That is for the
learner's convenience; every rule above holds when the browser is bypassed, and the API tests check
them with direct HTTP requests.

## What is public on purpose

- The academy home page, `/login`, and each site's sign-in page — you cannot sign in from behind
  the gate.
- The application shell (stylesheets, fonts, logos). They contain no lesson content.
- Progress stored in the browser (`localStorage`). It is learning progress, kept by each site as it
  always was; while signed in to a site it is also copied to that site's account.
- The sign-in hints `os-academy:session:<site>` in `localStorage` are booleans that say "this browser
  has signed in to that site". They grant nothing; the credential is the httpOnly cookie.

## Known limits

- **Development server.** `npm run dev` (Vite) does not run the page guard. Never expose it.
- **Static hosting.** Deploying `dist/` without the FastAPI server removes the gate for every site and
  sign-in. Always serve the app from the server.
- **Shared devices.** Each site's progress lives in the browser under the site's keys, as the
  original sites did. Two people using the same browser profile on the same site see the same local
  progress; signing in syncs it to whichever account is signed in (asking first when it differs).
- **Cloudflare Workers.** The AI Tutor and Kurdish TTS workers restrict browsers with CORS allow-lists.
  CORS does not stop scripts outside a browser, so the workers can be called directly and spend their
  quotas. Add Cloudflare rate limiting if that matters, and keep the allow-lists to your real origins.
  The production rehearsal found the **deployed** Kurdish TTS worker answering
  `Access-Control-Allow-Origin: *` — an older copy than the repository's, which answers only its
  allow-list. Redeploy it; `manage.py health --probe` reports a worker that answers any origin.
- **In-process rate limits.** The counters live in each worker process, so with N workers a client
  can reach N times a limit. Account lockout is in the database and is exact. For several machines,
  move the counters to a shared store (e.g. Redis) and keep the proxy's own `limit_req`.
- **SQLite.** Development and tests only; production refuses it unless explicitly allowed. It
  handled 100 simultaneous students correctly in the audit, but a burst of 1,000 saves took 14 s at
  p99 against PostgreSQL's 4.6 s.
- **`style-src 'unsafe-inline'`.** The original AIGoPath and KurdishPath views build markup with
  style attributes. Scripts carry no such allowance.
- **No self-service password reset.** Administrators reset passwords; there is no email flow.

## Before deployment

The full procedure is [DEPLOYMENT.md](DEPLOYMENT.md). The security-relevant steps:

1. Generate and set `SECRET_KEY` (`python -c "import secrets; print(secrets.token_urlsafe(48))"`),
   `ALGOPATH_ENV=production` and a PostgreSQL `DATABASE_URL`, in the service environment — not in a
   file in the checkout. Production refuses to start on a missing, placeholder or short key, on
   SQLite, or with `ALGOPATH_COOKIE_SECURE=0`.
2. Serve over HTTPS only, through a reverse proxy that passes `Host` and `X-Forwarded-For`, and set
   `ALGOPATH_TRUSTED_PROXIES` to that proxy's address.
3. Create the first administrator with `python backend/manage.py create-user --role admin`, rotate every
   seeded password from the site's accounts page, then delete `backend/seed_accounts.json`.
4. Put the production origin in `workers/ai-tutor/worker.js` and `workers/kurdish-tts/tts-proxy.js`
   and redeploy both workers; remove the localhost origins if you prefer.
5. Schedule `python backend/backup.py create` and copy the backups off the server; they hold every
   account's data.
6. Run `npm run test:api` and `npm run test:e2e` against the release build.


## Accounts, courses and payments

| Risk | What stops it |
|---|---|
| Opening a paid course without paying | Access is an enrollment, checked by the server at every gate: the site's pages, its code and data files (page guard), the examinations' API and the Exam Hall's API. A new account opens nothing; hiding buttons is only a courtesy. |
| A browser claiming a payment | No endpoint accepts a payment status, an amount, a price or an enrollment. A purchase is confirmed only by the worker, from the payment provider's own deposit records. A transaction hash a learner types in is a hint for finding the deposit, never proof. |
| Changing the price | The checkout request carries a product slug and nothing else; the price is read from the database and copied onto the purchase; the amount is chosen by the server. |
| One payment for two courses | One deposit settles at most one purchase, one purchase is settled once, one transaction settles once — partial unique indexes, not just code. A replayed transaction goes to review. |
| Two students paying the same amount | Each open checkout holds a unique amount (price + identifier under $1), reserved for its window and 24 hours more. The amount is a correlation only: token, network, address, on-chain source, window, OKX state and confirmations must all match too. |
| Wrong network, token, address; late or exact-price payments | Recorded and sent to the review queue; never open a course automatically, never discarded. |
| Test payments unlocking real courses | Every purchase, payment and payment-granted enrollment carries its environment; a test enrollment never opens anything on a production-payments server. The simulated provider refuses to run in production. |
| A leaked payment credential | The OKX key must be READ-ONLY (the server checks its permissions and refuses trade or withdraw) and IP-bound in production. The application holds no private key, seed phrase, OKX password or 2FA secret, so it cannot move funds. |
| Rewriting financial history | `commerce_events` is append-only: database triggers refuse UPDATE, DELETE and TRUNCATE. Every administrative decision needs a written reason, recorded with the administrator, time, and previous and new state. |
| Account takeover by email | Verification and reset links are one-time, stored only as hashes, expire (48 h / 60 min), and a reset ends every session. A reset request answers the same whether or not the address exists. Sign-up, reset and checkout are rate-limited. |
| Payments before the account is checked | `PAYMENTS_ENABLED=false` by default. With OKX, checkout also stays closed until the account check has passed recently: network open for deposits on this account, address belongs to the account, key read-only. See [PAYMENTS.md](PAYMENTS.md). |

## The graded examinations

Treated as an assessment, not a quiz.

| Risk | What stops it |
|---|---|
| Reading the answer key from the page | `exambank.public_question()` is the only path to the browser and drops `answer_index` and `explanation` until the attempt is submitted. `/answer` returns no correctness. |
| Editing the score | Nothing about the score is accepted from the client. `/submit` takes no body; an answer carries only an option index; marking reads the bank by the ids stored on the attempt. |
| Re-rolling an easier paper | Selection happens server-side, once. Asking to start again while a paper is live returns the live paper, whatever level is requested. |
| Changing level after the draw | The level lives on the attempt; no later request carries one. |
| Submitting twice | Marked once. Submission claims the attempt with a conditional update, so simultaneous submits cannot both mark it; a repeat returns the stored result (200), because it is usually a retry after a lost response. |
| Saving after submission | 409: the save must first update a still-live attempt, so a save racing the submit cannot slip in after marking. |
| Rewriting a paper being sat | `seed_exams.py` refuses to change a question on a live paper unless forced; a submitted paper is a snapshot. |
| Answering a question not on your paper | 400. This is also what stops someone walking a bank to harvest explanations. |
| Opening another learner's attempt | 404, not 403, so an attempt id cannot be probed for existence. |
| Stopping the clock | `expires_at` is computed and enforced server-side; the browser's countdown is display only. A late submission is marked on what was answered in time. |
| Reaching the bank console | `require_admin` on the API and the page guard on `/{site}/exam-bank`, because the page shows answer keys. |
| An editor rewriting history | A submitted paper is snapshotted onto the attempt; its review and breakdown read the snapshot and the stored marks, never the live bank. |
| Rounding a failing score up to a pass | The pass decision uses the exact ratio, not the displayed percentage. |
| Admin responses leaking account data | Attempt listings carry name, address and result only — no password hash, token, session, seed or paper internals (checked by scanning every admin response). |

The banks themselves hold answer keys, so `backend/exam-banks/` is git-ignored
for the same reason `backend/questions.json` is. The generator is in version
control and is deterministic, so they can always be rebuilt.

Retiring a question deactivates it rather than deleting the row: papers already
sat name their questions by id and must stay markable.
