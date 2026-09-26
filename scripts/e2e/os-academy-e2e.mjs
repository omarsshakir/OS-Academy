/**
 * OS Academy end-to-end suite.
 *
 *   npm run build
 *   npm run test:e2e
 *
 * Starts the real server (backend/run.py) on a throwaway database with QA
 * accounts — one academy-wide account per person, each enrolled in its
 * courses — whose passwords are generated for this run and never written
 * anywhere. One account is seeded as it was before accounts were
 * academy-wide (two site accounts, one course paid for) and upgraded by the
 * real migration. It serves the built app from dist/ and drives Chrome through:
 *
 *   - the home page, the one sign-in page and each course's view of it;
 *   - the server gates for every site's pages, code and data files;
 *   - enrollment: an account opens the courses it is enrolled in and no
 *     other, from whichever page it signs in; signing out ends it everywhere;
 *   - one account collecting courses while an administrator grants, reviews
 *     and revokes them (scenarios 1-8), and a migrated paid account keeping
 *     its courses and progress (scenarios 9-10);
 *   - every page in each site's sidebar, lessons, references, real Python,
 *     the account consoles (including creating an account through one),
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
  // Every account is academy-wide. `courses` are the courses it is enrolled
  // in; `site` is the course sign-in page it uses by default (any would do).
  admin: { site: 'programming', email: 'e2e-admin@osacademy-qa.com', password: secret(), role: 'admin', courses: [] },
  programmingStudent: { site: 'programming', email: 'e2e-student@aigopath-qa.com', password: secret(), role: 'student', courses: ['programming'] },
  turkishLearner: { site: 'turkish', email: 'e2e-learner@turkishpath-qa.com', password: secret(), role: 'student', courses: ['turkish'] },
  kurdishLearner: { site: 'kurdish', email: 'e2e-learner@kurdishpath-qa.com', password: secret(), role: 'student', courses: ['kurdish'] },
  englishLearner: { site: 'english', email: 'e2e-learner@englishpath-qa.com', password: secret(), role: 'student', courses: ['english'] },
  // One account holding all three language courses.
  languageLearner: { site: 'turkish', email: 'e2e-languages@osacademy-qa.com', password: secret(), role: 'student', courses: ['turkish', 'kurdish', 'english'] },
  // Scenarios 1-8: a new account, given courses one by one by an administrator.
  multiLearner: { site: 'programming', email: 'e2e-multi@osacademy-qa.com', password: secret(), role: 'student', courses: [] },
  // Two of the six technology courses, bought individually: the shape that
  // used to open all six, and that My Learning used to list all six for.
  twoTechCourses: {
    site: 'programming', email: 'e2e-two-tech@osacademy-qa.com', password: secret(), role: 'student',
    courses: [], products: ['python-programming', 'cybersecurity'],
  },
  // Holds every course AND owes a password change: the shape that used to
  // produce one "choose a new <course> password" notification per course.
  passwordChange: {
    site: 'programming', email: 'e2e-pwchange@osacademy-qa.com', password: secret(), role: 'student',
    courses: ['programming', 'turkish', 'kurdish', 'english'], mustChangePassword: true,
  },
};
// Scenarios 9-10: a learner from before accounts were academy-wide, with an
// English account (the course paid for) and a Turkish one (granted) under one
// address. Seeded at revision 0004 and upgraded by migration 0005, which makes
// them one account with the English account's password.
const LEGACY = { site: 'english', email: 'e2e-legacy@osacademy-qa.com', password: secret(), role: 'student' };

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
import datetime as dt, json, os, secrets, sys
from types import SimpleNamespace
sys.path.insert(0, os.getcwd())
from alembic import command
from backend.app.database import SessionLocal, _alembic_config, create_all, engine
from backend.app.enrollment import grant, grant_admin_created
from sqlalchemy import text
from backend.app.config import settings
from backend.app.models import CourseEnrollment, Payment, PlatformProgress, Product, Purchase, User
from backend.app.security import hash_password

# ---- before accounts were academy-wide (revision 0004) -------------------
with engine.connect() as conn:
    command.upgrade(_alembic_config(conn), "0004")
    conn.commit()
legacy = json.loads(os.environ["E2E_LEGACY"])
now = dt.datetime.now(dt.timezone.utc)
db = SessionLocal()
# Read column by column, like the accounts below: the schema is still at 0004
# here, and the models describe the newest one. Selecting products through the
# ORM would ask for columns later revisions add.
product = {slug: SimpleNamespace(id=pid, title=title) for slug, pid, title in db.execute(
    text("SELECT slug, id, title FROM products")).all()}

# These two accounts are written as revision 0004 knew them — column by column,
# not through the models, which describe the newest schema.
def old_account(site, password, created, last_login):
    db.execute(text(
        "INSERT INTO users (site, email, email_display, full_name, role, password_hash, "
        "is_active, must_change_password, failed_attempts, created_at, last_login_at, "
        "signup_source) VALUES (:site, :email, :email, 'E2E Legacy', 'student', :hash, 1, 0, 0, "
        ":created, :login, 'admin')"),
        {"site": site, "email": legacy["email"], "hash": hash_password(password),
         "created": created, "login": last_login})
    return db.execute(text("SELECT id FROM users WHERE site = :site AND email = :email"),
                      {"site": site, "email": legacy["email"]}).scalar()

english_id = old_account("english", legacy["password"], now - dt.timedelta(days=90),
                         now - dt.timedelta(days=1))
turkish_id = old_account("turkish", secrets.token_urlsafe(24), now - dt.timedelta(days=120),
                         now - dt.timedelta(days=30))
paid = Purchase(public_id="OSA-E2ELEGACY1", user_id=english_id, buyer_site="english",
                buyer_email=legacy["email"], product_id=product["englishpath"].id,
                product_title=product["englishpath"].title, price_cents=30000, currency="USD",
                token=settings.PAYMENT_TOKEN, network=settings.PAYMENT_NETWORK,
                receiving_address=settings.PAYMENT_RECEIVING_ADDRESS,
                amount_due_micros=300_137_000, environment="test", status="confirmed",
                created_at=now - dt.timedelta(days=60), confirmed_at=now - dt.timedelta(days=60),
                expires_at=now - dt.timedelta(days=59))
db.add(paid)
db.flush()
# The deposit that paid for it, final long ago, as the payment worker records one.
db.add(Payment(environment="test", provider="simulated", provider_ref="e2e-legacy-deposit",
               tx_hash="e2e" + "0" * 61, token=paid.token, network=paid.network,
               to_address=paid.receiving_address, amount_micros=paid.amount_due_micros,
               provider_state="2", confirmations=20, provider_ts=now - dt.timedelta(days=60),
               first_seen_at=now - dt.timedelta(days=60), final_at=now - dt.timedelta(days=60),
               purchase_id=paid.id, match_status="matched"))
db.add_all([
    CourseEnrollment(user_id=english_id, product_id=product["englishpath"].id, source="purchase",
                     status="active", purchase_id=paid.id, environment="test",
                     reason="Payment confirmed.", enrolled_at=now - dt.timedelta(days=60)),
    CourseEnrollment(user_id=turkish_id, product_id=product["turkishpath"].id, source="admin_granted",
                     status="active", reason="Granted before accounts were academy-wide.",
                     enrolled_at=now - dt.timedelta(days=120)),
    PlatformProgress(user_id=english_id, platform="english", revision=7,
                     data={"englishpath:v1:e2e-legacy": "kept-english"}, size_bytes=64),
    PlatformProgress(user_id=turkish_id, platform="turkish", revision=4,
                     data={"turkishpath:v1:e2e-legacy": "kept-turkish"}, size_bytes=64),
])
db.commit()
db.close()

# ---- the upgrade: migration 0005 and anything after it --------------------
create_all()
db = SessionLocal()
for account in json.loads(os.environ["E2E_ACCOUNTS"]):
    # Every account is academy-wide; a learner is enrolled in its courses, as
    # an administrator's grant would. The buying journey below uses a brand-new
    # account instead.
    user = User(site="all", email=account["email"], email_display=account["email"],
                full_name="E2E " + account["role"].title(), role=account["role"],
                password_hash=hash_password(account["password"]),
                must_change_password=bool(account.get("mustChangePassword")))
    db.add(user)
    db.flush()
    for course in account["courses"]:
        grant_admin_created(db, user, None, "e2e seed", site=course)
    # Individual courses, named by the product that sells each one.
    for slug in account.get("products", []):
        product = db.query(Product).filter(Product.slug == slug).one()
        grant(db, user=user, product=product, source="admin_granted", reason="e2e seed")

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
  env: { ...serverEnv, E2E_ACCOUNTS: JSON.stringify(Object.values(ACCOUNTS)), E2E_LEGACY: JSON.stringify(LEGACY) },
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
  // The layout viewport, not window.innerWidth: on a phone Chrome widens
  // innerWidth to whatever the page demands, which hides the overflow.
  overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  text: document.body.innerText,
}));

const waitForPath = (page, pathname, timeout = 30000) => page.waitForFunction(
  (target) => location.pathname === target, { timeout }, pathname,
);

/** Signs in through a course's sign-in page and waits to arrive at `next`. */
async function signIn(page, key, next, from) {
  const account = key === 'legacy' ? LEGACY : ACCOUNTS[key];
  const target = next ?? `/${account.site}`;
  // `from` is the sign-in page to use. Accounts are academy-wide, so any
  // course's page signs in to the same account.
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

/** Ends this browser's session, so another account can sign in. */
async function signOut(page) {
  await page.evaluate(() => fetch('/api/programming/auth/logout', { method: 'POST', credentials: 'same-origin' }));
  await page.goto(`${BASE}/`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('#os-main', { timeout: 30000 });
}

/** The courses My Learning shows, by course slug (active and unavailable). */
const myCourses = (page, selector = '[data-testid^="my-course-"]') => page.$$eval(
  selector, (cards) => cards.map((card) => card.dataset.testid.replace('my-course-', '')).sort(),
);

/** Signs an account in through the API, for checks that are not about a page. */
async function apiToken(key) {
  const account = ACCOUNTS[key];
  const response = await fetch(`${BASE}/api/programming/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: account.email, password: account.password }),
  });
  expect(response.status === 200, `${key} could not sign in through the API (${response.status})`);
  return (await response.json()).access_token;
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
      'Python Programming Basics', 'Artificial Intelligence', 'Cybersecurity', 'Data Analysis',
      'Learn Turkish', 'Learn English', 'Learn Kurdish', 'Coming soon']) {
      expect(now.text.toUpperCase().includes(text.toUpperCase()), `home page is missing "${text}"`);
    }
    const leaked = now.text.match(INTERNAL_NAMES);
    expect(!leaked, `the home page shows the internal name "${leaked?.[0]}"`);
    // The catalogue's own counts and the interest grid are gone from the home page.
    for (const gone of ['Explore by interest', 'What do you want to learn?', 'courses available',
      'hands-on coding levels', 'words across three languages', 'CEFR levels, A1 to C1+']) {
      expect(!now.text.includes(gone), `the home page still shows "${gone}"`);
    }
    expect(!(await guest.$('.ac-interests')), 'the interest grid is still in the page');
    expect(!(await guest.$('.ac-hero__highlights')), 'the hero statistics are still in the page');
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

  await test('the home page promotes the technology package, priced by the server', async () => {
    await open(guest, '/');
    await guest.waitForSelector('.ac-feature--package', { timeout: 30000 });

    const section = await guest.evaluate(() => {
      const block = document.getElementById('featured-title')?.closest('section');
      const cards = [...(block?.querySelectorAll('.ac-feature') ?? [])];
      const pack = block?.querySelector('.ac-feature--package');
      return {
        heading: document.getElementById('featured-title')?.textContent?.trim() ?? '',
        titles: cards.map((c) => c.querySelector('.ac-feature__title')?.textContent?.trim() ?? ''),
        href: pack?.getAttribute('href') ?? '',
        price: pack?.querySelector('.ac-feature__price b')?.textContent?.trim() ?? '',
        terms: pack?.querySelector('.ac-feature__price span')?.textContent?.trim() ?? '',
        note: pack?.querySelector('.ac-feature__note')?.textContent?.replace(/\s+/g, ' ').trim() ?? '',
        cta: pack?.querySelector('.ac-feature__cta')?.textContent?.trim() ?? '',
        text: (pack?.textContent ?? '').replace(/\s+/g, ' ').trim(),
        art: pack?.querySelector('.ac-feature__art img')?.getAttribute('src') ?? '',
        artLoaded: pack?.querySelector('.ac-feature__art img')?.naturalWidth ?? 0,
        artAlt: pack?.querySelector('.ac-feature__art img')?.getAttribute('alt'),
        courseArt: [...document.querySelectorAll('.ac-feature:not(.ac-feature--package) .ac-feature__art img')]
          .map((i) => i.getAttribute('src')),
      };
    });

    expect(/popular places to begin/i.test(section.heading),
      `the section is headed "${section.heading}"`);
    // The package leads, and Python is no longer promoted here — it is still
    // in the catalogue and in the technology grid further down the page.
    expect(section.titles[0] === 'Full Technology Courses',
      `the section opens with: ${section.titles.join(', ')}`);
    expect(!section.titles.includes('Python Programming Basics'),
      `Python is still promoted here: ${section.titles.join(', ')}`);

    // The price on the card is the price the server holds for the product —
    // read from the API and compared, so a figure written into the page would
    // fail this test.
    const product = await guest.evaluate(async () => {
      const body = await (await fetch('/api/commerce/products')).json();
      const found = body.products.find((p) => p.slug === 'aigopath');
      return { title: found?.title, price: found?.price_usd, terms: found?.installment_terms };
    });
    const expected = `$${Number(product.price.split('.')[0]).toLocaleString('en-US')}.00`;
    expect(section.price === expected,
      `the card shows ${section.price}, the server says ${expected}`);
    expect(section.titles[0] === product.title,
      `the card is titled "${section.titles[0]}", the product is "${product.title}"`);
    expect(/enroll now/i.test(section.cta), `the call to action reads "${section.cta}"`);

    // The instalment terms, stated the way they actually work.
    expect(/\$300\.00\/day . 10 payments/.test(section.terms),
      `the terms read "${section.terms}"`);
    expect(product.terms.installments === 10 && product.terms.installment_usd === '300.00',
      `the server's terms are ${JSON.stringify(product.terms)}`);
    expect(/nothing is charged automatically/.test(section.note),
      `the card does not say payments are sent by the learner: "${section.note}"`);
    expect(/open once all \$3,000\.00 has been verified/.test(section.note),
      `the card does not state the access condition: "${section.note}"`);
    // An enrolment in the whole curriculum: what is open now, what is included
    // and coming, and that neither needs a second payment.
    expect(/6 of the 10 are open now/.test(section.note),
      `the card does not say what is open today: "${section.note}"`);
    expect(/included in your enrolment and open as they are released/.test(section.note),
      `the card does not say the rest are included: "${section.note}"`);
    expect(/no second payment/.test(section.note),
      `the card does not rule out a second payment: "${section.note}"`);

    // And none of the things it must never say.
    expect(!/month/i.test(section.text), `the card mentions a month: ${section.text.slice(0, 160)}`);
    expect(!/instant/i.test(section.text), 'the card promises instant access');
    // The saving is real now that the package opens all ten, and it must be
    // the arithmetic of the server's own course prices, not a figure typed in.
    const sums = await guest.evaluate(async () => {
      const courses = (await (await fetch('/api/commerce/courses')).json()).courses;
      const products = (await (await fetch('/api/commerce/products')).json()).products;
      const pack = products.find((p) => p.slug === 'aigopath');
      const price = (s) => Math.round(Number.parseFloat(s) * 100);
      const listed = new Map(courses.map((c) => [c.slug, c.list_price_usd]));
      return {
        individually: pack.courses.reduce((n, c) => n + price(listed.get(c.slug)), 0),
        together: price(pack.price_usd),
      };
    });
    const saving = sums.individually - sums.together;
    expect(sums.individually === 360_000 && sums.together === 300_000 && saving === 60_000,
      `the server's own arithmetic is ${JSON.stringify(sums)}`);
    const money = (cents) => `$${(cents / 100).toLocaleString('en-US')}.00`;
    expect(section.text.includes(money(sums.individually)),
      `the card does not show the individual value: ${section.text.slice(0, 220)}`);
    expect(section.text.includes(`save ${money(saving)}`),
      `the card does not state the saving: ${section.text.slice(0, 220)}`);

    // The call to action uses the existing checkout for the existing product.
    expect(decodeURIComponent(section.href).includes('/checkout/aigopath'),
      `the package card links to "${section.href}"`);

    // The package draws its own picture, not one borrowed from a course it
    // opens — otherwise the package would look like that course.
    expect(section.art === '/course-art/aigopath.webp',
      `the package card's artwork is "${section.art}"`);
    expect(section.artLoaded > 0, 'the package artwork did not load');
    expect(section.artAlt === '', `the package artwork's alt text is "${section.artAlt}"`);
    expect(!section.courseArt.includes(section.art),
      `the package shares a picture with a course card: ${section.courseArt.join(', ')}`);

    // Python is still on the page, and still its own course.
    expect(await guest.$('#os-main a[href="/courses/python-programming"]'),
      'Python Programming Basics is no longer linked from the home page at all');
    assertClean(guest, 'featured package');
  });

  await test('course discovery: search, filters, a course page and the academy pages', async () => {
    await open(guest, '/courses?q=python');
    // Python is the $100 course; the others cost more, and the package is $3,000.
    await guest.waitForFunction(() => document.body.innerText.includes('$100'), { timeout: 30000 });
    expect(await guest.$('#os-main a[href="/courses/python-programming"]'), 'searching for python does not list Python Programming Basics');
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
    // Each technology course is bought on its own now, so Artificial
    // Intelligence checks out as itself rather than as the whole bundle.
    expect(
      enroll === `/signup?next=${encodeURIComponent('/checkout/artificial-intelligence')}`,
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

  await test('the Legal Center publishes every policy, and the pages that ask for consent link to them', async () => {
    const POLICIES = [
      ['/legal/terms', 'Terms of Service'],
      ['/legal/privacy', 'Privacy Policy'],
      ['/legal/courses', 'Course & Enrollment Policy'],
      ['/legal/payments', 'Payments & Refund Policy'],
      ['/legal/exams', 'Examination Policy'],
      ['/legal/accounts', 'Account & Security Policy'],
      ['/legal/cookies', 'Cookie & Technology Policy'],
    ];

    // The landing page offers every policy, and nothing else.
    await open(guest, '/legal');
    const centre = await state(guest);
    expect(centre.h1 === 'Legal Center', `the Legal Center's heading was "${centre.h1}"`);
    const cards = await guest.$$eval('.os-doc-card', (list) => list.map((a) => ({
      href: a.getAttribute('href'), title: a.querySelector('.os-doc-card__title')?.textContent.trim(),
    })));
    expect(cards.length === POLICIES.length,
      `the Legal Center offers ${cards.length} policies: ${cards.map((c) => c.title).join(', ')}`);
    for (const [href, title] of POLICIES) {
      expect(cards.some((card) => card.href === href && card.title === title),
        `the Legal Center has no card for ${title} (${href})`);
    }
    assertClean(guest, 'legal centre');

    // Each policy renders, names itself, and carries its version and dates.
    for (const [href, title] of POLICIES) {
      await open(guest, href);
      const now = await state(guest);
      expect(now.h1 === title, `${href} is headed "${now.h1}", not "${title}"`);
      expect(!now.errorState, `${href} rendered an error state`);
      expect(now.text.includes('Version 1.0'), `${href} does not carry its version`);
      expect(/Effective \d+ \w+ \d{4}/.test(now.text), `${href} does not carry an effective date`);
      expect(/Last updated \d+ \w+ \d{4}/.test(now.text), `${href} does not carry a last-updated date`);
      // Its contents list must lead somewhere: every entry is a real section.
      const contents = await guest.evaluate(() => {
        const links = [...document.querySelectorAll('.os-doc-toc a[href^="#"]')];
        return {
          count: links.length,
          broken: links.map((a) => a.getAttribute('href'))
            .filter((id) => !document.getElementById(id.slice(1))),
        };
      });
      expect(contents.count > 0, `${href} has no table of contents`);
      expect(contents.broken.length === 0,
        `${href} has contents entries pointing at nothing: ${contents.broken.join(', ')}`);
      assertClean(guest, href);
    }

    // A published policy must read as finished. No placeholder marker, no
    // token that failed to resolve, no announcement that the wording is
    // pending — a learner reading a policy sees prose or nothing.
    for (const [href] of POLICIES) {
      await open(guest, href);
      const page = await state(guest);
      for (const unfinished of ['to be provided', '{{', '}}', 'TODO', 'TBD', 'Lorem ipsum',
        '[Owner', '[Address', '[Refund', '[INSERT', 'PLACEHOLDER', 'to be completed',
        'still to be set', 'before launch']) {
        expect(!page.text.includes(unfinished),
          `${href} shows unfinished template text: "${unfinished}"`);
      }
      const gaps = await guest.$$eval('.os-doc__gap', (list) => list.length);
      expect(gaps === 0, `${href} renders ${gaps} unresolved placeholder marker(s)`);
    }

    // No policy may claim something the academy does not do. These are the
    // inventions a generated policy reaches for first.
    await open(guest, '/legal/cookies');
    const cookies = await state(guest);
    for (const invented of ['Google Analytics', 'Meta Pixel', 'Facebook', 'advertising partners']) {
      expect(!cookies.text.includes(invented),
        `the cookie policy claims "${invented}", which the academy does not use`);
    }
    // ...and it must disclose the ones it does. The audit found the policy
    // claiming the academy served its own fonts and code while the browser was
    // fetching typefaces and the Python engine from two other services.
    for (const disclosed of ['Typefaces', 'Python runtime', 'AI tutor', 'Kurdish speech']) {
      expect(cookies.text.includes(disclosed),
        `the cookie policy does not disclose "${disclosed}", which the browser really contacts`);
    }

    // The three addresses the Legal Center replaced still lead to it.
    for (const [from, to] of [['/terms', '/legal/terms'], ['/privacy', '/legal/privacy'],
      ['/refunds', '/legal/payments']]) {
      await open(guest, from);
      const landed = await guest.evaluate(() => location.pathname);
      expect(landed === to, `${from} went to ${landed}, not ${to}`);
    }

    // The footer reaches every policy, from any page.
    await open(guest, '/');
    const footer = await guest.evaluate(() => {
      const heading = [...document.querySelectorAll('.os-footer__heading')]
        .find((h) => h.textContent.trim() === 'Legal');
      return [...(heading?.parentElement?.querySelectorAll('a[href]') ?? [])]
        .map((a) => a.getAttribute('href'));
    });
    expect(footer.includes('/legal'), 'the footer does not link to the Legal Center');
    for (const [href] of POLICIES) {
      expect(footer.includes(href), `the footer does not link to ${href}`);
    }

    // Sign-up asks for consent, and the policies it names can be read first.
    await signOut(guest);
    await open(guest, '/signup');
    const consent = await guest.evaluate(() => {
      const label = document.querySelector('label[for="signup-terms"]');
      const box = document.getElementById('signup-terms');
      return {
        checked: box?.checked ?? null,
        text: (label?.textContent ?? '').replace(/\s+/g, ' ').trim(),
        links: [...(label?.querySelectorAll('a[href]') ?? [])].map((a) => a.getAttribute('href')),
      };
    });
    expect(consent.checked === false, 'the sign-up consent box is ticked before the learner ticks it');
    expect(consent.links.includes('/legal/terms') && consent.links.includes('/legal/privacy'),
      `sign-up links to ${consent.links.join(', ')}`);
    assertClean(guest, 'signup consent');
  });

  await test('courses are sold one at a time, with the bundle shown as a bundle', async () => {
    const TECHNOLOGY = ['python-programming', 'artificial-intelligence', 'cybersecurity',
      'data-analysis', 'application-development', 'user-interface-development'];

    // Every technology course has its own price and its own checkout. The
    // prices differ by course now, so each is checked against its own.
    const PRICE = {
      'python-programming': '$100.00',
      'artificial-intelligence': '$300.00',
      cybersecurity: '$300.00',
      'data-analysis': '$500.00',
      'application-development': '$300.00',
      'user-interface-development': '$300.00',
    };
    for (const slug of TECHNOLOGY) {
      await open(guest, `/courses/${slug}`);
      const page = await state(guest);
      expect(page.text.includes(PRICE[slug]),
        `${slug} does not show its own ${PRICE[slug]} price`);
      const enroll = await guest.$eval('.ac-enroll .os-btn--primary',
        (el) => el.getAttribute('href') ?? el.textContent.trim());
      expect(decodeURIComponent(enroll).includes(`/checkout/${slug}`),
        `${slug} checks out as ${enroll}`);
    }

    // The package is a product, and says what it contains and how it is paid.
    const bundle = await guest.evaluate(async () => {
      const answer = await fetch('/api/commerce/products');
      const body = await answer.json();
      const found = body.products.find((p) => p.slug === 'aigopath');
      return {
        title: found?.title,
        price: found?.price_usd,
        terms: found?.installment_terms ?? null,
        courses: (found?.courses ?? []).map((c) => c.slug),
      };
    });
    expect(bundle.title === 'Full Technology Courses', `the package is called "${bundle.title}"`);
    expect(bundle.price === '3000.00', `the package costs ${bundle.price}`);
    // Ten payments of $300, which is what makes $3,000 payable a day at a time.
    expect(bundle.terms && bundle.terms.installment_usd === '300.00'
      && bundle.terms.installments === 10 && bundle.terms.interval_days === 1,
      `the package's terms are ${JSON.stringify(bundle.terms)}`);
    // Ten: the package is an early enrolment in the whole technology
    // curriculum, so it opens the four announced courses as well.
    expect(bundle.courses.length === 10, `the package opens ${bundle.courses.length} courses`);
    for (const slug of TECHNOLOGY) {
      expect(bundle.courses.includes(slug), `the bundle does not include ${slug}`);
    }

    // And an individual product opens exactly one course.
    const single = await guest.evaluate(async () => {
      const answer = await fetch('/api/commerce/products/python-programming');
      const body = await answer.json();
      return { price: body.price_usd, courses: (body.courses ?? []).map((c) => c.slug) };
    });
    expect(single.price === '100.00', `Python Programming Basics costs ${single.price}`);
    expect(single.courses.join() === 'python-programming',
      `Python Programming Basics opens ${single.courses.join(', ')}`);

    // The package is offered on the course page, priced from the server, and
    // says plainly how it is paid for and when it opens. It must NOT claim a
    // saving: the six courses it opens today come to less than its price, and
    // the interface refuses to state a discount it cannot support.
    await open(guest, '/courses/python-programming');
    const offer = await guest.evaluate(() => {
      const block = document.querySelector('.ac-enroll__bundle');
      return {
        present: Boolean(block),
        text: block?.textContent?.replace(/\s+/g, ' ').trim() ?? '',
        checkout: [...(block?.querySelectorAll('a[href]') ?? [])]
          .map((a) => a.getAttribute('href')).find((h) => h?.includes('/checkout/')) ?? '',
      };
    });
    expect(offer.present, 'the course page does not offer the technology package');
    expect(offer.text.includes('$3,000.00'),
      `the package offer does not show its $3,000 price: ${offer.text.slice(0, 200)}`);
    expect(/10 payments of \$300\.00, one a day/.test(offer.text),
      `the package does not state its daily terms: ${offer.text.slice(0, 200)}`);
    expect(/open(s)? once the full \$3,000\.00 has been paid and verified/.test(offer.text),
      `the package does not state when access opens: ${offer.text.slice(0, 200)}`);
    expect(!/save \d+%/.test(offer.text),
      `the package claims a saving it cannot support: ${offer.text.slice(0, 200)}`);
    // And nothing anywhere says the money is taken automatically.
    expect(/nothing is charged automatically/.test(offer.text),
      `the package does not say payments are sent by the learner: ${offer.text.slice(0, 200)}`);
    expect(offer.checkout === '/checkout/aigopath',
      `the bundle's button goes to ${offer.checkout}`);
    assertClean(guest, 'catalogue pricing');
  });

  await test('coming soon courses are announced, never sold, and can be asked about', async () => {
    await open(guest, '/courses');
    const catalogue = await guest.evaluate(() => {
      const section = document.getElementById('soon-title')?.closest('section');
      return {
        section: Boolean(section),
        heading: document.getElementById('soon-title')?.textContent?.trim() ?? '',
        cards: [...(section?.querySelectorAll('.ac-card') ?? [])]
          .map((card) => card.querySelector('.ac-card__title')?.textContent?.trim()),
      };
    });
    expect(catalogue.section, 'the catalogue has no Coming soon section');
    expect(/coming soon/i.test(catalogue.heading), `the section is headed "${catalogue.heading}"`);
    expect(catalogue.cards.length > 0, 'the Coming soon section is empty');
    expect(catalogue.cards.includes('Web Development'),
      `Coming soon lists: ${catalogue.cards.join(', ')}`);

    // The roadmap is browsed by family, not as one undifferentiated list.
    const families = await guest.evaluate(() => [...document.querySelectorAll('.ac-segmented__item')]
      .map((b) => b.textContent.trim()));
    for (const family of ['Technology', 'Languages']) {
      expect(families.includes(family), `the catalogue offers no ${family} filter: ${families.join(', ')}`);
    }
    // And offers no filter that finds nothing: a family the academy withdrew
    // must not survive as an empty tab.
    for (const withdrawn of ['Engineering', 'Design', 'Business']) {
      expect(!families.includes(withdrawn),
        `the catalogue still offers a ${withdrawn} filter: ${families.join(', ')}`);
    }

    // A course from each new family is announced, and every one of them is
    // announced rather than on sale.
    const announced = await guest.evaluate(async () => {
      const answer = await fetch('/api/commerce/courses');
      const body = await answer.json();
      return body.courses.filter((c) => c.status === 'coming_soon')
        .map((c) => ({ slug: c.slug, category: c.category, products: c.products }));
    });
    for (const slug of ['robotics', 'mobile-app-development', 'web-development',
      'automation', 'learn-persian']) {
      const found = announced.find((c) => c.slug === slug);
      expect(found, `${slug} is not announced in the catalogue`);
      // No product of its own. The four technology ones are named by the
      // package, which is an early enrolment in the whole curriculum and is
      // bought as one thing — not a way to buy one of them.
      expect(found.products.every((p) => p === 'aigopath'),
        `${slug} is sold individually by ${found.products.join(', ')}`);
    }
    const byFamily = {};
    for (const course of announced) byFamily[course.category] = (byFamily[course.category] ?? 0) + 1;
    for (const family of ['technology', 'languages']) {
      expect((byFamily[family] ?? 0) > 0, `nothing is announced under ${family}`);
    }
    expect(Object.keys(byFamily).every((family) => ['technology', 'languages'].includes(family)),
      `something is announced outside the two families: ${Object.keys(byFamily).join(', ')}`);

    // The withdrawn courses are gone from the catalogue, not merely unlisted:
    // the API does not serve them and their pages are not there to be found.
    const withdrawn = ['ux-ui-design', 'project-management', 'cloud-computing',
      'learn-japanese', 'learn-german', 'electrical-engineering'];
    const stillThere = await guest.evaluate(async (slugs) => {
      const answer = await fetch('/api/commerce/courses');
      const known = new Set((await answer.json()).courses.map((c) => c.slug));
      return slugs.filter((slug) => known.has(slug));
    }, withdrawn);
    expect(stillThere.length === 0, `withdrawn courses are still in the catalogue: ${stillThere.join(', ')}`);

    // A technology course must not be labelled a language, which is what a
    // `category === 'languages' ? … : …` read backwards would do.
    await open(guest, '/courses/robotics');
    const kicker = await guest.evaluate(() =>
      document.querySelector('#os-main .ac-eyebrow')?.textContent?.trim() ?? '');
    expect(!/language/i.test(kicker), `Robotics is labelled "${kicker}"`);

    // Nothing sells it: there is no product, so there is no checkout to reach.
    const unsellable = await guest.evaluate(async () => {
      const answer = await fetch('/api/commerce/products/web-development');
      return answer.status;
    });
    expect(unsellable === 404, `a Coming soon course has a product (${unsellable})`);
    guest.problems.length = 0;   // that 404 was the point of the check

    // Signed out, the card invites a sign-in rather than collecting an address.
    await open(guest, '/courses/web-development');
    const signedOut = await guest.evaluate(() => {
      const el = document.querySelector('.ac-notify');
      return { text: el?.textContent?.trim() ?? '', href: el?.getAttribute('href') ?? '' };
    });
    expect(/sign in/i.test(signedOut.text), `the notify control says "${signedOut.text}"`);

    // Signed in, asking is one click, and it grants nothing.
    const context = await browser.createBrowserContext();
    const learner = await newPage(context);
    try {
      await signIn(learner, 'turkishLearner', '/learning');
      await open(learner, '/courses/web-development');
      await learner.evaluate(() => document.querySelector('.ac-notify button')?.click());
      await learner.waitForFunction(
        () => /tell you/i.test(document.querySelector('.ac-notify button')?.textContent ?? ''),
        { timeout: 20000 });
      // A reload re-reads it from the server, so the state surviving one
      // proves it was stored rather than remembered in the page.
      await open(learner, '/courses/web-development');
      await learner.waitForFunction(
        () => /tell you/i.test(document.querySelector('.ac-notify button')?.textContent ?? ''),
        { timeout: 20000 });

      // And asking again is not a second row: the control offers to undo it.
      await learner.evaluate(() => document.querySelector('.ac-notify button')?.click());
      await learner.waitForFunction(
        () => /notify me/i.test(document.querySelector('.ac-notify button')?.textContent ?? ''),
        { timeout: 20000 });

      // Interest is not an entitlement: it opened nothing.
      const held = await myCourses(learner);
      expect(!held.includes('web-development'),
        `asking to be notified granted the course: ${held.join(', ')}`);
      assertClean(learner, 'coming soon');
    } finally {
      await context.close();
    }
  });

  await test('every course draws its own artwork, on its card and on its page', async () => {
    // Not "an image is present" — the right image. A card showing Cybersecurity's
    // picture above Robotics' name is exactly the failure a shared mapping is
    // supposed to make impossible, so each one is checked against its own slug.
    await open(guest, '/courses');
    await guest.waitForFunction(
      () => document.querySelectorAll('.ac-card__visual img').length > 8, { timeout: 30000 });

    const slugs = await guest.evaluate(async () => {
      const body = await (await fetch('/api/commerce/courses')).json();
      return body.courses.map((c) => c.slug);
    });
    expect(slugs.length === 16, `the catalogue serves ${slugs.length} courses, not 16`);

    // On the catalogue, every card's picture belongs to the course it names.
    const cards = await guest.evaluate(() => [...document.querySelectorAll('.ac-card')].map((card) => ({
      href: card.querySelector('.ac-card__link')?.getAttribute('href') ?? '',
      src: card.querySelector('.ac-card__visual img')?.getAttribute('src') ?? '',
      loaded: (card.querySelector('.ac-card__visual img'))?.naturalWidth ?? 0,
    })));
    expect(cards.length === 16, `the catalogue drew ${cards.length} cards`);
    const wrong = [];
    for (const card of cards) {
      const slug = card.href.replace('/courses/', '');
      if (card.src !== `/course-art/${slug}.webp`) wrong.push(`${slug}'s card shows "${card.src}"`);
      if (card.loaded === 0) wrong.push(`${slug}'s card artwork did not load`);
    }
    expect(wrong.length === 0, wrong.join('\n'));

    // And every course page's hero shows that same picture, actually decoded.
    const bad = [];
    for (const slug of slugs) {
      await open(guest, `/courses/${slug}`);
      const art = await guest.evaluate(() => {
        const img = document.querySelector('.ac-course__art img');
        return img
          ? { src: img.getAttribute('src'), width: img.naturalWidth, alt: img.getAttribute('alt') }
          : null;
      });
      if (!art) { bad.push(`${slug}: its page has no hero artwork`); continue; }
      if (art.src !== `/course-art/${slug}.webp`) bad.push(`${slug}: the hero shows "${art.src}"`);
      // A 404 decodes to nothing, so this is what proves the file shipped.
      if (!art.width) bad.push(`${slug}: the hero artwork did not load`);
      // The course's own name sits beside it, so the picture adds nothing a
      // screen reader has not been told.
      if (art.alt !== '') bad.push(`${slug}: the artwork's alt text is "${art.alt}"`);
    }
    expect(bad.length === 0, bad.join('\n'));
    assertClean(guest, 'course artwork');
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

  await test('one sign-in for the whole academy, at /login and on every course’s page', async () => {
    for (const site of SITES) {
      await open(guest, `/${site}/login`);
      const { h1, text } = await state(guest);
      expect(h1 === 'Sign in to OS Academy', `/${site}/login heading was "${h1}"`);
      const leaked = text.match(INTERNAL_NAMES);
      expect(!leaked, `/${site}/login shows the internal name "${leaked?.[0]}"`);
    }
    await open(guest, '/login');
    expect((await state(guest)).h1 === 'Sign in to OS Academy', 'the academy sign-in page has another heading');
    expect(await guest.$('#os-main a[href="/signup"]'), 'the sign-in page does not offer to create an account');
    await open(guest, '/signup');
    expect((await state(guest)).h1 === 'Create your OS Academy account', 'the academy sign-up page has another heading');

    // A destination survives the sign-in page.
    await guest.goto(`${BASE}/login?next=${encodeURIComponent('/turkish/levels/a1')}`, { waitUntil: 'load' });
    await guest.waitForSelector('#login-email', { timeout: 30000 });
    const { path: arrived } = await state(guest);
    expect(arrived.startsWith('/login?next=') && arrived.includes(encodeURIComponent('/turkish/levels/a1')),
      `the destination was lost: ${arrived}`);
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

  await test('an account enrolled in one course opens that course only, from any sign-in page', async () => {
    // Signed in through the English course's page: the account is the same.
    await signIn(learner, 'turkishLearner', '/turkish', 'english');
    await learner.waitForFunction(() => document.body.innerText.includes('Türkçe'), { timeout: 30000 });
    // Signed in, but not enrolled: the server sends the learner to the course page.
    expect(await landing(learner, '/kurdish/alphabet') === '/courses', 'the Kurdish course opened without an enrollment');
    expect(await landing(learner, '/programming') === '/courses', 'the technology courses opened without an enrollment');
    await learner.waitForFunction(() => document.body.innerText.includes('does not include the technology courses yet'),
      { timeout: 30000 });
    const chunk = fs.readdirSync(path.join(ROOT, 'dist', 'assets', 'kurdish')).find((f) => f.endsWith('.js'));
    const status = await learner.evaluate(async (url) => (await fetch(url)).status, `/assets/kurdish/${chunk}`);
    expect(status === 403, `the Kurdish course's code answered ${status} to an account without it`);

    await open(learner, '/learning');
    await learner.waitForSelector('[data-testid^="my-course-"]', { timeout: 30000 });
    const courses = await myCourses(learner);
    expect(courses.join() === 'learn-turkish', `My Learning listed: ${courses.join(', ')}`);
    // The account is named on their own page.
    expect((await state(learner)).text.includes(ACCOUNTS.turkishLearner.email),
      'My Learning does not show whose account it is');

    // Inside the course, the header offers My Learning and this learner's own
    // courses — not every course the academy sells.
    await open(learner, '/turkish');
    const switcher = await learner.$$eval('a.os-platform-link', (links) => links.map((a) => a.getAttribute('href')));
    expect(switcher.includes('/learning'), `the course header has no way back to My Learning: ${switcher.join(', ')}`);
    expect(switcher.includes('/turkish'), 'the course header does not name this course');
    for (const other of ['/programming', '/kurdish', '/english']) {
      expect(!switcher.includes(other), `the header offers ${other}, which this account does not hold`);
    }
    learner.problems.length = 0;

    // The same browser, another person: sign out, and sign in as a learner of three courses.
    await signOut(learner);
    await signIn(learner, 'languageLearner', '/turkish');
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

  await test('the same account opens the Kurdish course: every page in its sidebar renders right-to-left', async () => {
    await open(learner, '/kurdish');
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

  await test('and the English course: every page in its sidebar renders', async () => {
    await open(learner, '/english');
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

  await test('My Learning lists every course the account is enrolled in, and no other', async () => {
    // A dashboard of courses is not a reason to download the courses.
    learner.fetched.length = 0;
    await open(learner, '/learning');
    const curriculum = learner.fetched.filter((url) => /\/assets\/(programming|turkish|kurdish|english)\//.test(url));
    expect(curriculum.length === 0, `My Learning downloaded course content: ${curriculum.join(', ')}`);
    await learner.waitForSelector('.os-progress-row', { timeout: 30000 });
    // One row per course, named after the course. The order follows the
    // account's enrollments, so it is compared as a set.
    const rows = await learner.$$eval('.os-progress-row', (items) => items.map((row) => ({
      site: row.dataset.platform,
      name: row.querySelector('.os-progress-row__name')?.textContent?.trim(),
    })));
    expect([...rows.map((row) => row.site)].sort().join() === 'english,kurdish,turkish',
      `progress rows were for: ${rows.map((row) => row.site).join(', ')}`);
    expect([...rows.map((row) => row.name)].sort().join() === 'Learn English,Learn Kurdish,Learn Turkish',
      `progress rows were named: ${rows.map((row) => row.name).join(', ')}`);
    const courses = await myCourses(learner);
    expect(courses.join() === 'learn-english,learn-kurdish,learn-turkish', `My Learning listed: ${courses.join(', ')}`);
    assertClean(learner, 'my learning');
  });

  await test('progress saved on one device reaches another', async () => {
    await open(learner, '/kurdish');
    const marker = `e2e-${Date.now()}`;
    await learner.evaluate((value) => localStorage.setItem('skk:v1:e2e-sync', value), marker);
    await sleep(6500); // the sync uploads a few seconds after changes settle
    const secondContext = await browser.createBrowserContext();
    const second = await newPage(secondContext);
    await signIn(second, 'languageLearner', '/learning');
    const arrived = await second.waitForFunction(
      (value) => localStorage.getItem('skk:v1:e2e-sync') === value,
      { timeout: 20000 }, marker,
    ).then(() => true, () => false);
    // Each course's progress stays under its own keys: the marker is nowhere else.
    const copies = await second.evaluate((value) => Object.keys(localStorage)
      .filter((key) => localStorage.getItem(key) === value), marker);
    const conflict = await learner.evaluate(() => Boolean(document.querySelector('[role="dialog"]')));
    await secondContext.close();
    lastPage = learner;
    expect(arrived, 'the Kurdish progress did not arrive on the second device');
    expect(copies.join() === 'skk:v1:e2e-sync', `the Kurdish progress reached other keys: ${copies.join(', ')}`);
    expect(!conflict, 'the first device asked about a conflict');
    assertClean(learner, 'sync');
  });

  await test('signing out anywhere signs out of every course', async () => {
    await open(learner, '/settings#security');
    await learner.waitForSelector('#security button', { timeout: 20000 });
    const clicked = await learner.evaluate(() => {
      const button = [...document.querySelectorAll('#security button')].find((b) => b.textContent?.includes('Sign out'));
      button?.click();
      return Boolean(button);
    });
    expect(clicked, 'no sign-out button in Settings');
    await waitForPath(learner, '/', 20000);
    for (const site of ['turkish', 'kurdish', 'english']) {
      expect(await landing(learner, `/${site}`) === `/${site}/login`, `the ${site} course still opened after signing out`);
    }
    assertClean(learner, 'sign out');
  });
  await learnerContext.close();

  /* -------------------------------------------------------------- student */
  const studentContext = await browser.createBrowserContext();
  const student = await newPage(studentContext);

  await test('a technology student signs in and lands where they were going', async () => {
    await signIn(student, 'programmingStudent', '/programming');
    await student.waitForFunction(() => document.body.innerText.includes('Your Courses'), { timeout: 30000 });
    expect(await landing(student, '/turkish') === '/courses', 'the Turkish course opened without an enrollment');
    student.problems.length = 0;
  });

  await test('the course-selection page offers six courses, and Concept Fusion is part of one', async () => {
    const COURSES = ['Python Programming Basics', 'Artificial Intelligence', 'Cybersecurity',
      'Data Analysis', 'Application Development', 'User Interface Development'];
    await open(student, '/programming');
    const grid = await student.evaluate(() => {
      const section = document.getElementById('categories');
      const cards = [...(section?.querySelectorAll('.cat-card') ?? [])];
      return {
        titles: cards.map((card) => card.querySelector('.cat-card-title')?.textContent?.trim()),
        links: cards.map((card) => card.getAttribute('href')),
      };
    });
    expect(grid.titles.length === 6,
      `the course-selection page offers ${grid.titles.length} cards: ${grid.titles.join(', ')}`);
    // The page keeps its own order; what matters is that it is these six.
    expect([...grid.titles].sort().join() === [...COURSES].sort().join(),
      `it offers: ${grid.titles.join(', ')}`);
    // Concept Fusion is a second way through the Python syllabus, not a course.
    expect(!grid.links.some((href) => href?.includes('concept-fusion')),
      'Concept Fusion is still offered as a course of its own');
    expect(!grid.links.some((href) => href?.includes('clarity')),
      'a concept library is offered as a course');

    // It is still reachable, inside Python Programming Basics, with its levels.
    await open(student, '/programming/python-basics', { heading: false });
    const inPython = await student.evaluate(() => {
      const section = [...document.querySelectorAll('aside.os-sidebar .os-nav-group')]
        .find((group) => group.getAttribute('aria-label') === 'Python Programming Basics');
      return [...(section?.querySelectorAll('a[href]') ?? [])].map((a) => ({
        href: a.getAttribute('href'), label: a.querySelector('.os-nav-link__label')?.textContent?.trim(),
      }));
    });
    const fusion = inPython.find((item) => item.href === '/programming/concept-fusion');
    expect(fusion && fusion.label === 'Concept Fusion',
      `Python Programming Basics's navigation offers: ${inPython.map((i) => i.label).join(', ')}`);

    await open(student, '/programming/concept-fusion', { heading: false });
    await student.waitForSelector('.level-card', { timeout: 45000 });
    const levels = await student.$$eval('.level-card', (list) => list.length);
    const catalogue = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'src', 'generated', 'programming-catalog.json'), 'utf8'),
    ).categories['concept-fusion'].length;
    expect(levels === catalogue, `Concept Fusion shows ${levels} levels, catalogue says ${catalogue}`);
    // And it is read as part of Python Programming Basics, not as a course of its own.
    const belongs = await student.evaluate(() => document.querySelector('aside.os-sidebar .os-identity__name')?.textContent?.trim());
    expect(belongs === 'Python Programming Basics', `Concept Fusion's sidebar is titled "${belongs}"`);
    assertClean(student, 'course selection');
  });

  await test('AIGoPath: every page in the sidebar renders', async () => {
    await open(student, '/programming');
    const links = await sidebarLinks(student);
    expect(links.length >= 12, `only ${links.length} Programming sidebar links`);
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
    expect(cards === pythonLevels, `Python Programming Basics shows ${cards} levels, catalogue says ${pythonLevels}`);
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

  await test('each technology course has its own navigation, not the whole curriculum', async () => {
    await open(student, '/programming/python-basics');
    await student.waitForSelector('aside.os-sidebar .os-identity__name', { timeout: 30000 });
    const scoped = await student.evaluate(() => ({
      identity: document.querySelector('aside.os-sidebar .os-identity__name')?.textContent?.trim(),
      groups: [...document.querySelectorAll('aside.os-sidebar .os-nav-group__title')]
        .map((el) => el.textContent?.trim()),
      links: [...document.querySelectorAll('aside.os-sidebar a[href]')].map((a) => a.getAttribute('href')),
    }));
    // One name per course: the catalogue calls it Python Programming Basics, so the
    // course's own pages do too.
    expect(scoped.identity === 'Python Programming Basics', `the sidebar is titled "${scoped.identity}"`);
    // The course's own section is headed with the course's own name, and the
    // rest of the learner's courses are "Your courses" — never "your other
    // technology courses", which made six courses read as one.
    expect(scoped.groups.includes('Python Programming Basics'), `sidebar groups: ${scoped.groups.join(', ')}`);
    expect(scoped.groups.includes('Your courses'), `sidebar groups: ${scoped.groups.join(', ')}`);
    expect(!scoped.groups.some((title) => /technology/i.test(title ?? '')),
      `a sidebar group still groups the courses: ${scoped.groups.join(', ')}`);
    expect(scoped.links.includes('/programming/concept-clarity'),
      "this course's own Concept Clarity is missing");
    // The other courses' concept libraries belong to those courses, not this one.
    for (const other of ['/programming/ai-clarity', '/programming/security-clarity',
      '/programming/data-clarity', '/programming/apps-clarity', '/programming/ui-clarity']) {
      expect(!scoped.links.includes(other), `Python's sidebar lists ${other}`);
    }

    // Every technology course, each with its own concept library and no other's.
    const COURSE_CLARITY = {
      'python-basics': 'concept-clarity',
      'artificial-intelligence': 'ai-clarity',
      'cyber-security': 'security-clarity',
      'data-analysis': 'data-clarity',
      applications: 'apps-clarity',
      'user-interface': 'ui-clarity',
    };
    const wrong = [];
    for (const [course, own] of Object.entries(COURSE_CLARITY)) {
      await open(student, `/programming/${course}`);
      const seen = await student.evaluate(() => ({
        identity: document.querySelector('aside.os-sidebar .os-identity__name')?.textContent?.trim(),
        links: [...document.querySelectorAll('aside.os-sidebar a[href]')].map((a) => a.getAttribute('href')),
      }));
      if (!seen.links.includes(`/programming/${own}`)) wrong.push(`${course}: its own ${own} is missing`);
      for (const other of Object.values(COURSE_CLARITY)) {
        if (other !== own && seen.links.includes(`/programming/${other}`)) {
          wrong.push(`${course}: shows ${other}, which belongs to another course`);
        }
      }
      if (!seen.links.includes(`/programming/${course}`)) wrong.push(`${course}: no link to its own curriculum`);
      if (!seen.identity) wrong.push(`${course}: the sidebar has no course name`);
    }
    expect(wrong.length === 0, wrong.join('\n'));
    assertClean(student, 'course-scoped navigation');
  });

  await test('every technology course carries one name, the catalogue name', async () => {
    // The catalogue sells these six names; the learning environment used to
    // head three of them differently ("Python Basics", "Cyber Security",
    // "User Interface"), so one course wore two names on one screen.
    const OFFICIAL = {
      'python-basics': 'Python Programming Basics',
      'artificial-intelligence': 'Artificial Intelligence',
      'cyber-security': 'Cybersecurity',
      'data-analysis': 'Data Analysis',
      applications: 'Application Development',
      'user-interface': 'User Interface Development',
    };
    const wrong = [];
    for (const [track, name] of Object.entries(OFFICIAL)) {
      await open(student, `/programming/${track}`, { heading: false });
      await student.waitForSelector('.cat-hero-title', { timeout: 30000 });
      const seen = await student.evaluate(() => ({
        'course page heading': document.querySelector('.cat-hero-title')?.textContent?.trim(),
        'sidebar identity': document.querySelector('aside.os-sidebar .os-identity__name')?.textContent?.trim(),
        'sidebar section': document.querySelector('aside.os-sidebar .os-nav-group__title')?.textContent?.trim(),
        'course switcher': document.querySelector('.cat-switch a.is-active')?.getAttribute('title'),
        'header switcher': document.querySelector('.os-platform-nav a[aria-current="page"]')?.textContent?.trim(),
      }));
      for (const [where, value] of Object.entries(seen)) {
        if (value !== name) wrong.push(`${track}: the ${where} says "${value}", not "${name}"`);
      }
      // And its progress page, and the concept library that belongs to it.
      await open(student, `/programming/${track}/progress`, { heading: false });
      const heading = await student.$eval('.cat-hero-title', (el) => el.textContent.trim());
      if (heading !== `My ${name} Progress`) wrong.push(`${track}: its progress page is headed "${heading}"`);
    }

    // My Learning names the same courses the same way.
    await open(student, '/learning');
    const listed = await student.$$eval('[data-testid^="my-course-"] .ac-learn__name',
      (names) => names.map((el) => el.textContent.trim()).sort());
    const expected = Object.values(OFFICIAL).sort();
    if (listed.join() !== expected.join()) {
      wrong.push(`My Learning lists: ${listed.join(', ')}`);
    }
    expect(wrong.length === 0, wrong.join('\n'));
    assertClean(student, 'course names');
  });

  await test('each technology course has its own progress page', async () => {
    const seen = [];
    for (const [course, title] of [['python-basics', 'Python Programming Basics'],
      ['cyber-security', 'Cybersecurity'], ['data-analysis', 'Data Analysis']]) {
      await open(student, `/programming/${course}/progress`, { heading: false });
      const page = await student.evaluate(() => ({
        heading: document.querySelector('.cat-hero-title')?.textContent?.trim(),
        sections: [...document.querySelectorAll('.section-title')].map((el) => el.textContent.trim()),
        tracks: [...document.querySelectorAll('.cat-card')].map((a) => a.getAttribute('href')),
      }));
      if (page.heading !== `My ${title} Progress`) seen.push(`${course}: headed "${page.heading}"`);
      // Only this course's own tracks, never the other five.
      const foreign = page.tracks.filter((href) => !href.includes(course)
        && !href.includes('clarity') && !href.includes('fusion'));
      if (foreign.length) seen.push(`${course}: shows ${foreign.join(', ')}`);
    }
    expect(seen.length === 0, seen.join('\n'));
    assertClean(student, 'course progress pages');
  });

  await test('the header and the in-page switcher name courses, not one technology area', async () => {
    await open(student, '/programming/cyber-security');
    const nav = await student.evaluate(() => ({
      header: [...document.querySelectorAll('.os-platform-nav a')].map((a) => a.textContent.trim()),
      pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      switcher: [...document.querySelectorAll('.cat-switch a')].map((a) => a.getAttribute('href')),
      switcherLabel: document.querySelector('.cat-switch-label')?.textContent?.trim(),
    }));
    expect(nav.header.includes('Cybersecurity') && nav.header.includes('Data Analysis'),
      `the header lists: ${nav.header.join(', ')}`);
    expect(!nav.header.some((label) => /technology/i.test(label)),
      `the header still groups the courses: ${nav.header.join(', ')}`);
    // Seven courses are wider than the header; the row scrolls, the page does not.
    expect(nav.pageOverflow <= 1, `the header makes the page ${nav.pageOverflow}px too wide`);
    expect(nav.switcher.length === 6, `the in-page switcher offers ${nav.switcher.length} courses`);
    expect(!nav.switcher.some((href) => href.includes('clarity')),
      "the in-page switcher offers another course's concept library");
    expect(nav.switcherLabel === 'Your courses', `the switcher is labelled "${nav.switcherLabel}"`);
    assertClean(student, 'course switcher');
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

  await test('students are turned away from every administration page and API', async () => {
    expect(await landing(student, '/programming/accounts') === '/programming', 'a student reached the accounts page');
    for (const url of ['/admin', '/admin/users', '/admin/users/1', '/admin/courses', '/admin/enrollments', '/admin/payments']) {
      expect(await landing(student, url) === '/', `a student reached ${url}`);
    }
    // The API refuses too, and a learner's own enrollments are the only ones they see.
    const token = await apiToken('programmingStudent');
    const headers = { Authorization: `Bearer ${token}` };
    for (const url of ['/api/programming/admin/academy/users', '/api/programming/admin/academy/users/1',
      '/api/programming/admin/academy/summary']) {
      const answer = await fetch(`${BASE}${url}`, { headers });
      expect(answer.status === 403, `${url} answered ${answer.status} to a student`);
    }
    const grant = await fetch(`${BASE}/api/programming/admin/commerce/enrollments`, {
      method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: 1, product: 'turkishpath' }),
    });
    expect(grant.status === 403, `a student's grant answered ${grant.status}`);
    const own = await (await fetch(`${BASE}/api/programming/commerce/enrollments?user_id=1`, { headers })).json();
    expect(own.map((row) => row.product.slug).join() === 'aigopath', `a student saw enrollments ${JSON.stringify(own)}`);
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
    for (const target of ['/turkish/accounts', '/kurdish/accounts', '/turkish', '/kurdish', '/learning', '/admin']) {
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

    // What was created is one academy account, enrolled in the Kurdish course only.
    const newcomerContext = await browser.createBrowserContext();
    const newcomer = await newPage(newcomerContext);
    await newcomer.goto(`${BASE}/kurdish/login`, { waitUntil: 'load' });
    await newcomer.waitForSelector('#login-email');
    await newcomer.type('#login-email', email);
    await newcomer.type('#login-password', password);
    await Promise.all([waitForPath(newcomer, '/kurdish'), newcomer.click('form button[type="submit"]')]);
    expect(await landing(newcomer, '/turkish') === '/courses', 'an account enrolled in Kurdish opened the Turkish course');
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

  await test('a forgotten password is reset by email, once', async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    const email = `e2e-forgot-${randomBytes(4).toString('hex')}@osacademy-qa.com`;
    const first = secret();
    const second = secret();
    let step = 'start';
    try {
      // An account to forget the password of.
      step = 'sign up';
      await open(page, '/english/signup');
      await page.type('#signup-name', 'E2E Forgetful');
      await page.type('#signup-email', email);
      await page.type('#signup-password', first);
      await page.type('#signup-confirm', first);
      await page.click('#signup-terms');
      await page.click('form button[type="submit"]');
      await page.waitForFunction(() => document.body.innerText.includes('Your account is ready'), { timeout: 30000 });

      step = 'ask for a reset from the sign-in page';
      await signOut(page);
      await open(page, '/english/login');
      await page.click('a[href="/english/forgot-password"]');
      await page.waitForSelector('#reset-email', { timeout: 20000 });
      await page.type('#reset-email', email);
      await page.click('form button[type="submit"]');
      await page.waitForFunction(() => document.body.innerText.includes("we've sent it a link"), { timeout: 30000 });
      // Development sends nothing: the page says where the message went,
      // rather than leaving the learner waiting for an email.
      const note = await page.$eval('[data-testid="reset-delivery"]', (el) => el.textContent.trim())
        .catch(() => '');
      expect(note.includes('outbox'), `the page did not say where the message went: "${note}"`);

      step = 'the message is written, and its link opens this server';
      let link = null;
      for (let i = 0; i < 40 && !link; i += 1) {
        const dir = path.join(TMP, 'outbox');
        const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
        for (const file of files) {
          if (!file.includes('password_reset')) continue;
          const text = fs.readFileSync(path.join(dir, file), 'utf8')
            .replace(/=\r?\n/g, '')
            .replace(/=([0-9A-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
          if (!text.includes(email)) continue;
          const match = text.match(/(https?:\/\/[^\s"<]*\/english\/reset-password\?token=[A-Za-z0-9_-]+)/);
          if (match) link = match[1];
        }
        if (!link) await sleep(500);
      }
      expect(link, 'no password reset message was written to the outbox');
      // The link has to open the server the learner is actually using: the
      // development fallback used to hard-code the Vite port, so every link
      // in the outbox opened nothing.
      expect(link.startsWith(`${BASE}/english/reset-password?token=`),
        `the reset link points at ${link.split('/english')[0]}, not ${BASE}`);

      step = 'the link opens the form and sets a new password';
      await page.goto(link, { waitUntil: 'load' });
      await page.waitForSelector('#reset-new', { timeout: 30000 });
      // The one-time token is taken out of the address bar.
      expect(!page.url().includes('token='), 'the reset token stayed in the address bar');
      await page.type('#reset-new', second);
      await page.type('#reset-confirm', second);
      await page.click('form button[type="submit"]');
      await page.waitForFunction(() => document.body.innerText.includes('Your password has been changed'),
        { timeout: 30000 });

      step = 'the session that asked for the reset is over';
      await open(page, '/learning', { heading: false });
      await page.waitForFunction(() => document.body.innerText.includes('Sign in to see your courses'),
        { timeout: 30000 });
      page.problems.length = 0;

      step = 'the old password is refused and the new one works';
      await open(page, '/english/login');
      await page.type('#login-email', email);
      await page.type('#login-password', first);
      await page.click('form button[type="submit"]');
      await page.waitForFunction(() => /incorrect|not match|invalid/i.test(document.body.innerText),
        { timeout: 30000 });
      page.problems.length = 0;
      await open(page, '/english/login');
      await page.type('#login-email', email);
      await page.type('#login-password', second);
      await Promise.all([
        page.waitForFunction(() => location.pathname !== '/english/login', { timeout: 30000 }),
        page.click('form button[type="submit"]'),
      ]);

      step = 'the link cannot be used a second time';
      await page.goto(link, { waitUntil: 'load' });
      await page.waitForSelector('#reset-new', { timeout: 30000 });
      const third = secret();
      await page.type('#reset-new', third);
      await page.type('#reset-confirm', third);
      await page.click('form button[type="submit"]');
      await page.waitForFunction(() => document.body.innerText.includes('invalid or has expired'),
        { timeout: 30000 });
      page.problems.length = 0;
    } catch (error) {
      error.message = `${step}: ${error.message}`;
      throw error;
    } finally {
      await context.close();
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

      // A new account holds no course yet, and My Learning says so.
      step = 'A new account holds no course yet, and My Learning says so.';
      await open(page, '/learning');
      await page.waitForFunction(() => document.body.innerText.includes("You haven't enrolled in any courses yet."),
        { timeout: 30000 });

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
      // What a buyer is agreeing to must be readable before they agree to it.
      const beforePaying = await page.$$eval('#os-main a[href^="/legal"]',
        (list) => list.map((a) => a.getAttribute('href')));
      for (const policy of ['/legal/terms', '/legal/payments', '/legal/privacy']) {
        expect(beforePaying.includes(policy), `checkout does not link to ${policy} before payment`);
      }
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

      // My Learning shows the course as purchased, and Profile the purchase.
      step = 'My Learning shows the course as purchased, and Profile the purchase.';
      await open(page, '/learning');
      await page.waitForSelector('[data-testid="my-course-learn-english"]', { timeout: 30000 });
      const card = await page.$eval('[data-testid="my-course-learn-english"]', (el) => el.innerText);
      expect(card.includes('Purchased'), `My Learning does not show the course as purchased: ${card}`);
      await open(page, '/profile');
      await page.waitForFunction(() => document.body.innerText.includes('Payment confirmed'), { timeout: 30000 });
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
      // This run's sale, and the migrated learner's from before accounts were academy-wide.
      expect(overview.text.includes('$600.00'), 'the confirmed sales are not in the overview');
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

  await test("the console's dropdowns are readable, and the keyboard can use them", async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    try {
      await signIn(page, 'admin', '/admin/users');
      await page.evaluate(() => [...document.querySelectorAll('button')]
        .find((b) => b.textContent.includes('Create user')).click());
      await page.waitForSelector('#new-role', { timeout: 20000 });
      const readable = await page.evaluate(() => {
        // Relative luminance, so "light text on light" is measured, not guessed.
        const rgb = (value) => {
          const found = value.match(/[\d.]+/g)?.map(Number) ?? [];
          if (found.length < 3) return null;
          // A colour given in another space (color(srgb …)) arrives as 0-1.
          return found.slice(0, 3).map((n) => (n <= 1 && !/^rgb/.test(value) ? n * 255 : n));
        };
        const luminance = (channels) => channels
          .map((c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; })
          .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
        const contrast = (a, b) => {
          const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
          return (x + 0.05) / (y + 0.05);
        };
        const problems = [];
        for (const id of ['new-role', 'users-status', 'users-role', 'users-course', 'users-sort']) {
          const el = document.getElementById(id);
          if (!el) continue;
          const style = getComputedStyle(el);
          const control = rgb(style.backgroundColor);
          const text = rgb(style.color);
          if (!control || style.backgroundColor.includes('rgba(0, 0, 0, 0)')) {
            problems.push(`${id}: the control has no background of its own, so the open menu takes the page's`);
            continue;
          }
          if (contrast(control, text) < 4.5) {
            problems.push(`${id}: ${style.color} on ${style.backgroundColor} is ${contrast(control, text).toFixed(2)}:1`);
          }
          for (const option of el.querySelectorAll('option')) {
            const os_ = getComputedStyle(option);
            const bg = rgb(os_.backgroundColor);
            const fg = rgb(os_.color);
            if (!bg || !fg) { problems.push(`${id}: an option has no colours of its own`); break; }
            if (contrast(bg, fg) < 4.5) {
              problems.push(`${id} option "${option.textContent.trim()}": ${os_.color} on ${os_.backgroundColor}`);
              break;
            }
          }
        }
        return problems;
      });
      expect(readable.length === 0, readable.join('\n'));

      // Both roles can be chosen, and the course control follows the role.
      await page.select('#new-role', 'admin');
      const asAdmin = await page.evaluate(() => ({
        role: document.getElementById('new-role').value,
        // An administrator opens every course, so the checklist is not offered.
        courseDisabled: !document.getElementById('new-courses'),
      }));
      expect(asAdmin.role === 'admin' && asAdmin.courseDisabled,
        `administrator selected: ${JSON.stringify(asAdmin)}`);
      await page.select('#new-role', 'student');
      const asLearner = await page.evaluate(() => ({
        role: document.getElementById('new-role').value,
        // An administrator opens every course, so the checklist is not offered.
        courseDisabled: !document.getElementById('new-courses'),
      }));
      expect(asLearner.role === 'student' && !asLearner.courseDisabled,
        `learner selected: ${JSON.stringify(asLearner)}`);

      // The keyboard reaches the control and its focus is visible.
      await page.focus('#new-role');
      const focus = await page.evaluate(() => {
        const el = document.activeElement;
        const style = getComputedStyle(el);
        return { id: el.id, ring: style.boxShadow, border: style.borderTopColor };
      });
      expect(focus.id === 'new-role', `focus went to ${focus.id}`);
      expect(focus.ring !== 'none' && focus.ring.length > 0, 'the focused dropdown shows no focus ring');
      await page.keyboard.press('Escape');
    } finally {
      await context.close();
      lastPage = null;
    }
  });

  await test('an administrator clears a learner\'s Exam Hall results from the console', async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    try {
      await signIn(page, 'admin', '/admin/users');
      // The technology student's page, found the way an administrator finds it.
      await page.type('#users-q', ACCOUNTS.programmingStudent.email);
      await page.waitForFunction((email) => [...document.querySelectorAll('tbody a')]
        .some((a) => a.closest('tr')?.innerText.includes(email)),
      { timeout: 20000 }, ACCOUNTS.programmingStudent.email);
      await page.evaluate((email) => [...document.querySelectorAll('tbody tr')]
        .find((row) => row.innerText.includes(email))?.querySelector('a')?.click(),
      ACCOUNTS.programmingStudent.email);
      await page.waitForFunction(() => /\/admin\/users\/\d+$/.test(location.pathname), { timeout: 20000 });
      await page.waitForSelector('.adm-actions', { timeout: 20000 });

      await page.evaluate(() => [...document.querySelectorAll('button')]
        .find((b) => b.textContent.includes('Reset Exam Hall results')).click());
      await page.waitForFunction(() => document.body.innerText.includes('Reset Exam Hall results?'),
        { timeout: 20000 });
      await page.evaluate(() => [...document.querySelectorAll('.os-modal button')]
        .find((b) => b.textContent.includes('Clear the results')).click());
      await page.waitForFunction(() => document.body.innerText.includes('has been cleared'),
        { timeout: 30000 });
      assertClean(page, 'exam results reset');
    } finally {
      await context.close();
      lastPage = null;
    }
  });

  await test('an administrator creates an account, hands over its password, and ends it', async () => {
    const adminContext = await browser.createBrowserContext();
    const admin = await newPage(adminContext);
    const learnerContext = await browser.createBrowserContext();
    const learner = await newPage(learnerContext);
    const email = `e2e-made-${randomBytes(4).toString('hex')}@osacademy-qa.com`;
    let step = 'start';
    try {
      step = 'the console creates the account';
      await signIn(admin, 'admin', '/admin/users');
      await admin.waitForSelector('table', { timeout: 30000 });
      await admin.evaluate(() => [...document.querySelectorAll('button')]
        .find((b) => b.textContent.includes('Create user')).click());
      await admin.waitForSelector('#new-email', { timeout: 20000 });
      await admin.type('#new-name', 'E2E Made Learner');
      await admin.type('#new-email', email);
      // Courses are ticked individually now, not chosen from one dropdown.
      await admin.evaluate(() => {
        const box = [...document.querySelectorAll('#new-courses input[type="checkbox"]')]
          .find((input) => input.value === 'kurdishpath');
        box.click();
      });
      // The password is generated in the browser from a cryptographic source.
      await admin.evaluate(() => [...document.querySelectorAll('.os-modal button')]
        .find((b) => b.textContent.includes('Generate')).click());
      await admin.evaluate(() => [...document.querySelectorAll('.os-modal button')]
        .find((b) => b.textContent.includes('Create account')).click());
      // Report what the dialog says if it refuses, rather than only timing out.
      const made = await admin.waitForFunction(
        () => Boolean(document.querySelector('[data-testid="new-password"]'))
          || document.querySelector('.os-modal [role="alert"]')?.textContent
          || false,
        { timeout: 30000 },
      ).then((handle) => handle.jsonValue());
      expect(made === true, `the dialog refused the account: ${made}`);
      const password = await admin.$eval('[data-testid="new-password"]', (el) => el.textContent.trim());
      expect(password.length >= 16, `the generated password was "${password}"`);
      await admin.evaluate(() => [...document.querySelectorAll('.os-modal button')]
        .find((b) => b.textContent.trim() === 'Done').click());

      step = 'the dialog behaves like a dialog';
      // Reopen it to check focus and Escape, then close it again.
      await admin.evaluate(() => [...document.querySelectorAll('button')]
        .find((b) => b.textContent.includes('Create user')).click());
      await admin.waitForSelector('#new-email', { timeout: 20000 });
      const focus = await admin.evaluate(() => document.activeElement?.id ?? '');
      expect(focus.length > 0, 'the dialog did not take focus when it opened');
      await admin.type('#new-email', 'focus.check@osacademy-qa.com');
      const stayed = await admin.evaluate(() => ({
        email: document.querySelector('#new-email')?.value,
        focused: document.activeElement?.id,
      }));
      expect(stayed.email === 'focus.check@osacademy-qa.com' && stayed.focused === 'new-email',
        `typing moved focus: ${JSON.stringify(stayed)}`);
      await admin.keyboard.press('Escape');
      await admin.waitForFunction(() => !document.querySelector('.os-modal'), { timeout: 10000 });

      step = 'the learner signs in with it, and holds the course it was made for';
      await learner.goto(`${BASE}/kurdish/login`, { waitUntil: 'load' });
      await learner.waitForSelector('#login-email', { timeout: 30000 });
      await learner.type('#login-email', email);
      await learner.type('#login-password', password);
      await Promise.all([waitForPath(learner, '/kurdish'), learner.click('form button[type="submit"]')]);
      await open(learner, '/learning');
      const held = await myCourses(learner);
      expect(held.join() === 'learn-kurdish', `the new account holds: ${held.join(', ')}`);
      learner.problems.length = 0;

      step = 'the password is never readable afterwards';
      await open(admin, `/admin/users?q=${encodeURIComponent(email)}`);
      await admin.waitForFunction((value) => document.querySelector('table')?.innerText.includes(value),
        { timeout: 30000 }, email);
      const userPage = await admin.$eval('table a[href^="/admin/users/"]', (a) => a.getAttribute('href'));
      await open(admin, userPage);
      const shown = (await state(admin)).text;
      expect(!shown.includes(password), 'the account page shows the password');
      expect(!/\$argon2|password_hash/i.test(shown), 'the account page shows the stored hash');

      step = 'deactivating it closes the door';
      await admin.evaluate(() => [...document.querySelectorAll('button')]
        .find((b) => b.textContent.includes('Deactivate')).click());
      await admin.waitForFunction(() => document.body.innerText.includes('deactivated'), { timeout: 20000 });
      const refused = await learner.evaluate(async (payload) => {
        const answer = await fetch('/api/kurdish/auth/login', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        return answer.status;
      }, { email, password });
      expect(refused === 403, `a deactivated account answered ${refused} at sign-in`);
      learner.problems.length = 0;

      step = 'and the record says who did what';
      await open(admin, `/admin/audit?q=${encodeURIComponent(email)}`);
      await admin.waitForFunction(() => document.querySelector('table'), { timeout: 30000 });
      const trail = (await state(admin)).text;
      for (const entry of ['created an account', 'changed an account', ACCOUNTS.admin.email]) {
        expect(trail.includes(entry), `the audit trail is missing "${entry}"`);
      }
      expect(!trail.includes(password), 'the audit trail shows the password');
      assertClean(admin, 'the accounts console');
    } catch (error) {
      throw new Error(`at step "${step}": ${error.message}`, { cause: error });
    } finally {
      await adminContext.close();
      await learnerContext.close();
      lastPage = null;
    }
  });

  /* ------------------------------------------- one account, many courses */
  await test('scenarios 1-8: one account collects courses; an administrator grants, sees and revokes them', async () => {
    const learnerContext = await browser.createBrowserContext();
    const learner = await newPage(learnerContext);
    const adminContext = await browser.createBrowserContext();
    const admin = await newPage(adminContext);
    const email = ACCOUNTS.multiLearner.email;
    let step = 'start';
    const refreshLearning = async () => {
      await open(learner, '/learning');
      await learner.waitForSelector('[data-testid^="my-course-"]', { timeout: 30000 });
    };
    const grantCourse = async (slug) => {
      await admin.evaluate(() => [...document.querySelectorAll('button')]
        .find((b) => b.textContent.includes('Grant a course')).click());
      await admin.waitForSelector(`#grant-course option[value="${slug}"]`, { timeout: 20000 });
      await admin.select('#grant-course', slug);
      await admin.evaluate(() => [...document.querySelectorAll('.os-modal button')]
        .find((b) => b.textContent.includes('Grant access')).click());
      await admin.waitForFunction(() => [...document.querySelectorAll('.os-alert--success')]
        .some((el) => el.textContent.includes('granted')), { timeout: 20000 });
    };
    try {
      step = '1. A new account: My Learning has no courses';
      await signIn(learner, 'multiLearner', '/learning');
      await learner.waitForFunction(() => document.body.innerText.includes("You haven't enrolled in any courses yet."),
        { timeout: 30000 });
      expect(await learner.$('#os-main a[href="/courses"]'), 'an empty My Learning offers no way to explore courses');

      step = '1b. with no courses, the navigation offers to find one';
      // The drawer is the phone's navigation, so ask a phone.
      await learner.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
      await open(learner, '/learning');
      await learner.click('.os-header__menu');
      await learner.waitForSelector('#os-drawer', { timeout: 10000 });
      const drawer = await learner.evaluate(() => ({
        text: document.querySelector('#os-drawer')?.innerText ?? '',
        courses: [...document.querySelectorAll('#os-drawer a[href]')]
          .map((a) => a.getAttribute('href'))
          .filter((href) => ['/programming', '/turkish', '/kurdish', '/english'].includes(href)),
      }));
      expect(drawer.courses.length === 0, `an account with no courses is offered: ${drawer.courses.join(', ')}`);
      expect(drawer.text.includes('Find a course'), 'an account with no courses is not shown where to find one');
      await learner.keyboard.press('Escape');
      await learner.setViewport({ width: 1440, height: 900 });

      step = 'The administrator finds the account';
      await signIn(admin, 'admin', '/admin');
      await admin.waitForFunction(() => document.body.innerText.toLowerCase().includes('learners with a course'),
        { timeout: 30000 });
      await open(admin, `/admin/users?q=${encodeURIComponent(email)}`);
      await admin.waitForFunction((value) => document.querySelector('table')?.innerText.includes(value),
        { timeout: 30000 }, email);
      const userPage = await admin.$eval('table a[href^="/admin/users/"]', (a) => a.getAttribute('href'));
      await open(admin, userPage);
      // The account page lists every course the academy sells, and what this
      // account has of each: nothing at all, to begin with.
      await admin.waitForFunction(() => {
        const rows = [...document.querySelectorAll('table tr')].map((r) => r.innerText);
        return rows.length > 1 && rows.every((row) => !row.includes('Active'));
      }, { timeout: 30000 });
      expect((await state(admin)).text.includes('Not enrolled'), 'the account page does not say what it lacks');

      step = '2. Python: the technology enrollment, which opens every technology course';
      await grantCourse('aigopath');
      await refreshLearning();
      let courses = await myCourses(learner);
      expect(courses.includes('python-programming'), `after the Python grant My Learning listed: ${courses.join(', ')}`);

      step = '3. Turkish: Python and Turkish on the same account';
      await grantCourse('turkishpath');
      await refreshLearning();
      courses = await myCourses(learner);
      expect(courses.includes('python-programming') && courses.includes('learn-turkish'),
        `after the Turkish grant My Learning listed: ${courses.join(', ')}`);

      step = '4. Cybersecurity: already part of the technology enrollment';
      // It is not a product of its own: the grant dialog does not offer the
      // technology enrollment again, the server refuses a duplicate, and the
      // learner already has Cybersecurity alongside Python and Turkish.
      await admin.evaluate(() => [...document.querySelectorAll('button')]
        .find((b) => b.textContent.includes('Grant a course')).click());
      await admin.waitForSelector('#grant-course option[value="englishpath"]', { timeout: 20000 });
      expect(!(await admin.$('#grant-course option[value="aigopath"]')), 'the grant dialog offers a course the account holds');
      await admin.evaluate(() => [...document.querySelectorAll('.os-modal button')]
        .find((b) => b.textContent.trim() === 'Cancel').click());
      const adminToken = await apiToken('admin');
      const userId = Number(userPage.split('/').pop());
      const duplicate = await fetch(`${BASE}/api/programming/admin/commerce/enrollments`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, product: 'aigopath' }),
      });
      expect(duplicate.status === 409, `a second technology grant answered ${duplicate.status}`);
      expect(['python-programming', 'cybersecurity', 'learn-turkish'].every((slug) => courses.includes(slug)),
        `My Learning listed: ${courses.join(', ')}`);

      step = '5. The administrator sees every enrollment on the account';
      await open(admin, userPage);
      await admin.waitForFunction(() => document.querySelectorAll('table[class] tbody tr, .os-table tbody tr').length > 0,
        { timeout: 30000 });
      const detail = (await state(admin)).text;
      for (const text of ['Full Technology Courses', 'Learn Turkish — full course', 'Cybersecurity', 'Admin grant']) {
        expect(detail.includes(text), `the user's page does not show "${text}"`);
      }

      step = "6. The course's page lists the learner";
      await open(admin, '/admin/courses/turkishpath');
      await admin.waitForFunction((value) => document.querySelector('table')?.innerText.includes(value),
        { timeout: 30000 }, email);

      step = '7. Revoking Turkish';
      await open(admin, userPage);
      await admin.waitForFunction(() => document.body.innerText.includes('Learn Turkish'), { timeout: 30000 });
      await admin.evaluate(() => {
        const row = [...document.querySelectorAll('table tr')].find((r) => r.innerText.includes('Learn Turkish'));
        [...row.querySelectorAll('button')].find((b) => b.textContent.includes('Revoke')).click();
      });
      await admin.waitForSelector('.os-modal', { timeout: 10000 });
      await admin.evaluate(() => [...document.querySelectorAll('.os-modal button')]
        .find((b) => b.textContent.includes('Revoke access')).click());
      await admin.waitForFunction(() => [...document.querySelectorAll('.os-alert--success')]
        .some((el) => el.textContent.includes('revoked')), { timeout: 20000 });
      await refreshLearning();
      const unavailable = await myCourses(learner, '.ac-learn__card--unavailable[data-testid^="my-course-"]');
      expect(unavailable.join() === 'learn-turkish', `unavailable courses were: ${unavailable.join(', ')}`);
      expect(await landing(learner, '/turkish') === '/courses', 'the Turkish course still opened after it was revoked');
      await learner.waitForFunction(() => document.body.innerText.includes('Access to the Turkish course is unavailable'),
        { timeout: 30000 });
      await open(learner, '/courses/learn-turkish');
      await learner.waitForFunction(() => document.body.innerText.includes('Access unavailable'), { timeout: 30000 });

      step = '8. Python and Cybersecurity stay';
      await refreshLearning();
      const active = await myCourses(learner, '.ac-learn__card:not(.ac-learn__card--unavailable)[data-testid^="my-course-"]');
      expect(active.includes('python-programming') && active.includes('cybersecurity') && !active.includes('learn-turkish'),
        `active courses were: ${active.join(', ')}`);
      expect(await landing(learner, '/programming/cyber-security') === '/programming/cyber-security',
        'Cybersecurity closed when Turkish was revoked');
      assertClean(admin, 'administrator');
      learner.problems.length = 0;
    } catch (error) {
      throw new Error(`at step "${step}": ${error.message}`, { cause: error });
    } finally {
      await learnerContext.close();
      await adminContext.close();
      lastPage = null;
    }
  });

  await test('scenarios 9-10: a paid account from before accounts were academy-wide keeps its courses and progress', async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    try {
      // Its English and Turkish accounts are now one, signed in with the English password.
      await signIn(page, 'legacy', '/learning');
      await page.waitForSelector('[data-testid="my-course-learn-english"]', { timeout: 30000 });
      const courses = await myCourses(page);
      expect(courses.join() === 'learn-english,learn-turkish', `after migration My Learning listed: ${courses.join(', ')}`);
      const english = await page.$eval('[data-testid="my-course-learn-english"]', (el) => el.innerText);
      expect(english.includes('Purchased'), `the paid course no longer shows its payment: ${english}`);

      // 10. The progress saved to both old accounts arrives on this device unchanged.
      const kept = await page.waitForFunction(() => (
        localStorage.getItem('englishpath:v1:e2e-legacy') === 'kept-english'
        && localStorage.getItem('turkishpath:v1:e2e-legacy') === 'kept-turkish'
      ), { timeout: 30000 }).then(() => true, () => false);
      expect(kept, 'the progress saved before the migration did not arrive unchanged');

      expect(await landing(page, '/english') === '/english', 'the paid English course did not open');
      expect(await landing(page, '/turkish') === '/turkish', 'the granted Turkish course did not open');
      await open(page, '/profile');
      await page.waitForFunction(() => document.body.innerText.includes('OSA-E2ELEGACY1'), { timeout: 30000 });
      assertClean(page, 'migrated account');
    } finally {
      await context.close();
      lastPage = null;
    }
  });

  const phoneContext = await browser.createBrowserContext();
  const phone = await newPage(phoneContext, { mobile: true });

  await test('one account raises one notification, and reading it sticks', async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    let step = 'start';
    try {
      // This account holds all four courses and owes a password change. The
      // notification belongs to the ACCOUNT, so it must be raised once — not
      // once per course, which is what the old per-platform loop did.
      step = 'sign in as the account that owes a password change';
      await page.goto(`${BASE}/login?next=%2Flearning`, { waitUntil: 'load' });
      await page.waitForSelector('#login-email', { timeout: 30000 });
      await page.type('#login-email', ACCOUNTS.passwordChange.email);
      await page.type('#login-password', ACCOUNTS.passwordChange.password);
      await Promise.all([waitForPath(page, '/learning'), page.click('form button[type="submit"]')]);
      await sleep(1200);

      const bell = () => page.evaluate(() => {
        const button = [...document.querySelectorAll('button[aria-haspopup="menu"]')]
          .find((b) => (b.getAttribute('aria-label') ?? '').startsWith('Notifications'));
        return {
          label: button?.getAttribute('aria-label') ?? '',
          badge: button?.querySelector('.os-icon-btn__badge')?.textContent?.trim() ?? null,
        };
      });
      const openBell = async () => {
        await page.evaluate(() => {
          [...document.querySelectorAll('button[aria-haspopup="menu"]')]
            .find((b) => (b.getAttribute('aria-label') ?? '').startsWith('Notifications'))?.click();
        });
        await sleep(400);
      };
      const listed = () => page.evaluate(() => [...document.querySelectorAll('.os-menu [role="menuitem"]')]
        .map((el) => ({
          title: el.querySelector('.font-semibold')?.textContent?.trim() ?? '',
          href: el.getAttribute('href'),
          read: el.getAttribute('data-read'),
        })));

      step = 'the account-wide notification is raised exactly once';
      const first = await bell();
      expect(first.badge === '1', `the bell shows ${first.badge} notifications, not 1`);

      await openBell();
      const items = await listed();
      const passwordItems = items.filter((item) => /password/i.test(item.title));
      expect(passwordItems.length === 1,
        `${passwordItems.length} password notifications: ${passwordItems.map((i) => i.title).join(' | ')}`);
      // The old wording named a course, which is how the duplicates showed up.
      for (const item of passwordItems) {
        for (const course of ['Technology', 'Turkish', 'Kurdish', 'English']) {
          expect(!item.title.includes(course),
            `the account's password notification names a course: "${item.title}"`);
        }
      }
      expect(passwordItems[0].href === '/settings#account',
        `the notification points at ${passwordItems[0].href}`);

      step = 'the section it points at exists';
      await open(page, '/settings#account', { heading: false });
      const target = await page.evaluate(() => Boolean(document.querySelector('#account')));
      expect(target, 'the notification links to /settings#account, which does not exist');

      step = 'opening it marks it read, and a reload does not undo that';
      await open(page, '/learning');
      await sleep(900);
      const afterRead = await bell();
      expect(afterRead.badge === null,
        `the badge still shows ${afterRead.badge} after the menu was opened`);

      await page.reload({ waitUntil: 'load' });
      await sleep(1400);
      const afterReload = await bell();
      expect(afterReload.badge === null,
        `the notification became unread again after a reload (badge ${afterReload.badge})`);

      // It stays listed, because the learner still has not changed the
      // password — read means seen, not resolved.
      await openBell();
      const still = await listed();
      expect(still.some((item) => /password/i.test(item.title) && item.read === 'true'),
        `after the reload the menu lists: ${still.map((i) => `${i.title}=${i.read}`).join(', ')}`);
      assertClean(page, 'notifications');
    } catch (error) {
      error.message = `${error.message}\n      step: ${step}`;
      throw error;
    } finally {
      await context.close();
    }
  });

  await test('My Learning shows the courses bought, not every course on the site', async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    try {
      // This account bought Python Programming Basics and Cybersecurity. The other
      // four technology courses are not theirs and must not be listed: an
      // enrollment names its courses, and the browser must not fall back to
      // "everything this site teaches".
      await signIn(page, 'twoTechCourses', '/learning');
      await page.waitForSelector('[data-testid^="my-course-"]', { timeout: 30000 });
      const held = await myCourses(page);   // already sorted
      expect(held.join() === 'cybersecurity,python-programming',
        `My Learning lists: ${held.join(', ')}`);
      for (const other of ['artificial-intelligence', 'data-analysis',
        'application-development', 'user-interface-development']) {
        expect(!held.includes(other), `My Learning lists ${other}, which was never bought`);
      }

      // And the guard agrees: one opens, the others do not.
      await page.goto(`${BASE}/programming/python-basics`, { waitUntil: 'load' });
      expect((await state(page)).pathname === '/programming/python-basics',
        'the course they bought did not open');
      await page.goto(`${BASE}/programming/artificial-intelligence`, { waitUntil: 'load' });
      expect((await state(page)).pathname !== '/programming/artificial-intelligence',
        'a course they never bought opened');
      page.problems.length = 0;
    } finally {
      await context.close();
    }
  });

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
    // The sign-in pages, as a visitor sees them.
    await signOut(phone);
    for (const url of ['/login', '/signup', '/programming/login', '/kurdish/login',
      '/legal', '/legal/terms', '/legal/privacy', '/legal/courses', '/legal/payments',
      '/legal/exams', '/legal/accounts', '/legal/cookies']) await measure(url);
    await signIn(phone, 'turkishLearner', '/turkish');
    for (const url of ['/', '/courses', '/courses/artificial-intelligence', '/courses/learn-kurdish', '/how-it-works',
      '/learning-paths', '/about', '/learning', '/profile', '/settings',
      '/turkish', '/turkish/levels/a1', '/turkish/vocabulary']) {
      await measure(url);
    }
    await signOut(phone);
    await signIn(phone, 'kurdishLearner', '/kurdish');
    for (const url of ['/kurdish', '/kurdish/vocabulary']) await measure(url);
    await signOut(phone);
    await signIn(phone, 'programmingStudent', '/programming');
    for (const url of ['/programming', '/programming/python-basics', '/programming/fundamentals',
      '/programming/exam', '/programming/ai-clarity', '/programming/ui-clarity']) {
      await measure(url);
    }
    await signOut(phone);
    await signIn(phone, 'admin', '/admin');
    for (const url of ['/admin', '/admin/users', '/admin/courses', '/admin/courses/aigopath',
      '/admin/enrollments', '/admin/audit']) {
      await measure(url);
    }
    // A dialog has to fit on the phone as well as the page behind it.
    await open(phone, '/admin/users');
    await phone.evaluate(() => [...document.querySelectorAll('button')]
      .find((b) => b.textContent.includes('Create user')).click());
    await phone.waitForSelector('#new-email', { timeout: 20000 });
    const dialog = await phone.evaluate(() => {
      const panel = document.querySelector('.os-modal');
      return {
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        wider: panel ? Math.round(panel.getBoundingClientRect().width) - document.documentElement.clientWidth : 0,
      };
    });
    if (dialog.overflow > 1) wide.push(`the create-user dialog makes the page ${dialog.overflow}px too wide`);
    if (dialog.wider > 0) wide.push(`the create-user dialog is ${dialog.wider}px wider than the phone`);
    await phone.keyboard.press('Escape');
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
