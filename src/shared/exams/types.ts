/**
 * The shapes the examination pages work with: a level, an attempt (the paper,
 * its answers and, once handed in, its result) and a row of history.
 *
 * While an attempt is open, `answer_index` and `explanation` are absent: the
 * pages never show an answer before the paper is in. They are present in the
 * bank the browser downloaded, though; see engine.ts on what that means.
 */

export type ExamLevelId = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c1plus';

/** Courses with graded examinations. AIGoPath has its own Exam Hall instead. */
export type ExamSite = 'turkish' | 'kurdish' | 'english';

export const EXAM_SITES: ExamSite[] = ['turkish', 'kurdish', 'english'];

export const isExamSite = (site: string): site is ExamSite =>
  (EXAM_SITES as string[]).includes(site);

export interface ExamQuestion {
  id: number;
  qid: string;
  kind: string;
  category: string;
  level: string;
  passage: string;
  prompt: string;
  options: string[];
  /** Present once the attempt is submitted. */
  answer_index?: number | null;
  explanation?: string | null;
}

export interface ExamResponse {
  question_id: number;
  choice_index: number | null;
  flagged: boolean;
  /** Withheld until the attempt is submitted. */
  is_correct: boolean | null;
}

export interface ExamAttempt {
  id: number;
  code: string;
  site: string;
  level: ExamLevelId;
  status: 'in_progress' | 'submitted' | 'expired';
  size: number;
  started_at: string;
  submitted_at: string | null;
  seconds_left: number | null;
  time_limit_s: number;
  pass_mark: number;
  score: number;
  percentage: number;
  passed: boolean;
  correct: number;
  incorrect: number;
  unanswered: number;
  questions: ExamQuestion[];
  responses: ExamResponse[];
}

export interface ExamLevelInfo {
  level: ExamLevelId;
  code: string;
  name: string;
  bank_size: number;
  ready: boolean;
  best_percentage: number | null;
  attempts: number;
  passed: boolean;
}

export interface ExamOverview {
  site: string;
  exam_size: number;
  bank_target: number;
  time_limit_s: number;
  pass_mark: number;
  levels: ExamLevelInfo[];
  active_attempt: ExamAttempt | null;
}

export interface ExamHistoryRow {
  id: number;
  code: string;
  level: ExamLevelId;
  status: string;
  score: number;
  percentage: number;
  passed: boolean;
  started_at: string;
  submitted_at: string | null;
  size: number;
}
