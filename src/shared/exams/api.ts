/**
 * The examination client.
 *
 * Every call goes through the site's existing `SiteClient`, so the exam API
 * uses the same access token, the same refresh handling and the same
 * academy-wide administrator session as the rest of the application. There is
 * no exam-specific authentication and no second token.
 *
 * Note what these types do NOT contain while an exam is in progress:
 * `answer_index` and `explanation` are optional and the server omits them
 * until the attempt has been submitted. The runner is written so that it never
 * needs them — the correct answer genuinely is not in the browser.
 */
import { SITE_CLIENTS, type SiteId } from '@/shared/auth/api';

export type ExamLevelId = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c1plus';

/** Sites with graded examinations. AIGoPath has its own Exam Hall instead. */
export type ExamSite = Extract<SiteId, 'turkish' | 'kurdish' | 'english'>;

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
  /** Present only once the attempt is submitted. */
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

const api = (site: ExamSite) => SITE_CLIENTS[site];

export const getOverview = (site: ExamSite) =>
  api(site).request<ExamOverview>(`/api/${site}/exams`);

export const startExam = (site: ExamSite, level: ExamLevelId) =>
  api(site).request<ExamAttempt>(`/api/${site}/exams/start`, {
    method: 'POST', body: { level },
  });

export const getCurrentAttempt = (site: ExamSite) =>
  api(site).request<ExamAttempt | null>(`/api/${site}/exams/attempt`);

export const getAttempt = (site: ExamSite, id: number) =>
  api(site).request<ExamAttempt>(`/api/${site}/exams/attempt/${id}`);

/** Record, change or clear one answer. Returns the attempt without questions. */
export const answerQuestion = (
  site: ExamSite, attemptId: number,
  body: { question_id: number; choice_index?: number | null; flagged?: boolean },
) => api(site).request<ExamAttempt>(`/api/${site}/exams/attempt/${attemptId}/answer`, {
  method: 'POST', body,
});

export const submitExam = (site: ExamSite, attemptId: number) =>
  api(site).request<ExamAttempt>(`/api/${site}/exams/attempt/${attemptId}/submit`, {
    method: 'POST',
  });

export const getHistory = (site: ExamSite, level?: ExamLevelId) =>
  api(site).request<ExamHistoryRow[]>(
    `/api/${site}/exams/history${level ? `?level=${level}` : ''}`,
  );

/* ------------------------------------------------------------------ */
/* administration                                                      */
/* ------------------------------------------------------------------ */

export interface ExamBankLevel {
  level: ExamLevelId;
  code: string;
  count: number;
  target: number;
  ready: boolean;
}

export interface ExamBankSite {
  site: ExamSite;
  brand: string;
  total: number;
  target: number;
  ready: boolean;
  levels: ExamBankLevel[];
}

export interface ExamBankOverview {
  exam_size: number;
  bank_target: number;
  sites: ExamBankSite[];
  attempts: number;
  submitted: number;
  pass_rate: number | null;
}

export interface AdminExamQuestion {
  id: number;
  site: ExamSite;
  qid: string;
  level: ExamLevelId;
  kind: string;
  category: string;
  difficulty: string;
  prompt: string;
  passage: string;
  options: string[];
  answer_index: number;
  explanation: string;
  source: string;
  is_active: boolean;
  updated_at: string;
}

export interface AdminExamQuestionPage {
  total: number;
  offset: number;
  limit: number;
  rows: AdminExamQuestion[];
}

export interface AdminExamAttemptRow {
  id: number;
  code: string;
  site: ExamSite;
  level: ExamLevelId;
  status: string;
  score: number;
  percentage: number;
  passed: boolean;
  size: number;
  started_at: string;
  submitted_at: string | null;
  user_email: string;
  user_name: string;
}

export const getBankOverview = (site: ExamSite) =>
  api(site).request<ExamBankOverview>(`/api/${site}/admin/exams`);

export const listBankQuestions = (site: ExamSite, params: {
  target?: ExamSite; level?: string; category?: string; kind?: string;
  search?: string; offset?: number; limit?: number;
}) => {
  const query = new URLSearchParams();
  for (const [name, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') query.set(name, String(value));
  }
  const suffix = query.toString();
  return api(site).request<AdminExamQuestionPage>(
    `/api/${site}/admin/exams/questions${suffix ? `?${suffix}` : ''}`,
  );
};

export const createBankQuestion = (site: ExamSite, body: Record<string, unknown>) =>
  api(site).request<AdminExamQuestion>(`/api/${site}/admin/exams/questions`, {
    method: 'POST', body,
  });

export const updateBankQuestion = (
  site: ExamSite, id: number, body: Record<string, unknown>,
) => api(site).request<AdminExamQuestion>(`/api/${site}/admin/exams/questions/${id}`, {
  method: 'PATCH', body,
});

export const retireBankQuestion = (site: ExamSite, id: number) =>
  api(site).request<void>(`/api/${site}/admin/exams/questions/${id}`, { method: 'DELETE' });

export const listAttempts = (site: ExamSite, params: { target?: ExamSite; level?: string } = {}) => {
  const query = new URLSearchParams();
  for (const [name, value] of Object.entries(params)) {
    if (value) query.set(name, String(value));
  }
  const suffix = query.toString();
  return api(site).request<AdminExamAttemptRow[]>(
    `/api/${site}/admin/exams/attempts${suffix ? `?${suffix}` : ''}`,
  );
};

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
