import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle, CheckCircle2, CloudOff, KeyRound, LogIn, LogOut, Monitor, Moon, Palette, RefreshCcw,
  SlidersHorizontal, Sun, Trash2,
} from 'lucide-react';
import { useTheme, type ThemePreference } from '@/shared/theme/ThemeProvider';
import { useAccount, useAccounts } from '@/shared/auth/AuthProvider';
import { ApiError } from '@/shared/auth/api';
import { Modal } from '@/shared/components/Modal';
import { LogoMark } from '@/shared/icons/Logo';
import { AREA_LABEL } from '@/shared/courses/catalog';
import { PLATFORMS, type PlatformId } from '@/shared/platforms';
import { useProgressSync } from '@/shared/progress/sync';
import { removeKey } from '@/shared/utilities/storage';
import { timeAgo } from '@/shared/utilities/format';
import { useDocumentTitle, useScrollToHash } from '@/shared/utilities/hooks';

/** Settings: appearance, the account's security, and each learning area's sync and data. */
export default function SettingsPage() {
  useDocumentTitle('Settings');
  const { status } = useAccount();
  useScrollToHash(status !== 'loading');
  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Settings</p>
          <h1 className="os-page-title">Settings</h1>
          <p className="os-page-desc">
            Appearance applies to the whole academy. Your one OS Academy account holds every course you
            are enrolled in; each learning area&apos;s progress is saved to it separately.
          </p>
        </div>
      </header>

      <div className="os-settings">
        <AppearanceSection />
        <SecuritySection />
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
    <Section id="appearance" icon={<Palette size={18} />} title="Appearance" subtitle="Applies to every course alike.">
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

function SecuritySection() {
  const { status, session, user, isAdmin, signOut } = useAccount();
  const navigate = useNavigate();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!session) return;
    if (next !== confirm) {
      setError('The new passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      await session.changePassword(current, next);
      navigate('/login?next=%2Fsettings', { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'The password could not be changed.');
      setBusy(false);
    }
  };

  return (
    <Section
      id="security"
      icon={<KeyRound size={18} />}
      title="Account & security"
      subtitle="One account and one password for every OS Academy course."
    >
      <div id="account" className="os-list-item flex-col items-stretch" data-platform="account" style={{ gap: '0.9rem' }}>
        <div className="flex flex-wrap items-center gap-3">
          <LogoMark size={38} />
          <span className="min-w-0 flex-1">
            <span className="os-list-item__title block">{user ? (user.full_name || user.email) : 'OS Academy account'}</span>
            <span className="os-list-item__meta">
              {user
                ? `${user.email}${isAdmin ? ' · administrator' : ''}`
                : status === 'offline' ? 'Server offline' : status === 'loading' ? 'Checking…' : 'Not signed in'}
            </span>
          </span>
          {user ? (
            <span className="flex flex-wrap gap-2">
              <button type="button" className="os-btn os-btn--outline os-btn--sm" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
                <KeyRound size={14} aria-hidden />
                Change password
              </button>
              <button
                type="button"
                className="os-btn os-btn--ghost os-btn--sm"
                onClick={async () => {
                  await signOut();
                  navigate('/');
                }}
              >
                <LogOut size={14} aria-hidden />
                Sign out
              </button>
            </span>
          ) : (
            status !== 'offline' && status !== 'loading' && (
              <Link to="/login?next=%2Fsettings" className="os-btn os-btn--primary os-btn--sm">
                <LogIn size={14} aria-hidden />
                Sign in
              </Link>
            )
          )}
        </div>

        {user?.must_change_password && (
          <div className="os-alert os-alert--warning" role="status">
            <AlertTriangle size={18} aria-hidden />
            <p>An administrator asked you to choose a new password.</p>
          </div>
        )}

        {user && (open || user.must_change_password) && (
          <form className="grid gap-3 sm:max-w-md" onSubmit={onSubmit}>
            <input type="text" name="username" autoComplete="username" value={user.email} readOnly hidden />
            <div className="os-field">
              <label className="os-label" htmlFor="pw-current">Current password</label>
              <input id="pw-current" className="os-input" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} required />
            </div>
            <div className="os-field">
              <label className="os-label" htmlFor="pw-new">New password</label>
              <input id="pw-new" className="os-input" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} required aria-describedby="pw-rules" />
            </div>
            <div className="os-field">
              <label className="os-label" htmlFor="pw-confirm">Confirm new password</label>
              <input id="pw-confirm" className="os-input" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            </div>
            <p id="pw-rules" className="os-hint">
              At least 12 characters, with three of: lower case, upper case, digits, symbols — or simply 20+ characters.
              {' '}Changing your password signs your account out on every device.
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
    </Section>
  );
}

function SyncSection() {
  const accounts = useAccounts();
  const { courseAccess } = useAccount();
  const sync = useProgressSync();

  return (
    <Section id="sync" icon={<RefreshCcw size={18} />} title="Progress sync" subtitle="Each learning area's progress is saved to your account.">
      <div className="os-list">
        {PLATFORMS.map((platform) => {
          const signedIn = accounts[platform.id].status === 'authenticated';
          // Only a course the account holds has anything to mirror.
          const holds = signedIn && courseAccess[platform.id];
          const state = sync.sites[platform.id];
          const waiting = sync.conflicts.some((conflict) => conflict.platform === platform.id);
          return (
            <div key={platform.id} className="os-list-item flex-wrap" data-platform={platform.id}>
              <span className="os-list-item__body">
                <span className="os-list-item__title block">{AREA_LABEL[platform.id]}</span>
                <span className="os-list-item__meta">
                  {!signedIn
                    ? 'Not signed in — progress stays in this browser.'
                    : !holds
                      ? 'Not part of your account — progress stays in this browser.'
                      : waiting
                      ? 'Waiting for your choice between this device and your account.'
                      : `${state.lastSyncedAt ? `Last synced ${timeAgo(state.lastSyncedAt)}` : 'Not synced yet'}${state.error ? ` · ${state.error}` : ''}`}
                </span>
              </span>
              {holds && (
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
    <Section id="platforms" icon={<SlidersHorizontal size={18} />} title="Course settings">
      <div className="os-list">
        <div className="os-list-item" data-platform="turkish">
          <span className="os-list-item__body">
            <span className="os-list-item__title block">Turkish course</span>
            <span className="os-list-item__meta">Translation language (Arabic or Sorani), audio voice and speed, pronunciation guide, teacher mode.</span>
          </span>
          <Link to="/turkish/settings" className="os-btn os-btn--outline os-btn--sm">Open</Link>
        </div>
        <div className="os-list-item" data-platform="programming">
          <span className="os-list-item__body">
            <span className="os-list-item__title block">Technology</span>
            <span className="os-list-item__meta">Applies to every technology course: the lesson code panel remembers the width you drag it to.</span>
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
            <span className="os-list-item__title block">Kurdish course</span>
            <span className="os-list-item__meta">Kurdish pronunciation uses the KurdishTTS relay, falling back to your browser&apos;s voices.</span>
          </span>
        </div>
      </div>
    </Section>
  );
}

function DataSection() {
  const accounts = useAccounts();
  const { courseAccess } = useAccount();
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
    <Section id="data" icon={<Trash2 size={18} />} title="Progress data" subtitle="Reset one learning area without touching the others.">
      <div className="os-list">
        {PLATFORMS.map((platform) => {
          const signedIn = accounts[platform.id].status === 'authenticated';
          const holds = signedIn && courseAccess[platform.id];
          return (
            <div key={platform.id} className="os-list-item" data-platform={platform.id}>
              <span className="os-list-item__body">
                <span className="os-list-item__title block">{AREA_LABEL[platform.id]}</span>
                <span className="os-list-item__meta">
                  {done === platform.id
                    ? 'Progress reset.'
                    : holds
                      ? 'Clears this progress on this device and in your account.'
                      : signedIn
                        ? 'Not part of your account.'
                        : 'Sign in to reset its progress.'}
                </span>
              </span>
              <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => setTarget(platform.id)} disabled={!holds}>
                Reset
              </button>
            </div>
          );
        })}
      </div>
      {error && <p className="os-hint mt-3" role="alert" style={{ color: 'var(--os-error)' }}>{error}</p>}

      <Modal
        open={target !== null}
        title={target ? `Reset your ${AREA_LABEL[target].toLowerCase()} progress?` : ''}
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
          Completed lessons, exercise results, favourites and review history for this learning area will
          be deleted from this device and from your account. Your other courses, and your enrollments,
          are not affected. This cannot be undone.
        </p>
      </Modal>
    </Section>
  );
}
