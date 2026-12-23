/**
 * The examination functions the pages call.
 *
 * OS Academy is a static site, so these run here in the browser: the engine
 * (engine.ts) draws, times and marks the papers, the banks come with the site
 * (banks.ts), and every attempt is kept in this browser's storage. They keep
 * the asynchronous shape the pages were written for, since a level's bank is
 * downloaded the first time it is sat.
 */
import { createExamEngine } from './engine';
import { levelCount, loadLevel } from './banks';
import { randomSeed } from './random';
import type { ExamLevelId, ExamSite } from './types';

export * from './types';
export { ExamError } from './errors';

const engine = createExamEngine({
  read: (key) => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  write: (key, value) => window.localStorage.setItem(key, value),
  loadLevel,
  levelCount,
  now: () => Date.now(),
  seed: randomSeed,
});

export const getOverview = (site: ExamSite) => engine.overview(site);

export const startExam = (site: ExamSite, level: ExamLevelId) => engine.start(site, level);

export const getCurrentAttempt = (site: ExamSite) => engine.current(site);

export const getAttempt = (site: ExamSite, id: number) => engine.attempt(site, id);

/** Record, change or clear one answer. Returns the attempt without questions. */
export const answerQuestion = (
  site: ExamSite, attemptId: number,
  body: { question_id: number; choice_index?: number | null; flagged?: boolean },
) => engine.answer(site, attemptId, body);

export const submitExam = (site: ExamSite, attemptId: number) => engine.submit(site, attemptId);

export const getHistory = (site: ExamSite, level?: ExamLevelId) => engine.history(site, level);

/* ------------------------------------------------------------------ */

/** mm:ss, or h:mm:ss past an hour. */
export function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  const pad = (value: number) => String(value).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

export const EXAM_BRAND: Record<ExamSite, string> = {
  turkish: 'TurkishPath',
  kurdish: 'KurdishPath',
  english: 'EnglishPath',
};

export const EXAM_LANGUAGE: Record<ExamSite, string> = {
  turkish: 'Turkish',
  kurdish: 'Kurdish',
  english: 'English',
};
