import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle, CheckCircle2, CloudOff, KeyRound, LogIn, LogOut, Monitor, Moon, Palette, RefreshCcw,
  SlidersHorizontal, Sun, Trash2,
} from 'lucide-react';
import { useTheme, type ThemePreference } from '@/shared/theme/ThemeProvider';
import { useAccounts, useGlobalAccount, useSiteAuth } from '@/shared/auth/AuthProvider';
import { ApiError } from '@/shared/auth/api';
import { Modal } from '@/shared/components/Modal';
import { LogoMark, PlatformGlyph } from '@/shared/icons/Logo';
import { PLATFORMS, PLATFORM_BY_ID, type PlatformId, type PlatformInfo } from '@/shared/platforms';
import { useProgressSync } from '@/shared/progress/sync';
import { removeKey } from '@/shared/utilities/storage';
import { timeAgo } from '@/shared/utilities/format';
import { useDocumentTitle } from '@/shared/utilities/hooks';

/** Settings: appearance for the whole academy, and each site's account, sync and data. */
export default function SettingsPage() {
  useDocumentTitle('Settings');
  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Settings</p>
          <h1 className="os-page-title">Settings</h1>
          <p className="os-page-desc">
            Appearance applies to the whole academy. Accounts, sync and data belong to each site —
            AIGoPath, TurkishPath and KurdishPath each have their own learner account, while an
            administrator has one account for all three.
          </p>
        </div>
      </header>

      <div className="os-settings">
        <AppearanceSection />
        <AccountsSection />
        <SyncSection />
        <PlatformSection />
        <DataSection />
      </div>
    </main>
  );
}

function Section({ id, icon, title, subtitle, children }: {
  id?: string;
  icon: ReactNode;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="os-card os-card--pad" aria-labelledby={`${id ?? title}-title`}>
      <div className="mb-4 flex items-start gap-3">
        <span className="os-list-item__icon" aria-hidden>{icon}</span>
        <div>
          <h2 id={`${id ?? title}-title`} className="os-card__title">{title}</h2>
          {subtitle && <p className="os-card__subtitle">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function AppearanceSection() {
  const { preference, setPreference } = useTheme();
  const options: Array<[ThemePreference, string, typeof Sun]> = [
    ['light', 'Light', Sun],
    ['dark', 'Dark', Moon],
    ['system', 'System', Monitor],
  ];
  return (
    <Section id="appearance" icon={<Palette size={18} />} title="Appearance" subtitle="Applies to AIGoPath, TurkishPath and KurdishPath alike.">
      <div className="os-segmented" role="group" aria-label="Theme">
        {options.map(([value, label, Icon]) => (
          <button
            key={value}
            type="button"
            className="os-segmented__item"
            aria-pressed={preference === value}
            onClick={() => setPreference(value)}
          >
            <Icon size={15} aria-hidden />
            {label}
          </button>
        ))}
      </div>
      <p className="os-hint mt-3">
        Animations follow your device&apos;s reduced-motion setting automatically.
      </p>
    </Section>
  );
}

function AccountsSection() {
  // An administrator has one account for the whole academy; a learner has a
  // separate one per site.
  const academy = useGlobalAccount();
  return (
    <Section
      id="account"
      icon={<KeyRound size={18} />}
      title="Accounts"
      subtitle={academy
        ? 'Your administrator account opens every site with one password.'
        : "Each site's account is separate: its own password, its own sign-in."}
    >
      <div className="grid gap-4">
        {academy
          ? <SiteAccount platform={PLATFORM_BY_ID.programming} academy />
          : PLATFORMS.map((platform) => <SiteAccount key={platform.id} platform={platform} />)}
      </div>
    </Section>
  );
}

function SiteAccount({ platform, academy = false }: { platform: PlatformInfo; academy?: boolean }) {
  const { status, user, changePassword, logout } = useSiteAuth(platform.id);
  const navigate = useNavigate();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const id = platform.id;

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    if (next !== confirm) {
      setError('The new passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      await changePassword(current, next);
      navigate(`${platform.loginPath}?next=%2Fsettings`, { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'The password could not be changed.');
      setBusy(false);
    }
  };

  const signedIn = status === 'authenticated' && user;
  const brand = academy ? 'OS Academy' : platform.brand;

  return (
    <div id={`account-${academy ? 'academy' : id}`} className="os-list-item flex-col items-stretch" data-platform={academy ? 'account' : id} style={{ gap: '0.9rem' }}>
      <div className="flex flex-wrap items-center gap-3">
        {academy ? <LogoMark size={38} /> : <PlatformGlyph platform={id} size={38} />}
        <span className="min-w-0 flex-1">
          <span className="os-list-item__title block">{brand}</span>
          <span className="os-list-item__meta">
            {signedIn
              ? `${user.full_name || user.email} · ${user.email} · ${academy ? 'administrator · every site' : user.role}`
              : status === 'offline' ? 'Server offline' : 'Not signed in'}
          </span>
        </span>
        {signedIn ? (
          <span className="flex flex-wrap gap-2">
            <button type="button" className="os-btn os-btn--outline os-btn--sm" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
              <KeyRound size={14} aria-hidden />
              Change password
            </button>
            <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={() => void logout()}>
              <LogOut size={14} aria-hidden />
              {academy ? 'Sign out of every site' : 'Sign out'}
            </button>
          </span>
        ) : (
          status !== 'offline' && (
            <Link to={`${platform.loginPath}?next=%2Fsettings`} className="os-btn os-btn--platform os-btn--sm">
              <LogIn size={14} aria-hidden />
              Sign in
            </Link>
          )
        )}
      </div>

      {signedIn && user.must_change_password && (
        <div className="os-alert os-alert--warning" role="status">
          <AlertTriangle size={18} aria-hidden />
          <p>Your {platform.brand} administrator asked you to choose a new password.</p>
        </div>
      )}

      {signedIn && (open || user.must_change_password) && (
        <form className="grid gap-3 sm:max-w-md" onSubmit={onSubmit}>
          <input type="text" name="username" autoComplete="username" value={user.email} readOnly hidden />
          <div className="os-field">
            <label className="os-label" htmlFor={`pw-current-${id}`}>Current password</label>
            <input id={`pw-current-${id}`} className="os-input" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} required />
          </div>
          <div className="os-field">
            <label className="os-label" htmlFor={`pw-new-${id}`}>New password</label>
            <input id={`pw-new-${id}`} className="os-input" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} required aria-describedby={`pw-rules-${id}`} />
          </div>
          <div className="os-field">
            <label className="os-label" htmlFor={`pw-confirm-${id}`}>Confirm new password</label>
            <input id={`pw-confirm-${id}`} className="os-input" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
          </div>
          <p id={`pw-rules-${id}`} className="os-hint">
            At least 12 characters, with three of: lower case, upper case, digits, symbols — or simply 20+ characters.
            {academy
              ? 'Changing your password signs this account out on every site and every device.'
              : `Changing your ${platform.brand} password signs that account out everywhere; your other sites are not affected.`}
          </p>
          {error && (
            <div className="os-alert os-alert--error" role="alert">
              <AlertTriangle size={18} aria-hidden />
              <p>{error}</p>
            </div>
          )}
          <div>
            <button type="submit" className="os-btn os-btn--primary os-btn--sm" disabled={busy || !current || !next}>
              {busy ? 'Changing…' : 'Change password'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function SyncSection() {
  const accounts = useAccounts();
  const sync = useProgressSync();

  return (
    <Section id="sync" icon={<RefreshCcw size={18} />} title="Progress sync" subtitle="Each site's progress is saved to that site's account.">
      <div className="os-list">
        {PLATFORMS.map((platform) => {
          const signedIn = accounts[platform.id].status === 'authenticated';
          const state = sync.sites[platform.id];
          const waiting = sync.conflicts.some((conflict) => conflict.platform === platform.id);
          return (
            <div key={platform.id} className="os-list-item flex-wrap" data-platform={platform.id}>
              <span className="os-list-item__body">
                <span className="os-list-item__title block">{platform.brand}</span>
                <span className="os-list-item__meta">
                  {!signedIn
                    ? `Not signed in — ${platform.brand} progress stays in this browser.`
                    : waiting
                      ? 'Waiting for your choice between this device and your account.'
                      : `${state.lastSyncedAt ? `Last synced ${timeAgo(state.lastSyncedAt)}` : 'Not synced yet'}${state.error ? ` · ${state.error}` : ''}`}
                </span>
              </span>
              {signedIn && (
                <span className="flex items-center gap-2">
                  <span className={`os-badge ${state.phase === 'error' ? 'os-badge--error' : 'os-badge--success'}`}>
                    {state.phase === 'error' ? <CloudOff size={13} aria-hidden /> : <CheckCircle2 size={13} aria-hidden />}
                    {state.phase === 'syncing' ? 'Syncing…' : state.phase === 'error' ? 'Paused' : 'Up to date'}
                  </span>
                  <button
                    type="button"
                    className="os-btn os-btn--outline os-btn--sm"
                    onClick={() => void sync.syncNow(platform.id)}
                    disabled={state.phase === 'syncing'}
                  >
                    Sync now
                  </button>
                </span>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function PlatformSection() {
  const [resetWidth, setResetWidth] = useState(false);
  return (
    <Section id="platforms" icon={<SlidersHorizontal size={18} />} title="Site settings">
      <div className="os-list">
        <div className="os-list-item" data-platform="turkish">
          <span className="os-list-item__body">
            <span className="os-list-item__title block">TurkishPath</span>
            <span className="os-list-item__meta">Translation language (Arabic or Sorani), audio voice and speed, pronunciation guide, teacher mode.</span>
          </span>
          <Link to="/turkish/settings" className="os-btn os-btn--outline os-btn--sm">Open</Link>
        </div>
        <div className="os-list-item" data-platform="programming">
          <span className="os-list-item__body">
            <span className="os-list-item__title block">AIGoPath</span>
            <span className="os-list-item__meta">The lesson code panel remembers the width you drag it to.</span>
          </span>
          <button
            type="button"
            className="os-btn os-btn--outline os-btn--sm"
            onClick={() => {
              removeKey('algopath-lesson-width-v1');
              setResetWidth(true);
            }}
          >
            {resetWidth ? 'Reset' : 'Reset panel width'}
          </button>
        </div>
        <div className="os-list-item" data-platform="kurdish">
          <span className="os-list-item__body">
            <span className="os-list-item__title block">KurdishPath</span>
            <span className="os-list-item__meta">Kurdish pronunciation uses the KurdishTTS relay, falling back to your browser&apos;s voices.</span>
          </span>
        </div>
      </div>
    </Section>
  );
}

function DataSection() {
  const accounts = useAccounts();
  const sync = useProgressSync();
  const [target, setTarget] = useState<PlatformId | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<PlatformId | null>(null);
  const [error, setError] = useState<string | null>(null);

  const confirmReset = async () => {
    if (!target) return;
    setBusy(true);
    setError(null);
    try {
      await sync.resetPlatform(target);
      setDone(target);
      setTarget(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'Progress could not be reset.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Section id="data" icon={<Trash2 size={18} />} title="Progress data" subtitle="Reset one site without touching the others.">
      <div className="os-list">
        {PLATFORMS.map((platform) => {
          const signedIn = accounts[platform.id].status === 'authenticated';
          return (
            <div key={platform.id} className="os-list-item" data-platform={platform.id}>
              <span className="os-list-item__body">
                <span className="os-list-item__title block">{platform.name} · {platform.brand}</span>
                <span className="os-list-item__meta">
                  {done === platform.id
                    ? 'Progress reset.'
                    : signedIn
                      ? `Clears ${platform.brand} progress on this device and in your ${platform.brand} account.`
                      : `Sign in to ${platform.brand} to reset its progress.`}
                </span>
              </span>
              <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => setTarget(platform.id)} disabled={!signedIn}>
                Reset
              </button>
            </div>
          );
        })}
      </div>
      {error && <p className="os-hint mt-3" role="alert" style={{ color: 'var(--os-error)' }}>{error}</p>}

      <Modal
        open={target !== null}
        title={target ? `Reset ${PLATFORM_BY_ID[target].brand} progress?` : ''}
        onClose={() => setTarget(null)}
        actions={(
          <>
            <button type="button" className="os-btn os-btn--outline" onClick={() => setTarget(null)}>Cancel</button>
            <button type="button" className="os-btn os-btn--danger" onClick={() => void confirmReset()} disabled={busy}>
              {busy ? 'Resetting…' : 'Reset progress'}
            </button>
          </>
        )}
      >
        <p>
          Completed lessons, exercise results, favourites and review history for this site will be
          deleted from this device and from your {target ? PLATFORM_BY_ID[target].brand : ''} account.
          Your other sites are not affected. This cannot be undone.
        </p>
      </Modal>
    </Section>
  );
}
