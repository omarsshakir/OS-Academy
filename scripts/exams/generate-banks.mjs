/**
 * Builds the examination banks for TurkishPath, KurdishPath and EnglishPath.
 *
 *   node scripts/exams/generate-banks.mjs [--target 300] [--site english]
 *
 * Reads the three curricula, derives questions from them, and writes one JSON
 * file per site into backend/exam-banks/. Those files hold answer keys, so they
 * are server-side only and git-ignored, exactly like backend/questions.json —
 * the generator is what lives in version control, and it is deterministic, so
 * the banks can always be rebuilt identically.
 *
 * Load them into the database with:
 *
 *   python backend/seed_exams.py
 *
 * The script reports what each level yielded. A level that cannot reach the
 * target is reported as a shortfall rather than padded: a bank of 300 real
 * questions and a bank of 240 real questions plus 60 filler are not the same
 * thing, and only one of them is worth sitting.
 */
import { build } from 'esbuild';
import { mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { buildEnglish } from './lib/english.mjs';
import { buildTurkish } from './lib/turkish.mjs';
import { buildKurdish } from './lib/kurdish.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT_DIR = path.join(ROOT, 'backend', 'exam-banks');
const LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'c1plus'];
const LEVEL_CODE = { a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2', c1: 'C1', c1plus: 'C+' };

const args = process.argv.slice(2);
const argValue = (name, fallback) => {
  const at = args.indexOf(`--${name}`);
  return at >= 0 && args[at + 1] ? args[at + 1] : fallback;
};
const TARGET = Number(argValue('target', 300));
const ONLY = argValue('site', null);

/** Bundle a TypeScript content entry point and import it, as the other
 *  content scripts in this repository do. */
async function loadContent(entry) {
  const out = path.join(ROOT, 'node_modules', '.cache', `exam-bank-${process.pid}-${Math.random().toString(36).slice(2)}.mjs`);
  mkdirSync(path.dirname(out), { recursive: true });
  await build({
    entryPoints: [entry], bundle: true, format: 'esm', platform: 'node',
    outfile: out, alias: { '@': path.join(ROOT, 'src') }, logLevel: 'error',
  });
  try {
    return await import(pathToFileURL(out).href);
  } finally {
    unlinkSync(out);
  }
}

/** KurdishPath's content is JSON on disk rather than TypeScript. */
function loadKurdishData() {
  const base = path.join(ROOT, 'public', 'kurdish', 'data');
  const json = (...parts) => JSON.parse(readFileSync(path.join(base, ...parts), 'utf8'));
  const readDir = (folder) => {
    const dir = path.join(base, folder);
    return readdirSync(dir)
      .filter((name) => name.endsWith('.json'))
      .map((name) => ({ name: name.replace(/\.json$/, ''), data: json(folder, name) }));
  };

  const grammarFiles = readDir('grammar');
  const order = (grammarFiles.find((f) => f.name === 'topics')?.data ?? [])
    .map((topic) => topic.id);
  const grammar = grammarFiles
    .filter((f) => f.name !== 'topics')
    .map((f) => f.data)
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

  const numbers = readDir('numbers')
    .filter((f) => f.name !== 'topics')
    .flatMap((f) => (Array.isArray(f.data) ? f.data : f.data.entries ?? f.data.numbers ?? []))
    .filter((entry) => entry && typeof entry === 'object');

  const listening = readDir('listening')
    .flatMap((f) => (Array.isArray(f.data) ? f.data : f.data.items ?? f.data.entries ?? []))
    .filter((entry) => entry && typeof entry === 'object');

  const alphabetRaw = json('alphabet.json');
  const alphabet = Array.isArray(alphabetRaw)
    ? alphabetRaw
    : alphabetRaw.letters ?? alphabetRaw.entries ?? [];

  return { vocabulary: json('vocabulary.json'), alphabet, grammar, numbers, listening };
}

/* ------------------------------------------------------------------ */

const report = [];

async function run(site, make) {
  if (ONLY && ONLY !== site) return;
  const questions = await make();
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(
    path.join(OUT_DIR, `${site}.json`),
    `${JSON.stringify(questions, null, 1)}\n`,
    'utf8',
  );
  const byLevel = Object.fromEntries(LEVELS.map((level) => [
    level, questions.filter((q) => q.level === level).length,
  ]));
  report.push({ site, total: questions.length, byLevel });
}

await run('english', async () => {
  const content = await loadContent(path.join(ROOT, 'src', 'EnglishPath', 'content', 'index.ts'));
  return buildEnglish(content, { levels: LEVELS, target: TARGET });
});

await run('turkish', async () => {
  const content = await loadContent(path.join(ROOT, 'src', 'TurkishPath', 'content', 'index.ts'));
  return buildTurkish(content, { levels: LEVELS, target: TARGET });
});

await run('kurdish', async () => buildKurdish(loadKurdishData(), { levels: LEVELS, target: TARGET }));

/* ---- the report --------------------------------------------------- */
const BRAND = { english: 'EnglishPath', turkish: 'TurkishPath', kurdish: 'KurdishPath' };
let short = 0;

console.log('\n  Examination banks\n');
for (const row of report) {
  console.log(`  ${BRAND[row.site]}  —  ${row.total} questions`);
  for (const level of LEVELS) {
    const count = row.byLevel[level];
    const ok = count >= TARGET;
    if (!ok) short += 1;
    console.log(`    ${LEVEL_CODE[level].padEnd(3)} ${String(count).padStart(4)} / ${TARGET}  ${ok ? 'ok' : 'SHORT'}`);
  }
  console.log('');
}
console.log(`  Written to backend/exam-banks/  ·  load with: python backend/seed_exams.py`);
if (short) {
  console.log(`\n  ${short} level(s) below ${TARGET}. Add content, or lower --target.`);
  process.exitCode = 1;
} else {
  console.log('\n  Every level is at target.\n');
}
