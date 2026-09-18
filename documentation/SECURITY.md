# Security

How OS Academy protects accounts and content, what it deliberately does not protect, and what must
be done before it faces the internet.

## What is protected, and by what

| Asset | Protection | Enforced by |
|---|---|---|
| Passwords | argon2id hashes only; same answer for unknown email and wrong password; lockout and per-IP throttle | server (`backend/app/routers/auth.py`, `security.py`) |
| Separation of the sites | each learner account belongs to one site; each site has its own refresh cookie; a learner's access token names its site and every other site refuses it | server (`deps.py`, `routers/auth.py`) |
| Administrators across the sites | an administrator's account belongs to every site, with its own cookie and a token all three accept; their address is theirs alone across the academy, so a sign-in is never ambiguous | server (`routers/auth.py`, `routers/admin.py`, `migrations.py`) |
| Sessions | access token in memory only; httpOnly refresh cookie per site; rotation with replay detection; revocation on sign-out, password change, reset and deactivation | server |
| Site content | every site's pages redirect to its sign-in page, and its code chunks and data files return 401, without that site's session | server (`backend/app/pageguard.py`) |
| Exam answer keys | never sent for an unanswered question; grading server-side; answers limited to your own paper; AIGoPath accounts only | server (`backend/app/routers/exam.py`) |
| Administration | the admin role on every admin API route and on `/{site}/accounts`; `/api/docs` for administrators. One administrator credential opens every site and manages every site's accounts — the deliberate trade-off of an academy-wide administrator | server |
| Saved progress | per account; key prefixes of the account's site validated; compare-and-set revisions | server (`backend/app/routers/progress.py`) |
| Secrets | none in source code; `backend/.env` and `backend/seed_accounts.json` are git-ignored; `manage.py` reads passwords at a hidden prompt; worker API keys live in Cloudflare secrets | repository layout |
| Existing data | the database is copied to `backend/backups/` before any schema upgrade | server (`backend/app/migrations.py`) |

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
- **In-process login throttle.** Sufficient for one server process; with several workers or machines,
  move it to a shared store (e.g. Redis).
- **SQLite.** Fine for small groups; use Postgres for concurrent use.
- **No self-service password reset.** Administrators reset passwords; there is no email flow.

## Before deployment

1. Generate and set `ALGOPATH_SECRET_KEY`
   (`python -c "import secrets; print(secrets.token_urlsafe(48))"`) and `ALGOPATH_ENV=production`.
2. Serve over HTTPS and set `ALGOPATH_COOKIE_SECURE=1`.
3. Create the first administrator with `python backend/manage.py create-user --role admin`, rotate every
   seeded password from the site's accounts page, then delete `backend/seed_accounts.json`.
4. Restrict `/api/docs` further at the proxy if administrators do not need it.
5. Put the production origin in `workers/ai-tutor/worker.js` and `workers/kurdish-tts/tts-proxy.js`
   and redeploy both workers; remove the localhost origins if you prefer.
6. Back up the database (`backend/algopath.db` or your Postgres instance) and keep `backend/backups/`
   out of any public location.
7. Run `npm run test:api` and `npm run test:e2e` against the release build.


## The graded examinations

Treated as an assessment, not a quiz.

| Risk | What stops it |
|---|---|
| Reading the answer key from the page | `exambank.public_question()` is the only path to the browser and drops `answer_index` and `explanation` until the attempt is submitted. `/answer` returns no correctness. |
| Editing the score | Nothing about the score is accepted from the client. `/submit` takes no body; an answer carries only an option index; marking reads the bank by the ids stored on the attempt. |
| Re-rolling an easier paper | Selection happens server-side, once. Asking to start again while a paper is live returns the live paper, whatever level is requested. |
| Changing level after the draw | The level lives on the attempt; no later request carries one. |
| Submitting twice | 409. The attempt's status is checked before marking. |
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
