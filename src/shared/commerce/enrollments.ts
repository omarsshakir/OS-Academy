import { useCallback, useEffect, useState } from 'react';
import { useAccount } from '@/shared/auth/AuthProvider';
import { ApiError } from '@/shared/auth/api';
import { getEnrollments, getInstallmentPlans, type Enrollment, type InstallmentPlan } from './api';

/**
 * The signed-in account's enrollments — active and withdrawn — as the server
 * records them. The server takes the learner from the session: there is no id
 * in the request, so no page can ask for anyone else's.
 *
 * Fetched again whenever the courses the account opens change (a payment
 * confirmed, a course granted or withdrawn), which the account check notices
 * within a minute.
 */
export interface MyEnrollments {
  state: 'loading' | 'ready' | 'error' | 'signed-out';
  enrollments: Enrollment[];
  error: string | null;
  reload: () => void;
}

export function useMyEnrollments(): MyEnrollments {
  const account = useAccount();
  const site = account.session?.site ?? null;
  const userId = account.user?.id ?? null;
  const [tick, setTick] = useState(0);
  const key = site && userId !== null ? `${userId}:${JSON.stringify(account.courseAccess)}:${tick}` : null;
  const [result, setResult] = useState<{ key: string; user: number; rows: Enrollment[]; error: string | null } | null>(null);

  useEffect(() => {
    if (!key || !site || userId === null) return undefined;
    let cancelled = false;
    getEnrollments(site).then(
      (rows) => {
        if (!cancelled) setResult({ key, user: userId, rows, error: null });
      },
      (error: unknown) => {
        if (!cancelled) {
          setResult({
            key, user: userId, rows: [],
            error: error instanceof ApiError ? error.detail : 'Your courses could not be loaded.',
          });
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [key, site, userId]);

  const reload = useCallback(() => setTick((value) => value + 1), []);

  if (account.status === 'loading') return { state: 'loading', enrollments: [], error: null, reload };
  if (!key) return { state: 'signed-out', enrollments: [], error: null, reload };
  // While a refresh is on its way, keep showing this account's last answer.
  if (!result || result.user !== userId) return { state: 'loading', enrollments: [], error: null, reload };
  if (result.error) return { state: 'error', enrollments: [], error: result.error, reload };
  return { state: 'ready', enrollments: result.rows, error: null, reload };
}

/** The enrollment that decides a product's state: an active one, else the latest. */
export function enrollmentFor(enrollments: Enrollment[], productSlug: string): Enrollment | undefined {
  const mine = enrollments.filter((row) => row.product.slug === productSlug);
  return mine.find((row) => row.status === 'active')
    ?? [...mine].sort((a, b) => b.enrolled_at.localeCompare(a.enrolled_at))[0];
}

/** How an enrollment came about, in words a learner uses. */
export function enrollmentOrigin(row: Enrollment): string {
  return row.source === 'purchase' ? 'Purchased' : 'Added to your account by OS Academy';
}


/**
 * The instalment plans this learner is part way through.
 *
 * A plan is what somebody committed to before it opens anything, so it is the
 * only honest answer to "what did I enrol in?" while payments are still
 * outstanding. It grants nothing by existing: `complete` says whether the
 * courses are open, and the server decides that from the payments it has
 * verified. A plan that will not load is simply not shown.
 */
export function useMyInstallmentPlans(): { plans: InstallmentPlan[]; loading: boolean } {
  const account = useAccount();
  const signedIn = Boolean(account.user);
  const [plans, setPlans] = useState<InstallmentPlan[]>([]);
  const [loading, setLoading] = useState(signedIn);
  // Re-read when what the account opens changes: a plan that has just been
  // paid off is the same event that opens its courses.
  const access = JSON.stringify(account.courseAccess);

  useEffect(() => {
    if (!signedIn) {
      setPlans([]);
      setLoading(false);
      return undefined;
    }
    let live = true;
    setLoading(true);
    getInstallmentPlans('programming')
      .then((rows) => { if (live) setPlans(rows ?? []); })
      .catch(() => { if (live) setPlans([]); })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, [signedIn, access]);

  return { plans, loading };
}
