/**
 * npm run dev — OS Academy for development.
 *
 * OS Academy is a static site, so development is the Vite dev server alone,
 * on http://localhost:5173 with hot reload. Before it starts, this writes
 * what the site reads from generated files:
 *
 *   - the course catalogues (scripts/generate-catalogs.mjs), always;
 *   - the language examination banks (scripts/exams/generate-banks.mjs),
 *     when they are not there yet. They are built from the curricula and are
 *     not kept in git; run `npm run exams:generate` after changing a
 *     curriculum to rebuild them.
 *
 * Everything else runs in the browser: lessons, progress and examinations.
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const run = (script, args = []) => {
  const result = spawnSync(process.execPath, [script, ...args], { cwd: ROOT, stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

run('scripts/generate-catalogs.mjs');
if (!existsSync(path.join(ROOT, 'src', 'generated', 'exam-banks', 'manifest.json'))) {
  run('scripts/exams/generate-banks.mjs');
}
run(path.join('node_modules', 'vite', 'bin', 'vite.js'), process.argv.slice(2));
