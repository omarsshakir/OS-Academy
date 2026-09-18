# Testing OS Academy

Every suite runs from the project root. CI (`.github/workflows/ci.yml`) runs all of them except the
TurkishPath browser audits, on Ubuntu.

## Quick reference

| Command | Needs | Checks |
|---|---|---|
| `npm run lint` | — | ESLint over the app, migrated scripts and tooling |
| `npm run typecheck` | — | TypeScript, strict |
| `npm run check:portability` | — | imports resolve case-exactly; no Windows-only paths; lockfile in sync |
| `npm run build` | — | catalogs, types and the production bundle |
| `npm run test:api` | Python deps | the server tests (SQLite; PostgreSQL with `OS_ACADEMY_TEST_DATABASE_URL`) |
| `npm run test:content` | — | TurkishPath curriculum validation, vowel harmony, validator protection; EnglishPath curriculum check |
| `npm test` | Python deps | `test:api` + `test:content` |
| `npm run test:e2e` | a build, Python deps, Chrome | the end-to-end suite |
| `npm run test:load` | Python deps, the banks built | real concurrent load on the examination API (see below) |
| `npm run test:payments-load` | Python deps | concurrent checkout and payment confirmation (see below) |
| `npm run turkish:smoke` and the other `turkish:*` browser audits | a running app, a TurkishPath account, Chrome | TurkishPath's original browser QA |
| `npm run exams:validate` | the banks built (`npm run exams:generate`) | the examination banks: ids, options, answers, duplicates, answer-position spread |

Chrome is found automatically on Windows, macOS and Linux; set `CHROME_PATH` to use another browser.

## Server tests — `npm run test:api`

`backend/tests/test_api.py` runs against a throwaway SQLite database and a stand-in build, never the
real `algopath.db` or `dist/`. It covers:

- sign-in, identical failure messages, refresh-token rotation, the rotation grace (two tabs, a retried
  refresh) and replay detection after it, no grace for a signed-out token;
- cross-site requests: sign-in, refresh and sign-out refuse a foreign `Origin`, and no CORS grant is
  ever made; the Content-Security-Policy and other headers on pages; an unexpected error reaching the
  client as one sentence with no trace, path or secret;
- **separate site accounts**: the same address with different passwords on two sites, tokens refused
  by other sites, AIGoPath-only exam routes, signing out of one site keeping the others, per-site
  cookies, unknown sites;
- Exam Hall integrity: no answer keys for unanswered questions, server-side grading, answers only to
  your own paper, reveals, a read-only summary that never draws a paper;
- administration: role checks, one administrator managing and adding accounts on every site,
  the one-address-one-meaning rule, promotion and demotion, the academy-wide audit log,
  lockout-proofing, password resets revoking sessions, exam results only on AIGoPath;
- progress sync: revisions and 409 conflicts, site key-prefix enforcement, privacy between accounts,
  size limits, reset, cascade on account deletion;
- the web app: public pages get the shell, each site's pages redirect to its own sign-in page and its
  chunks and data files return 401 without that site's session, a session opens only its own site,
  accounts pages for administrators only, sign-out and deactivation close a site immediately, the
  rotation grace period, real 404s for missing files, no files served from outside `dist/`;
- `manage.py copy-user`, and the upgrade of an existing AIGoPath database (with its backup).

## Content tests — `npm run test:content`

EnglishPath's `english:validate` checks the course as data: duplicate word ids, lessons that teach a
word the list does not contain, grammar references that do not resolve, answer indices outside their
options, word-order exercises whose tiles do not rebuild the answer, and examples that never use the
word they illustrate. It prints the curriculum's size per level, so a missing file shows up as a
level with no lessons.

TurkishPath's validators, unchanged apart from paths: `turkish:validate` (structure, translations,
references, ids that SRS progress depends on), `turkish:harmony` (vowel harmony across every Turkish
string) and `turkish:protect` (breaks the content on purpose to prove each validator still fails).

## End-to-end — `npm run test:e2e`

`scripts/e2e/os-academy-e2e.mjs` builds nothing; run `npm run build` first. It starts the real server
on port 8765 with a temporary database and QA accounts on each site, whose passwords are generated for
the run and passed to the seeding process through its environment only. It drives Chrome through:

- the home page, `/login` choosing a site, and each site's own sign-in page;
- the server gates for every site, checked with plain HTTP (pages, code chunks, Kurdish data, APIs);
- a wrong password, and an AIGoPath password refused by TurkishPath;
- a TurkishPath account opening TurkishPath only; then **every page in the TurkishPath and KurdishPath
  sidebars**, a lesson with a refresh, search, the Kurdish alphabet, a letter, a grammar topic, old `#/`
  links, the platform switcher with back and forward;
- My Learning listing only the signed-in sites; progress reaching a second device without a conflict,
  and without another site's progress; signing out of one site leaving the other signed in;
- **every page in the AIGoPath sidebar**, 250 Python Basics levels, the lesson player and AI Tutor, the
  reference libraries with click-through and refresh, old `.html` addresses;
- students turned away from the accounts page; one administrator opening every site and console;
- an administrator signing in at TurkishPath and creating a KurdishPath account there, which then
  signs in to KurdishPath only;
- **buying a course**, in the test payment environment: a new learner signs up on EnglishPath's own
  page, is sent to the course page when they open the site, verifies their address from the email
  (read from the test outbox), sees the $300 checkout and then the exact amount with its identifier,
  the receiving address, the network and a QR code; a simulated deposit arrives, the server's worker
  confirms it, the page reports the payment confirmed, the course opens and stays open after a
  reload, and My courses lists it as paid; then an administrator sees the sale in `/admin/payments`;
- phone layout: tab bar, drawer, Escape to close, and no sideways scrolling on 15 pages.

A test fails on uncaught exceptions, console errors and failed requests from the academy's origin.
Allowed noise is listed in the script: the 401 when a sign-in page probes for a session, the 401 of a
deliberately wrong password, and third-party hosts (fonts, the AI Tutor and TTS workers, Pyodide).

| Variable | Effect |
|---|---|
| `E2E_PYODIDE=1` | also start real Python in Bug Bounty and the Exam Hall (downloads about 7 MB) |
| `E2E_PORT` | server port (default 8765) |
| `E2E_HEADFUL=1` | show the browser |
| `PYTHON` | interpreter to use |

Failure screenshots, `results.json` and the server log are written to `test-results/e2e/`.

## TurkishPath browser audits

TurkishPath's own Puppeteer audits (`smoke-test`, `route-audit`, `journey-audit`, `responsive-audit`,
`qa-audit`) run against a running app. TurkishPath requires its own account, so give them one through
the environment (`scripts/lib/site-signin.mjs` signs in before auditing):

```bash
npm run dev                                   # or: npm start (built app on :8000)
python backend/manage.py create-user --site turkish --email qa@example.com
SMOKE_URL=http://localhost:5173/turkish SMOKE_EMAIL=qa@example.com SMOKE_PASSWORD='…' npm run turkish:smoke
```

On Windows PowerShell set `$env:SMOKE_URL`, `$env:SMOKE_EMAIL` and `$env:SMOKE_PASSWORD` first. Use a
QA account rather than a real learner's: the audits change its progress.

Give each audit its own QA account, or reset the account's progress between them (Settings → data, or
the accounts page). Progress now follows the account, so an audit that clears the browser's storage —
the empty-state checks in `turkish:qa` do — gets the previous audit's progress back from the server
within a second, and those checks fail on what is actually correct behaviour.


## The graded examinations

`backend/tests/test_exams.py` — 59 tests, run by `npm run test:api` with the
rest of the suite.

Half of them test the engine directly, over hundreds of draws, because "it
calls `random()`" is not evidence that a draw is fair. They assert what a
candidate would notice if it were not:

- every paper is exactly 40 questions, and never repeats one
- 100 papers for one level produce more than 90 distinct sets
- overlap between two papers sits near what chance predicts (about 5 of 40)
- all 300 questions in a bank are reachable, and none is a favourite: over 400
  papers, no question appears fewer than 15 or more than 120 times
- a paper is not a contiguous slice of the bank, and not served in id order
- a question appearing in several papers does not land at the same position
- the same seed reproduces the same paper exactly
- a small category is not forced onto every paper — a regression test for a
  real fairness bug found by running this analysis against the real banks, in
  which an equal category share put all 8 of EnglishPath A1's reading
  questions on every paper
- the same analysis, repeated for all three sites

Measured over 100 papers per level against the real banks, after that fix:
every paper 40 unique questions, 100/100 distinct, all 300 questions reached,
mean overlap 5.2–5.6 (uniform sampling would give 5.33), no question in more
than 27 papers of 100, and no question ever pinned to one position.

The other half go through the API with real sessions and assert the refusals:
another learner's paper (404, not 403, so ids cannot be probed), a second
submission (200 with the identical stored result — score, time and questions —
never a second marking), a save after submission (409), a question that is not
on your paper (400), an option that does not exist (400), a level changed after
the draw (impossible — the level lives on the attempt), and the answer key
before submission (absent). Recovery is tested the same way: a paper resumed
after the browser is closed and a new session opened has the same questions in
the same order with the same option order, every saved answer and flag, and a
clock that kept running; a save repeated after a lost response leaves one
answer, and a submit repeated after a lost response returns the same result.

The end-to-end suite sits a whole exam in a real browser: it starts a paper,
checks the page does not contain the answer key, answers all forty through the
question palette, submits through the confirmation dialog and reads the result.
A second test checks that a learner is turned away from `/{site}/exam-bank`
while an administrator is not.

### Rebuilding the banks

`npm run exams:generate` is deterministic: the same curriculum produces the
same banks, byte for byte. That matters because question ids are identities —
an attempt sat last week names its questions by id — and it is why
`backend/seed_exams.py` updates in place rather than reinserting, and retires
questions that disappear rather than deleting them.

### Concurrency and load — `npm run test:load`

Behaviour under real simultaneous requests is not something a unit test can
show. `scripts/load/exam-load-test.py` starts the real server (optionally
several workers) and drives it with asyncio and httpx: every burst's requests
are created first and released together through one gate, not sent in a loop.
It runs everyone starting at once, one learner sending start / answer / submit
ten times at once, everyone saving at once, ten saves each at once, a mixed
workload, polls hitting papers the moment they expire, and everyone submitting
at once. Afterwards it checks the database for two live papers for one learner,
duplicate answers, finished papers without a snapshot or time, and scores that
disagree with the stored answers, and fails on any of those, on any 5xx or
dropped request, or on an error in the server log.

```bash
npm run test:load                                                   # throwaway SQLite, 100 students
python scripts/load/exam-load-test.py --students 500 --workers 4 \
    --database-url postgresql+psycopg2://…/os_academy_load         # an EMPTY database named *load*
```

The deployment readiness audit ran it on PostgreSQL 16 and SQLite, with 1 and 4
workers, for 10 to 500 students; the results are in `DEPLOYMENT.md` (§13).

### Accounts, courses and payments

`backend/tests/test_accounts.py`, `test_courses.py`, `test_payments.py`, `test_commerce_admin.py`
and `test_okx.py` cover sign-up (duplicates, weak or mismatched passwords, terms, rate limits),
email verification and password reset (one-time, hashed, expiring links; production without SMTP
says so), course access at every gate (new learners locked out of pages, files and APIs; existing
and administrator-made learners kept in; the other site's account refused), and payments through
the real processor with the simulated provider: a correct payment through detected → confirming →
confirmed; exactly 300.000, under- and overpayment, wrong network, token and destination, internal
transfers, deposits OKX holds, late and cancelled checkouts, second payments and reused transactions
— every one to review and none opening a course; repeated polls and racing workers confirming once;
provider outages that neither fail nor expire anything; reconciliation; the administrators' review,
refund, grant and product actions with their ledger and audit records; and the OKX client (request
signing, read-only calls only) and account check (read-only key, network, address, EEA, IP binding)
against a stand-in for the OKX API. The receiving addresses in the suite are deliberately invalid
strings; no real address or transaction appears.

`scripts/load/payment-load-test.py` (`npm run test:payments-load`) is the concurrency half: every
learner opens a checkout three times at once, checks it at once, a deposit arrives for every checkout
and several payment workers — separate processes — confirm them all at the same time, repeatedly;
then transactions are replayed. It fails unless every checkout has its own amount, every purchase is
confirmed once with one payment and one enrollment, no transaction settles twice, emails are not
duplicated and gross sales equal learners × price. Pass `--database-url` (an empty PostgreSQL
database named `*load*`) to run it on PostgreSQL.

### A note on the test database

`backend/tests/test_exams.py` imports `test_api` **first**, before anything
from `backend.app`. That is not style: `test_api` points the application at a
throwaway database by setting the environment at import time, and importing
`backend.app.database` above it would bind the engine to the real database —
where this suite would then write its 5,400 fixture questions. The bank fixture
asserts the database path as a second line of defence.


### The production audit (2026-09-18)

Run against the real banks and a throwaway copy of the application, before the
exam system was declared ready. The scripts are one-off and not in the
repository; what they established is pinned by the tests above.

| Area | Result |
|---|---|
| Database | 5,400 questions, 300 at each of 18 levels, 5,400 unique ids, no fixtures, no orphans, the 5 pre-existing accounts and their data untouched |
| Randomisation | 1,000 papers × 18 levels = 18,000 papers: every paper 40 unique questions; 1,000/1,000 distinct at every level, 0 repeated sets; mean overlap 5.34–5.65 (uniform sampling gives 5.33); all 300 questions reached at every level; 0 questions pinned to a position |
| Frequency | median appearances on the expected 133 per 1,000 papers; the spread (≈3%–19%) follows source-group size — questions sharing a crowded source compete for one slot — which is the balancing working, not a bias |
| Security | 30 checks against raw API responses |
| Timer | 14 checks at 45 minutes and at 0 (disabled) |
| Pass mark | 42 checks: 0, 1, 23, 24, 25, 39, 40 of 40 at 60% and at 75% |
| Exam size | 21 checks at 25, 40 and 60 |
| Data integrity | 12 checks: a sat paper survives option reordering, prompt rewriting, retirement and hard deletion |
| Admin | 20 checks, including a scan of every admin response for credential-shaped fields |
| Interface | 207 checks: three sites × desktop, tablet, phone, sitting a real paper on each — direction, language, overflow, palette states, refresh, confirmation, result, history |

Fixes it produced: 142 missing explanations filled; length-giveaway answers cut
from 2.65% to 0.91% by preferring distractors of similar length; the paper
snapshot; the exact pass decision; Arabic instructions and interface for
TurkishPath and KurdishPath; bidi isolation of tested content.
