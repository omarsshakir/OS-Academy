import type { PlatformId } from '@/shared/platforms';
import { streakFromDays } from '@/shared/utilities/format';
import { readJson } from '@/shared/utilities/storage';
import kurdishCatalog from '@/generated/kurdish-catalog.json';
import { readActiveDays } from './activity';
import { PROGRAMMING_BADGES, readProgrammingProgress } from './summaries';

/**
 * Achievements across the academy.
 *
 * Programming keeps AIGoPath's own badge ladder, names and thresholds.
 * Turkish and Kurdish achievements mark milestones those platforms already
 * track (levels started, words learned, answer streaks). Academy achievements
 * reward studying across platforms. Every one is derived from progress saved
 * in this browser.
 */

export interface Achievement {
  id: string;
  platform: PlatformId | 'academy';
  icon: string;
  title: string;
  description: string;
  earned: boolean;
}

const TURKISH_LEVELS: Array<[string, string]> = [
  ['a2', 'A2'], ['b1', 'B1'], ['b2', 'B2'], ['c1', 'C1'], ['c1plus', 'C1+'],
];

export function computeAchievements(): Achievement[] {
  const list: Achievement[] = [];

  /* ---- Programming ---- */
  const programming = readProgrammingProgress();
  const completed = programming.completedLessons?.length ?? 0;
  const explored = programming.exploredChallenges?.length ?? 0;
  for (const badge of PROGRAMMING_BADGES) {
    const earned = 'lessons' in badge ? completed >= badge.lessons : explored >= badge.challenges;
    list.push({
      id: `programming-${badge.name}`,
      platform: 'programming',
      icon: badge.icon,
      title: badge.name,
      description: 'lessons' in badge
        ? `Complete ${badge.lessons} lesson${badge.lessons === 1 ? '' : 's'}`
        : `Reveal ${badge.challenges} challenge hints`,
      earned,
    });
  }

  /* ---- Turkish ---- */
  const turkish = readJson<{
    completedLessons?: string[];
    learnedWords?: string[];
    activeDays?: string[];
  }>('turkishpath:v1:progress', {});
  // Every level is open, so a level counts once some of it is done. The
  // per-level figures come from the summary TurkishPath publishes.
  const turkishLevels = readJson<{ levels?: Record<string, number> }>('turkishpath:v1:os-summary', {}).levels ?? {};
  const words = turkish.learnedWords?.length ?? 0;
  list.push({
    id: 'turkish-first-lesson',
    platform: 'turkish',
    icon: '📘',
    title: 'İlk ders',
    description: 'Complete your first Turkish lesson',
    earned: (turkish.completedLessons?.length ?? 0) >= 1,
  });
  for (const [id, code] of TURKISH_LEVELS) {
    list.push({
      id: `turkish-level-${id}`,
      platform: 'turkish',
      icon: '🧭',
      title: `${code} started`,
      description: `Make progress in the ${code} level`,
      earned: (turkishLevels[id] ?? 0) > 0,
    });
  }
  list.push(
    { id: 'turkish-words-100', platform: 'turkish', icon: '🔤', title: '100 words', description: 'Learn 100 Turkish words', earned: words >= 100 },
    { id: 'turkish-words-500', platform: 'turkish', icon: '📚', title: '500 words', description: 'Learn 500 Turkish words', earned: words >= 500 },
    {
      id: 'turkish-streak-7',
      platform: 'turkish',
      icon: '🔥',
      title: 'Seven-day streak',
      description: 'Study Turkish seven days in a row',
      earned: streakFromDays(turkish.activeDays ?? []) >= 7,
    },
  );

  /* ---- Kurdish ---- */
  const stats = readJson<Record<string, { attempts: number; correct: number }>>('skk:v1:exerciseStats', {});
  const streak = readJson<{ best?: number }>('skk:v1:streak', {});
  const correctIds = new Set(Object.entries(stats).filter(([, s]) => s.correct > 0).map(([id]) => id));
  const topicMastered = kurdishCatalog.topics.some((topic) => (
    topic.section === 'grammar' && topic.exercises.length > 0 && topic.exercises.every((id) => correctIds.has(id))
  ));
  const listened = kurdishCatalog.topics
    .filter((topic) => topic.section === 'listening')
    .some((topic) => topic.exercises.some((id) => correctIds.has(id)));
  list.push(
    { id: 'kurdish-first', platform: 'kurdish', icon: '✅', title: 'First answer', description: 'Answer a Kurdish exercise correctly', earned: correctIds.size >= 1 },
    { id: 'kurdish-streak-10', platform: 'kurdish', icon: '⚡', title: 'Ten in a row', description: 'Answer ten Kurdish exercises correctly in a row', earned: (streak.best ?? 0) >= 10 },
    { id: 'kurdish-grammar-topic', platform: 'kurdish', icon: '🏅', title: 'Grammar topic mastered', description: 'Answer every exercise in a grammar topic correctly', earned: topicMastered },
    { id: 'kurdish-listening', platform: 'kurdish', icon: '🎧', title: 'Good listener', description: 'Complete a listening activity', earned: listened },
  );

  /* ---- English ---- */
  const english = readJson<{
    completedLessons?: string[];
    learnedWords?: string[];
    cards?: Record<string, { interval: number }>;
    activeDays?: string[];
  }>('englishpath:v1:progress', {});
  const englishWords = english.learnedWords?.length ?? 0;
  const settled = Object.values(english.cards ?? {}).filter((card) => (card.interval ?? 0) >= 21).length;
  list.push(
    {
      id: 'english-first-lesson',
      platform: 'english',
      icon: '🇬🇧',
      title: 'First English lesson',
      description: 'Finish your first English lesson',
      earned: (english.completedLessons?.length ?? 0) >= 1,
    },
    { id: 'english-words-100', platform: 'english', icon: '🔤', title: '100 English words', description: 'Know 100 English words', earned: englishWords >= 100 },
    { id: 'english-words-500', platform: 'english', icon: '📚', title: '500 English words', description: 'Know 500 English words', earned: englishWords >= 500 },
    { id: 'english-b1', platform: 'english', icon: '🎓', title: 'B1 started', description: 'Finish a lesson at the intermediate level', earned: (english.completedLessons ?? []).some((id) => id.startsWith('b1-')) },
    { id: 'english-settled-50', platform: 'english', icon: '🧠', title: 'Fifty words for good', description: 'Hold fifty English cards at three weeks or more', earned: settled >= 50 },
  );

  /* ---- Academy ---- */
  const days = readActiveDays();
  const platformsStudied = new Set(Object.values(days).flat());
  const allDays = new Set([
    ...Object.keys(days), ...(turkish.activeDays ?? []), ...(english.activeDays ?? []),
  ]);
  list.push(
    {
      id: 'academy-explorer',
      platform: 'academy',
      icon: '🌍',
      title: 'Explorer',
      description: 'Study in all four OS Academy platforms',
      earned: platformsStudied.size >= 4,
    },
    {
      id: 'academy-week',
      platform: 'academy',
      icon: '📅',
      title: 'A week of learning',
      description: 'Study on seven days in a row, on any platform',
      earned: streakFromDays(allDays) >= 7,
    },
  );

  return list;
}

/** Consecutive study days on any platform. */
export function academyStreak(): number {
  const turkishDays = readJson<{ activeDays?: string[] }>('turkishpath:v1:progress', {}).activeDays ?? [];
  const englishDays = readJson<{ activeDays?: string[] }>('englishpath:v1:progress', {}).activeDays ?? [];
  return streakFromDays([...Object.keys(readActiveDays()), ...turkishDays, ...englishDays]);
}
