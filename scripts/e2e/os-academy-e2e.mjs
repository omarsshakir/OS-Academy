/**
 * OS Academy end-to-end suite: the academy as a visitor sees it.
 *
 *   npm run build
 *   npm run test:e2e
 *
 * OS Academy has no accounts. Every course, lesson, level and examination is
 * open to every visitor, progress is kept in the visitor's own browser, and
 * the server draws, times and grades the examinations. This starts the real
 * server (backend/run.py) on a throwaway database, serves the built app from
 * dist/, and drives Chrome as a new visitor through:
 *
 *   - the home page, the catalogue and every course page, with nothing that
 *     asks for an account;
 *   - every one of the technology course's lessons (all 13 tracks), every
 *     Turkish and English lesson, every Kurdish topic, and every page in each
 *     course's sidebar;
 *   - every language examination level, sat from start to result (a set
 *     number of answers right, so the grading is checked, not just shown),
 *     and the Exam Hall paper through its API;
 *   - the answers staying on the server until a paper is submitted, and one
 *     browser never seeing another's paper;
 *   - the removed account and administration pages and API answering "not
 *     found", and no link anywhere pointing at them;
 *   - My Learning and Settings, which say progress is kept in this browser
 *     only, and a second browser that starts fresh;
 *   - phone layouts.
 *
 * The examination banks here are synthetic, made for this run: the answer is
 * always the option that says "correct". The real banks are never read.
 *
 * A test fails on an uncaught exception, a console error or a failed request
 * from the academy's own origin. Third-party hosts (fonts, the AI Tutor and
 * Kurdish text-to-speech workers, the Pyodide CDN) are allowed to fail.
 *
 * Environment:
 *   CHROME_PATH     browser to use (found automatically otherwise)
 *   PYTHON          Python interpreter (default: python on Windows, python3 elsewhere)
 *   E2E_PORT        server port (default 8765)
 *   E2E_PYODIDE=1   also start the in-browser Python engine in Bug Bounty and
 *                   the Exam Hall (downloads about 7 MB from the Pyodide CDN)
 *   E2E_HEADFUL=1   show the browser window
 *
 * Failure screenshots, results.json and the server log go to test-results/e2e/.
 */
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { findChrome } from '../lib/chrome.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const PORT = Number(process.env.E2E_PORT ?? 8765);
const BASE = `http://127.0.0.1:${PORT}`;
const PYTHON = process.env.PYTHON ?? (process.platform === 'win32' ? 'python' : 'python3');
const OUT = path.join(ROOT, 'test-results', 'e2e');
const SITES = ['programming', 'turkish', 'kurdish', 'english'];
const EXAM_SITES = ['turkish', 'kurdish', 'english'];
const EXAM_LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'c1plus'];
const LEARNER_KEY = 'os-academy:learner';
// Learners see public names; the original product names stay internal.
const INTERNAL_NAMES = /AIGoPath|TurkishPath|KurdishPath|EnglishPath/;
// What each area shows for an address it does not have.
const NOT_FOUND = {
  academy: 'Page not found',
  programming: 'This page does not exist',
  turkish: 'Sayfa bulunamadı',
  english: 'That page is not here',
  kurdish: 'الصفحة غير موجودة',
};
// Wording that would mean an account, a sign-in or a lock is still asked for.
// The academy's own pages and every page's chrome (header, sidebar, menus,
// footer) are held to it. A course's lessons are not: they teach these words
// (the security course builds login systems, an English lesson says "the door
// is locked"), so a lesson page is checked for lock markers instead.
const ACCOUNT_TEXT = /\b(?:sign in|log in|log ?out|sign out|sign up|create (?:an |your )?account|your account|forgot(?:ten)? (?:your )?password|reset (?:your )?password|administrator|admin console|request access|enrolled|enrol+ now|assigned (?:to you|by)|locked)\b/i;
// Saying that nothing is locked is the point; the catalogue names the
// security course's own subjects.
const NEGATED_LOCK = /\b(?:nothing|none|no|not|never|without)\b[^.\n]{0,40}?\blocked\b/gi;
const CURRICULUM = ['login and session systems', 'login systems'];
const CHROME = 'header, footer, aside.os-sidebar, .os-tabbar';
const LOCK_MARKERS = '#os-main .is-locked, #os-main [data-locked="true"], #os-main svg.lucide-lock';
// Addresses that belonged to accounts and administration, and must not exist.
const OBSOLETE_HREF = /\/(?:login|logout|register|signup|sign-in|profile|security|admin|accounts|exam-bank|forgot-password|reset-password|verify-email|setup)(?:[/?#.]|$)/;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

if (!fs.existsSync(path.join(ROOT, 'dist', 'index.html'))) {
  console.error('dist/ is missing. Run `npm run build` first.');
  process.exit(1);
}
if (fs.existsSync(path.join(ROOT, 'dist', '404.html'))) {
  console.error('dist/ is the GitHub Pages showcase. Run `npm run build` for the full platform first.');
  process.exit(1);
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const readJson = (file) => JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
const PROGRAMMING = readJson('src/generated/programming-catalog.json');
const TURKISH = readJson('src/generated/turkish-catalog.json');
const ENGLISH = readJson('src/generated/english-catalog.json');
const KURDISH = readJson('src/generated/kurdish-catalog.json');

/* ------------------------------------------------------------------------ */
/* Server, on a throwaway database with synthetic banks                      */
/* ------------------------------------------------------------------------ */

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'os-academy-e2e-'));

// The Exam Hall bank: 20 questions in each band, more than a 30-question
// paper needs. The answer is always option 0, which says so.
const HALL_BANK = path.join(TMP, 'questions.json');
const hall = [];
for (const band of ['Beginner', 'Intermediate', 'Advanced']) {
  for (let n = 1; n <= 20; n += 1) {
    const id = hall.length + 1;
    hall.push({
      id, title: `E2E ${band} ${n}`, difficulty: band, concepts: ['__init__'],
      description: 'A question made for this run.', code: `print(${id})`,
      question: `What does question ${id} print?`, type: 'mcq', codeOptions: false,
      options: ['correct', 'wrong a', 'wrong b', 'wrong c'], answer: 0,
      explanation: `E2E-WHY-HALL-${id}`,
    });
  }
}
fs.writeFileSync(HALL_BANK, JSON.stringify(hall));

const serverEnv = {
  ...process.env,
  ALGOPATH_DATABASE_URL: `sqlite:///${TMP.replace(/\\/g, '/')}/e2e.db`,
  ALGOPATH_ENV: 'development',
  ALGOPATH_HOST: '127.0.0.1',
  ALGOPATH_SERVE_STATIC: '1',
  ALGOPATH_STATIC_ROOT: path.join(ROOT, 'dist'),
  ALGOPATH_QUESTIONS: HALL_BANK,
  // The developer's own backend/.env stays out of the run.
  ALGOPATH_DOTENV: '0',
  PYTHONUNBUFFERED: '1',
};

// The language banks: 60 questions per level, enough to draw a 40-question
// paper (the real banks hold 300). The answer is always the option that
// begins "correct", and every explanation is marked, so a leak is visible.
const SEED = `
import os, sys
sys.path.insert(0, os.getcwd())
from backend.app.database import SessionLocal, migrate
migrate(backup=False)
from backend.app.models import ExamQuestion
db = SessionLocal()
for site, prefix in (("turkish", "TR"), ("kurdish", "KU"), ("english", "EN")):
    for level in ("a1", "a2", "b1", "b2", "c1", "c1plus"):
        code = level.upper().replace("PLUS", "P")
        for n in range(1, 61):
            db.add(ExamQuestion(
                site=site, qid=f"{prefix}-{code}-{n:03d}", level=level,
                kind="meaning", category=["vocabulary", "grammar", "reading"][n % 3],
                prompt=f"E2E {site} {level} question {n}?", passage="",
                options=[f"correct {n}", f"wrong {n} a", f"wrong {n} b", f"wrong {n} c"],
                answer_index=0, explanation=f"E2E-WHY-{prefix}-{code}-{n}",
                source=f"seed:{n % 12}",
            ))
db.commit()
`;

const seeded = spawnSync(PYTHON, ['-c', SEED], { cwd: ROOT, env: serverEnv, encoding: 'utf8' });
if (seeded.status !== 0) {
  console.error(`Could not prepare the test database with ${PYTHON}:\n${seeded.stderr || seeded.error}`);
  process.exit(1);
}

const serverLog = fs.openSync(path.join(OUT, 'server.log'), 'w');
const server = spawn(PYTHON, ['backend/run.py', '--port', String(PORT)], {
  cwd: ROOT, env: serverEnv, stdio: ['ignore', serverLog, serverLog],
});

async function waitForServer() {
  for (let attempt = 0; attempt < 120; attempt += 1) {
    try {
      const response = await fetch(`${BASE}/api/health`);
      if (response.ok) return;
    } catch { /* not listening yet */ }
    if (server.exitCode !== null) break;
    await sleep(500);
  }
  throw new Error(`The server did not start; see ${path.join(OUT, 'server.log')}`);
}

/* ------------------------------------------------------------------------ */
/* Harness                                                                   */
/* ------------------------------------------------------------------------ */

const results = [];
let lastPage = null;

function expect(condition, message) {
  if (!condition) throw new Error(message);
}

async function test(name, fn) {
  const started = Date.now();
  try {
    await fn();
    results.push({ name, ok: true, ms: Date.now() - started });
    console.log(`  ✓ ${name}`);
  } catch (error) {
    results.push({ name, ok: false, ms: Date.now() - started, error: error.message });
    console.log(`  ✗ ${name}\n      ${error.message.split('\n').join('\n      ')}`);
    if (lastPage && !lastPage.isClosed()) {
      const file = name.replace(/[^a-z0-9]+/gi, '-').toLowerCase().slice(0, 80);
      await lastPage.screenshot({ path: path.join(OUT, `${file}.png`) }).catch(() => undefined);
    }
  }
}

const ownOrigin = (url) => url.startsWith(BASE);
const THIRD_PARTY_NOISE = /workers\.dev|fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/;

async function newPage(context, { mobile = false } = {}) {
  const page = await context.newPage();
  await page.setViewport(mobile
    ? { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }
    : { width: 1440, height: 900 });
  page.problems = [];
  page.on('pageerror', (error) => page.problems.push(`uncaught: ${error.message ?? error}`));
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    const url = message.location()?.url ?? '';
    const text = message.text();
    // A Content-Security-Policy refusal is always a failure, whichever host it
    // names: it means the policy blocks something a page really uses.
    if (/Content Security Policy/i.test(text)) {
      page.problems.push(`CSP: ${text.slice(0, 300)}`);
      return;
    }
    if (THIRD_PARTY_NOISE.test(text) || THIRD_PARTY_NOISE.test(url)) return;
    if (/Failed to load resource/.test(text) && url && !ownOrigin(url)) return;
    // A deliberate 404 (an attempt that is not this browser's) is checked by
    // the test that asks for it, through page.expected404.
    if (/Failed to load resource/.test(text) && page.expected404?.test(url)) return;
    page.problems.push(`console: ${text.slice(0, 240)}${url ? ` (${url})` : ''}`);
  });
  page.on('requestfailed', (request) => {
    const url = request.url();
    const reason = request.failure()?.errorText ?? '';
    if (!ownOrigin(url) || reason.includes('ERR_ABORTED')) return;
    page.problems.push(`request failed: ${reason} ${url}`);
  });
  page.on('response', (response) => {
    const url = response.url();
    if (!ownOrigin(url) || response.status() < 400) return;
    if (response.status() === 404 && page.expected404?.test(url)) return;
    page.problems.push(`HTTP ${response.status()} ${url}`);
  });
  lastPage = page;
  return page;
}

function assertClean(page, where) {
  const problems = [...new Set(page.problems)];
  page.problems.length = 0;
  expect(problems.length === 0, `${where}:\n${problems.join('\n')}`);
}

/** Opens a page and waits for the application to draw its main content. */
async function open(page, url, { heading = true } = {}) {
  lastPage = page;
  await page.goto(`${BASE}${url}`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('#os-main', { timeout: 30000 });
  if (heading) {
    // KurdishPath's legacy pages and its not-found page head with h2.
    await page.waitForFunction(
      () => (document.querySelector('#os-main h1, #os-main h2, h1')?.textContent ?? '').trim().length > 0,
      { timeout: 30000 },
    );
  }
  await sleep(200);
}

const state = (page) => page.evaluate(() => ({
  path: location.pathname + location.search,
  pathname: location.pathname,
  h1: (document.querySelector('#os-main h1, h1')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
  heading: (document.querySelector('#os-main h1, #os-main h2, h1')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
  errorState: Boolean(document.querySelector('.os-state--error')),
  // The layout viewport, not window.innerWidth: on a phone Chrome widens
  // innerWidth to whatever the page demands, which hides the overflow.
  overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  text: document.body.innerText,
}));

function accountWording(text) {
  const visible = CURRICULUM.reduce((rest, phrase) => rest.split(phrase).join(' '), text)
    .replace(NEGATED_LOCK, ' ');
  return visible.split('\n').map((line) => line.trim()).filter((line) => ACCOUNT_TEXT.test(line));
}

const isCoursePage = (href) => SITES.some((site) => href === `/${site}` || href.startsWith(`/${site}/`));

/**
 * What on the page still asks for an account or shows a lock. An academy
 * page is read whole; a course page by its chrome, plus any lock marker in
 * its content.
 */
async function accessProblems(page, href) {
  const found = await page.evaluate((chrome, markers) => ({
    chrome: [...document.querySelectorAll(chrome)].map((el) => el.innerText).join('\n'),
    all: document.body.innerText,
    locks: document.querySelectorAll(markers).length,
  }), CHROME, LOCK_MARKERS);
  const problems = accountWording(isCoursePage(href) ? found.chrome : found.all);
  if (found.locks) problems.push(`${found.locks} lock marker(s) in the page`);
  return problems;
}

const notFoundIn = (text) => Object.values(NOT_FOUND).some((marker) => text.includes(marker));

/** Every link on the page, as written (relative to the site). */
const linksOn = (page, selector = 'a[href]') => page.$$eval(selector, (links) => [
  ...new Set(links.map((a) => a.getAttribute('href')).filter(Boolean)),
]);

const sidebarLinks = (page) => linksOn(page, 'aside.os-sidebar a[href]');

/** Visits every link and reports all the pages that failed, not just the first. */
async function visitAll(page, links, { rtl = false } = {}) {
  const failures = [];
  for (const href of links) {
    try {
      await open(page, href);
      const now = await state(page);
      const wanted = href.split(/[?#]/)[0];
      if (!now.pathname.startsWith(wanted)) failures.push(`${href}: ended up at ${now.pathname}`);
      if (now.errorState) failures.push(`${href}: shows an error state`);
      if (!now.heading) failures.push(`${href}: no heading`);
      if (notFoundIn(now.text)) failures.push(`${href}: is "not found"`);
      const access = await accessProblems(page, href);
      if (access.length) failures.push(`${href}: ${access[0]}`);
      if (rtl) {
        const dir = await page.evaluate(() => document.querySelector('.os-platform')?.getAttribute('dir'));
        if (dir !== 'rtl') failures.push(`${href}: not right-to-left (dir=${dir})`);
      }
      const problems = [...new Set(page.problems)];
      page.problems.length = 0;
      if (problems.length) failures.push(`${href}: ${problems.join(' | ')}`);
    } catch (error) {
      failures.push(`${href}: ${error.message.split('\n')[0]}`);
      page.problems.length = 0;
    }
  }
  expect(failures.length === 0, failures.join('\n'));
}

/** Goes to an address and reports where the browser ended up. */
async function landing(page, url) {
  await page.goto(`${BASE}${url}`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('#os-main', { timeout: 30000 });
  await sleep(400);
  return page.evaluate(() => location.pathname);
}

/** A request to the API from inside the page, with this browser's learner key. */
const api = (page, url, { method = 'GET', body } = {}) => page.evaluate(async (url, method, body, storageKey) => {
  let key = localStorage.getItem(storageKey);
  if (!key) {
    // The same shape learner.ts makes: 32 random bytes, base64url.
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    key = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    localStorage.setItem(storageKey, key);
  }
  const response = await fetch(url, {
    method,
    headers: { 'X-OS-Learner': key, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'omit',
  });
  const text = await response.text();
  return { status: response.status, text, cookie: response.headers.get('set-cookie') };
}, url, method, body ?? null, LEARNER_KEY);

/**
 * Sits one level: starts it from the hall, answers 30 of 40 questions with
 * the right option and 10 with a wrong one, checks that no answer reached the
 * browser before submission, submits through the confirmation, and checks
 * the graded result and its review. Returns the attempt's id.
 */
async function sitExam(page, site, index, level) {
  await open(page, `/${site}/exams`);
  await page.waitForSelector('.os-exam-level', { timeout: 30000 });
  await page.evaluate((index) => {
    const button = document.querySelectorAll('.os-exam-level')[index]?.querySelector('.os-exam-level__foot button');
    if (!button) throw new Error(`no level ${index}`);
    if (button.disabled) throw new Error(`the level cannot be started: ${button.title || button.textContent}`);
    button.click();
  }, index);
  await page.waitForFunction((site) => new RegExp(`^/${site}/exams/\\d+$`).test(location.pathname),
    { timeout: 30000 }, site);
  await page.waitForSelector('.os-exam-pip', { timeout: 30000 });
  const attempt = Number(new URL(page.url()).pathname.split('/').pop());

  const sitting = JSON.parse((await api(page, `/api/${site}/exams/attempt/${attempt}`)).text);
  expect(sitting.level === level, `started ${sitting.level}, not ${level}`);
  expect(sitting.size === 40 && sitting.questions.length === 40, `the paper has ${sitting.questions.length} questions`);
  expect(sitting.seconds_left > 0 && sitting.time_limit_s > 0, 'the paper is not timed');
  expect(sitting.questions.every((q) => q.answer_index == null && !q.explanation),
    'the answers reached the browser before submission');
  const html = await page.evaluate(() => document.documentElement.innerHTML);
  expect(!html.includes('E2E-WHY'), 'an explanation is in the page before submission');

  const pips = await page.$$eval('.os-exam-pip', (items) => items.length);
  expect(pips === 40, `the palette has ${pips} questions`);
  for (let i = 0; i < 40; i += 1) {
    await page.evaluate((i) => document.querySelectorAll('.os-exam-pip')[i].click(), i);
    await page.waitForFunction(
      (i) => document.querySelectorAll('.os-exam-pip')[i]?.classList.contains('os-exam-pip--current'),
      { timeout: 10000 }, i,
    );
    await page.evaluate((right) => {
      const options = [...document.querySelectorAll('.os-exam-option')];
      const pick = options.find((option) => option.textContent.includes(right ? 'correct' : 'wrong'));
      pick.click();
    }, i < 30);
    await page.waitForFunction((n) => document.querySelectorAll('.os-exam-pip--done').length >= n,
      { timeout: 10000 }, i + 1);
  }

  await page.evaluate(() => {
    const submit = [...document.querySelectorAll('button.os-btn--platform.os-btn--sm')]
      .find((button) => ['Submit', 'تسليم', 'Gönder', 'Teslim et'].includes(button.textContent.trim()));
    if (!submit) throw new Error('no Submit button');
    submit.click();
  });
  await page.waitForSelector('.os-modal .os-btn--platform', { timeout: 10000 });
  await page.click('.os-modal .os-btn--platform');
  await page.waitForSelector('.os-exam-verdict', { timeout: 30000 });
  const result = await page.evaluate(() => ({
    score: document.querySelector('.os-exam-score__value')?.textContent.trim(),
    reviewed: document.querySelectorAll('.os-exam-review__item').length,
    right: document.querySelectorAll('.os-exam-review .os-exam-option--right').length,
    wrong: document.querySelectorAll('.os-exam-review .os-exam-option--wrong').length,
    why: [...document.querySelectorAll('.os-exam-why')].filter((p) => p.textContent.includes('E2E-WHY')).length,
  }));
  expect(result.score === '30', `scored ${result.score}, expected 30 of 40`);
  expect(result.reviewed === 40 && result.right === 40, `the review shows ${result.reviewed} questions, ${result.right} answers`);
  expect(result.wrong === 10, `the review marks ${result.wrong} wrong answers, expected 10`);
  expect(result.why === 40, `the review explains ${result.why} of 40 questions`);

  const graded = JSON.parse((await api(page, `/api/${site}/exams/attempt/${attempt}`)).text);
  expect(graded.status === 'submitted' && graded.correct === 30 && graded.percentage === 75 && graded.passed,
    `the server graded ${graded.status}, ${graded.correct} right, ${graded.percentage}%`);
  // Submitting again changes nothing.
  const again = await api(page, `/api/${site}/exams/attempt/${attempt}/submit`, { method: 'POST', body: {} });
  const regraded = JSON.parse(again.text);
  expect(again.status === 200 && regraded.correct === 30, `a second submission answered ${again.status}`);
  return attempt;
}

/* ------------------------------------------------------------------------ */
/* The suite                                                                 */
/* ------------------------------------------------------------------------ */

let browser;
try {
  await waitForServer();
  browser = await puppeteer.launch({
    executablePath: findChrome(),
    headless: !process.env.E2E_HEADFUL,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
  });
  console.log(`\n  OS Academy end-to-end — ${BASE}\n`);

  const visitorContext = await browser.createBrowserContext();
  const visitor = await newPage(visitorContext);

  /* ------------------------------------------------------ a new visitor */
  await test('a new visitor opens the academy with nothing to sign in to', async () => {
    await open(visitor, '/');
    const now = await state(visitor);
    expect(now.pathname === '/', `the home page went to ${now.pathname}`);
    expect(now.h1 === 'Learn skills that build your future', `the hero heading was "${now.h1}"`);
    const wording = accountWording(now.text);
    expect(wording.length === 0, `the home page asks for an account: ${wording.join(' | ')}`);
    expect(!INTERNAL_NAMES.test(now.text), 'the home page shows an internal product name');
    const header = await linksOn(visitor, 'header a[href]');
    expect(header.includes('/courses'), 'the header has no link to the courses');
    expect(header.includes('/learning'), 'the header has no link to My Learning');
    const cookies = await visitor.cookies();
    expect(cookies.length === 0, `the academy set cookies: ${cookies.map((c) => c.name).join(', ')}`);
    assertClean(visitor, 'home page');
  });

  await test('the catalogue lists every course, every one of them open', async () => {
    await open(visitor, '/courses');
    await visitor.waitForSelector('.ac-card', { timeout: 30000 });
    const now = await state(visitor);
    expect(now.h1 === 'Explore our courses', `the heading was "${now.h1}"`);
    const cards = await visitor.$$eval('.ac-card', (items) => items.length);
    expect(cards >= 10, `only ${cards} course cards`);
    const wording = accountWording(now.text);
    expect(wording.length === 0, `the catalogue asks for an account: ${wording.join(' | ')}`);
    assertClean(visitor, 'catalogue');
  });

  await test('every course page starts the course, with no sign-in or enrolment', async () => {
    await open(visitor, '/courses');
    await visitor.waitForSelector('.ac-card__link', { timeout: 30000 });
    const courses = await linksOn(visitor, '.ac-card__link');
    expect(courses.length >= 10, `only ${courses.length} course links`);
    const failures = [];
    let opened = 0;
    let upcoming = 0;
    for (const href of courses) {
      await open(visitor, href);
      const now = await state(visitor);
      const wording = accountWording(now.text);
      if (wording.length) failures.push(`${href}: ${wording[0]}`);
      // A course being prepared says so and offers the ones that are taught.
      if (!(await visitor.$('.ac-start'))) {
        if (now.text.includes('Coming soon')) upcoming += 1;
        else failures.push(`${href}: no way to start it, and not marked as coming soon`);
        continue;
      }
      const panel = await visitor.$eval('.ac-start', (aside) => ({
        terms: aside.querySelector('.ac-start__terms')?.textContent ?? '',
        start: [...aside.querySelectorAll('.ac-start__actions a')].map((a) => a.getAttribute('href')),
        disabled: Boolean(aside.querySelector('.ac-start__actions button[disabled]')),
      }));
      if (panel.terms.includes('Open to everyone')) {
        opened += 1;
        const entry = panel.start[0] ?? '';
        if (!SITES.some((site) => entry === `/${site}` || entry.startsWith(`/${site}/`))) {
          failures.push(`${href}: "Start learning" goes to "${entry}"`);
        }
      } else if (!panel.disabled) {
        failures.push(`${href}: neither open nor marked as in preparation`);
      }
    }
    expect(opened >= 9, `only ${opened} courses are open`);
    expect(opened + upcoming === courses.length, `${courses.length - opened - upcoming} course pages did not draw`);
    expect(failures.length === 0, failures.join('\n'));
    assertClean(visitor, 'course pages');
  });

  await test('"Start learning" opens the course itself, not a sign-in page', async () => {
    await open(visitor, '/courses/learn-turkish');
    await visitor.waitForSelector('.ac-start__actions a', { timeout: 30000 });
    await Promise.all([
      visitor.waitForFunction(() => location.pathname.startsWith('/turkish'), { timeout: 30000 }),
      visitor.click('.ac-start__actions a'),
    ]);
    await visitor.waitForSelector('aside.os-sidebar', { timeout: 30000 });
    const now = await state(visitor);
    expect(now.pathname.startsWith('/turkish'), `"Start learning" went to ${now.pathname}`);
    assertClean(visitor, 'start learning');
  });

  await test('every course opens at its own address, with no redirect', async () => {
    for (const site of SITES) {
      const where = await landing(visitor, `/${site}`);
      expect(where === `/${site}`, `/${site} sent a visitor to ${where}`);
      await visitor.waitForSelector('aside.os-sidebar', { timeout: 30000 });
      const now = await state(visitor);
      expect(!notFoundIn(now.text), `/${site} is "not found"`);
      const access = await accessProblems(visitor, `/${site}`);
      expect(access.length === 0, `/${site}: ${access.join(' | ')}`);
    }
    assertClean(visitor, 'course home pages');
  });

  /* ----------------------------------------------------------- lessons */
  const tracks = Object.entries(PROGRAMMING.categories);
  await test(`every technology lesson opens: ${PROGRAMMING.levels} lessons in ${tracks.length} tracks`, async () => {
    const failures = [];
    let opened = 0;
    for (const [track, ids] of tracks) {
      await open(visitor, `/programming/${track}`);
      await visitor.waitForFunction(
        (want) => document.querySelectorAll('.level-card .open-lesson-btn').length >= want,
        { timeout: 60000 }, ids.length,
      ).catch(() => undefined);
      const report = await visitor.evaluate(() => {
        const cards = [...document.querySelectorAll('.level-card')];
        const out = { cards: cards.length, locked: 0, opened: 0, wrong: [] };
        for (const card of cards) {
          const button = card.querySelector('.open-lesson-btn');
          const title = card.querySelector('.level-title')?.textContent.trim() ?? '';
          if (card.classList.contains('is-locked') || !button || button.disabled
            || button.textContent.trim() !== 'Open Lesson') out.locked += 1;
          button?.click();
          const shown = document.querySelector('.panel-title')?.textContent.trim() ?? '';
          if (shown === `Lesson: ${title}`) out.opened += 1;
          else if (out.wrong.length < 3) out.wrong.push(`${title} showed "${shown}"`);
        }
        return out;
      });
      opened += report.opened;
      if (report.cards !== ids.length) failures.push(`${track}: ${report.cards} lesson cards, expected ${ids.length}`);
      if (report.locked) failures.push(`${track}: ${report.locked} lessons are locked`);
      if (report.opened !== report.cards) {
        failures.push(`${track}: ${report.cards - report.opened} lessons did not open (${report.wrong.join('; ')})`);
      }
      const problems = [...new Set(visitor.problems)];
      visitor.problems.length = 0;
      if (problems.length) failures.push(`${track}: ${problems.join(' | ')}`);
    }
    expect(failures.length === 0, failures.join('\n'));
    expect(opened === PROGRAMMING.levels, `${opened} of ${PROGRAMMING.levels} lessons opened`);
  });

  await test('the lesson opened last is still open after a reload', async () => {
    await open(visitor, '/programming/ui-clarity');
    await visitor.waitForSelector('.level-card .open-lesson-btn', { timeout: 30000 });
    const last = await visitor.evaluate(() => {
      const cards = [...document.querySelectorAll('.level-card')];
      const card = cards[cards.length - 1];
      card.querySelector('.open-lesson-btn').click();
      return card.querySelector('.level-title').textContent.trim();
    });
    await visitor.reload({ waitUntil: 'load' });
    await visitor.waitForFunction(
      (title) => document.querySelector('.panel-title')?.textContent.trim() === `Lesson: ${title}`,
      { timeout: 30000 }, last,
    );
    const text = await visitor.evaluate(() => document.body.innerText);
    expect(text.includes('Progress is saved in this browser only'), 'the track does not say where progress is kept');
    assertClean(visitor, 'lesson after reload');
  });

  await test(`every Turkish lesson opens: ${TURKISH.counts.lessons} lessons in ${TURKISH.levels.length} levels`, async () => {
    const lessons = new Set();
    const failures = [];
    for (const level of TURKISH.levels) {
      await open(visitor, `/turkish/levels/${level.id}`);
      const now = await state(visitor);
      if (notFoundIn(now.text)) failures.push(`/turkish/levels/${level.id} is "not found"`);
      const access = await accessProblems(visitor, `/turkish/levels/${level.id}`);
      if (access.length) failures.push(`/turkish/levels/${level.id}: ${access[0]}`);
      for (const href of await linksOn(visitor, 'a[href^="/turkish/lesson/"]')) lessons.add(href.split(/[?#]/)[0]);
    }
    expect(failures.length === 0, failures.join('\n'));
    expect(lessons.size === TURKISH.counts.lessons,
      `the level pages link ${lessons.size} lessons, the curriculum has ${TURKISH.counts.lessons}`);
    await visitAll(visitor, [...lessons]);
  });

  const englishLessons = ENGLISH.levels.flatMap((level) => level.lessons);
  await test(`every English lesson opens: ${englishLessons.length} lessons in ${ENGLISH.levels.length} levels`, async () => {
    expect(englishLessons.length === ENGLISH.counts.lessons, 'the catalogue and the curriculum disagree');
    await visitAll(visitor, ENGLISH.levels.map((level) => `/english/levels/${level.id}`));
    await visitAll(visitor, englishLessons.map((id) => `/english/lesson/${id}`));
  });

  await test(`every Kurdish topic opens: ${KURDISH.topics.length} topics`, async () => {
    await visitAll(visitor, KURDISH.topics.map((topic) => topic.path), { rtl: true });
  });

  for (const site of SITES) {
    await test(`every page in the ${site} sidebar opens`, async () => {
      await open(visitor, `/${site}`);
      await visitor.waitForSelector('aside.os-sidebar a[href]', { timeout: 30000 });
      const links = (await sidebarLinks(visitor)).filter((href) => href.startsWith(`/${site}`));
      expect(links.length >= 5, `the ${site} sidebar has ${links.length} links`);
      const obsolete = links.filter((href) => OBSOLETE_HREF.test(href));
      expect(obsolete.length === 0, `the sidebar links to removed pages: ${obsolete.join(', ')}`);
      await visitAll(visitor, links, { rtl: site === 'kurdish' });
    });
  }

  await test('Turkish teacher tools are a local switch that controls no access', async () => {
    await open(visitor, '/turkish/teacher');
    let now = await state(visitor);
    expect(now.h1 === 'Öğretmen araçları kapalı', `with teacher mode off the heading was "${now.h1}"`);
    expect((await accessProblems(visitor, '/turkish/teacher')).length === 0, 'the switched-off page shows a lock');
    // Anyone can turn them on, in this browser's own settings.
    await open(visitor, '/turkish/settings');
    await visitor.evaluate(() => {
      const label = [...document.querySelectorAll('label')].find((l) => l.textContent.includes('Öğretmen modunu etkinleştir'));
      label.querySelector('input[type="checkbox"]').click();
    });
    await visitor.waitForSelector('aside.os-sidebar a[href="/turkish/teacher"]', { timeout: 10000 });
    await open(visitor, '/turkish/teacher');
    now = await state(visitor);
    expect(now.h1 === 'Öğretmen Araçları', `the heading was "${now.h1}"`);
    const wording = accountWording(now.text);
    expect(wording.length === 0, `teacher tools mention accounts or locks: ${wording.join(' | ')}`);
    expect((await accessProblems(visitor, '/turkish/teacher')).length === 0, 'teacher tools show a lock');
    assertClean(visitor, 'teacher tools');
  });

  if (process.env.E2E_PYODIDE) {
    await test('Bug Bounty and the Exam Hall run real Python', async () => {
      await open(visitor, '/programming/bug-bounty');
      await visitor.click('#bb-start-btn');
      await visitor.waitForSelector('.CodeMirror', { timeout: 180000 });
      await open(visitor, '/programming/exam');
      await visitor.click('#ex-start-btn');
      await visitor.waitForSelector('.CodeMirror', { timeout: 180000 });
      assertClean(visitor, 'python engine');
    });
  }

  /* ------------------------------------------------------- examinations */
  const sittings = {};
  for (const site of EXAM_SITES) {
    await test(`every ${site} examination level can be sat to a graded result`, async () => {
      const context = await browser.createBrowserContext();
      const page = await newPage(context);
      sittings[site] = { context, page, attempts: [] };
      const failures = [];
      for (const [index, level] of EXAM_LEVELS.entries()) {
        try {
          sittings[site].attempts.push(await sitExam(page, site, index, level));
        } catch (error) {
          failures.push(`${level}: ${error.message.split('\n')[0]}`);
          page.problems.length = 0;
        }
      }
      expect(failures.length === 0, failures.join('\n'));
      // The hall shows every level as passed, from this browser's attempts.
      await open(page, `/${site}/exams`);
      await page.waitForSelector('.os-exam-level', { timeout: 30000 });
      const passed = await page.$$eval('.os-exam-level .os-badge--success', (badges) => badges.length);
      expect(passed === EXAM_LEVELS.length, `${passed} of ${EXAM_LEVELS.length} levels show as passed`);
      assertClean(page, `${site} examinations`);
    });
  }

  await test('one browser cannot open, answer or submit another browser\'s paper', async () => {
    const mine = sittings.english?.attempts[0];
    expect(mine, 'no English attempt to look for');
    const context = await browser.createBrowserContext();
    const stranger = await newPage(context);
    try {
      await open(stranger, '/english/exams');
      for (const [method, url, body] of [
        ['GET', `/api/english/exams/attempt/${mine}`],
        ['POST', `/api/english/exams/attempt/${mine}/answer`, { question_id: 1, choice_index: 0 }],
        ['POST', `/api/english/exams/attempt/${mine}/submit`, {}],
      ]) {
        const answer = await api(stranger, url, { method, body });
        expect(answer.status === 404, `${method} ${url} answered ${answer.status} to another browser`);
        expect(!answer.text.includes('E2E-WHY'), `${method} ${url} gave another browser an explanation`);
      }
      const history = JSON.parse((await api(stranger, '/api/english/exams/history')).text);
      expect(Array.isArray(history) && history.length === 0, 'another browser sees this browser\'s history');
      // Opening the attempt's address shows an error, not the paper.
      stranger.expected404 = new RegExp(`/api/english/exams/attempt/${mine}$`);
      await stranger.goto(`${BASE}/english/exams/${mine}`, { waitUntil: 'load' });
      await sleep(1500);
      const text = await stranger.evaluate(() => document.body.innerText);
      expect(!text.includes('E2E english'), 'another browser was shown the paper');
      stranger.problems.length = 0;
    } finally {
      await context.close();
      lastPage = null;
    }
  });

  await test('the Exam Hall draws a paper without answers and marks it on the server', async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    try {
      await open(page, '/programming/exam');
      await page.waitForSelector('#ex-start-btn', { timeout: 30000 });
      const now = await state(page);
      expect(accountWording(now.text).length === 0, 'the Exam Hall asks for an account');
      const kept = await page.$eval('#ex-whoami', (el) => `${el.textContent} ${el.title}`);
      expect(/kept in this browser/i.test(kept) && /another browser or device/i.test(kept),
        'the Exam Hall does not say where the paper is kept');

      const paper = await api(page, '/api/programming/exam/paper');
      expect(paper.status === 200, `the paper answered ${paper.status}`);
      expect(!paper.cookie, 'the paper set a cookie');
      const body = JSON.parse(paper.text);
      expect(body.questions.length === 30, `the paper has ${body.questions.length} questions`);
      expect(body.questions.every((q) => q.answer == null && q.explanation == null),
        'the paper carries answers before they are given');
      expect(!paper.text.includes('E2E-WHY'), 'the paper carries an explanation');
      // Easy to hard: the bands come in order.
      const bands = body.questions.map((q) => ({ Beginner: 0, Intermediate: 1, Advanced: 2 })[q.difficulty]);
      expect(bands.every((band, i) => i === 0 || band >= bands[i - 1]), 'the paper is not ordered easy to hard');

      let right = 0;
      for (const [index, question] of body.questions.entries()) {
        const choice = index < 20 ? 0 : 1;
        const answer = await api(page, '/api/programming/exam/answer', {
          method: 'POST', body: { question_id: question.id, choice_index: choice },
        });
        expect(answer.status === 200, `answering ${question.id} answered ${answer.status}`);
        const marked = JSON.parse(answer.text);
        expect(marked.is_correct === (choice === 0), `question ${question.id} was marked wrongly`);
        expect(marked.correct_index === 0 && marked.explanation.startsWith('E2E-WHY-HALL-'),
          'the answer did not come with its explanation');
        if (marked.is_correct) right += 1;
      }
      // An answer cannot be changed once it is marked.
      const again = await api(page, '/api/programming/exam/answer', {
        method: 'POST', body: { question_id: body.questions[25].id, choice_index: 0 },
      });
      expect(again.status >= 400 || JSON.parse(again.text).is_correct === false,
        `changing a marked answer answered ${again.status} and turned it right`);

      const progress = JSON.parse((await api(page, '/api/programming/exam/progress')).text);
      expect(progress.answered === 30 && progress.correct === right && right === 20,
        `progress says ${progress.answered} answered, ${progress.correct} right; expected 30 and 20`);
      // Another browser gets its own paper, not this one.
      const otherContext = await browser.createBrowserContext();
      const other = await newPage(otherContext);
      await open(other, '/programming/exam');
      const theirs = JSON.parse((await api(other, '/api/programming/exam/progress')).text);
      expect(theirs.answered === 0, `another browser sees ${theirs.answered} answers`);
      other.problems.length = 0;
      await otherContext.close();
      lastPage = page;
      page.problems.length = 0;
    } finally {
      await context.close();
      lastPage = null;
    }
  });

  /* ------------------------------------------------- what was removed */
  await test('the account and administration pages were removed, not hidden', async () => {
    const failures = [];
    const routes = [
      ['/login', 'academy'], ['/register', 'academy'], ['/signup', 'academy'], ['/logout', 'academy'],
      ['/profile', 'academy'], ['/security', 'academy'], ['/forgot-password', 'academy'],
      ['/reset-password', 'academy'], ['/verify-email', 'academy'], ['/setup', 'academy'],
      ['/admin', 'academy'], ['/admin/users', 'academy'], ['/admin/users/1', 'academy'],
      ['/admin/login', 'academy'], ['/admin/courses', 'academy'], ['/admin/enrollments', 'academy'],
      ['/accounts', 'academy'], ['/login.html', 'academy'], ['/admin.html', 'academy'],
      ['/programming/login', 'programming'], ['/programming/accounts', 'programming'],
      ['/programming/admin', 'programming'],
      ['/turkish/login', 'turkish'], ['/turkish/accounts', 'turkish'], ['/turkish/admin', 'turkish'],
      ['/turkish/exam-bank', 'turkish'],
      ['/english/login', 'english'], ['/english/accounts', 'english'], ['/english/exam-bank', 'english'],
      ['/english/forgot-password', 'english'],
      ['/kurdish/login', 'kurdish'], ['/kurdish/accounts', 'kurdish'], ['/kurdish/exam-bank', 'kurdish'],
    ];
    for (const [route, area] of routes) {
      const where = await landing(visitor, route);
      await sleep(300);
      const text = await visitor.evaluate(() => document.body.innerText);
      if (!text.includes(NOT_FOUND[area])) failures.push(`${route} (now ${where}) is not "${NOT_FOUND[area]}"`);
      if (where !== route) failures.push(`${route} redirected to ${where}`);
    }
    expect(failures.length === 0, failures.join('\n'));
    assertClean(visitor, 'removed pages');
  });

  await test('the account, administration and commerce API answers "not found"', async () => {
    const endpoints = [
      ['POST', '/api/auth/login'], ['POST', '/api/auth/register'], ['POST', '/api/auth/logout'],
      ['POST', '/api/auth/refresh'], ['GET', '/api/auth/me'], ['POST', '/api/auth/password/forgot'],
      ['POST', '/api/auth/password/reset'], ['POST', '/api/auth/setup'],
      ['POST', '/api/programming/auth/login'], ['POST', '/api/turkish/auth/login'],
      ['POST', '/api/english/auth/refresh'], ['POST', '/api/kurdish/auth/login'],
      ['GET', '/api/accounts/me'], ['GET', '/api/admin/users'], ['POST', '/api/admin/users'],
      ['GET', '/api/programming/admin/academy/users'], ['GET', '/api/programming/admin/academy/summary'],
      ['POST', '/api/programming/admin/commerce/enrollments'], ['GET', '/api/turkish/exams/admin/bank'],
      ['GET', '/api/english/exams/bank'], ['GET', '/api/commerce/products'], ['GET', '/api/commerce/courses'],
      ['GET', '/api/programming/commerce/enrollments'], ['GET', '/api/turkish/progress'],
      ['PUT', '/api/english/progress'], ['GET', '/api/progress'],
    ];
    const failures = [];
    for (const [method, url] of endpoints) {
      const answer = await fetch(`${BASE}${url}`, {
        method, headers: { 'Content-Type': 'application/json' },
        body: method === 'GET' ? undefined : JSON.stringify({ email: 'nobody@example.com', password: 'x' }),
      });
      if (answer.status !== 404) failures.push(`${method} ${url} answered ${answer.status}`);
      if (answer.headers.get('set-cookie')) failures.push(`${method} ${url} set a cookie`);
    }
    expect(failures.length === 0, failures.join('\n'));
    const spec = await (await fetch(`${BASE}/api/openapi.json`)).json();
    const paths = Object.keys(spec.paths ?? {});
    const foreign = paths.filter((p) => !/^\/api\/(?:health$|programming\/exam\/|\{site\}\/exams)/.test(p));
    expect(paths.length > 0 && foreign.length === 0, `the API still has: ${foreign.join(', ')}`);
  });

  await test('no link on any academy page points at a removed page', async () => {
    const pages = ['/', '/courses', '/how-it-works', '/learning-paths', '/about', '/learning', '/settings',
      '/courses/python-programming', '/courses/learn-english', ...SITES.map((site) => `/${site}`)];
    const failures = [];
    const internal = new Set();
    for (const route of pages) {
      await open(visitor, route);
      for (const href of await linksOn(visitor)) {
        if (OBSOLETE_HREF.test(href)) failures.push(`${route} links to ${href}`);
        if (href.startsWith('/') && !href.startsWith('//')) internal.add(href.split('#')[0]);
      }
    }
    // The drawer and the tab bar are the phone's navigation.
    const phoneContext = await browser.createBrowserContext();
    const phone = await newPage(phoneContext, { mobile: true });
    await open(phone, '/');
    await phone.click('[aria-controls="os-drawer"]');
    await phone.waitForSelector('#os-drawer a[href]', { timeout: 10000 });
    for (const href of await linksOn(phone, '#os-drawer a[href], .os-tabbar a[href]')) {
      if (OBSOLETE_HREF.test(href)) failures.push(`the phone menu links to ${href}`);
      if (href.startsWith('/')) internal.add(href.split('#')[0]);
    }
    phone.problems.length = 0;
    await phoneContext.close();
    lastPage = visitor;
    expect(failures.length === 0, failures.join('\n'));
    // Every academy-level page those links name exists.
    const academy = [...internal].filter((href) => href && !SITES.some((site) => href.startsWith(`/${site}/`)));
    await visitAll(visitor, academy);
  });

  /* ------------------------------------------- progress in this browser */
  await test('My Learning says progress is kept in this browser, and shows what was done here', async () => {
    // Complete the first Python lesson by stepping through it to the end.
    await open(visitor, '/programming/python-basics');
    await visitor.waitForSelector('.level-card .open-lesson-btn', { timeout: 30000 });
    await visitor.evaluate(() => document.querySelector('.level-card .open-lesson-btn').click());
    await visitor.evaluate(() => {
      for (let step = 0; step < 120; step += 1) document.getElementById('next-step-btn')?.click();
    });
    await sleep(500);
    visitor.problems.length = 0;
    await open(visitor, '/learning');
    const note = await visitor.$eval('[data-testid="local-progress-note"]', (el) => el.textContent);
    expect(/saved in this browser/i.test(note), 'My Learning does not say progress is kept in this browser');
    expect(/another (?:browser|device)|not (?:copied|sent|synchroni[sz]ed)/i.test(note),
      'My Learning does not say progress stays on this device');
    const started = await visitor.$eval('[data-testid="my-course-python-programming"]', (card) => card.innerText);
    expect(started.includes('Continue Learning'), 'the technology course is not shown as started');
    const now = await state(visitor);
    const wording = accountWording(now.text);
    expect(wording.length === 0, `My Learning mentions an account or a lock: ${wording.join(' | ')}`);
    assertClean(visitor, 'my learning');
  });

  await test('another browser starts fresh: nothing is carried between browsers', async () => {
    const context = await browser.createBrowserContext();
    const fresh = await newPage(context);
    try {
      await open(fresh, '/learning');
      const card = await fresh.$eval('[data-testid="my-course-python-programming"]', (el) => el.innerText);
      expect(card.includes('Not started yet'), 'a fresh browser shows the technology course as started');
      await open(fresh, '/english/exams');
      await fresh.waitForSelector('.os-exam-level', { timeout: 30000 });
      const passed = await fresh.$$eval('.os-exam-level .os-badge--success', (badges) => badges.length);
      expect(passed === 0, `a fresh browser sees ${passed} passed levels`);
      assertClean(fresh, 'fresh browser');
    } finally {
      await context.close();
      lastPage = visitor;
    }
  });

  await test('Settings resets one course\'s progress in this browser', async () => {
    await open(visitor, '/settings');
    const text = await visitor.evaluate(() => document.body.innerText);
    expect(text.includes('Saved in this browser'), 'Settings does not say where progress is kept');
    const before = await visitor.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('algopath-')).length);
    expect(before > 0, 'there is no technology progress to reset');
    await visitor.evaluate(() => {
      document.querySelector('#data .os-list-item[data-platform="programming"] button').click();
    });
    await visitor.waitForSelector('.os-modal .os-btn--danger', { timeout: 10000 });
    await visitor.click('.os-modal .os-btn--danger');
    await visitor.waitForFunction(
      () => document.querySelector('#data .os-list-item[data-platform="programming"]')?.textContent.includes('Progress reset.'),
      { timeout: 10000 },
    );
    const progress = await visitor.evaluate(() => Object.keys(localStorage)
      .filter((k) => k.startsWith('algopath-') && !['algopath-theme', 'algopath-lesson-width-v1'].includes(k)));
    expect(progress.length === 0, `technology progress is still stored: ${progress.join(', ')}`);
    await open(visitor, '/learning');
    const card = await visitor.$eval('[data-testid="my-course-python-programming"]', (el) => el.innerText);
    expect(card.includes('Not started yet'), 'the technology course still shows as started');
    assertClean(visitor, 'reset progress');
  });

  await test('Settings forgets this browser\'s examination history', async () => {
    const { page } = sittings.turkish ?? {};
    expect(page, 'no Turkish sittings to forget');
    lastPage = page;
    await open(page, '/settings');
    await page.evaluate(() => document.querySelector('#exams button').click());
    await page.waitForSelector('.os-modal .os-btn--danger', { timeout: 10000 });
    await page.click('.os-modal .os-btn--danger');
    await page.waitForFunction((key) => localStorage.getItem(key) === null, { timeout: 10000 }, LEARNER_KEY);
    await open(page, '/turkish/exams');
    await page.waitForSelector('.os-exam-level', { timeout: 30000 });
    const passed = await page.$$eval('.os-exam-level .os-badge--success', (badges) => badges.length);
    expect(passed === 0, `${passed} levels still show as passed`);
    assertClean(page, 'forget examination history');
  });

  /* ------------------------------------------------------------ phones */
  const phoneContext = await browser.createBrowserContext();
  const phone = await newPage(phoneContext, { mobile: true });
  await test('on a phone, every kind of page fits the screen', async () => {
    const failures = [];
    for (const route of ['/', '/courses', '/courses/learn-kurdish', '/how-it-works', '/learning', '/settings',
      '/programming', '/programming/python-basics', '/programming/exam', '/turkish', '/turkish/levels/a1',
      '/turkish/exams', '/english', '/english/lesson/a1-01', '/english/exams', '/kurdish', '/kurdish/grammar',
      '/kurdish/exams']) {
      await open(phone, route);
      const now = await state(phone);
      if (now.overflow > 1) failures.push(`${route} is ${now.overflow}px wider than the phone`);
      if (notFoundIn(now.text)) failures.push(`${route} is "not found"`);
      const tabbar = await phone.$eval('.os-tabbar', (nav) => getComputedStyle(nav).display !== 'none').catch(() => false);
      if (!tabbar) failures.push(`${route} has no tab bar`);
      const problems = [...new Set(phone.problems)];
      phone.problems.length = 0;
      if (problems.length) failures.push(`${route}: ${problems.join(' | ')}`);
    }
    expect(failures.length === 0, failures.join('\n'));
  });

  await test('on a phone, every page in every course sidebar fits the screen', async () => {
    const failures = [];
    let checked = 0;
    for (const site of SITES) {
      // The sidebar is the drawer on a phone; its links are in the page all the same.
      await open(phone, `/${site}`);
      await phone.waitForSelector('aside.os-sidebar a[href]', { timeout: 30000 });
      const links = (await sidebarLinks(phone)).filter((href) => href.startsWith(`/${site}`));
      for (const href of links) {
        await open(phone, href);
        const now = await state(phone);
        checked += 1;
        if (now.overflow > 1) failures.push(`${href} is ${now.overflow}px wider than the phone`);
        if (notFoundIn(now.text)) failures.push(`${href} is "not found"`);
        const problems = [...new Set(phone.problems)];
        phone.problems.length = 0;
        if (problems.length) failures.push(`${href}: ${problems.join(' | ')}`);
      }
    }
    expect(checked >= 20, `only ${checked} sidebar pages were checked`);
    expect(failures.length === 0, failures.join('\n'));
  });

  await test('on a phone, an examination can be sat', async () => {
    await sitExam(phone, 'english', 0, 'a1');
    const now = await state(phone);
    expect(now.overflow <= 1, `the result is ${now.overflow}px wider than the phone`);
    assertClean(phone, 'phone examination');
  });
  await phoneContext.close();

  for (const { context } of Object.values(sittings)) await context.close();
  await visitorContext.close();
} catch (error) {
  console.error(`\n  The suite could not run: ${error.message}`);
  results.push({ name: 'suite', ok: false, error: error.message });
} finally {
  await browser?.close().catch(() => undefined);
  server.kill();
  await sleep(500);
  fs.rmSync(TMP, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}

const failed = results.filter((r) => !r.ok);
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(results, null, 2));
console.log(`\n  ${results.length - failed.length} passed, ${failed.length} failed\n`);
process.exit(failed.length > 0 ? 1 : 0);
