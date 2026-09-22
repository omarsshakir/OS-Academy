import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, CheckCircle2, KeyRound, RefreshCcw, ShieldCheck, Trash2, Unlock, UserMinus, UserPlus,
} from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { ApiError, type SiteId } from '@/shared/auth/api';
import { Modal } from '@/shared/components/Modal';
import { AREA_LABEL } from '@/shared/courses/catalog';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { PLATFORMS, PLATFORM_BY_ID } from '@/shared/platforms';
import { timeAgo } from '@/shared/utilities/format';
import { useDocumentTitle } from '@/shared/utilities/hooks';

/**
 * The academy's accounts, for administrators: reached at /turkish/accounts,
 * /kurdish/accounts and /english/accounts. (The technology courses keep their
 * original console, with Exam Hall results, at /programming/accounts.)
 *
 * Accounts are academy-wide — one per person — so this console shows every
 * account whichever door it was opened from: passwords, roles, deactivation.
 * Which courses an account holds is managed in the Admin Dashboard (/admin),
 * where enrollments are granted and revoked. Everything goes through
 * /api/{site}/admin; hiding this page from learners is presentation, and the
 * server is the boundary.
 */

interface SiteCount {
  site: string;
  users: number;
  active_users: number;
}

interface Overview {
  users: number;
  active_users: number;
  admins: number;
  sites: SiteCount[];
}

interface AccountRow {
  id: number;
  site: string;
  email: string;
  full_name: string;
  role: string;
  is_active: boolean;
  is_locked: boolean;
  must_change_password: boolean;
  created_at: string;
  last_login_at: string | null;
  progress_revision: number | null;
  progress_updated_at: string | null;
}

interface AuditEntry {
  id: number;
  site: string;
  actor_email: string;
  action: string;
  target_email: string;
  created_at: string;
}

type Notice = { kind: 'success' | 'error'; text: string } | null;

const ACTION_LABELS: Record<string, string> = {
  'auth.login': 'signed in',
  'auth.password_changed': 'changed their password',
  'auth.refresh_replay': 'reused session blocked',
  'account.locked': 'locked after failed sign-ins',
  'user.created': 'created an account',
  'user.updated': 'updated an account',
  'user.password_reset': 'reset a password',
  'user.unlocked': 'unlocked an account',
  'user.deleted': 'deleted an account',
};

/** A random password that meets the server's policy (16 characters, all four kinds). */
function generatePassword(): string {
  const sets = ['abcdefghijkmnpqrstuvwxyz', 'ABCDEFGHJKLMNPQRSTUVWXYZ', '23456789', '!#$%&*+-?@'];
  const random = (limit: number) => crypto.getRandomValues(new Uint32Array(1))[0] % limit;
  const pick = (chars: string) => chars[random(chars.length)];
  const chars = [...sets.map(pick), ...Array.from({ length: 12 }, () => pick(sets.join('')))];
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = random(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

const message = (err: unknown, fallback: string) => (err instanceof ApiError ? err.detail : fallback);

export default function SiteAccountsPage({ site }: { site: SiteId }) {
  const platform = PLATFORM_BY_ID[site];
  useDocumentTitle(`Accounts · ${platform.brand}`);
  const { client, user: me } = useSiteAuth(site);
  const base = `/api/${site}/admin`;
  const [showing, setShowing] = useState<string>('everywhere');

  const [overview, setOverview] = useState<Overview | null>(null);
  const [rows, setRows] = useState<AccountRow[]>([]);
  const [audit, setAudit] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<Notice>(null);
  const [resetFor, setResetFor] = useState<AccountRow | null>(null);
  const [deleteFor, setDeleteFor] = useState<AccountRow | null>(null);

  const load = useCallback(async () => {
    try {
      const [nextOverview, nextRows, nextAudit] = await Promise.all([
        client.request<Overview>(`${base}/overview`),
        client.request<AccountRow[]>(`${base}/users`),
        client.request<AuditEntry[]>(`${base}/audit?limit=40`),
      ]);
      setOverview(nextOverview);
      setRows(nextRows);
      setAudit(nextAudit);
    } catch (err) {
      setNotice({ kind: 'error', text: message(err, 'The accounts could not be loaded.') });
    } finally {
      setLoading(false);
    }
  }, [client, base]);

  useEffect(() => {
    void load();
  }, [load]);

  const act = useCallback(async (work: () => Promise<unknown>, success: string) => {
    setNotice(null);
    try {
      await work();
      setNotice({ kind: 'success', text: success });
      await load();
      return true;
    } catch (err) {
      setNotice({ kind: 'error', text: message(err, 'That did not work. Try again.') });
      return false;
    }
  }, [load]);

  const saving = rows.filter((row) => row.progress_revision !== null).length;
  const visible = showing === 'everywhere' ? rows : rows.filter((row) => row.role === showing);

  return (
    <div className="os-page" dir="ltr" lang="en" data-platform={site}>
      <header className="os-page-header">
        <div className="flex items-center gap-4">
          <PlatformGlyph platform={site} size={56} />
          <div>
            <p className="os-eyebrow">Administration · {platform.brand}</p>
            <h1 className="os-page-title">OS Academy accounts</h1>
            <p className="os-page-desc">
              Every account in the academy: one account and one password per person. Courses are
              granted and revoked in the <Link className="os-link" to="/admin/users">Admin Dashboard</Link>.
            </p>
          </div>
        </div>
        <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => void load()}>
          <RefreshCcw size={15} aria-hidden />
          Refresh
        </button>
      </header>

      {notice && (
        <div className={`os-alert ${notice.kind === 'error' ? 'os-alert--error' : 'os-alert--success'} mb-5`} role={notice.kind === 'error' ? 'alert' : 'status'}>
          {notice.kind === 'error' ? <AlertTriangle size={18} aria-hidden /> : <CheckCircle2 size={18} aria-hidden />}
          <p>{notice.text}</p>
        </div>
      )}

      <section aria-label="Summary" className="os-stat-grid mb-5">
        <div className="os-stat-card">
          <p className="os-stat-card__label">Accounts</p>
          <p className="os-stat-card__value">{overview?.users ?? '…'}</p>
          <p className="os-stat-card__sub">
            {overview
              ? overview.sites.map((row) => `${PLATFORM_BY_ID[row.site as SiteId]?.brand ?? row.site} ${row.users}`).join(' · ')
              : 'across every site'}
          </p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat-card__label">Active</p>
          <p className="os-stat-card__value">{overview?.active_users ?? '…'}</p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat-card__label">Administrators</p>
          <p className="os-stat-card__value">{overview?.admins ?? '…'}</p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat-card__label">Saving progress</p>
          <p className="os-stat-card__value">{loading ? '…' : saving}</p>
          <p className="os-stat-card__sub">accounts with synced progress</p>
        </div>
      </section>

      <AddAccount
        site={site}
        onCreate={(body) => act(
          () => client.request(`${base}/users`, { method: 'POST', body }),
          body.role === 'admin'
            ? `Created ${body.email} as an administrator.`
            : `Created ${body.email} and enrolled them in the ${AREA_LABEL[body.site as SiteId]?.toLowerCase() ?? body.site}.`,
        )}
      />

      <section className="os-card os-card--pad mt-5" aria-labelledby={`${site}-accounts-list`}>
        <div className="os-card__head">
          <div>
            <h2 id={`${site}-accounts-list`} className="os-card__title">Accounts</h2>
            <p className="os-card__subtitle">Sign-in state and saved progress, for every account.</p>
          </div>
          <div className="os-field">
            <label className="os-label" htmlFor={`${site}-showing`}>Showing</label>
            <select id={`${site}-showing`} className="os-select" value={showing} onChange={(event) => setShowing(event.target.value)}>
              <option value="everywhere">Everyone</option>
              <option value="student">Learners</option>
              <option value="admin">Administrators</option>
            </select>
          </div>
        </div>
        {loading ? (
          <p className="os-hint">Loading…</p>
        ) : visible.length === 0 ? (
          <p className="os-hint">
            {rows.length === 0 ? 'No accounts yet.' : 'No accounts match what you are showing.'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="os-label">
                  <th className="px-2 py-2 font-bold">Account</th>
                  <th className="px-2 py-2 font-bold">Scope</th>
                  <th className="px-2 py-2 font-bold">Role</th>
                  <th className="px-2 py-2 font-bold">Status</th>
                  <th className="px-2 py-2 font-bold">Last sign-in</th>
                  <th className="px-2 py-2 font-bold">Progress saved</th>
                  <th className="px-2 py-2 font-bold"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {visible.map((row) => {
                  const self = row.id === me?.id;
                  return (
                    <tr key={row.id} style={{ borderTop: '1px solid var(--os-border)' }}>
                      <td className="px-2 py-3">
                        <span className="block font-semibold" style={{ color: 'var(--os-text)' }}>{row.full_name || row.email}</span>
                        <span className="os-hint">{row.email}{self ? ' · you' : ''}</span>
                      </td>
                      <td className="px-2 py-3">
                        <span className="os-hint">
                          {row.site === 'all' ? 'academy-wide' : `${PLATFORM_BY_ID[row.site as SiteId]?.brand ?? row.site} only`}
                        </span>
                      </td>
                      <td className="px-2 py-3">
                        <span className={`os-badge ${row.role === 'admin' ? '' : 'os-badge--muted'}`}>{row.role}</span>
                      </td>
                      <td className="px-2 py-3">
                        {!row.is_active ? (
                          <span className="os-badge os-badge--error">inactive</span>
                        ) : row.is_locked ? (
                          <span className="os-badge os-badge--warning">locked</span>
                        ) : (
                          <span className="os-badge os-badge--success">active</span>
                        )}
                        {row.must_change_password && <span className="os-hint mt-1 block">must change password</span>}
                      </td>
                      <td className="px-2 py-3 os-hint">{row.last_login_at ? timeAgo(row.last_login_at) : 'never'}</td>
                      <td className="px-2 py-3 os-hint">{row.progress_updated_at ? timeAgo(row.progress_updated_at) : 'nothing yet'}</td>
                      <td className="px-2 py-3">
                        <div className="flex flex-wrap justify-end gap-1.5">
                          {row.is_locked && (
                            <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => void act(() => client.request(`${base}/users/${row.id}/unlock`, { method: 'POST' }), `Unlocked ${row.email}.`)}>
                              <Unlock size={14} aria-hidden /> Unlock
                            </button>
                          )}
                          <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => setResetFor(row)}>
                            <KeyRound size={14} aria-hidden /> Password
                          </button>
                          <button
                            type="button"
                            className="os-btn os-btn--outline os-btn--sm"
                            disabled={self}
                            title={self
                              ? 'You cannot change your own role.'
                              : row.role === 'admin'
                                ? 'Makes them a learner: the same account, opening only the courses it is enrolled in.'
                                : 'An administrator opens every course.'}
                            onClick={() => void act(
                              () => client.request(`${base}/users/${row.id}`, {
                                method: 'PATCH',
                                // The account stays academy-wide either way; the
                                // server ignores the site for an academy account.
                                body: row.role === 'admin' ? { role: 'student', site } : { role: 'admin' },
                              }),
                              row.role === 'admin'
                                ? `${row.email} is now a learner.`
                                : `${row.email} is now an administrator.`,
                            )}
                          >
                            <ShieldCheck size={14} aria-hidden /> {row.role === 'admin' ? 'Make learner' : 'Make admin'}
                          </button>
                          <button
                            type="button"
                            className="os-btn os-btn--outline os-btn--sm"
                            disabled={self}
                            title={self ? 'You cannot deactivate your own account.' : undefined}
                            onClick={() => void act(
                              () => client.request(`${base}/users/${row.id}`, { method: 'PATCH', body: { is_active: !row.is_active } }),
                              row.is_active ? `Deactivated ${row.email}; their sessions ended.` : `Reactivated ${row.email}.`,
                            )}
                          >
                            <UserMinus size={14} aria-hidden /> {row.is_active ? 'Deactivate' : 'Activate'}
                          </button>
                          <button
                            type="button"
                            className="os-btn os-btn--ghost os-btn--sm"
                            disabled={self}
                            aria-label={`Delete ${row.email}`}
                            title={self ? 'You cannot delete your own account.' : 'Delete'}
                            onClick={() => setDeleteFor(row)}
                          >
                            <Trash2 size={14} aria-hidden />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="os-card os-card--pad mt-5" aria-labelledby={`${site}-accounts-activity`}>
        <div className="os-card__head">
          <div>
            <h2 id={`${site}-accounts-activity`} className="os-card__title">Activity</h2>
            <p className="os-card__subtitle">Sign-ins, lockouts and every administrative change, across the academy.</p>
          </div>
        </div>
        {audit.length === 0 ? (
          <p className="os-hint">{loading ? 'Loading…' : 'Nothing recorded yet.'}</p>
        ) : (
          <div className="os-list">
            {audit.map((entry) => (
              <div key={entry.id} className="os-list-item">
                <span className="os-list-item__body">
                  <span className="os-list-item__title block">
                    {entry.actor_email || 'System'} {ACTION_LABELS[entry.action] ?? entry.action}
                    {entry.target_email && entry.target_email !== entry.actor_email ? ` · ${entry.target_email}` : ''}
                  </span>
                  <span className="os-list-item__meta">
                    {timeAgo(entry.created_at)}
                    {entry.site ? ` · ${PLATFORM_BY_ID[entry.site as SiteId]?.brand ?? entry.site}` : ''}
                  </span>
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <ResetPassword
        account={resetFor}
        onClose={() => setResetFor(null)}
        onReset={async (password, mustChange) => {
          if (!resetFor) return false;
          const done = await act(
            () => client.request(`${base}/users/${resetFor.id}/password`, {
              method: 'POST',
              body: { new_password: password, must_change_password: mustChange },
            }),
            `New password set for ${resetFor.email}; their sessions ended.`,
          );
          if (done) setResetFor(null);
          return done;
        }}
      />

      <Modal
        open={deleteFor !== null}
        title={deleteFor ? `Delete ${deleteFor.email}?` : ''}
        onClose={() => setDeleteFor(null)}
        actions={(
          <>
            <button type="button" className="os-btn os-btn--outline" onClick={() => setDeleteFor(null)}>Cancel</button>
            <button
              type="button"
              className="os-btn os-btn--danger"
              onClick={async () => {
                if (!deleteFor) return;
                const target = deleteFor;
                setDeleteFor(null);
                await act(() => client.request(`${base}/users/${target.id}`, { method: 'DELETE' }), `Deleted ${target.email}.`);
              }}
            >
              Delete account
            </button>
          </>
        )}
      >
        <p>
          {deleteFor?.site === 'all'
            ? 'This account and the progress saved to it are deleted, for every course. This cannot be undone.'
            : `This ${PLATFORM_BY_ID[(deleteFor?.site ?? site) as SiteId]?.brand ?? 'site'} account and the progress saved to it are deleted. This cannot be undone.`}
        </p>
      </Modal>
    </div>
  );
}

function AddAccount({ site, onCreate }: {
  site: SiteId;
  onCreate: (body: { email: string; full_name: string; password: string; role: string; site: string; must_change_password: boolean }) => Promise<boolean>;
}) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  // The course a new learner is enrolled in. This console's own to begin with,
  // because that is usually the one in mind — but any can be chosen.
  const [target, setTarget] = useState<string>(site);
  const [mustChange, setMustChange] = useState(true);
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    const created = await onCreate({
      email: email.trim(), full_name: name.trim(), password, role,
      site: role === 'admin' ? 'all' : target, must_change_password: mustChange,
    });
    setBusy(false);
    if (created) {
      setEmail('');
      setName('');
      setPassword('');
      setRole('student');
      setTarget(site);
      setMustChange(true);
    }
  };

  return (
    <section className="os-card os-card--pad" aria-labelledby={`${site}-add-account`}>
      <div className="os-card__head">
        <div>
          <h2 id={`${site}-add-account`} className="os-card__title">Add an account</h2>
          <p className="os-card__subtitle">
            The password is shown so you can pass it on. It is stored only as an argon2id hash and can
            never be read back.
          </p>
        </div>
        <UserPlus size={20} aria-hidden style={{ color: 'var(--platform-accent)' }} />
      </div>
      <form className="grid gap-3 sm:grid-cols-2" onSubmit={submit} autoComplete="off">
        <div className="os-field content-start">
          <label className="os-label" htmlFor={`${site}-new-email`}>Email</label>
          <input id={`${site}-new-email`} className="os-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="os-field content-start">
          <label className="os-label" htmlFor={`${site}-new-name`}>Full name</label>
          <input id={`${site}-new-name`} className="os-input" type="text" placeholder="Optional" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="os-field content-start">
          <label className="os-label" htmlFor={`${site}-new-password`}>Password</label>
          <div className="flex gap-2">
            <input
              id={`${site}-new-password`}
              className="os-input"
              type="text"
              required
              placeholder="At least 12 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-describedby={`${site}-new-password-hint`}
            />
            <button type="button" className="os-btn os-btn--outline os-btn--sm" style={{ minHeight: 46 }} onClick={() => setPassword(generatePassword())}>
              Generate
            </button>
          </div>
          <span id={`${site}-new-password-hint`} className="os-hint">12+ characters with three of: lower case, upper case, digits, symbols — or 20+ characters.</span>
        </div>
        <div className="os-field content-start">
          <label className="os-label" htmlFor={`${site}-new-role`}>Role</label>
          <select id={`${site}-new-role`} className="os-select" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">Learner</option>
            <option value="admin">Administrator</option>
          </select>
        </div>
        <div className="os-field content-start">
          <label className="os-label" htmlFor={`${site}-new-site`}>Course</label>
          <select
            id={`${site}-new-site`}
            className="os-select"
            value={role === 'admin' ? 'all' : target}
            disabled={role === 'admin'}
            onChange={(e) => setTarget(e.target.value)}
            aria-describedby={`${site}-new-site-hint`}
          >
            {role === 'admin'
              ? <option value="all">Every course</option>
              : PLATFORMS.map((one) => <option key={one.id} value={one.id}>{AREA_LABEL[one.id]}</option>)}
          </select>
          <span id={`${site}-new-site-hint`} className="os-hint">
            {role === 'admin'
              ? 'Administrators open every course with one password.'
              : 'One account for the whole academy, enrolled in this course. Add more courses from the Admin Dashboard.'}
          </span>
        </div>
        <label className="flex items-center gap-2 text-sm sm:col-span-2" style={{ color: 'var(--os-text-secondary)' }}>
          <input type="checkbox" checked={mustChange} onChange={(e) => setMustChange(e.target.checked)} />
          Ask for a new password at first sign-in
        </label>
        <div className="sm:col-span-2">
          <button type="submit" className="os-btn os-btn--platform os-btn--sm" disabled={busy || !email || !password}>
            <UserPlus size={15} aria-hidden />
            {busy ? 'Creating…' : 'Create account'}
          </button>
        </div>
      </form>
    </section>
  );
}

function ResetPassword({ account, onClose, onReset }: {
  account: AccountRow | null;
  onClose: () => void;
  onReset: (password: string, mustChange: boolean) => Promise<boolean>;
}) {
  const [password, setPassword] = useState('');
  const [mustChange, setMustChange] = useState(true);
  const [busy, setBusy] = useState(false);

  const close = () => {
    setPassword('');
    setMustChange(true);
    onClose();
  };

  return (
    <Modal
      open={account !== null}
      title={account ? `New password for ${account.email}` : ''}
      onClose={close}
      actions={(
        <>
          <button type="button" className="os-btn os-btn--outline" onClick={close}>Cancel</button>
          <button
            type="button"
            className="os-btn os-btn--primary"
            disabled={busy || !password}
            onClick={async () => {
              setBusy(true);
              const done = await onReset(password, mustChange);
              setBusy(false);
              if (done) {
                setPassword('');
                setMustChange(true);
              }
            }}
          >
            {busy ? 'Saving…' : 'Set password'}
          </button>
        </>
      )}
    >
      <div className="grid gap-3">
        <p>Setting a new password signs this account out everywhere.</p>
        <div className="flex gap-2">
          <label className="sr-only" htmlFor="reset-password">New password</label>
          <input id="reset-password" className="os-input" type="text" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="off" />
          <button type="button" className="os-btn os-btn--outline os-btn--sm" style={{ minHeight: 46 }} onClick={() => setPassword(generatePassword())}>
            Generate
          </button>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={mustChange} onChange={(e) => setMustChange(e.target.checked)} />
          Ask for a new password at next sign-in
        </label>
      </div>
    </Modal>
  );
}
