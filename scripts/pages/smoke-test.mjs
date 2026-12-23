/**
 * Opens the built GitHub Pages showcase in Chrome, served the way GitHub
 * Pages serves it, and checks every kind of page.
 *
 *   npm run build:pages && npm run test:pages
 *
 * The server below mimics GitHub Pages: dist/ under the repository's
 * sub-path, and 404.html (with status 404) for any address that has no file.
 * The checks are the ones that broke, or could break, on the real site:
 * nothing may call /api/ (there is no server), every file the pages ask for
 * must exist under the sub-path, the catalogue must load, a page opened
 * directly must draw, every route that needs the platform itself must say
 * where it runs rather than fail, the account and administration pages that
 * were removed must not exist, and no public page may talk about paying,
 * signing in or locked courses.
 *
 * With VITE_APP_URL set (as the build was), the course pages must link to the
 * full platform there; without it, they must say it is not published.
 */
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { findChrome } from '../lib/chrome.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIST = path.join(ROOT, 'dist');
// The same sub-path rule as vite.config.ts.
const trimmed = (process.env.OS_ACADEMY_BASE ?? '/OS-Academy').replace(/^\/+|\/+$/g, '');
const BASE = trimmed ? `/${trimmed}/` : '/';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.txt': 'text/plain',
};

if (!existsSync(path.join(DIST, '404.html'))) {
  console.error('\n  dist/ is not a showcase build. Run `npm run build:pages` first.\n');
  process.exit(1);
}

const server = createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!pathname.startsWith(BASE)) {
    res.writeHead(404, { 'content-type': 'text/plain' }).end('Not under the site path');
    return;
  }
  let file = path.resolve(DIST, `.${path.sep}${pathname.slice(BASE.length)}`);
  if (file.startsWith(DIST) && existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
  const found = file.startsWith(DIST) && existsSync(file) && statSync(file).isFile();
  const served = found ? file : path.join(DIST, '404.html');
  res.writeHead(found ? 200 : 404, { 'content-type': TYPES[path.extname(served)] ?? 'application/octet-stream' });
  res.end(readFileSync(served));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;
const SITE = `${ORIGIN}${BASE}`;

const FULL_PLATFORM = 'This page runs on the full platform';
const APP_URL = (process.env.VITE_APP_URL ?? '').trim().replace(/\/+$/, '');
const LINKS_OUT = /^https:\/\//.test(APP_URL);

// Every course at OS Academy is open to everyone, free, with no account. No
// public page may say otherwise. A course's own curriculum may still teach
// the words — the Kurdish course has a lesson on prices, the security course
// on login systems — so those exact phrases are allowed, and so is saying
// that nothing is locked.
const PAYING = /\$\s?\d|\b(?:pay|pays|paid|paying|payments?|prices?|priced|pricing|purchas\w*|buy|buying|bought|checkout|instal+ments?|refunds?|invoices?|receipts?)\b/i;
const ACCOUNTS = /\b(?:sign in|log in|log ?out|sign out|sign up|register|create (?:an |your )?account|your account|forgot(?:ten)? (?:your )?password|reset (?:your )?password|administrator|admin console|request access|enrolled|enrol+ now|assigned (?:to you|by)|(?<!nothing |none of them |no |not )locked)\b/i;
const CURRICULUM = ['Counting, dates, prices and time', 'login and session systems', 'login systems'];

function linesMatching(pattern, text) {
  const visible = CURRICULUM.reduce((rest, phrase) => rest.split(phrase).join(' '), text);
  return visible.split('\n').map((line) => line.trim()).filter((line) => pattern.test(line));
}

const failures = [];
let passed = 0;

async function test(name, run) {
  try {
    await run();
    passed += 1;
    console.log(`  \u2713 ${name}`);
  } catch (error) {
    failures.push(name);
    console.log(`  \u2717 ${name}\n      ${error.message}`);
  }
}

function expect(condition, message) {
  if (!condition) throw new Error(message);
}

/** Opens a page and reports what went wrong while it loaded. */
async function open(browser, route, { waitFor = 'h1' } = {}) {
  const page = await browser.newPage();
  const problems = [];
  page.on('pageerror', (error) => problems.push(`script error: ${error.message}`));
  page.on('console', (message) => {
    // The document of an address with no file is 404.html, answered with 404
    // as GitHub Pages does; Chrome logs that, and it is expected.
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) {
      problems.push(`console error: ${message.text()}`);
    }
  });
  page.on('request', (request) => {
    if (new URL(request.url()).pathname.includes('/api/')) problems.push(`called the API: ${request.url()}`);
  });
  page.on('requestfailed', (request) => {
    if (request.url().startsWith(ORIGIN)) problems.push(`request failed: ${request.url()}`);
  });
  page.on('response', (response) => {
    const request = response.request();
    if (response.url().startsWith(ORIGIN) && request.resourceType() !== 'document' && response.status() >= 400) {
      problems.push(`${response.status()} for ${response.url()}`);
    }
  });
  await page.goto(`${SITE}${route.replace(/^\//, '')}`, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.waitForSelector(waitFor, { timeout: 15000 });
  const state = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent?.trim() ?? '',
    text: document.body.innerText,
    path: window.location.pathname,
    brokenImages: [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.src),
    showcaseBar: Boolean(document.querySelector('.os-showcase-bar')),
  }));
  problems.push(...state.brokenImages.map((src) => `image did not load: ${src}`));
  return { page, state, problems };
}

function clean(problems) {
  expect(problems.length === 0, problems.join('\n      '));
}

const browser = await puppeteer.launch({
  executablePath: findChrome(),
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
  // A desktop window: below about 1000px the header's links move into the menu.
  defaultViewport: { width: 1366, height: 900 },
});
console.log(`\n  OS Academy showcase \u2014 ${SITE}\n`);

try {
  await test('the home page draws, with the catalogue, the artwork and the showcase notice', async () => {
    const { page, state, problems } = await open(browser, '/', { waitFor: '.ac-feature__title' });
    expect(state.h1 === 'Learn skills that build your future', `hero heading was "${state.h1}"`);
    for (const text of ['Python Programming Basics', 'Learn Turkish', 'Learn English', 'Learn Kurdish']) {
      expect(state.text.includes(text), `the home page is missing "${text}"`);
    }
    expect(state.showcaseBar, 'the showcase notice is missing');
    const links = await page.$$eval('#os-main a', (items) => items.map((a) => a.getAttribute('href')));
    expect(links.includes(`${BASE}courses/python-programming`),
      `course links do not carry the site path ${BASE} (found ${links.filter(Boolean).slice(0, 5).join(', ')})`);
    const logo = await page.$eval('.os-brand__mark', (img) => ({ src: img.getAttribute('src'), width: img.naturalWidth }));
    expect(logo.src === `${BASE}brand/os-academy.png` && logo.width > 0, `the logo did not load from ${logo.src}`);
    clean(problems);
    await page.close();
  });

  await test('the catalogue lists every course, every one of them open', async () => {
    const { page, state, problems } = await open(browser, '/courses', { waitFor: '.ac-card' });
    expect(state.h1 === 'Explore our courses', `heading was "${state.h1}"`);
    const cards = await page.$$eval('.ac-card', (items) => items.length);
    expect(cards >= 10, `only ${cards} course cards`);
    expect(!state.text.includes('could not be loaded'), 'the page says the catalogue could not be loaded');
    clean(problems);
    await page.close();
  });

  await test('a course page opened directly draws (GitHub Pages serves it from 404.html)', async () => {
    const { page, state, problems } = await open(browser, '/courses/learn-turkish', { waitFor: '.ac-start' });
    expect(state.h1 && state.h1 !== 'Page not found', `heading was "${state.h1}"`);
    expect(state.path === `${BASE}courses/learn-turkish`, `the address became ${state.path}`);
    expect(state.text.includes('Open to everyone — no sign-in'), 'the course panel does not say the course is open');
    const start = await page.$$eval('.ac-start__actions a', (links) => links.map((a) => a.getAttribute('href')));
    if (LINKS_OUT) {
      expect(start.includes(`${APP_URL}/turkish`), `"Start learning" goes to ${start.join(', ') || 'nowhere'}, not ${APP_URL}/turkish`);
    } else {
      expect(start.length === 0, `"Start learning" links to ${start.join(', ')} with no full platform to open`);
      expect(state.text.includes('not published at a public address'), 'the course panel does not say where the lessons run');
    }
    clean(problems);
    await page.close();
  });

  await test('no public page, and no course page, talks about paying, accounts or locks', async () => {
    const listing = await open(browser, '/courses', { waitFor: '.ac-card' });
    const courses = await listing.page.$$eval('.ac-card__link', (links) => links.map((a) => a.getAttribute('href')));
    await listing.page.close();
    expect(courses.length >= 10, `only ${courses.length} course links on /courses`);
    const routes = ['/', '/courses', '/how-it-works', '/learning-paths', '/about',
      ...courses.map((href) => href.slice(BASE.length - 1))];
    const found = [];
    for (const route of routes) {
      // A course page's panel fills in once the catalogue has loaded.
      const waitFor = route.startsWith('/courses/') ? 'main h1' : 'h1';
      const { page, state, problems } = await open(browser, route, { waitFor });
      await page.waitForFunction(() => !document.body.innerText.includes('Loading…'), { timeout: 15000 });
      const text = await page.evaluate(() => document.body.innerText);
      found.push(
        ...linesMatching(PAYING, text).map((line) => `${route}: pays: ${line}`),
        ...linesMatching(ACCOUNTS, text).map((line) => `${route}: account: ${line}`),
        ...problems.map((p) => `${route}: ${p}`),
      );
      expect(state.h1 !== 'Page not found', `${route} is "Page not found"`);
      await page.close();
    }
    expect(found.length === 0, found.join('\n      '));
  });

  for (const route of ['/about', '/how-it-works', '/learning-paths']) {
    await test(`${route} draws`, async () => {
      const { page, state, problems } = await open(browser, route);
      expect(state.h1, 'the page has no heading');
      expect(state.h1 !== 'Page not found' && state.h1 !== FULL_PLATFORM, `heading was "${state.h1}"`);
      clean(problems);
      await page.close();
    });
  }

  for (const route of ['/learning', '/settings', '/programming', '/programming/python-basics',
    '/programming/exam', '/turkish', '/turkish/exams', '/kurdish', '/english/levels']) {
    await test(`${route} says it runs on the full platform`, async () => {
      const { page, state, problems } = await open(browser, route);
      expect(state.h1 === FULL_PLATFORM, `heading was "${state.h1}"`);
      const out = await page.$$eval('#os-main a', (links) => links.map((a) => a.getAttribute('href')));
      if (LINKS_OUT) expect(out.includes(`${APP_URL}${route}`), `no link to ${APP_URL}${route}`);
      else expect(state.text.includes('not published at a public address'), 'the page does not say where it runs');
      clean(problems);
      await page.close();
    });
  }

  // The account and administration pages were removed, not hidden.
  for (const route of ['/login', '/register', '/signup', '/logout', '/profile', '/security',
    '/forgot-password', '/reset-password', '/verify-email', '/admin', '/admin/users', '/admin/login',
    '/accounts', '/login.html', '/admin.html']) {
    await test(`${route} does not exist`, async () => {
      const { page, state, problems } = await open(browser, route);
      expect(state.h1 === 'Page not found', `heading was "${state.h1}"`);
      clean(problems);
      await page.close();
    });
  }

  await test('the header and the menu carry no sign-in, account or administration link', async () => {
    const { page, problems } = await open(browser, '/', { waitFor: '.ac-feature__title' });
    const hrefs = await page.$$eval('header a, footer a, nav a', (links) => links.map((a) => a.getAttribute('href') ?? ''));
    const obsolete = hrefs.filter((href) => /\/(?:login|logout|register|signup|profile|security|admin|accounts|forgot-password|reset-password)\b/.test(href));
    expect(obsolete.length === 0, `links to removed pages: ${obsolete.join(', ')}`);
    clean(problems);
    await page.close();
  });

  await test('an address that does not exist is "Page not found"', async () => {
    const { page, state, problems } = await open(browser, '/no-such-page');
    expect(state.h1 === 'Page not found', `heading was "${state.h1}"`);
    clean(problems);
    await page.close();
  });

  await test('the header navigates inside the site path', async () => {
    const { page, problems } = await open(browser, '/', { waitFor: '.ac-feature__title' });
    await Promise.all([
      page.waitForFunction(() => document.querySelector('h1')?.textContent?.trim() === 'Explore our courses', { timeout: 15000 }),
      page.click(`header a[href="${BASE}courses"]`),
    ]);
    const where = await page.evaluate(() => window.location.pathname);
    expect(where === `${BASE}courses`, `the header link went to ${where}`);
    clean(problems);
    await page.close();
  });

  await test('on a phone, the home page draws and does not scroll sideways', async () => {
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(SITE, { waitUntil: 'networkidle0', timeout: 30000 });
    await page.waitForSelector('.ac-feature__title', { timeout: 15000 });
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(wide <= 1, `the page is ${wide}px wider than the phone`);
    expect(errors.length === 0, errors.join('; '));
    await page.close();
  });
} finally {
  await browser.close();
  server.close();
}

console.log(`\n  ${passed} passed, ${failures.length} failed\n`);
process.exit(failures.length > 0 ? 1 : 0);
