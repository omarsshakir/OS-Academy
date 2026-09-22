import { Navigate, Route, useLocation, useSearchParams } from 'react-router-dom';

/**
 * AIGoPath was a multi-page site: every page was an .html file and details
 * were `?id=` queries. Those URLs are bookmarked and linked from outside, so
 * each one redirects to its OS Academy route instead of 404ing.
 */
const PAGE_REDIRECTS: Array<{ from: string; to: string; withId?: boolean; keepSearch?: boolean }> = [
  { from: 'index.html', to: '/' },
  // AIGoPath's sign-in and admin pages: the academy sign-in (returning to the
  // technology courses) and the technology courses' accounts console.
  { from: 'login.html', to: '/programming/login', keepSearch: true },
  { from: 'admin.html', to: '/programming/accounts' },
  { from: 'python-basics.html', to: '/programming/python-basics' },
  { from: 'applications.html', to: '/programming/applications' },
  { from: 'user-interface.html', to: '/programming/user-interface' },
  { from: 'ai.html', to: '/programming/artificial-intelligence' },
  { from: 'cyber-security.html', to: '/programming/cyber-security' },
  { from: 'data-analysis.html', to: '/programming/data-analysis' },
  { from: 'concept-fusion.html', to: '/programming/concept-fusion' },
  { from: 'concept-clarity.html', to: '/programming/concept-clarity' },
  { from: 'python-fundamentals.html', to: '/programming/fundamentals' },
  { from: 'concept.html', to: '/programming/fundamentals', withId: true },
  { from: 'python-objects.html', to: '/programming/objects' },
  { from: 'oop-concept.html', to: '/programming/objects', withId: true },
  { from: 'python-libraries.html', to: '/programming/libraries' },
  { from: 'library.html', to: '/programming/libraries', withId: true },
  { from: 'bug-bounty.html', to: '/programming/bug-bounty' },
  { from: 'python-exam.html', to: '/programming/exam' },
];

function LegacyRedirect({ to, withId, keepSearch }: { to: string; withId?: boolean; keepSearch?: boolean }) {
  const [params] = useSearchParams();
  const location = useLocation();
  const id = params.get('id');
  let target = withId && id ? `${to}/${encodeURIComponent(id)}` : to;
  if (keepSearch && location.search) {
    // A `next` that points at an old page is rewritten when it is followed.
    target += location.search;
  }
  return <Navigate to={`${target}${location.hash}`} replace />;
}

export function legacyRedirectRoutes() {
  return PAGE_REDIRECTS.map(({ from, to, withId, keepSearch }) => (
    <Route
      key={from}
      path={from}
      element={<LegacyRedirect to={to} withId={withId} keepSearch={keepSearch} />}
    />
  ));
}
