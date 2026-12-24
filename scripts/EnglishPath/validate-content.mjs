/**
 * EnglishPath content check.
 *
 * The curriculum is data, so it can be checked like data. This script bundles
 * the content and asserts the things that would otherwise fail quietly in a
 * learner's hands: a lesson teaching a word that does not exist, a multiple
 * choice question whose answer is out of range, a duplicated word id that
 * would collide in the review deck.
 *
 *   node scripts/EnglishPath/validate-content.mjs
 */
import { build } from 'esbuild';
import { mkdirSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

const bundle = path.join(ROOT, 'node_modules', '.cache', `os-english-check-${process.pid}.mjs`);
mkdirSync(path.dirname(bundle), { recursive: true });
await build({
  entryPoints: [path.join(ROOT, 'src', 'EnglishPath', 'content', 'index.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: bundle,
  alias: { '@': path.join(ROOT, 'src') },
  logLevel: 'error',
});

let content;
try {
  content = await import(pathToFileURL(bundle).href);
} finally {
  unlinkSync(bundle);
}

const {
  WORDS, WORD_BY_ID, GRAMMAR, GRAMMAR_BY_ID, LESSONS, LEVELS, LEVEL_IDS,
  IRREGULAR_VERBS, PHONEMES, MINIMAL_PAIRS, READINGS, COUNTS,
} = content;

const problems = [];
const fail = (where, message) => problems.push(`${where}: ${message}`);

/* ---- words -------------------------------------------------------------- */
const seen = new Map();
for (const word of WORDS) {
  const at = `word "${word.id}"`;
  if (seen.has(word.id)) fail(at, `duplicate id (also at ${seen.get(word.id)})`);
  seen.set(word.id, word.en);
  if (!word.ipa.trim()) fail(at, 'no pronunciation');
  if (/[/[\]]/.test(word.ipa)) fail(at, 'IPA should carry no slashes or brackets');
  if (!word.ar.trim()) fail(at, 'no Arabic');
  if (!word.example.trim()) fail(at, 'no example sentence');
  if (!LEVEL_IDS.includes(word.level)) fail(at, `unknown level "${word.level}"`);
  // The example should use the word, in whatever form it takes there: "spend"
  // may appear as "spent", and a phrase may show only its second half.
  const plain = (value) => value.toLowerCase().replace(/[‘’]/g, "'");
  const example = plain(word.example);
  const allParts = plain(word.en).split(' ');
  // For a phrase, the last part is the one that survives inflection ("give up"
  // → "gave up"); for a single word, allow a stem or a four-letter prefix.
  const parts = allParts.length > 1 ? allParts.slice(-1) : allParts.filter((part) => part.length > 3);
  const shows = parts.some((part) => (
    example.includes(part)
    || example.includes(part.replace(/(e|y)$/, ''))
    || (part.length > 3 && example.includes(part.slice(0, 4)))
  ));
  if (parts.length > 0 && !shows) {
    fail(at, `the example does not use the word: "${word.example}"`);
  }
}

/*
 * Duplicates the id check cannot see. Two entries can have different ids and
 * still be the same word ("Wi-Fi" and "wifi"), and two words can share one
 * example sentence — which a learner then reads as two examples when it is
 * one. Both are the failure mode of adding vocabulary in passes.
 */
const ARABIC = /[\u0600-\u06FF]/;
const headwords = new Map();
const exampleOwners = new Map();
for (const word of WORDS) {
  const at = `word "${word.id}"`;
  const head = word.en.toLowerCase().replace(/[?!.’']/g, '').replace(/[-\s]+/g, ' ').trim();
  if (headwords.has(head)) fail(at, `the same headword as "${headwords.get(head)}"`);
  headwords.set(head, word.id);
  const sentence = word.example.trim();
  if (exampleOwners.has(sentence)) {
    fail(at, `shares its example with "${exampleOwners.get(sentence)}": "${sentence}"`);
  }
  exampleOwners.set(sentence, word.id);
  if (!ARABIC.test(word.ar)) fail(at, 'the Arabic gloss is not in Arabic script');
  else if (/[A-Za-z]{2,}/.test(word.ar)) fail(at, `the Arabic gloss contains Latin letters: "${word.ar}"`);
}

/* ---- grammar ------------------------------------------------------------ */
const grammarSeen = new Set();
for (const topic of GRAMMAR) {
  const at = `grammar "${topic.id}"`;
  if (grammarSeen.has(topic.id)) fail(at, 'duplicate id');
  grammarSeen.add(topic.id);
  if (!LEVEL_IDS.includes(topic.level)) fail(at, `unknown level "${topic.level}"`);
  if (topic.explain.length === 0) fail(at, 'no explanation');
  if (topic.examples.length === 0) fail(at, 'no examples');
  if (!ARABIC.test(topic.titleAr)) fail(at, 'the Arabic title is not in Arabic script');
  for (const example of topic.examples) {
    if (!example.en?.trim()) fail(at, 'an example has no English');
    if (example.ar !== undefined && !ARABIC.test(example.ar)) fail(at, `an example's Arabic is not in Arabic script: "${example.en}"`);
  }
  for (const mistake of topic.mistakes ?? []) {
    if (!mistake.wrong?.trim() || !mistake.right?.trim() || !mistake.why?.trim()) fail(at, 'a mistake is missing its wrong form, right form or reason');
    if (mistake.wrong === mistake.right) fail(at, `a "mistake" is identical to its correction: "${mistake.wrong}"`);
  }
  for (const related of topic.related ?? []) {
    if (!GRAMMAR_BY_ID[related]) fail(at, `related topic "${related}" does not exist`);
  }
  for (const table of topic.tables ?? []) {
    for (const row of table.rows) {
      if (row.length !== table.head.length) {
        fail(at, `a table row has ${row.length} cells but the header has ${table.head.length}`);
      }
    }
  }
}

/* ---- lessons ------------------------------------------------------------ */
const lessonSeen = new Set();
const exerciseIds = new Set();
for (const lesson of LESSONS) {
  const at = `lesson "${lesson.id}"`;
  if (lessonSeen.has(lesson.id)) fail(at, 'duplicate id');
  lessonSeen.add(lesson.id);
  if (!LEVEL_IDS.includes(lesson.level)) fail(at, `unknown level "${lesson.level}"`);
  if (!lesson.id.startsWith(lesson.level)) fail(at, `id should start with its level (${lesson.level})`);
  if (lesson.exercises.length < 4) fail(at, `only ${lesson.exercises.length} exercises`);
  if (!ARABIC.test(lesson.titleAr)) fail(at, 'the Arabic title is not in Arabic script');
  if (!lesson.goal?.trim()) fail(at, 'no goal');
  const sameOrder = LESSONS.filter((other) => other.level === lesson.level && other.order === lesson.order);
  if (sameOrder.length > 1 && sameOrder[0] === lesson) {
    fail(at, `shares position ${lesson.order} in ${lesson.level} with ${sameOrder.slice(1).map((o) => o.id).join(', ')}`);
  }

  for (const id of lesson.vocab) {
    if (!WORD_BY_ID[id]) fail(at, `teaches word "${id}", which is not in the word list`);
  }
  for (const id of lesson.grammar) {
    if (!GRAMMAR_BY_ID[id]) fail(at, `covers grammar "${id}", which does not exist`);
  }
  for (const block of lesson.blocks) {
    if (block.kind === 'words') {
      for (const id of block.ids) {
        if (!WORD_BY_ID[id]) fail(at, `a word block names "${id}", which is not in the word list`);
      }
    }
    if (block.kind === 'grammar' && !GRAMMAR_BY_ID[block.topic]) {
      fail(at, `a grammar block names "${block.topic}", which does not exist`);
    }
    if (block.kind === 'reading' && !READINGS.some((text) => text.id === block.id)) {
      fail(at, `a reading block names "${block.id}", which does not exist`);
    }
    if (block.kind === 'dialogue') {
      if (block.lines.length < 2) fail(at, `the dialogue "${block.title}" has fewer than two lines`);
      for (const line of block.lines) {
        if (!line.who?.trim() || !line.en?.trim()) fail(at, `a line of "${block.title}" has no speaker or no English`);
        if (line.ar !== undefined && !ARABIC.test(line.ar)) fail(at, `a line of "${block.title}" has Arabic that is not in Arabic script`);
      }
    }
    if (block.kind === 'examples') {
      for (const item of block.items) {
        if (!item.en?.trim()) fail(at, 'an examples block has an item with no English');
      }
    }
  }

  for (const exercise of lesson.exercises) {
    const where = `${at} exercise "${exercise.id}"`;
    if (exerciseIds.has(exercise.id)) fail(where, 'duplicate exercise id');
    exerciseIds.add(exercise.id);

    if (exercise.kind === 'mcq') {
      if (exercise.answer < 0 || exercise.answer >= exercise.options.length) {
        fail(where, `answer index ${exercise.answer} is outside the options`);
      }
      if (new Set(exercise.options).size !== exercise.options.length) {
        fail(where, 'two options are identical');
      }
      if (exercise.options.length < 2) fail(where, 'needs at least two options');
    }
    if (exercise.kind === 'fill' || exercise.kind === 'translate' || exercise.kind === 'listen') {
      if (!exercise.answer || exercise.answer.length === 0 || exercise.answer.some((value) => !value.trim())) {
        fail(where, 'empty answer');
      }
    }
    if (exercise.kind === 'fill' && !exercise.prompt.includes('___')) {
      fail(where, 'a gap-fill prompt needs ___ to show the gap');
    }
    if (exercise.kind === 'order') {
      const fromWords = exercise.words.join(' ').replace(/\s([.?!,])/g, '$1');
      if (fromWords !== exercise.answer) {
        fail(where, `the shuffled words do not rebuild the answer ("${fromWords}" vs "${exercise.answer}")`);
      }
    }
    if (exercise.kind === 'match' && exercise.pairs.length < 2) {
      fail(where, 'a matching exercise needs at least two pairs');
    }
    if (exercise.kind === 'match') {
      const left = exercise.pairs.map(([a]) => a);
      const right = exercise.pairs.map(([, b]) => b);
      if (new Set(left).size !== left.length || new Set(right).size !== right.length) {
        fail(where, 'a matching exercise repeats one of its sides');
      }
    }
    if (exercise.kind === 'translate' && !ARABIC.test(exercise.ar)) {
      fail(where, 'the Arabic to translate is not in Arabic script');
    }
  }
}

/* ---- levels, verbs, sounds, reading -------------------------------------- */
for (const level of LEVELS) {
  const lessons = LESSONS.filter((lesson) => lesson.level === level.id);
  const words = WORDS.filter((word) => word.level === level.id);
  if (lessons.length === 0) fail(`level ${level.code}`, 'has no lessons');
  if (words.length === 0) fail(`level ${level.code}`, 'has no vocabulary');
  if (level.canDo.length < 3) fail(`level ${level.code}`, 'needs at least three can-do statements');
}

const verbSeen = new Set();
for (const verb of IRREGULAR_VERBS) {
  if (verbSeen.has(verb.base)) fail(`verb "${verb.base}"`, 'appears twice');
  verbSeen.add(verb.base);
  const forms = [...verb.past.split(' / '), verb.participle].map((form) => form.toLowerCase());
  if (!forms.some((form) => verb.example.toLowerCase().includes(form))) {
    fail(`verb "${verb.base}"`, 'the example shows neither the past nor the participle');
  }
}

const soundSeen = new Set();
for (const phoneme of PHONEMES) {
  if (soundSeen.has(phoneme.symbol)) fail(`sound /${phoneme.symbol}/`, 'appears twice');
  soundSeen.add(phoneme.symbol);
  if (phoneme.examples.length < 2) fail(`sound /${phoneme.symbol}/`, 'needs at least two example words');
}
for (const pair of MINIMAL_PAIRS) {
  if (pair.a === pair.b) fail(`pair "${pair.id}"`, 'both words are the same');
}

for (const text of READINGS) {
  const at = `reading "${text.id}"`;
  if (!LEVEL_IDS.includes(text.level)) fail(at, `unknown level "${text.level}"`);
  if (text.paragraphs.length < 2) fail(at, 'too short to be a reading text');
  if (text.questions.length < 3) fail(at, `only ${text.questions.length} comprehension questions`);
  for (const question of text.questions) {
    if (question.answer < 0 || question.answer >= question.options.length) {
      fail(at, `a question's answer index is outside its options`);
    }
    if (new Set(question.options).size !== question.options.length) fail(at, `"${question.q}" has two identical options`);
  }
  for (const entry of text.glossary) {
    if (!entry.en?.trim() || !ARABIC.test(entry.ar ?? '')) fail(at, `the glossary entry "${entry.en}" is incomplete`);
  }
}

/* ---- report -------------------------------------------------------------- */
console.log('\n  EnglishPath content');
console.log(`  ${COUNTS.lessons} lessons · ${COUNTS.words} words · ${COUNTS.grammar} grammar points`
  + ` · ${COUNTS.exercises} exercises · ${COUNTS.verbs} verbs · ${COUNTS.sounds} sounds`
  + ` · ${COUNTS.readings} texts`);
for (const level of LEVELS) {
  const lessons = LESSONS.filter((lesson) => lesson.level === level.id).length;
  const words = WORDS.filter((word) => word.level === level.id).length;
  const grammar = GRAMMAR.filter((topic) => topic.level === level.id).length;
  console.log(`    ${level.code.padEnd(4)} ${String(lessons).padStart(2)} lessons · ${String(words).padStart(4)} words · ${String(grammar).padStart(2)} grammar`);
}

if (problems.length > 0) {
  console.log(`\n  ${problems.length} problem(s):`);
  for (const problem of problems) console.log(`    x ${problem}`);
  console.log('');
  process.exit(1);
}

console.log('\n  Everything checks out.\n');
