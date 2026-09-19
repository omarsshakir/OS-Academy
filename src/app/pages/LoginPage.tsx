import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Lock, LogIn } from 'lucide-react';
import { useAccounts } from '@/shared/auth/AuthProvider';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { AREA_LABEL } from '@/shared/courses/catalog';
import { PLATFORMS, type PlatformInfo } from '@/shared/platforms';
import { useDocumentTitle } from '@/shared/utilities/hooks';

/**
 * /login — choose which site to sign in to.
 *
 * AIGoPath, TurkishPath and KurdishPath each have their own accounts and
 * their own sign-in page. A link that carries `next` into one site (as the
 * old AIGoPath addresses do) goes straight to that site's sign-in page.
 */

function siteOf(next: string | null): PlatformInfo | undefined {
  if (!next || next.startsWith('//') || next.includes(':') || next.includes('\\')) return undefined;
  const match = PLATFORMS.find((platform) => (
    next === platform.path || next.startsWith(`${platform.path}/`) || next.startsWith(`${platform.path}?`)
  ));
  if (match) return match;
  // AIGoPath's pages were bare .html files.
  if (/^\/?[\w.-]+\.html/.test(next)) return PLATFORMS.find((platform) => platform.id === 'programming');
  return undefined;
}

export default function LoginPage() {
  useDocumentTitle('Sign in');
  const accounts = useAccounts();
  const [params] = useSearchParams();
  const next = params.get('next');
  const site = siteOf(next);

  if (site && next) {
    return <Navigate to={`${site.loginPath}?next=${encodeURIComponent(next)}`} replace />;
  }

  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Sign in</p>
          <h1 className="os-page-title">Sign in to your course</h1>
          <p className="os-page-desc">
            Each course has its own learner account: sign in with the account you created for it. Being
            signed in to one course does not sign you in to another. New to OS Academy?{' '}
            <Link className="os-link" to="/courses">Explore courses</Link>
          </p>
        </div>
      </header>

      <div className="os-platform-grid">
        {PLATFORMS.map((platform) => {
          const account = accounts[platform.id];
          const user = account.status === 'authenticated' ? account.user : null;
          return (
            <article
              key={platform.id}
              className="os-platform-card"
              data-platform={platform.id}
              aria-labelledby={`sign-in-${platform.id}`}
            >
              <div className="os-platform-card__top">
                <span className="os-platform-card__icon" aria-hidden>
                  <PlatformGlyph platform={platform.id} size={60} />
                </span>
                {user ? (
                  <span className="os-badge os-badge--success"><CheckCircle2 size={12} aria-hidden /> Signed in</span>
                ) : (
                  <span className="os-badge os-badge--muted"><Lock size={12} aria-hidden /> Own account</span>
                )}
              </div>
              <div>
                <p className="os-platform-card__kicker">{platform.kicker}</p>
                <h2 id={`sign-in-${platform.id}`} className="os-platform-card__title">{AREA_LABEL[platform.id]}</h2>
              </div>
              <p className="os-platform-card__desc">
                {user ? `Signed in as ${user.email}.` : platform.tagline}
              </p>
              <div className="os-platform-card__footer">
                {user ? (
                  <Link to={platform.path} className="os-btn os-btn--platform">Continue learning</Link>
                ) : (
                  <Link to={platform.loginPath} className="os-btn os-btn--platform">
                    <LogIn size={17} aria-hidden />
                    Sign in
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
