/**
 * The language examinations (TurkishPath, KurdishPath, EnglishPath), run in
 * the browser.
 *
 * OS Academy is a static site: nothing runs on a server, so the paper is
 * drawn, timed and marked here, and every attempt is kept in this browser's
 * storage. The rules are the ones the examinations have always had:
 *
 *   - 40 questions from the level's bank of 300, chosen and then shuffled in
 *     two separate random stages (see draw());
 *   - 45 minutes, counted from the start by the wall clock, so closing the tab
 *     does not stop it; a paper found past its deadline (plus 30 seconds'
 *     grace) is closed and marked on what was answered in time;
 *   - one paper open per course at a time: starting again resumes it;
 *   - answers can be changed freely until the paper is handed in, and nothing
 *     is marked or shown until then;
 *   - 60% to pass, decided on the exact ratio, not the rounded percentage;
 *   - handing in twice returns the first result, never a second marking.
 *
 * What a static site cannot do: keep the answers from the visitor. The bank
 * for a level, answers and explanations included, is downloaded when the
 * level is sat, and the attempt sits in the browser's own storage, so anyone
 * who reads the site's files can find them. These are practice examinations:
 * the interface never shows an answer before the paper is in, but nothing
 * here is a security measure. The same goes for the one-paper rule and the
 * timer, which hold for a visitor using the site as it is, not for one editing
 * its storage.
 *
 * Storage and banks are passed in (EngineDeps), so the rules can be tested
 * outside a browser: scripts/exams/engine-test.mjs.
 */
import { ExamError, STORAGE_REFUSED } from './errors';
import { paperCode, roundHalfEven, seededRandom, shuffle, type Random } from './random';
import type {
  ExamAttempt, ExamHistoryRow, ExamLevelId, ExamOverview, ExamQuestion, ExamResponse, ExamSite,
} from './types';

export const EXAM_LEVELS: ExamLevelId[] = ['a1', 'a2', 'b1', 'b2', 'c1', 'c1plus'];

export const EXAM_RULES = {
  /** Questions on a paper. */
  size: 40,
  /** Questions each level's bank is built to hold. */
  bankTarget: 300,
  timeLimitS: 45 * 60,
  passMark: 60,
  /** Seconds past the deadline before a paper counts as out of time. */
  graceS: 30,
  /** Finished papers kept whole, for their review; older ones keep their result only. */
  keptPapers: 30,
  /** Attempts kept per course at all. */
  keptAttempts: 200,
};

/** CEFR labels. The ids match each course's own levels. */
export const LEVEL_META: Record<ExamLevelId, { code: string; name: string }> = {
  a1: { code: 'A1', name: 'Beginner' },
  a2: { code: 'A2', name: 'Elementary' },
  b1: { code: 'B1', name: 'Intermediate' },
  b2: { code: 'B2', name: 'Upper intermediate' },
  c1: { code: 'C1', name: 'Advanced' },
  c1plus: { code: 'C+', name: 'Mastery' },
};

/** A question as the bank holds it (src/generated/exam-banks/<site>/<level>.json). */
export interface BankQuestion {
  qid: string;
  site: string;
  level: string;
  kind: string;
  category: string;
  difficulty?: string;
  prompt: string;
  passage?: string;
  options: string[];
  answer_index: number;
  explanation?: string;
  /** The word, topic or passage the question was built from. */
  source?: string;
}

interface StoredResponse {
  choice_index: number | null;
  flagged: boolean;
  answered_at: string;
  /** Written when the paper is marked. */
  is_correct?: boolean;
}

interface StoredAttempt {
  id: number;
  seed: number;
  level: ExamLevelId;
  status: ExamAttempt['status'];
  started_at: string;
  expires_at: string | null;
  submitted_at: string | null;
  time_limit_s: number;
  pass_mark: number;
  size: number;
  /** The paper as drawn, in presentation order; null once trimmed from an old attempt. */
  paper: BankQuestion[] | null;
  /** By the question's number on the paper (1 to size). */
  responses: Record<string, StoredResponse>;
  score: number;
  percentage: number;
  passed: boolean;
  correct: number;
  incorrect: number;
  unanswered: number;
}

interface Store {
  version: 1;
  next_id: number;
  attempts: StoredAttempt[];
}

export interface EngineDeps {
  /** Returns null when nothing is stored (or storage cannot be read). */
  read(key: string): string | null;
  /** Throws when the browser refuses to store it. */
  write(key: string, value: string): void;
  /** A level's whole bank. */
  loadLevel(site: ExamSite, level: ExamLevelId): Promise<BankQuestion[]>;
  /** How many questions a level's bank holds, without loading it. */
  levelCount(site: ExamSite, level: ExamLevelId): number;
  now(): number;
  seed(): number;
}

export const EXAM_STORE_PREFIX = 'os-academy:exams:v1:';
const storeKey = (site: ExamSite) => `${EXAM_STORE_PREFIX}${site}`;

/* ------------------------------------------------------------------ */
/* The draw                                                            */
/* ------------------------------------------------------------------ */

/**
 * Picks `size` distinct questions and puts them in a random order.
 *
 * Choosing and ordering are two separate random stages, on purpose. Shuffling
 * alone would give every candidate the same 40 questions in a different order;
 * choosing alone would put a question two candidates share at the same
 * position on both papers.
 *
 * Stage 1 spreads the paper over the bank's sources — the word, grammar topic
 * or passage a question was built from — taking at most one question per
 * (category, source) from a shuffled bank, then topping up at random if that
 * cannot fill the paper. It does not give every category an equal share: a
 * bank with 125 vocabulary questions and 8 reading ones would then put the
 * same 8 reading questions on every paper. Walking a shuffled bank keeps each
 * category in proportion and every question unpredictable.
 */
export function draw(bank: BankQuestion[], size: number, random: Random): BankQuestion[] {
  if (size <= 0) throw new ExamError(409, 'An exam needs at least one question.');
  if (bank.length < size) {
    throw new ExamError(409, `This level has ${bank.length} questions; an exam needs ${size}.`);
  }
  const order = shuffle([...bank], random);
  const chosen: BankQuestion[] = [];
  const taken = new Set<string>();
  const usedSources = new Set<string>();

  for (const question of order) {
    if (chosen.length >= size) break;
    const key = `${question.category}:${question.source ?? ''}`;
    if (question.source && usedSources.has(key)) continue;
    chosen.push(question);
    taken.add(question.qid);
    if (question.source) usedSources.add(key);
  }
  for (const question of order) {
    if (chosen.length >= size) break;
    if (taken.has(question.qid)) continue;
    chosen.push(question);
    taken.add(question.qid);
  }
  // Stage 2: a fresh shuffle, so position does not follow category.
  return shuffle(chosen, random);
}

/* ------------------------------------------------------------------ */
/* The engine                                                          */
/* ------------------------------------------------------------------ */

export function createExamEngine(deps: EngineDeps) {
  const iso = () => new Date(deps.now()).toISOString();

  function load(site: ExamSite): Store {
    const raw = deps.read(storeKey(site));
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Store;
        if (parsed && parsed.version === 1 && Array.isArray(parsed.attempts)) return parsed;
      } catch {
        /* unreadable: start afresh rather than fail */
      }
    }
    return { version: 1, next_id: 1, attempts: [] };
  }

  /** Keeps the newest papers whole and the store within the browser's limits. */
  function trim(store: Store, keptPapers: number) {
    const finished = store.attempts
      .filter((a) => a.status !== 'in_progress')
      .sort((a, b) => b.id - a.id);
    finished.forEach((attempt, index) => {
      if (index >= keptPapers) attempt.paper = null;
    });
    if (store.attempts.length > EXAM_RULES.keptAttempts) {
      const keep = new Set(
        [...store.attempts].sort((a, b) => b.id - a.id).slice(0, EXAM_RULES.keptAttempts).map((a) => a.id),
      );
      store.attempts = store.attempts.filter((a) => keep.has(a.id) || a.status === 'in_progress');
    }
  }

  function save(site: ExamSite, store: Store) {
    trim(store, EXAM_RULES.keptPapers);
    try {
      deps.write(storeKey(site), JSON.stringify(store));
      return;
    } catch {
      /* most likely full: keep fewer old papers whole and try once more */
    }
    trim(store, 3);
    try {
      deps.write(storeKey(site), JSON.stringify(store));
    } catch {
      throw new ExamError(0, STORAGE_REFUSED);
    }
  }

  const liveOf = (store: Store) => store.attempts
    .filter((a) => a.status === 'in_progress')
    .sort((a, b) => b.started_at.localeCompare(a.started_at) || b.id - a.id)[0];

  function isExpired(attempt: StoredAttempt): boolean {
    if (!attempt.expires_at) return false;
    return deps.now() > Date.parse(attempt.expires_at) + EXAM_RULES.graceS * 1000;
  }

  function secondsLeft(attempt: StoredAttempt): number | null {
    if (!attempt.expires_at) return null;
    return Math.max(0, Math.floor((Date.parse(attempt.expires_at) - deps.now()) / 1000));
  }

  /** Closes and marks a paper. Does nothing to one already closed. */
  function finalise(attempt: StoredAttempt, expired: boolean) {
    if (attempt.status !== 'in_progress') return;
    attempt.status = expired ? 'expired' : 'submitted';
    attempt.submitted_at = iso();
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    (attempt.paper ?? []).forEach((question, index) => {
      const response = attempt.responses[String(index + 1)];
      if (!response || response.choice_index == null) {
        unanswered += 1;
        if (response) response.is_correct = false;
        return;
      }
      response.is_correct = response.choice_index === question.answer_index;
      if (response.is_correct) correct += 1;
      else incorrect += 1;
    });
    const total = attempt.size || 1;
    attempt.score = correct;
    attempt.correct = correct;
    attempt.incorrect = incorrect;
    attempt.unanswered = unanswered;
    attempt.percentage = roundHalfEven((correct * 100) / total);
    // On the exact ratio: a paper below the pass mark must not round up to it.
    attempt.passed = correct * 100 >= attempt.pass_mark * total;
  }

  /** Closes, on the next look, a paper whose time ran out while nobody was looking. */
  function expireIfDue(site: ExamSite, store: Store, attempt: StoredAttempt | undefined) {
    if (attempt && attempt.status === 'in_progress' && isExpired(attempt)) {
      finalise(attempt, true);
      save(site, store);
    }
    return attempt;
  }

  function serialise(site: ExamSite, attempt: StoredAttempt, includeQuestions = true): ExamAttempt {
    const finished = attempt.status !== 'in_progress';
    const questions: ExamQuestion[] = includeQuestions
      ? (attempt.paper ?? []).map((q, index) => {
        const out: ExamQuestion = {
          id: index + 1,
          qid: q.qid,
          kind: q.kind,
          category: q.category,
          level: q.level,
          passage: q.passage ?? '',
          prompt: q.prompt,
          options: [...q.options],
        };
        // The interface shows the key and the explanations only once the
        // paper is in, so they are left out of an open paper.
        if (finished) {
          out.answer_index = q.answer_index;
          out.explanation = q.explanation ?? '';
        }
        return out;
      })
      : [];

    const responses: ExamResponse[] = Object.entries(attempt.responses).map(([id, r]) => ({
      question_id: Number(id),
      choice_index: r.choice_index,
      flagged: r.flagged,
      is_correct: finished ? Boolean(r.is_correct) : null,
    }));

    let { correct, incorrect, unanswered } = attempt;
    if (!finished) {
      // Nothing is marked yet: an answered question counts as answered, never as right.
      const answered = Object.values(attempt.responses).filter((r) => r.choice_index != null).length;
      correct = 0;
      incorrect = answered;
      unanswered = attempt.size - answered;
    }

    return {
      id: attempt.id,
      code: paperCode(attempt.seed),
      site,
      level: attempt.level,
      status: attempt.status,
      size: attempt.size,
      started_at: attempt.started_at,
      submitted_at: attempt.submitted_at,
      seconds_left: finished ? null : secondsLeft(attempt),
      time_limit_s: attempt.time_limit_s,
      pass_mark: attempt.pass_mark,
      score: attempt.score,
      percentage: attempt.percentage,
      passed: attempt.passed,
      correct,
      incorrect,
      unanswered,
      questions,
      responses,
    };
  }

  function owned(store: Store, id: number): StoredAttempt {
    const attempt = store.attempts.find((a) => a.id === id);
    if (!attempt) throw new ExamError(404, 'No such exam attempt.');
    return attempt;
  }

  function checkLevel(level: string): ExamLevelId {
    if (!(EXAM_LEVELS as string[]).includes(level)) throw new ExamError(404, 'Unknown level.');
    return level as ExamLevelId;
  }

  return {
    /** Every level of a course, its bank, and this browser's best result. */
    async overview(site: ExamSite): Promise<ExamOverview> {
      const store = load(site);
      const live = expireIfDue(site, store, liveOf(store));
      const levels = EXAM_LEVELS.map((level) => {
        const sat = store.attempts.filter((a) => a.level === level && a.status !== 'in_progress');
        const bankSize = deps.levelCount(site, level);
        return {
          level,
          code: LEVEL_META[level].code,
          name: LEVEL_META[level].name,
          bank_size: bankSize,
          ready: bankSize >= EXAM_RULES.size,
          best_percentage: sat.length ? Math.max(...sat.map((a) => a.percentage)) : null,
          attempts: sat.length,
          passed: sat.some((a) => a.passed),
        };
      });
      return {
        site,
        exam_size: EXAM_RULES.size,
        bank_target: EXAM_RULES.bankTarget,
        time_limit_s: EXAM_RULES.timeLimitS,
        pass_mark: EXAM_RULES.passMark,
        levels,
        active_attempt: live && live.status === 'in_progress' ? serialise(site, live, false) : null,
      };
    },

    /**
     * Draws a paper for a level, or returns the paper already open (even for
     * another level): starting again does not re-roll a paper.
     */
    async start(site: ExamSite, levelId: string): Promise<ExamAttempt> {
      const level = checkLevel(levelId);
      let store = load(site);
      let live = expireIfDue(site, store, liveOf(store));
      if (live && live.status === 'in_progress') return serialise(site, live);

      const bank = await deps.loadLevel(site, level);
      const seed = deps.seed() >>> 0;
      const paper = draw(bank, EXAM_RULES.size, seededRandom(seed));

      // Another tab may have started one while the bank was loading.
      store = load(site);
      live = expireIfDue(site, store, liveOf(store));
      if (live && live.status === 'in_progress') return serialise(site, live);

      const started = deps.now();
      const limit = EXAM_RULES.timeLimitS;
      const attempt: StoredAttempt = {
        id: store.next_id,
        seed,
        level,
        status: 'in_progress',
        started_at: new Date(started).toISOString(),
        expires_at: limit ? new Date(started + limit * 1000).toISOString() : null,
        submitted_at: null,
        time_limit_s: limit,
        pass_mark: EXAM_RULES.passMark,
        size: paper.length,
        paper,
        responses: {},
        score: 0,
        percentage: 0,
        passed: false,
        correct: 0,
        incorrect: 0,
        unanswered: paper.length,
      };
      store.next_id += 1;
      store.attempts.push(attempt);
      save(site, store);
      return serialise(site, attempt);
    },

    /** The open paper, for resuming. Null when there is none. */
    async current(site: ExamSite): Promise<ExamAttempt | null> {
      const store = load(site);
      const live = expireIfDue(site, store, liveOf(store));
      return live ? serialise(site, live) : null;
    },

    async attempt(site: ExamSite, id: number): Promise<ExamAttempt> {
      const store = load(site);
      const attempt = owned(store, id);
      expireIfDue(site, store, attempt);
      return serialise(site, attempt);
    },

    /**
     * Records, changes or clears one answer, or its flag. Choosing an option
     * sets it; no option and no flag clears the answer; a flag alone changes
     * only the flag.
     */
    async answer(
      site: ExamSite, id: number,
      body: { question_id: number; choice_index?: number | null; flagged?: boolean },
    ): Promise<ExamAttempt> {
      const store = load(site);
      const attempt = owned(store, id);
      expireIfDue(site, store, attempt);
      if (attempt.status !== 'in_progress') {
        throw new ExamError(409, 'This exam has already been submitted.');
      }
      const question = attempt.paper?.[body.question_id - 1];
      if (!Number.isInteger(body.question_id) || !question) {
        throw new ExamError(400, 'That question is not on your paper.');
      }
      const choice = body.choice_index ?? null;
      if (choice !== null && (!Number.isInteger(choice) || choice < 0 || choice >= question.options.length)) {
        throw new ExamError(400, 'That option does not exist for this question.');
      }
      const key = String(body.question_id);
      const existing = attempt.responses[key];
      const setsChoice = choice !== null || body.flagged === undefined;
      if (!existing) {
        attempt.responses[key] = { choice_index: choice, flagged: Boolean(body.flagged), answered_at: iso() };
      } else {
        existing.answered_at = iso();
        if (setsChoice) existing.choice_index = choice;
        if (body.flagged !== undefined) existing.flagged = body.flagged;
      }
      save(site, store);
      return serialise(site, attempt, false);
    },

    /** Hands the paper in and marks it. A second hand-in returns the first result. */
    async submit(site: ExamSite, id: number): Promise<ExamAttempt> {
      const store = load(site);
      const attempt = owned(store, id);
      if (attempt.status === 'in_progress') {
        finalise(attempt, isExpired(attempt));
        save(site, store);
      }
      return serialise(site, attempt);
    },

    /** Every paper this browser has finished in a course, newest first. */
    async history(site: ExamSite, level?: ExamLevelId, limit = 50): Promise<ExamHistoryRow[]> {
      const store = load(site);
      expireIfDue(site, store, liveOf(store));
      return store.attempts
        .filter((a) => a.status !== 'in_progress' && (!level || a.level === level))
        .sort((a, b) => b.started_at.localeCompare(a.started_at) || b.id - a.id)
        .slice(0, limit)
        .map((a) => ({
          id: a.id,
          code: paperCode(a.seed),
          level: a.level,
          status: a.status,
          score: a.score,
          percentage: a.percentage,
          passed: a.passed,
          started_at: a.started_at,
          submitted_at: a.submitted_at,
          size: a.size,
        }));
    },
  };
}

export type ExamEngine = ReturnType<typeof createExamEngine>;
