import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, LoaderCircle } from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { ApiError, publicRequest, type SiteId } from '@/shared/auth/api';
import { PLATFORM_BY_ID } from '@/shared/platforms';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { useOneTimeToken } from './PasswordResetPages';
import { SITE_COURSE_PAGE } from '@/shared/courses/catalog';

/**
 * /{site}/verify-email?token=… — the link from the welcome email.
 *
 * The token in the link is the proof; no session is needed, so the link works
 * on a phone that has never signed in. If this browser is signed in, the
 * account is re-read so the rest of the academy sees the address verified.
 */
export default function VerifyEmailPage({ site }: { site: SiteId }) {
  const platform = PLATFORM_BY_ID[site];
  useDocumentTitle(`Verify your email · ${platform.brand}`);
  const token = useOneTimeToken();
  const { status, reloadUser } = useSiteAuth(site);
  const [state, setState] = useState<'working' | 'done' | 'failed'>(token ? 'working' : 'failed');
  const [message, setMessage] = useState(token ? '' : 'This page needs the link from your email.');
  const started = useRef(false);

  useEffect(() => {
    if (!token || started.current) return;
    started.current = true;
    publicRequest<{ detail: string }>(`/api/${site}/auth/verify-email`, { token })
      .then((result) => {
        setState('done');
        setMessage(result.detail);
      })
      .catch((err: unknown) => {
        setState('failed');
        setMessage(err instanceof ApiError ? err.detail : 'Could not verify the address. Try again.');
      });
  }, [site, token]);

  useEffect(() => {
    if (state === 'done' && status === 'authenticated') void reloadUser().catch(() => undefined);
  }, [state, status, reloadUser]);

  return (
    <main id="os-main" className="os-auth" tabIndex={-1} data-platform={site}>
      <div className="os-auth__card">
        <h1 className="os-auth__title">Verify your email</h1>
        {state === 'working' && (
          <p className="os-auth__sub flex items-center gap-2">
            <LoaderCircle size={16} className="animate-spin" aria-hidden /> Checking your link…
          </p>
        )}
        {state === 'done' && (
          <div className="os-alert os-alert--success mt-4 mb-4" role="status">
            <CheckCircle2 size={18} aria-hidden />
            <p>{message}</p>
          </div>
        )}
        {state === 'failed' && (
          <div className="os-alert os-alert--error mt-4 mb-4" role="alert">
            <AlertTriangle size={18} aria-hidden />
            <p>{message}</p>
          </div>
        )}
        {state !== 'working' && (
          <Link
            to={status === 'authenticated' ? SITE_COURSE_PAGE[site] : platform.loginPath}
            className="os-btn os-btn--platform os-btn--block"
          >
            {status === 'authenticated' ? 'Continue' : `Sign in to ${platform.brand}`}
          </Link>
        )}
      </div>
    </main>
  );
}
