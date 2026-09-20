/**
 * OS Academy end-to-end suite.
 *
 *   npm run build
 *   npm run test:e2e
 *
 * Starts the real server (backend/run.py) on a throwaway database with QA
 * accounts on each site — AIGoPath, TurkishPath and KurdishPath have separate
 * accounts — whose passwords are generated for this run and never written
 * anywhere. It serves the built app from dist/ and drives Chrome through:
 *
 *   - the home page, the site chooser and each site's own sign-in page;
 *   - the server gates for every site's pages, code and data files;
 *   - separation: a TurkishPath account opens TurkishPath only, and signing
 *     out of one site leaves the others signed in;
 *   - every page in each site's sidebar, lessons, references, real Python,
 *     both account consoles (including creating an account through one),
 *     My Learning, progress sync between two devices, theme, history,
 *     direct URLs, refresh and phone layouts.
 *
 * A test fails on an uncaught exception, a console error or a failed request
 * from the academy's own origin. Expected noise is allowed explicitly: the
 * 401 when a sign-in page probes for an existing session, the 401 of a
 * deliberately wrong password, and third-party hosts (fonts, the AI Tutor and
 * Kurdish text-to-speech workers, the Pyodide CDN).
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
import { randomBytes } from 'node:crypto';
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
// Learners see public names; the original product names stay internal.
const BRAND = {
  programming: 'OS Academy Technology', turkish: 'OS Academy Turkish',
  kurdish: 'OS Academy Kurdish', english: 'OS Academy English',
};
const INTERNAL_NAMES = /AIGoPath|TurkishPath|KurdishPath|EnglishPath/;
const COURSE_PAGE_SECTIONS = ['Course overview', 'Who this course is for', 'Prerequisites', "What you'll learn",
  'Course structure', 'Enroll now', 'I already have an account'];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

if (!fs.existsSync(path.join(ROOT, 'dist', 'index.html'))) {
  console.error('dist/ is missing. Run `npm run build` first.');
  process.exit(1);
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

/* ------------------------------------------------------------------------ */
/* Server with throwaway accounts                                            */
/* ------------------------------------------------------------------------ */

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'os-academy-e2e-'));
const secret = () => `E2e-${randomBytes(12).toString('base64url')}-7!`;
const ACCOUNTS = {
  // `site` is the sign-in page each account uses. An administrator is
  // academy-wide (seeded with site 'all'), so any of the three would do.
  admin: { site: 'programming', email: 'e2e-admin@osacademy-qa.com', password: secret(), role: 'admin' },
  programmingStudent: { site: 'programming', email: 'e2e-student@aigopath-qa.com', password: secret(), role: 'student' },
  turkishLearner: { site: 'turkish', email: 'e2e-learner@turkishpath-qa.com', password: secret(), role: 'student' },
  kurdishLearner: { site: 'kurdish', email: 'e2e-learner@kurdishpath-qa.com', password: secret(), role: 'student' },
  englishLearner: { site: 'english', email: 'e2e-learner@englishpath-qa.com', password: secret(), role: 'student' },
};

const serverEnv = {
  ...process.env,
  ALGOPATH_DATABASE_URL: `sqlite:///${TMP.replace(/\\/g, '/')}/e2e.db`,
  ALGOPATH_SECRET_KEY: randomBytes(32).toString('hex'),
  ALGOPATH_ENV: 'development',
  ALGOPATH_COOKIE_SECURE: '0',
  ALGOPATH_HOST: '127.0.0.1',
  ALGOPATH_SERVE_STATIC: '1',
  ALGOPATH_STATIC_ROOT: path.join(ROOT, 'dist'),
  ALGOPATH_LOGIN_RATE_LIMIT: '500',
  ALGOPATH_SIGNUP_LIMIT: '100',
  // The developer's own backend/.env stays out of the run.
  ALGOPATH_DOTENV: '0',
  // Payments in the TEST environment only: the simulated provider, a receiving
  // "address" that is plainly not a wallet, and email written to a folder.
  PAYMENTS_ENABLED: '1',
  PAYMENT_ENVIRONMENT: 'test',
  PAYMENT_PROVIDER: 'simulated',
  PAYMENT_RECEIVING_ADDRESS: 'TEST-ONLY-E2E-ADDRESS-NOT-A-WALLET',
  PAYMENT_POLL_INTERVAL_S: '5',
  ALGOPATH_IN_PROCESS_WORKER: '1',
  ALGOPATH_SMTP_HOST: '',
  ALGOPATH_EMAIL_OUTBOX_DIR: path.join(TMP, 'outbox'),
  PYTHONUNBUFFERED: '1',
};

const SEED = `
import json, os, sys
sys.path.insert(0, os.getcwd())
from backend.app.database import SessionLocal, create_all
from backend.app.enrollment import grant_admin_created
from backend.app.models import User
from backend.app.security import hash_password
create_all()
db = SessionLocal()
for account in json.loads(os.environ["E2E_ACCOUNTS"]):
    # Administrators belong to every site; learners to the one they sign in to.
    site = "all" if account["role"] == "admin" else account["site"]
    user = User(site=site, email=account["email"], email_display=account["email"],
                full_name="E2E " + account["role"].title(), role=account["role"],
                password_hash=hash_password(account["password"]))
    db.add(user)
    db.flush()
    # These learners stand for accounts made by an administrator, which open
    # their site; the buying journey below uses a brand-new account instead.
    grant_admin_created(db, user, None, "e2e seed")

# A small examination bank, so the exam flow can actually be sat. 60 questions
# per level is enough to draw a 40-question paper; the real banks hold 300.
from backend.app.models import ExamQuestion
for exam_site, prefix in (("turkish", "TR"), ("kurdish", "KU"), ("english", "EN")):
    for level in ("a1", "a2", "b1", "b2", "c1", "c1plus"):
        code = level.upper().replace("PLUS", "P")
        for n in range(1, 61):
            db.add(ExamQuestion(
                site=exam_site, qid=f"{prefix}-{code}-{n:03d}", level=level,
                kind="meaning", category=["vocabulary", "grammar", "reading"][n % 3],
                prompt=f"E2E {exam_site} {level} question {n}?", passage="",
                options=[f"correct {n}", f"wrong {n} a", f"wrong {n} b", f"wrong {n} c"],
                answer_index=0, explanation=f"Because {n}.",
                source=f"seed:{n % 12}",
            ))
db.commit()
`;

// The passwords reach the seeding process through its environment only.
const seeded = spawnSync(PYTHON, ['-c', SEED], {
  cwd: ROOT,
  env: { ...serverEnv, E2E_ACCOUNTS: JSON.stringify(Object.values(ACCOUNTS)) },
  encoding: 'utf8',
});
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
      const file = name.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
      await lastPage.screenshot({ path: path.join(OUT, `${file}.png`) }).catch(() => undefined);
    }
  }
}

const ownOrigin = (url) => url.startsWith(BASE);
const THIRD_PARTY_NOISE = /workers\.dev|fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/;
const SESSION_PROBE = /\/api\/(programming|turkish|kurdish|english)\/auth\/refresh$/;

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
    if (SESSION_PROBE.test(url)) return;
    if (/Failed to load resource/.test(text) && url && !ownOrigin(url)) return;
    page.problems.push(`console: ${text.slice(0, 240)}${url ? ` (${url})` : ''}`);
  });
  page.on('requestfailed', (request) => {
    const url = request.url();
    const reason = request.failure()?.errorText ?? '';
    if (!ownOrigin(url) || reason.includes('ERR_ABORTED')) return;
    page.problems.push(`request failed: ${reason} ${url}`);
  });
  page.fetched = [];
  page.on('response', (response) => {
    const url = response.url();
    if (ownOrigin(url)) page.fetched.push(url);
    if (!ownOrigin(url) || response.status() < 400) return;
    if (response.status() === 401 && SESSION_PROBE.test(url)) return;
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

/** Opens a page and waits for the application to render its heading. */
async function open(page, url, { heading = true } = {}) {
  lastPage = page;
  await page.goto(`${BASE}${url}`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('#os-main', { timeout: 30000 });
  if (heading) {
    await page.waitForFunction(
      () => (document.querySelector('#os-main h1, h1')?.textContent ?? '').trim().length > 0,
      { timeout: 30000 },
    );
  }
  await sleep(250);
}

const state = (page) => page.evaluate(() => ({
  path: location.pathname + location.search,
  pathname: location.pathname,
  h1: (document.querySelector('#os-main h1, h1')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
  errorState: Boolean(document.querySelector('.os-state--error')),
  overflow: document.documentElement.scrollWidth - window.innerWidth,
  text: document.body.innerText,
}));

const waitForPath = (page, pathname, timeout = 30000) => page.waitForFunction(
  (target) => location.pathname === target, { timeout }, pathname,
);

/** Signs in on the account's own site and waits to arrive at `next`. */
async function signIn(page, key, next, from) {
  const account = ACCOUNTS[key];
  const target = next ?? `/${account.site}`;
  // `from` is the sign-in page to use, which for an administrator can be any
  // of the three — that is the point of an academy-wide account.
  const door = from ?? account.site;
  lastPage = page;
  await page.goto(`${BASE}/${door}/login?next=${encodeURIComponent(target)}`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('#login-email', { timeout: 30000 });
  await page.type('#login-email', account.email);
  await page.type('#login-password', account.password);
  await Promise.all([
    waitForPath(page, target.split('?')[0]),
    page.click('form button[type="submit"]'),
  ]);
  await page.waitForSelector('#os-main', { timeout: 30000 });
}

const sidebarLinks = (page) => page.evaluate(() => [
  ...new Set([...document.querySelectorAll('aside.os-sidebar a[href]')].map((a) => a.getAttribute('href'))),
]);

/** Visits every link and reports all the pages that failed, not just the first. */
async function visitAll(page, links, { rtl = false } = {}) {
  const failures = [];
  for (const href of links) {
    try {
      await open(page, href);
      const now = await state(page);
      if (now.errorState) failures.push(`${href}: shows an error state`);
      if (!now.h1) failures.push(`${href}: no heading`);
      if (now.pathname.endsWith('/login')) failures.push(`${href}: was sent to sign in`);
      if (rtl) {
        const dir = await page.evaluate(() => document.querySelector('.os-platform')?.getAttribute('dir'));
        if (dir !== 'rtl') failures.push(`${href}: not right-to-left (dir=${dir})`);
      }
      const problems = [...new Set(page.problems)];
      page.problems.length = 0;
      if (problems.length) failures.push(`${href}: ${problems.join(' | ')}`);
    } catch (error) {
      failures.push(`${href}: ${error.message}`);
      page.problems.length = 0;
    }
  }
  expect(failures.length === 0, failures.join('\n'));
}

/** Goes to a site path and reports where the browser ended up. */
async function landing(page, url) {
  await page.goto(`${BASE}${url}`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('#os-main', { timeout: 30000 });
  await sleep(400);
  return page.evaluate(() => location.pathname);
}

/* ------------------------------------------------------------------------ */
/* The suite                                                                 */
/* ------------------------------------------------------------------------ */

let browser;
let exitCode = 0;

try {
  await waitForServer();
  browser = await puppeteer.launch({
    executablePath: findChrome(),
    headless: !process.env.E2E_HEADFUL,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });
  console.log(`\n  OS Academy end-to-end — ${BASE}\n`);

  /* ---------------------------------------------------------------- guest */
  const guestContext = await browser.createBrowserContext();
  const guest = await newPage(guestContext);

  await test('home page presents the academy and its courses, without internal names', async () => {
    await open(guest, '/');
    // Prices come from the server, so wait for them rather than for the page shell.
    await guest.waitForFunction(() => document.body.innerText.includes('$300'), { timeout: 30000 });
    const now = await state(guest);
    expect(now.h1 === 'Learn skills that build your future', `hero heading was "${now.h1}"`);
    for (const text of ['Learn. Practice. Build. Master.', 'Explore courses', 'How OS Academy works',
      'Python Programming', 'Artificial Intelligence', 'Cybersecurity', 'Data Analysis',
      'Learn Turkish', 'Learn English', 'Learn Kurdish', 'Coming soon']) {
      expect(now.text.toUpperCase().includes(text.toUpperCase()), `home page is missing "${text}"`);
    }
    const leaked = now.text.match(INTERNAL_NAMES);
    expect(!leaked, `the home page shows the internal name "${leaked?.[0]}"`);
    const links = await guest.$$eval('#os-main a[href^="/courses/"]', (items) => items.map((a) => a.getAttribute('href')));
    for (const href of ['/courses/python-programming', '/courses/artificial-intelligence', '/courses/learn-turkish']) {
      expect(links.includes(href), `the home page has no link to ${href}`);
    }
    const nav = await guest.$$eval('header a', (items) => items.map((a) => a.textContent.trim()));
    for (const label of ['Courses', 'Learning Paths', 'Languages', 'How It Works', 'About']) {
      expect(nav.includes(label), `the header has no "${label}" link (found: ${nav.join(', ')})`);
    }
    const a11y = await guest.evaluate(() => ({
      lang: document.documentElement.lang,
      skip: Boolean(document.querySelector('a.os-skip-link[href="#os-main"]')),
      mainLandmark: Boolean(document.querySelector('main#os-main')),
    }));
    expect(a11y.lang && a11y.skip && a11y.mainLandmark, `accessibility basics missing: ${JSON.stringify(a11y)}`);
    assertClean(guest, 'home');
  });

  await test('course discovery: search, filters, a course page and the academy pages', async () => {
    await open(guest, '/courses?q=python');
    await guest.waitForFunction(() => document.body.innerText.includes('$300'), { timeout: 30000 });
    expect(await guest.$('#os-main a[href="/courses/python-programming"]'), 'searching for python does not list Python Programming');
    expect(!(await guest.$('#os-main a[href="/courses/learn-turkish"]')), 'searching for python lists Learn Turkish');

    await open(guest, '/courses?category=languages');
    const languages = await guest.$$eval('#os-main a[href^="/courses/"]', (items) => items.map((a) => a.getAttribute('href')));
    expect(languages.includes('/courses/learn-turkish') && !languages.includes('/courses/python-programming'),
      `the languages filter listed: ${languages.join(', ')}`);

    await open(guest, '/courses/artificial-intelligence');
    await guest.waitForFunction(() => document.body.innerText.includes('$300'), { timeout: 30000 });
    let now = await state(guest);
    expect(now.h1 === 'Artificial Intelligence', `the course page heading was "${now.h1}"`);
    for (const text of COURSE_PAGE_SECTIONS) {
      expect(now.text.toUpperCase().includes(text.toUpperCase()), `the course page is missing "${text}"`);
    }
    const enroll = await guest.$eval('.ac-enroll .os-btn--primary', (el) => el.getAttribute('href') ?? el.textContent.trim());
    expect(
      enroll === `/programming/signup?next=${encodeURIComponent('/checkout/aigopath')}`,
      `the enroll button leads to ${enroll}`,
    );

    await open(guest, '/courses/web-development');
    expect((await state(guest)).text.toUpperCase().includes('COMING SOON'), 'an upcoming course is not marked as coming soon');
    await open(guest, '/courses/englishpath');
    await waitForPath(guest, '/courses/learn-english');
    await open(guest, '/courses/no-such-course');
    expect(/not found/i.test((await state(guest)).text), 'an unknown course has no not-found message');

    for (const [url, heading] of [['/how-it-works', 'How OS Academy works'], ['/learning-paths', 'Find your path'], ['/about', 'About OS Academy']]) {
      await open(guest, url);
      now = await state(guest);
      expect(now.h1 === heading, `${url} heading was "${now.h1}"`);
      const leaked = now.text.match(INTERNAL_NAMES);
      expect(!leaked, `${url} shows the internal name "${leaked?.[0]}"`);
    }
    await open(guest, '/languages');
    await waitForPath(guest, '/courses');
    assertClean(guest, 'course discovery');
  });

  await test('theme toggle switches and survives a reload', async () => {
    await open(guest, '/');
    const before = await guest.evaluate(() => document.documentElement.dataset.theme);
    await guest.click('.os-theme-toggle');
    await sleep(700);
    const after = await guest.evaluate(() => document.documentElement.dataset.theme);
    expect(before !== after, `theme stayed ${before}`);
    await guest.reload({ waitUntil: 'load' });
    await sleep(500);
    const reloaded = await guest.evaluate(() => document.documentElement.dataset.theme);
    expect(reloaded === after, `after reload the theme was ${reloaded}, expected ${after}`);
    await guest.click('.os-theme-toggle');
    await sleep(500);
    assertClean(guest, 'theme');
  });

  await test('each site has its own sign-in page, and /login chooses between them', async () => {
    for (const site of SITES) {
      await open(guest, `/${site}/login`);
      const { h1 } = await state(guest);
      expect(h1 === `Sign in to ${BRAND[site]}`, `/${site}/login heading was "${h1}"`);
    }
    await open(guest, '/login');
    const choices = await guest.$$eval('#os-main a[href$="/login"]', (links) => links.map((a) => a.getAttribute('href')));
    expect(SITES.every((site) => choices.includes(`/${site}/login`)), `chooser links: ${choices.join(', ')}`);

    await guest.goto(`${BASE}/login?next=${encodeURIComponent('/turkish/levels/a1')}`, { waitUntil: 'load' });
    await waitForPath(guest, '/turkish/login');
    const { path: arrived } = await state(guest);
    expect(arrived.includes(encodeURIComponent('/turkish/levels/a1')), `the destination was lost: ${arrived}`);
    assertClean(guest, 'sign-in pages');
  });

  await test('the server keeps every site’s pages, code and data from visitors without that site’s session', async () => {
    for (const site of SITES) {
      const page = await fetch(`${BASE}/${site}/levels`, { redirect: 'manual' });
      expect(page.status === 303, `/${site}/levels answered ${page.status}`);
      expect(page.headers.get('location') === `/${site}/login?next=${encodeURIComponent(`/${site}/levels`)}`,
        `/${site}/levels redirected to ${page.headers.get('location')}`);

      const folder = path.join(ROOT, 'dist', 'assets', site);
      const chunks = fs.readdirSync(folder).filter((f) => f.endsWith('.js'));
      expect(chunks.length > 0, `the build has no ${site} chunks`);
      const chunk = await fetch(`${BASE}/assets/${site}/${chunks[0]}`);
      expect(chunk.status === 401, `a ${site} chunk answered ${chunk.status} without a session`);
      expect((await fetch(`${BASE}/api/${site}/progress`)).status === 401, `${site} progress API answered without a token`);
    }
    const data = await fetch(`${BASE}/kurdish/data/alphabet.json`);
    expect(data.status === 401, `Kurdish data answered ${data.status} without a session`);
    const css = fs.readdirSync(path.join(ROOT, 'dist', 'assets')).find((f) => f.endsWith('.css'));
    expect((await fetch(`${BASE}/assets/${css}`)).status === 200, 'a public stylesheet was refused');
    expect((await fetch(`${BASE}/turkish/login`, { redirect: 'manual' })).status === 200, 'a sign-in page was refused');
  });

  await test('signed-out visitors are sent to the site’s sign-in page, and a wrong password is refused', async () => {
    await guest.goto(`${BASE}/turkish/levels/a1`, { waitUntil: 'load' });
    await guest.waitForSelector('#login-email', { timeout: 30000 });
    expect((await state(guest)).path.startsWith('/turkish/login?next='), 'not on the TurkishPath sign-in page');
    await guest.type('#login-email', ACCOUNTS.turkishLearner.email);
    await guest.type('#login-password', 'definitely-not-the-password');
    await guest.click('form button[type="submit"]');
    await guest.waitForSelector('.os-alert--error', { timeout: 20000 });
    guest.problems = guest.problems.filter((p) => !p.includes('/api/turkish/auth/login'));
    assertClean(guest, 'wrong password');
  });

  await test('an AIGoPath password does not open TurkishPath', async () => {
    await open(guest, '/turkish/login');
    await guest.type('#login-email', ACCOUNTS.programmingStudent.email);
    await guest.type('#login-password', ACCOUNTS.programmingStudent.password);
    await guest.click('form button[type="submit"]');
    await guest.waitForSelector('.os-alert--error', { timeout: 20000 });
    expect((await state(guest)).pathname === '/turkish/login', 'the AIGoPath account was let into TurkishPath');
    guest.problems = guest.problems.filter((p) => !p.includes('/api/turkish/auth/login'));
    assertClean(guest, 'cross-site password');
  });

  await test('unknown addresses show the not-found page; guest account pages invite sign-in', async () => {
    await open(guest, '/this-page-does-not-exist');
    expect(/not found/i.test((await state(guest)).h1), 'no not-found heading');
    for (const url of ['/learning', '/profile', '/settings']) {
      await open(guest, url);
      const now = await state(guest);
      expect(!now.errorState, `${url} shows an error state`);
      expect(now.text.includes('Sign in'), `${url} does not offer to sign in`);
    }
    guest.problems.length = 0;
  });
  await guestContext.close();

  /* ------------------------------------------------ language learner */
  const learnerContext = await browser.createBrowserContext();
  const learner = await newPage(learnerContext);

  await test('a TurkishPath account opens TurkishPath only', async () => {
    await signIn(learner, 'turkishLearner', '/turkish');
    await learner.waitForFunction(() => document.body.innerText.includes('Türkçe'), { timeout: 30000 });
    expect(await landing(learner, '/kurdish/alphabet') === '/kurdish/login', 'KurdishPath opened with a TurkishPath session');
    expect(await landing(learner, '/programming') === '/programming/login', 'AIGoPath opened with a TurkishPath session');
    learner.problems.length = 0;
  });

  await test('TurkishPath: every page in the sidebar renders', async () => {
    await open(learner, '/turkish');
    const links = await sidebarLinks(learner);
    expect(links.length >= 20, `only ${links.length} Turkish sidebar links`);
    await visitAll(learner, links);
  });

  await test('TurkishPath: a lesson, search, direct URL and refresh', async () => {
    await open(learner, '/turkish/levels/a1');
    const lesson = await learner.evaluate(() => document.querySelector('a[href^="/turkish/lesson/"]')?.getAttribute('href'));
    expect(lesson, 'A1 lists no lessons');
    await learner.click(`a[href="${lesson}"]`);
    await waitForPath(learner, lesson);
    await learner.reload({ waitUntil: 'load' });
    await learner.waitForSelector('#os-main h1', { timeout: 30000 });
    expect(!(await state(learner)).errorState, 'lesson shows an error after reload');
    await open(learner, '/turkish/search?q=merhaba');
    expect((await state(learner)).h1.includes('merhaba'), 'search results heading does not mention the query');
    await open(learner, '/turkish/dashboard');
    expect((await state(learner)).pathname === '/turkish', '/turkish/dashboard should lead to the Turkish dashboard');
    assertClean(learner, 'turkish journey');
  });

  await test('signing in to KurdishPath as well: every page in its sidebar renders right-to-left', async () => {
    await signIn(learner, 'kurdishLearner', '/kurdish');
    const links = await sidebarLinks(learner);
    expect(links.length >= 8, `only ${links.length} Kurdish sidebar links`);
    expect(!links.includes('/kurdish/accounts'), 'a learner sees the accounts link');
    await visitAll(learner, links, { rtl: true });
  });

  await test('KurdishPath: alphabet, a letter, a grammar topic and old hash links', async () => {
    await open(learner, '/kurdish/alphabet');
    await learner.waitForSelector('a[href^="/kurdish/alphabet/"]', { timeout: 30000 });
    const letters = await learner.$$eval('a[href^="/kurdish/alphabet/"]', (links) => links.length);
    expect(letters >= 34, `the alphabet shows ${letters} letters, expected 34`);
    await open(learner, await learner.$eval('a[href^="/kurdish/alphabet/"]', (a) => a.getAttribute('href')));
    await open(learner, '/kurdish/grammar');
    await learner.waitForSelector('a[href^="/kurdish/grammar/"]', { timeout: 30000 });
    await open(learner, await learner.$eval('a[href^="/kurdish/grammar/"]', (a) => a.getAttribute('href')));
    await learner.goto(`${BASE}/kurdish#/alphabet`, { waitUntil: 'load' });
    await waitForPath(learner, '/kurdish/alphabet', 20000);
    await sleep(500);
    assertClean(learner, 'kurdish journey');
  });

  await test('signing in to EnglishPath: every page in its sidebar renders', async () => {
    await signIn(learner, 'englishLearner', '/english');
    const links = await sidebarLinks(learner);
    expect(links.length >= 12, `only ${links.length} English sidebar links`);
    expect(!links.includes('/english/accounts'), 'a learner sees the accounts link');
    await visitAll(learner, links);
  });

  await test('EnglishPath: a lesson, its exercises and the review deck', async () => {
    // Every step reports what the page actually showed, so a failure names the
    // page that broke rather than only saying that something timed out.
    const seen = async () => learner.evaluate(() => ({
      path: location.pathname,
      h1: (document.querySelector('#os-main h1')?.textContent ?? '').trim().slice(0, 40),
      words: document.querySelectorAll('.ep-word').length,
      options: document.querySelectorAll('.ep-option').length,
      tables: document.querySelectorAll('.ep-table').length,
      lessons: document.querySelectorAll('a[href^="/english/lesson/"]').length,
    }));
    const go = async (url) => {
      try {
        await open(learner, url);
      } catch (error) {
        const info = await seen();
        const problems = [...new Set(learner.problems)].join(' | ');
        throw new Error(`${url}: ${error.message.slice(0, 60)} — showed ${JSON.stringify(info)} — ${problems}`, { cause: error });
      }
      return seen();
    };

    let page = await go('/english/lesson/a1-01');
    expect(page.words >= 5, `the lesson showed ${JSON.stringify(page)}`);
    expect(page.options >= 2, `the lesson's first question showed ${JSON.stringify(page)}`);

    // Answer it, right or wrong, and check that it is marked.
    await learner.click('.ep-option');
    await learner.waitForSelector('.ep-feedback', { timeout: 20000 });
    const marked = await learner.$eval('.ep-feedback', (node) => node.getAttribute('data-state'));
    expect(['correct', 'wrong', 'close'].includes(marked), `an answer was marked "${marked}"`);

    page = await go('/english/grammar/present-simple');
    expect(page.tables >= 1, `the grammar page showed ${JSON.stringify(page)}`);

    page = await go('/english/vocabulary');
    expect(page.words >= 10, `the word list showed ${JSON.stringify(page)}`);

    page = await go('/english/levels/a1');
    expect(page.lessons >= 6, `the level page showed ${JSON.stringify(page)}`);

    await go('/english/review');
    assertClean(learner, 'english journey');
  });

  await test('course switcher, back and forward', async () => {
    // Outside a course the header shows the academy; inside one, a switcher between your courses.
    await open(learner, '/');
    expect(!(await learner.$('a.os-platform-link')), 'the course switcher shows on the home page');
    await open(learner, '/turkish');
    await learner.waitForSelector('aside.os-sidebar a[href]', { timeout: 30000 });
    await learner.click('a.os-platform-link[data-platform="kurdish"]');
    await waitForPath(learner, '/kurdish', 20000);
    await learner.click('a.os-platform-link[data-platform="english"]');
    await waitForPath(learner, '/english', 20000);
    await learner.goBack();
    await waitForPath(learner, '/kurdish', 20000);
    await learner.goForward();
    await waitForPath(learner, '/english', 20000);
    assertClean(learner, 'history');
  });

  await test('My Learning shows only the sites you are signed in to', async () => {
    await open(learner, '/learning');
    await learner.waitForSelector('.os-progress-row', { timeout: 30000 });
    const rows = await learner.$$eval('.os-progress-row', (items) => items.map((row) => row.dataset.platform));
    expect(rows.join() === 'turkish,english,kurdish', `progress rows were for: ${rows.join(', ')}`);
    assertClean(learner, 'my learning');
  });

  await test('progress saved on one device reaches another', async () => {
    await open(learner, '/kurdish');
    const marker = `e2e-${Date.now()}`;
    await learner.evaluate((value) => localStorage.setItem('skk:v1:e2e-sync', value), marker);
    await sleep(6500); // the sync uploads a few seconds after changes settle
    const secondContext = await browser.createBrowserContext();
    const second = await newPage(secondContext);
    await signIn(second, 'kurdishLearner', '/learning');
    const arrived = await second.waitForFunction(
      (value) => localStorage.getItem('skk:v1:e2e-sync') === value,
      { timeout: 20000 }, marker,
    ).then(() => true, () => false);
    const turkishLeaked = await second.evaluate(() => Object.keys(localStorage).some((key) => key.startsWith('turkishpath:v1:progress')));
    const conflict = await learner.evaluate(() => Boolean(document.querySelector('[role="dialog"]')));
    await secondContext.close();
    lastPage = learner;
    expect(arrived, 'the Kurdish progress did not arrive on the second device');
    expect(!turkishLeaked, 'TurkishPath progress reached a device signed in only to KurdishPath');
    expect(!conflict, 'the first device asked about a conflict');
    assertClean(learner, 'sync');
  });

  await test('signing out of one site leaves the others signed in', async () => {
    await open(learner, '/settings');
    await learner.waitForSelector('#account-turkish button', { timeout: 20000 });
    const buttons = await learner.$$('#account-turkish button');
    let clicked = false;
    for (const button of buttons) {
      if ((await button.evaluate((b) => b.textContent ?? '')).includes('Sign out')) {
        await button.click();
        clicked = true;
        break;
      }
    }
    expect(clicked, 'no TurkishPath sign-out button in Settings');
    await learner.waitForFunction(() => document.querySelector('#account-turkish')?.textContent?.includes('Not signed in'), { timeout: 20000 });
    expect(await landing(learner, '/turkish') === '/turkish/login', 'TurkishPath still opened after signing out of it');
    expect(await landing(learner, '/kurdish') === '/kurdish', 'signing out of TurkishPath signed you out of KurdishPath');
    assertClean(learner, 'sign out of one site');
  });
  await learnerContext.close();

  /* -------------------------------------------------------------- student */
  const studentContext = await browser.createBrowserContext();
  const student = await newPage(studentContext);

  await test('an AIGoPath student signs in and lands where they were going', async () => {
    await signIn(student, 'programmingStudent', '/programming');
    await student.waitForFunction(() => document.body.innerText.includes('Master Python'), { timeout: 30000 });
    expect(await landing(student, '/turkish') === '/turkish/login', 'TurkishPath opened with an AIGoPath session');
    student.problems.length = 0;
  });

  await test('AIGoPath: every page in the sidebar renders', async () => {
    await open(student, '/programming');
    const links = await sidebarLinks(student);
    expect(links.length >= 15, `only ${links.length} Programming sidebar links`);
    expect(!links.includes('/programming/accounts'), 'a student sees the accounts link');
    await visitAll(student, links);
  });

  await test('AIGoPath: levels, the lesson player and the AI Tutor', async () => {
    await open(student, '/programming/python-basics');
    await student.waitForSelector('.level-card', { timeout: 45000 });
    const cards = await student.$$eval('.level-card', (list) => list.length);
    // Derived from the generated catalogue rather than pinned: the curriculum
    // grows, and a hard-coded count turns every expansion into a failing test.
    const pythonLevels = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src', 'generated', 'programming-catalog.json'), 'utf8'),
    ).categories['python-basics'].length;
    expect(cards === pythonLevels, `Python Basics shows ${cards} levels, catalogue says ${pythonLevels}`);
    expect(pythonLevels > 200, `catalogue only lists ${pythonLevels} Python levels`);
    await student.click('.open-lesson-btn');
    await student.waitForFunction(() => (document.querySelector('.panel-title')?.textContent ?? '').trim().length > 0, { timeout: 20000 });
    await student.click('#next-step-btn');
    await sleep(400);
    const step = await student.$eval('#step-counter', (el) => el.textContent.trim());
    expect(/Step\s+1\b/.test(step), `stepping through the code shows "${step}"`);
    expect(await student.$('.ct-fab'), 'the AI Tutor button is missing');
    assertClean(student, 'lesson');
  });

  await test('AIGoPath: a course page does not download the concept libraries', async () => {
    const catalogue = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src', 'generated', 'programming-catalog.json'), 'utf8'),
    );
    const isLibraryChunk = (url) => catalogue.clarityTracks
      .some((track) => new RegExp(`/${track}-[A-Za-z0-9_-]+\\.js$`).test(url));

    // A curriculum page needs none of their content: the engine counts and
    // reconciles unlocks from the level index instead.
    student.fetched.length = 0;
    await open(student, '/programming/python-basics');
    await student.waitForSelector('.level-card', { timeout: 45000 });
    const onCourse = student.fetched.filter(isLibraryChunk);
    expect(onCourse.length === 0, `a course page fetched ${onCourse.join(', ')}`);

    // Opening one library fetches that library, and still none of the others.
    const [first, second] = catalogue.clarityTracks;
    student.fetched.length = 0;
    await open(student, `/programming/${first}`);
    await student.waitForSelector('.level-card', { timeout: 45000 });
    const fetched = student.fetched.filter(isLibraryChunk);
    expect(fetched.length === 1, `opening ${first} fetched ${fetched.length} libraries`);
    expect(fetched[0].includes(first), `opening ${first} fetched ${fetched[0]}`);
    expect(!fetched.some((url) => url.includes(second)), `opening ${first} also fetched ${second}`);

    // The totals still span every track, loaded or not.
    const total = await student.$eval('.stat-box .stat-number', (el) => Number(el.textContent));
    expect(total === catalogue.levels, `Total Levels shows ${total}, catalogue says ${catalogue.levels}`);
  });

  await test('AIGoPath: every Concept Clarity concept is open, with no sequence to follow', async () => {
    const catalogue = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src', 'generated', 'programming-catalog.json'), 'utf8'),
    );
    expect(catalogue.clarityTracks.length >= 2, 'the catalogue lists no concept libraries');
    for (const track of catalogue.clarityTracks) {
      await open(student, `/programming/${track}`);
      await student.waitForSelector('.level-card', { timeout: 45000 });
      const cards = await student.$$eval('.level-card', (list) => list.map((el) => el.dataset.locked));
      const expected = catalogue.categories[track].length;
      expect(cards.length === expected, `${track} shows ${cards.length} concepts, catalogue says ${expected}`);
      const locked = cards.filter((value) => value === 'true').length;
      // This is the whole point of the mode: concept 50 must not need concepts 1-49.
      expect(locked === 0, `${track} locks ${locked} of ${cards.length} concepts`);
    }
    // The last concept of a library opens directly, without touching the first.
    const last = catalogue.clarityTracks[catalogue.clarityTracks.length - 1];
    await open(student, `/programming/${last}`);
    await student.waitForSelector('.level-card', { timeout: 45000 });
    await student.$$eval('.level-card', (list) => list[list.length - 1]
      .querySelector('.open-lesson-btn').click());
    await student.waitForFunction(
      () => (document.querySelector('.panel-title')?.textContent ?? '').trim().length > 0,
      { timeout: 20000 },
    );
    const title = await student.$eval('.panel-title', (el) => el.textContent.trim());
    expect(title.length > 0, 'the last concept did not open');
  });

  await test('AIGoPath: reference libraries, entry pages, refresh and old addresses', async () => {
    await open(student, '/programming/fundamentals');
    await student.waitForSelector('#fc-grid a', { timeout: 30000 });
    const concepts = await student.$$eval('#fc-grid a', (links) => links.length);
    expect(concepts >= 190, `Python Fundamentals lists ${concepts} concepts`);
    const entry = await student.$eval('#fc-grid a', (a) => a.getAttribute('href'));
    await student.click('#fc-grid a');
    await waitForPath(student, entry, 20000);
    await student.reload({ waitUntil: 'load' });
    await student.waitForSelector('#fc-detail h1', { timeout: 30000 });
    await open(student, '/programming/libraries');
    await student.waitForSelector('#fc-grid a', { timeout: 45000 });
    await open(student, '/programming/objects');
    await student.waitForSelector('#fc-grid a', { timeout: 30000 });
    await student.goto(`${BASE}/python-basics.html`, { waitUntil: 'load' });
    await waitForPath(student, '/programming/python-basics', 20000);
    assertClean(student, 'references');
  });

  if (process.env.E2E_PYODIDE) {
    await test('Bug Bounty and the Exam Hall run real Python', async () => {
      await open(student, '/programming/bug-bounty');
      await student.click('#bb-start-btn');
      await student.waitForSelector('.CodeMirror', { timeout: 180000 });
      await open(student, '/programming/exam');
      await student.click('#ex-start-btn');
      await student.waitForSelector('.CodeMirror', { timeout: 180000 });
      assertClean(student, 'python engine');
    });
  }

  await test('students are turned away from AIGoPath’s accounts page', async () => {
    expect(await landing(student, '/programming/accounts') === '/programming', 'a student reached the accounts page');
    expect(await landing(student, '/admin') === '/programming', 'the old /admin address let a student through');
    student.problems.length = 0;
  });
  await studentContext.close();

  /* --------------------------------------------------------------- admins */
  const adminContext = await browser.createBrowserContext();
  const admin = await newPage(adminContext);
  await test('one administrator account opens every site and every console', async () => {
    await signIn(admin, 'admin', '/programming/accounts');
    await admin.waitForFunction(() => document.querySelectorAll('#ad-stats > *').length >= 4, { timeout: 30000 });
    // Signed in once, signed in everywhere: no other sign-in page appears.
    for (const target of ['/turkish/accounts', '/kurdish/accounts', '/turkish', '/kurdish', '/learning']) {
      expect(await landing(admin, target) === target, `an administrator was turned away from ${target}`);
    }
    assertClean(admin, 'administrator session');
  });
  await adminContext.close();

  const otherDoorContext = await browser.createBrowserContext();
  const otherDoor = await newPage(otherDoorContext);
  await test('an administrator signs in at any site and adds an account to another', async () => {
    // The same account through TurkishPath's door, managing KurdishPath.
    await signIn(otherDoor, 'admin', '/turkish/accounts', 'turkish');
    await otherDoor.waitForFunction(
      () => document.querySelector('#os-main h1')?.textContent?.includes('OS Academy accounts'), { timeout: 30000 });
    await otherDoor.waitForFunction(
      (email) => document.body.innerText.includes(email), { timeout: 30000 }, ACCOUNTS.kurdishLearner.email,
    );
    const sidebar = await sidebarLinks(otherDoor);
    expect(sidebar.includes('/turkish/accounts'), 'the administrator has no accounts link');

    const email = `e2e-created-${Date.now()}@kurdishpath-qa.com`;
    await otherDoor.type('#turkish-new-email', email);
    await otherDoor.select('#turkish-new-site', 'kurdish');
    const generate = await otherDoor.$$('form button[type="button"]');
    await generate[0].click();
    const password = await otherDoor.$eval('#turkish-new-password', (input) => input.value);
    expect(password.length >= 12, 'Generate did not fill in a password');
    await otherDoor.evaluate(() => {
      const box = [...document.querySelectorAll('form input[type="checkbox"]')][0];
      if (box && box.checked) box.click();
    });
    await otherDoor.click('form button[type="submit"]');
    await otherDoor.waitForFunction(
      (value) => document.querySelector('table')?.innerText.includes(value), { timeout: 20000 }, email);
    assertClean(otherDoor, 'accounts console');

    // What was created is a KurdishPath learner: that site only.
    const newcomerContext = await browser.createBrowserContext();
    const newcomer = await newPage(newcomerContext);
    await newcomer.goto(`${BASE}/kurdish/login`, { waitUntil: 'load' });
    await newcomer.waitForSelector('#login-email');
    await newcomer.type('#login-email', email);
    await newcomer.type('#login-password', password);
    await Promise.all([waitForPath(newcomer, '/kurdish'), newcomer.click('form button[type="submit"]')]);
    expect(await landing(newcomer, '/turkish') === '/turkish/login', 'a KurdishPath account opened TurkishPath');
    newcomer.problems.length = 0;
    await newcomerContext.close();
    lastPage = otherDoor;
  });
  await otherDoorContext.close();

  /* ----------------------------------------------------- examinations */
  await test('a learner sits a graded exam from start to result', async () => {
    const examContext = await browser.createBrowserContext();
    const page = await newPage(examContext);
    try {
      await signIn(page, 'englishLearner', '/english/exams');
      // signIn only waits for the shell; the hall fetches its levels after
      // that, so wait for its heading rather than racing the request.
      await page.waitForFunction(
        () => (document.querySelector('#os-main h1')?.textContent ?? '').includes('Test what you know'),
        { timeout: 30000 },
      );
      await page.waitForSelector('.os-exam-level', { timeout: 30000 });

      // Start A1.
      await page.evaluate(() => {
        const card = [...document.querySelectorAll('.os-exam-level')]
          .find((el) => el.textContent.includes('A1'));
        card.querySelector('button').click();
      });
      await page.waitForFunction(() => /\/english\/exams\/\d+$/.test(location.pathname),
                                 { timeout: 30000 });
      await page.waitForSelector('.os-exam-option', { timeout: 30000 });

      const paper = await page.evaluate(() => ({
        pips: document.querySelectorAll('.os-exam-pip').length,
        options: document.querySelectorAll('.os-exam-option').length,
        // The answer key must not be anywhere in the delivered page.
        leaksKey: /answer_index/.test(document.documentElement.innerHTML),
      }));
      expect(paper.pips === 40, `the paper has ${paper.pips} questions, expected 40`);
      expect(paper.options >= 3, 'the question has no options');
      expect(!paper.leaksKey, 'the answer key reached the browser before submission');

      // Answer every question, walking the palette.
      for (let i = 0; i < 40; i += 1) {
        await page.evaluate((index) => {
          document.querySelectorAll('.os-exam-pip')[index].click();
        }, i);
        await page.waitForSelector('.os-exam-option', { timeout: 10000 });
        await page.evaluate(() => document.querySelector('.os-exam-option').click());
        await sleep(40);
      }
      const answered = await page.evaluate(
        () => document.querySelectorAll('.os-exam-pip--done').length);
      expect(answered === 40, `only ${answered} of 40 answers were recorded`);

      // Submit through the confirmation dialog.
      await page.evaluate(() => {
        [...document.querySelectorAll('button')]
          .find((b) => b.textContent.trim() === 'Submit').click();
      });
      await page.waitForSelector('.os-modal', { timeout: 10000 });
      await page.evaluate(() => {
        [...document.querySelectorAll('.os-modal button')]
          .find((b) => b.textContent.includes('Submit exam')).click();
      });

      await page.waitForFunction(
        () => document.querySelector('.os-exam-verdict') !== null, { timeout: 30000 });
      const result = await page.evaluate(() => ({
        verdict: document.querySelector('.os-exam-verdict').textContent,
        score: document.querySelector('.os-exam-score__value').textContent,
        reviewed: document.querySelectorAll('.os-exam-review__item').length,
        showsKey: document.body.innerText.includes('correct answer'),
      }));
      expect(result.score === '40', `scored ${result.score}, expected 40 correct`);
      expect(result.verdict.includes('Passed'), `verdict was "${result.verdict}"`);
      expect(result.reviewed === 40, 'the review does not list every question');
      expect(result.showsKey, 'the answer key is missing from the review');
      assertClean(page, 'exam result');
    } finally {
      await examContext.close();
      lastPage = null;
    }
  });

  await test('the examination bank is an administrator’s page only', async () => {
    const learnerContext = await browser.createBrowserContext();
    const learner = await newPage(learnerContext);
    try {
      await signIn(learner, 'turkishLearner', '/turkish');
      expect(await landing(learner, '/turkish/exam-bank') === '/turkish',
             'a learner reached the examination bank');
    } finally {
      await learnerContext.close();
    }

    const adminContext = await browser.createBrowserContext();
    const admin = await newPage(adminContext);
    try {
      await signIn(admin, 'admin', '/turkish', 'turkish');
      await open(admin, '/turkish/exam-bank');
      await admin.waitForFunction(
        () => document.querySelectorAll('.os-bank-level').length > 0, { timeout: 30000 });
      const seen = await state(admin);
      expect(seen.h1.includes('Examination banks'), `the bank did not open: "${seen.h1}"`);
      expect(seen.text.includes('TurkishPath') && seen.text.includes('EnglishPath'),
             'the bank console does not show every site');
      assertClean(admin, 'examination bank');
    } finally {
      await adminContext.close();
      lastPage = null;
    }
  });

  /* --------------------------------------------------------------- phones */
  await test('a new learner signs up, pays, and the course opens after verification', async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    const email = `e2e-buyer-${randomBytes(4).toString('hex')}@englishpath-qa.com`;
    const password = secret();
    let step = 'start';
    try {
      // Sign up on EnglishPath's own page.
      step = "Sign up on EnglishPath's own page.";
      await open(page, '/english/signup');
      await page.type('#signup-name', 'E2E Buyer');
      await page.type('#signup-email', email);
      await page.type('#signup-password', password);
      await page.type('#signup-confirm', password);
      await page.click('#signup-terms');
      await page.click('form button[type="submit"]');
      await page.waitForFunction(() => document.body.innerText.includes('Your account is ready'), { timeout: 30000 });
      // Without a destination of its own, sign-up continues to the course it belongs to.
      const afterSignUp = await page.$eval('#os-main a.os-btn--platform', (a) => a.getAttribute('href'));
      expect(afterSignUp === '/courses/learn-english', `after sign-up, Continue went to ${afterSignUp}`);

      // Signed in, but the course is locked: the server sends the learner to buy it.
      step = 'Signed in, but the course is locked: the server sends the learner to buy it.';
      await page.goto(`${BASE}/english/lessons`, { waitUntil: 'load' });
      await page.waitForFunction(() => location.pathname === '/courses', { timeout: 30000 });
      await page.waitForFunction(() => document.body.innerText.includes('does not include the English course yet'), { timeout: 30000 });
      page.problems.length = 0;

      // The welcome email carries the verification link (written to the outbox in tests).
      step = 'The welcome email carries the verification link (written to the outbox in tests).';
      let link = null;
      for (let i = 0; i < 40 && !link; i += 1) {
        const dir = path.join(TMP, 'outbox');
        const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
        for (const file of files) {
          // Saved as a real email: quoted-printable, so undo soft line breaks and =XX escapes.
          const text = fs.readFileSync(path.join(dir, file), 'utf8')
            .replace(/=\r?\n/g, '')
            .replace(/=([0-9A-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
          if (!text.includes(email)) continue;
          const match = text.match(/\/english\/verify-email\?token=([A-Za-z0-9_-]+)/);
          if (match) link = `/english/verify-email?token=${match[1]}`;
        }
        if (!link) await sleep(500);
      }
      expect(link, 'no verification email was written');
      await open(page, link);
      await page.waitForFunction(() => document.body.innerText.includes('verified'), { timeout: 30000 });
      const afterVerify = await page.$eval('#os-main a.os-btn--platform', (a) => a.getAttribute('href'));
      expect(afterVerify === '/courses/learn-english', `after verification, Continue went to ${afterVerify}`);

      // Checkout: the price and the payment method, then the exact amount.
      step = 'Checkout: the price and the payment method, then the exact amount.';
      await open(page, '/checkout/englishpath');
      await page.waitForFunction(() => document.body.innerText.includes('Continue to payment'), { timeout: 30000 });
      const summary = await state(page);
      expect(summary.text.includes('$300.00'), 'the checkout does not show the $300 price');
      expect(summary.text.includes('TEST MODE'), 'test mode is not announced');
      await page.evaluate(() => [...document.querySelectorAll('button')]
        .find((b) => b.textContent.includes('Continue to payment')).click());
      await page.waitForSelector('[data-testid="pay-amount"]', { timeout: 30000 });
      const pay = await page.evaluate(() => ({
        amount: document.querySelector('[data-testid="pay-amount"]').textContent.trim(),
        address: document.querySelector('[data-testid="pay-address"]').textContent.trim(),
        network: document.querySelector('[data-testid="pay-network"]').textContent.trim(),
        status: document.querySelector('[data-testid="purchase-status"]').textContent.trim(),
        qr: Boolean(document.querySelector('.os-qr svg rect')),
      }));
      expect(/^300\.\d{1,3}$/.test(pay.amount) && pay.amount !== '300.00', `amount ${pay.amount} carries no identifier`);
      expect(pay.address === 'TEST-ONLY-E2E-ADDRESS-NOT-A-WALLET', `address ${pay.address}`);
      expect(pay.network.includes('TRC-20'), `network ${pay.network}`);
      expect(pay.status === 'Waiting for payment', `status ${pay.status}`);
      expect(pay.qr, 'no QR code');

      // A deposit arrives (the simulated provider) and the server's worker finds it.
      step = "A deposit arrives (the simulated provider) and the server's worker finds it.";
      const adminToken = (await (await fetch(`${BASE}/api/programming/auth/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: ACCOUNTS.admin.email, password: ACCOUNTS.admin.password }),
      })).json()).access_token;
      const simulated = await fetch(`${BASE}/api/programming/admin/commerce/test/deposits`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
        body: JSON.stringify({ amount: pay.amount }),
      });
      expect(simulated.status === 201, `simulating the deposit answered ${simulated.status}`);

      await page.waitForFunction(
        () => document.querySelector('[data-testid="purchase-status"]')?.textContent.includes('Payment confirmed'),
        { timeout: 60000 },
      );
      await page.waitForFunction(() => document.body.innerText.includes('OS Academy English is unlocked'), { timeout: 30000 });

      // The course opens — and stays open after a reload.
      step = 'The course opens — and stays open after a reload.';
      await open(page, '/english');
      const opened = await state(page);
      expect(opened.pathname.startsWith('/english'), `the course did not open (at ${opened.path})`);
      await page.reload({ waitUntil: 'load' });
      await page.waitForSelector('#os-main', { timeout: 30000 });
      await sleep(500);
      expect((await state(page)).pathname.startsWith('/english'), 'the course closed again after a reload');

      // My courses shows the course as paid, and the purchase.
      step = 'My courses shows the course as paid, and the purchase.';
      await open(page, '/my-courses');
      await page.waitForFunction(() => document.body.innerText.includes('Payment confirmed'), { timeout: 30000 });
      expect((await state(page)).text.includes('Paid'), 'My courses does not show the course as paid');
      assertClean(page, 'buying a course');
    } catch (error) {
      throw new Error(`at step "${step}": ${error.message}`, { cause: error });
    } finally {
      await context.close();
    }
  });

  await test('the administrator sees the sale in the payments console', async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    try {
      await signIn(page, 'admin', '/admin/payments');
      // The stat labels are styled in capitals, which innerText reports as such.
      await page.waitForFunction(() => document.body.innerText.toLowerCase().includes('gross confirmed sales'),
        { timeout: 30000 });
      const overview = await state(page);
      expect(overview.text.includes('$300.00'), 'the confirmed sale is not in the overview');
      expect(overview.text.includes('TEST ENVIRONMENT'), 'the test environment is not announced');
      await page.evaluate(() => [...document.querySelectorAll('[role="tab"]')]
        .find((t) => t.textContent === 'Purchases').click());
      await page.waitForFunction(() => document.body.innerText.includes('OSA-'), { timeout: 30000 });
      assertClean(page, 'payments console');
    } catch (error) {
      const seen = await page.evaluate(() => `${location.pathname} :: ${document.body.innerText.slice(0, 600)}`)
        .catch(() => '(page closed)');
      throw new Error(`${error.message}
      page: ${seen.replace(/\s+/g, ' ')}
      problems: ${page.problems.join(' | ')}`, { cause: error });
    } finally {
      await context.close();
    }
  });

  const phoneContext = await browser.createBrowserContext();
  const phone = await newPage(phoneContext, { mobile: true });

  await test('phones get the tab bar and the navigation drawer', async () => {
    await signIn(phone, 'turkishLearner', '/turkish');
    const layout = await phone.evaluate(() => ({
      tabbar: getComputedStyle(document.querySelector('.os-tabbar')).display !== 'none',
      sidebar: getComputedStyle(document.querySelector('aside.os-sidebar')).display !== 'none',
    }));
    expect(layout.tabbar, 'the tab bar is hidden on a phone');
    expect(!layout.sidebar, 'the desktop sidebar is showing on a phone');
    await phone.click('.os-header__menu');
    await phone.waitForSelector('#os-drawer nav a[href="/turkish/alphabet"]', { timeout: 10000 });
    await phone.keyboard.press('Escape');
    await phone.waitForFunction(() => !document.querySelector('#os-drawer'), { timeout: 10000 });
    assertClean(phone, 'phone navigation');
  });

  await test('no page scrolls sideways on a phone', async () => {
    const wide = [];
    const measure = async (url) => {
      await open(phone, url);
      const { overflow } = await state(phone);
      if (overflow > 1) wide.push(`${url} is ${overflow}px too wide`);
    };
    for (const url of ['/', '/courses', '/courses/artificial-intelligence', '/courses/learn-kurdish', '/how-it-works',
      '/learning-paths', '/about', '/login', '/programming/login', '/kurdish/login', '/learning', '/settings',
      '/turkish', '/turkish/levels/a1', '/turkish/vocabulary']) {
      await measure(url);
    }
    await signIn(phone, 'kurdishLearner', '/kurdish');
    for (const url of ['/kurdish', '/kurdish/vocabulary']) await measure(url);
    await signIn(phone, 'programmingStudent', '/programming');
    for (const url of ['/programming', '/programming/python-basics', '/programming/fundamentals',
      '/programming/exam', '/programming/ai-clarity', '/programming/ui-clarity']) {
      await measure(url);
    }
    expect(wide.length === 0, wide.join('\n'));
    assertClean(phone, 'phone layouts');
  });
  await phoneContext.close();
} catch (error) {
  console.error(`\n  The suite could not run: ${error.stack ?? error}`);
  exitCode = 1;
} finally {
  await browser?.close().catch(() => undefined);
  await new Promise((resolve) => {
    if (server.exitCode !== null) return resolve();
    server.once('exit', resolve);
    server.kill();
    setTimeout(resolve, 5000);
  });
  fs.closeSync(serverLog);
  fs.rmSync(TMP, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}

const failed = results.filter((r) => !r.ok);
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(results, null, 2));
console.log(`\n  ${results.length - failed.length} passed, ${failed.length} failed`
  + `${process.env.E2E_PYODIDE ? '' : ' (set E2E_PYODIDE=1 to include the in-browser Python engine)'}\n`);
process.exit(failed.length || exitCode ? 1 : 0);
