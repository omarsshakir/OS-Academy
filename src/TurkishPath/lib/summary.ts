import { LESSONS, SENTENCE_PACKS, VOCABULARY } from '@/TurkishPath/content';
import { LEVEL_ORDER, type Lesson, type LevelId, type SentencePack, type VocabItem } from '@/TurkishPath/types/content';
import { migrate, type ProgressState } from './progressRepository';
import { STORAGE_KEYS, readStore, writeStore } from './storage';
import { percent } from './utils';

/**
 * TurkishPath's progress, summarised for the rest of OS Academy.
 *
 * The home page and profile show a Turkish percentage and the next lesson,
 * but must not load the whole Turkish curriculum to do so. While the Turkish
 * platform is open it publishes this summary to storage (see
 * SummaryPublisher); the shell reads it, and only falls back to computing it
 * here — lazily — when it is missing or out of date.
 *
 * The arithmetic is TurkishPath's own: a level weighs lessons 3, vocabulary 2
 * and sentence packs 1, and the overall figure is the mean of the six levels.
 */

export const SUMMARY_STORAGE_KEY = 'os-summary';

export interface TurkishSummary {
  /** `${revision}:${lastLessonId}` of the progress this summary describes. */
  source: string;
  overall: number;
  levels: Record<LevelId, number>;
  currentLevel: LevelId;
  nextLesson: { id: string; title: string } | null;
  lessons: { done: number; total: number };
  words: { done: number; total: number };
  computedAt: string;
}

export const summarySource = (progress: Pick<ProgressState, 'revision' | 'lastLessonId'>) => (
  `${progress.revision}:${progress.lastLessonId ?? ''}`
);

interface CurriculumInput {
  visibleLessons: Lesson[];
  vocabulary: VocabItem[];
  sentencePacks: SentencePack[];
}

const group = <T extends { level: LevelId }>(items: T[]) => {
  const grouped = Object.fromEntries(LEVEL_ORDER.map((id) => [id, [] as T[]])) as Record<LevelId, T[]>;
  for (const item of items) grouped[item.level]?.push(item);
  return grouped;
};

export function computeTurkishSummary(
  progress: ProgressState,
  input: CurriculumInput,
  teacherMode = false,
): TurkishSummary {
  const lessons = group(input.visibleLessons);
  for (const id of LEVEL_ORDER) lessons[id].sort((a, b) => a.order - b.order);
  const words = group(input.vocabulary);
  const packs = group(input.sentencePacks);

  const completed = new Set(progress.completedLessons);
  const learned = new Set(progress.learnedWords);
  const donePacks = new Set(progress.completedSentencePacks);

  const levels = {} as Record<LevelId, number>;
  for (const id of LEVEL_ORDER) {
    const parts: Array<[number, number, number]> = [
      [lessons[id].filter((l) => completed.has(l.id)).length, lessons[id].length, 3],
      [words[id].filter((w) => learned.has(w.id)).length, words[id].length, 2],
      [packs[id].filter((p) => donePacks.has(p.id)).length, packs[id].length, 1],
    ];
    let weighted = 0;
    let weightSum = 0;
    for (const [done, total, weight] of parts) {
      if (total === 0) continue;
      weighted += (done / total) * weight;
      weightSum += weight;
    }
    levels[id] = weightSum === 0 ? 0 : percent(weighted, weightSum);
  }

  const unlocked = (id: LevelId) => teacherMode || id === 'a1' || progress.unlockedLevels.includes(id);
  let currentLevel: LevelId = LEVEL_ORDER[LEVEL_ORDER.length - 1];
  for (const id of LEVEL_ORDER) {
    if (!unlocked(id)) break;
    if (levels[id] < 100) {
      currentLevel = id;
      break;
    }
  }

  const byId = new Map(input.visibleLessons.map((lesson) => [lesson.id, lesson]));
  const last = progress.lastLessonId ? byId.get(progress.lastLessonId) : undefined;
  const next = (last && !completed.has(last.id) ? last : undefined)
    ?? lessons[currentLevel].find((lesson) => !completed.has(lesson.id))
    ?? input.visibleLessons.find((lesson) => !completed.has(lesson.id));

  return {
    source: summarySource(progress),
    overall: percent(LEVEL_ORDER.reduce((sum, id) => sum + levels[id], 0), LEVEL_ORDER.length * 100),
    levels,
    currentLevel,
    nextLesson: next ? { id: next.id, title: next.title } : null,
    lessons: {
      done: input.visibleLessons.filter((lesson) => completed.has(lesson.id)).length,
      total: input.visibleLessons.length,
    },
    words: {
      done: input.vocabulary.filter((word) => learned.has(word.id)).length,
      total: input.vocabulary.length,
    },
    computedAt: new Date().toISOString(),
  };
}

interface LessonOverride {
  published?: boolean;
  title?: string;
  order?: number;
}

/**
 * Recomputes the summary straight from storage, merging teacher-authored
 * lessons the way ContentContext does. Used when the Turkish platform has not
 * been opened since the progress last changed (for example after a sync).
 */
export function refreshTurkishSummaryFromStorage(): TurkishSummary | null {
  const stored = readStore<Partial<ProgressState> | null>(STORAGE_KEYS.progress, null);
  if (!stored) return null;
  const progress = migrate(stored);

  const custom = readStore<Lesson[]>(STORAGE_KEYS.customLessons, []);
  const overrides = readStore<Record<string, LessonOverride>>(STORAGE_KEYS.lessonOverrides, {});
  const customVocab = readStore<VocabItem[]>(STORAGE_KEYS.customVocab, []);
  const settings = readStore<{ teacherMode?: boolean }>(STORAGE_KEYS.settings, {});

  const visibleLessons = [...LESSONS, ...custom]
    .map((lesson) => (overrides[lesson.id] ? { ...lesson, ...overrides[lesson.id] } : lesson))
    .filter((lesson) => lesson.published !== false);

  const summary = computeTurkishSummary(progress, {
    visibleLessons,
    vocabulary: [...VOCABULARY, ...customVocab],
    sentencePacks: SENTENCE_PACKS,
  }, settings.teacherMode === true);
  writeStore(SUMMARY_STORAGE_KEY, summary);
  return summary;
}
