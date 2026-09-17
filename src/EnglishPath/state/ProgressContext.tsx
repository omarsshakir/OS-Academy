import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from 'react';
import { LESSONS, LEVEL_IDS, WORDS, lessonsAt, type LevelId } from '@/EnglishPath/content';
import { createCard, deckStats, dueCards, review, type CardKind, type Grade, type ReviewCard } from '@/EnglishPath/lib/srs';
import { readJson, writeJson } from '@/shared/utilities/storage';
import { dayKey, streakFromDays } from '@/shared/utilities/format';
import type { Accent } from '@/EnglishPath/lib/speech';

/**
 * Everything EnglishPath remembers about a learner, in one record.
 *
 * It lives under englishpath:v1: in this browser, which is the namespace the
 * academy syncs to the learner's EnglishPath account. One record rather than a
 * dozen keys keeps a sync atomic: progress either arrives whole or not at all.
 */

export const PROGRESS_KEY = 'englishpath:v1:progress';
export const SETTINGS_KEY = 'englishpath:v1:settings';

export interface EnglishProgress {
  revision: number;
  completedLessons: string[];
  /** lesson id → best score. */
  scores: Record<string, { correct: number; total: number; at: string }>;
  learnedWords: string[];
  favourites: string[];
  difficult: string[];
  cards: Record<string, ReviewCard>;
  attempts: { total: number; correct: number };
  activeDays: string[];
  lastLessonId: string | null;
  unlocked: LevelId[];
}

export interface EnglishSettings {
  accent: Accent;
  rate: number;
  /** Show the Arabic translation beside English, or keep it hidden until asked. */
  showArabic: boolean;
  autoSpeak: boolean;
}

const EMPTY: EnglishProgress = {
  revision: 0,
  completedLessons: [],
  scores: {},
  learnedWords: [],
  favourites: [],
  difficult: [],
  cards: {},
  attempts: { total: 0, correct: 0 },
  activeDays: [],
  lastLessonId: null,
  unlocked: ['a1'],
};

const DEFAULT_SETTINGS: EnglishSettings = {
  accent: 'uk',
  rate: 1,
  showArabic: true,
  autoSpeak: false,
};

/** A level opens when three quarters of the level before it is done. */
export function unlockedLevels(completed: string[]): LevelId[] {
  const open: LevelId[] = ['a1'];
  for (let index = 0; index + 1 < LEVEL_IDS.length; index += 1) {
    const level = LEVEL_IDS[index];
    const lessons = lessonsAt(level);
    const done = lessons.filter((lesson) => completed.includes(lesson.id)).length;
    if (lessons.length > 0 && done / lessons.length >= 0.75) open.push(LEVEL_IDS[index + 1]);
    else break;
  }
  return open;
}

interface ProgressValue {
  progress: EnglishProgress;
  settings: EnglishSettings;
  /** Cards that are due now, oldest first. */
  due: ReviewCard[];
  stats: ReturnType<typeof deckStats>;
  streak: number;
  /** The level the learner is working in: the last one with an unfinished lesson. */
  currentLevel: LevelId;
  nextLessonId: string | null;
  isUnlocked: (level: LevelId) => boolean;
  completeLesson: (lessonId: string, correct: number, total: number, wordIds: string[]) => void;
  recordAnswer: (correct: boolean) => void;
  learnWord: (id: string, learned: boolean) => void;
  toggleFavourite: (id: string) => void;
  toggleDifficult: (id: string) => void;
  gradeCard: (id: string, kind: CardKind, grade: Grade) => void;
  addCards: (ids: string[], kind: CardKind) => void;
  updateSettings: (patch: Partial<EnglishSettings>) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressValue | null>(null);

const load = (): EnglishProgress => {
  const stored = readJson<Partial<EnglishProgress>>(PROGRESS_KEY, {});
  return { ...EMPTY, ...stored, attempts: { ...EMPTY.attempts, ...(stored.attempts ?? {}) } };
};

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<EnglishProgress>(load);
  const [settings, setSettings] = useState<EnglishSettings>(
    () => ({ ...DEFAULT_SETTINGS, ...readJson<Partial<EnglishSettings>>(SETTINGS_KEY, {}) }),
  );

  useEffect(() => {
    writeJson(PROGRESS_KEY, progress);
  }, [progress]);

  useEffect(() => {
    writeJson(SETTINGS_KEY, settings);
  }, [settings]);

  /** Every change bumps the revision and marks today as an active day. */
  const change = useCallback((apply: (current: EnglishProgress) => EnglishProgress) => {
    setProgress((current) => {
      const next = apply(current);
      const today = dayKey();
      return {
        ...next,
        revision: current.revision + 1,
        activeDays: next.activeDays.includes(today) ? next.activeDays : [...next.activeDays, today],
        unlocked: unlockedLevels(next.completedLessons),
      };
    });
  }, []);

  const addCards = useCallback((ids: string[], kind: CardKind) => {
    change((current) => {
      const cards = { ...current.cards };
      ids.forEach((id) => {
        if (!cards[`${kind}:${id}`]) cards[`${kind}:${id}`] = createCard(`${kind}:${id}`, kind);
      });
      return { ...current, cards };
    });
  }, [change]);

  const completeLesson = useCallback((lessonId: string, correct: number, total: number, wordIds: string[]) => {
    change((current) => {
      const cards = { ...current.cards };
      // Words the lesson taught enter the review deck, so they come back.
      wordIds.forEach((id) => {
        if (!cards[`word:${id}`]) cards[`word:${id}`] = createCard(`word:${id}`, 'word');
      });
      const best = current.scores[lessonId];
      return {
        ...current,
        completedLessons: current.completedLessons.includes(lessonId)
          ? current.completedLessons
          : [...current.completedLessons, lessonId],
        scores: {
          ...current.scores,
          [lessonId]: !best || correct >= best.correct
            ? { correct, total, at: new Date().toISOString() }
            : best,
        },
        learnedWords: [...new Set([...current.learnedWords, ...wordIds])],
        cards,
        lastLessonId: lessonId,
      };
    });
  }, [change]);

  const recordAnswer = useCallback((correct: boolean) => {
    change((current) => ({
      ...current,
      attempts: {
        total: current.attempts.total + 1,
        correct: current.attempts.correct + (correct ? 1 : 0),
      },
    }));
  }, [change]);

  const learnWord = useCallback((id: string, learned: boolean) => {
    change((current) => ({
      ...current,
      learnedWords: learned
        ? [...new Set([...current.learnedWords, id])]
        : current.learnedWords.filter((word) => word !== id),
      cards: learned && !current.cards[`word:${id}`]
        ? { ...current.cards, [`word:${id}`]: createCard(`word:${id}`, 'word') }
        : current.cards,
    }));
  }, [change]);

  const toggleList = useCallback((key: 'favourites' | 'difficult', id: string) => {
    change((current) => ({
      ...current,
      [key]: current[key].includes(id)
        ? current[key].filter((item) => item !== id)
        : [...current[key], id],
    }));
  }, [change]);

  const gradeCard = useCallback((id: string, kind: CardKind, grade: Grade) => {
    change((current) => {
      const key = `${kind}:${id}`;
      const card = current.cards[key] ?? createCard(key, kind);
      return {
        ...current,
        cards: { ...current.cards, [key]: review(card, grade) },
        attempts: {
          total: current.attempts.total + 1,
          correct: current.attempts.correct + (grade === 'again' ? 0 : 1),
        },
      };
    });
  }, [change]);

  const value = useMemo<ProgressValue>(() => {
    const cards = Object.values(progress.cards);
    const completed = progress.completedLessons;
    const currentLevel = LEVEL_IDS.find(
      (level) => lessonsAt(level).some((lesson) => !completed.includes(lesson.id)),
    ) ?? 'c1plus';
    const next = LESSONS.find((lesson) => !completed.includes(lesson.id)) ?? null;

    return {
      progress,
      settings,
      due: dueCards(cards),
      stats: deckStats(cards),
      streak: streakFromDays(progress.activeDays),
      currentLevel,
      nextLessonId: next?.id ?? null,
      isUnlocked: (level: LevelId) => progress.unlocked.includes(level),
      completeLesson,
      recordAnswer,
      learnWord,
      toggleFavourite: (id: string) => toggleList('favourites', id),
      toggleDifficult: (id: string) => toggleList('difficult', id),
      gradeCard,
      addCards,
      updateSettings: (patch: Partial<EnglishSettings>) => setSettings((current) => ({ ...current, ...patch })),
      resetProgress: () => setProgress({ ...EMPTY, revision: progress.revision + 1 }),
    };
  }, [progress, settings, completeLesson, recordAnswer, learnWord, toggleList, gradeCard, addCards]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useEnglish(): ProgressValue {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useEnglish must be used inside EnglishPath');
  return context;
}

/** How much of the whole course is done, weighted the way a learner would count it. */
export function courseProgress(progress: EnglishProgress): number {
  const lessons = LESSONS.length;
  const words = WORDS.length;
  if (lessons + words === 0) return 0;
  const lessonShare = lessons ? progress.completedLessons.length / lessons : 0;
  const wordShare = words ? progress.learnedWords.length / words : 0;
  return Math.round((lessonShare * 0.6 + wordShare * 0.4) * 100);
}
