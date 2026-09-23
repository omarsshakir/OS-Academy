import { useEffect, useState, type FormEvent } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, CheckCircle2, MailCheck, UserPlus } from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { ApiError, serverIsUp, type SiteId, type VerificationEmailState } from '@/shared/auth/api';
import { LogoMark, PlatformGlyph } from '@/shared/icons/Logo';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { safeSiteNext, siteOfPath } from './SiteLoginPage';
import { PasswordField, PASSWORD_RULE } from './authFields';
import { AREA_LABEL, SITE_COURSE_PAGE } from '@/shared/courses/catalog';
import { legalPath } from '@/shared/legal/registry';

/**
 * Creating an OS Academy account: /signup, and /programming/signup,
 * /turkish/signup, … when the learner arrives from a course.
 *
 * Creates the same academy-wide account an administrator creates — one
 * account for every course, signed in the same way. It opens no course by
 * itself: each course is enrolled in separately, and the page says so up
 * front rather than after the learner has typed a password.
 *
 * Validation here is a courtesy; the server checks every rule again
 * (password policy, matching confirmation, terms, one account per address).
 */
export default function SignUpPage({ site: given }: { site?: SiteId }) {
  const [params] = useSearchParams();
  const site = given ?? siteOfPath(params.get('next'));
  useDocumentTitle('Create your account');
  const { status, user, register, recheck, restoreTried } = useSiteAuth(site ?? 'programming');
  const next = safeSiteNext(site, params.get('next'));
  const destination = next ?? (site ? SITE_COURSE_PAGE[site] : '/courses');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [terms, setTerms] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [serverDown, setServerDown] = useState(false);
  const [created, setCreated] = useState<{ email: string; verification: VerificationEmailState } | null>(null);

  useEffect(() => {
    if (status === 'anonymous' && !restoreTried) void recheck();
  }, [status, restoreTried, recheck]);

  useEffect(() => {
    let cancelled = false;
    void serverIsUp().then((up) => {
      if (!cancelled) setServerDown(!up);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Already signed in (and not the account just created here).
  if (status === 'authenticated' && user && !created) {
    return <Navigate to={destination} replace />;
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !password || !confirm) {
      setError('Fill in every field.');
      return;
    }
    if (password !== confirm) {
      setError('The two passwords do not match.');
      return;
    }
    if (!terms) {
      setError('Please accept the Terms of Service and Privacy Policy.');
      return;
    }
    setBusy(true);
    try {
      const result = await register({
        full_name: name.trim(),
        email: email.trim(),
        password,
        password_confirmation: confirm,
        accept_terms: terms,
      });
      setCreated({ email: result.user.email, verification: result.verification });
    } catch (err) {
      if (err instanceof ApiError && err.status === 0) setServerDown(true);
      setError(err instanceof ApiError ? err.detail : 'Could not create the account. Try again.');
    } finally {
      setBusy(false);
    }
  };

  if (created) {
    return (
      <main id="os-main" className="os-auth" tabIndex={-1} data-platform={site ?? 'account'}>
        <div className="os-auth__card">
          <div className="mb-4 flex items-center gap-3">
            <CheckCircle2 size={34} className="text-emerald-500" aria-hidden />
            <h1 className="os-auth__title">Your account is ready</h1>
          </div>
          {created.verification === 'queued' && (
            <div className="os-alert os-alert--success mb-4" role="status">
              <MailCheck size={18} aria-hidden />
              <div>
                <p className="os-alert__title">Check your inbox</p>
                <p>
                  We&apos;ve sent a verification link to <strong>{created.email}</strong>. Verify your
                  address before buying a course.
                </p>
              </div>
            </div>
          )}
          {created.verification === 'unavailable' && (
            <div className="os-alert os-alert--warning mb-4" role="status">
              <AlertTriangle size={18} aria-hidden />
              <p>
                This server cannot send email yet, so no verification link was sent. Contact the
                academy&apos;s administrators before buying a course.
              </p>
            </div>
          )}
          <p className="os-auth__sub">
            You are signed in to OS Academy. Your account does not include a course yet — you can
            enroll next, and every course you take is added to this one account.
          </p>
          <Link to={destination} replace className={`os-btn ${site ? 'os-btn--platform' : 'os-btn--primary'} os-btn--block`}>
            Continue
          </Link>
        </div>
      </main>
    );
  }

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

        <h1 className="os-auth__title">Create your OS Academy account</h1>
        <p className="os-auth__sub">
          One free account for every OS Academy course. Each course is enrolled in separately, after you
          sign up.
        </p>

        {serverDown && (
          <div className="os-alert os-alert--warning mb-4" role="alert">
            <AlertTriangle size={18} aria-hidden />
            <p>The OS Academy server is not reachable right now. Try again in a moment.</p>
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
            <label className="os-label" htmlFor="signup-name">Full name</label>
            <input
              id="signup-name"
              className="os-input"
              name="name"
              autoComplete="name"
              maxLength={120}
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="os-field">
            <label className="os-label" htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              className="os-input"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <PasswordField
            id="signup-password"
            label="Password"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            hint={PASSWORD_RULE}
          />
          <PasswordField
            id="signup-confirm"
            label="Confirm password"
            value={confirm}
            onChange={setConfirm}
            autoComplete="new-password"
          />
          <label className="os-consent" htmlFor="signup-terms">
            <input
              id="signup-terms"
              type="checkbox"
              checked={terms}
              onChange={(event) => setTerms(event.target.checked)}
            />
            <span>
              I have read and agree to the{' '}
              <Link to={legalPath('terms')} target="_blank" rel="noreferrer">Terms of Service</Link> and the{' '}
              <Link to={legalPath('privacy')} target="_blank" rel="noreferrer">Privacy Policy</Link>.
            </span>
          </label>

          <button type="submit" className={`os-btn ${site ? 'os-btn--platform' : 'os-btn--primary'} os-btn--block`} disabled={busy}>
            <UserPlus size={17} aria-hidden />
            {busy ? 'Creating your account…' : 'Create account'}
          </button>
        </form>

        <p className="os-auth__foot">
          Already have an OS Academy account?{' '}
          <Link to={`${site ? `/${site}/login` : '/login'}${next ? `?next=${encodeURIComponent(next)}` : ''}`}>Sign in</Link>.
        </p>
      </div>
    </main>
  );
}
