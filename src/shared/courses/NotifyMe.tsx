import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BellPlus, BellRing, LogIn } from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { ApiError } from '@/shared/auth/api';
import { getWaitlist, joinWaitlist, leaveWaitlist } from '@/shared/commerce/api';
import { SHOWCASE } from '@/shared/showcase';
import type { Course } from './catalog';

/**
 * "Tell me when this opens" for a course that is announced but not on sale.
 *
 * A Coming Soon course has no product, so there is no checkout to reach and
 * nothing here takes money. This asks the academy to remember the learner's
 * interest and nothing else: no entitlement, no queue position, no date.
 *
 * It says so plainly rather than implying a purchase, because a button that
 * looks like a pre-order on a course with no release date is a promise the
 * academy cannot keep.
 *
 * Signed out, it invites the learner to sign in — the list belongs to an
 * account, and collecting addresses from anonymous visitors would be a second
 * mailing system that OS Academy does not have.
 */

/** Any course's environment will do: the waitlist belongs to the account. */
const DOOR = 'programming' as const;

let cache: Set<string> | null = null;
let pending: Promise<Set<string>> | null = null;

function loadWaiting(): Promise<Set<string>> {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = getWaitlist(DOOR)
      .then((answer) => {
        cache = new Set(answer.courses);
        return cache;
      })
      .catch((error) => {
        pending = null;
        throw error;
      });
  }
  return pending;
}

/**
 * Nothing in the GitHub Pages showcase: the waitlist belongs to an account,
 * and the showcase has no accounts to offer.
 */
export function NotifyMe({ course }: { course: Course }) {
  return SHOWCASE ? null : <NotifyMeButton course={course} />;
}

function NotifyMeButton({ course }: { course: Course }) {
  const { status } = useSiteAuth(DOOR);
  const signedIn = status === 'authenticated';
  const [waiting, setWaiting] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState('');

  useEffect(() => {
    if (!signedIn) {
      setWaiting(null);
      return undefined;
    }
    let live = true;
    loadWaiting()
      .then((courses) => { if (live) setWaiting(courses.has(course.slug)); })
      .catch(() => { if (live) setWaiting(false); });
    return () => { live = false; };
  }, [signedIn, course.slug]);

  const toggle = useCallback(async () => {
    setBusy(true);
    setFailed('');
    try {
      if (waiting) {
        await leaveWaitlist(DOOR, course.slug);
        cache?.delete(course.slug);
        setWaiting(false);
      } else {
        await joinWaitlist(DOOR, course.slug);
        cache?.add(course.slug);
        setWaiting(true);
      }
    } catch (error: unknown) {
      const detail = error instanceof ApiError ? error.detail : '';
      setFailed(detail || 'That could not be saved. Try again in a moment.');
    } finally {
      setBusy(false);
    }
  }, [course.slug, waiting]);

  if (!signedIn) {
    return (
      <Link to={`/login?next=${encodeURIComponent('/courses/' + course.slug)}`}
        className="os-btn os-btn--outline os-btn--sm ac-notify">
        <LogIn size={15} aria-hidden /> Sign in to be notified
      </Link>
    );
  }

  return (
    <span className="ac-notify">
      <button
        type="button"
        className={`os-btn os-btn--sm ${waiting ? 'os-btn--ghost' : 'os-btn--outline'}`}
        onClick={() => void toggle()}
        disabled={busy || waiting === null}
        aria-pressed={waiting === true}
      >
        {waiting
          ? <><BellRing size={15} aria-hidden /> We&apos;ll tell you</>
          : <><BellPlus size={15} aria-hidden /> Notify me</>}
      </button>
      {failed && <span className="ac-notify__error" role="alert">{failed}</span>}
    </span>
  );
}
