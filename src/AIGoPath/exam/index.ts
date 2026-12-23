/**
 * The Exam Hall this site runs, with its bank and this browser's storage.
 *
 * The bank is `@exam-hall-bank`, which the build points at a file
 * (vite.config.ts): the public ten-question sample beside this file unless the
 * EXAM_HALL_BANK environment variable names another. Whatever bank a build
 * uses is published with the site, answers and explanations included, so a
 * bank meant to stay private must never be named there. It is downloaded the
 * first time the Exam Hall or a dashboard asks for it, not with the site.
 */
import { createExamHall, type HallQuestion } from './hall';
import { randomSeed } from '@/shared/exams/random';

export const examHall = createExamHall({
  read: (key) => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  write: (key, value) => window.localStorage.setItem(key, value),
  loadBank: () => import('@exam-hall-bank').then((module) => module.default as HallQuestion[]),
  now: () => Date.now(),
  seed: randomSeed,
});
