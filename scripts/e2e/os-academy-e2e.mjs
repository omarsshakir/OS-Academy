/**
 * OS Academy end-to-end suite: the built static site, as a visitor sees it.
 *
 *   npm run build
 *   npm run test:e2e
 *
 * OS Academy is a static site on GitHub Pages: there is no server, no
 * account and no database. Lessons, progress and examinations all run in the
 * visitor's browser, and progress stays in that browser. This serves the
 * finished dist/ exactly as GitHub Pages does (scripts/lib/pages-server.mjs:
 * the repository's sub-path, a redirect for a folder's address without its
 * slash, 404.html for addresses with no file) and drives Chrome through:
 *
 *   - the home page, the catalogue and every course page, with nothing that
 *     asks for an account and every link inside the site's sub-path;
 *   - every technology lesson (all 13 tracks), every Turkish and English
 *     lesson, every Kurdish topic, and every page in each course's sidebar;
 *   - every language examination level, sat from start to a graded result,
 *     with a set number of answers right so the marking is checked, not just
 *     shown; the clock running out with the page open, and a paper found past
 *     its time; the Exam Hall, answered, revealed and reloaded;
 *   - progress and results surviving a reload, and a browser that is closed
 *     and opened again with the same profile; another browser starting fresh;
 *   - the removed account and administration pages answering "not found";
 *   - addresses opened directly and refreshed, each course's address with and
 *     without a trailing slash, and phone layouts.
 *
 * A test fails on an uncaught exception, a console error, a request for a
 * file of the site that is not there, a page reached through a server
 * redirect (a folder of the build with that page's address), any request for
 * /api/, or any request to a host other than the ones the site is known to
 * use (Google Fonts and the Pyodide CDN). Those are answered here, not on the
 * network: fonts are refused, and Pyodide is replaced by a small stand-in so
 * the Exam Hall can start without downloading 7 MB. E2E_PYODIDE=1 lets the
 * real one through.
 *
 * The examinations are sat with the site's real banks: the right answers are
 * read from the paper the site keeps in the browser's storage, which a static
 * site cannot hide (see src/shared/exams/engine.ts). Nothing is printed from
 * them.
 *
 * Environment:
 *   CHROME_PATH        browser to use (found automatically otherwise)
 *   OS_ACADEMY_BASE    the sub-path the build was made for (default /OS-Academy)
 *   EXAM_HALL_BANK     the Exam Hall bank the build was made with (default: the sample)
 *   E2E_PYODIDE=1      load the real in-browser Python engine from its CDN
 *   E2E_HEADFUL=1      show the browser window
 *
 * Failure screenshots and results.json go to test-results/e2e/.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { findChrome } from '../lib/chrome.mjs';
import { servePages } from '../lib/pages-server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'test-results', 'e2e');
const SITES = ['programming', 'turkish', 'kurdish', 'english'];
const EXAM_SITES = ['turkish', 'kurdish', 'english'];
const EXAM_LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'c1plus'];
const EXAM_STORE = 'os-academy:exams:v1:';
const HALL_STORE = 'os-academy:exam-hall:v1';
const LIVE_PYODIDE = Boolean(process.env.E2E_PYODIDE);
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
// Wording that would mean an account, a sign-in, a payment or a lock is still
// asked for. The academy's own pages and every page's chrome (header,
// sidebar, menus, footer) are held to it. A course's lessons are not: they
// teach these words (the security course builds login systems, an English
// lesson says "the door is locked", a Kurdish one is about prices), so a
// lesson page is checked for lock markers instead.
const ACCOUNT_TEXT = /\b(?:sign in|log in|log ?out|sign out|sign up|create (?:an |your )?account|your account|forgot(?:ten)? (?:your )?password|reset (?:your )?password|administrator|admin console|request access|enrolled|enrol+ now|assigned (?:to you|by)|locked)\b/i;
const PAYING = /\$\s?\d|\b(?:pay|pays|paid|paying|payments?|prices?|priced|pricing|purchas\w*|buy|buying|bought|checkout|instal+ments?|refunds?|invoices?|receipts?|subscri(?:be|ption))\b/i;
// Saying that nothing is locked is the point; the catalogue names the
// security course's own subjects and the Kurdish course's.
const NEGATED_LOCK = /\b(?:nothing|none|no|not|never|without)\b[^.\n]{0,40}?\blocked\b/gi;
const CURRICULUM = ['login and session systems', 'login systems', 'Counting, dates, prices and time'];
const SERVER_TEXT = /\b(?:our server|the server|backend|full platform|showcase)\b/i;
const CHROME = 'header, footer, aside.os-sidebar, .os-tabbar';
const LOCK_MARKERS = '#os-main .is-locked, #os-main [data-locked="true"], #os-main svg.lucide-lock';
// Addresses that belonged to accounts and administration, and must not exist.
const OBSOLETE_HREF = /\/(?:login|logout|register|signup|sign-in|profile|security|admin|accounts|exam-bank|forgot-password|reset-password|verify-email|setup)(?:[/?#.]|$)/;
// The only hosts the site is known to contact; any other fails the test.
const KNOWN_HOSTS = /^(?:fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|unpkg\.com)$/;
const PYODIDE_HOSTS = /^(?:cdn\.jsdelivr\.net|unpkg\.com)$/;
// Stands in for Pyodide: enough for the worker to report "ready" and run.
const FAKE_PYODIDE = `self.loadPyodide = async () => ({
  globals: { set() {} },
  runPython() {
    return JSON.stringify({ success: true, stdout: "(Python is not loaded in this test run)\\n", error: null, phase: null });
  },
});`;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

if (!fs.existsSync(path.join(DIST, 'index.html')) || !fs.existsSync(path.join(DIST, '404.html'))) {
  console.error('dist/ is missing or unfinished. Run `npm run build` first.');
  process.exit(1);
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const readJson = (file) => JSON.parse(fs.readFileSync(path.resolve(ROOT, file), 'utf8'));
const PROGRAMMING = readJson('src/generated/programming-catalog.json');
const TURKISH = readJson('src/generated/turkish-catalog.json');
const ENGLISH = readJson('src/generated/english-catalog.json');
const KURDISH = readJson('src/generated/kurdish-catalog.json');
const HALL_BANK = readJson(process.env.EXAM_HALL_BANK?.trim() || 'src/AIGoPath/exam/questions.sample.json');
const HALL_BY_ID = new Map(HALL_BANK.map((q) => [q.id, q]));

const pages = await servePages(DIST);
const { origin: ORIGIN, base: BASE, site: SITE } = pages;
const href = (route) => `${SITE}${route.replace(/^\//, '')}`;
/** An address of the site as the app's router sees it, or null outside the site. */
const local = (pathname) => {
  if (`${pathname}/` === BASE) return '/';
  return pathname.startsWith(BASE) ? `/${pathname.slice(BASE.length)}` : null;
};

/* ------------------------------------------------------------------------ */
/* Harness                                                                   */
/* ------------------------------------------------------------------------ */

const results = [];
const externalHosts = new Map();
let lastPage = null;
let stubServed = 0;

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

const ownOrigin = (url) => url.startsWith(ORIGIN);

function launch(options = {}) {
  return puppeteer.launch({
    executablePath: findChrome(),
    headless: !process.env.E2E_HEADFUL,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
    ...options,
  });
}

/** A tab that records everything that went wrong, and answers other hosts itself. */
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
    // The document for an address with no file is 404.html, answered with
    // 404 as GitHub Pages does; Chrome logs that, and it is expected. Other
    // hosts are refused on purpose (see the request handler).
    if (/Failed to load resource/.test(text) && (!url || !ownOrigin(url) || page.lastDocument404 === url)) return;
    page.problems.push(`console: ${text.slice(0, 240)}${url ? ` (${url})` : ''}`);
  });
  page.on('dialog', (dialog) => dialog.accept().catch(() => undefined));
  await page.setRequestInterception(true);
  page.on('request', (request) => {
    const raw = request.url();
    if (!/^https?:/.test(raw)) {
      request.continue().catch(() => undefined);
      return;
    }
    const url = new URL(raw);
    if (url.origin === ORIGIN) {
      // A page of the site asking for an API. (The suite itself opens /api as an address, to see it is not a page.)
      if (request.resourceType() !== 'document' && /(^|\/)api(\/|$)/.test(url.pathname)) {
        page.problems.push(`asked for a server API: ${url.pathname}`);
        request.abort('blockedbyclient').catch(() => undefined);
        return;
      }
      if (local(url.pathname) === null) page.problems.push(`asked for ${url.pathname}, outside ${BASE}`);
      request.continue().catch(() => undefined);
      return;
    }
    externalHosts.set(url.host, (externalHosts.get(url.host) ?? 0) + 1);
    if (!KNOWN_HOSTS.test(url.host)) page.problems.push(`contacted an unexpected host: ${url.host}`);
    if (PYODIDE_HOSTS.test(url.host) && /\/pyodide\.js$/.test(url.pathname) && !LIVE_PYODIDE) {
      stubServed += 1;
      request.respond({ status: 200, contentType: 'text/javascript', body: FAKE_PYODIDE }).catch(() => undefined);
      return;
    }
    if (LIVE_PYODIDE && PYODIDE_HOSTS.test(url.host)) {
      request.continue().catch(() => undefined);
      return;
    }
    request.abort('blockedbyclient').catch(() => undefined);
  });
  page.on('requestfailed', (request) => {
    const url = request.url();
    const reason = request.failure()?.errorText ?? '';
    if (!ownOrigin(url) || reason.includes('ERR_ABORTED') || reason.includes('BLOCKED_BY_CLIENT')) return;
    page.problems.push(`request failed: ${reason} ${url}`);
  });
  page.on('response', (response) => {
    const url = response.url();
    if (!ownOrigin(url)) return;
    // Pages redirects a folder's address to the folder, so a page reached
    // through a redirect shares its address with a folder of the build. (The
    // site's root without its slash is the one folder that is meant to.)
    const { pathname } = new URL(url);
    if (response.status() >= 300 && response.status() < 400
      && response.request().resourceType() === 'document' && `${pathname}/` !== BASE) {
      page.problems.push(`the server redirected ${local(pathname) ?? pathname} to ${response.headers().location ?? '(nowhere)'}: a folder of the build has this page's address`);
      return;
    }
    if (response.status() < 400) return;
    // An address with no file is answered with 404.html, as on GitHub Pages.
    if (response.request().resourceType() === 'document') {
      page.lastDocument404 = url;
      return;
    }
    page.problems.push(`missing file: HTTP ${response.status()} ${url}`);
  });
  lastPage = page;
  return page;
}

function assertClean(page, where) {
  const problems = [...new Set(page.problems)];
  page.problems.length = 0;
  expect(problems.length === 0, `${where}:\n${problems.join('\n')}`);
}

/** Opens an address of the site and waits for the app to draw its main content. */
async function open(page, route, { heading = true } = {}) {
  lastPage = page;
  await page.goto(href(route), { waitUntil: 'load', timeout: 60000 });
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

async function state(page) {
  const now = await page.evaluate(() => ({
    pathname: location.pathname,
    search: location.search,
    h1: (document.querySelector('#os-main h1, h1')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
    heading: (document.querySelector('#os-main h1, #os-main h2, h1')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
    errorState: Boolean(document.querySelector('.os-state--error')),
    // The layout viewport, not window.innerWidth: on a phone Chrome widens
    // innerWidth to whatever the page demands, which hides the overflow.
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    brokenImages: [...document.images].filter((img) => img.complete && img.naturalWidth === 0 && img.src)
      .map((img) => img.src),
    text: document.body.innerText,
  }));
  return { ...now, pathname: local(now.pathname) ?? `(outside the site) ${now.pathname}` };
}

function wordingMatches(pattern, text) {
  const visible = CURRICULUM.reduce((rest, phrase) => rest.split(phrase).join(' '), text)
    .replace(NEGATED_LOCK, ' ');
  return visible.split('\n').map((line) => line.trim()).filter((line) => pattern.test(line));
}
const accountWording = (text) => wordingMatches(ACCOUNT_TEXT, text);

const isCoursePage = (route) => SITES.some((site) => route === `/${site}` || route.startsWith(`/${site}/`));

/**
 * What on the page still asks for an account, a payment or a server, or
 * shows a lock. An academy page is read whole; a course page by its chrome,
 * plus any lock marker in its content.
 */
async function accessProblems(page, route) {
  const found = await page.evaluate((chrome, markers) => ({
    chrome: [...document.querySelectorAll(chrome)].map((el) => el.innerText).join('\n'),
    all: document.body.innerText,
    locks: document.querySelectorAll(markers).length,
  }), CHROME, LOCK_MARKERS);
  const text = isCoursePage(route) ? found.chrome : found.all;
  const problems = [
    ...accountWording(text).map((line) => `account wording: ${line}`),
    ...(isCoursePage(route) ? [] : wordingMatches(PAYING, text).map((line) => `payment wording: ${line}`)),
    ...wordingMatches(SERVER_TEXT, text).map((line) => `server wording: ${line}`),
  ];
  if (found.locks) problems.push(`${found.locks} lock marker(s) in the page`);
  return problems;
}

const notFoundIn = (text) => Object.values(NOT_FOUND).some((marker) => text.includes(marker));

/**
 * Every link on the page, as an address of the site ("/courses"). A link to
 * the site's own host outside its sub-path would be broken on GitHub Pages,
 * and is recorded as a problem of the page.
 */
async function linksOn(page, selector = 'a[href]') {
  const links = await page.$$eval(selector, (items) => items.map((a) => ({
    raw: a.getAttribute('href') ?? '',
    abs: a.href,
  })));
  const out = new Set();
  for (const { raw, abs } of links) {
    if (!raw || raw.startsWith('#') || /^(?:javascript|mailto|tel):/i.test(raw)) continue;
    if (!ownOrigin(abs)) continue;
    const url = new URL(abs);
    const route = local(url.pathname);
    if (route === null) {
      page.problems.push(`link "${raw}" leaves the site path ${BASE}`);
      continue;
    }
    out.add(`${route}${url.search}`);
  }
  return [...out];
}

const sidebarLinks = (page) => linksOn(page, 'aside.os-sidebar a[href]');

/** Visits every address and reports all the pages that failed, not just the first. */
async function visitAll(page, routes, { rtl = false } = {}) {
  const failures = [];
  for (const route of routes) {
    try {
      await open(page, route);
      const now = await state(page);
      const wanted = route.split(/[?#]/)[0];
      if (!now.pathname.startsWith(wanted)) failures.push(`${route}: ended up at ${now.pathname}`);
      if (now.errorState) failures.push(`${route}: shows an error state`);
      if (!now.heading) failures.push(`${route}: no heading`);
      if (notFoundIn(now.text)) failures.push(`${route}: is "not found"`);
      if (now.brokenImages.length) failures.push(`${route}: images did not load: ${now.brokenImages.join(', ')}`);
      const access = await accessProblems(page, route);
      if (access.length) failures.push(`${route}: ${access[0]}`);
      if (rtl) {
        const dir = await page.evaluate(() => document.querySelector('.os-platform')?.getAttribute('dir'));
        if (dir !== 'rtl') failures.push(`${route}: not right-to-left (dir=${dir})`);
      }
      await linksOn(page);
      const problems = [...new Set(page.problems)];
      page.problems.length = 0;
      if (problems.length) failures.push(`${route}: ${problems.join(' | ')}`);
    } catch (error) {
      failures.push(`${route}: ${error.message.split('\n')[0]}`);
      page.problems.length = 0;
    }
  }
  expect(failures.length === 0, failures.join('\n'));
}

/** Goes to an address and reports where the browser ended up, as a site address. */
async function landing(page, route) {
  await page.goto(href(route), { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('#os-main', { timeout: 30000 });
  await sleep(400);
  return local(await page.evaluate(() => location.pathname));
}

/**
 * Clicks an element once the page has stopped moving it. The Exam Hall
 * scrolls smoothly to the top of the paper at each question; a click aimed
 * while that scroll is still running lands where the element was, not where
 * it is.
 */
async function clickSteady(page, selector) {
  await page.waitForSelector(selector, { timeout: 15000 });
  await page.evaluate((selector) => new Promise((resolve) => {
    let last = null;
    let still = 0;
    let frames = 0;
    const tick = () => {
      const top = document.querySelector(selector)?.getBoundingClientRect().top ?? null;
      still = top === last ? still + 1 : 0;
      last = top;
      frames += 1;
      // Three frames in the same place, or give up waiting after ~5 s.
      if (still >= 3 || frames > 300) resolve();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), selector);
  await page.click(selector);
}

/** This browser's stored examination record for a course. */
const examStore = (page, site) => page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), `${EXAM_STORE}${site}`);

/** Rewrites a stored attempt, as a visitor's clock moving on would. */
const editAttempt = (page, site, id, changes) => page.evaluate((key, id, changes) => {
  const store = JSON.parse(localStorage.getItem(key));
  const attempt = store.attempts.find((a) => a.id === id);
  Object.assign(attempt, changes);
  localStorage.setItem(key, JSON.stringify(store));
}, `${EXAM_STORE}${site}`, id, changes);

/** Starts a level from its course's examination hall. Returns the attempt's id. */
async function startLevel(page, site, index) {
  await open(page, `/${site}/exams`);
  await page.waitForSelector('.os-exam-level', { timeout: 30000 });
  await page.evaluate((index) => {
    const button = document.querySelectorAll('.os-exam-level')[index]?.querySelector('.os-exam-level__foot button');
    if (!button) throw new Error(`no level ${index}`);
    if (button.disabled) throw new Error(`the level cannot be started: ${button.title || button.textContent}`);
    button.click();
  }, index);
  await page.waitForFunction((base, site) => location.pathname.startsWith(`${base}${site}/exams/`)
    && /\/\d+$/.test(location.pathname), { timeout: 30000 }, BASE, site);
  await page.waitForSelector('.os-exam-pip', { timeout: 30000 });
  return Number(new URL(page.url()).pathname.split('/').pop());
}

/** Answers question `i` (0-based) of the open paper, rightly or wrongly. */
async function answerOne(page, paper, i, right) {
  await page.evaluate((i) => document.querySelectorAll('.os-exam-pip')[i].click(), i);
  await page.waitForFunction(
    (i) => document.querySelectorAll('.os-exam-pip')[i]?.classList.contains('os-exam-pip--current'),
    { timeout: 10000 }, i,
  );
  const question = paper[i];
  const choice = right ? question.answer_index : (question.answer_index + 1) % question.options.length;
  const before = await page.$$eval('.os-exam-pip--done', (items) => items.length);
  await page.evaluate((choice) => {
    const options = [...document.querySelectorAll('.os-exam-options .os-exam-option')];
    if (!options[choice]) throw new Error(`no option ${choice}`);
    options[choice].click();
  }, choice);
  await page.waitForFunction((n) => document.querySelectorAll('.os-exam-pip--done').length > n,
    { timeout: 10000 }, before);
}

/**
 * Sits one level: starts it from the hall, answers 30 of 40 questions with
 * the right option and 10 with a wrong one, checks that nothing gave the key
 * away on screen before the paper was in, hands it in through the
 * confirmation, and checks the result, its review, and that a reload shows
 * the same result. Returns the attempt's id.
 */
async function sitExam(page, site, index, level) {
  const attempt = await startLevel(page, site, index);
  const store = await examStore(page, site);
  const record = store?.attempts.find((a) => a.id === attempt);
  expect(record && record.status === 'in_progress', 'the paper was not kept in this browser');
  expect(record.level === level, `started ${record.level}, not ${level}`);
  const paper = record.paper;
  expect(record.size === 40 && paper.length === 40, `the paper has ${paper.length} questions`);
  expect(new Set(paper.map((q) => q.qid)).size === 40, 'the paper repeats a question');
  expect(paper.every((q) => q.level === level && q.site === site), 'the paper has questions from another level or course');
  expect(Date.parse(record.expires_at) - Date.parse(record.started_at) === 45 * 60 * 1000, 'the paper is not timed for 45 minutes');
  const clock = await page.$eval('.os-exam-clock', (el) => el.textContent.trim()).catch(() => '');
  expect(/\b4[45]:\d\d\b/.test(clock), `the clock shows "${clock}"`);

  const pips = await page.$$eval('.os-exam-pip', (items) => items.length);
  expect(pips === 40, `the palette has ${pips} questions`);
  const marked = await page.$$('.os-exam-option--right, .os-exam-option--wrong, .os-exam-why');
  expect(marked.length === 0, 'the paper shows answers or explanations before it is handed in');

  for (let i = 0; i < 40; i += 1) await answerOne(page, paper, i, i < 30);

  await page.evaluate(() => {
    const submit = [...document.querySelectorAll('button.os-btn--platform.os-btn--sm')]
      .find((button) => ['Submit', 'تسليم', 'Gönder', 'Teslim et'].includes(button.textContent.trim()));
    if (!submit) throw new Error('no Submit button');
    submit.click();
  });
  await page.waitForSelector('.os-modal .os-btn--platform', { timeout: 10000 });
  await page.click('.os-modal .os-btn--platform');
  await page.waitForSelector('.os-exam-verdict', { timeout: 30000 });
  const explained = paper.filter((q) => (q.explanation ?? '').trim()).length;
  const result = () => page.evaluate(() => ({
    score: document.querySelector('.os-exam-score__value')?.textContent.trim(),
    pass: Boolean(document.querySelector('.os-exam-verdict--pass')),
    reviewed: document.querySelectorAll('.os-exam-review__item').length,
    right: document.querySelectorAll('.os-exam-review .os-exam-option--right').length,
    wrong: document.querySelectorAll('.os-exam-review .os-exam-option--wrong').length,
    why: [...document.querySelectorAll('.os-exam-why')].filter((p) => p.textContent.trim()).length,
  }));
  let shown = await result();
  expect(shown.score === '30' && shown.pass, `scored ${shown.score} (${shown.pass ? 'pass' : 'fail'}), expected 30 of 40, a pass`);
  expect(shown.reviewed === 40 && shown.right === 40, `the review shows ${shown.reviewed} questions, ${shown.right} answers`);
  expect(shown.wrong === 10, `the review marks ${shown.wrong} wrong answers, expected 10`);
  expect(shown.why === explained, `the review explains ${shown.why} of ${explained} questions`);

  const graded = (await examStore(page, site)).attempts.find((a) => a.id === attempt);
  expect(graded.status === 'submitted' && graded.correct === 30 && graded.percentage === 75 && graded.passed,
    `the paper was marked ${graded.status}, ${graded.correct} right, ${graded.percentage}%`);

  // The result is kept: a reload of the attempt's address shows it again.
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('.os-exam-verdict', { timeout: 30000 });
  shown = await result();
  expect(shown.score === '30' && shown.reviewed === 40, `after a reload the result shows ${shown.score}`);
  return attempt;
}

/** Steps through the first Python lesson to its end, which completes it. */
async function completeFirstPythonLesson(page) {
  await open(page, '/programming/python-basics');
  await page.waitForSelector('.level-card .open-lesson-btn', { timeout: 30000 });
  await page.evaluate(() => document.querySelector('.level-card .open-lesson-btn').click());
  await page.evaluate(() => {
    for (let step = 0; step < 120; step += 1) document.getElementById('next-step-btn')?.click();
  });
  await sleep(500);
  page.problems.length = 0;
}

/* ------------------------------------------------------------------------ */
/* The suite                                                                 */
/* ------------------------------------------------------------------------ */

let browser;
try {
  browser = await launch();
  console.log(`\n  OS Academy end-to-end — ${SITE} (the built site, served as GitHub Pages serves it)\n`);

  const visitorContext = await browser.createBrowserContext();
  const visitor = await newPage(visitorContext);

  /* ------------------------------------------------------ a new visitor */
  await test('a new visitor opens the academy with nothing to sign in to', async () => {
    await open(visitor, '/');
    const now = await state(visitor);
    expect(now.pathname === '/', `the home page went to ${now.pathname}`);
    expect(now.h1 === 'Learn skills that build your future', `the hero heading was "${now.h1}"`);
    const access = await accessProblems(visitor, '/');
    expect(access.length === 0, `the home page: ${access.join(' | ')}`);
    expect(!INTERNAL_NAMES.test(now.text), 'the home page shows an internal product name');
    for (const text of ['Python Programming Basics', 'Learn Turkish', 'Learn English', 'Learn Kurdish']) {
      expect(now.text.includes(text), `the home page is missing "${text}"`);
    }
    const header = await linksOn(visitor, 'header a[href]');
    expect(header.includes('/courses'), 'the header has no link to the courses');
    expect(header.includes('/learning'), 'the header has no link to My Learning');
    const logo = await visitor.$eval('.os-brand__mark', (img) => ({ src: img.getAttribute('src'), width: img.naturalWidth }));
    expect(logo.src === `${BASE}brand/os-academy.png` && logo.width > 0, `the logo did not load from ${logo.src}`);
    expect(now.brokenImages.length === 0, `images did not load: ${now.brokenImages.join(', ')}`);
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
    expect(!now.text.includes('could not be loaded'), 'the page says the catalogue could not be loaded');
    const access = await accessProblems(visitor, '/courses');
    expect(access.length === 0, `the catalogue: ${access.join(' | ')}`);
    assertClean(visitor, 'catalogue');
  });

  await test('every course page starts the course, with no sign-in, enrolment or payment', async () => {
    await open(visitor, '/courses');
    await visitor.waitForSelector('.ac-card__link', { timeout: 30000 });
    const courses = await linksOn(visitor, '.ac-card__link');
    expect(courses.length >= 10, `only ${courses.length} course links`);
    const failures = [];
    let opened = 0;
    let upcoming = 0;
    for (const route of courses) {
      await open(visitor, route);
      await visitor.waitForFunction(() => !document.body.innerText.includes('Loading…'), { timeout: 15000 });
      const access = await accessProblems(visitor, route);
      if (access.length) failures.push(`${route}: ${access[0]}`);
      // A course being prepared says so and offers the ones that are taught.
      if (!(await visitor.$('.ac-start'))) {
        const now = await state(visitor);
        if (now.text.includes('Coming soon')) upcoming += 1;
        else failures.push(`${route}: no way to start it, and not marked as coming soon`);
        continue;
      }
      const panel = await visitor.$eval('.ac-start', (aside) => ({
        terms: aside.querySelector('.ac-start__terms')?.textContent ?? '',
        disabled: Boolean(aside.querySelector('.ac-start__actions button[disabled]')),
      }));
      const start = await linksOn(visitor, '.ac-start__actions a');
      if (panel.terms.includes('Open to everyone')) {
        opened += 1;
        const entry = start[0] ?? '';
        if (!SITES.some((site) => entry === `/${site}` || entry.startsWith(`/${site}/`))) {
          failures.push(`${route}: "Start learning" goes to "${entry}"`);
        }
      } else if (!panel.disabled) {
        failures.push(`${route}: neither open nor marked as in preparation`);
      }
    }
    expect(opened >= 9, `only ${opened} courses are open`);
    expect(opened + upcoming === courses.length, `${courses.length - opened - upcoming} course pages did not draw`);
    expect(failures.length === 0, failures.join('\n'));
    assertClean(visitor, 'course pages');
  });

  await test('"Start learning" opens the course itself, inside the site path', async () => {
    await open(visitor, '/courses/learn-turkish');
    await visitor.waitForSelector('.ac-start__actions a', { timeout: 30000 });
    await Promise.all([
      visitor.waitForFunction((base) => location.pathname.startsWith(`${base}turkish`), { timeout: 30000 }, BASE),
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

  await test('a course address is served as it is, with or without a trailing slash, opened or refreshed', async () => {
    // GitHub Pages redirects a folder's address to the folder: while the
    // build had programming/, turkish/ and kurdish/ folders, those three
    // courses opened as "/programming/", and the sidebar lost its place.
    const failures = [];
    for (const site of SITES) {
      for (const typed of [`/${site}`, `/${site}/`]) {
        const fresh = await browser.createBrowserContext();
        const page = await newPage(fresh);
        try {
          for (const how of ['opened', 'refreshed']) {
            const response = how === 'opened'
              ? await page.goto(href(typed), { waitUntil: 'load', timeout: 60000 })
              : await page.reload({ waitUntil: 'load', timeout: 60000 });
            await page.waitForSelector('aside.os-sidebar', { timeout: 30000 });
            await sleep(300);
            const label = `${typed} ${how}`;
            const hops = response.request().redirectChain()
              .map((hop) => `${hop.response()?.status()} ${local(new URL(hop.url()).pathname)}`);
            const now = await page.evaluate(() => ({
              pathname: location.pathname,
              current: [...document.querySelectorAll('aside.os-sidebar a[aria-current="page"]')]
                .map((a) => a.getAttribute('href')),
              text: document.body.innerText,
            }));
            if (hops.length) failures.push(`${label}: the server redirected it (${hops.join(', ')})`);
            if (local(now.pathname) !== `/${site}`) failures.push(`${label}: the address is ${local(now.pathname)}, not /${site}`);
            if (notFoundIn(now.text)) failures.push(`${label}: is "not found"`);
            if (now.current.length !== 1 || now.current[0] !== `${BASE}${site}`) {
              failures.push(`${label}: the sidebar marks [${now.current.join(', ')}] as the current page, not ${BASE}${site}`);
            }
          }
          failures.push(...[...new Set(page.problems)].map((problem) => `${typed}: ${problem}`));
        } finally {
          await fresh.close();
        }
      }
    }
    lastPage = visitor;
    expect(failures.length === 0, failures.join('\n'));
  });

  await test('the academy\'s own pages draw, and say nothing about accounts, payments or a server', async () => {
    await visitAll(visitor, ['/how-it-works', '/learning-paths', '/about', '/learning', '/settings']);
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
      await linksOn(visitor);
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
      for (const route of await linksOn(visitor, `a[href^="${BASE}turkish/lesson/"]`)) lessons.add(route.split(/[?#]/)[0]);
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
      const links = (await sidebarLinks(visitor)).filter((route) => route.startsWith(`/${site}`));
      expect(links.length >= 5, `the ${site} sidebar has ${links.length} links`);
      const obsolete = links.filter((route) => OBSOLETE_HREF.test(route));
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
    await visitor.waitForSelector(`aside.os-sidebar a[href="${BASE}turkish/teacher"]`, { timeout: 10000 });
    await open(visitor, '/turkish/teacher');
    now = await state(visitor);
    expect(now.h1 === 'Öğretmen Araçları', `the heading was "${now.h1}"`);
    const wording = accountWording(now.text);
    expect(wording.length === 0, `teacher tools mention accounts or locks: ${wording.join(' | ')}`);
    expect((await accessProblems(visitor, '/turkish/teacher')).length === 0, 'teacher tools show a lock');
    assertClean(visitor, 'teacher tools');
  });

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
      const text = await page.evaluate(() => document.body.innerText);
      expect(/practice examinations|امتحانات تدريبية/i.test(text), 'the hall does not say these are practice examinations');
      assertClean(page, `${site} examinations`);
    });
  }

  await test('two papers for the same level are drawn differently', async () => {
    const { page, attempts } = sittings.english ?? {};
    expect(page && attempts.length, 'no English sittings to compare');
    lastPage = page;
    const second = await startLevel(page, 'english', 0);
    const store = await examStore(page, 'english');
    const first = store.attempts.find((a) => a.id === attempts[0]);
    const again = store.attempts.find((a) => a.id === second);
    const a = first.paper.map((q) => q.qid);
    const b = again.paper.map((q) => q.qid);
    const samePlace = a.filter((qid, i) => b[i] === qid).length;
    expect(a.join() !== b.join(), 'the second paper is the first one again');
    expect(samePlace < 10, `${samePlace} questions sit at the same place on both papers`);
    // While it is open the hall offers to continue it, and starts no other.
    await open(page, '/english/exams');
    await page.waitForSelector('.os-exam-level', { timeout: 30000 });
    const hallNow = await page.evaluate(() => ({
      startable: [...document.querySelectorAll('.os-exam-level__foot button')].filter((b) => !b.disabled).length,
      resume: document.querySelector('[aria-labelledby="os-exam-live"] a')?.getAttribute('href') ?? '',
    }));
    expect(hallNow.startable === 0, `${hallNow.startable} levels can be started while a paper is open`);
    expect(hallNow.resume === `${BASE}english/exams/${second}`, `"Continue" goes to ${hallNow.resume || 'nowhere'}`);
    await Promise.all([
      page.waitForSelector('.os-exam-pip', { timeout: 30000 }),
      page.click('[aria-labelledby="os-exam-live"] a'),
    ]);
    const resumed = Number(new URL(page.url()).pathname.split('/').pop());
    expect(resumed === second, `"Continue" opened paper ${resumed} instead of ${second}`);
    assertClean(page, 'second paper');
  });

  await test('the clock runs out with the page open: the paper is handed in and marked', async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    try {
      const attempt = await startLevel(page, 'kurdish', 1);
      const paper = (await examStore(page, 'kurdish')).attempts.find((a) => a.id === attempt).paper;
      for (let i = 0; i < 3; i += 1) await answerOne(page, paper, i, true);
      // Move the deadline to a few seconds from now, as if the visitor had
      // been sitting the paper for almost 45 minutes.
      const deadline = Date.now() + 6000;
      await editAttempt(page, 'kurdish', attempt, {
        started_at: new Date(deadline - 45 * 60 * 1000).toISOString(),
        expires_at: new Date(deadline).toISOString(),
      });
      await page.reload({ waitUntil: 'load' });
      await page.waitForSelector('.os-exam-clock', { timeout: 30000 });
      const clock = await page.$eval('.os-exam-clock', (el) => el.textContent.trim());
      expect(/\b00:0[0-6]\b/.test(clock), `the clock shows ${clock}, not the last seconds`);
      expect(await page.$('.os-exam-clock--danger'), 'the clock is not marked as nearly out');
      await page.waitForSelector('.os-exam-verdict', { timeout: 30000 });
      const record = (await examStore(page, 'kurdish')).attempts.find((a) => a.id === attempt);
      expect(record.status === 'submitted' && record.correct === 3 && record.unanswered === 37,
        `the paper was marked ${record.status}, ${record.correct} right, ${record.unanswered} unanswered`);
      expect(!record.passed, 'three right answers out of 40 passed');
      assertClean(page, 'time running out');
    } finally {
      await context.close();
      lastPage = null;
    }
  });

  await test('a paper found past its time is closed as out of time, and marked on what was answered', async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    try {
      const attempt = await startLevel(page, 'turkish', 2);
      const paper = (await examStore(page, 'turkish')).attempts.find((a) => a.id === attempt).paper;
      for (let i = 0; i < 4; i += 1) await answerOne(page, paper, i, true);
      await answerOne(page, paper, 4, false);
      // The tab was closed and reopened an hour later.
      await editAttempt(page, 'turkish', attempt, {
        started_at: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        expires_at: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      });
      await page.reload({ waitUntil: 'load' });
      await page.waitForSelector('.os-exam-verdict', { timeout: 30000 });
      expect(await page.$('.os-alert--warning'), 'the result does not say the time ran out');
      const record = (await examStore(page, 'turkish')).attempts.find((a) => a.id === attempt);
      expect(record.status === 'expired' && record.correct === 4 && record.incorrect === 1,
        `the paper was marked ${record.status}, ${record.correct} right, ${record.incorrect} wrong`);
      // The course's hall can start a new paper straight away.
      await open(page, '/turkish/exams');
      await page.waitForSelector('.os-exam-level', { timeout: 30000 });
      const fresh = await startLevel(page, 'turkish', 2);
      expect(fresh !== attempt, 'the hall reopened the paper that ran out of time');
      assertClean(page, 'out of time');
    } finally {
      await context.close();
      lastPage = null;
    }
  });

  await test('another browser cannot see this browser\'s papers', async () => {
    const mine = sittings.english?.attempts[0];
    expect(mine, 'no English attempt to look for');
    const context = await browser.createBrowserContext();
    const stranger = await newPage(context);
    try {
      await open(stranger, `/english/exams/${mine}`, { heading: false });
      await stranger.waitForSelector('.os-state--error, .os-alert, .os-exam-verdict, .os-exam-pip', { timeout: 30000 });
      expect(!(await stranger.$('.os-exam-verdict, .os-exam-pip')), 'another browser was shown the paper');
      await open(stranger, '/english/exams');
      await stranger.waitForSelector('.os-exam-level', { timeout: 30000 });
      const passed = await stranger.$$eval('.os-exam-level .os-badge--success', (badges) => badges.length);
      expect(passed === 0, `another browser sees ${passed} passed levels`);
      stranger.problems.length = 0;
    } finally {
      await context.close();
      lastPage = null;
    }
  });

  await test('the Exam Hall draws a paper easy to hard, marks each answer once, and keeps it', async () => {
    const context = await browser.createBrowserContext();
    const page = await newPage(context);
    try {
      await open(page, '/programming/exam');
      await page.waitForSelector('#ex-start-btn', { timeout: 30000 });
      const access = await accessProblems(page, '/programming/exam');
      expect(access.length === 0, `the Exam Hall: ${access.join(' | ')}`);
      const kept = await page.$eval('#ex-whoami', (el) => `${el.textContent} ${el.title}`);
      expect(/kept in this browser/i.test(kept) && /another browser or device/i.test(kept),
        'the Exam Hall does not say where the paper is kept');

      await clickSteady(page, '#ex-start-btn');
      await page.waitForFunction(() => {
        const exam = document.getElementById('exam');
        const failed = document.getElementById('ex-load-error');
        return (exam && !exam.classList.contains('bb-hidden')) || (failed && !failed.classList.contains('bb-hidden'));
      }, { timeout: 120000 });
      const failed = await page.$eval('#ex-load-error', (el) => (el.classList.contains('bb-hidden') ? '' : el.innerText));
      expect(!failed, `the Exam Hall did not start: ${failed.trim()} (Python stand-in served ${stubServed} time(s))`);

      const store = () => page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), HALL_STORE);
      let hall = await store();
      const paper = hall.papers.find((p) => p.is_active);
      const size = Math.min(30, HALL_BANK.length);
      expect(paper && paper.question_ids.length === size, `the paper has ${paper?.question_ids.length} questions, expected ${size}`);
      expect(new Set(paper.question_ids).size === size, 'the paper repeats a question');
      const rank = { Beginner: 0, Intermediate: 1, Advanced: 2 };
      const bands = paper.question_ids.map((id) => rank[HALL_BY_ID.get(id).difficulty]);
      expect(bands.every((band, i) => i === 0 || band >= bands[i - 1]), 'the paper is not ordered easy to hard');
      const cards = await page.$$eval('.ex-card', (items) => items.length);
      expect(cards === size, `the sidebar lists ${cards} questions`);
      expect(!(await page.$('#ex-verdict.is-visible, .ex-option.is-correct')), 'an answer is shown before one is given');

      let right = 0;
      for (const [i, id] of paper.question_ids.entries()) {
        const question = HALL_BY_ID.get(id);
        // The heading numbers the question: "3. Its title".
        await page.waitForFunction((title) => (document.getElementById('ex-title')?.textContent.trim() ?? '').replace(/^\d+\.\s*/, '') === title,
          { timeout: 15000 }, question.title);
        if (i === 0) {
          // Running the program first costs the point, and says so.
          await clickSteady(page, '#ex-reveal-btn');
          await page.waitForFunction((key) => (JSON.parse(localStorage.getItem(key)).reveals ?? []).length === 1,
            { timeout: 15000 }, HALL_STORE);
        }
        const correct = i % 3 !== 2;
        const choice = correct ? question.answer : (question.answer + 1) % question.options.length;
        await clickSteady(page, `#ex-options .ex-option[data-index="${choice}"]`);
        await clickSteady(page, '#ex-submit-btn');
        await page.waitForSelector('#ex-verdict.is-visible', { timeout: 15000 });
        const marked = await page.evaluate(() => ({
          right: [...document.querySelectorAll('#ex-options .ex-option.is-correct')].map((o) => Number(o.dataset.index)),
          title: document.getElementById('ex-verdict-title').textContent.trim(),
          body: document.getElementById('ex-verdict-body').textContent.trim(),
          locked: [...document.querySelectorAll('#ex-options .ex-option')].every((o) => o.disabled),
        }));
        expect(marked.right.length === 1 && marked.right[0] === question.answer, `question ${i + 1} marked the wrong option as right`);
        expect(marked.title === (correct ? '✓ Correct' : '✗ Not this time'), `question ${i + 1} said "${marked.title}"`);
        expect(marked.body === question.explanation.trim(), `question ${i + 1} did not show its explanation`);
        expect(marked.locked, `question ${i + 1} can still be answered again`);
        if (correct) right += 1;
        if (i < size - 1) await clickSteady(page, '#ex-next-btn');
      }

      hall = await store();
      const answers = hall.answers.filter((a) => a.paper_id === paper.id);
      expect(answers.length === size && answers.filter((a) => a.is_correct).length === right,
        `the record holds ${answers.length} answers, ${answers.filter((a) => a.is_correct).length} right; expected ${size} and ${right}`);

      // A reload brings the same paper back, marked as it was.
      await page.reload({ waitUntil: 'load' });
      await page.waitForFunction((n) => document.querySelectorAll('.ex-card').length === n, { timeout: 120000 }, size);
      const states = await page.evaluate(() => ({
        solved: document.querySelectorAll('.ex-card.is-solved').length,
        revealed: document.querySelectorAll('.ex-card.is-revealed').length,
        missed: document.querySelectorAll('.ex-card.is-missed').length,
      }));
      expect(states.solved === right - 1 && states.revealed === 1 && states.missed === size - right,
        `after a reload: ${states.solved} solved, ${states.revealed} revealed, ${states.missed} missed`);

      // The programming dashboard reads the same record, without drawing a paper.
      await open(page, '/programming/dashboard');
      await page.waitForFunction(() => document.body.innerText.includes('Papers sat'), { timeout: 30000 });
      const dash = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.stat-box')]
        .map((box) => [box.querySelector('.stat-label')?.textContent.trim(), box.querySelector('.stat-number')?.textContent.trim()])));
      expect(dash['Current paper, unaided'] === `${right - 1}/${size}`, `the dashboard shows ${dash['Current paper, unaided']} unaided`);
      expect(dash['Papers sat'] === '1', `the dashboard shows ${dash['Papers sat']} papers`);
      expect(dash['Bank seen'] === `${size}/${HALL_BANK.length}`, `the dashboard shows ${dash['Bank seen']} of the bank seen`);
      expect((await store()).papers.length === 1, 'opening the dashboard drew a paper');

      // A new paper sets the old one aside and starts from nothing.
      await open(page, '/programming/exam');
      await page.waitForFunction(() => !document.getElementById('exam')?.classList.contains('bb-hidden'), { timeout: 120000 });
      await clickSteady(page, '#ex-new-paper-btn');
      await page.waitForFunction((key) => JSON.parse(localStorage.getItem(key)).papers.length === 2, { timeout: 15000 }, HALL_STORE);
      await page.waitForFunction(() => document.querySelectorAll('.ex-card.is-todo').length > 0, { timeout: 15000 });
      hall = await store();
      expect(hall.papers.filter((p) => p.is_active).length === 1, 'more than one paper is open');
      assertClean(page, 'Exam Hall');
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
      ['/checkout', 'academy'], ['/pricing', 'academy'], ['/api', 'academy'],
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

  await test('the built site holds no server code, private bank or backend address', async () => {
    const files = [];
    const walk = (dir) => {
      for (const name of fs.readdirSync(dir)) {
        const full = path.join(dir, name);
        if (fs.statSync(full).isDirectory()) walk(full);
        else files.push(path.relative(DIST, full).split(path.sep).join('/'));
      }
    };
    walk(DIST);
    const forbidden = files.filter((file) => /(?:^|\/)(?:\.env|questions\.json)$|\.(?:py|db|sqlite3?|map)$|(?:^|\/)backend\//.test(file));
    expect(forbidden.length === 0, `the build holds: ${forbidden.join(', ')}`);
    const scripts = files.filter((file) => file.endsWith('.js'));
    const callsApi = scripts.filter((file) => /fetch\(\s*[`'"][^`'"]*\/api\//.test(fs.readFileSync(path.join(DIST, file), 'utf8')));
    expect(callsApi.length === 0, `scripts that fetch /api/: ${callsApi.join(', ')}`);
    const workers = scripts.filter((file) => /workers\.dev/.test(fs.readFileSync(path.join(DIST, file), 'utf8')));
    if (!process.env.VITE_TUTOR_URL && !process.env.VITE_KURDISH_TTS_URL) {
      expect(workers.length === 0, `scripts that name a Cloudflare Worker although none was configured: ${workers.join(', ')}`);
    }
  });

  await test('no link on any academy page points at a removed page or outside the site', async () => {
    const routes = ['/', '/courses', '/how-it-works', '/learning-paths', '/about', '/learning', '/settings',
      '/courses/python-programming', '/courses/learn-english', ...SITES.map((site) => `/${site}`)];
    const failures = [];
    const internal = new Set();
    for (const route of routes) {
      await open(visitor, route);
      for (const link of await linksOn(visitor)) {
        if (OBSOLETE_HREF.test(link)) failures.push(`${route} links to ${link}`);
        internal.add(link.split('#')[0]);
      }
      failures.push(...visitor.problems.map((p) => `${route}: ${p}`));
      visitor.problems.length = 0;
    }
    // The drawer and the tab bar are the phone's navigation.
    const phoneContext = await browser.createBrowserContext();
    const phone = await newPage(phoneContext, { mobile: true });
    await open(phone, '/');
    await phone.click('[aria-controls="os-drawer"]');
    await phone.waitForSelector('#os-drawer a[href]', { timeout: 10000 });
    for (const link of await linksOn(phone, '#os-drawer a[href], .os-tabbar a[href]')) {
      if (OBSOLETE_HREF.test(link)) failures.push(`the phone menu links to ${link}`);
      internal.add(link.split('#')[0]);
    }
    failures.push(...phone.problems.map((p) => `phone menu: ${p}`));
    await phoneContext.close();
    lastPage = visitor;
    expect(failures.length === 0, failures.join('\n'));
    // Every academy-level page those links name exists.
    const academy = [...internal].filter((link) => link && !SITES.some((site) => link.startsWith(`/${site}/`)));
    await visitAll(visitor, academy);
  });

  await test('the header navigates inside the site path, without reloading the page', async () => {
    await open(visitor, '/');
    await visitor.evaluate(() => { window.__stillHere = true; });
    await Promise.all([
      visitor.waitForFunction(() => document.querySelector('h1')?.textContent?.trim() === 'Explore our courses', { timeout: 15000 }),
      visitor.click(`header a[href="${BASE}courses"]`),
    ]);
    const now = await state(visitor);
    expect(now.pathname === '/courses', `the header link went to ${now.pathname}`);
    expect(await visitor.evaluate(() => window.__stillHere === true), 'the header link reloaded the whole site');
    assertClean(visitor, 'header navigation');
  });

  await test('addresses opened directly, or refreshed, draw the same page', async () => {
    const failures = [];
    for (const route of ['/courses/learn-kurdish', '/programming/python-basics', '/turkish/levels/a1',
      '/english/lesson/a1-01', '/kurdish/grammar', '/english/exams', '/settings']) {
      const fresh = await browser.createBrowserContext();
      const page = await newPage(fresh);
      try {
        await open(page, route);
        const first = await state(page);
        await page.reload({ waitUntil: 'load' });
        await page.waitForSelector('#os-main', { timeout: 30000 });
        await sleep(400);
        const second = await state(page);
        if (first.pathname !== route) failures.push(`${route} opened as ${first.pathname}`);
        if (notFoundIn(first.text) || notFoundIn(second.text)) failures.push(`${route} is "not found"`);
        if (first.heading !== second.heading) failures.push(`${route}: "${first.heading}" became "${second.heading}" on refresh`);
        failures.push(...[...new Set(page.problems)].map((p) => `${route}: ${p}`));
      } finally {
        await fresh.close();
      }
    }
    lastPage = visitor;
    expect(failures.length === 0, failures.join('\n'));
  });

  /* ------------------------------------------- progress in this browser */
  await test('My Learning says progress is kept in this browser, and shows what was done here', async () => {
    await completeFirstPythonLesson(visitor);
    await open(visitor, '/learning');
    const note = await visitor.$eval('[data-testid="local-progress-note"]', (el) => el.textContent);
    expect(/saved in this browser/i.test(note), 'My Learning does not say progress is kept in this browser');
    expect(/another (?:browser|device)|not (?:copied|sent|synchroni[sz]ed)/i.test(note),
      'My Learning does not say progress stays on this device');
    const started = await visitor.$eval('[data-testid="my-course-python-programming"]', (card) => card.innerText);
    expect(started.includes('Continue Learning'), 'the technology course is not shown as started');
    const access = await accessProblems(visitor, '/learning');
    expect(access.length === 0, `My Learning: ${access.join(' | ')}`);
    assertClean(visitor, 'my learning');
  });

  await test('another browser starts fresh: nothing is carried between browsers', async () => {
    const context = await browser.createBrowserContext();
    const fresh = await newPage(context);
    try {
      await open(fresh, '/learning');
      const card = await fresh.$eval('[data-testid="my-course-python-programming"]', (el) => el.innerText);
      expect(card.includes('Not started yet'), 'a fresh browser shows the technology course as started');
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
    await page.waitForFunction((key) => localStorage.getItem(key) === null, { timeout: 10000 }, `${EXAM_STORE}turkish`);
    await open(page, '/turkish/exams');
    await page.waitForSelector('.os-exam-level', { timeout: 30000 });
    const passed = await page.$$eval('.os-exam-level .os-badge--success', (badges) => badges.length);
    expect(passed === 0, `${passed} levels still show as passed`);
    assertClean(page, 'forget examination history');
  });

  for (const { context } of Object.values(sittings)) await context.close();

  /* ----------------------------------------------- closing the browser */
  await test('progress and results are still there after the browser is closed and opened again', async () => {
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'os-academy-profile-'));
    let persistent;
    try {
      persistent = await launch({ userDataDir: profile });
      let page = await newPage(persistent);
      await completeFirstPythonLesson(page);
      await sitExam(page, 'kurdish', 0, 'a1');
      const kept = await page.evaluate(() => Object.keys(localStorage).filter((k) => /^(?:algopath-|os-academy:)/.test(k)).sort());
      await persistent.close();

      persistent = await launch({ userDataDir: profile });
      page = await newPage(persistent);
      await open(page, '/learning');
      const card = await page.$eval('[data-testid="my-course-python-programming"]', (el) => el.innerText);
      expect(card.includes('Continue Learning'), 'the technology course is no longer shown as started');
      await open(page, '/kurdish/exams');
      await page.waitForSelector('.os-exam-level', { timeout: 30000 });
      const passed = await page.$$eval('.os-exam-level .os-badge--success', (badges) => badges.length);
      expect(passed === 1, `${passed} Kurdish levels show as passed after reopening, expected 1`);
      const after = await page.evaluate(() => Object.keys(localStorage).filter((k) => /^(?:algopath-|os-academy:)/.test(k)).sort());
      const lost = kept.filter((key) => !after.includes(key));
      expect(lost.length === 0, `lost when the browser closed: ${lost.join(', ')}`);
      assertClean(page, 'reopened browser');
    } finally {
      await persistent?.close().catch(() => undefined);
      lastPage = null;
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
    }
  });

  /* ------------------------------------------------------------ phones */
  const phoneContext = await browser.createBrowserContext();
  const phone = await newPage(phoneContext, { mobile: true });
  await test('on a phone, every kind of page fits the screen', async () => {
    const failures = [];
    for (const route of ['/', '/courses', '/courses/learn-kurdish', '/how-it-works', '/learning', '/settings',
      '/programming', '/programming/python-basics', '/programming/exam', '/programming/dashboard', '/turkish',
      '/turkish/levels/a1', '/turkish/exams', '/english', '/english/lesson/a1-01', '/english/exams', '/kurdish',
      '/kurdish/grammar', '/kurdish/exams']) {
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

  await test('on a tablet, the academy and a lesson fit the screen', async () => {
    const tabletContext = await browser.createBrowserContext();
    const tablet = await newPage(tabletContext);
    await tablet.setViewport({ width: 820, height: 1180, isMobile: true, hasTouch: true });
    const failures = [];
    try {
      for (const route of ['/', '/courses', '/programming/python-basics', '/turkish/levels/a1', '/kurdish', '/english/exams']) {
        await open(tablet, route);
        const now = await state(tablet);
        if (now.overflow > 1) failures.push(`${route} is ${now.overflow}px wider than the tablet`);
        if (notFoundIn(now.text)) failures.push(`${route} is "not found"`);
        failures.push(...[...new Set(tablet.problems)].map((p) => `${route}: ${p}`));
        tablet.problems.length = 0;
      }
    } finally {
      await tabletContext.close();
      lastPage = phone;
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
      const links = (await sidebarLinks(phone)).filter((route) => route.startsWith(`/${site}`));
      for (const route of links) {
        await open(phone, route);
        const now = await state(phone);
        checked += 1;
        if (now.overflow > 1) failures.push(`${route} is ${now.overflow}px wider than the phone`);
        if (notFoundIn(now.text)) failures.push(`${route} is "not found"`);
        const problems = [...new Set(phone.problems)];
        phone.problems.length = 0;
        if (problems.length) failures.push(`${route}: ${problems.join(' | ')}`);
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

  await test('the site contacted no host but the ones it is known to use', async () => {
    const unexpected = [...externalHosts.keys()].filter((host) => !KNOWN_HOSTS.test(host));
    expect(unexpected.length === 0, `unexpected hosts: ${unexpected.join(', ')}`);
  });

  await visitorContext.close();
} catch (error) {
  console.error(`\n  The suite could not run: ${error.message}`);
  results.push({ name: 'suite', ok: false, error: error.message });
} finally {
  await browser?.close().catch(() => undefined);
  await pages.close();
}

const failed = results.filter((r) => !r.ok);
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify({
  site: SITE,
  external_hosts: Object.fromEntries(externalHosts),
  results,
}, null, 2));
if (externalHosts.size) {
  console.log(`\n  Other hosts the pages asked for (answered here, not on the network): ${[...externalHosts.keys()].join(', ')}`);
}
console.log(`\n  ${results.length - failed.length} passed, ${failed.length} failed\n`);
process.exit(failed.length > 0 ? 1 : 0);
