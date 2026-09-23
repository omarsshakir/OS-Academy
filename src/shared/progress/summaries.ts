import { useEffect, useMemo } from 'react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { PLATFORM_BY_ID, type PlatformId } from '@/shared/platforms';
import { formatNumber, percent, streakFromDays } from '@/shared/utilities/format';
import { readJson } from '@/shared/utilities/storage';
import {
  PROGRAMMING_CATALOG, PROGRAMMING_CATEGORIES, PROGRAMMING_CATEGORY_BY_ID, categoryLevelIds,
  categoryOfLevel, courseOfCategory, type ProgrammingCategoryId,
} from '@/AIGoPath/catalog';
import { AVAILABLE } from '@/shared/courses/catalog';
import kurdishCatalog from '@/generated/kurdish-catalog.json';
import turkishCatalog from '@/generated/turkish-catalog.json';
import englishCatalog from '@/generated/english-catalog.json';
import { lastVisit } from './activity';
import { useStorageVersion } from './useStorageVersion';

/**
 * Each platform's progress, read from the data that platform itself saved.
 *
 * Nothing here is estimated. Where a figure cannot be known without work
 * (TurkishPath's weighted level progress before the Turkish platform has
 * published it), the summary says so with `percent: null` and the value is
 * computed in the background.
 */

export interface SummaryStat {
  label: string;
  value: string;
}

export interface PlatformSummary {
  platform: PlatformId;
  /** True once there is any saved learning in the platform. */
  started: boolean;
  /** 0-100, or null while it is being calculated. */
  percent: number | null;
  /** What the percentage counts, e.g. "12 of 916 levels completed". */
  percentLabel: string;
  stats: SummaryStat[];
  next: { title: string; href: string; hint: string } | null;
  continueTo: { title: string; href: string; at: number } | null;
  /** Consecutive study days in this platform (where it tracks them). */
  streak: number | null;
  /** Items waiting for review (TurkishPath's spaced repetition). */
  due: number;
}

/* ------------------------------------------------------------------------ */
/* Programming                                                               */
/* ------------------------------------------------------------------------ */

export interface ProgrammingProgress {
  currentLevelId?: number;
  completedLessons?: number[];
  exploredChallenges?: string[];
  unlockedByCategory?: Record<string, number>;
  predictionAttempts?: number;
  correctPredictions?: number;
}

/** AIGoPath's badge ladder, unchanged. */
export const PROGRAMMING_BADGES = [
  { name: 'Syntax Starter', icon: '🌱', lessons: 1 },
  { name: 'Loop Explorer', icon: '🔄', lessons: 5 },
  { name: 'Function Builder', icon: '⚙️', lessons: 10 },
  { name: 'Algorithm Explorer', icon: '🗺️', lessons: 20 },
  { name: 'Advanced Thinker', icon: '🧠', lessons: 40 },
  { name: 'Python Pro', icon: '🐍', lessons: 60 },
  { name: 'Challenge Seeker', icon: '🎯', challenges: 3 },
] as const;

export function readProgrammingProgress(): ProgrammingProgress {
  return readJson<ProgrammingProgress>('algopath-progress-v1', {});
}

/**
 * One technology course's own progress: the levels of its track that are
 * completed. The technology courses share one learning environment, and each
 * course is one track of it — the track its entry path opens
 * (/programming/<track>). Null for a path that is not a track.
 */
export function technologyCourseProgress(entryPath: string | undefined): {
  completed: number; total: number; percent: number;
} | null {
  const track = entryPath?.split('/')[2];
  if (!track || !(track in PROGRAMMING_CATEGORY_BY_ID)) return null;
  const ids = categoryLevelIds(track as keyof typeof PROGRAMMING_CATALOG.categories);
  if (ids.length === 0) return null;
  const done = new Set(readProgrammingProgress().completedLessons ?? []);
  const completed = ids.filter((id) => done.has(id)).length;
  return { completed, total: ids.length, percent: percent(completed, ids.length) };
}

/**
 * The course a learner-facing path belongs to, named.
 *
 * Six separate courses live under /programming, so "Programming" is not an
 * answer a learner can use: a lesson they left off in belongs to
 * Cybersecurity or to Data Analysis. Outside a course — the reference
 * libraries, Bug Bounty, the Exam Hall — the learning area is the answer.
 */
export function courseNameOfPath(href: string, platform: PlatformId): string {
  if (platform === 'programming') {
    const segment = href.replace(/^\/programming\/?/, '').split('/')[0] ?? '';
    const course = courseOfCategory(segment as ProgrammingCategoryId);
    if (course) return course.title;
    return PLATFORM_BY_ID[platform].name;
  }
  // A language area holds one course, and the catalogue's name for it is the
  // one My Learning shows on its card ("Learn Turkish", not "Turkish").
  const course = AVAILABLE.find((row) => row.site === platform);
  return course?.title ?? PLATFORM_BY_ID[platform].name;
}

export function programmingSummary(): PlatformSummary {
  const progress = readProgrammingProgress();
  const allIds = new Set(Object.values(PROGRAMMING_CATALOG.categories).flat());
  const completed = new Set((progress.completedLessons ?? []).filter((id) => allIds.has(id)));
  const explored = progress.exploredChallenges?.length ?? 0;
  const solved = readJson<{ solved?: number[] }>('algopath-bugbounty-v1', {}).solved?.length ?? 0;
  const total = PROGRAMMING_CATALOG.levels;
  const xp = completed.size * 180 + explored * 35;

  let next: PlatformSummary['next'] = null;
  const current = progress.currentLevelId ? categoryOfLevel(progress.currentLevelId) : undefined;
  const candidates = current
    ? [current, ...PROGRAMMING_CATEGORIES.map((c) => c.id).filter((id) => id !== current)]
    : PROGRAMMING_CATEGORIES.map((c) => c.id);
  for (const category of candidates) {
    const ids = categoryLevelIds(category);
    const index = ids.findIndex((id) => !completed.has(id));
    if (index === -1) continue;
    const meta = PROGRAMMING_CATEGORY_BY_ID[category];
    next = {
      title: `${meta.title} · Level ${index + 1}`,
      href: `/programming/${category}`,
      hint: index === 0 ? 'Start the track' : `${index} of ${ids.length} levels done`,
    };
    break;
  }

  const visit = lastVisit('programming');
  return {
    platform: 'programming',
    started: completed.size > 0 || explored > 0 || solved > 0,
    percent: percent(completed.size, total),
    percentLabel: `${formatNumber(completed.size)} of ${formatNumber(total)} levels completed`,
    stats: [
      { label: 'XP earned', value: formatNumber(xp) },
      { label: 'Levels completed', value: formatNumber(completed.size) },
      { label: 'Bounties collected', value: `${solved} / ${PROGRAMMING_CATALOG.bugBounty.length}` },
      {
        label: 'Badges',
        value: String(PROGRAMMING_BADGES.filter((badge) => (
          'lessons' in badge ? completed.size >= badge.lessons : explored >= badge.challenges
        )).length),
      },
    ],
    next,
    continueTo: visit ? { title: visit.title, href: visit.path, at: visit.at } : null,
    streak: null,
    due: 0,
  };
}

/* ------------------------------------------------------------------------ */
/* Turkish                                                                   */
/* ------------------------------------------------------------------------ */

interface TurkishStoredProgress {
  revision?: number;
  lastLessonId?: string | null;
  completedLessons?: string[];
  learnedWords?: string[];
  activeDays?: string[];
  reviews?: Record<string, { due: string }>;
  attempts?: { correct: number; total: number };
}

interface TurkishStoredSummary {
  source: string;
  overall: number;
  nextLesson: { id: string; title: string } | null;
  currentLevel: string;
  lessons: { done: number; total: number };
  words: { done: number; total: number };
}

const TURKISH_PROGRESS_KEY = 'turkishpath:v1:progress';
const TURKISH_SUMMARY_KEY = 'turkishpath:v1:os-summary';

function turkishStored() {
  const progress = readJson<TurkishStoredProgress | null>(TURKISH_PROGRESS_KEY, null);
  const summary = readJson<TurkishStoredSummary | null>(TURKISH_SUMMARY_KEY, null);
  const source = progress ? `${progress.revision ?? 0}:${progress.lastLessonId ?? ''}` : '';
  return { progress, summary, fresh: !!summary && summary.source === source };
}

export function turkishSummary(): PlatformSummary & { needsRefresh: boolean } {
  const { progress, summary, fresh } = turkishStored();
  const now = Date.now();
  const due = Object.values(progress?.reviews ?? {})
    .filter((card) => new Date(card.due).getTime() <= now).length;
  const completed = progress?.completedLessons?.length ?? 0;
  const learned = progress?.learnedWords?.length ?? 0;
  const counts = turkishCatalog.counts;
  const started = !!progress && (completed > 0 || learned > 0 || (progress.attempts?.total ?? 0) > 0);
  const level = turkishCatalog.levels.find((l) => l.id === summary?.currentLevel);
  const visit = lastVisit('turkish');

  return {
    platform: 'turkish',
    started,
    percent: !started ? 0 : fresh && summary ? summary.overall : null,
    percentLabel: level ? `Working in ${level.code} · ${level.name}` : 'Across A1 → C1+',
    stats: [
      { label: 'Lessons completed', value: `${completed} / ${counts.lessons}` },
      { label: 'Words learned', value: formatNumber(learned) },
      { label: 'Reviews due', value: String(due) },
      { label: 'Study streak', value: `${streakFromDays(progress?.activeDays ?? [])} d` },
    ],
    next: summary?.nextLesson
      ? { title: summary.nextLesson.title, href: `/turkish/lesson/${summary.nextLesson.id}`, hint: level ? `${level.code} lesson` : 'Next lesson' }
      : (!started ? { title: 'Start with the Turkish alphabet', href: '/turkish/alphabet', hint: 'A1' } : null),
    continueTo: visit ? { title: visit.title, href: visit.path, at: visit.at } : null,
    streak: streakFromDays(progress?.activeDays ?? []),
    due,
    needsRefresh: started && !fresh,
  };
}

/* ------------------------------------------------------------------------ */
/* English                                                                   */
/* ------------------------------------------------------------------------ */

interface EnglishStoredProgress {
  completedLessons?: string[];
  learnedWords?: string[];
  cards?: Record<string, { due: string; interval: number }>;
  attempts?: { total: number; correct: number };
  activeDays?: string[];
}

/**
 * EnglishPath keeps everything in one record, and its level lesson ids are
 * public in the catalog — so the whole summary can be worked out here without
 * loading the course itself, which only its signed-in learners are served.
 */
export function englishSummary(): PlatformSummary {
  const stored = readJson<EnglishStoredProgress>('englishpath:v1:progress', {});
  const completed = stored.completedLessons ?? [];
  const learned = stored.learnedWords ?? [];
  const now = Date.now();
  const due = Object.values(stored.cards ?? {})
    .filter((card) => new Date(card.due).getTime() <= now).length;

  const counts = englishCatalog.counts;
  const lessonShare = counts.lessons ? completed.length / counts.lessons : 0;
  const wordShare = counts.words ? learned.length / counts.words : 0;
  const started = completed.length > 0 || learned.length > 0 || (stored.attempts?.total ?? 0) > 0;

  // The first unfinished lesson, named by its level and position — the titles
  // themselves live in the gated chunk.
  let next: { level: string; order: number } | null = null;
  for (const level of englishCatalog.levels) {
    const index = level.lessons.findIndex((id) => !completed.includes(id));
    if (index >= 0) {
      next = { level: level.code, order: index + 1 };
      break;
    }
  }
  const visit = lastVisit('english');
  const streak = streakFromDays(stored.activeDays ?? []);

  return {
    platform: 'english',
    started,
    percent: Math.round((lessonShare * 0.6 + wordShare * 0.4) * 100),
    percentLabel: next ? `Working in ${next.level}` : 'Across A1 → C1+',
    stats: [
      { label: 'Lessons finished', value: `${completed.length} / ${counts.lessons}` },
      { label: 'Words known', value: formatNumber(learned.length) },
      { label: 'Reviews due', value: String(due) },
      { label: 'Study streak', value: `${streak} d` },
    ],
    next: next
      ? {
        title: started ? `Lesson ${next.order} of ${next.level}` : 'Start with A1, lesson 1',
        href: '/english/levels',
        hint: `${next.level} · ${counts.lessons} lessons in the course`,
      }
      : null,
    continueTo: visit ? { title: visit.title, href: visit.path, at: visit.at } : null,
    streak,
    due,
  };
}

/* ------------------------------------------------------------------------ */
/* Kurdish                                                                   */
/* ------------------------------------------------------------------------ */

type ExerciseStats = Record<string, { attempts: number; correct: number; lastResult?: boolean }>;

export function kurdishSummary(): PlatformSummary {
  const stats = readJson<ExerciseStats>('skk:v1:exerciseStats', {});
  const favorites = readJson<string[]>('skk:v1:favoriteWordIds', []).length;
  const difficult = readJson<string[]>('skk:v1:difficultWordIds', []).length;
  const streak = readJson<{ current: number; best: number }>('skk:v1:streak', { current: 0, best: 0 });

  const topics = kurdishCatalog.topics;
  const mastered = (id: string) => (stats[id]?.correct ?? 0) > 0;
  const allIds = topics.flatMap((topic) => topic.exercises);
  const done = allIds.filter(mastered).length;
  const attempts = Object.values(stats).reduce((sum, s) => sum + (s.attempts ?? 0), 0);
  const correct = Object.values(stats).reduce((sum, s) => sum + (s.correct ?? 0), 0);

  const nextTopic = topics.find((topic) => topic.exercises.some((id) => !mastered(id)));
  const visit = lastVisit('kurdish');

  return {
    platform: 'kurdish',
    started: attempts > 0 || favorites > 0 || difficult > 0,
    percent: percent(done, allIds.length),
    percentLabel: `${done} of ${allIds.length} exercises answered correctly`,
    stats: [
      { label: 'Exercises answered', value: formatNumber(attempts) },
      { label: 'Accuracy', value: attempts ? `${percent(correct, attempts)}%` : '—' },
      { label: 'Favourite words', value: String(favorites) },
      { label: 'Best answer streak', value: String(streak.best ?? 0) },
    ],
    next: nextTopic
      ? {
        title: nextTopic.title,
        href: nextTopic.path,
        hint: `${nextTopic.exercises.filter(mastered).length} of ${nextTopic.exercises.length} exercises`,
      }
      : null,
    continueTo: visit ? { title: visit.title, href: visit.path, at: visit.at } : null,
    streak: null,
    due: 0,
  };
}

/* ------------------------------------------------------------------------ */

export interface AcademySummaries {
  programming: PlatformSummary;
  turkish: PlatformSummary;
  kurdish: PlatformSummary;
  english: PlatformSummary;
  /** Mean of the platforms that report a figure. */
  overall: number | null;
}

/** The mean progress of the given sites, or null while one of them is still being calculated. */
export function overallProgress(summaries: AcademySummaries, platforms: PlatformId[]): number | null {
  if (platforms.length === 0) return null;
  const figures = platforms.map((platform) => summaries[platform].percent);
  if (figures.some((value) => value === null)) return null;
  return Math.round((figures as number[]).reduce((sum, value) => sum + value, 0) / figures.length);
}

/**
 * Live summaries of every learning area, read from this browser's saved progress.
 * Re-reads whenever progress changes, and — while signed in to TurkishPath,
 * whose code is only served to its signed-in learners — quietly brings a
 * stale Turkish summary up to date in the background.
 */
export function usePlatformSummaries(): AcademySummaries {
  const version = useStorageVersion();

  const summaries = useMemo(() => {
    void version;
    const programming = programmingSummary();
    const turkish = turkishSummary();
    const kurdish = kurdishSummary();
    const english = englishSummary();
    const figures = [programming.percent, turkish.percent, kurdish.percent, english.percent];
    const known = figures.filter((value): value is number => value !== null);
    return {
      programming,
      turkish,
      kurdish,
      english,
      overall: known.length === figures.length
        ? Math.round(known.reduce((sum, value) => sum + value, 0) / known.length)
        : null,
    };
  }, [version]);

  const turkishSignedIn = useSiteAuth('turkish').status === 'authenticated';
  const needsRefresh = summaries.turkish.needsRefresh && turkishSignedIn;
  useEffect(() => {
    if (!needsRefresh) return undefined;
    let cancelled = false;
    const run = () => {
      void import('@/TurkishPath/lib/summary').then((module) => {
        if (!cancelled) module.refreshTurkishSummaryFromStorage();
      });
    };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const handle = idle ? idle(run) : window.setTimeout(run, 400);
    return () => {
      cancelled = true;
      if (!idle) window.clearTimeout(handle);
    };
  }, [needsRefresh]);

  return summaries;
}
