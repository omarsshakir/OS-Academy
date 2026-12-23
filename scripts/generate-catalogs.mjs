/**
 * Generates the small catalogs the OS Academy shell reads.
 *
 * The home page, My Learning and the profile show real progress for all three
 * platforms. Computing a percentage needs to know what exists — every
 * Programming level id, every Kurdish exercise id, the Turkish curriculum
 * totals — but the content itself is megabytes (AIGoPath's lesson files alone
 * are ~2.7 MB) and must not load on the home page.
 *
 * This script reads the real content and writes only the ids and counts:
 *
 *   src/generated/programming-catalog.json       level ids per category (public)
 *   src/AIGoPath/generated/level-titles.json  level titles (private chunk)
 *   src/generated/kurdish-catalog.json           exercise ids per topic
 *   src/generated/turkish-catalog.json           curriculum totals and levels
 *
 * It runs before `dev:web` and `build`, so the catalogs cannot drift from the
 * content. Files are only rewritten when their content changes.
 *
 *   node scripts/generate-catalogs.mjs
 */
import { build } from 'esbuild';
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';
import { CLARITY_TRACKS, inLessonOrder } from '../src/AIGoPath/data/lesson-order.js';

const ROOT = process.cwd();

function writeIfChanged(relative, data) {
  const file = path.join(ROOT, relative);
  mkdirSync(path.dirname(file), { recursive: true });
  const json = `${JSON.stringify(data, null, 2)}\n`;
  if (existsSync(file) && readFileSync(file, 'utf8') === json) return false;
  writeFileSync(file, json);
  return true;
}

/* ------------------------------------------------------------------------ */
/* Programming (AIGoPath)                                                    */
/* ------------------------------------------------------------------------ */

/** Evaluates an AIGoPath data file, whether it is an ES module or a legacy global script. */
function evaluateData(file) {
  const source = readFileSync(file, 'utf8').replace(/^\s*export\s+default\s+/m, 'module.exports = ');
  const sandbox = { window: {}, module: { exports: undefined } };
  vm.runInNewContext(source, sandbox, { filename: file, timeout: 20000 });
  return sandbox;
}

const LEVEL_FILES = [
  'python-basics', 'applications', 'user-interface', 'artificial-intelligence',
  'cyber-security', 'data-analysis', 'concept-fusion', 'concept-clarity',
  'ai-clarity', 'security-clarity', 'data-clarity', 'apps-clarity', 'ui-clarity',
];

const DATA = path.join(ROOT, 'src', 'AIGoPath', 'data');
const categories = {};
// Levels per topic within each track (the first part of a level's tag, e.g.
// "Deep Learning" of "Deep Learning • CNN") — public counts for course pages.
const topics = {};
// Levels per difficulty (a level's challenge difficulty) within each track.
const difficulty = {};
const titles = {};
let levelTotal = 0;

for (const name of LEVEL_FILES) {
  const sandbox = evaluateData(path.join(DATA, 'levels', `${name}.js`));
  const levels = sandbox.module.exports ?? sandbox.window.LEVELS?.[name] ?? [];
  if (!Array.isArray(levels) || levels.length === 0) {
    throw new Error(`No levels found in levels/${name}.js`);
  }
  for (const level of inLessonOrder(levels)) {
    const category = level.category ?? name;
    categories[category] ??= [];
    categories[category].push(level.id);
    const topic = String(level.tag ?? '').split('•')[0].trim();
    if (topic) {
      topics[category] ??= {};
      topics[category][topic] = (topics[category][topic] ?? 0) + 1;
    }
    const grade = level.challenge?.difficulty;
    if (grade) {
      difficulty[category] ??= {};
      difficulty[category][grade] = (difficulty[category][grade] ?? 0) + 1;
    }
    titles[level.id] = level.title;
    levelTotal += 1;
  }
}

const listLength = (file, globalName) => {
  const sandbox = evaluateData(path.join(DATA, file));
  const list = sandbox.module.exports ?? sandbox.window[globalName] ?? [];
  if (!Array.isArray(list)) throw new Error(`${file} did not produce a list`);
  return list;
};

const fundamentals = listLength('fundamentals-data.js', 'FUNDAMENTALS_CONCEPTS');
const objects = listLength('oop-data.js', 'OOP_CONCEPTS');
const libraries = listLength('libraries-data.js', 'PYTHON_LIBRARIES');
const bugBounty = listLength('bug-bounty-data.js', 'BUG_BOUNTY_LEVELS');

writeIfChanged('src/generated/programming-catalog.json', {
  levels: levelTotal,
  categories,
  topics,
  difficulty,
  // Which tracks are concept libraries rather than sequences. Copied from
  // data/lesson-order.js so the UI and the lesson engine cannot disagree,
  // and narrowed to tracks that actually have levels.
  clarityTracks: CLARITY_TRACKS.filter((id) => categories[id]?.length),
  references: {
    fundamentals: fundamentals.length,
    objects: objects.length,
    libraries: libraries.length,
  },
  bugBounty: bugBounty.map((exercise) => exercise.id),
});
writeIfChanged('src/AIGoPath/generated/level-titles.json', titles);

/* ------------------------------------------------------------------------ */
/* Kurdish (KurdishPath)                                                     */
/* ------------------------------------------------------------------------ */

const KU = path.join(ROOT, 'public', 'course-files', 'kurdish', 'data');
const readKu = (relative) => JSON.parse(readFileSync(path.join(KU, relative), 'utf8'));
const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);

const grammar = readKu('grammar/topics.json').sort(byOrder).map((topic) => ({
  id: topic.id,
  title: topic.title,
  path: `/kurdish/grammar/${topic.id}`,
  exercises: readKu(`grammar/${topic.id}.json`).exercises.map((exercise) => exercise.id),
}));

const numbers = readKu('numbers/topics.json').sort(byOrder).map((topic) => ({
  id: topic.id,
  title: topic.title,
  path: `/kurdish/numbers/${topic.id}`,
  exercises: readKu(`numbers/${topic.id}.json`).exercises.map((exercise) => exercise.id),
}));

const games = [
  { id: 'memory-games', title: 'لعبة الذاكرة' },
  { id: 'timed-quiz', title: 'اختبار محدد بوقت' },
].map((game) => ({
  ...game,
  path: `/kurdish/numbers/game/${game.id}`,
  exercises: readKu(`numbers/${game.id}.json`).map((exercise) => exercise.id),
}));

const listening = [
  { id: 'words', title: 'كلمات' },
  { id: 'sentences', title: 'جمل' },
  { id: 'dialogues', title: 'حوارات' },
  { id: 'stories', title: 'قصص' },
].map((group) => {
  const items = readKu(`listening/${group.id}.json`);
  return {
    ...group,
    path: `/kurdish/listening/${group.id}/${items[0]?.id ?? ''}`,
    exercises: items.map((item) => item.id),
  };
});

const kurdishTopics = [
  ...grammar.map((t) => ({ ...t, section: 'grammar' })),
  ...numbers.map((t) => ({ ...t, section: 'numbers' })),
  ...games.map((t) => ({ ...t, section: 'games' })),
  ...listening.map((t) => ({ ...t, section: 'listening' })),
];

writeIfChanged('src/generated/kurdish-catalog.json', {
  counts: {
    letters: readKu('alphabet.json').length,
    words: readKu('vocabulary.json').length,
    grammarTopics: grammar.length,
    numberTopics: numbers.length,
    listening: listening.reduce((sum, group) => sum + group.exercises.length, 0),
    exercises: kurdishTopics.reduce((sum, topic) => sum + topic.exercises.length, 0),
  },
  topics: kurdishTopics,
});

/* ------------------------------------------------------------------------ */
/* Turkish (TurkishPath)                                                     */
/* ------------------------------------------------------------------------ */

const bundle = path.join(ROOT, 'node_modules', '.cache', `os-turkish-content-${process.pid}-${Date.now()}.mjs`);
mkdirSync(path.dirname(bundle), { recursive: true });
await build({
  entryPoints: [path.join(ROOT, 'src', 'TurkishPath', 'content', 'index.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: bundle,
  alias: { '@': path.join(ROOT, 'src') },
  logLevel: 'error',
});

let turkish;
try {
  turkish = await import(pathToFileURL(bundle).href);
} finally {
  unlinkSync(bundle);
}

writeIfChanged('src/generated/turkish-catalog.json', {
  counts: turkish.CONTENT_STATS,
  levels: turkish.LEVELS.map((level) => ({
    id: level.id,
    code: level.code,
    name: level.name,
    nameEn: level.nameI18n?.en ?? '',
  })),
});

/* ------------------------------------------------------------------------ */
/* English (EnglishPath)                                                     */
/* ------------------------------------------------------------------------ */

const englishBundle = path.join(ROOT, 'node_modules', '.cache', `os-english-content-${process.pid}-${Date.now()}.mjs`);
await build({
  entryPoints: [path.join(ROOT, 'src', 'EnglishPath', 'content', 'index.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: englishBundle,
  alias: { '@': path.join(ROOT, 'src') },
  logLevel: 'error',
});

let english;
try {
  english = await import(pathToFileURL(englishBundle).href);
} finally {
  unlinkSync(englishBundle);
}

// Counts and level ids only: lesson titles and content stay in the gated
// chunk, so the academy home can show progress without serving the course.
writeIfChanged('src/generated/english-catalog.json', {
  counts: english.COUNTS,
  levels: english.LEVELS.map((level) => ({
    id: level.id,
    code: level.code,
    name: level.name,
    lessons: english.lessonsAt(level.id).map((lesson) => lesson.id),
    words: english.wordsAt(level.id).length,
  })),
});

console.log(
  `  catalogs: programming ${levelTotal} levels · kurdish ${kurdishTopics.length} topics`
  + ` · turkish ${turkish.CONTENT_STATS.lessons} lessons, ${turkish.CONTENT_STATS.words} words`
  + ` · english ${english.COUNTS.lessons} lessons, ${english.COUNTS.words} words`,
);
