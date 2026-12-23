import { allKeys, removeKey } from '@/shared/utilities/storage';

/**
 * Every key an examination record lives under: each language course's
 * attempts (os-academy:exams:v1:<course>) and the Exam Hall's papers
 * (os-academy:exam-hall:v1).
 */
const EXAM_KEY = /^os-academy:exam(?:s:|-hall:)/;

/**
 * Clears this browser's examination records: every course's results, any
 * paper in progress and the Exam Hall's papers and figures. Lesson progress is
 * not touched. Also removes the learner key an earlier version of the site
 * kept for its examination server, which nothing reads any more.
 */
export function forgetExamHistory(): void {
  for (const key of allKeys()) {
    if (EXAM_KEY.test(key)) removeKey(key);
  }
  removeKey('os-academy:learner');
  try {
    window.sessionStorage.removeItem('algopath-exam-engine-started');
  } catch {
    /* storage unavailable */
  }
}
