/**
 * The learning areas of OS Academy (technology, Turkish, English, Kurdish).
 *
 * One registry drives the header switcher, the mobile tab bar, the home page
 * cards, the footer and My Learning — so a platform is described once.
 */

import { HAS_TUTOR } from '@/shared/optionalServices';

export type PlatformId = 'programming' | 'turkish' | 'kurdish' | 'english';
/** 'academy' is every academy-wide page: courses, My Learning, settings… */
export type AreaId = PlatformId | 'home' | 'academy';

export interface PlatformInfo {
  id: PlatformId;
  /** The learning area, as the academy names it. */
  name: string;
  /**
   * The site's public name, used in progress and examination text. The
   * original product names (AIGoPath, TurkishPath…) stay internal.
   */
  brand: string;
  path: string;
  kicker: string;
  tagline: string;
  description: string;
  features: string[];
  cta: string;
  /** Language of the platform's interface. */
  lang: string;
  dir: 'ltr' | 'rtl';
}

export const PLATFORMS: PlatformInfo[] = [
  {
    id: 'programming',
    name: 'Technology',
    brand: 'OS Academy Technology',
    path: '/programming',
    kicker: 'Programming',
    tagline: 'Python, AI, security and software engineering',
    description:
      'Learn Python programming, artificial intelligence, cybersecurity, data analysis, application and user-interface development — step through real code line by line, and run real Python in your browser in the debugging exercises and the Exam Hall.',
    features: ['Python', ...(HAS_TUTOR ? ['AI Tutor'] : []), 'Cybersecurity', 'Data Analysis', 'Bug Bounty', 'Exam Hall'],
    cta: 'Explore Programming',
    lang: 'en',
    dir: 'ltr',
  },
  {
    id: 'turkish',
    name: 'Turkish',
    brand: 'OS Academy Turkish',
    path: '/turkish',
    kicker: 'Turkish',
    tagline: 'Türkçe öğren — A1 to C1+',
    description:
      'Learn Turkish from beginner to advanced levels through grammar, vocabulary, pronunciation, conversation, lessons and exercises — with Arabic and Kurdish Sorani support and spaced-repetition review.',
    features: ['A1 → C1+', 'Grammar', 'Vocabulary', 'Pronunciation', 'Spaced repetition', 'Arabic origins'],
    cta: 'Learn Turkish',
    lang: 'tr',
    dir: 'ltr',
  },
  {
    id: 'english',
    name: 'English',
    brand: 'OS Academy English',
    path: '/english',
    kicker: 'English',
    tagline: 'English from A1 to C1+',
    description:
      'Learn English from your first words to fluent, precise writing and speech — grammar built level by level, vocabulary with pronunciation, reading, listening and speaking practice, and spaced-repetition review that keeps it.',
    features: ['A1 → C1+', 'Grammar', 'Vocabulary', 'Pronunciation', 'Reading', 'Spaced repetition'],
    cta: 'Learn English',
    lang: 'en',
    dir: 'ltr',
  },
  {
    id: 'kurdish',
    name: 'Kurdish',
    brand: 'OS Academy Kurdish',
    path: '/kurdish',
    kicker: 'Kurdish',
    tagline: 'Sorani Kurdish for Arabic speakers',
    description:
      'Learn Kurdish through structured sections for the alphabet, vocabulary, grammar, numbers and listening — with pronunciation audio, interactive exercises and games.',
    features: ['Alphabet', 'Vocabulary', 'Grammar', 'Numbers', 'Listening', 'Exercises'],
    cta: 'Learn Kurdish',
    lang: 'ar',
    dir: 'rtl',
  },
];

export const PLATFORM_BY_ID: Record<PlatformId, PlatformInfo> = Object.fromEntries(
  PLATFORMS.map((platform) => [platform.id, platform]),
) as Record<PlatformId, PlatformInfo>;

/** Which area of the academy a URL belongs to. */
export function areaFromPath(pathname: string): AreaId {
  for (const platform of PLATFORMS) {
    if (pathname === platform.path || pathname.startsWith(`${platform.path}/`)) return platform.id;
  }
  if (pathname === '/' || pathname === '') return 'home';
  return 'academy';
}
