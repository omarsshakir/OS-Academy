/**
 * KurdishPath content check.
 *
 * KurdishPath's curriculum is plain JSON under public/course-files/kurdish/data,
 * rendered by the legacy pages through innerHTML. Nothing type-checks it, so a
 * slip that would be a compile error elsewhere — an exercise whose answer key
 * points at no option, a reorder exercise whose tiles cannot rebuild the
 * answer, a word filed under a topic the vocabulary page has no label for —
 * only shows up in a learner's hands. This script checks the data directly.
 *
 * What it asserts:
 *   - vocabulary: unique sequential ids, every field present, Sorani spelling
 *     (Kurdish ک ی ە, never the Arabic ك ي ة ى, and no word ending in the
 *     Arabic ه where Sorani writes ە), Arabic glosses free of Kurdish letters,
 *     a Latin transliteration, a known part of speech and topic, no repeated
 *     headword and no repeated example sentence;
 *   - grammar and numbers: topics.json and the topic files agree, orders are
 *     unique, every topic teaches something and has exercises;
 *   - listening: unique ids, transcripts and translations line up line by line;
 *   - every exercise, wherever it sits, can be answered;
 *   - no string contains < or >, since every page writes content as HTML;
 *   - the generated catalog is not stale.
 *
 *   node scripts/KurdishPath/validate-content.mjs
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DATA = path.join(ROOT, 'public', 'course-files', 'kurdish', 'data');
const read = (relative) => JSON.parse(readFileSync(path.join(DATA, relative), 'utf8'));

const errors = [];
const warnings = [];
const fail = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

/*
 * Repeats that were in the curriculum before this check existed. They are
 * deliberate or harmless — each question word is taught once as grammar and
 * once as a social phrase written with ؟ — and are kept rather than rewritten.
 * Anything not on these lists fails.
 */
const KNOWN_REPEATED_HEADWORDS = new Set(['کێ', 'کوێ', 'کەی', 'بۆچی', 'چۆن']);
const KNOWN_REPEATED_EXAMPLES = new Set([
  'بۆچی درەنگ هاتیت',
  'من بەیانیان زوو هەڵدەستم',
  'میکانیکیەکە ئۆتۆمبێلەکەی چاککرد',
]);

const ARABIC_ONLY = /[\u064A\u0643\u0629\u0649]/;                       // ي ك ة ى
const KURDISH_ONLY = /[\u06D5\u06CE\u06C6\u0695\u06B5\u06A4\u06CC\u06A9]/; // ە ێ ۆ ڕ ڵ ڤ ی ک
const ARABIC_SCRIPT = /[\u0600-\u06FF]/;
const fold = (s) => s.replace(/\u200c/g, '').replace(/[.,!?؟،:«»"]/g, '').replace(/\s+/g, ' ').trim();

function checkKurdish(text, where) {
  if (!text?.trim()) { fail(`${where}: empty Kurdish text`); return; }
  if (!ARABIC_SCRIPT.test(text)) fail(`${where}: Kurdish text is not in Arabic script: "${text}"`);
  if (ARABIC_ONLY.test(text)) fail(`${where}: Arabic ي/ك/ة/ى in Sorani text: "${text}"`);
  for (const word of text.split(/[\s.,!?؟،«»:()'"-]+/)) {
    if (/[\u0600-\u06FF]\u0647$/.test(word)) fail(`${where}: "${word}" ends in the Arabic ه — Sorani writes ە`);
  }
}

function checkArabic(text, where) {
  if (!text?.trim()) { fail(`${where}: empty Arabic text`); return; }
  if (!ARABIC_SCRIPT.test(text)) fail(`${where}: Arabic text is not in Arabic script: "${text}"`);
  if (KURDISH_ONLY.test(text)) fail(`${where}: Kurdish letters in an Arabic gloss: "${text}"`);
}

/* ------------------------------ the HTML guard ---------------------------- */

function walkStrings(value, visit, at = '') {
  if (typeof value === 'string') visit(value, at);
  else if (Array.isArray(value)) value.forEach((item, i) => walkStrings(item, visit, `${at}[${i}]`));
  else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) walkStrings(item, visit, at ? `${at}.${key}` : key);
  }
}

const jsonFiles = [];
(function collect(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (name.endsWith('.json')) jsonFiles.push(full);
    else if (!name.includes('.')) collect(full);
  }
})(DATA);
for (const file of jsonFiles) {
  walkStrings(JSON.parse(readFileSync(file, 'utf8')), (text, at) => {
    if (/[<>]/.test(text)) fail(`${path.relative(DATA, file)} ${at}: contains < or >, which the pages would render as HTML`);
  });
}

/* -------------------------------- exercises -------------------------------- */

const normalize = (s) => String(s).trim().toLowerCase()
  .replace(/[\u064B-\u065F\u0670]/g, '').replace(/[.,!?;:'"]/g, '').replace(/\s+/g, ' ');
const exerciseIds = new Map();

function checkExercise(exercise, where, { needsId = true } = {}) {
  if (!exercise || typeof exercise !== 'object') { fail(`${where}: missing exercise`); return; }
  if (needsId) {
    if (!exercise.id) fail(`${where}: exercise without an id`);
    else if (exerciseIds.has(exercise.id)) fail(`${where}: exercise id ${exercise.id} is also used in ${exerciseIds.get(exercise.id)}`);
    else exerciseIds.set(exercise.id, where);
  }
  const at = `${where}${exercise.id ? ` (${exercise.id})` : ''}`;
  switch (exercise.type) {
    case 'choiceExercise': {
      const options = exercise.options ?? [];
      if (options.length < 2) fail(`${at}: fewer than two options`);
      if (new Set(options.map((o) => o.id)).size !== options.length) fail(`${at}: repeated option id`);
      if (new Set(options.map((o) => normalize(o.label))).size !== options.length) fail(`${at}: two options read the same`);
      if (!options.some((o) => o.id === exercise.correctOptionId)) fail(`${at}: correctOptionId "${exercise.correctOptionId}" matches no option`);
      if (!exercise.prompt?.trim()) fail(`${at}: no prompt`);
      break;
    }
    case 'textInputExercise':
      if (!exercise.acceptableAnswers?.length || exercise.acceptableAnswers.some((a) => !normalize(a))) fail(`${at}: no usable answer`);
      if (!exercise.prompt?.trim()) fail(`${at}: no prompt`);
      break;
    case 'matchingExercise': {
      const pairs = exercise.pairs ?? [];
      if (pairs.length < 3) fail(`${at}: fewer than three pairs`);
      if (pairs.some((p) => !p.left?.trim() || !p.right?.trim())) fail(`${at}: incomplete pair`);
      if (new Set(pairs.map((p) => p.left)).size !== pairs.length) fail(`${at}: repeated left side`);
      if (new Set(pairs.map((p) => p.right)).size !== pairs.length) fail(`${at}: repeated right side — two cards would read the same`);
      break;
    }
    case 'reorderExercise': {
      const tokens = exercise.tokens ?? [];
      if (tokens.length < 2) fail(`${at}: fewer than two tiles`);
      if (!exercise.acceptableAnswers?.some((a) => normalize(a) === normalize(tokens.join(' ')))) {
        fail(`${at}: the tiles cannot rebuild any accepted answer`);
      }
      break;
    }
    case 'completionExercise': {
      const marks = [...(exercise.passage ?? '').matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]);
      const blanks = (exercise.blanks ?? []).map((b) => b.id);
      if (!marks.length) fail(`${at}: passage has no {{n}} blank`);
      if (marks.join(',') !== blanks.join(',')) fail(`${at}: blanks {{${marks.join(',')}}} do not match blank ids ${blanks.join(',')}`);
      for (const blank of exercise.blanks ?? []) {
        if (!blank.acceptableAnswers?.length || blank.acceptableAnswers.some((a) => !normalize(a))) fail(`${at}: blank ${blank.id} has no usable answer`);
      }
      break;
    }
    case 'listeningWrapper':
      if (!exercise.audioText?.trim()) fail(`${at}: nothing to listen to`);
      checkExercise(exercise.inner, `${at} inner`, { needsId: false });
      break;
    case 'timedWrapper':
      if (!(exercise.seconds > 0)) fail(`${at}: no time limit`);
      checkExercise(exercise.inner, `${at} inner`, { needsId: false });
      break;
    case 'memoryGame':
      if (!exercise.sequence?.length) fail(`${at}: empty sequence`);
      break;
    default:
      fail(`${at}: unknown exercise type "${exercise.type}"`);
  }
}

/* -------------------------------- vocabulary ------------------------------- */

const pageSource = readFileSync(path.join(ROOT, 'src', 'KurdishPath', 'legacy', 'pages', 'vocabularyPage.js'), 'utf8');
const labelKeys = (name) => {
  const block = pageSource.match(new RegExp(`const ${name} = \\{([\\s\\S]*?)\\};`))?.[1] ?? '';
  return new Set([...block.matchAll(/^\s*"?([\w-]+)"?\s*:/gm)].map((m) => m[1]));
};
const TOPICS = labelKeys('TOPIC_LABELS');
const CATEGORIES = labelKeys('CATEGORY_LABELS');
if (!TOPICS.size || !CATEGORIES.size) fail('could not read TOPIC_LABELS / CATEGORY_LABELS from vocabularyPage.js');

const vocabulary = read('vocabulary.json');
const headwords = new Map();
const examples = new Map();
vocabulary.forEach((word, i) => {
  const where = `vocabulary ${word.id ?? `#${i + 1}`}`;
  if (word.id !== `vocab-${String(i + 1).padStart(4, '0')}`) fail(`${where}: expected id vocab-${String(i + 1).padStart(4, '0')} (ids are progress keys: append, never renumber)`);
  for (const field of ['kurdish', 'english', 'arabic', 'pronunciation', 'category', 'difficulty']) {
    if (!word[field]?.trim?.()) fail(`${where}: missing ${field}`);
  }
  if (!word.example?.kurdish || !word.example?.english || !word.example?.arabic) fail(`${where}: incomplete example`);
  if (!Array.isArray(word.tags)) fail(`${where}: tags must be a list`);
  checkKurdish(word.kurdish, `${where} kurdish`);
  checkKurdish(word.example?.kurdish, `${where} example`);
  checkArabic(word.arabic, `${where} arabic`);
  checkArabic(word.example?.arabic, `${where} example arabic`);
  if (ARABIC_SCRIPT.test(word.pronunciation ?? '')) fail(`${where}: pronunciation must be Latin: "${word.pronunciation}"`);
  if (!['beginner', 'intermediate', 'advanced'].includes(word.difficulty)) fail(`${where}: unknown difficulty "${word.difficulty}"`);
  if (!CATEGORIES.has(word.category)) fail(`${where}: part of speech "${word.category}" has no label in CATEGORY_LABELS`);
  if (word.topic !== undefined && !TOPICS.has(word.topic)) fail(`${where}: topic "${word.topic}" has no label in TOPIC_LABELS`);

  const head = fold(word.kurdish ?? '');
  if (!headwords.has(head)) headwords.set(head, []);
  headwords.get(head).push(word.id);
  const example = fold(word.example?.kurdish ?? '');
  if (!examples.has(example)) examples.set(example, []);
  examples.get(example).push(word.id);
});
for (const [head, ids] of headwords) {
  if (ids.length < 2) continue;
  if (KNOWN_REPEATED_HEADWORDS.has(head)) warn(`headword "${head}" appears ${ids.length} times (${ids.join(', ')}) — known, kept`);
  else fail(`headword "${head}" appears ${ids.length} times: ${ids.join(', ')}`);
}
for (const [example, ids] of examples) {
  if (ids.length < 2) continue;
  if (KNOWN_REPEATED_EXAMPLES.has(example)) warn(`example "${example}" is shared by ${ids.join(', ')} — known, kept`);
  else fail(`example "${example}" is shared by ${ids.join(', ')}`);
}
const flagged = vocabulary.filter((w) => w.tags?.includes('needs-native-review'));

/* ---------------------------- grammar and numbers -------------------------- */

function checkTopicSection(dir) {
  const topics = read(`${dir}/topics.json`);
  const ids = topics.map((t) => t.id);
  if (new Set(ids).size !== ids.length) fail(`${dir}/topics.json: repeated topic id`);
  const orders = topics.map((t) => t.order);
  if (new Set(orders).size !== orders.length) fail(`${dir}/topics.json: two topics share an order`);
  let exercises = 0;
  for (const topic of topics) {
    const where = `${dir}/${topic.id}`;
    if (!topic.title?.trim() || !topic.description?.trim()) fail(`${where}: topic needs a title and a description`);
    if (!existsSync(path.join(DATA, dir, `${topic.id}.json`))) { fail(`${where}: listed in topics.json but has no file`); continue; }
    const body = read(`${dir}/${topic.id}.json`);
    if (body.id !== topic.id) fail(`${where}: file id is "${body.id}"`);
    if (!body.lesson?.explanation?.trim()) fail(`${where}: empty explanation`);
    if ((body.lesson?.examples?.length ?? 0) < 3) fail(`${where}: fewer than three examples`);
    for (const [i, example] of (body.lesson?.examples ?? []).entries()) {
      checkKurdish(example.kurdish, `${where} example ${i + 1}`);
      if (!example.english?.trim()) fail(`${where} example ${i + 1}: no English`);
    }
    if ((body.exercises?.length ?? 0) < 5) fail(`${where}: fewer than five exercises`);
    for (const exercise of body.exercises ?? []) {
      checkExercise(exercise, where);
      if (exercise.id && !exercise.id.startsWith(`${topic.id}-`)) fail(`${where}: exercise id ${exercise.id} should start with "${topic.id}-"`);
    }
    exercises += body.exercises?.length ?? 0;
  }
  return { topics, exercises };
}

const grammar = checkTopicSection('grammar');
for (const name of readdirSync(path.join(DATA, 'grammar'))) {
  const id = name.replace(/\.json$/, '');
  if (name !== 'topics.json' && !grammar.topics.some((t) => t.id === id)) fail(`grammar/${name}: file is not listed in topics.json, so no page links to it`);
}
const numbers = checkTopicSection('numbers');
for (const name of ['memory-games.json', 'timed-quiz.json']) {
  for (const exercise of read(`numbers/${name}`)) checkExercise(exercise, `numbers/${name}`);
}

/* --------------------------------- listening ------------------------------- */

let listening = 0;
let dialogueLines = 0;
for (const group of ['words', 'sentences', 'dialogues', 'stories']) {
  const items = read(`listening/${group}.json`);
  const prefix = { words: 'listen-word-', sentences: 'listen-sentence-', dialogues: 'listen-dialogue-', stories: 'listen-story-' }[group];
  for (const item of items) {
    const where = `listening/${group} ${item.id}`;
    listening += 1;
    if (!item.id?.startsWith(prefix)) fail(`${where}: id should start with ${prefix}`);
    if (exerciseIds.has(item.id)) fail(`${where}: id also used in ${exerciseIds.get(item.id)}`);
    exerciseIds.set(item.id, where);
    if (!item.title?.trim() || !item.audioText?.trim() || !item.transcript?.trim() || !item.translation?.trim()) fail(`${where}: needs title, audio text, transcript and translation`);
    checkKurdish(item.transcript, where);
    if (item.task) checkExercise(item.task, where, { needsId: false });
    if (group === 'dialogues') {
      const kurdish = item.transcript.split('\n');
      const arabic = item.translation.split('\n');
      dialogueLines += kurdish.length;
      if (kurdish.length !== arabic.length) fail(`${where}: ${kurdish.length} Kurdish lines but ${arabic.length} Arabic lines`);
      kurdish.forEach((line, i) => { if (!/^[^:]+: \S/.test(line)) fail(`${where} line ${i + 1}: no "Speaker: " prefix`); });
    }
  }
}

/* --------------------------------- catalog --------------------------------- */

const catalogFile = path.join(ROOT, 'src', 'generated', 'kurdish-catalog.json');
if (existsSync(catalogFile)) {
  const counts = JSON.parse(readFileSync(catalogFile, 'utf8')).counts ?? {};
  if (counts.words !== vocabulary.length || counts.grammarTopics !== grammar.topics.length) {
    fail(`src/generated/kurdish-catalog.json is stale (${counts.words} words, ${counts.grammarTopics} grammar topics) — run npm run catalogs`);
  }
}

/* --------------------------------- report ---------------------------------- */

const byTopic = {};
for (const word of vocabulary) byTopic[word.topic ?? '(no topic)'] = (byTopic[word.topic ?? '(no topic)'] ?? 0) + 1;
console.log('\n  KurdishPath content report');
console.log('  ' + '─'.repeat(42));
console.log(`  Words                      ${String(vocabulary.length).padStart(6)}`);
console.log(`  Topics                     ${String(Object.keys(byTopic).length).padStart(6)}`);
console.log(`  Words flagged for review   ${String(flagged.length).padStart(6)}`);
console.log(`  Grammar topics             ${String(grammar.topics.length).padStart(6)}`);
console.log(`  Grammar exercises          ${String(grammar.exercises).padStart(6)}`);
console.log(`  Number topics              ${String(numbers.topics.length).padStart(6)}`);
console.log(`  Listening items            ${String(listening).padStart(6)}`);
console.log(`  Dialogue lines             ${String(dialogueLines).padStart(6)}`);
console.log('  ' + '─'.repeat(42));
if (warnings.length) {
  console.log(`\n  ${warnings.length} warning(s):`);
  for (const message of warnings) console.log(`    ! ${message}`);
}
if (errors.length) {
  console.log(`\n  ${errors.length} problem(s):`);
  for (const message of errors.slice(0, 60)) console.log(`    x ${message}`);
  if (errors.length > 60) console.log(`    … and ${errors.length - 60} more`);
  console.log('');
  process.exit(1);
}
console.log('\n  All Kurdish content checks passed.\n');
