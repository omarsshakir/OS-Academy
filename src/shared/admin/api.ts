import { SITE_CLIENTS, type SiteId } from '@/shared/auth/api';

/**
 * The academy administration API, as the admin pages use it.
 *
 * Reading goes through /admin/academy (read-only); granting and withdrawing a
 * course go through the enrollment routes of /admin/commerce, which record the
 * ledger and the audit log and email the learner. The server refuses every
 * one of these calls to anyone but an administrator — the pages' own checks
 * only decide what to render.
 *
 * An administrator's session is academy-wide, so any site's client carries it.
 */

const ACADEMY = '/api/programming/admin/academy';
const COMMERCE = '/api/programming/admin/commerce';
// The accounts console: the routes that create, change and end accounts.
// They have always existed (the per-course consoles use them); the dashboard
// calls the same ones rather than keeping a second set of its own.
const ACCOUNTS = '/api/programming/admin';

const call = <T>(path: string, options?: { method?: string; body?: unknown }) =>
  SITE_CLIENTS.programming.request<T>(path, options);

/** Query parameters, leaving out the empty ones. */
function query(params: Record<string, string | number | undefined | null>): string {
  const pairs = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== '' && value !== 'all')
    .map(([key, value]) => [key, String(value)]);
  const text = new URLSearchParams(pairs).toString();
  return text ? `?${text}` : '';
}

export interface CourseCounts {
  total: number;
  active: number;
  revoked: number;
  other_environment: number;
  purchase: number;
  admin_granted: number;
}

export interface AdminProduct {
  slug: string;
  site: SiteId;
  title: string;
  price_usd: string;
  currency: string;
  status: string;
  published: boolean;
  /** On sale and published: a course an administrator can grant. */
  available: boolean;
  enrollments?: CourseCounts;
}

export interface UserBrief {
  id: number;
  name: string;
  email: string;
  role: string;
  is_active: boolean;
}

export interface AdminEnrollment {
  id: number;
  status: 'active' | 'revoked' | string;
  source: 'purchase' | 'admin_granted' | string;
  /** False for a purchase made with the other payment environment: it opens nothing here. */
  counts_here: boolean;
  /** The payment environment a purchase was made in; null for an administrator's grant. */
  environment: string | null;
  reason: string;
  user: UserBrief | null;
  course: AdminProduct | null;
  purchase: { id: string; status: string; price_usd: string } | null;
  granted_by: string | null;
  enrolled_at: string | null;
  revoked_at: string | null;
  updated_at: string | null;
}

export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  per_page: number;
}

export interface AdminUserRow {
  id: number;
  name: string;
  email: string;
  role: string;
  is_active: boolean;
  is_locked: boolean;
  email_verified: boolean;
  created_at: string | null;
  last_login_at: string | null;
  /** Slugs of the products the account holds now. */
  courses: string[];
  course_count: number;
  /** Whether an administrator has left a note on the account (never the note). */
  has_note: boolean;
}

/** One entry in the record of what administrators did. Never a password. */
export interface AuditEntry {
  id: number;
  site: string;
  action: string;
  actor: string;
  target: string;
  detail: Record<string, unknown>;
  ip: string;
  at: string | null;
}

export type UserSort = 'newest' | 'oldest' | 'name' | 'email' | 'recent' | 'quiet';

/** Where an onboarding message actually went, as the server reports it. */
export type OnboardingResult = 'emailed' | 'outbox' | 'unavailable' | 'password_set';

/** What an administrator may set when creating an account. */
export interface NewAccount {
  email: string;
  /**
   * Left out, the server emails the student a single-use link for choosing
   * their own password — the better way, and the default. Given, that password
   * is set and the student must change it at first sign-in.
   */
  password?: string;
  full_name: string;
  role: 'student' | 'admin';
  /** The course a learner is enrolled in as the account is made. */
  site?: string;
  grant_access: boolean;
  /** Products to enroll the new account in: individual courses, or a bundle. */
  courses?: string[];
  must_change_password?: boolean;
  admin_note: string;
}

/** What an administrator may change afterwards. The password is never here. */
export interface AccountChanges {
  full_name?: string;
  email?: string;
  role?: 'student' | 'admin';
  is_active?: boolean;
  must_change_password?: boolean;
  email_verified?: boolean;
  admin_note?: string;
}

export interface AdminUserDetail {
  account: {
    id: number;
    name: string;
    email: string;
    role: string;
    is_active: boolean;
    is_locked: boolean;
    email_verified_at: string | null;
    signup_source: string;
    /** 'approved' for everything made now; anything else is an account from
     *  the old sign-up flow, which reaches nothing until it is restored. */
    approval_status: string;
    must_change_password: boolean;
    admin_note: string;
    created_at: string | null;
    last_login_at: string | null;
    academy_wide: boolean;
  };
  /** What administrators have done to this account, newest first. */
  history: AuditEntry[];
  enrollments: AdminEnrollment[];
  progress: Array<{ platform: SiteId; revision: number; updated_at: string | null; size_bytes: number }>;
  purchases: Array<{
    id: string; course: string; status: string; price_usd: string; environment: string;
    created_at: string | null; confirmed_at: string | null;
  }>;
}

export interface AcademySummary {
  learners: number;
  active_learners: number;
  admins: number;
  learners_with_a_course: number;
  active_enrollments: number;
  inactive_enrollments: number;
  active_by_source: { purchase: number; admin_granted: number };
  courses: number;
  courses_on_sale: number;
  recent: AdminEnrollment[];
  generated_at: string;
}

export interface UserFilters {
  q?: string;
  status?: string;
  role?: string;
  course?: string;
  sort?: UserSort;
  page?: number;
  per_page?: number;
}

export interface AuditFilters {
  q?: string;
  action?: string;
  page?: number;
  per_page?: number;
}

export interface EnrollmentFilters {
  q?: string;
  course?: string;
  status?: string;
  source?: string;
  page?: number;
  per_page?: number;
}

export const adminApi = {
  summary: () => call<AcademySummary>(`${ACADEMY}/summary`),
  users: (filters: UserFilters) => call<Page<AdminUserRow>>(`${ACADEMY}/users${query({ ...filters })}`),
  user: (id: number) => call<AdminUserDetail>(`${ACADEMY}/users/${id}`),
  courses: () => call<AdminProduct[]>(`${ACADEMY}/courses`),
  courseEnrollments: (slug: string, filters: Omit<EnrollmentFilters, 'course'>) =>
    call<Page<AdminEnrollment> & { course: AdminProduct }>(
      `${ACADEMY}/courses/${encodeURIComponent(slug)}/enrollments${query({ ...filters })}`,
    ),
  enrollments: (filters: EnrollmentFilters) =>
    call<Page<AdminEnrollment>>(`${ACADEMY}/enrollments${query({ ...filters })}`),
  /** Gives a learner a course without a payment. The note is optional and internal. */
  grant: (userId: number, product: string, reason: string) =>
    call<{ id: number }>(`${COMMERCE}/enrollments`, {
      method: 'POST', body: { user_id: userId, product, reason },
    }),
  /** Withdraws a course. The enrollment and the learner's progress are kept. */
  revoke: (enrollmentId: number, reason: string) =>
    call<{ id: number }>(`${COMMERCE}/enrollments/${enrollmentId}/revoke`, {
      method: 'POST', body: { reason },
    }),
  audit: (filters: AuditFilters) =>
    call<Page<AuditEntry> & { actions: string[] }>(`${ACADEMY}/audit${query({ ...filters })}`),

  // ---- accounts ----------------------------------------------------------
  /**
   * Creates an account. The password is sent once, hashed by the server and
   * never returned by anything afterwards; the administrator's copy is the
   * one on their screen.
   */
  createUser: (account: NewAccount) =>
    call<{ id: number; email: string; onboarding: OnboardingResult }>(
      `${ACCOUNTS}/users`, { method: 'POST', body: account },
    ),
  updateUser: (id: number, changes: AccountChanges) =>
    call<{ id: number }>(`${ACCOUNTS}/users/${id}`, { method: 'PATCH', body: changes }),
  /** Restores an account the old sign-up flow left blocked. */
  restoreAccess: (id: number) =>
    call<{ id: number }>(`${ACCOUNTS}/users/${id}`, {
      method: 'PATCH', body: { approval_status: 'approved' },
    }),
  /** Emails the student another single-use link for setting a password. */
  sendSetupLink: (id: number) =>
    call<{ id: number; onboarding: string }>(`${ACCOUNTS}/users/${id}/setup-link`, {
      method: 'POST',
    }),
  /** Replaces the password. Nothing can read the old one — not even this. */
  setPassword: (id: number, password: string, mustChange: boolean) =>
    call<{ id: number }>(`${ACCOUNTS}/users/${id}/password`, {
      method: 'POST', body: { new_password: password, must_change_password: mustChange },
    }),
  unlockUser: (id: number) =>
    call<{ id: number }>(`${ACCOUNTS}/users/${id}/unlock`, { method: 'POST' }),
  /**
   * Clears every Exam Hall paper and answer this account has, keeping the
   * account, its courses and its lesson progress. The server refuses it to
   * anyone but an administrator and records it in the audit log.
   */
  resetExamResults: (id: number) =>
    call<{ id: number }>(`${ACCOUNTS}/users/${id}/reset-progress`, { method: 'POST' }),
  deleteUser: (id: number) =>
    call<null>(`${ACCOUNTS}/users/${id}`, { method: 'DELETE' }),
};
