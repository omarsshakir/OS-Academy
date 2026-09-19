import { Link } from 'react-router-dom';
import { LogIn, LogOut, ShieldCheck } from 'lucide-react';
import { useAccounts, useGlobalAccount } from '@/shared/auth/AuthProvider';
import { LogoMark, PlatformGlyph } from '@/shared/icons/Logo';
import { AREA_LABEL } from '@/shared/courses/catalog';
import { PLATFORMS } from '@/shared/platforms';

/**
 * The accounts this browser is signed in with, and the action that fits each.
 * Learner accounts are separate per site, so each site gets its own row — but
 * an administrator has one account for the whole academy, and gets one row.
 */
export function SiteAccountList({ signOut = true }: { signOut?: boolean }) {
  const accounts = useAccounts();
  const academy = useGlobalAccount();

  if (academy?.user) {
    return (
      <div className="os-list">
        <div className="os-list-item flex-wrap">
          <span className="os-list-item__icon" aria-hidden><LogoMark size={38} /></span>
          <span className="os-list-item__body">
            <span className="os-list-item__title block">OS Academy</span>
            <span className="os-list-item__meta">
              Administrator · {academy.user.email} · signed in to every course
            </span>
          </span>
          <span className="flex flex-wrap justify-end gap-2">
            <Link to="/programming/accounts" className="os-btn os-btn--outline os-btn--sm">
              <ShieldCheck size={14} aria-hidden />
              Accounts
            </Link>
            {signOut && (
              <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={() => void academy.logout()}>
                <LogOut size={14} aria-hidden />
                Sign out
              </button>
            )}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="os-list">
      {PLATFORMS.map((platform) => {
        const account = accounts[platform.id];
        const user = account.status === 'authenticated' ? account.user : null;
        let state = 'Not signed in';
        if (user) state = `Signed in as ${user.email}`;
        else if (account.status === 'loading') state = 'Checking…';
        else if (account.status === 'offline') state = 'Server offline';

        return (
          <div key={platform.id} className="os-list-item flex-wrap" data-platform={platform.id}>
            <span className="os-list-item__icon" aria-hidden>
              <PlatformGlyph platform={platform.id} size={38} />
            </span>
            <span className="os-list-item__body">
              <span className="os-list-item__title block">{AREA_LABEL[platform.id]}</span>
              <span className="os-list-item__meta">{state}</span>
            </span>
            {user ? (
              <span className="flex flex-wrap justify-end gap-2">
                <Link to={platform.path} className="os-btn os-btn--outline os-btn--sm">Open</Link>
                {account.isAdmin && (
                  <Link to={platform.accountsPath} className="os-btn os-btn--outline os-btn--sm">
                    <ShieldCheck size={14} aria-hidden />
                    Accounts
                  </Link>
                )}
                {signOut && (
                  <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={() => void account.logout()}>
                    <LogOut size={14} aria-hidden />
                    Sign out
                  </button>
                )}
              </span>
            ) : (
              <Link to={platform.loginPath} className="os-btn os-btn--platform os-btn--sm">
                <LogIn size={14} aria-hidden />
                Sign in
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}
