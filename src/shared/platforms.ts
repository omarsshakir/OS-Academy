/**
 * The learning areas of OS Academy (technology, Turkish, English, Kurdish).
 *
 * One registry drives the header switcher, the mobile tab bar, the home page
 * cards, the footer and the profile — so a platform is described once.
 */

export type PlatformId = 'programming' | 'turkish' | 'kurdish' | 'english';
export type AreaId = PlatformId | 'home' | 'account';

export interface PlatformInfo {
  id: PlatformId;
  /** The learning area, as the academy names it. */
  name: string;
  /**
   * The site's public name, used in account, checkout and progress text. The
   * original product names (AIGoPath, TurkishPath…) stay internal.
   */
  brand: string;
  path: string;
  kicker: string;
  tagline: string;
  description: string;
  features: string[];
  cta: string;
  /** Every site needs a signed-in account enrolled in its course. */
  requiresAccount: boolean;
  /** The academy sign-in page in this site's colours, returning here. */
  loginPath: string;
  /** The administrators' accounts console, opened from this site. */
  accountsPath: string;
  /** Language of the platform's interface. */
  lang: string;
  dir: 'ltr' | 'rtl';
}

export const PLATFORMS: PlatformInfo[] = [
  {
    id: 'programming',
    name: 'Programming',
    brand: 'OS Academy Technology',
    path: '/programming',
    kicker: 'Programming',
    tagline: 'Python, AI, security and software engineering',
    description:
      'Learn Python programming, artificial intelligence, cybersecurity, data analysis, application and user-interface development — step through real code line by line, and run real Python in your browser in the debugging exercises and the Exam Hall.',
    features: ['Python', 'AI Tutor', 'Cyber Security', 'Data Analysis', 'Bug Bounty', 'Exam Hall'],
    cta: 'Explore Programming',
    requiresAccount: true,
    loginPath: '/programming/login',
    accountsPath: '/programming/accounts',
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
    requiresAccount: true,
    loginPath: '/turkish/login',
    accountsPath: '/turkish/accounts',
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
    requiresAccount: true,
    loginPath: '/english/login',
    accountsPath: '/english/accounts',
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
    requiresAccount: true,
    loginPath: '/kurdish/login',
    accountsPath: '/kurdish/accounts',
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
  return 'account';
}
