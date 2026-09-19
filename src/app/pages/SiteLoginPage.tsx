import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, LogIn } from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { ApiError, serverIsUp, type SiteId } from '@/shared/auth/api';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { PLATFORMS, PLATFORM_BY_ID } from '@/shared/platforms';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { AREA_LABEL } from '@/shared/courses/catalog';

/**
 * A site's own sign-in page: /programming/login, /turkish/login, /kurdish/login.
 *
 * AIGoPath, TurkishPath and KurdishPath have separate learner accounts, so
 * each site signs in on its own page, in the shared OS Academy design with the
 * site's identity. An administrator's account is academy-wide: it signs in
 * from any of these three pages and opens all of them. Carried over from AIGoPath's sign-in page, including two details
 * that matter more than they look:
 *
 *  - `next` is validated before it is followed. Redirecting to whatever a query
 *    string says is how open-redirect phishing works, so only a path on this
 *    same site is accepted: never a full URL, never `//host`, never another
 *    site's pages.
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

/** A site's own account pages, reachable without a session. */
export const ACCOUNT_PAGES = ['login', 'signup', 'forgot-password', 'reset-password', 'verify-email'] as const;

/**
 * Where to go after signing in: a page of this site or of the academy itself
 * (/learning, /settings, …). Never another origin, never a sign-in page, and
 * never another site's pages — this account cannot open them.
 */
export function safeSiteNext(site: SiteId, raw: string | null): string | null {
  if (!raw) return null;
  // AIGoPath sent bare page names, e.g. next=python-basics.html
  if (site === 'programming' && /^[\w.-]+\.html/.test(raw)) return `/${raw}`;
  if (!raw.startsWith('/') || raw.startsWith('//') || raw.includes(':') || raw.includes('\\')) return null;
  // Browsers delete tabs and newlines from URLs, so "/<tab>/evil.example" would
  // become "//evil.example" — another site. Refuse every control character.
  if ([...raw].some((ch) => ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f)) return null;
  if (under(raw, '/login')
    || PLATFORMS.some((platform) => ACCOUNT_PAGES.some((page) => under(raw, `${platform.path}/${page}`)))) {
    return null;
  }
  if (PLATFORMS.some((platform) => platform.id !== site && under(raw, platform.path))) return null;
  return raw;
}

export default function SiteLoginPage({ site }: { site: SiteId }) {
  const platform = PLATFORM_BY_ID[site];
  useDocumentTitle(`Sign in · ${platform.brand}`);
  const { status, user, login, recheck, restoreTried } = useSiteAuth(site);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeSiteNext(site, params.get('next'));
  const destination = next ?? platform.path;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [reveal, setReveal] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [serverDown, setServerDown] = useState(false);

  // This browser may already hold a session for the site: try its refresh
  // cookie before asking for a password.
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

  const greeting = GREETING[site];
  const others = PLATFORMS.filter((other) => other.id !== site);

  return (
    <main id="os-main" className="os-auth" tabIndex={-1} data-platform={site}>
      <div className="os-auth__card">
        <Link to="/" className="os-btn os-btn--ghost os-btn--sm mb-5" style={{ paddingInline: '0.5rem' }}>
          <ArrowLeft size={15} aria-hidden />
          OS Academy
        </Link>

        <div className="mb-5 flex items-center gap-3">
          <PlatformGlyph platform={site} size={56} />
          <div>
            <p className="os-platform-card__kicker">OS Academy</p>
            <p className="os-card__title" style={{ fontSize: '1.3rem' }}>{AREA_LABEL[site]}</p>
          </div>
        </div>

        <h1 className="os-auth__title">Sign in to {platform.brand}</h1>
        <p className="os-auth__sub">
          {platform.brand} has its own learner accounts — use the email address and password of your
          {' '}{platform.brand} account. Administrators sign in here too: one account for the whole
          academy.
          <span className="mt-2 block" lang={greeting.lang} dir={greeting.dir}>{greeting.text}</span>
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

          <button type="submit" className="os-btn os-btn--platform os-btn--block" disabled={busy}>
            <LogIn size={17} aria-hidden />
            {busy ? 'Signing in…' : `Sign in to ${platform.brand}`}
          </button>
          <p className="text-center text-sm">
            <Link to={`/${site}/forgot-password`}>Forgot your password?</Link>
          </p>
        </form>

        <p className="os-auth__foot">
          New to {platform.brand}?{' '}
          <Link to={`/${site}/signup${next ? `?next=${encodeURIComponent(next)}` : ''}`}>Create an account</Link>.
          <br />
          Other sites have their own accounts:{' '}
          {others.map((other, index) => (
            <span key={other.id}>
              {index > 0 && ' · '}
              <Link to={other.loginPath}>{other.brand}</Link>
            </span>
          ))}
        </p>
      </div>
    </main>
  );
}
