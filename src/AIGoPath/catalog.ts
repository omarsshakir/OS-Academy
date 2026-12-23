import catalog from '@/generated/programming-catalog.json';

/**
 * The Programming platform's structure: AIGoPath's learning tracks, its three
 * reference libraries and its practice areas. Public metadata only — the
 * lessons themselves load with the private Programming bundle.
 *
 * Tracks come in two modes, and they are not interchangeable:
 *
 *   curriculum  a sequence. Each lesson builds on the one before it, so the
 *               track opens one lesson at a time and the order is the course.
 *   clarity     a concept library. Every level is a self-contained example of
 *               exactly one idea, so none of them is locked behind any other
 *               and a learner can open any concept directly. The canonical
 *               list of these lives in data/lesson-order.js (CLARITY_TRACKS),
 *               which is what the lesson engine and the generator both read.
 *
 * Both modes cover the same subjects. A learner working through Artificial
 * Intelligence and a learner who just needs "what is recall, exactly?" are
 * doing different things, and merging the two into one lesson list would
 * serve neither.
 */

export type ProgrammingCategoryId =
  | 'python-basics' | 'applications' | 'user-interface' | 'artificial-intelligence'
  | 'cyber-security' | 'data-analysis' | 'concept-fusion' | 'concept-clarity'
  | 'ai-clarity' | 'security-clarity' | 'data-clarity' | 'apps-clarity' | 'ui-clarity';

export type ProgrammingMode = 'curriculum' | 'clarity';

export interface ProgrammingCategory {
  id: ProgrammingCategoryId;
  title: string;
  image: string;
  emoji: string;
  /** Page theme (matches the category's own accent palette). */
  description: string;
  cta: string;
  /** How this track is learned — see the note above. Curriculum unless stated. */
  mode?: ProgrammingMode;
  /** For a clarity track, the curriculum track whose subject it explains. */
  explains?: ProgrammingCategoryId;
  /**
   * A track that is part of another course rather than a course of its own.
   * Concept Fusion is a second way through the Python syllabus, so it belongs
   * inside Python Programming Basics and is never offered as a seventh course.
   */
  partOf?: ProgrammingCategoryId;
}

export const PROGRAMMING_CATEGORIES: ProgrammingCategory[] = [
  {
    id: 'python-basics',
    title: 'Python Programming Basics',
    image: 'python.png',
    emoji: '🐍',
    description:
      'Start from the very first building blocks of Python. Master variables, loops, functions, data structures, file I/O, error handling, and core algorithms.',
    cta: 'Start Learning',
  },
  {
    id: 'applications',
    title: 'Application Development',
    image: 'application.png',
    emoji: '⚙️',
    description:
      'Build real Python applications using modules, file systems, REST APIs, databases, and proper project structure.',
    cta: 'Start Learning',
  },
  {
    id: 'user-interface',
    title: 'User Interface Development',
    image: 'ui.png',
    emoji: '🎨',
    description:
      'Create interactive user interfaces with forms, dashboards, visual layouts, and dynamic experiences.',
    cta: 'Start Learning',
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    image: 'ai.png',
    emoji: '🤖',
    description:
      'Explore NumPy, Pandas, data visualization, machine learning models, neural network fundamentals, and real AI project development.',
    cta: 'Start Learning',
  },
  {
    id: 'cyber-security',
    title: 'Cybersecurity',
    image: 'cyber-security.png',
    emoji: '🔐',
    description:
      'Master ethical hacking in Python — cryptography, ciphers, password security, network scanning, file integrity checking, and web vulnerability awareness.',
    cta: 'Start Learning',
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    image: 'data-analysis.png',
    emoji: '📊',
    description:
      'Advanced, professional analytics with pandas and NumPy — cleaning, reshaping, statistical testing, time-series forecasting, and automated reporting.',
    cta: 'Start Learning',
  },
  {
    id: 'concept-fusion',
    title: 'Concept Fusion',
    image: 'Concept.png',
    emoji: '🧬',
    description:
      'Restore ECHO Station, dark for eleven years: every level fuses one new Python concept into the same continuously evolving program.',
    cta: 'Start Fusing',
    partOf: 'python-basics',
  },
  {
    id: 'concept-clarity',
    title: 'Concept Clarity — Python Programming Basics',
    image: 'clean-code.png',
    emoji: '💠',
    description:
      'The same concepts as Concept Fusion, taught the opposite way — one short, self-contained example per level.',
    cta: 'Open a Concept',
    mode: 'clarity',
    explains: 'python-basics',
  },
  {
    id: 'ai-clarity',
    title: 'Concept Clarity — Artificial Intelligence',
    image: 'ai.png',
    emoji: '💠',
    description:
      'Every idea the AI course relies on, one at a time: dataset, feature, loss, overfitting, precision and recall, embeddings, context windows, drift.',
    cta: 'Open a Concept',
    mode: 'clarity',
    explains: 'artificial-intelligence',
  },
  {
    id: 'security-clarity',
    title: 'Concept Clarity — Cybersecurity',
    image: 'cyber-security.png',
    emoji: '💠',
    description:
      'The security vocabulary on its own terms: hashing versus encryption, salts, entropy, timing-safe comparison, authentication versus authorisation, injection, least privilege.',
    cta: 'Open a Concept',
    mode: 'clarity',
    explains: 'cyber-security',
  },
  {
    id: 'data-clarity',
    title: 'Concept Clarity — Data Analysis',
    image: 'data-analysis.png',
    emoji: '💠',
    description:
      'One idea per example across the data vocabulary: tidy data, joins, aggregation, mean against median, sampling, correlation, confidence, seasonality.',
    cta: 'Open a Concept',
    mode: 'clarity',
    explains: 'data-analysis',
  },
  {
    id: 'apps-clarity',
    title: 'Concept Clarity — Application Development',
    image: 'application.png',
    emoji: '💠',
    description:
      'What application development is actually made of: modules, dependencies, configuration, HTTP verbs, status codes, schemas, transactions, migrations, logging, tests.',
    cta: 'Open a Concept',
    mode: 'clarity',
    explains: 'applications',
  },
  {
    id: 'ui-clarity',
    title: 'Concept Clarity — User Interface Development',
    image: 'ui.png',
    emoji: '💠',
    description:
      'Interface ideas in isolation: state, events, rendering, layout, validation, focus order, contrast, empty states, debouncing, optimistic updates.',
    cta: 'Open a Concept',
    mode: 'clarity',
    explains: 'user-interface',
  },
];

/** True when a track is a concept library rather than a sequence of lessons. */
export const isClarityCategory = (id: ProgrammingCategoryId): boolean =>
  PROGRAMMING_CATEGORY_BY_ID[id]?.mode === 'clarity';

/** The progressive tracks, in the order the platform presents them. */
export const CURRICULUM_CATEGORIES = PROGRAMMING_CATEGORIES.filter((c) => c.mode !== 'clarity');

/** The concept libraries, in the same order. */
export const CLARITY_CATEGORIES = PROGRAMMING_CATEGORIES.filter((c) => c.mode === 'clarity');

/**
 * The standalone courses a learner works through — Python, Artificial
 * Intelligence, Cybersecurity, Data Analysis, Application Development, User
 * Interface Development. Every one is open to every visitor.
 *
 * They share one learning environment, but each one has its own curriculum,
 * its own Concept Clarity, its own progress and its own navigation, and none
 * of them is a section of the others.
 */
export const COURSE_CATEGORIES = CURRICULUM_CATEGORIES.filter((c) => !c.partOf);

/** The concept library that explains a course's subject, if there is one. */
export const clarityCompanion = (
  id: ProgrammingCategoryId,
): ProgrammingCategory | undefined => CLARITY_CATEGORIES.find((c) => c.explains === id);

/** The extra curriculum tracks that belong to a course (Python has Concept Fusion). */
export const courseParts = (id: ProgrammingCategoryId): ProgrammingCategory[] =>
  CURRICULUM_CATEGORIES.filter((c) => c.partOf === id);

/**
 * The standalone course a track belongs to: itself, the course its concept
 * library explains, or the course it is a part of.
 */
export function courseOfCategory(
  id: ProgrammingCategoryId | undefined,
): ProgrammingCategory | undefined {
  const category = id ? PROGRAMMING_CATEGORY_BY_ID[id] : undefined;
  if (!category) return undefined;
  const parent = category.explains ?? category.partOf;
  return parent ? PROGRAMMING_CATEGORY_BY_ID[parent] ?? category : category;
}

/** Every track a course is made of: its curriculum, its parts, its concept library. */
export function courseTrackIds(id: ProgrammingCategoryId): ProgrammingCategoryId[] {
  const clarity = clarityCompanion(id);
  return [id, ...courseParts(id).map((part) => part.id), ...(clarity ? [clarity.id] : [])];
}

export const PROGRAMMING_CATEGORY_BY_ID = Object.fromEntries(
  PROGRAMMING_CATEGORIES.map((category) => [category.id, category]),
) as Record<ProgrammingCategoryId, ProgrammingCategory>;

export const PROGRAMMING_REFERENCES = [
  { id: 'fundamentals', title: 'Python Fundamentals', image: 'python.png', path: '/programming/fundamentals', noun: 'concepts' },
  { id: 'objects', title: 'Objects & Data Model', image: 'syntax.png', path: '/programming/objects', noun: 'concepts' },
  { id: 'libraries', title: 'Python Libraries', image: 'Library.png', path: '/programming/libraries', noun: 'libraries' },
] as const;

export const PROGRAMMING_CATALOG = catalog as {
  levels: number;
  categories: Record<ProgrammingCategoryId, number[]>;
  references: { fundamentals: number; objects: number; libraries: number };
  bugBounty: number[];
};

/** A track's level ids in lesson order, the order AIGoPath recommends them (the generator lists them that way). */
export function categoryLevelIds(category: ProgrammingCategoryId): number[] {
  return [...(PROGRAMMING_CATALOG.categories[category] ?? [])];
}

export function categoryOfLevel(levelId: number): ProgrammingCategoryId | undefined {
  return (Object.keys(PROGRAMMING_CATALOG.categories) as ProgrammingCategoryId[])
    .find((id) => PROGRAMMING_CATALOG.categories[id].includes(levelId));
}

/** URL of a Programming image in public/course-files/programming/images. */
export function programmingAsset(name: string): string {
  return `${import.meta.env.BASE_URL}course-files/programming/images/${name}`;
}
