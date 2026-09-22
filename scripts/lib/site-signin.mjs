/**
 * Signs a Puppeteer page in to the OS Academy site a URL points at.
 *
 * The course sites (/programming, /turkish, /kurdish, /english) open only for
 * a signed-in account enrolled in that course, so a browser audit has to sign
 * in before it can see any page.
 *
 * Credentials come from SMOKE_EMAIL and SMOKE_PASSWORD — an OS Academy account
 * enrolled in the course SMOKE_URL points at. They are read from the
 * environment only, never from a file, so no password is ever written into the
 * repository.
 *
 * @param {import('puppeteer-core').Page} page
 * @param {string} baseUrl  e.g. http://localhost:5173/turkish
 * @returns {Promise<boolean>} whether the page is now signed in
 */
export async function signInToSite(page, baseUrl) {
  const url = new URL(baseUrl);
  const site = url.pathname.split('/').filter(Boolean)[0];
  if (!site) return false;

  const email = process.env.SMOKE_EMAIL;
  const password = process.env.SMOKE_PASSWORD;
  if (!email || !password) {
    console.log(`\n  note: SMOKE_EMAIL and SMOKE_PASSWORD are not set, so /${site} pages will`
      + ` redirect to its sign-in page. Set them to an account enrolled in that course.`);
    return false;
  }

  await page.goto(`${url.origin}/${site}/login?next=${encodeURIComponent(`/${site}`)}`, {
    waitUntil: 'load',
    timeout: 60000,
  });
  await page.waitForSelector('#login-email', { timeout: 30000 });
  await page.type('#login-email', email);
  await page.type('#login-password', password);
  await Promise.all([
    page.waitForFunction((target) => location.pathname === target, { timeout: 30000 }, `/${site}`),
    page.click('form button[type="submit"]'),
  ]);
  return true;
}
