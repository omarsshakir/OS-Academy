# OS Academy — Architecture

This document describes how OS Academy is built: one web application that brings three learning
sites — AIGoPath, TurkishPath, EnglishPath and KurdishPath — under one interface and one design, with a home page
leading to each and **separate accounts for each site**. It is written for developers who maintain or
extend the application.

Contents: [Overview](#overview) · [Technology stack](#technology-stack) ·
[Folder structure](#folder-structure) · [Routing](#routing) · [Application shell](#application-shell) ·
[Design system](#design-system) · [Authentication](#authentication) ·
[Data and progress](#data-and-progress) · [Learning systems](#learning-systems) ·
[Hosting migrated pages](#hosting-migrated-pages) · [Performance](#performance) ·
[Accessibility and responsive layout](#accessibility-and-responsive-layout) · [Testing](#testing) ·
[Deployment](#deployment) · [Adding a site](#adding-a-site)

---

## Overview

```
                    Browser (one React application)
 ┌──────────────────────────────────────────────────────────────────────┐
 │  AppShell: header · site switcher · notifications · theme ·          │
 │            account menu (one entry per site) · drawer · tab bar      │
 │ ┌──────────────┬───────────────────┬───────────────┬───────────────┐ │
 │ │ Academy      │ AIGoPath          │ TurkishPath   │ KurdishPath   │ │
 │ │ / /login     │ /programming/*    │ /turkish/*    │ /kurdish/*    │ │
 │ │ /learning    │ own sign-in       │ own sign-in   │ own sign-in   │ │
 │ │ /profile     │ own accounts      │ own accounts  │ own accounts  │ │
 │ │ /settings    │ (DOM modules)     │ (React app)   │ (DOM modules) │ │
 │ └──────────────┴───────────────────┴───────────────┴───────────────┘ │
 │  shared: theme · per-site auth clients · progress · components       │
 └───────────────────────────────┬──────────────────────────────────────┘
                                 │ same origin: /api/{site}/*, dist/ files
 ┌───────────────────────────────┴──────────────────────────────────────┐
 │  FastAPI server (backend/)                                           │
 │  page guard per site · site accounts · progress · Exam Hall · admin  │
 │  PostgreSQL in production · SQLite for development and tests        │
 └──────────────────────────────────────────────────────────────────────┘
   Cloudflare Workers (optional, remote): AI Tutor · Kurdish TTS proxy
```

The three original projects were built three different ways:

| Original | Stack | How it lives in OS Academy |
|---|---|---|
| AIGoPath (`python 21`) | static HTML pages + vanilla JS + FastAPI backend | pages converted to mountable modules, hosted by React routes; backend became the OS Academy server |
| TurkishPath (`turkish`) | Vite + React + TypeScript + Tailwind | its React tree mounted under `/turkish`, sharing the shell, router, theme and build |
| KurdishPath (`kurdishhh`) | vanilla JS SPA with a hash router | page modules hosted by React routes with real URLs; hash links redirected |

Each site keeps its content, logic, personality and — since each is its own site — its own accounts.
What they share is the interface: shell, navigation structure, design system, theme and build.

---

## Technology stack

| Layer | Choice |
|---|---|
| Build | Vite 5, TypeScript 5 (strict), PostCSS (Tailwind 3, autoprefixer, a custom scoping plugin) |
| UI | React 18, React Router 6, lucide-react icons |
| Styling | Tailwind (TurkishPath and shared utilities), CSS custom properties for the design system, the original stylesheets of AIGoPath and KurdishPath scoped per site |
| Code editor | CodeMirror 5 from npm (was a CDN script) |
| In-browser Python | Pyodide in a Web Worker (Bug Bounty, Exam Hall) |
| Server | Python 3.11, FastAPI, SQLAlchemy 2, Alembic, Pydantic 2, argon2-cffi, PyJWT, uvicorn (several worker processes in production) |
| Database | PostgreSQL in production (psycopg2); SQLite (`backend/algopath.db`) for development and tests |
| Quality | ESLint 9, `tsc -b`, pytest, Turkish content validators, Puppeteer end-to-end suite and audits |
| Optional services | Cloudflare Workers AI (AI Tutor), Cloudflare Worker proxy for kurdishtts.com |

---

## Folder structure

```
OS Academy/
├── index.html                 single HTML entry (anti-flash theme script, fonts, root)
├── package.json               one package for the whole web app
├── vite.config.ts             aliases, dev proxy, per-site chunk folders
├── postcss.config.js          Tailwind + scoping rules for migrated stylesheets
├── tailwind.config.js         shared tokens + TurkishPath's palette and type
├── start-os-academy.bat       one-click start on Windows
├── src/
│   ├── main.tsx               installs storage events, mounts the router
│   ├── app/
│   │   ├── App.tsx            providers and top-level routes (lazy), per-site gates
│   │   ├── legacyRedirects.tsx old AIGoPath *.html addresses → new routes
│   │   └── pages/             Home, site sign-in, sign-in chooser, My Learning, Profile, Settings, Not found
│   ├── shared/
│   │   ├── auth/              per-site API clients, AuthProvider (three sessions), RequireSite
│   │   ├── accounts/          SiteAccountsPage — the accounts console for TurkishPath and KurdishPath
│   │   ├── layout/            AppShell, PlatformLayout, SidebarNav, ShellContext
│   │   ├── theme/             tokens.css, ThemeProvider
│   │   ├── styles/            base, shell, components, pages, theme toggle
│   │   ├── progress/          site storage map, summaries, achievements, activity, notifications, sync
│   │   ├── legacy/            LegacyPage host + lifecycle (for DOM-based pages)
│   │   ├── components/        states, modal, progress, learning widgets, site account list, theme toggle
│   │   ├── icons/             OS Academy and site logos
│   │   ├── utilities/         storage, formatting, hooks
│   │   └── platforms.ts       the four sites: names, paths, sign-in and accounts paths, languages, copy
│   ├── AIGoPath/              AIGoPath: ProgrammingApp, dashboard, accounts console, legacy/, data/
│   ├── TurkishPath/           TurkishPath: TurkishApp, pages, components, state, lib, content, router adapter
│   ├── EnglishPath/           EnglishPath: EnglishApp, pages, components, state, lib, content, styles
│   ├── KurdishPath/           KurdishPath: KurdishApp, progress page, legacy/
│   └── generated/             catalogs for the home page (npm run catalogs)
├── public/                    favicon, brand/ logos, and the files the browser asks for by URL:
│                              programming/, turkish/, kurdish/ (these are addresses, not folders to rename)
├── backend/                   FastAPI server (app/, tests/, run.py, manage.py, seed.py, questions.json)
├── workers/                   ai-tutor/, kurdish-tts/ (Cloudflare Workers)
├── scripts/                   dev.mjs, generate-catalogs.mjs, postcss/, e2e/, TurkishPath/, EnglishPath/, lib/
├── documentation/             security and testing notes
└── _archive/                  the pre-merge originals (with git history); database backups
```

Path alias: `@/…` resolves to `src/…` everywhere (TypeScript, Vite, the content scripts), so a site's
code is imported as `@/EnglishPath/…`, `@/TurkishPath/…`, `@/KurdishPath/…` or `@/AIGoPath/…`.

**Folders are named for the brands; URLs are not.** The site folders carry the product names, while
every address the browser knows — `/programming`, `/turkish`, `/kurdish`, `/english`, the gated
`assets/<site>/` chunks, `/kurdish/data`, `/turkish/audio` and the `/api/<site>/…` routes — keeps the
short site id. The two are deliberately separate: renaming a folder is a refactor, renaming a URL
would break bookmarks, sessions and saved progress.

---

## Routing

One `BrowserRouter` (`src/main.tsx`). Top-level routes live in `src/app/App.tsx`; each site defines
its own nested routes. Every route except the home page is lazy-loaded.

### Academy

| Path | Page | Notes |
|---|---|---|
| `/` | Home | the four sites, statistics, My Learning for signed-in sites |
| `/login` | Choose a site | a `next` inside a site goes straight to that site's sign-in page |
| `/programming/login`, `/turkish/login`, `/kurdish/login` | a site's sign-in page | public; `next` limited to this site and academy pages |
| `/learning` | My Learning | progress, streak, continue, recommended, activity, achievements — signed-in sites only |
| `/dashboard` | → `/learning` | |
| `/profile` | Profile | each site's account and its statistics and achievements |
| `/settings` | Settings | appearance; each site's password, sign-out, sync and data reset |
| `/admin` | → `/programming/accounts` | the single-account admin address |
| `*` | Not found | |

### AIGoPath (`src/AIGoPath/ProgrammingApp.tsx`) — its own accounts

| Path | Page |
|---|---|
| `/programming` | AIGoPath home |
| `/programming/dashboard` | My Programming progress (XP, badges, tracks, Bug Bounty, Exam Hall) |
| `/programming/python-basics`, `/applications`, `/user-interface`, `/artificial-intelligence`, `/cyber-security`, `/data-analysis`, `/concept-fusion`, `/concept-clarity` | learning tracks with the lesson player and AI Tutor |
| `/programming/fundamentals(/:id)`, `/objects(/:id)`, `/libraries(/:id)` | reference libraries (195 / 58 / 1,117 entries) |
| `/programming/bug-bounty` | Bug Bounty (42 exercises, real Python) |
| `/programming/exam` | Exam Hall (server-graded papers) |
| `/programming/accounts` | AIGoPath's admin console: results dashboard, users, activity (administrators) |

Old addresses (`/python-basics.html`, `/concept.html?id=…`, `/ai.html`, `/login.html?next=…`,
`/admin.html`, …) redirect to their new routes (`src/app/legacyRedirects.tsx`).

### TurkishPath (`src/TurkishPath/TurkishApp.tsx`) — its own accounts

`/turkish` (dashboard), `/turkish/dashboard` (→ `/turkish`), `alphabet`, `numbers`, `vocabulary`,
`grammar`, `sentences`, `conversations`, `connections`, `arabic-origin`, `syllables`, `themes(/:themeId)`,
`lesson/:lessonId`, `levels(/:levelId)`, `practice/{vocabulary,grammar,listening,speaking,connections,numbers,origin,pronunciation}`,
`review`, `progress`, `favorites`, `settings`, `search`, `admin` (teacher tools), `accounts`
(administrators), `*`.

TurkishPath's components were written for a router at `/`. `src/TurkishPath/router.tsx` re-exports React
Router with `Link`, `NavLink`, `Navigate` and `useNavigate` wrapped to prefix absolute paths with
`/turkish`; TurkishPath imports the router from there.

### EnglishPath (`src/EnglishPath/EnglishApp.tsx`) — its own accounts

`/english` (dashboard), `/english/dashboard` (→ `/english`), `levels(/:levelId)`, `lesson/:lessonId`,
`vocabulary`, `grammar(/:topicId)`, `pronunciation`, `verbs`, `reading(/:textId)`, `review`,
`practice/{vocabulary,listening,speaking,grammar}`, `progress`, `favourites`, `settings`, `accounts`
(administrators), `*`.

EnglishPath was written inside OS Academy, so it uses React Router directly with absolute `/english`
paths — no router adapter is needed.

### KurdishPath (`src/KurdishPath/KurdishApp.tsx`) — its own accounts

`/kurdish` (home), `/kurdish/dashboard` (→ progress), `progress`, `alphabet(/:letterId)`, `vocabulary`,
`grammar(/:topicId)`, `listening(/:group/:activityId)`, `numbers`, `numbers/:topicId`,
`numbers/game/:gameId`, `accounts` (administrators), `*`. KurdishPath's hash URLs (`/kurdish#/alphabet`)
redirect to real paths.

Every site's routes sit inside `<RequireSite site=…>`; a visitor without that site's session is sent
to the site's sign-in page with `next` set. Direct URLs, refresh and back/forward work everywhere: the
server answers every page URL with `index.html` (see [Deployment](#deployment)).

---

## Application shell

`src/shared/layout/AppShell.tsx` renders once for the whole app:

- **Header:** OS Academy logo, site switcher (Home, Programming, Turkish, Kurdish), notifications, the
  theme toggle and the account menu. On a site's pages it also collapses the sidebar.
- **Account menu:** because accounts are per site, it lists each site with its own action — "Sign out
  of TurkishPath", "Sign in to KurdishPath" — plus My Learning, Profile, Settings and the accounts
  pages of the sites where you are an administrator. Inside a site, its button shows that site's
  account.
- **Site indicator:** `data-platform` on the app root drives the accent colour, switcher highlight and
  sidebar identity card.
- **Mobile:** below 1024 px the sidebar moves into a drawer (the site's navigation is portalled into
  it); below 768 px a bottom tab bar replaces the switcher.
- **Footer:** full on academy pages, compact on site pages.

`PlatformLayout` is the frame every site uses: sticky sidebar (a `nav` landmark), optional sticky
toolbar (TurkishPath's search and translation toggle), content area, `dir`/`lang` (KurdishPath is
right-to-left Arabic; the document language follows the site), focus management on navigation, and
visit recording for the activity feed.

**Notifications** (`src/shared/progress/notifications.tsx`) are derived, not stored: server offline, a
site's administrator asking for a new password, sync conflicts, and TurkishPath reviews that are due.

---

## Design system

### Tokens

`src/shared/theme/tokens.css` defines the academy's variables under an `--os-` namespace (the sites
already use names like `--surface` and `--accent`, so a namespace avoids collisions):

| Group | Variables |
|---|---|
| Colour | `--os-bg`, `--os-surface`, `--os-surface-hover`, `--os-surface-raised`, `--os-text`, `--os-text-muted`, `--os-text-subtle`, `--os-border`, `--os-primary`, `--os-secondary`, `--os-success`, `--os-warning`, `--os-error` |
| Shape and depth | `--os-radius-sm/md/lg/xl`, `--os-shadow-sm/md/lg`, `--os-glow` |
| Layout | `--os-header-h`, `--os-sidebar-w`, `--os-content-max`, `--os-tabbar-h` |
| Site identity | `--os-programming-*`, `--os-turkish-*`, `--os-kurdish-*` (gradient, accent) |

Dark is the default (AIGoPath's navy and cyan are the primary design reference);
`html[data-theme="light"]` overrides the same tokens. Logos live in `public/brand/`.

### One structure, three identities

| Site | Accent | Character kept from the original |
|---|---|---|
| AIGoPath | cyan → violet | its own page designs, track palettes, lesson player |
| TurkishPath | teal → brass | Fraunces display type, ornament motifs, Turkish/Arabic/Kurdish labels |
| KurdishPath | amber → green | Arabic-first right-to-left layout, Noto Naskh / Vazirmatn |

Every site has the same structure: identity card and grouped sidebar, the same header, the same
sign-in page layout in the site's colours, and — for administrators — an accounts page. Shared
surfaces (cards, buttons, inputs, badges, progress, modals, states) come from
`src/shared/styles/components.css` as `os-*` classes.

### Theme

`ThemeProvider` owns one preference (`light` / `dark` / `system`, key `os-academy:theme`) and applies
it as `data-theme` on `<html>`, the `dark` class (Tailwind) and `color-scheme`. An inline script in
`index.html` applies it before first paint. The first run migrates the sites' old theme keys.

### Keeping three stylesheets from colliding

AIGoPath and KurdishPath shipped global CSS. `scripts/postcss/scope-legacy-css.js` rewrites those files
at build time so they apply only inside their site's wrapper:

| Original selector | Becomes |
|---|---|
| `:root { … }` | `.ap-scope { … }` |
| `[data-theme="light"] .card` | `html[data-theme="light"] .ap-scope .card` |
| `body { … }` | `.ap-scope { … }` |
| `.btn:hover` | `.ap-scope .btn:hover` |
| `@keyframes fadeIn` | `@keyframes ap-fadeIn` (and every `animation` that uses it) |

AIGoPath content sits in `.ap-scope` (with `data-ap-theme` selecting a track's palette), KurdishPath
content in `.ku-scope`. TurkishPath's component classes are scoped with `:where(.tp-scope)`, which adds
no specificity. The academy's accounts page inside KurdishPath is rendered outside `.ku-scope` so
KurdishPath's element styles do not reach its forms.

---

## Authentication

**OS Academy has real, server-side authentication, and each site has its own accounts.** It is
AIGoPath's backend, extended to four sites. A frontend-only login would be decoration: anyone can
read a JavaScript bundle, so the server is what enforces access.

### Separate accounts per site

```
AIGoPath account      → AIGoPath (/programming) and its Exam Hall; AIGoPath progress
TurkishPath account   → TurkishPath (/turkish); TurkishPath progress
KurdishPath account   → KurdishPath (/kurdish); KurdishPath progress
```

- A learner account belongs to exactly one site (`users.site`). The same address can hold separate
  learner accounts, with separate passwords, on different sites; within a site it is unique.
- Each site has its own sign-in page and refresh cookie. One learner signing in to a site never signs
  them in to another, and signing out of one leaves the others signed in.
- An administrator's account belongs to every site (`users.site = 'all'`): one address, one password,
  signed in from any of the three sign-in pages and signed in to all three at once, with one console
  that manages and adds accounts anywhere. Signing out anywhere ends that one session. Their address
  is theirs alone across the academy, so a sign-in always means one account.
- All four sites require signing in. The academy pages (home, `/login`, My Learning, Profile,
  Settings) are public and show the state of each account.
- Existing AIGoPath accounts carried over: learners to the programming site, administrators to the
  academy-wide scope. The first administrator of a new database is created with `backend/manage.py`;
  after that administrators manage every site's accounts in the web app.

### Sessions

| Piece | Where it lives | Lifetime |
|---|---|---|
| Password | argon2id hash in the database, never stored or logged in plain text | — |
| Access token (JWT, names its scope) | JavaScript memory only: one per site, or one shared by all three for an administrator | 30 minutes |
| Refresh token | httpOnly, SameSite=Lax cookie per site (`algopath_refresh`, `turkishpath_refresh`, `kurdishpath_refresh`) or `osacademy_refresh` for an administrator; stored server-side as SHA-256; rotated on every use | 14 days |
| Sign-in hint | `localStorage['os-academy:session:<site>'] = '1'`, or `…:all` for an administrator — a boolean, not a credential | until sign-out |

`src/shared/auth/api.ts` creates one client per site (`SITE_CLIENTS`); `AuthProvider` tracks the three
sessions side by side (`useSiteAuth(site)`, `useAccounts()`, `useGlobalAccount()`). An administrator's
session is shared by the three clients rather than held by each, and every refresh is queued behind the
last: two clients rotating the same refresh token at once is indistinguishable from a stolen token
being replayed, which would end the session for both. On page load a client trades the cookie for an
access token only if a hint says this browser has signed in; a site's pages and sign-in page always
try. A 401 triggers one refresh and a retry. Reusing an old
refresh token revokes every session of that account — except within 60 seconds of a rotation that
issued a live successor, which is what two tabs opening together or a refresh retried after a lost
response look like; that reuse gets a session of its own. Failed sign-ins lock an account (8 → 15
minutes), and failed sign-ins (only) are limited per address, so a classroom behind one address can
sign in together. Sign-in, refresh and sign-out refuse requests from another origin. Wrong password
and unknown email get the same answer. Every administrative action is audited in the site's log.

### Server-side gates (`backend/app/pageguard.py`)

| Request | Rule |
|---|---|
| a page under `/programming`, `/turkish`, `/kurdish` (except `/{site}/login`) | 303 to that site's sign-in page without that site's session or an administrator's |
| `/assets/{site}/*` (the site's code and lesson content) | 401 without that site's session or an administrator's |
| `/kurdish/data/*`, `/turkish/audio/*` | 401 without that site's session or an administrator's |
| `/{site}/accounts` | administrators, whichever site's console it is (learners are sent to the site's home) |
| `/api/docs`, `/api/openapi.json` | administrators |
| `/api/{site}/*` | Bearer token from that site's account, or an administrator's |
| everything else (home, `/login`, sign-in pages, shell assets) | public |

`vite.config.ts` places every chunk made only of one site's modules under `assets/<site>/`, which is
what makes the chunk gate possible. A narrow grace period lets a chunk requested during a token
rotation still load; a signed-out or revoked token gets nothing.

The Vite dev server (`npm run dev`) does not apply these gates — use the FastAPI server for anything
that is not local development.

---

## Data and progress

### Each site owns its storage

The sites keep reading and writing their own browser storage exactly as before, under prefixes that
never overlap:

| Site | Prefix | Main keys |
|---|---|---|
| AIGoPath | `algopath-` | `algopath-progress-v1` (completed lessons, unlocked levels, XP inputs, predictions), `algopath-bugbounty-v1` |
| TurkishPath | `turkishpath:v1:` | lesson progress, SRS review state, favourites, settings, custom content (teacher mode) |
| EnglishPath | `englishpath:v1:` | one record: finished lessons and scores, known words, favourites, the review deck, active days; `settings` holds voice and translation preferences |
| KurdishPath | `skk:v1:` | `exerciseStats`, favourites, difficult words, streak |
| Academy | `os-academy:` | theme, sidebar, sign-in hints, activity, active days, sync metadata, backups |

`src/shared/progress/platformStorage.ts` is the single map of which keys belong to which site,
including device-only keys that are never synced.

### The academy reads, it does not invent

`src/shared/progress/summaries.ts` computes each site's summary from its real saved data and build-time
catalogs (`src/generated/*.json`): AIGoPath levels, XP and badges; TurkishPath's own published summary;
KurdishPath exercises answered correctly. Percentages are `null` until there is data. The home page, My
Learning and Profile show a site's progress only while signed in to that site, and "overall" is the
mean of those sites. Achievements (`achievements.ts`) are derived from the same data.

### Sync to the site account

While signed in to a site, `src/shared/progress/sync.tsx` mirrors that site's keys to the account on
that site — one record per account (`platform_progress`):

| Endpoint | Purpose |
|---|---|
| `GET /api/{site}/progress` | the account's record (revision 0 when empty) |
| `PUT /api/{site}/progress` | save `{ data, base_revision }`; 409 if another device saved since |
| `DELETE /api/{site}/progress` | reset |

The server accepts only the site's own key prefix, caps size, and uses a compare-and-set revision. The
client uploads a few seconds after changes settle and on tab hide, pulls every five minutes,
fast-forwards when only the account changed, and asks the learner when both changed — keeping a local
backup if they choose the account's copy. The four sites sync independently.

### Server data

| Table | Holds |
|---|---|
| `users` | accounts (with their site, or `all` for an administrator), roles, lockout state |
| `refresh_tokens` | hashed refresh tokens, rotation and revocation |
| `papers`, `answers`, `reveals` | Exam Hall sittings (graded server-side, AIGoPath accounts) |
| `platform_progress` | synced progress per account and site (an administrator keeps one record per site) |
| `audit_log` | administrative actions, sign-ins, lockouts, each filed under the site it concerns |

The schema is versioned with Alembic (`backend/alembic/`). Development and tests migrate at startup;
production runs `python backend/manage.py migrate`, which takes a verified backup first, and refuses to
start on an out-of-date schema. A database from before Alembic is adopted in place: `migrations.py`
applies the pre-Alembic steps (per-site accounts, then administrators to the academy-wide scope, after
copying a SQLite file to `backend/backups/`), and the baseline revision creates only the tables it
lacks. No migration drops or recreates a table. `backend/backup.py` takes, lists, prunes and restores
backups (`pg_dump` for PostgreSQL). `questions.json` (the exam bank with answers) never leaves the
server.

---

## Learning systems

### AIGoPath — Programming

- **8 learning tracks, 666 levels** (`src/AIGoPath/data/levels/`): step-through code execution,
  output prediction, terminal view, copy code, level search, unlocking, XP and badges
  (`legacy/lesson-engine.js`).
- **AI Tutor** (`legacy/chat-tutor.js`): a lesson-aware chat panel calling the Workers AI worker in
  `workers/ai-tutor/` (no API key in the app).
- **Reference libraries:** Python Fundamentals, Objects & Data Model, Python Libraries.
- **Bug Bounty:** 42 debugging exercises with CodeMirror and real Python (Pyodide worker).
- **Exam Hall:** 30-question papers drawn from a 300-question server-side bank.
- **Dashboard:** XP, per-track progress, badges, Bug Bounty and Exam Hall summary.
- **Accounts console** (`/programming/accounts`): AIGoPath's original admin console — results
  dashboard, users, activity — now listing every site's accounts and able to add one to any site.

### TurkishPath — Turkish

A1 → C1+ curriculum with 59 lessons, 4,880 vocabulary items, 1,201 sentences, 303 exercises, grammar,
alphabet, numbers, syllables and stress, conversations, Arabic connections and Arabic-origin words,
themes, spaced-repetition review, listening, speaking and pronunciation practice, favourites, global
search, Arabic and Kurdish Sorani translations, progress statistics, level unlocking, teacher tools, and
an accounts page for administrators (`src/shared/accounts/SiteAccountsPage.tsx`), which manages every
site's accounts.

### EnglishPath — English

A1 → C1+ course of 36 lessons, 756 words with British IPA and Arabic glosses, 59 grammar points
(each with its tables, examples and the mistakes Arabic speakers actually make), 287 exercises of
seven kinds, 104 irregular verbs grouped by pattern, the 44 sounds of English with a minimal-pair
trainer, graded reading texts, spaced-repetition review, and practice generated from the course
itself. Every word and sentence can be heard: EnglishPath ships no audio files and uses the
browser's own speech synthesis, with speech recognition for speaking practice where the browser
provides it (Chrome and Edge).

The curriculum is data (`src/EnglishPath/content/`), checked by `npm run english:validate`, which
refuses a lesson that teaches a word the word list does not contain, an answer index outside its
options, or a duplicated id.

### KurdishPath — Kurdish

Sorani alphabet (34 letters), a searchable 2,579-word dictionary with favourites and difficult words, 15
grammar topics and 12 number topics with 299 exercises, 37 listening activities, memory and timed games,
pronunciation through the KurdishTTS proxy with browser speech as fallback, a progress page, and an
accounts page for administrators.

---

## Graded examinations

TurkishPath, KurdishPath and EnglishPath each carry a formal examination at
every CEFR level. It is deliberately a different thing from AIGoPath's Exam
Hall, and the two do not share code: AIGoPath's is a practice hall (one live
paper, immediate feedback, a reveal that costs a point), this is an assessment
(a fixed paper, a deadline, a pass mark, no feedback until it is handed in).

### Where it lives

| | |
|---|---|
| `backend/app/exambank.py` | the draw, the public view of a question, marking |
| `backend/app/routers/exams.py` | `/api/{site}/exams/…` — the learner's routes |
| `backend/app/routers/examadmin.py` | `/api/{site}/admin/exams/…` — the banks |
| `backend/seed_exams.py` | loads generated banks into the database |
| `scripts/exams/` | the generator, the validator and the per-site builders |
| `src/shared/exams/` | the exam hall, the paper, the result, the bank console |

Three tables: `exam_questions` (the banks), `exam_attempts` (one sitting) and
`exam_responses` (one answer). They sit beside AIGoPath's `papers`/`answers`
rather than replacing them.

### Two randomisations, both server-side

A paper is built in two independent stages, from one per-attempt seed:

1. **Selection** — 40 distinct questions are chosen from the level's 300. The
   draw walks the bank in a random order and takes a question only if its
   (category, source) has not been used, so one word cannot supply four
   questions while a whole grammar topic supplies none.

   It deliberately does *not* give each category an equal share. An earlier
   version did, and it was unfair: EnglishPath's A1 bank holds 125 vocabulary
   questions but only 8 reading ones, so an equal share put every reading
   question — and nearly every usage question — on every paper. Seventeen of
   forty were effectively fixed and could simply be learned. Walking a
   shuffled bank makes each category appear in proportion to its real weight.
   Measured over 100 papers per level, mean overlap between two papers fell
   from 6.5–13.3 to 5.2–5.6, against a theoretical 5.33 for uniform sampling,
   and no question now appears in more than 27 papers in 100.
2. **Ordering** — the chosen 40 are then shuffled. This is a separate step on
   purpose. Shuffling alone would hand everyone the same forty in a different
   sequence; selecting alone would put an overlapping question at the same
   position for both candidates. Doing both means a question two learners share
   lands at unrelated positions for each.

The seed is stored on the attempt, so a disputed paper can be reconstructed
exactly. `secrets` rather than `random` seeds it: the number decides a graded
paper, so it must not be guessable from another attempt's.

Uniqueness within a paper is structural, not checked afterwards — the draw
accumulates into a set of ids, so a repeat cannot be produced.

### What the browser is not told

`exambank.public_question()` is the only function that turns a stored question
into wire data, and it drops `answer_index` and `explanation` unless the
attempt has been submitted. While a paper is open the browser holds the options
and nothing that identifies which is right, and `/answer` returns no
correctness. Marking happens in `exambank.mark()` from the bank, against the
question ids recorded on the attempt; the only thing taken from the client is
an option index.

The timer is enforced the same way. The browser counts down for display, but
`expires_at` is computed server-side when the attempt is created and is what
decides whether a submission is accepted.

### The banks

The banks are derived from the curricula the sites already teach, so a question
cannot contain a translation or an example sentence that the site's own content
validator has not already passed. Fourteen generators per site turn a word into
a meaning question, a production question, a gap-fill from its own example and
a pronunciation question — four questions that test different knowledge rather
than four wordings of one.

Distractor quality is where a derived bank usually fails, so it is explicit:
wrong answers are drawn from the same part of speech and level as the answer,
and any candidate whose meaning collides with the answer's is rejected. A
question that cannot find three good distractors is dropped rather than
shipped.

EnglishPath's upper levels carry few words by design (C1+ has 46), so its
Mastery bank leans on `scripts/exams/lib/english-advanced.mjs` — hand-written
items on idiom, marked grammar, collocation, register and implicature, which is
what C1+ actually is.

**KurdishPath's six levels are provisional.** It is the one site whose
curriculum has no CEFR ladder: its words carry only `difficulty` (beginner,
intermediate, advanced) and `topic`. `assignLevels()` maps beginner → A1/A2,
intermediate → B1/B2 and advanced → C1/C1+, dealing each band's words out topic
by topic so both levels of a band get a spread of subject matter. The result is
three genuine difficulty tiers presented as six levels. Across the bands the
order is sound (an audit of the assigned words gives "I / dog / book" at A1-A2
and "income / infection / to legislate" at C1-C1+); within a band it is
arbitrary, so A1 and A2 are the same difficulty on different words, as are
B1/B2 and C1/C1+. The mapping is deterministic, assigns all 2,579 words, and
confines no topic of 20+ words to a single level. It is not a CEFR
classification, the bank console says so, and `scripts/exams/lib/kurdish.mjs`
lists what editorial review would need to settle.

### A sat paper is a record

When a paper is handed in, `exambank.snapshot()` writes the questions exactly
as they were sat — prompt, passage, options, key and explanation — onto
`exam_attempts.paper`. A finished attempt is reviewed from that snapshot, and
its correct/incorrect breakdown comes from the `is_correct` flag stored at
marking, never from the live bank. Before this, the score was always safe but
the review was not: an editor reordering a question's options made a learner's
stored choice point at a different answer, and rewriting a prompt showed them a
question they never sat. Open papers still read the live bank, so a typo fixed
mid-paper reaches the learner. Attempts submitted before the column existed
(migration step 3) have an empty snapshot and fall back to the live read.

### Marking

`percentage` is `round(correct × 100 / size)` and is what the learner sees.
`passed` is decided on the exact ratio — `correct × 100 ≥ pass_mark × size` —
not on the rounded figure, because Python rounds halves to even and a score
genuinely below the mark could otherwise round up to it (119 of 200 is 59.5%,
which `round()` makes 60). At the defaults the two agree: 24 of 40 passes,
23 of 40 does not.

### Language of the exam

Each site speaks to its learners in its own language, in the interface and in
the question instructions. EnglishPath is English. TurkishPath and KurdishPath
are Arabic: `src/shared/exams/strings.ts` holds the interface in `en` and `ar`
(a plain record following TurkishPath's `{ ar, ku }` convention — the project
has no i18n library and two languages on one screen do not need one), and
`scripts/exams/lib/strings.mjs` holds the generated instructions. Only
instructions are translated; the Turkish, Kurdish and English being tested,
and the Arabic glosses, come from the curricula untouched. The validator fails
an Arabic-first bank that contains an English instruction.

Tested content is written in three scripts and two directions, so it is
isolated rather than left to the page: options and passages carry
`dir="auto"`, review options are wrapped in `<bdi>`, and a value quoted inside
an Arabic instruction is wrapped in Unicode isolates (FSI…PDI) inside Arabic
guillemets, so «Merdivenden indik.» keeps its full stop where it belongs.
Curly quotes are not used in Arabic text: they are not bidi-mirrored, so the
opening one lands where the closing one should be.

### Administration

`/{site}/exam-bank` is the banks, behind the same academy-wide administrator
gate as the accounts console — in the page guard as well as the API, because
the page shows answer keys. Questions are retired rather than deleted:
attempts already sat name their questions by id, so removing a row would leave
those papers unmarkable.

## Hosting migrated pages

AIGoPath and KurdishPath pages are plain DOM code. `src/shared/legacy/LegacyPage.tsx` hosts them inside
React: a fresh container per mount (async renderers never write into the next page), a lifecycle
(`lifecycle.ts`) that removes listeners, timers, observers and workers on route change, and link
routing for plain `<a href>` clicks.

For AIGoPath, each page script became a `mount…(root, context)` function (`legacy/index.js`) and each
HTML page's `<main>` a fragment (`legacy/fragments/`). The route supplies the fragment, the data (loaded
on demand), CodeMirror, the AIGoPath API client (whose legacy `/api/exam/…` and `/api/admin/…` paths it
maps onto `/api/programming/…`), the sign-in path and the lifecycle.

---

## Performance

- **Code splitting.** The home page loads the shell only. TurkishPath (curriculum ≈2.6 MB), KurdishPath
  and AIGoPath load when their routes are opened — and only for signed-in accounts of that site.
- **Content on demand.** Each AIGoPath track, reference library and exercise set is its own chunk; the
  2.8 MB libraries reference loads only on that page. Kurdish data files are fetched per page.
- **Build-time catalogs.** The home page shows course sizes from small generated JSON files.
- **Caching.** Hashed public assets are cached for a year; each site's chunks and data are
  `private, no-cache` and revalidate through the page guard; `index.html` revalidates.
- **Images.** AIGoPath's images were resized and recompressed (2.1 MB → 0.5 MB).

---

## Accessibility and responsive layout

- Semantic landmarks (`header`, `nav`, `main#os-main`, `aside`, `footer`), one page heading, a skip link,
  `lang` and `dir` per site (the document language follows the site; the English shell declares `en`).
- Visible focus styles; keyboard-operable menus, drawer (Escape closes, focus returns) and modals
  (focus trap).
- Focus moves to the page on navigation, announcing it to screen readers.
- `prefers-reduced-motion` disables animations and the theme transition.
- Layouts: desktop (sidebar), tablet (drawer), phone (drawer + tab bar); no horizontal page scroll
  (checked by the end-to-end suite and TurkishPath's responsive audit).

---

## Testing

| Suite | Command | Covers |
|---|---|---|
| Types | `npm run typecheck` | the whole web app |
| Lint | `npm run lint` | TypeScript, React hooks, migrated JS, scripts |
| API | `npm run test:api` | site separation, auth, rotation, exam integrity, admin per site, progress, page/chunk/data gating, SPA serving, migration |
| Content | `npm run test:content` | TurkishPath curriculum validation, vowel harmony, validator protection |
| End-to-end | `npm run test:e2e` | sign-in per site, separation, every sidebar page of all four sites, an EnglishPath lesson and its exercises, accounts consoles, My Learning, sync, theme, history, phones |
| TurkishPath audits | `npm run turkish:*` with `SMOKE_EMAIL`/`SMOKE_PASSWORD` | TurkishPath's original smoke, route, journey, responsive and QA checks |
| Portability | `npm run check:portability` | case-exact imports and other Windows → Linux issues |

More in [`documentation/TESTING.md`](documentation/TESTING.md).

---

## Deployment

- **One process:** `python backend/run.py` serves the API and `dist/`. Files that exist are served; other
  page URLs get `index.html`; missing files are real 404s; `/api/*` never falls through to the app.
- **Required in production:** `ALGOPATH_SECRET_KEY`, `ALGOPATH_ENV=production`, TLS in front with
  `ALGOPATH_COOKIE_SECURE=1`, a production ASGI setup, and Postgres for more than light use.
- **Accounts:** create the first administrator with `python backend/manage.py create-user --role admin`
  (or `copy-user`).
- **Do not deploy `dist/` to a static host alone:** the sites would lose their server-side gates and
  sign-in would not work.
- **Workers:** add the production origin to `workers/ai-tutor/worker.js` and
  `workers/kurdish-tts/tts-proxy.js`, then redeploy them with Wrangler.

See [`documentation/SECURITY.md`](documentation/SECURITY.md) for the deployment checklist.

---

## Adding a site

1. Add it to `src/shared/platforms.ts` (id, names, path, `loginPath`, `accountsPath`, language, copy) and
   give it identity tokens in `tokens.css` and `shell.css`, and a logo in `public/brand/`.
2. Add its id to `SITES` and a cookie name to `COOKIE_NAMES` in `backend/app/config.py`, its key prefix
   to `PLATFORM_PREFIXES` in `backend/app/routers/progress.py`, and its client to `SITE_CLIENTS` and
   `AuthProvider`.
3. Create `src/<site>/<Site>App.tsx` using `PlatformLayout` and `SidebarNav`, with an `accounts` route,
   and add a lazy route wrapped in `<RequireSite>` plus its sign-in route in `src/app/App.tsx`.
4. Add a chunk rule in `vite.config.ts` and any private data folders to `PRIVATE_FILES` in the page guard.
5. If it brings global CSS, add a scoping rule in `postcss.config.js`.
6. Create its first administrator with `manage.py`, and add its pages to the end-to-end suite.
