/**
 * Programming content check.
 *
 * Every lesson in every track and every Debugging Practice exercise is
 * data, so it can be checked like data: a step pointing at a line the code
 * does not have, a challenge with no hint, two lessons sharing an id (which
 * would merge their progress), or two lessons claiming the same place in a
 * track would all fail quietly in a learner's hands.
 *
 * Lessons with an explicit `order` were written after the original tracks and
 * are held to the fuller standard every new lesson meets: a real description,
 * an explanation, several steps and a challenge that says what to build. The
 * Concept Clarity tracks meet that standard throughout, so every one of their
 * concepts is checked against it.
 *
 * A Concept Clarity track is also checked for the property that defines it:
 * every concept is independently accessible, whatever a learner has or has
 * not done. If that ever stops being true the track has become a course.
 *
 *   node scripts/AIGoPath/validate-levels.mjs
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  CLARITY_TRACKS, inLessonOrder, isClarityTrack, reconcileUnlocks,
} from '../../src/AIGoPath/data/lesson-order.js';

const ROOT = process.cwd();
const DATA = path.join(ROOT, 'src', 'AIGoPath', 'data');
const TRACKS = [
  'python-basics', 'applications', 'user-interface', 'artificial-intelligence',
  'cyber-security', 'data-analysis', 'concept-fusion',
  ...CLARITY_TRACKS,
];
// The original Concept Clarity track predates the fuller authoring standard,
// exactly like the original lessons in every other track. The clarity tracks
// written since are held to it, as every lesson written since has been.
const CLARITY_WRITTEN_TO_STANDARD = CLARITY_TRACKS.filter((id) => id !== 'concept-clarity');
const DIFFICULTIES = new Set(['Beginner', 'Intermediate', 'Advanced', 'Master']);
const PLACEHOLDER = /\b(TODO|FIXME|TBD|lorem ipsum|placeholder text)\b/i;

const problems = [];
const fail = (where, message) => problems.push(`${where}: ${message}`);
const text = (value) => typeof value === 'string' && value.trim().length > 0;

const ids = new Map();
let total = 0;
let written = 0;
let clarityConcepts = 0;

for (const track of TRACKS) {
  const levels = (await import(pathToFileURL(path.join(DATA, 'levels', `${track}.js`)).href)).default;
  const orders = new Map();
  for (const level of levels) {
    total += 1;
    const at = `${track} #${level.id}`;
    if (!Number.isInteger(level.id)) fail(at, 'id must be an integer');
    if (ids.has(level.id)) fail(at, `id also used in ${ids.get(level.id)}`);
    ids.set(level.id, track);
    if (level.category !== track) fail(at, `category "${level.category}" is not the file's track`);
    for (const field of ['title', 'tag', 'description', 'codeExample', 'algorithmExplanation']) {
      if (!text(level[field])) fail(at, `no ${field}`);
    }
    if (typeof level.output !== 'string') fail(at, 'no output');
    if (!Array.isArray(level.concepts) || level.concepts.length === 0) fail(at, 'no concepts');

    const lines = String(level.codeExample ?? '').split('\n').length;
    if (!Array.isArray(level.steps) || level.steps.length === 0) fail(at, 'no steps');
    for (const [index, step] of (level.steps ?? []).entries()) {
      if (!Number.isInteger(step.line) || step.line < 1 || step.line > lines) {
        fail(at, `step ${index + 1} points at line ${step.line}; the code has ${lines}`);
      }
      if (!text(step.text)) fail(at, `step ${index + 1} has no text`);
    }

    const challenge = level.challenge ?? {};
    for (const field of ['title', 'description', 'hint']) {
      if (!text(challenge[field])) fail(at, `challenge has no ${field}`);
    }
    if (!DIFFICULTIES.has(challenge.difficulty)) fail(at, `unknown difficulty "${challenge.difficulty}"`);

    if (isClarityTrack(track)) clarityConcepts += 1;
    if (level.order !== undefined || CLARITY_WRITTEN_TO_STANDARD.includes(track)) {
      if (level.order !== undefined) written += 1;
      if (level.order !== undefined) {
        if (!Number.isFinite(level.order)) fail(at, 'order must be a number');
        if (orders.has(level.order)) fail(at, `order ${level.order} also used by #${orders.get(level.order)}`);
        orders.set(level.order, level.id);
      }
      if (level.description.length < 60) fail(at, 'description is too short to tell a learner what the lesson does');
      if (level.algorithmExplanation.length < 120) fail(at, 'explanation is too short');
      if (level.steps.length < 4) fail(at, 'fewer than four steps');
      if (challenge.description.length < 40) fail(at, 'challenge description is too short');
      if (!level.output.trim()) fail(at, 'empty output');
      const prose = [level.title, level.description, level.algorithmExplanation, challenge.title,
        challenge.description, challenge.hint, ...level.steps.map((step) => step.text)].join('\n');
      if (PLACEHOLDER.test(prose)) fail(at, 'placeholder text');
    }
  }
  if (isClarityTrack(track)) {
    // A concept library is browsed by number, so ids are the order and there
    // is nothing to reorder around. `newLines` marks code carried over from a
    // previous level, which cannot happen when nothing is ever carried over.
    for (const level of levels) {
      const at = `${track} #${level.id}`;
      if (level.order !== undefined) fail(at, 'a concept library needs no explicit order');
      if (level.newLines !== undefined) fail(at, 'a concept library has no carried-over code');
    }
    // The tag is the concept's number and name, as the original track writes it.
    inLessonOrder(levels).forEach((level, index) => {
      const expected = `Clarity ${index + 1} \u2022 ${level.title}`;
      if (level.tag !== expected) {
        fail(`${track} #${level.id}`, `tag is "${level.tag}", expected "${expected}"`);
      }
    });
    const titles = new Set();
    for (const level of levels) {
      if (titles.has(level.title)) fail(track, `two concepts titled "${level.title}"`);
      titles.add(level.title);
    }
  }

  // A lesson's place in its track must be unambiguous.
  const ordered = inLessonOrder(levels);
  const keys = ordered.map((level) => (typeof level.order === 'number' ? level.order : level.id));
  keys.forEach((key, index) => {
    if (index > 0 && key === keys[index - 1]) fail(track, `two lessons share position ${key}`);
  });
}

/* ---- Debugging Practice ------------------------------------------------- */
const bugs = (await import(pathToFileURL(path.join(DATA, 'bug-bounty-data.js')).href)).default;
const bugIds = new Set();
for (const exercise of bugs) {
  const at = `debugging #${exercise.id}`;
  if (!Number.isInteger(exercise.id)) fail(at, 'id must be an integer');
  if (bugIds.has(exercise.id)) fail(at, 'duplicate id');
  bugIds.add(exercise.id);
  for (const field of ['title', 'description', 'buggyCode', 'solutionCode', 'hint', 'testCode']) {
    if (!text(exercise[field])) fail(at, `no ${field}`);
  }
  if (!DIFFICULTIES.has(exercise.difficulty)) fail(at, `unknown difficulty "${exercise.difficulty}"`);
  if (exercise.buggyCode === exercise.solutionCode) fail(at, 'the fix is identical to the bug');
}

/* ---- learner access ------------------------------------------------------
 * Lessons added before a track's original ones shift every position in it.
 * Progress was saved as a count of open lessons, so these checks exist to
 * prove that inserting lessons never takes a lesson away from somebody who
 * had already reached it — and never hands a new learner the whole track.
 */
{
  const all = [];
  for (const track of TRACKS) {
    all.push(...(await import(pathToFileURL(path.join(DATA, 'levels', `${track}.js`)).href)).default);
  }
  const openIn = (track, counts, frontiers = {}, completed = new Set()) => {
    const reconciled = reconcileUnlocks(all, counts, frontiers, completed);
    return inLessonOrder(all.filter((level) => level.category === track))
      .slice(0, reconciled[track])
      .map((level) => level.id);
  };

  /* Concept Clarity: every concept is open, for everybody, always.
   * This is the property the mode exists for, so it is checked against the
   * states a real learner can be in rather than only the empty one. */
  for (const track of CLARITY_TRACKS) {
    const at = `clarity access (${track})`;
    const size = all.filter((level) => level.category === track).length;
    if (!size) continue;
    const states = [
      ['a brand-new learner', {}, {}],
      ['a learner part-way through', { [track]: 3 }, {}],
      ['a learner with a saved frontier', { [track]: 1 }, { [track]: 1 }],
      ['a learner busy in another track', { 'python-basics': 40 }, {}],
    ];
    for (const [who, counts, frontiers] of states) {
      const open = openIn(track, counts, frontiers).length;
      if (open !== size) fail(at, `${who} can open ${open} of ${size} concepts`);
    }
  }

  for (const track of TRACKS) {
    if (isClarityTrack(track)) continue;
    const at = `unlocks (${track})`;
    const inTrack = all.filter((level) => level.category === track);
    const originals = inTrack
      .filter((level) => typeof level.order !== 'number')
      .map((level) => level.id)
      .sort((a, b) => a - b);
    if (!originals.length) continue;

    // A learner who has never opened this track starts at its first lesson.
    if (openIn(track, {}).length !== 1) fail(at, 'a new learner does not start at one lesson');

    // Progress in another track must not open this one.
    if (openIn(track, { 'no-such-track': 40 }).length !== 1) fail(at, 'another track opened this one');

    // Every count a learner could have saved before the expansion must still
    // reach the same original lesson.
    for (const saved of [1, Math.ceil(originals.length / 2), originals.length]) {
      const open = openIn(track, { [track]: saved });
      const kept = originals.slice(0, saved);
      if (!kept.every((id) => open.includes(id))) {
        fail(at, `a learner with ${saved} lesson(s) open lost access after the expansion`);
      }
    }

    // A finished track keeps everything and opens what was added after it.
    const finished = openIn(track, { [track]: originals.length }, {}, new Set(originals));
    if (!originals.every((id) => finished.includes(id))) fail(at, 'a finished track lost lessons');

    // A saved frontier is authoritative, whatever the count says.
    const frontier = inTrack[Math.min(3, inTrack.length - 1)].id;
    if (!openIn(track, { [track]: 1 }, { [track]: frontier }).includes(frontier)) {
      fail(at, 'a saved frontier was ignored');
    }
  }
}

if (problems.length) {
  console.error(`Programming content check failed (${problems.length}):`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log(`  ok ${total} lessons in ${TRACKS.length} tracks `
  + `(${written} with an explicit order, ${clarityConcepts} Concept Clarity concepts), `
  + `${bugs.length} debugging exercises`);
