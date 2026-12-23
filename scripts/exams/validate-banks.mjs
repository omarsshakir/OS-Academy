/**
 * Checks the generated examination banks.
 *
 *   node scripts/exams/validate-banks.mjs
 *
 * This is the content check for the exams, and it is the counterpart of
 * TurkishPath's and EnglishPath's curriculum validators: the bank is data, so
 * it can be checked like data. It asserts the things that would otherwise fail
 * quietly in front of a candidate — an answer index pointing past the end of
 * the options, two options that say the same thing, a question that appears
 * twice in the same level.
 *
 * It also reports quality signals that are not hard failures but are worth
 * watching: how many questions carry an explanation, how the answer key is
 * distributed across option positions, and how many distinct curriculum
 * sources each level draws on.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BANK_DIR = path.join(ROOT, 'src', 'generated', 'exam-banks');

const SITES = ['turkish', 'kurdish', 'english'];
const LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'c1plus'];
const LEVEL_CODE = { a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2', c1: 'C1', c1plus: 'C+' };
const BRAND = { turkish: 'TurkishPath', kurdish: 'KurdishPath', english: 'EnglishPath' };
const TARGET = 300;
const EXAM_SIZE = 40;

const KINDS = new Set([
  'meaning', 'reverse', 'cloze', 'grammar', 'correct-sentence', 'error',
  'translate', 'reading', 'context', 'usage', 'pronunciation', 'forms',
  'synonym', 'antonym', 'order', 'dialogue', 'number', 'listening',
]);

const norm = (value) => String(value ?? '')
  .toLowerCase().replace(/[.,!?;:'"()[\]—–-]/g, '').replace(/\s+/g, ' ').trim();

const problems = [];
const fail = (where, message) => problems.push(`${where}: ${message}`);

console.log('\n  Examination bank check\n');

for (const site of SITES) {
  let rows;
  try {
    rows = LEVELS.flatMap((level) => JSON.parse(
      readFileSync(path.join(BANK_DIR, site, `${level}.json`), 'utf8')));
  } catch {
    fail(BRAND[site], 'bank missing — run npm run exams:generate');
    continue;
  }

  const ids = new Set();
  const perLevel = Object.fromEntries(LEVELS.map((l) => [l, []]));

  for (const row of rows) {
    const at = `${BRAND[site]} ${row.qid ?? '?'}`;

    /* ---- identity ------------------------------------------------- */
    if (!row.qid) { fail(at, 'no id'); continue; }
    if (ids.has(row.qid)) fail(at, 'duplicate id');
    ids.add(row.qid);
    if (row.site !== site) fail(at, `site is "${row.site}", expected "${site}"`);
    if (!LEVELS.includes(row.level)) { fail(at, `unknown level "${row.level}"`); continue; }
    if (!KINDS.has(row.kind)) fail(at, `unknown kind "${row.kind}"`);

    /* ---- the question itself -------------------------------------- */
    if (!row.prompt || !row.prompt.trim()) fail(at, 'empty prompt');
    if (!Array.isArray(row.options)) { fail(at, 'options is not a list'); continue; }
    if (row.options.length < 3) fail(at, `only ${row.options.length} options`);
    if (row.options.some((option) => !String(option ?? '').trim())) fail(at, 'an option is empty');
    if (new Set(row.options.map(norm)).size !== row.options.length) {
      fail(at, 'two options are the same, so there is no single answer');
    }

    /* ---- the answer ----------------------------------------------- */
    if (typeof row.answer_index !== 'number') {
      fail(at, 'no answer_index');
    } else if (row.answer_index < 0 || row.answer_index >= row.options.length) {
      fail(at, `answer_index ${row.answer_index} is outside 0..${row.options.length - 1}`);
    }

    perLevel[row.level].push(row);
  }

  /* ---- instruction language ------------------------------------------ */
  // TurkishPath and KurdishPath speak Arabic to their learners, and so must
  // their exam instructions. The generator once wrote English ones for them;
  // this keeps it from happening again. Content inside quotes is exempt — it
  // is the language being tested.
  if (site !== 'english') {
    const english = rows.filter((row) =>
      /^(What|Which|Choose|Complete|How|Where|In the)\b/.test(row.prompt.trim()));
    if (english.length) {
      fail(BRAND[site], `${english.length} question(s) have English instructions, e.g. ${english[0].qid}`);
    }
  }

  /* ---- per level ---------------------------------------------------- */
  console.log(`  ${BRAND[site]}  —  ${rows.length} questions`);
  for (const level of LEVELS) {
    const list = perLevel[level];
    const at = `${BRAND[site]} ${LEVEL_CODE[level]}`;

    if (list.length !== TARGET) fail(at, `${list.length} questions, expected ${TARGET}`);
    if (list.length < EXAM_SIZE) fail(at, `too few questions to draw a ${EXAM_SIZE}-question exam`);

    // The same question asked twice within a level.
    const fingerprints = new Map();
    for (const row of list) {
      const print = `${norm(row.passage)}|${norm(row.prompt)}`;
      if (fingerprints.has(print)) {
        fail(at, `"${row.qid}" repeats "${fingerprints.get(print)}"`);
      }
      fingerprints.set(print, row.qid);
    }

    // Quality signals, reported rather than failed.
    const withWhy = list.filter((row) => row.explanation && row.explanation.trim()).length;
    const sources = new Set(list.map((row) => row.source).filter(Boolean)).size;
    const kinds = new Set(list.map((row) => row.kind)).size;
    const categories = new Set(list.map((row) => row.category)).size;

    // Answer-position spread: a bank whose answer is usually option A is
    // guessable without reading the question.
    const positions = [0, 0, 0, 0, 0, 0, 0, 0];
    for (const row of list) positions[row.answer_index] += 1;
    const used = positions.filter((n) => n > 0);
    const worst = Math.max(...used) / list.length;
    if (worst > 0.45) {
      fail(at, `the answer sits at one position in ${Math.round(worst * 100)}% of questions`);
    }

    console.log(
      `    ${LEVEL_CODE[level].padEnd(3)} ${String(list.length).padStart(4)}`
      + `  kinds ${String(kinds).padStart(2)}`
      + `  categories ${String(categories).padStart(2)}`
      + `  sources ${String(sources).padStart(4)}`
      + `  explained ${String(Math.round((withWhy / (list.length || 1)) * 100)).padStart(3)}%`
      + `  top answer slot ${String(Math.round(worst * 100)).padStart(2)}%`,
    );
  }
  console.log('');
}

if (problems.length) {
  console.log(`  ${problems.length} problem(s):\n`);
  for (const problem of problems.slice(0, 40)) console.log(`    ${problem}`);
  if (problems.length > 40) console.log(`    … and ${problems.length - 40} more`);
  console.log('');
  process.exit(1);
}

console.log('  Everything checks out.\n');
