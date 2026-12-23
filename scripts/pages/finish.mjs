/**
 * Finishes the GitHub Pages site in dist/, after `vite build`.
 *
 *   node scripts/pages/finish.mjs
 *
 * 1. 404.html. GitHub Pages answers an address it has no file for with
 *    404.html, so a copy of index.html there lets the app's router draw a
 *    page opened directly or refreshed, such as /OS-Academy/courses/turkish.
 *    (The page arrives with HTTP status 404 all the same: browsers show it
 *    normally, but search engines will not index those addresses.)
 * 2. .nojekyll, so GitHub Pages serves every file as it is, including any
 *    whose name begins with an underscore.
 * 3. Checks that every course's data is in place and that index.html loads
 *    its scripts from the site's sub-path.
 *
 * `npm run check:publish` then inspects everything here for files and text
 * that must not be published.
 */
import { copyFileSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIST = path.join(ROOT, 'dist');

const index = path.join(DIST, 'index.html');
if (!existsSync(index)) {
  console.error('\n  There is no dist/index.html. Run `npm run build`, which builds it first.\n');
  process.exit(1);
}

copyFileSync(index, path.join(DIST, '404.html'));
writeFileSync(path.join(DIST, '.nojekyll'), '');

const problems = [];

// Data the course applications fetch at run time, from public/. The courses'
// own files are under course-files/: GitHub Pages redirects a folder's address
// to the folder, so a folder named like a page (/programming) would redirect it.
const REQUIRED = [
  'favicon.png',
  'course-files/kurdish/data',
  'course-files/programming/images',
  'course-files/programming/workers/pyodide-worker.js',
  'course-files/turkish',
  'course-art',
  'brand',
];
for (const entry of REQUIRED) {
  if (!existsSync(path.join(DIST, entry))) problems.push(`dist/${entry} is missing`);
}

const base = (process.env.OS_ACADEMY_BASE ?? '/OS-Academy').replace(/^\/+|\/+$/g, '');
const prefix = base ? `/${base}/` : '/';
const html = readFileSync(index, 'utf8');
const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
if (scripts.length === 0) problems.push('index.html loads no script');
for (const src of scripts) {
  if (!src.startsWith(prefix)) problems.push(`index.html loads ${src}, outside ${prefix}`);
}

if (problems.length > 0) {
  console.error(`\n  The GitHub Pages build is not right:\n${problems.map((p) => `    - ${p}`).join('\n')}\n`);
  process.exit(1);
}

let files = 0;
let bytes = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    const info = statSync(full);
    if (info.isDirectory()) walk(full);
    else { files += 1; bytes += info.size; }
  }
};
walk(DIST);
console.log(`  dist/ is ready for GitHub Pages at ${prefix}: ${files} files, ${(bytes / 1024 / 1024).toFixed(1)} MB`);
