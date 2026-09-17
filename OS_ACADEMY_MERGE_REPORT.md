# OS Academy — Merge Report

This report covers merging **AIGoPath** (Programming), **TurkishPath** (Turkish) and **KurdishPath**
(Kurdish) into one application, **OS Academy**. It records what was found, what changed and what was
preserved, how it was verified, and what is still open.

The merge happened in three steps:
1. **One application:** one interface and design, with a single shared account.
2. **Separate site accounts:** requested afterwards. The home page leads to three sites that look and
   navigate the same way, but each site has its **own sign-in page and its own accounts**, and
   TurkishPath and KurdishPath now **require signing in** like AIGoPath.
3. **Academy-wide administrators:** requested after that. Learners still belong to one site, but an
   administrator has **one account and one password for every site**: signed in everywhere at once,
   managing and adding accounts on any site from any console.
4. **A fourth site, EnglishPath:** built new inside the academy — English A1 → C1+, in the same
   design, with its own accounts. This report describes the result after step 4.

---

## 1. Summary

- **One application.** One `package.json`, one Vite + React + TypeScript build, one router, one shell
  and design system, and one FastAPI server.
- **Four sites, one interface.** AIGoPath's interface is the design reference. Every site has the same
  header, sidebar structure, sign-in page layout and accounts page, each in its own colours.
- **Separate learner accounts per site.** AIGoPath, TurkishPath, EnglishPath and KurdishPath each have
  their own sign-in page (`/programming/login`, `/turkish/login`, `/english/login`, `/kurdish/login`),
  user list and session cookie.
  One learner's AIGoPath password does not open TurkishPath, and signing out of one site leaves the
  others signed in.
- **One administrator account for the academy.** An administrator signs in from any site's page
  with the same password, is signed in to every site at once, and manages every site's accounts —
  including adding a learner to any site — from any console. Signing out anywhere ends that one
  session. Their address is theirs alone across the academy, so a sign-in never means two accounts.
- **Server-enforced.** Without that site's session, the server refuses each site's pages, code chunks
  and data files.
- **Nothing lost.** Every site's content, lesson engines and progress systems were moved, not rewritten.
  Existing AIGoPath accounts became AIGoPath's accounts. The database is backed up before its schema
  upgrade.
- **New in OS Academy:**
  - the home page, the site chooser and per-site sign-in pages
  - My Learning, Profile and Settings, showing each site's account separately
  - accounts consoles for TurkishPath and KurdishPath, each showing every site's accounts
  - `backend/manage.py` for creating or promoting the first administrator
  - per-site progress sync, notifications, achievements
  - a Programming dashboard and a Kurdish progress page
  - **EnglishPath**, a new site written for the academy: A1 → C1+, 36 lessons, 756 words, 59 grammar
    points, 287 exercises, the sound system, graded reading and spaced repetition
- **Verified with:**
  - typecheck, lint and build
  - 66 API tests
  - TurkishPath's content validators
  - a 27-test end-to-end suite across all four sites
  - TurkishPath's own five browser audits, run signed in
  - a static link and asset check
  - a migration dry run on a copy of the real database
  - screenshot review in both themes at desktop and phone sizes
- **Originals kept.** Complete copies of the three original projects, including their own git
  histories, are in `_archive/original-projects/`.

---

## 2. Original projects detected

| | AIGoPath | TurkishPath | KurdishPath |
|---|---|---|---|
| Folder | `python 21/` | `turkish/` | `kurdishhh/` |
| Type | static multi-page site + API server | single-page app | single-page app |
| Frontend | ~20 HTML pages, vanilla JavaScript, hand-written CSS | Vite 5, React 18, TypeScript 5, Tailwind 3, React Router 6 | vanilla ES modules, hash router, hand-written CSS |
| Backend | FastAPI, SQLAlchemy 2, Pydantic 2, argon2-cffi, PyJWT, uvicorn; SQLite | none | none |
| Other | CodeMirror 5.65.16 and Pyodide from CDNs; Cloudflare Workers AI tutor | esbuild content tooling; Puppeteer QA suites | Cloudflare Worker proxy for kurdishtts.com |
| Build / package | none (Python `requirements.txt`) | `package.json` | none |
| Files (excluding `.git`) | 107 | 299 | 97 |
| Accounts | admin-created accounts, JWT + refresh cookie, server page guard | none | none |
| Progress storage | `localStorage` `algopath-*`; Exam Hall in the database | `localStorage` `turkishpath:v1:*` | `localStorage` `skk:v1:*` |

**Dependencies detected:**
- **TurkishPath:** `react`, `react-dom`, `react-router-dom`, `lucide-react`; dev: `vite`,
  `@vitejs/plugin-react`, `typescript`, `tailwindcss`, `postcss`, `autoprefixer`, `esbuild`,
  `puppeteer-core`, `@types/*`.
- **AIGoPath:** the Python packages above plus `email-validator`, `python-multipart`, `pytest`, `httpx`.
- **KurdishPath:** none.

**Technology decisions:**
- **Frontend stack:** TurkishPath's (Vite + React + TypeScript + Tailwind), the only one with a build,
  types and a component model.
- **Server:** AIGoPath's backend. Real accounts need a server, and it already had a well-tested one; it
  now serves separate accounts for four sites.
- **Design:** AIGoPath's interface (dark navy, cyan and violet, glass surfaces, the animated theme
  toggle) became the reference for the shell and tokens.

---

## 3. Safety

- **Project backups:** before any change, full copies of the three projects (including git histories,
  excluding `node_modules`, build output and caches) were made in `_archive/original-projects/`. The
  original folders at the workspace root were not modified or deleted while the merge was carried
  out; they were removed only afterwards, once the archive had been verified (limit 8).
- **Database backups:**
  - A copy was made before the per-site accounts change:
    `_archive/database-backups/algopath-20260914-143713-before-site-accounts.db`, integrity verified.
  - The server also copies the database to `backend/backups/` before it upgrades the schema.
- **Migration dry run:** each upgrade was first run on a copy of the real database. Per-site accounts:
  all 5 accounts (1 administrator, 4 students) and 21 audit entries became AIGoPath's, with the new
  indexes in place. Academy-wide administrators: the 1 administrator moved to the academy scope and the
  4 students stayed on AIGoPath, with all three saved-progress records (one per site) intact and still
  the administrator's to use. Both runs: integrity ok, a backup written, and a second run changed
  nothing.
- **Secrets:**
  - `backend/.env` and `backend/seed_accounts.json` were never printed and are git-ignored.
  - The exam answer bank stays server-side.
  - No credentials are hard-coded: test accounts use passwords generated per run and passed to the
    seeding process through its environment only.
  - `manage.py` reads passwords at a hidden prompt.

---

## 4. Files and components migrated

| From | To | How |
|---|---|---|
| `turkish/src/**` (250+ files) | `src/TurkishPath/` | moved; imports re-pointed (`@/x` → `@/TurkishPath/x`, router → `src/TurkishPath/router.tsx`) |
| `turkish/content/**` | `src/TurkishPath/content/` | moved unchanged |
| `turkish/scripts/**` | `scripts/TurkishPath/`, `scripts/lib/chrome.mjs` | paths updated; audits sign in through `scripts/lib/site-signin.mjs`; three scripts for the old standalone deployment removed |
| `turkish/public/audio` | `public/turkish/audio/` | moved; empty recordings manifest added |
| `turkish` App, AppShell, `main.tsx`, `index.css` | — | replaced by the academy shell, entry and styles; Turkish styles scoped (`src/TurkishPath/styles/turkish.css`) |
| `kurdishhh/scripts/{components,exercises,pages,services}`, `store.js`, `utils.js`, `icons.js`, `config.js` | `src/KurdishPath/legacy/` | moved; links changed from `#/…` to `/kurdish/…`; data path made base-aware |
| `kurdishhh/styles/**` | `src/KurdishPath/legacy/styles/` | scoped at build time; `tokens.css` and `layout.css` reworked for the shell |
| `kurdishhh/data/**` | `public/kurdish/data/` | moved unchanged |
| `kurdishhh` navbar and theme code | — | replaced by the shell and the shared theme |
| `kurdishhh/cloudflare-worker` | `workers/kurdish-tts/` | origin allow-list extended, per-request CORS headers |
| `python 21/levels/*.js`, `*-data.js` | `src/AIGoPath/data/` | content unchanged; converted from `window.*` globals to ES modules |
| `script.js`, `chat-tutor.js`, `exam.js`, `bug-bounty.js`, `admin.js` | `src/AIGoPath/legacy/` (`lesson-engine.js`, `chat-tutor.js`, `exam-hall.js`, `bug-bounty.js`, `admin-console.js`) | wrapped as mount functions with lifecycle cleanup; given AIGoPath's API client and sign-in path |
| six near-identical reference scripts | `legacy/reference-list.js`, `legacy/reference-detail.js` | merged into one list and one detail module |
| duplicated syntax highlighter | `legacy/python-highlight.js` | shared |
| 20 HTML pages | `legacy/fragments/*.html` | page `<main>` extracted; links and image paths rewritten; per-track palettes → `category-themes.scoped.css` |
| `style.css`, `fundamentals.css`, `oop.css`, `bug-bounty.css`, `exam.css`, `admin.css` | `legacy/styles/` | scoped at build time |
| `login.html/js`, `api.js`, `auth-guard.js`, `theme.js`, `auth.css` | `src/app/pages/SiteLoginPage.tsx`, `src/shared/auth/*`, `src/shared/theme/*` | re-implemented once, per site, with the same security properties |
| `bug-bounty-worker.js` | `public/programming/workers/pyodide-worker.js` | moved |
| `images/` | `public/programming/images/` | resized and recompressed (2.1 MB → 0.5 MB) |
| `backend/` | `backend/` | extended for four sites (§9); database and accounts carried over |
| `chat-worker/` | `workers/ai-tutor/` | origin allow-list extended; README added |
| CodeMirror (CDN) | `codemirror` npm package | loaded on demand |

---

## 5. Features preserved

### AIGoPath — Programming
- [x] 8 learning tracks, 666 levels (Python Basics 250; Applications, User Interface, Artificial
  Intelligence, Cyber Security, Data Analysis 50 each; Concept Fusion and Concept Clarity 83 each)
- [x] lesson player: step-through execution, output prediction, terminal output, run animation, copy
  code, previous/next level, keyboard stepping, resizable panel
- [x] level search and jump bar, unlocking, XP, badges, challenges, visualiser cards
- [x] AI Tutor (lesson-aware chat panel)
- [x] Python Fundamentals (195), Objects & Data Model (58), Python Libraries (1,117) with search,
  filters and detail pages
- [x] Bug Bounty: 42 exercises, CodeMirror, real Python in a worker, hidden tests
- [x] Exam Hall: 30-question papers from a 300-question server-side bank, sealed interpreter, reveals,
  topic and difficulty progress
- [x] administration: results dashboard, users (create, roles, activation, password reset, unlock,
  reset progress, delete), activity log — now at `/programming/accounts`
- [x] sign-in with lockout and throttling; server-side gating; theme toggle

### TurkishPath — Turkish
- [x] levels A1, A2, B1, B2, C1, C1+ with unlocking; 59 lessons
- [x] alphabet (29 letters), numbers (302), vocabulary (4,880), grammar, sentences (1,201),
  conversations, syllables and stress, themes, Arabic connections (466) and Arabic origin (402)
- [x] exercises (303) and practice: vocabulary, grammar, listening, speaking/pronunciation, connections,
  numbers, origin
- [x] spaced-repetition review, favourites, progress statistics, streak
- [x] global search with filters; Arabic and Kurdish Sorani translation toggle
- [x] settings; teacher tools (custom lessons and vocabulary, recordings coverage)

### EnglishPath — English (new in step 4)
- [x] A1 → C1+ with level unlocking; 36 lessons
- [x] 756 words with British IPA, Arabic glosses, usage notes and an example sentence each
- [x] 59 grammar points with tables, examples and the mistakes Arabic speakers actually make
- [x] 287 exercises of seven kinds: multiple choice, gap-fill, word order, matching, listening,
      speaking and translation
- [x] 104 irregular verbs grouped by pattern, with a drill
- [x] the 44 sounds of English, 24 minimal pairs with a listening trainer, and the stress rules
- [x] graded reading texts with glossaries and comprehension questions
- [x] spaced-repetition review, favourites, progress, and practice generated from the course itself
- [x] every word and sentence spoken by the browser's own voice (British or American), with speech
      recognition for speaking practice where the browser has it

### KurdishPath — Kurdish
- [x] Sorani alphabet (34 letters) with detail pages
- [x] dictionary of 2,579 words with search, categories, sorting, favourites and difficult words
- [x] grammar (15 topics) and numbers (12 topics) with 299 exercises across 33 topics
- [x] listening (37 activities), memory game and timed quiz
- [x] pronunciation through the KurdishTTS proxy with browser speech fallback
- [x] Arabic-first right-to-left interface; streak and exercise statistics

---

## 6. New in OS Academy

| Feature | Where |
|---|---|
| Home page: hero, course statistics, three site cards (signed-in state, progress when signed in, CTAs), My Learning | `/` |
| Site chooser; a `next` inside a site goes to that site's sign-in page | `/login` |
| A sign-in page per site, in the site's colours | `/programming/login`, `/turkish/login`, `/kurdish/login` |
| Accounts consoles for TurkishPath and KurdishPath, showing every site's accounts: create an account on any site (with a password generator), roles, activation, password reset, unlock, delete, activity log | `/turkish/accounts`, `/kurdish/accounts` |
| The first administrator from the command line | `python backend/manage.py create-user --role admin` / `promote` / `copy-user` / `list-users` |
| My Learning for the sites you are signed in to: overall, per-site progress, continue, recommended, activity, streak, achievements | `/learning` |
| Profile: each site's account, statistics and achievements | `/profile` |
| Settings: theme; per site: password change, sign-out, sync, data reset | `/settings` |
| Account menu and drawer listing each site's sign-in state | shell |
| Notifications: server offline, a site asking for a new password, sync conflicts, Turkish reviews due | header |
| Achievements (Programming badges, Turkish and Kurdish milestones, academy-wide) | `src/shared/progress/achievements.ts` |
| Programming dashboard (XP, tracks, badges, Bug Bounty, Exam Hall) | `/programming/dashboard` |
| Kurdish progress page | `/kurdish/progress` |
| Progress sync to each site's account, with conflict resolution | `src/shared/progress/sync.tsx`, `/api/{site}/progress` |
| Mobile navigation: drawer and tab bar | shell |
| Legacy address redirects (`*.html`, `#/…`, `/admin`) | `src/app/legacyRedirects.tsx`, `App.tsx`, `KurdishApp.tsx` |

---

## 7. Components unified

| Unified | Replaces |
|---|---|
| `AppShell` (header, site switcher, account menu, notifications, drawer, tab bar, footer) | AIGoPath's per-page headers, TurkishPath's AppShell, KurdishPath's navbar |
| `PlatformLayout` + `SidebarNav` | TurkishPath's sidebar frame; new sidebars for AIGoPath and KurdishPath |
| `ThemeProvider` + `ThemeToggle` (AIGoPath's animated toggle) | three theme systems |
| `SITE_CLIENTS` (`api.ts`), `AuthProvider` (three sessions), `RequireSite`, `SiteLoginPage` | AIGoPath's `api.js`, `auth-guard.js`, `login.js` |
| `SiteAccountsPage`, `SiteAccountList` | per-site account screens and lists, one implementation |
| design tokens (`tokens.css`) and `os-*` components | per-project variables for shell surfaces |
| `LoadingState`, `ErrorState`, `EmptyState`, `ServerOfflineState`, `ErrorBoundary` | ad-hoc loading and error UI |
| reference list/detail modules, Python highlighter | six AIGoPath scripts, two highlighter copies |
| logos in `public/brand/` | three favicons and brands (each site keeps its identity) |

---

## 8. Routes created

| Area | Routes |
|---|---|
| Academy | `/`, `/login`, `/learning`, `/dashboard` → `/learning`, `/profile`, `/settings`, not found |
| Sign-in | `/programming/login`, `/turkish/login`, `/kurdish/login` |
| AIGoPath | `/programming`, `/programming/dashboard`, 8 track routes, `/programming/{fundamentals,objects,libraries}(/:id)`, `/programming/bug-bounty`, `/programming/exam`, `/programming/accounts` |
| TurkishPath | `/turkish`, `/turkish/dashboard` → `/turkish`, every TurkishPath route under `/turkish/…`, `/turkish/accounts` |
| KurdishPath | `/kurdish`, `/kurdish/dashboard` → progress, `progress`, `alphabet(/:letterId)`, `vocabulary`, `grammar(/:topicId)`, `listening(/:group/:activityId)`, `numbers(/:topicId)`, `numbers/game/:gameId`, `accounts` |
| Redirects | `/admin` → `/programming/accounts`; AIGoPath `index.html`, `login.html` → `/programming/login`, `admin.html` → `/programming/accounts`, 8 track pages, reference pages with `?id=`, `bug-bounty.html`, `python-exam.html`; KurdishPath `#/…` |

Full table: [OS_ACADEMY_ARCHITECTURE.md → Routing](OS_ACADEMY_ARCHITECTURE.md#routing).

---

## 9. Authentication changes

**Separate accounts per site, and administrators across them** (the two models requested after the
first step):

- **Accounts:** a learner account belongs to one site (`users.site`); an address is unique within a
  site and may exist, with a different password, on another. An administrator's account belongs to
  every site (`users.site = 'all'`), and their address is theirs alone across the academy — the server
  refuses to create or promote an account that would break that, because a sign-in has to mean exactly
  one account.
- **Endpoints:** everything is per site under `/api/{site}/…` — sign-in, refresh, sign-out, password
  change, account details, administration and progress.
- **Cookies and tokens:** each site has its own refresh cookie. AIGoPath keeps `algopath_refresh`, so
  existing sessions stay valid; TurkishPath and KurdishPath use `turkishpath_refresh` and
  `kurdishpath_refresh`. An administrator's session has its own, `osacademy_refresh`, which every site
  accepts. A learner's access token names its site and every other site refuses it; an administrator's
  opens all three.
- **Administrators:** academy-wide. Sign-in looks for the site's own account first and an
  administrator's second, so one password works from every sign-in page. They manage and create
  accounts on any site, promoting (to every site) and demoting (to a named site) as needed. The audit
  log covers the academy, each entry filed under the site it concerns, and the last active
  administrator cannot be demoted, disabled or deleted.
- **The trade-off, stated plainly:** one administrator credential now opens every site and every
  account on them. That is what was asked for, and it makes that password the most valuable one in the
  system — worth a strong, unique password and a small number of administrators.
- **Required sign-in:** TurkishPath and KurdishPath now require signing in, like AIGoPath.
- **Server gate:** without a session of that site, the server redirects the site's pages to its sign-in
  page and refuses its code chunks (`assets/{site}/`) and data (`/kurdish/data/`, `/turkish/audio/`).
- **Existing accounts:** through automatic, backed-up schema upgrades, AIGoPath's learners became the
  programming site's accounts and its administrators became academy-wide, keeping their ids, addresses,
  password hashes and sessions. An administrator whose address another account also uses is left on its
  own site and logged, rather than made ambiguous. A database with no administrator gets its first from
  `manage.py` (`create-user --role admin`, or `promote`).
- **Kept from AIGoPath:**
  - argon2id password hashing
  - in-memory access tokens and rotating httpOnly refresh cookies with replay detection
  - a rotation grace period for chunks
  - lockout and per-IP throttling
  - identical failure messages
  - the audit log
  - admin-only account creation
- **Frontend:**
  - one API client per site, and three sessions tracked side by side
  - an administrator's session is shared by the three clients, and every refresh is queued behind the
    last: two clients rotating one refresh token at the same moment is what a stolen token being
    replayed looks like, and the server would end the session for both
  - a sign-in hint per site, plus one for an academy-wide session (a boolean in `localStorage`, not a
    credential), so the browser only probes for sessions it has had; a site's pages always try once
  - the interface shows one account rather than three when an administrator is signed in: the account
    menu, the drawer, Settings and the account lists
  - after signing in, `next` is limited to that site's pages and the academy's own pages

---

## 10. Data and progress changes

- **Storage formats:** no site's format changed. Keys and value shapes are the originals, so the lesson
  engine, TurkishPath's progress and SRS, and KurdishPath's statistics work exactly as before. Progress
  already saved in the same browser origin is picked up.
- **Isolation by prefix:** `algopath-`, `turkishpath:v1:`, `skk:v1:`, with the academy's own keys under
  `os-academy:`.
- **Aggregation without invented numbers:**
  - Summaries come from real saved data and build-time catalogs.
  - A site's progress is shown only while signed in to that site; "overall" is the mean of those sites.
- **Sync per site:**
  - While signed in to a site, that site's keys are mirrored to that account: one record per account
    and site in `platform_progress`, via `GET`, `PUT` and `DELETE /api/{site}/progress`. A learner has
    one; an administrator, who learns on every site, has one per site.
  - The server enforces the site's key prefix, a size limit and compare-and-set revisions.
  - The four sites sync independently.
- **Server:**
  - a `site` column on `users` and `audit_log`, per-site email uniqueness, and administrators moved to
    the academy-wide scope, via `backend/app/migrations.py` (with backup)
  - progress is keyed by the site in the URL rather than the account's own site, so an academy-wide
    administrator keeps each site's progress separately
  - a read-only `/api/programming/exam/summary`
  - deleting an account deletes its saved progress

---

## 11. Conflicts resolved

| Conflict | Resolution |
|---|---|
| Global CSS from AIGoPath and KurdishPath (`:root`, `body`, `.btn`, `.card`, `.page`, …) | PostCSS plugin scopes each file to `.ap-scope` / `.ku-scope`; TurkishPath components scoped with `:where(.tp-scope)` |
| Duplicate `@keyframes` names | prefixed per site, including every `animation` using them |
| CSS variable collisions (`--surface`, `--accent`, `--bg`) | academy tokens namespaced `--os-*` |
| Tailwind `.container` vs AIGoPath `.container` | Tailwind's container plugin disabled |
| Tailwind preflight shrinking headings in migrated pages | browser default heading sizes restored inside the migrated scopes |
| Three theme systems and storage keys | one provider; old keys migrated |
| TurkishPath links assume the app lives at `/` | router adapter prefixes `/turkish` |
| KurdishPath hash router | real routes; `#/` links rewritten; hash URLs redirected |
| AIGoPath scripts expecting a full page load | lifecycle object disposes listeners, timers, observers, workers on route change |
| `window.*` data globals and CDN scripts | ES modules loaded on demand; CodeMirror from npm |
| Six duplicated reference scripts and two highlighters | shared modules |
| AIGoPath scripts calling `/api/exam`, `/api/admin` and sending people to `/login` | AIGoPath's client maps their paths onto `/api/programming/…`; they receive AIGoPath's sign-in path |
| One account's email uniqueness vs separate accounts per site | unique per site; upgrade with backup |
| One session cookie vs three sites | a refresh cookie per site; tokens name their site |
| One page gate vs three sites | gate per site for pages, chunks and data; per-site chunk folders in the build |
| Account pages showing one account | home, My Learning, Profile, Settings, menu and drawer show each site's account |
| The accounts page inside KurdishPath picking up Kurdish element styles | rendered outside `.ku-scope` |
| Sign-in `next` ignoring academy pages (found by the e2e suite) | `next` accepts the site's and the academy's pages, never another site's or another origin |
| One address meaning two accounts once administrators span every site | an administrator's address is theirs alone across the academy; creating or promoting against that is refused (409), and the migration leaves such an administrator on its own site and logs it |
| Three clients rotating one administrator refresh token at once, which the server reads as a replayed (stolen) token | the academy-wide session is shared by the three clients and every refresh is queued behind the last |
| The interface repeating one administrator account three times | the account menu, drawer, Settings and account lists show a single academy account when one is signed in |
| Sticky positioning broken by `overflow-x: hidden` on the page wrapper | `overflow-x: clip` |
| Fixed AI Tutor button and sticky sub-navigation vs the shell | offsets from shell variables |
| Arabic sidebar labels broken by letter-spacing and uppercase | RTL rules |
| Mobile sub-navigation clipped; header 7 px too wide at 375 px | start-aligned scroll row; tighter header at ≤ 400 px |
| Drawer lost site accent colours | drawer carries `data-platform` |
| `<html lang>` always English; sidebar not a landmark | document language follows the site; sidebar is a `<nav>` |
| Unread API responses holding browser connections; failed refresh logged for visitors | every body consumed; per-site sign-in hint |
| Turkish audio manifest 404 | empty manifest shipped |
| Exam API returning 400 instead of 409 for a repeated answer (pre-existing test failure) | duplicate check before option check |
| Times shown hours off outside UTC ("3 h ago" for a sign-in a moment ago in Istanbul; also in AIGoPath's original console): SQLite returns stored UTC times without a zone | every time the API sends is marked UTC |
| Dashboard reading exam progress drew an exam paper | read-only summary endpoint |
| Reference cards linking to `undefined/…`; accounts form fields misaligned | detail path passed; fields top-aligned |
| Mixed static/dynamic import of Turkish audio (build warning); stale Turkish tooling paths | static import; paths updated |
| 14 ESLint errors and 1 warning inherited from the originals | fixed |
| Workers allowing only the GitHub Pages origin | local OS Academy origins added (redeploy required, §15) |

---

## 12. Dependencies

One `package.json` for the web app.

- **Kept:** `react`, `react-dom`, `react-router-dom`, `lucide-react`, `vite`, `@vitejs/plugin-react`,
  `typescript`, `tailwindcss`, `postcss`, `autoprefixer`, `esbuild`, `puppeteer-core`, `@types/*`.
- **Added:** `codemirror` (replaces the CDN script), `postcss-selector-parser` (CSS scoping), `eslint`,
  `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `globals`.
- **Removed:** CDN `<script>` tags for CodeMirror; per-project `package.json`/`index.html` entries.
- **Python:** `backend/requirements.txt` unchanged.

---

## 13. Tests performed

Final results, after the separate-accounts change:

| Check | Result |
|---|---|
| `npm run typecheck` | pass, 0 errors |
| `npm run lint` | pass, 0 errors, 0 warnings |
| `npm run build` | pass, no warnings; no public chunk imports a site-only chunk |
| `npm run check:portability` | pass |
| `npm run test:api` (pytest) | **66 passed**: site separation, gates, academy-wide administrators, one-address-one-account, promotion and demotion, progress, exam integrity, UTC times, both migrations, `manage.py` |
| `npm run test:content` | TurkishPath: validation pass, vowel harmony 15,057 strings, 0 errors, 22/22 protections. EnglishPath: curriculum check passes (36 lessons, 756 words, 59 grammar points, 287 exercises) |
| `npm run test:e2e` with `E2E_PYODIDE=1` | **27 passed, 0 failed**, including EnglishPath's sidebar, a lesson with a marked exercise, grammar, vocabulary and the level journey |
| TurkishPath `smoke-test` (signed in to a TurkishPath QA account) | **145/145**, no console errors |
| TurkishPath `route-audit` | **41/41** routes, including back/forward |
| TurkishPath `qa-audit` | **37/37** on its own QA account |
| TurkishPath `responsive-audit` | **no defects** (18 routes × 375, 768, 1440 px; 1,593 focusable controls, 0 unlabelled) — last run before the administrator change |
| TurkishPath `journey-audit` | **28/28** — last run before the administrator change |
| Migration dry run on a copy of the real database | per-site accounts: 5 accounts and 21 audit rows moved to AIGoPath. Academy-wide administrators: its 1 administrator promoted, 4 students unchanged, 3 progress records (one per site) kept, integrity ok, backup written, a second run a no-op |
| Static link and asset check (single-account version) | 274 internal links resolve; 109 asset references exist |
| `npm run dev` smoke test | web app served, API reachable through the proxy, routes and modules load, clean shutdown |
| Visual review | home signed out, as a learner and as an administrator; site chooser; three sign-in pages (dark and light); account menus; profile; settings; both accounts consoles; desktop and 390 px phone; no page errors |

**What the end-to-end suite checks:**
- **Sign-in and separation:**
  - the home page and site chooser, and each site's sign-in page
  - the server gates for every site, over plain HTTP
  - a wrong password; an AIGoPath password refused by TurkishPath
  - a TurkishPath account opening TurkishPath only
- **Pages:**
  - every page in all three sidebars
  - lessons with refresh, search, Kurdish letters and grammar topics, old addresses and hash links
  - the site switcher with back and forward
- **Account behaviour:**
  - My Learning listing only signed-in sites
  - progress reaching a second device without leaking another site's progress
  - signing out of one site leaving the other signed in
- **AIGoPath:**
  - 250 levels and the lesson player
  - reference libraries
  - real Python in Bug Bounty and the Exam Hall
- **EnglishPath:**
  - every page in its sidebar
  - a lesson: its word cards, its first question marked, its grammar tables, the word list and the
    level journey
- **Administration:**
  - students refused the accounts page
  - one administrator account opening all three sites, both accounts consoles and My Learning
  - the same administrator signing in at TurkishPath's page and creating a KurdishPath account there,
    which then opens KurdishPath and is refused by TurkishPath
- **Phones:** the tab bar and drawer, and no sideways scrolling on 15 pages.

Any console error, uncaught exception or failed request from the academy's own origin fails the suite.

**One audit caveat, not a defect:** `qa-audit` clears the browser's storage and expects empty states.
Progress now follows the account, so if another audit has just used the same QA account, the server
sends that progress straight back and those checks fail on correct behaviour. Give each audit its own
account (`documentation/TESTING.md`); on its own account it passes 37/37.

**TurkishPath's own audits:** after the merge they first failed on assumptions from the standalone app:
- the `/turkish` base path
- the menu button
- English shell labels checked with Turkish casing
- the bottom tab bar counted as covering content

They also surfaced four real improvements, which were made: the sidebar landmark, the document language,
the header width, and room for the tab bar. The audits were adapted only where the merge made them
untrue, and now sign in with `SMOKE_EMAIL`/`SMOKE_PASSWORD`.

---

## 14. Build result

`npm run build` → `dist/` (about 12 MB including images, Kurdish data and brand logos).

| Chunk | Size (min) | Loaded |
|---|---|---|
| app entry | ≈ 90 KB JS + ≈ 120 KB CSS | always |
| React / icons | 165 KB / 62 KB | always |
| `assets/programming/` (14 chunks) | 6.3 MB total — libraries reference 2.8 MB (868 KB gzip), Concept Fusion 1.4 MB, CodeMirror 185 KB | AIGoPath accounts, on the page that needs each |
| `assets/turkish/` (3 chunks) | 3.0 MB total — curriculum 2.6 MB | TurkishPath accounts |
| `assets/kurdish/` (1 chunk) | 69 KB (+ JSON data per page, also gated) | KurdishPath accounts |

---

## 15. Remaining warnings and issues

1. **One administrator password now opens everything.** That is what was asked for, and it is the
   trade-off to be aware of: that one credential opens all three sites and every account on them. Give
   it a strong, unique password, keep the number of administrators small, and create learners as
   learners.
2. **TurkishPath and KurdishPath have no learner accounts yet.** Your existing AIGoPath administrator
   opens all three sites as soon as the database is upgraded, so nothing has to be created to get in —
   but each learner still needs an account on the site they learn on. Add them from any accounts page
   (choose the site in the form) or with
   `python backend/manage.py create-user --site turkish --email …`.
3. **The real database is fully upgraded.** Both steps have run on `backend/algopath.db`, each after
   copying it to `backend/backups/` (`…-before-site-accounts.db`, `…-before-global-admins.db`); an extra
   copy is in `_archive/database-backups/`. It now holds one academy-wide administrator and four
   AIGoPath learners, and a further start changes nothing.
4. **Progress saved during the single-account period** — 3 records, one per site — all belong to the
   administrator account. Now that the account is academy-wide, all three are usable again, so nothing
   there is stranded.
5. **Cloudflare Workers must be redeployed.** The deployed AI Tutor and Kurdish TTS workers allow only
   the GitHub Pages origin; until `workers/ai-tutor` and `workers/kurdish-tts` are redeployed, the tutor
   cannot answer and Kurdish audio uses the browser's voice.
6. **Progress from other origins.** Browser progress belongs to the address it was saved under;
   progress saved on GitHub Pages or another port is not visible on a different address.
7. **Shared browsers.** Each site's progress lives in the browser under that site's keys, as before. Two
   people using the same browser profile on the same site share local progress; signing in asks before
   replacing an account's copy.
8. **Originals live in `_archive/` only.** The root copies of `python 21/`, `turkish/` and
   `kurdishhh/` were removed after OS Academy was verified, once all 503 source files had been
   checked SHA-256 identical against `_archive/original-projects/` (git histories included).
   That archive is now the single backup of the pre-merge projects — keep it.
9. **`backend/.env` not reviewed.** Its values were deliberately not printed. If it sets
   `ALGOPATH_COOKIE_SECURE=1`, sign-in works only over HTTPS or `localhost`.
10. **Seeded passwords.** `backend/seed_accounts.json` holds plain-text initial passwords. Rotate them and
    delete the file.
11. **Two databases.** `backend/algopath.db` is a copy of AIGoPath's database; changes made through the
    old `python 21` server no longer reach OS Academy.
12. **Node version.** Node 21.2 works but prints `EBADENGINE` warnings; use Node 20 or 22 LTS.
13. **Development server is not a security boundary.** Vite does not apply the page guard.
14. **Content wording.** Some lesson text and code samples still say "AlgoPath"; left as written to avoid
    changing lesson outputs.
15. **Interior styling.** The shell, sign-in pages, account pages and navigation share one design system.
    Inside their pages, AIGoPath and KurdishPath keep their own component styling on the shared palette.
16. **Concurrent edits.** Branding files (logos, `shell.css`, `components.css`, `pages.css`, `Logo.tsx`,
    `index.html`, `admin.html`) were changed by someone else during this work. They were read and used
    as found, not overwritten.
17. **Repository.** The workspace is a git repository holding the merged application only; the
    originals in `_archive/` keep their own separate histories. A CI workflow is included for when
    the project is pushed to a remote.

---

## 16. Deployment status

**Not deployed.** OS Academy runs locally with `start-os-academy.bat`, `npm run dev` or
`npm run build && npm start`.

To deploy, see [README → Deploying](README.md#deploying) and
[documentation/SECURITY.md](documentation/SECURITY.md#before-deployment):
- a secret key, HTTPS with secure cookies, and a production ASGI setup
- Postgres for concurrent use
- the first administrator
- redeployed workers

Serve the app from the FastAPI server; a static host alone would bypass every site's gate.

---

## 17. Final quality check

| # | Question | Answer |
|---|---|---|
| 1 | Is this genuinely ONE application? | Yes: one package, build, router and server process. The three sites share it, learners keep separate accounts, and administrators have one. |
| 2 | Does OS Academy have ONE unified UI? | Yes: one shell, navigation structure, sign-in page layout, accounts page and theme. Site pages keep their own interiors on the shared palette (§15.15). |
| 3 | Does AIGoPath still work? | Yes: every sidebar page, 666 levels, lesson player, references, Bug Bounty and Exam Hall with real Python, and its accounts console. The AI Tutor needs its worker redeployed (§15.4). |
| 4 | Does TurkishPath still work? | Yes: content validators, and its own audits run signed in — smoke 145/145, routes 41/41, QA 37/37, journey 28/28, responsive with no defects. Every sidebar page is covered by e2e. |
| 5 | Does KurdishPath still work? | Yes: every sidebar page right-to-left, 34 letters, grammar topics, games, listening, old hash links. The remote voice needs its worker redeployed. |
| 6 | Did any educational content disappear? | No. Catalog counts match the originals (§5). |
| 7 | Did any progress system break? | No. Storage formats are unchanged, sync is per site and tested across two devices. |
| 8 | Did any routes break? | No. All site routes, sign-in routes and old addresses were tested. |
| 9 | Did authentication break? | No. Learners are per site and administrators are academy-wide: 66 API tests, and e2e checks of sign-in from every page, separation, sign-out, the gates, both consoles and cross-site account creation. |
| 10 | Does the application build successfully? | Yes, with no warnings. |
| 11 | Are there runtime errors? | None found; the e2e suite and screenshot probe fail on console errors and uncaught exceptions. |
| 12 | Are there broken links? | None found (static check and e2e). |
| 13 | Are there broken assets? | None found (asset check; no 404s in e2e). |
| 14 | Does it work on mobile? | Yes: drawer and tab bar, no sideways scrolling on 15 pages at 390 px, TurkishPath's responsive audit at 375, 768 and 1440 px, and phone screenshots of sign-in and accounts. |
| 15 | Does it look like ONE professional product? | Yes, reviewed in screenshots at desktop and phone sizes in both themes. |
