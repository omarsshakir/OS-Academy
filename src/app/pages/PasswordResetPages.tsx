import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, CheckCircle2, KeyRound, MailCheck } from 'lucide-react';
import { ApiError, publicRequest, type SiteId } from '@/shared/auth/api';
import { PLATFORM_BY_ID } from '@/shared/platforms';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { PasswordField, PASSWORD_RULE } from './authFields';

/**
 * Forgotten password: /{site}/forgot-password asks for the address,
 * /{site}/reset-password?token=… sets the new password.
 *
 * The first page answers the same whether or not the address has an account.
 * If this server cannot send email it says so, instead of telling the learner
 * to wait for a message that will never arrive.
 */

function AuthCard({ site, children }: { site: SiteId; children: React.ReactNode }) {
  const platform = PLATFORM_BY_ID[site];
  return (
    <main id="os-main" className="os-auth" tabIndex={-1} data-platform={site}>
      <div className="os-auth__card">
        <Link to={platform.loginPath} className="os-btn os-btn--ghost os-btn--sm mb-5" style={{ paddingInline: '0.5rem' }}>
          <ArrowLeft size={15} aria-hidden />
          Sign in to {platform.brand}
        </Link>
        {children}
      </div>
    </main>
  );
}

export function ForgotPasswordPage({ site }: { site: SiteId }) {
  const platform = PLATFORM_BY_ID[site];
  useDocumentTitle(`Reset your password · ${platform.brand}`);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  /** Development only: the server says it wrote the message instead of sending it. */
  const [delivery, setDelivery] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!email.trim()) {
      setError('Enter the email address of your account.');
      return;
    }
    setBusy(true);
    try {
      const result = await publicRequest<{ detail: string; delivery?: string }>(`/api/${site}/auth/password-reset`, {
        email: email.trim(),
      });
      setSent(result.detail);
      setDelivery(result.delivery ?? null);
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'Could not send the request. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthCard site={site}>
      <h1 className="os-auth__title">Reset your password</h1>
      {sent ? (
        <>
          <div className="os-alert os-alert--success mt-4" role="status">
            <MailCheck size={18} aria-hidden />
            <p>{sent}</p>
          </div>
          {delivery && <p className="os-hint mt-3" data-testid="reset-delivery">{delivery}</p>}
        </>
      ) : (
        <>
          <p className="os-auth__sub">
            Enter the email address of your {platform.brand} account and we&apos;ll send you a link to
            choose a new password.
          </p>
          {error && (
            <div className="os-alert os-alert--error mb-4" role="alert">
              <AlertTriangle size={18} aria-hidden />
              <p>{error}</p>
            </div>
          )}
          <form className="os-auth__form" onSubmit={onSubmit} noValidate>
            <div className="os-field">
              <label className="os-label" htmlFor="reset-email">Email</label>
              <input
                id="reset-email"
                className="os-input"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                autoFocus
              />
            </div>
            <button type="submit" className="os-btn os-btn--platform os-btn--block" disabled={busy}>
              <KeyRound size={17} aria-hidden />
              {busy ? 'Sending…' : 'Send reset link'}
            </button>
          </form>
        </>
      )}
    </AuthCard>
  );
}

/** Reads ?token= once and removes it from the address bar and history. */
function useOneTimeToken(): string {
  const [params] = useSearchParams();
  const token = useRef(params.get('token') ?? '');
  useEffect(() => {
    if (params.get('token')) {
      window.history.replaceState(window.history.state, '', window.location.pathname);
    }
  }, [params]);
  return token.current;
}

export function ResetPasswordPage({ site }: { site: SiteId }) {
  const platform = PLATFORM_BY_ID[site];
  useDocumentTitle(`Choose a new password · ${platform.brand}`);
  const token = useOneTimeToken();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError('The two passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      const result = await publicRequest<{ detail: string }>(`/api/${site}/auth/password-reset/confirm`, {
        token, new_password: password, new_password_confirmation: confirm,
      });
      setDone(result.detail);
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'Could not change the password. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthCard site={site}>
      <h1 className="os-auth__title">Choose a new password</h1>
      {!token && !done && (
        <div className="os-alert os-alert--error mt-4" role="alert">
          <AlertTriangle size={18} aria-hidden />
          <p>
            This page needs the link from your email.{' '}
            <Link to={`/${site}/forgot-password`}>Ask for a new link</Link>.
          </p>
        </div>
      )}
      {done && (
        <div className="mt-4">
          <div className="os-alert os-alert--success mb-4" role="status">
            <CheckCircle2 size={18} aria-hidden />
            <p>{done}</p>
          </div>
          <Link to={platform.loginPath} className="os-btn os-btn--platform os-btn--block">
            Sign in to {platform.brand}
          </Link>
        </div>
      )}
      {token && !done && (
        <>
          <p className="os-auth__sub">
            Signing in with the new password ends every other session of your account.
          </p>
          {error && (
            <div className="os-alert os-alert--error mb-4" role="alert">
              <AlertTriangle size={18} aria-hidden />
              <p>{error}</p>
            </div>
          )}
          <form className="os-auth__form" onSubmit={onSubmit} noValidate>
            <PasswordField id="reset-new" label="New password" value={password} onChange={setPassword}
              autoComplete="new-password" hint={PASSWORD_RULE} />
            <PasswordField id="reset-confirm" label="Confirm new password" value={confirm}
              onChange={setConfirm} autoComplete="new-password" />
            <button type="submit" className="os-btn os-btn--platform os-btn--block" disabled={busy}>
              <KeyRound size={17} aria-hidden />
              {busy ? 'Saving…' : 'Set new password'}
            </button>
          </form>
        </>
      )}
    </AuthCard>
  );
}

export { useOneTimeToken };
