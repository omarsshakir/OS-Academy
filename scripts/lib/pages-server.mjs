/**
 * Serves dist/ the way GitHub Pages serves the site, for the browser suites.
 *
 *   - everything under the repository's sub-path (OS_ACADEMY_BASE, default
 *     /OS-Academy/), and nothing outside it;
 *   - a folder's address without its trailing slash is redirected (301) to
 *     the folder, query kept: /OS-Academy/kurdish becomes /OS-Academy/kurdish/
 *     when the build has a kurdish/ folder, so a page must never share its
 *     address with a folder of the build;
 *   - a folder's index.html for a folder's address;
 *   - 404.html, with status 404, for any address that has no file (a file's
 *     address with a slash after it included), which is how a page opened
 *     directly or refreshed reaches the app's router.
 *
 * Nothing else: no API, no rewrites, no headers a real Pages site lacks.
 */
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.txt': 'text/plain', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.wasm': 'application/wasm',
  '.webmanifest': 'application/manifest+json',
};

/** The sub-path, with the leading and trailing slash: the same rule as vite.config.ts. */
export function pagesBase() {
  const trimmed = (process.env.OS_ACADEMY_BASE ?? '/OS-Academy').replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

/**
 * @param {string} dist the built site
 * @returns {Promise<{ origin: string, base: string, site: string, close: () => Promise<void> }>}
 */
export async function servePages(dist, { port = 0 } = {}) {
  const base = pagesBase();
  const root = path.resolve(dist);
  const notFound = path.join(root, '404.html');
  if (!existsSync(notFound)) throw new Error(`${root} has no 404.html. Run \`npm run build\` first.`);

  const server = createServer((req, res) => {
    let url;
    let pathname;
    try {
      url = new URL(req.url, 'http://x');
      pathname = decodeURIComponent(url.pathname);
    } catch {
      res.writeHead(400).end();
      return;
    }
    // A folder's address without its slash, as Pages answers it.
    const toFolder = () => res.writeHead(301, { location: `${url.pathname}/${url.search}` }).end();
    // The site's own root is a folder too.
    if (`${pathname}/` === base) {
      toFolder();
      return;
    }
    if (!pathname.startsWith(base)) {
      res.writeHead(404, { 'content-type': 'text/plain' }).end('Not under the site path');
      return;
    }
    let file = path.resolve(root, `.${path.sep}${pathname.slice(base.length)}`);
    const inside = file === root || file.startsWith(root + path.sep);
    const folder = inside && existsSync(file) && statSync(file).isDirectory();
    if (folder && !pathname.endsWith('/')) {
      toFolder();
      return;
    }
    if (folder) file = path.join(file, 'index.html');
    // path.resolve drops a trailing slash; Pages does not serve "favicon.png/".
    const found = inside && (folder || !pathname.endsWith('/')) && existsSync(file) && statSync(file).isFile();
    const served = found ? file : notFound;
    res.writeHead(found ? 200 : 404, { 'content-type': TYPES[path.extname(served).toLowerCase()] ?? 'application/octet-stream' });
    res.end(req.method === 'HEAD' ? undefined : readFileSync(served));
  });
  await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  return {
    origin,
    base,
    site: `${origin}${base}`,
    close: () => new Promise((resolve) => server.close(() => resolve())),
  };
}
