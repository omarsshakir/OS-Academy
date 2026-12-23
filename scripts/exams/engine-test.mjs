/**
 * The examination rules, tested outside a browser.
 *
 *   node scripts/exams/engine-test.mjs
 *
 * The language examinations (src/shared/exams/engine.ts) and the Exam Hall
 * (src/AIGoPath/exam/hall.ts) take their storage, bank, clock and random seed
 * as arguments, so each rule can be checked here with a memory store, a
 * synthetic bank and a clock that moves only when told to. esbuild compiles
 * the two modules first; no real bank is read and nothing is printed from one.
 */
import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = mkdtempSync(path.join(os.tmpdir(), 'os-academy-engine-'));
process.on('exit', () => rmSync(OUT, { recursive: true, force: true }));

await build({
  entryPoints: {
    engine: path.join(ROOT, 'src/shared/exams/engine.ts'),
    hall: path.join(ROOT, 'src/AIGoPath/exam/hall.ts'),
    random: path.join(ROOT, 'src/shared/exams/random.ts'),
  },
  outdir: OUT,
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  alias: { '@': path.join(ROOT, 'src') },
  logLevel: 'error',
});
const load = (name) => import(pathToFileURL(path.join(OUT, `${name}.js`)).href);
const { createExamEngine, draw, EXAM_RULES, EXAM_STORE_PREFIX } = await load('engine');
const { createExamHall, drawPaper, topicOf, HALL_STORE_KEY } = await load('hall');
const { roundHalfEven, seededRandom, paperCode } = await load('random');

/* ------------------------------------------------------------------ */
/* Fixtures                                                            */
/* ------------------------------------------------------------------ */

const MINUTE = 60 * 1000;

function memory() {
  const data = new Map();
  return {
    data,
    read: (key) => (data.has(key) ? data.get(key) : null),
    write: (key, value) => { data.set(key, value); },
  };
}

/** A level's bank: the answer is a different option on each question. */
function languageBank(site, level, size = 300) {
  return Array.from({ length: size }, (_, n) => ({
    qid: `${site}-${level}-${n + 1}`,
    site,
    level,
    kind: 'meaning',
    category: ['vocabulary', 'grammar', 'reading'][n % 3],
    prompt: `Question ${n + 1}?`,
    passage: '',
    options: ['a', 'b', 'c', 'd'],
    answer_index: n % 4,
    explanation: `Because ${n + 1}.`,
    source: `source-${n % 40}`,
  }));
}

function engineWith({ size = 300, seeds = [11, 22, 33, 44, 55, 66, 77, 88] } = {}) {
  const store = memory();
  const clock = { now: Date.parse('2026-01-01T09:00:00Z') };
  let seedIndex = 0;
  const banks = new Map();
  const engine = createExamEngine({
    read: store.read,
    write: store.write,
    loadLevel: async (site, level) => {
      const key = `${site}:${level}`;
      if (!banks.has(key)) banks.set(key, languageBank(site, level, size));
      return banks.get(key);
    },
    levelCount: () => size,
    now: () => clock.now,
    seed: () => seeds[seedIndex++ % seeds.length],
  });
  const bankOf = async (site, level) => {
    const key = `${site}:${level}`;
    if (!banks.has(key)) banks.set(key, languageBank(site, level, size));
    return banks.get(key);
  };
  /** The stored paper, which holds the answers. */
  const storedPaper = (site, id) => JSON.parse(store.read(`${EXAM_STORE_PREFIX}${site}`))
    .attempts.find((a) => a.id === id).paper;
  return { engine, store, clock, bankOf, storedPaper };
}

async function answerAll(engine, site, attempt, paper, rightCount) {
  for (const [index, question] of paper.entries()) {
    const right = index < rightCount;
    await engine.answer(site, attempt.id, {
      question_id: index + 1,
      choice_index: right ? question.answer_index : (question.answer_index + 1) % 4,
    });
  }
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

test('rounding is half to even, as the server did', () => {
  assert.equal(roundHalfEven(62.5), 62);
  assert.equal(roundHalfEven(63.5), 64);
  assert.equal(roundHalfEven(74.4), 74);
  assert.equal(roundHalfEven(0.5), 0);
  assert.equal(roundHalfEven(1.5), 2);
});

test('a seeded random sequence repeats, and paper codes are short and stable', () => {
  const a = seededRandom(42);
  const b = seededRandom(42);
  const xs = Array.from({ length: 5 }, () => a());
  assert.deepEqual(xs, Array.from({ length: 5 }, () => b()));
  assert.ok(xs.every((x) => x >= 0 && x < 1));
  assert.equal(paperCode(42), paperCode(42));
  assert.match(paperCode(42), /^[0-9A-Z]{6}$/);
});

/* ------------------------------------------------------------------ */
/* Language examinations                                               */
/* ------------------------------------------------------------------ */

test('a paper is 40 different questions of the level, spread over its sources', () => {
  const bank = languageBank('english', 'a1');
  const paper = draw(bank, 40, seededRandom(7));
  assert.equal(paper.length, 40);
  assert.equal(new Set(paper.map((q) => q.qid)).size, 40);
  const sources = new Set(paper.map((q) => `${q.category}:${q.source}`));
  assert.equal(sources.size, 40, 'two questions from the same source while others were unused');
});

test('choosing and ordering are separate: two seeds give different papers in different orders', () => {
  const bank = languageBank('english', 'a1');
  const a = draw(bank, 40, seededRandom(1)).map((q) => q.qid);
  const b = draw(bank, 40, seededRandom(2)).map((q) => q.qid);
  assert.notDeepEqual(a, b);
  assert.ok(a.filter((qid, i) => b[i] === qid).length < 5);
  assert.deepEqual(draw(bank, 40, seededRandom(1)).map((q) => q.qid), a, 'the same seed must give the same paper');
});

test('a bank too small for a paper is refused', () => {
  assert.throws(() => draw(languageBank('english', 'a1', 39), 40, seededRandom(1)), (error) => error.status === 409);
});

test('an open paper carries no answers or explanations', async () => {
  const { engine } = engineWith();
  const attempt = await engine.start('turkish', 'a1');
  assert.equal(attempt.status, 'in_progress');
  assert.equal(attempt.questions.length, 40);
  assert.ok(attempt.questions.every((q) => q.answer_index === undefined && q.explanation === undefined));
  assert.equal(attempt.seconds_left, EXAM_RULES.timeLimitS);
  assert.ok(attempt.responses.every((r) => r.is_correct === null));
  const again = await engine.attempt('turkish', attempt.id);
  assert.ok(again.questions.every((q) => q.answer_index === undefined));
});

test('marking: 30 of 40 right is 75% and a pass; the review then shows the key', async () => {
  const { engine, storedPaper } = engineWith();
  const attempt = await engine.start('english', 'b1');
  const paper = storedPaper('english', attempt.id);
  await answerAll(engine, 'english', attempt, paper, 30);
  const result = await engine.submit('english', attempt.id);
  assert.equal(result.status, 'submitted');
  assert.equal(result.correct, 30);
  assert.equal(result.incorrect, 10);
  assert.equal(result.unanswered, 0);
  assert.equal(result.percentage, 75);
  assert.equal(result.passed, true);
  assert.ok(result.questions.every((q, i) => q.answer_index === paper[i].answer_index && q.explanation));
  assert.equal(result.responses.filter((r) => r.is_correct).length, 30);
});

test('the pass mark is decided on the exact ratio, not the rounded percentage', async () => {
  // 23.8 of 40 would round to 60%; 23 of 40 is 57.5% and 24 is exactly 60%.
  for (const [right, passes] of [[23, false], [24, true]]) {
    const { engine, storedPaper } = engineWith();
    const attempt = await engine.start('kurdish', 'a2');
    await answerAll(engine, 'kurdish', attempt, storedPaper('kurdish', attempt.id), right);
    const result = await engine.submit('kurdish', attempt.id);
    assert.equal(result.passed, passes, `${right} of 40`);
  }
});

test('handing in twice returns the first result, and a closed paper takes no answers', async () => {
  const { engine, storedPaper, clock } = engineWith();
  const attempt = await engine.start('english', 'a1');
  await answerAll(engine, 'english', attempt, storedPaper('english', attempt.id), 12);
  const first = await engine.submit('english', attempt.id);
  clock.now += MINUTE;
  const second = await engine.submit('english', attempt.id);
  assert.equal(second.correct, first.correct);
  assert.equal(second.submitted_at, first.submitted_at);
  await assert.rejects(engine.answer('english', attempt.id, { question_id: 1, choice_index: 0 }),
    (error) => error.status === 409);
});

test('answers can be changed, flagged and cleared until the paper is in', async () => {
  const { engine, storedPaper } = engineWith();
  const attempt = await engine.start('turkish', 'b2');
  const paper = storedPaper('turkish', attempt.id);
  const wrong = (paper[0].answer_index + 1) % 4;
  await engine.answer('turkish', attempt.id, { question_id: 1, choice_index: wrong });
  await engine.answer('turkish', attempt.id, { question_id: 1, flagged: true });
  let open = await engine.attempt('turkish', attempt.id);
  assert.deepEqual(open.responses.find((r) => r.question_id === 1),
    { question_id: 1, choice_index: wrong, flagged: true, is_correct: null });
  await engine.answer('turkish', attempt.id, { question_id: 1, choice_index: paper[0].answer_index });
  await engine.answer('turkish', attempt.id, { question_id: 2, choice_index: 0 });
  await engine.answer('turkish', attempt.id, { question_id: 2, choice_index: null });
  open = await engine.attempt('turkish', attempt.id);
  assert.equal(open.responses.find((r) => r.question_id === 2).choice_index, null);
  const result = await engine.submit('turkish', attempt.id);
  assert.equal(result.correct, 1);
  assert.equal(result.unanswered, 39);
});

test('bad answers are refused: a question not on the paper, an option that does not exist, another attempt', async () => {
  const { engine } = engineWith();
  const attempt = await engine.start('english', 'c1');
  await assert.rejects(engine.answer('english', attempt.id, { question_id: 41, choice_index: 0 }), (e) => e.status === 400);
  await assert.rejects(engine.answer('english', attempt.id, { question_id: 0, choice_index: 0 }), (e) => e.status === 400);
  await assert.rejects(engine.answer('english', attempt.id, { question_id: 1, choice_index: 4 }), (e) => e.status === 400);
  await assert.rejects(engine.answer('english', attempt.id, { question_id: 1, choice_index: 1.5 }), (e) => e.status === 400);
  await assert.rejects(engine.answer('english', 999, { question_id: 1, choice_index: 0 }), (e) => e.status === 404);
  await assert.rejects(engine.attempt('english', 999), (e) => e.status === 404);
  await assert.rejects(engine.start('english', 'z9'), (e) => e.status === 404);
});

test('one paper open per course: starting again resumes it, even from another level', async () => {
  const { engine } = engineWith();
  const first = await engine.start('kurdish', 'a1');
  const again = await engine.start('kurdish', 'b1');
  assert.equal(again.id, first.id);
  assert.equal(again.level, 'a1');
  assert.equal((await engine.current('kurdish')).id, first.id);
  // Each course has its own.
  const other = await engine.start('turkish', 'b1');
  assert.equal(other.site, 'turkish');
  assert.equal(other.level, 'b1');
  await engine.submit('kurdish', first.id);
  const next = await engine.start('kurdish', 'b1');
  assert.notEqual(next.id, first.id);
  assert.equal(next.level, 'b1');
});

test('the clock: within the grace a paper is still open; past it, it is closed and marked on what was answered', async () => {
  const { engine, storedPaper, clock } = engineWith();
  const attempt = await engine.start('english', 'a2');
  const paper = storedPaper('english', attempt.id);
  await answerAll(engine, 'english', attempt, paper.slice(0, 5), 5);
  clock.now += EXAM_RULES.timeLimitS * 1000 + 10 * 1000;
  let now = await engine.attempt('english', attempt.id);
  assert.equal(now.status, 'in_progress', 'closed inside the grace period');
  assert.equal(now.seconds_left, 0);
  clock.now += EXAM_RULES.graceS * 1000;
  now = await engine.attempt('english', attempt.id);
  assert.equal(now.status, 'expired');
  assert.equal(now.correct, 5);
  assert.equal(now.unanswered, 35);
  assert.equal(await engine.current('english'), null);
  await assert.rejects(engine.answer('english', attempt.id, { question_id: 6, choice_index: 0 }), (e) => e.status === 409);
});

test('handing in when the clock reaches zero marks the paper as submitted', async () => {
  const { engine, clock } = engineWith();
  const attempt = await engine.start('turkish', 'c1plus');
  clock.now += EXAM_RULES.timeLimitS * 1000;
  const result = await engine.submit('turkish', attempt.id);
  assert.equal(result.status, 'submitted');
});

test('the overview shows each level\'s best result and the open paper, without its questions', async () => {
  const { engine, storedPaper, clock } = engineWith();
  const a = await engine.start('english', 'a1');
  await answerAll(engine, 'english', a, storedPaper('english', a.id), 20);
  await engine.submit('english', a.id);
  clock.now += MINUTE;
  const b = await engine.start('english', 'a1');
  await answerAll(engine, 'english', b, storedPaper('english', b.id), 32);
  await engine.submit('english', b.id);
  clock.now += MINUTE;
  const open = await engine.start('english', 'b2');
  const overview = await engine.overview('english');
  const a1 = overview.levels.find((l) => l.level === 'a1');
  assert.equal(a1.attempts, 2);
  assert.equal(a1.best_percentage, 80);
  assert.equal(a1.passed, true);
  assert.ok(overview.levels.every((l) => l.ready && l.bank_size === 300));
  assert.equal(overview.active_attempt.id, open.id);
  assert.equal(overview.active_attempt.questions.length, 0);
  assert.equal(overview.exam_size, 40);
  assert.equal(overview.pass_mark, 60);
});

test('history is newest first, finished papers only, and can be filtered by level', async () => {
  const { engine, clock } = engineWith();
  const ids = [];
  for (const level of ['a1', 'a2', 'a1']) {
    const attempt = await engine.start('kurdish', level);
    await engine.submit('kurdish', attempt.id);
    ids.push(attempt.id);
    clock.now += MINUTE;
  }
  await engine.start('kurdish', 'b1');
  const history = await engine.history('kurdish');
  assert.deepEqual(history.map((h) => h.id), [...ids].reverse());
  assert.deepEqual((await engine.history('kurdish', 'a1')).map((h) => h.id), [ids[2], ids[0]]);
});

test('a level whose bank is too small cannot be started', async () => {
  const { engine } = engineWith({ size: 20 });
  const overview = await engine.overview('english');
  assert.ok(overview.levels.every((l) => !l.ready));
  await assert.rejects(engine.start('english', 'a1'), (e) => e.status === 409);
});

test('an unreadable store starts afresh instead of failing', async () => {
  const { engine, store } = engineWith();
  store.write(`${EXAM_STORE_PREFIX}english`, '{not json');
  const overview = await engine.overview('english');
  assert.equal(overview.active_attempt, null);
  const attempt = await engine.start('english', 'a1');
  assert.equal(attempt.id, 1);
});

test('a full store keeps fewer old papers whole, then says plainly that it could not save', async () => {
  const store = memory();
  let limit = Infinity;
  const engine = createExamEngine({
    read: store.read,
    write: (key, value) => {
      if (value.length > limit) throw new Error('QuotaExceededError');
      store.write(key, value);
    },
    loadLevel: async (site, level) => languageBank(site, level),
    levelCount: () => 300,
    now: () => Date.parse('2026-01-01T09:00:00Z'),
    seed: (() => { let n = 0; return () => (n += 1); })(),
  });
  for (let i = 0; i < 6; i += 1) {
    const attempt = await engine.start('english', 'a1');
    await engine.submit('english', attempt.id);
  }
  limit = store.read(`${EXAM_STORE_PREFIX}english`).length;
  const attempt = await engine.start('english', 'a1');
  const kept = JSON.parse(store.read(`${EXAM_STORE_PREFIX}english`));
  assert.equal(kept.attempts.find((a) => a.id === attempt.id).status, 'in_progress');
  assert.ok(kept.attempts.filter((a) => a.paper === null).length >= 1, 'no old paper was trimmed');
  limit = 10;
  await assert.rejects(engine.submit('english', attempt.id), (e) => e.status === 0);
});

/* ------------------------------------------------------------------ */
/* The Exam Hall                                                       */
/* ------------------------------------------------------------------ */

const CONCEPTS = ['__add__', '__repr__', '__iter__', '__enter__', '__hash__', 'descriptor', 'async', 'metaclass', 'duck typing', '__init__'];

function hallBank(counts = { Beginner: 20, Intermediate: 25, Advanced: 25 }) {
  const out = [];
  for (const [band, count] of Object.entries(counts)) {
    for (let n = 0; n < count; n += 1) {
      const id = out.length + 1;
      out.push({
        id,
        title: `${band} ${n + 1}`,
        difficulty: band,
        concepts: [CONCEPTS[id % CONCEPTS.length]],
        code: `print(${id})`,
        question: `What does ${id} print?`,
        type: 'mcq',
        options: ['a', 'b', 'c', 'd'],
        answer: id % 4,
        explanation: `Explained ${id}.`,
      });
    }
  }
  return out;
}

function hallWith(bank = hallBank()) {
  const store = memory();
  const clock = { now: Date.parse('2026-01-01T09:00:00Z') };
  let seed = 100;
  const current = { bank };
  const make = () => createExamHall({
    read: store.read,
    write: store.write,
    loadBank: async () => current.bank,
    now: () => (clock.now += 1000),
    seed: () => (seed += 1),
  });
  return { hall: make(), make, store, clock, current };
}

test('topics follow the dashboard\'s names', () => {
  assert.equal(topicOf({ concepts: ['__add__'] }), 'Operators');
  assert.equal(topicOf({ concepts: ['metaclass'] }), 'Metaprogramming & ABCs');
  assert.equal(topicOf({ concepts: ['__init__'] }), 'Classes & Instances');
  assert.equal(topicOf({}), 'Classes & Instances');
});

test('an Exam Hall paper is 8 + 11 + 11 questions, easy to hard, spread over topics', () => {
  const bank = hallBank().map((q) => ({ ...q, topic: topicOf(q) }));
  const ids = drawPaper(bank, seededRandom(5));
  assert.equal(ids.length, 30);
  assert.equal(new Set(ids).size, 30);
  const byId = new Map(bank.map((q) => [q.id, q]));
  const bands = ids.map((id) => byId.get(id).difficulty);
  assert.deepEqual(
    [bands.filter((b) => b === 'Beginner').length, bands.filter((b) => b === 'Intermediate').length, bands.filter((b) => b === 'Advanced').length],
    [8, 11, 11],
  );
  const rank = { Beginner: 0, Intermediate: 1, Advanced: 2 };
  assert.ok(bands.every((b, i) => i === 0 || rank[b] >= rank[bands[i - 1]]));
  const advancedTopics = ids.filter((id) => byId.get(id).difficulty === 'Advanced').map((id) => byId.get(id).topic);
  const most = Math.max(...[...new Set(advancedTopics)].map((t) => advancedTopics.filter((x) => x === t).length));
  assert.ok(most <= 2, `${most} advanced questions on one topic`);
});

test('a small bank gives a paper of every question, easy to hard', () => {
  const bank = hallBank({ Beginner: 4, Intermediate: 4, Advanced: 2 }).map((q) => ({ ...q, topic: topicOf(q) }));
  const ids = drawPaper(bank, seededRandom(9));
  assert.equal(ids.length, 10);
  assert.deepEqual([...ids].sort((a, b) => a - b), bank.map((q) => q.id));
});

test('the Exam Hall paper carries no key until a question is answered', async () => {
  const { hall } = hallWith();
  const paper = await hall.paper();
  assert.equal(paper.size, 30);
  assert.ok(paper.questions.every((q) => q.answer === null && q.explanation === null));
  const again = await hall.paper();
  assert.equal(again.paper_id, paper.paper_id, 'a second look drew a new paper');
});

test('each Exam Hall question is answered once, and marked at once', async () => {
  const { hall, current } = hallWith();
  const paper = await hall.paper();
  const [first, second] = paper.questions;
  const key = (id) => current.bank.find((q) => q.id === id).answer;
  const right = await hall.answer({ question_id: first.id, choice_index: key(first.id) });
  assert.equal(right.is_correct, true);
  assert.equal(right.correct_index, key(first.id));
  assert.equal(right.explanation, `Explained ${first.id}.`);
  assert.equal(right.score, 1);
  await assert.rejects(hall.answer({ question_id: first.id, choice_index: (key(first.id) + 1) % 4 }), (e) => e.status === 409);
  const wrong = await hall.answer({ question_id: second.id, choice_index: (key(second.id) + 1) % 4 });
  assert.equal(wrong.is_correct, false);
  assert.equal(wrong.answered, 2);
  const reread = await hall.paper();
  assert.equal(reread.questions[0].answer, key(first.id), 'an answered question lost its key on reload');
  assert.equal(reread.questions[2].answer, null);
});

test('Exam Hall answers are checked: off the paper, a missing option', async () => {
  const { hall, current } = hallWith();
  const paper = await hall.paper();
  const off = current.bank.find((q) => !paper.questions.some((p) => p.id === q.id));
  await assert.rejects(hall.answer({ question_id: off.id, choice_index: 0 }), (e) => e.status === 400);
  await assert.rejects(hall.answer({ question_id: paper.questions[0].id, choice_index: 9 }), (e) => e.status === 400);
  await assert.rejects(hall.reveal({ question_id: off.id }), (e) => e.status === 400);
});

test('revealing the output costs the point, and is counted once', async () => {
  const { hall, current } = hallWith();
  const paper = await hall.paper();
  const q = paper.questions[0];
  await hall.reveal({ question_id: q.id });
  await hall.reveal({ question_id: q.id });
  const marked = await hall.answer({ question_id: q.id, choice_index: current.bank.find((b) => b.id === q.id).answer });
  assert.equal(marked.is_correct, true);
  assert.equal(marked.revealed, true);
  assert.equal(marked.score, 0);
  const progress = await hall.progress();
  assert.equal(progress.revealed, 1);
  assert.equal(progress.correct, 1);
  assert.equal(progress.unaided, 0);
});

test('lifetime figures count each question once, by its latest answer', async () => {
  const { hall, current } = hallWith(hallBank({ Beginner: 4, Intermediate: 4, Advanced: 2 }));
  const key = (id) => current.bank.find((q) => q.id === id).answer;
  let paper = await hall.paper();
  for (const q of paper.questions) await hall.answer({ question_id: q.id, choice_index: key(q.id) });
  let progress = await hall.progress();
  assert.equal(progress.lifetime_seen, 10);
  assert.equal(progress.lifetime_correct, 10);
  paper = await hall.newPaper();
  assert.equal(paper.answers.length, 0);
  // The same question, now answered wrongly, counts once and as wrong.
  const q = paper.questions[0];
  await hall.answer({ question_id: q.id, choice_index: (key(q.id) + 1) % 4 });
  progress = await hall.progress();
  assert.equal(progress.lifetime_seen, 10);
  assert.equal(progress.lifetime_correct, 9);
  assert.equal(progress.papers_sat, 2);
  assert.equal(progress.by_difficulty.map((d) => d.topic).join(), 'Beginner,Intermediate,Advanced');
});

test('a new paper sets the old one aside; the summary never draws one', async () => {
  const { hall, store } = hallWith();
  const empty = await hall.summary();
  assert.equal(empty.current, null);
  assert.equal(empty.papers_sat, 0);
  assert.equal(store.read(HALL_STORE_KEY), null, 'the summary wrote to storage');
  const first = await hall.paper();
  const second = await hall.newPaper();
  assert.notEqual(second.paper_id, first.paper_id);
  const saved = JSON.parse(store.read(HALL_STORE_KEY));
  assert.equal(saved.papers.filter((p) => p.is_active).length, 1);
  assert.ok(saved.papers.find((p) => p.id === first.paper_id).completed_at);
  const summary = await hall.summary();
  assert.equal(summary.papers_sat, 2);
  assert.equal(summary.current.size, 30);
});

/**
 * The Exam Hall bank the site is built with: the public sample, or the file
 * EXAM_HALL_BANK names. For a fresh clone the sample is the whole Exam Hall,
 * so a malformed one would break the page for everyone. Checked by shape
 * only; nothing of it is printed.
 */
const HALL_BANK_FILE = path.resolve(ROOT, process.env.EXAM_HALL_BANK?.trim() || 'src/AIGoPath/exam/questions.sample.json');
const builtBank = JSON.parse(readFileSync(HALL_BANK_FILE, 'utf8'));

test('the Exam Hall bank the site is built with is well formed, and gives a paper', async () => {
  assert.ok(Array.isArray(builtBank) && builtBank.length > 0, 'the bank is not a list of questions');
  const fields = ['id', 'title', 'difficulty', 'concepts', 'description', 'code', 'question', 'type', 'codeOptions', 'options', 'answer', 'explanation'];
  for (const [n, q] of builtBank.entries()) {
    const at = `question ${n + 1}`;
    const missing = fields.filter((f) => !(f in q));
    assert.deepEqual(missing, [], `${at} is missing ${missing.join(', ')}`);
    assert.ok(Number.isInteger(q.id), `${at}: the id is not a whole number`);
    assert.ok(['Beginner', 'Intermediate', 'Advanced'].includes(q.difficulty), `${at}: unknown difficulty`);
    assert.ok(['mcq', 'truefalse'].includes(q.type), `${at}: unknown type`);
    if (q.type === 'truefalse') assert.deepEqual(q.options, ['True', 'False'], `${at}: true/false options`);
    assert.equal(typeof q.codeOptions, 'boolean', `${at}: codeOptions is not true or false`);
    assert.ok(Array.isArray(q.options) && q.options.length >= 2, `${at}: fewer than two options`);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${at}: the answer is not one of its options`);
    assert.ok(typeof q.explanation === 'string' && q.explanation.trim(), `${at}: no explanation`);
    assert.ok(Array.isArray(q.concepts), `${at}: concepts is not a list`);
  }
  assert.equal(new Set(builtBank.map((q) => q.id)).size, builtBank.length, 'two questions share an id');
  assert.equal(new Set(builtBank.map((q) => q.title)).size, builtBank.length, 'two questions share a title');
  const { hall } = hallWith(builtBank);
  const paper = await hall.paper();
  assert.equal(paper.size, Math.min(30, builtBank.length));
  assert.ok(paper.questions.every((q) => q.answer === null && q.explanation === null));
});

test('a paper whose questions left the bank is retired and a new one drawn', async () => {
  const { make, current } = hallWith();
  const before = await make().paper();
  current.bank = current.bank.filter((q) => q.id !== before.questions[0].id);
  const after = await make().paper();
  assert.notEqual(after.paper_id, before.paper_id);
  assert.ok(!after.questions.some((q) => q.id === before.questions[0].id));
});
