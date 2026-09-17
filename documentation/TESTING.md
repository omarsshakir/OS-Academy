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
| `npm run test:api` | Python deps | 56 server tests |
| `npm run test:content` | — | TurkishPath curriculum validation, vowel harmony, validator protection; EnglishPath curriculum check |
| `npm test` | Python deps | `test:api` + `test:content` |
| `npm run test:e2e` | a build, Python deps, Chrome | the end-to-end suite |
| `npm run turkish:smoke` and the other `turkish:*` browser audits | a running app, a TurkishPath account, Chrome | TurkishPath's original browser QA |

Chrome is found automatically on Windows, macOS and Linux; set `CHROME_PATH` to use another browser.

## Server tests — `npm run test:api`

`backend/tests/test_api.py` runs against a throwaway SQLite database and a stand-in build, never the
real `algopath.db` or `dist/`. It covers:

- sign-in, identical failure messages, refresh-token rotation and replay detection;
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
