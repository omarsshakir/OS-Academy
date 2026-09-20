import catalog from '@/generated/programming-catalog.json';

/**
 * The Programming platform's structure: AIGoPath's eight learning tracks, its
 * three reference libraries and its practice areas. Public metadata only —
 * the lessons themselves load with the private Programming bundle.
 */

export type ProgrammingCategoryId =
  | 'python-basics' | 'applications' | 'user-interface' | 'artificial-intelligence'
  | 'cyber-security' | 'data-analysis' | 'concept-fusion' | 'concept-clarity';

export interface ProgrammingCategory {
  id: ProgrammingCategoryId;
  title: string;
  image: string;
  emoji: string;
  /** Page theme (matches the category's own accent palette). */
  description: string;
  cta: string;
}

export const PROGRAMMING_CATEGORIES: ProgrammingCategory[] = [
  {
    id: 'python-basics',
    title: 'Python Basics',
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
    title: 'User Interface',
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
    title: 'Cyber Security',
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
  },
  {
    id: 'concept-clarity',
    title: 'Concept Clarity',
    image: 'clean-code.png',
    emoji: '💠',
    description:
      'The same concepts as Concept Fusion, taught the opposite way — one short, self-contained example per level.',
    cta: 'Start Learning',
  },
];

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

/** A track's level ids in lesson order, the order AIGoPath unlocks them (the generator lists them that way). */
export function categoryLevelIds(category: ProgrammingCategoryId): number[] {
  return [...(PROGRAMMING_CATALOG.categories[category] ?? [])];
}

export function categoryOfLevel(levelId: number): ProgrammingCategoryId | undefined {
  return (Object.keys(PROGRAMMING_CATALOG.categories) as ProgrammingCategoryId[])
    .find((id) => PROGRAMMING_CATALOG.categories[id].includes(levelId));
}

/** URL of a Programming image in public/programming/images. */
export function programmingAsset(name: string): string {
  return `${import.meta.env.BASE_URL}programming/images/${name}`;
}
