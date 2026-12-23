/**
 * AIGoPath's Exam Hall, run in the browser.
 *
 * OS Academy is a static site, so the Exam Hall draws its papers, marks its
 * answers and keeps its figures here, in this browser's storage. The rules
 * are the ones it has always had:
 *
 *   - a paper of 30 questions, easy to hard: 8 beginner, 11 intermediate and
 *     11 advanced, spread across topics so a paper is not eleven questions on
 *     one of them (fewer on a smaller bank);
 *   - one paper at a time; drawing a new one sets the old one aside;
 *   - each question is answered once, and marked at once, with the correct
 *     option and the explanation;
 *   - "reveal output" runs the program before answering, and costs the point;
 *   - lifetime figures count each question once, however many papers asked it.
 *
 * The bank comes with the site (see index.ts), answers and explanations
 * included, so anyone reading the site's files can find them: this is a
 * practice room, and nothing here is a security measure. The page never shows
 * an answer before it is given.
 *
 * Storage and the bank are passed in (HallDeps), so the rules can be tested
 * outside a browser: scripts/exams/engine-test.mjs.
 */
import { ExamError, STORAGE_REFUSED } from '@/shared/exams/errors';
import { paperCode, seededRandom, shuffle, type Random } from '@/shared/exams/random';

export interface HallQuestion {
  id: number;
  title: string;
  difficulty: string;
  concepts?: string[];
  description?: string;
  code: string;
  question: string;
  type: string;
  codeOptions?: boolean;
  options: string[];
  answer: number;
  explanation: string;
}

export interface HallDeps {
  read(key: string): string | null;
  /** Throws when the browser refuses to store it. */
  write(key: string, value: string): void;
  loadBank(): Promise<HallQuestion[]>;
  now(): number;
  seed(): number;
}

export const PAPER_SIZE = 30;
export const BAND_TARGETS: Array<[band: string, want: number]> = [
  ['Beginner', 8], ['Intermediate', 11], ['Advanced', 11],
];
export const BAND_RANK: Record<string, number> = { Beginner: 0, Intermediate: 1, Advanced: 2 };
const rank = (band: string) => BAND_RANK[band] ?? 1;

/** Topic names, matching the programming dashboard's. Most specific first. */
const TOPIC_RULES: Array<[string, RegExp]> = [
  ['Metaprogramming & ABCs', /metaclass|abstract|\babc\b|__init_subclass__|dataclass|__mro__/i],
  ['Async Protocols', /async|await|__a(enter|exit|iter|next)/i],
  ['Attributes & Descriptors', /__(get|set|del)attr|__getattribute__|__dir__|__slots__|descriptor|propert|attribute/i],
  ['Callables & Context', /__call__|__enter__|__exit__|context manager|callable/i],
  ['Hashing & Truthiness', /__hash__|hashab|__bool__|truth/i],
  ['Containers & Iteration', /__(get|set|del)item__|__len__|__contains__|__iter__|__next__|__reversed__|slice|sequence|container|generator|iterat|stopiteration/i],
  ['Operators', /__(add|radd|iadd|sub|rsub|mul|rmul|truediv|floordiv|mod|pow|matmul|neg|pos|abs|invert|lt|le|gt|ge|eq|ne)__|operator|arithmetic|comparison|unary|reflected|in-place|notimplemented|total_ordering/i],
  ['Representation', /__str__|__repr__|__format__|represent/i],
  ['Duck Typing & Polymorphism', /duck|polymorph|protocol|interface/i],
];
const TOPIC_FALLBACK = 'Classes & Instances';

export function topicOf(question: Pick<HallQuestion, 'concepts'>): string {
  const hay = (question.concepts ?? []).join(' | ');
  return TOPIC_RULES.find(([, pattern]) => pattern.test(hay))?.[0] ?? TOPIC_FALLBACK;
}

type Topical = HallQuestion & { topic: string };

/** Round-robin across topics, each topic's questions in a random order. */
function spread(pool: Topical[], want: number, random: Random): Topical[] {
  const buckets = new Map<string, Topical[]>();
  for (const q of pool) {
    if (!buckets.has(q.topic)) buckets.set(q.topic, []);
    buckets.get(q.topic)!.push(q);
  }
  const lists = shuffle([...buckets.values()], random);
  lists.forEach((list) => shuffle(list, random));
  const out: Topical[] = [];
  for (let round = 0; out.length < want; round += 1) {
    let took = false;
    for (const list of lists) {
      if (out.length >= want) break;
      if (list.length > round) {
        out.push(list[round]);
        took = true;
      }
    }
    if (!took) break;
  }
  return out;
}

/** Picks a paper's question ids, easy to hard. */
export function drawPaper(bank: Topical[], random: Random, size = PAPER_SIZE): number[] {
  const byId = [...bank].sort((a, b) => a.id - b.id);
  const chosen: Topical[] = [];
  const taken = new Set<number>();
  for (const [band, want] of BAND_TARGETS) {
    const pool = byId.filter((q) => q.difficulty === band && !taken.has(q.id));
    for (const q of spread(pool, want, random)) {
      chosen.push(q);
      taken.add(q.id);
    }
  }
  if (chosen.length < size) {
    const rest = shuffle(byId.filter((q) => !taken.has(q.id)), random);
    for (const q of rest) {
      if (chosen.length >= size) break;
      chosen.push(q);
      taken.add(q.id);
    }
  }
  return chosen.sort((a, b) => rank(a.difficulty) - rank(b.difficulty)).map((q) => q.id);
}

interface StoredPaper {
  id: number;
  seed: number;
  question_ids: number[];
  created_at: string;
  completed_at: string | null;
  is_active: boolean;
}

interface StoredAnswer {
  paper_id: number;
  question_id: number;
  choice_index: number;
  is_correct: boolean;
  answered_at: string;
  elapsed_ms: number | null;
}

interface StoredReveal {
  paper_id: number;
  question_id: number;
  revealed_at: string;
}

interface HallStore {
  version: 1;
  next_paper: number;
  papers: StoredPaper[];
  answers: StoredAnswer[];
  reveals: StoredReveal[];
}

export const HALL_STORE_KEY = 'os-academy:exam-hall:v1';

export function createExamHall(deps: HallDeps) {
  let bankPromise: Promise<Map<number, Topical>> | null = null;
  const iso = () => new Date(deps.now()).toISOString();

  function bank(): Promise<Map<number, Topical>> {
    bankPromise ??= deps.loadBank().then((questions) => new Map(
      questions.map((q) => [q.id, { ...q, topic: topicOf(q) }]),
    ));
    return bankPromise;
  }

  function load(): HallStore {
    const raw = deps.read(HALL_STORE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as HallStore;
        if (parsed && parsed.version === 1 && Array.isArray(parsed.papers)) return parsed;
      } catch {
        /* unreadable: start afresh rather than fail */
      }
    }
    return { version: 1, next_paper: 1, papers: [], answers: [], reveals: [] };
  }

  function save(store: HallStore) {
    try {
      deps.write(HALL_STORE_KEY, JSON.stringify(store));
    } catch {
      throw new ExamError(0, STORAGE_REFUSED);
    }
  }

  function newPaperIn(store: HallStore, questions: Map<number, Topical>): StoredPaper {
    const seed = deps.seed() >>> 0;
    const paper: StoredPaper = {
      id: store.next_paper,
      seed,
      question_ids: drawPaper([...questions.values()], seededRandom(seed)),
      created_at: iso(),
      completed_at: null,
      is_active: true,
    };
    store.next_paper += 1;
    store.papers.push(paper);
    return paper;
  }

  /** The current paper, drawing one if there is none (or if the bank changed under it). */
  function activePaper(store: HallStore, questions: Map<number, Topical>): StoredPaper {
    const actives = store.papers
      .filter((p) => p.is_active)
      .sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id);
    let paper: StoredPaper | undefined = actives[0];
    actives.slice(1).forEach((extra) => { extra.is_active = false; });
    if (paper && !paper.question_ids.every((id) => questions.has(id))) {
      paper.is_active = false;
      paper = undefined;
    }
    if (!paper) {
      paper = newPaperIn(store, questions);
      save(store);
    }
    return paper;
  }

  const answersOf = (store: HallStore, paper: StoredPaper) =>
    new Map(store.answers.filter((a) => a.paper_id === paper.id).map((a) => [a.question_id, a]));
  const revealsOf = (store: HallStore, paper: StoredPaper) =>
    new Set(store.reveals.filter((r) => r.paper_id === paper.id).map((r) => r.question_id));
  const unaided = (answers: Map<number, StoredAnswer>, revealed: Set<number>) =>
    [...answers.values()].filter((a) => a.is_correct && !revealed.has(a.question_id)).length;

  function serialise(store: HallStore, paper: StoredPaper, questions: Map<number, Topical>) {
    const answers = answersOf(store, paper);
    const revealed = revealsOf(store, paper);
    const list = paper.question_ids.flatMap((id) => {
      const q = questions.get(id);
      if (!q) return [];
      const out: Record<string, unknown> = {
        id: q.id,
        title: q.title,
        difficulty: q.difficulty,
        concepts: q.concepts ?? [],
        description: q.description ?? '',
        code: q.code,
        question: q.question,
        type: q.type,
        codeOptions: Boolean(q.codeOptions),
        options: [...q.options],
        topic: q.topic,
        answer: null,
        explanation: null,
      };
      // An answered question carries its key, so a reload restores the
      // marked-up page; an unanswered one is shown without it.
      if (answers.has(id)) {
        out.answer = q.answer;
        out.explanation = q.explanation;
      }
      return [out];
    });
    return {
      paper_id: paper.id,
      code: paperCode(paper.seed),
      size: list.length,
      bank_size: questions.size,
      created_at: paper.created_at,
      completed_at: paper.completed_at,
      questions: list,
      answers: [...answers.values()]
        .sort((a, b) => a.question_id - b.question_id)
        .map((a) => ({ question_id: a.question_id, choice_index: a.choice_index, is_correct: a.is_correct })),
      revealed: [...revealed].sort((a, b) => a - b),
    };
  }

  /** Each question's latest answer, over every paper this browser has sat. */
  function lifetime(store: HallStore) {
    const latest = new Map<number, StoredAnswer>();
    [...store.answers]
      .sort((a, b) => a.answered_at.localeCompare(b.answered_at))
      .forEach((a) => latest.set(a.question_id, a));
    const revealed = new Set(store.reveals.map((r) => r.question_id));
    const correct = new Set([...latest.values()].filter((a) => a.is_correct).map((a) => a.question_id));
    const unaidedIds = [...correct].filter((id) => !revealed.has(id));
    return { latest, revealed, correct, unaided: unaidedIds.length };
  }

  return {
    async paper() {
      const questions = await bank();
      const store = load();
      return serialise(store, activePaper(store, questions), questions);
    },

    /** Sets the current paper aside and draws a different one. */
    async newPaper() {
      const questions = await bank();
      const store = load();
      for (const old of store.papers.filter((p) => p.is_active)) {
        old.is_active = false;
        old.completed_at ??= iso();
      }
      const paper = newPaperIn(store, questions);
      save(store);
      return serialise(store, paper, questions);
    },

    async answer(body: { question_id: number; choice_index: number; elapsed_ms?: number | null }) {
      const questions = await bank();
      const store = load();
      const paper = activePaper(store, questions);
      if (!paper.question_ids.includes(body.question_id)) {
        throw new ExamError(400, 'That question is not on your current paper.');
      }
      const question = questions.get(body.question_id);
      if (!question) throw new ExamError(404, 'Unknown question.');
      if (store.answers.some((a) => a.paper_id === paper.id && a.question_id === body.question_id)) {
        throw new ExamError(409, 'You have already answered this question on this paper.');
      }
      if (!Number.isInteger(body.choice_index) || body.choice_index < 0
        || body.choice_index >= question.options.length) {
        throw new ExamError(400, 'That option does not exist for this question.');
      }
      const isCorrect = body.choice_index === question.answer;
      store.answers.push({
        paper_id: paper.id,
        question_id: body.question_id,
        choice_index: body.choice_index,
        is_correct: isCorrect,
        answered_at: iso(),
        elapsed_ms: body.elapsed_ms ?? null,
      });
      const answers = answersOf(store, paper);
      const revealed = revealsOf(store, paper);
      if (answers.size >= paper.question_ids.length && !paper.completed_at) paper.completed_at = iso();
      save(store);
      return {
        question_id: body.question_id,
        is_correct: isCorrect,
        correct_index: question.answer,
        explanation: question.explanation,
        revealed: revealed.has(body.question_id),
        score: unaided(answers, revealed),
        answered: answers.size,
        size: paper.question_ids.length,
      };
    },

    /** Records that the program was run before answering. Costs the point; tells nothing. */
    async reveal(body: { question_id: number }) {
      const questions = await bank();
      const store = load();
      const paper = activePaper(store, questions);
      if (!paper.question_ids.includes(body.question_id)) {
        throw new ExamError(400, 'That question is not on your current paper.');
      }
      if (!store.reveals.some((r) => r.paper_id === paper.id && r.question_id === body.question_id)) {
        store.reveals.push({ paper_id: paper.id, question_id: body.question_id, revealed_at: iso() });
        save(store);
      }
      return { question_id: body.question_id, revealed: true };
    },

    async progress() {
      const questions = await bank();
      const store = load();
      const paper = activePaper(store, questions);
      const answers = answersOf(store, paper);
      const revealed = revealsOf(store, paper);
      const life = lifetime(store);

      const group = (key: (q: Topical) => string) => {
        const buckets = new Map<string, { solved: number; total: number }>();
        for (const q of [...questions.values()].sort((a, b) => a.id - b.id)) {
          const bucket = buckets.get(key(q)) ?? { solved: 0, total: 0 };
          bucket.total += 1;
          if (life.correct.has(q.id) && !life.revealed.has(q.id)) bucket.solved += 1;
          buckets.set(key(q), bucket);
        }
        return [...buckets].map(([topic, b]) => ({ topic, solved: b.solved, total: b.total }));
      };
      const ratio = (s: { solved: number; total: number }) => (s.total ? s.solved / s.total : 0);

      return {
        paper_code: paperCode(paper.seed),
        size: paper.question_ids.length,
        answered: answers.size,
        correct: [...answers.values()].filter((a) => a.is_correct).length,
        revealed: revealed.size,
        unaided: unaided(answers, revealed),
        lifetime_seen: life.latest.size,
        lifetime_correct: life.correct.size,
        lifetime_unaided: life.unaided,
        bank_size: questions.size,
        papers_sat: store.papers.length,
        by_topic: group((q) => q.topic).sort((a, b) => ratio(b) - ratio(a) || b.total - a.total),
        by_difficulty: group((q) => q.difficulty).sort((a, b) => rank(a.topic) - rank(b.topic)),
      };
    },

    /**
     * Headline figures for the dashboards. Read-only: unlike paper() it never
     * draws a paper, so opening a dashboard does not count as sitting one.
     */
    async summary() {
      const questions = await bank();
      const store = load();
      const current = store.papers
        .filter((p) => p.is_active)
        .sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id)[0];
      const life = lifetime(store);
      let paper = null;
      if (current) {
        const answers = answersOf(store, current);
        paper = {
          code: paperCode(current.seed),
          size: current.question_ids.length,
          answered: answers.size,
          unaided: unaided(answers, revealsOf(store, current)),
        };
      }
      return {
        bank_size: questions.size,
        papers_sat: store.papers.length,
        lifetime_seen: life.latest.size,
        lifetime_unaided: life.unaided,
        current: paper,
      };
    },
  };
}

export type ExamHall = ReturnType<typeof createExamHall>;
