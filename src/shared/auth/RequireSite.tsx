import { useEffect, type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSiteAuth } from './AuthProvider';
import type { SiteId } from './api';
import { LoadingState, ServerOfflineState } from '@/shared/components/States';
import { PLATFORM_BY_ID } from '@/shared/platforms';

/**
 * Gate for a site: its pages need a session of that site, and its accounts
 * page needs one of the site's administrators.
 *
 * This is the browser half of a two-layer guard. The server independently
 * refuses the site's pages, its code and data files, and its API routes to a
 * request without that site's session, so this component decides what the
 * learner sees; it is not what keeps the content private.
 */
export function RequireSite({ site, admin = false, children }: {
  site: SiteId;
  admin?: boolean;
  children: ReactNode;
}) {
  const { status, user, recheck, restoreTried } = useSiteAuth(site);
  const location = useLocation();
  const needsRestore = status === 'anonymous' && !restoreTried;

  // No hint in this browser does not mean no session: try the site's cookie
  // once before sending the visitor to the sign-in page.
  useEffect(() => {
    if (needsRestore) void recheck();
  }, [needsRestore, recheck]);

  if (status === 'loading' || needsRestore) {
    return <LoadingState label={`Checking your ${PLATFORM_BY_ID[site].brand} session…`} />;
  }

  if (status === 'offline') {
    return <ServerOfflineState onRetry={recheck} />;
  }

  if (status === 'anonymous' || !user) {
    const next = `${location.pathname}${location.search}${location.hash}`;
    return <Navigate to={`/${site}/login?next=${encodeURIComponent(next)}`} replace />;
  }

  if (admin && user.role !== 'admin') {
    // Not a permission error from where a learner is standing — just the wrong door.
    return <Navigate to={`/${site}`} replace />;
  }

  // A paid site: signed in, but the account does not hold the course. The
  // server refuses the site's pages, code and data anyway; this only sends
  // the learner to where the course can be bought.
  if (user.role !== 'admin' && user.has_course_access === false) {
    return <Navigate to={`/courses?site=${site}&locked=1`} replace />;
  }

  return <>{children}</>;
}
