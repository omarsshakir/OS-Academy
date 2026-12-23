# OS Academy

An open learning platform. Every course, module, lesson, exercise, level and examination is open
to everyone who visits: there is **no account, no sign-in, no enrolment, no administrator and
nothing to pay**. A visitor opens a course and starts learning.

Four learning areas live in one application: **Technology** (Python, AI, cybersecurity, data
analysis, application and interface development), **Turkish**, **English** and **Kurdish**
(Sorani), with explanations in English, Arabic and Kurdish.

OS Academy is a **static website**, published on GitHub Pages. There is no server, no database
and no backend of any kind: lessons, progress and examinations all run in the visitor's browser.

Licensed under the [MIT License](LICENSE).

**Contents**: [How it works](#how-it-works) · [Requirements](#requirements) ·
[Quick start](#quick-start) · [Examinations](#examinations) ·
[Progress](#progress-is-kept-in-the-browser) · [Optional services](#optional-services) ·
[Testing](#testing) · [Publishing on GitHub Pages](#publishing-on-github-pages) ·
[Privacy](#privacy) · [Limitations](#limitations) · [What was removed](#what-was-removed) ·
[Contributing](#contributing)

---

## How it works

```
        GitHub Pages: static files only (HTML, JavaScript, CSS, images, JSON)
                                   |
                 browser (React 18 + TypeScript + Vite)
     lessons · exercises · examinations, drawn, timed and marked here
              progress and results in this browser (localStorage)
```

- **Everything is in the site.** Every course's content is part of the build; a page needs no
  request to anything but the site's own files.
- **Examinations run in the browser.** A language examination's bank is a file of the site,
  downloaded when a level is sat; the paper is drawn, timed and marked by
  [src/shared/exams/engine.ts](src/shared/exams/engine.ts). The Exam Hall works the same way
  ([src/AIGoPath/exam/hall.ts](src/AIGoPath/exam/hall.ts)).
- **Progress belongs to the browser.** It is written to the visitor's own browser storage and
  goes nowhere else.

The site is served from the repository's sub-path, `/OS-Academy/`. A page opened directly or
refreshed (for example `/OS-Academy/courses/learn-turkish`) works because the build includes a
copy of the app as `404.html`, which GitHub Pages serves for any address without a file.

## Requirements

| | |
|---|---|
| Node.js | 22.12+ (24 LTS recommended) |
| Chrome or Chromium | only for the end-to-end suite |

Nothing else: no Python, no database, no web server.

## Quick start

```bash
npm install
npm run dev          # development, with hot reload, at http://localhost:5173
```

To see the site exactly as it will be published:

```bash
npm run build        # dist/, built for /OS-Academy/
npm run preview      # http://localhost:4173/OS-Academy/
```

On Windows, `start-os-academy.bat` does both: it installs what is missing, builds the site the
first time and opens the preview.

`npm run dev` and `npm run build` first write two kinds of generated files, both from the
repository's own content:

- the course catalogues (`src/generated/*-catalog.json`, kept in git);
- the language examination banks (`src/generated/exam-banks/`, **not** kept in git). The generator,
  [scripts/exams/generate-banks.mjs](scripts/exams/generate-banks.mjs), is deterministic: it builds
  the same 1,800 questions per language from the curricula every time. Run
  `npm run exams:generate` after changing a curriculum.

## Examinations

| | |
|---|---|
| Language examinations (Turkish, English, Kurdish) | 300 questions per level, six levels (A1–C1+) |
| A language paper | 40 questions per attempt, 45 minutes, passed at 60% |
| The Exam Hall (Technology) | up to 30 questions per paper (8 beginner, 11 intermediate, 11 advanced), easy to hard |

The rules are the ones the examinations always had, now kept by the browser:

- choosing a paper's questions and ordering them are two separate random stages, spread over the
  bank's topics and sources, so no two papers are the same paper in another order;
- a language paper's answers and explanations are shown only once it is handed in; an Exam Hall
  question's once it is answered, and it can be answered only once;
- the clock runs on the wall clock from the start, so closing the tab does not stop it. When the
  time is up the paper is handed in; a paper found past its time (plus 30 seconds' grace) is closed
  and marked on what was answered in time;
- one paper is open per course at a time: starting again resumes it;
- 60% passes, decided on the exact ratio; handing a paper in twice returns the first result.

**These are practice examinations.** A static site cannot keep answers secret: each level's bank,
answers included, is a file of the site, and the paper being sat is in the browser's own storage.
The interface never shows an answer early, but anyone who reads the site's files can find them,
and anyone who edits their browser's storage can change their own results. The pages say so. A
result is a measure of where a learner stands, not a certificate, and nothing here should be used
where cheating matters.

### The Exam Hall bank

The Exam Hall is built with the **public ten-question sample**,
[src/AIGoPath/exam/questions.sample.json](src/AIGoPath/exam/questions.sample.json), so its papers
have ten questions. The academy's full 300-question bank is not in this repository and is not
published.

A build can use another bank, but **every bank a build uses is published with the site, answers
and explanations included**:

```bash
EXAM_HALL_BANK=path/to/questions.json npm run build     # publishes that bank
```

Do this only with a bank that is meant to be public. The Pages workflow never does it.

## Progress is kept in the browser

Completed lessons, exercise results, favourites, review cards, achievements, streaks, examination
papers and results are kept in the visitor's own browser (`localStorage`). They are **not
synchronised**: another browser or another device starts fresh, and clearing the browser's data
clears the progress. Progress survives reloads and closing the browser. My Learning and Settings
say so, and Settings can reset one learning area at a time or forget the browser's examination
history.

On `github.io`, the browser keeps one storage for the whole `<owner>.github.io` address, which
every project site of that owner shares. Another project site of the same owner could read it;
nothing in it is personal.

## Optional services

Two features use a Cloudflare Worker outside this repository, and both are **off** unless a build
is given their address:

| Build setting | What it turns on |
|---|---|
| `VITE_TUTOR_URL` | the AI tutor on lesson pages |
| `VITE_KURDISH_TTS_URL` | spoken Kurdish (otherwise the Kurdish course uses the browser's own speech, where it has one) |

Each must be an `https://` address, and the Worker must allow the site's origin
(`https://<owner>.github.io`) in its `ALLOWED_ORIGIN` setting. For the Pages workflow, set them as
repository **variables** (Settings > Secrets and variables > Actions > Variables):
`OS_ACADEMY_TUTOR_URL` and `OS_ACADEMY_KURDISH_TTS_URL`. Their source is kept outside this
repository and deployed separately.

## Testing

```bash
npm run typecheck            # TypeScript
npm run lint                 # ESLint
npm run check:portability    # file names and imports that would break on Linux
npm test                     # the examination rules, and every course's content
npm run build                # dist/
npm run check:publish        # nothing in dist/ that must not be public
npm run test:e2e             # the built site in Chrome, served as GitHub Pages serves it
```

- `npm test` runs [scripts/exams/engine-test.mjs](scripts/exams/engine-test.mjs) (drawing, timing,
  marking, the pass mark, resuming, expiry, the Exam Hall's bands and one-answer rule, and the shape
  of the Exam Hall bank) and the content validators of every course and examination bank.
- `npm run check:publish` ([scripts/pages/publish-check.mjs](scripts/pages/publish-check.mjs))
  fails on `.env` files, databases, Python sources, source maps, keys, credentials, personal e-mail
  addresses, analytics or tracking loaders, requests to a server API, and, when the private Exam
  Hall bank is on the machine, any passage of it. It prints counts and file names only.
- `npm run test:e2e` ([scripts/e2e/os-academy-e2e.mjs](scripts/e2e/os-academy-e2e.mjs)) serves
  `dist/` under `/OS-Academy/` with GitHub Pages' rules and drives Chrome through every course,
  lesson and sidebar page, every examination level sat to a graded result, the clock running out,
  the Exam Hall, progress after a reload and after the browser is closed and reopened, addresses
  opened directly and refreshed, the removed account pages, and phone and tablet layouts. It fails
  on any request for `/api/`, any missing file, any console error and any host other than Google
  Fonts and the Pyodide CDN, which it answers itself rather than letting through.
  `E2E_PYODIDE=1` loads the real Pyodide instead.

## Publishing on GitHub Pages

[.github/workflows/pages.yml](.github/workflows/pages.yml) runs on every push to `main`: it
installs, lints, type-checks, runs `npm test`, builds for the repository's sub-path, runs
`npm run check:publish` and the end-to-end suite against that build, and only then deploys
`dist/`. A pull request runs the same checks without deploying
([.github/workflows/ci.yml](.github/workflows/ci.yml)).

One-time setup, in the repository on GitHub: **Settings > Pages > Build and deployment > Source:
GitHub Actions**. The site is then at `https://<owner>.github.io/OS-Academy/`.

With a custom domain the site is at the domain's root; the workflow passes Pages' own base path to
the build (`OS_ACADEMY_BASE`), so nothing else changes.

## Privacy

- No account, no cookies, no analytics, no tracking scripts.
- Progress stays in the visitor's browser and is sent nowhere.
- The pages load two things from other hosts: the fonts from **Google Fonts**
  (`fonts.googleapis.com`, `fonts.gstatic.com`), and, only when a visitor runs Python in the
  debugging exercises or the Exam Hall, **Pyodide** from `cdn.jsdelivr.net` (or `unpkg.com`). Those
  hosts see the visitor's address, as any web host does. The optional services above, when turned
  on, receive what the visitor sends them.

## Limitations

- **Examinations are practice, not proof** (see [Examinations](#examinations)): their answers are
  public files, and a visitor can change their own stored results.
- **Progress does not follow a learner** to another browser or device, and is lost if the
  browser's data is cleared.
- **The Exam Hall has ten questions** unless a build is deliberately given a larger, public bank.
- **Deep addresses are answered with HTTP status 404** by GitHub Pages (from `404.html`). Visitors
  see the page as normal, but search engines will not index those addresses.
- Running Python needs the Pyodide CDN to be reachable.

## What was removed

OS Academy used to be a private platform, then a site with a FastAPI examination server. Both are
gone, and nothing replaces them:

- **Accounts, access control, administration and commerce**: registration, sign-in, passwords,
  sessions, enrolments, locked lessons, the administrator console, and the product, payment and
  instalment tables.
- **The server**: the FastAPI application, its database, migrations, configuration, rate limits,
  health checks, backups, the server-side answer keys, the deployment files (nginx, systemd) and
  the load tests. Examinations are now drawn, timed and marked in the browser.
- **The anonymous learner key** the server used to tell browsers apart; a browser's papers are
  simply its own.

The recommended order of lessons and levels, the "continue where you left off" guidance, the
achievements and the learning tools are all still there, as guidance rather than gates. TurkishPath's
teacher tools (**Öğretmen Araçları**, at `/turkish/teacher`) remain as a local authoring and review
tool that works in the visitor's own browser and controls no access.

## Contributing

Issues and pull requests are welcome. Before opening one:

```bash
npm run typecheck && npm run lint && npm test && npm run build && npm run check:publish && npm run test:e2e
```

Never commit a `.env` file, a database, a private question bank, or anything else holding
credentials or answer keys. `.gitignore` already excludes them, including the generated
`src/generated/exam-banks/` and everything under the retired `backend/` folder. Remember that
every file of the build is public.
