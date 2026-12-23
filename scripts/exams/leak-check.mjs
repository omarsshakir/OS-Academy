/**
 * Checks that no answer key reached a build a visitor can download.
 *
 *   node scripts/exams/leak-check.mjs            (checks dist/)
 *   node scripts/exams/leak-check.mjs some/dir
 *
 * The examinations are graded on the server: a paper's questions go out
 * without their answers, and the answers and explanations come back only once
 * the paper is submitted. That holds only while the answer banks stay on the
 * server, so this looks through every file of a build for them:
 *
 *   - a bank file itself (questions.json, anything from exam-banks/);
 *   - any question id from the language banks (qid);
 *   - any explanation from the Exam Hall bank.
 *
 * The language banks are generated from the curricula, so their explanations
 * are the lessons' own teaching notes and are in the course bundles by design:
 * those are not checked. What would give a paper away is a bank's structure
 * (ids with their answer index), and the ids are checked.
 *
 * It prints counts and file names only, never a question or an answer, so its
 * output is safe in a CI log. When the banks are not on this machine (the
 * Pages workflow has none), it checks for bank files and says the rest was
 * skipped.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TARGET = path.resolve(ROOT, process.argv[2] ?? 'dist');
const HALL_BANK = path.join(ROOT, 'backend', 'questions.json');
const BANK_DIR = path.join(ROOT, 'backend', 'exam-banks');
const TEXT = new Set(['.js', '.mjs', '.html', '.json', '.css', '.txt', '.map', '.svg', '.xml', '.webmanifest']);

if (!existsSync(TARGET) || !statSync(TARGET).isDirectory()) {
  console.error(`\n  ${path.relative(ROOT, TARGET) || TARGET} is not a build. Run \`npm run build\` first.\n`);
  process.exit(1);
}

const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else files.push(full);
  }
};
walk(TARGET);

const problems = [];
const where = (file) => path.relative(TARGET, file).split(path.sep).join('/');

for (const file of files) {
  const name = where(file);
  if (path.basename(file) === 'questions.json' || name.includes('exam-banks')) {
    problems.push(`${name} is an answer bank`);
  }
}

const texts = files
  .filter((file) => TEXT.has(path.extname(file).toLowerCase()))
  .map((file) => ({ file, text: readFileSync(file, 'utf8') }));
const squash = (value) => String(value ?? '').split(/\s+/).filter(Boolean).join(' ');

/** Every quoted string of each file, once: an id is looked up, not searched for. */
let tokens;
function quotedTokens() {
  tokens ??= texts.map(({ file, text }) => ({
    file,
    quoted: new Set(Array.from(text.matchAll(/["'`]([^"'`\s]{1,80})["'`]/g), (match) => match[1])),
  }));
  return tokens;
}

let checked = 0;
const skipped = [];

/**
 * The longest stretch of an explanation that a bundler writes out unchanged:
 * quotes, backslashes, line breaks and non-ASCII letters may be escaped inside
 * a JavaScript string, so a probe never spans one.
 */
function probe(explanation) {
  const [longest = ''] = squash(explanation)
    .split(/[^\x20-\x7e]|["'`\\]/)
    .map((part) => part.trim())
    .sort((a, b) => b.length - a.length);
  return longest.length >= 30 ? longest : null;
}

if (existsSync(HALL_BANK)) {
  const hall = JSON.parse(readFileSync(HALL_BANK, 'utf8'));
  const probes = hall.map((q) => probe(q.explanation)).filter(Boolean);
  const squashed = texts.map(({ file, text }) => ({ file, text: squash(text) }));
  for (const { file, text } of squashed) {
    const found = probes.filter((part) => text.includes(part)).length;
    if (found > 0) problems.push(`${where(file)} carries ${found} Exam Hall explanation(s)`);
  }
  checked += probes.length;
} else {
  skipped.push('the Exam Hall bank (backend/questions.json is not here)');
}

for (const site of ['turkish', 'kurdish', 'english']) {
  const bank = path.join(BANK_DIR, `${site}.json`);
  if (!existsSync(bank)) {
    skipped.push(`the ${site} bank (backend/exam-banks/${site}.json is not here)`);
    continue;
  }
  const qids = JSON.parse(readFileSync(bank, 'utf8')).map((q) => q.qid).filter(Boolean);
  for (const { file, quoted } of quotedTokens()) {
    const found = qids.filter((qid) => quoted.has(qid)).length;
    if (found > 0) problems.push(`${where(file)} carries ${found} ${site} question id(s)`);
  }
  checked += qids.length;
}

const label = path.relative(ROOT, TARGET) || TARGET;
if (problems.length > 0) {
  console.error(`\n  An answer key reached ${label}:\n${problems.map((p) => `    - ${p}`).join('\n')}\n`);
  process.exit(1);
}
console.log(`  ok  ${files.length} files in ${label}: no answer bank, and none of ${checked} bank entries`);
for (const what of skipped) console.log(`  --  skipped ${what}`);
