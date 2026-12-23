/**
 * Finishes the GitHub Pages showcase in dist/, after `vite build --mode pages`.
 *
 *   node scripts/pages/finish.mjs
 *
 * 1. 404.html. GitHub Pages answers an address it has no file for with
 *    404.html, so a copy of index.html there lets the app's router draw a
 *    page opened directly or refreshed, such as /OS-Academy/courses/turkish.
 * 2. Drops the course data that public/ carries for the course applications:
 *    the Kurdish lessons' data, the Turkish audio manifest, and the
 *    Programming images and in-browser Python worker. The showcase has none
 *    of the pages that read them; the academy's own server serves them with
 *    its course applications.
 * 3. Checks the result: no course application was bundled (its chunks would
 *    sit in assets/<site>/), so an import that drags one into the showcase
 *    fails the build instead of shipping. Neither answer bank can reach the
 *    showcase either way: they are not in the repository and nothing in
 *    src/ imports them.
 */
import { copyFileSync, existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIST = path.join(ROOT, 'dist');
const SITES = ['programming', 'turkish', 'kurdish', 'english'];

const problems = [];
const index = path.join(DIST, 'index.html');
if (!existsSync(index)) {
  console.error('\n  There is no dist/index.html. Run `npm run build:pages`, which builds it first.\n');
  process.exit(1);
}

copyFileSync(index, path.join(DIST, '404.html'));

for (const site of SITES) rmSync(path.join(DIST, site), { recursive: true, force: true });

for (const site of SITES) {
  const folder = path.join(DIST, 'assets', site);
  if (existsSync(folder) && readdirSync(folder).length > 0) {
    problems.push(`dist/assets/${site}/ exists: the ${site} course application was bundled into the showcase`);
  }
}

if (problems.length > 0) {
  console.error(`\n  The showcase build is not right:\n${problems.map((p) => `    - ${p}`).join('\n')}\n`);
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
console.log(`  dist/ is ready for GitHub Pages: ${files} files, ${(bytes / 1024 / 1024).toFixed(1)} MB`);
