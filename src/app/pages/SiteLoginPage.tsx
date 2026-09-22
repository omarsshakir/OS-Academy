import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, LogIn } from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { ApiError, serverIsUp, type SiteId } from '@/shared/auth/api';
import { LogoMark, PlatformGlyph } from '@/shared/icons/Logo';
import { PLATFORMS, PLATFORM_BY_ID } from '@/shared/platforms';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { AREA_LABEL } from '@/shared/courses/catalog';

/**
 * Signing in to OS Academy: /login, and /programming/login, /turkish/login, …
 *
 * One account opens every course the learner is enrolled in, so every
 * sign-in page signs in to the same account. A course's own sign-in page only
 * wears that course's colours and returns there afterwards. Carried over from
 * AIGoPath's sign-in page, including two details that matter more than they
 * look:
 *
 *  - `next` is validated before it is followed. Redirecting to whatever a query
 *    string says is how open-redirect phishing works, so only a path on this
 *    same origin is accepted: never a full URL, never `//host`, never a
 *    sign-in page.
 *  - The server answers a wrong password and an unknown address identically.
 *    This page does not try to be more helpful than that.
 */

const GREETING: Record<SiteId, { text: string; lang: string; dir: 'ltr' | 'rtl' }> = {
  programming: { text: 'Python, AI and cybersecurity — one line of code at a time.', lang: 'en', dir: 'ltr' },
  turkish: { text: 'Türkçe öğrenmeye kaldığın yerden devam et.', lang: 'tr', dir: 'ltr' },
  kurdish: { text: 'تابع تعلّم الكردية السورانية من حيث توقفت.', lang: 'ar', dir: 'rtl' },
  english: { text: 'Pick up your English where you left off — A1 to C1+.', lang: 'en', dir: 'ltr' },
};

const under = (path: string, base: string) => (
  path === base || path.startsWith(`${base}/`) || path.startsWith(`${base}?`) || path.startsWith(`${base}#`)
);

/** The account pages, reachable without a session (/login, /signup, /<site>/login, …). */
export const ACCOUNT_PAGES = ['login', 'signup', 'forgot-password', 'reset-password', 'verify-email'] as const;

/**
 * Where to go after signing in: a page of this origin. Never another origin
 * and never an account page. Any course's pages are allowed — the account is
 * academy-wide, and the server decides what it opens.
 */
export function safeSiteNext(site: SiteId | undefined, raw: string | null): string | null {
  if (!raw) return null;
  // AIGoPath sent bare page names, e.g. next=python-basics.html
  if ((site ?? 'programming') === 'programming' && /^[\w.-]+\.html/.test(raw)) return `/${raw}`;
  if (!raw.startsWith('/') || raw.startsWith('//') || raw.includes(':') || raw.includes('\\')) return null;
  // Browsers delete tabs and newlines from URLs, so "/<tab>/evil.example" would
  // become "//evil.example" — another site. Refuse every control character.
  if ([...raw].some((ch) => ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f)) return null;
  if (ACCOUNT_PAGES.some((page) => under(raw, `/${page}`))
    || PLATFORMS.some((platform) => ACCOUNT_PAGES.some((page) => under(raw, `${platform.path}/${page}`)))) {
    return null;
  }
  return raw;
}

/** The course site a `next` path belongs to, if any. */
export function siteOfPath(path: string | null): SiteId | undefined {
  if (!path) return undefined;
  if (/^\/?[\w.-]+\.html/.test(path)) return 'programming';
  return PLATFORMS.find((platform) => under(path, platform.path))?.id;
}

export default function SiteLoginPage({ site }: { site?: SiteId }) {
  const platform = site ? PLATFORM_BY_ID[site] : null;
  useDocumentTitle(platform ? `Sign in · ${AREA_LABEL[platform.id]}` : 'Sign in');
  // Every client signs in to the same academy account; a course's own page
  // uses its own, so an old account that belongs to that site alone still works.
  const { status, user, login, recheck, restoreTried } = useSiteAuth(site ?? 'programming');
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeSiteNext(site, params.get('next'));
  const destination = next ?? platform?.path ?? '/learning';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [reveal, setReveal] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [serverDown, setServerDown] = useState(false);

  // This browser may already hold a session: try its refresh cookie before
  // asking for a password.
  useEffect(() => {
    if (status === 'anonymous' && !restoreTried) void recheck();
  }, [status, restoreTried, recheck]);

  // Check for a server up front: "wrong password" is the wrong story to tell
  // someone whose backend simply is not running.
  useEffect(() => {
    let cancelled = false;
    void serverIsUp().then((up) => {
      if (!cancelled) setServerDown(!up);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (status === 'authenticated' && user) {
    return <Navigate to={destination} replace />;
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    const address = email.trim();
    if (!address || !password) {
      setError('Enter both your email address and your password.');
      return;
    }
    setBusy(true);
    try {
      await login(address, password);
      navigate(destination, { replace: true });
    } catch (err) {
      if (err instanceof ApiError && err.status === 0) {
        setServerDown(true);
        setError(err.detail);
      } else {
        // 423 (locked) and 429 (throttled) carry genuinely useful detail;
        // everything else is the deliberately vague credential message.
        setError(err instanceof ApiError ? err.detail : 'Could not sign in. Try again.');
      }
      setBusy(false);
    }
  };

  const greeting = site ? GREETING[site] : null;
  const carry = next ? `?next=${encodeURIComponent(next)}` : '';
  const accountPage = (page: string) => (site ? `/${site}/${page}` : `/${page}`);

  return (
    <main id="os-main" className="os-auth" tabIndex={-1} data-platform={site ?? 'account'}>
      <div className="os-auth__card">
        <Link to="/" className="os-btn os-btn--ghost os-btn--sm mb-5" style={{ paddingInline: '0.5rem' }}>
          <ArrowLeft size={15} aria-hidden />
          OS Academy
        </Link>

        <div className="mb-5 flex items-center gap-3">
          {site ? <PlatformGlyph platform={site} size={56} /> : <LogoMark size={56} />}
          <div>
            <p className="os-platform-card__kicker">OS Academy</p>
            <p className="os-card__title" style={{ fontSize: '1.3rem' }}>{site ? AREA_LABEL[site] : 'Your account'}</p>
          </div>
        </div>

        <h1 className="os-auth__title">Sign in to OS Academy</h1>
        <p className="os-auth__sub">
          One account for every course you take at OS Academy.
          {site && <> After signing in you return to the {AREA_LABEL[site].toLowerCase()}.</>}
          {greeting && <span className="mt-2 block" lang={greeting.lang} dir={greeting.dir}>{greeting.text}</span>}
        </p>

        {serverDown && (
          <div className="os-alert os-alert--warning mb-4" role="alert">
            <AlertTriangle size={18} aria-hidden />
            <div>
              <p className="os-alert__title">
                {import.meta.env.DEV ? 'The OS Academy server is not running' : 'OS Academy is temporarily unavailable'}
              </p>
              <p>
                {import.meta.env.DEV
                  ? <>Start it with <code>start-os-academy.bat</code> (or <code>npm run dev</code>), then{' '}</>
                  : <>Signing in is not possible right now. Please{' '}</>}
                <button
                  type="button"
                  className="underline"
                  onClick={async () => {
                    const up = await serverIsUp({ fresh: true });
                    setServerDown(!up);
                    if (up) {
                      setError(null);
                      void recheck();
                    }
                  }}
                >
                  check again
                </button>.
              </p>
            </div>
          </div>
        )}

        {error && !serverDown && (
          <div className="os-alert os-alert--error mb-4" role="alert" aria-live="polite">
            <AlertTriangle size={18} aria-hidden />
            <p>{error}</p>
          </div>
        )}

        <form className="os-auth__form" onSubmit={onSubmit} noValidate>
          <div className="os-field">
            <label className="os-label" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              className="os-input"
              type="email"
              name="email"
              autoComplete="username"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="os-field">
            <label className="os-label" htmlFor="login-password">Password</label>
            <div className="os-password">
              <input
                id="login-password"
                className="os-input"
                type={reveal ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                placeholder="••••••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                className="os-password__reveal"
                aria-label={reveal ? 'Hide password' : 'Show password'}
                aria-pressed={reveal}
                onClick={() => setReveal((value) => !value)}
              >
                {reveal ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button type="submit" className={`os-btn ${site ? 'os-btn--platform' : 'os-btn--primary'} os-btn--block`} disabled={busy}>
            <LogIn size={17} aria-hidden />
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
          <p className="text-center text-sm">
            <Link to={`/${site ?? 'programming'}/forgot-password`}>Forgot your password?</Link>
          </p>
        </form>

        <p className="os-auth__foot">
          New to OS Academy? <Link to={`${accountPage('signup')}${carry}`}>Create an account</Link>.
        </p>
      </div>
    </main>
  );
}
