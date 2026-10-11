import { useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle, ArrowLeft, Check, CheckCircle2, ClipboardX, Copy, KeyRound, Lock, Mail, Pencil,
  Trash2, Unlock, UserMinus, UserPlus,
} from 'lucide-react';
import {
  adminApi, type AccountChanges, type AdminEnrollment, type AdminProduct, type AdminUserDetail,
} from '@/shared/admin/api';
import { ApiError } from '@/shared/auth/api';
import { Modal } from '@/shared/components/Modal';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { AREA_LABEL } from '@/shared/courses/catalog';
import { generatePassword } from '@/shared/utilities/password';
import {
  AccountState, AdminPage, EnrollmentState, SourceLabel, Table, courseName, coursesOpenedBy,
  formatDay, formatWhen, useAdminData,
} from './AdminShell';

/**
 * /admin/users/:id — one account, and everything an administrator may do to
 * it: edit it, replace its password, change what it may do, give and withdraw
 * courses, end it. Every one of those is a server call that checks the
 * administrator's session and writes to the audit log; this page only asks.
 *
 * A password is never read here, because it cannot be read anywhere: the
 * server keeps a hash. It can only be replaced, and the replacement is shown
 * once, on this screen.
 */
export default function AdminUserPage() {
  const { id } = useParams();
  const userId = Number(id);
  return (
    <AdminPage
      title="User"
      actions={<Link to="/admin/users" className="os-btn os-btn--ghost os-btn--sm"><ArrowLeft size={15} aria-hidden /> All users</Link>}
    >
      {Number.isInteger(userId) && userId > 0
        ? <UserDetail userId={userId} />
        : <ErrorState title="No such user" message="This address does not name an account." />}
    </AdminPage>
  );
}

type Dialog = 'edit' | 'password' | 'delete' | 'grant' | 'exams' | null;

function UserDetail({ userId }: { userId: number }) {
  const { data, error, reload } = useAdminData(() => adminApi.user(userId), `user:${userId}`);
  const courses = useAdminData(() => adminApi.courses(), 'courses');
  const [dialog, setDialog] = useState<Dialog>(null);
  const [revoking, setRevoking] = useState<AdminEnrollment | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (error && !data) {
    return <ErrorState title={error === 'No such user.' ? 'No such user' : 'This account could not be loaded'} message={error} onRetry={reload} />;
  }
  if (!data) return <LoadingState label="Loading the account…" />;

  const { account } = data;
  const isAdmin = account.role === 'admin';
  const products = courses.data ?? [];

  const done = (message: string) => {
    setNotice(message);
    setFailure(null);
    reload();
  };

  /** One administrative call, with its answer shown on the page. */
  const run = async (work: () => Promise<unknown>, message: string) => {
    setBusy(true);
    setFailure(null);
    try {
      await work();
      done(message);
    } catch (err) {
      setFailure(err instanceof ApiError ? err.detail : 'That did not work.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-5">
      {notice && (
        <div className="os-alert os-alert--success" role="status">
          <CheckCircle2 size={18} aria-hidden />
          <p>{notice}</p>
        </div>
      )}
      {failure && (
        <div className="os-alert os-alert--error" role="alert">
          <AlertTriangle size={18} aria-hidden />
          <p>{failure}</p>
        </div>
      )}

      {/* ---------------------------------------------------------- account */}
      <section className="os-card os-card--pad" aria-labelledby="account-title">
        <div className="os-card__head">
          <div className="min-w-0">
            <h2 id="account-title" className="os-card__title">{account.name || account.email}</h2>
            <p className="os-card__subtitle">{account.email}</p>
          </div>
          <span className="flex flex-wrap gap-2">
            {isAdmin && <span className="os-badge adm-badge--admin">Administrator</span>}
            <AccountState active={account.is_active} locked={account.is_locked} />
          </span>
        </div>
        <dl className="adm-dl">
          <div><dt>Account id</dt><dd className="os-mono">{account.id}</dd></div>
          <div><dt>Email address</dt><dd>{account.email_verified_at ? `Verified ${formatDay(account.email_verified_at)}` : 'Not verified'}</dd></div>
          <div><dt>Created</dt><dd>{formatWhen(account.created_at)} · {account.signup_source === 'self' ? 'signed up' : 'by an administrator'}</dd></div>
          <div><dt>Last sign-in</dt><dd>{formatWhen(account.last_login_at)}</dd></div>
          <div><dt>Password</dt><dd>{account.must_change_password ? 'Must be changed at next sign-in' : 'Set by the account'}</dd></div>
          {account.approval_status !== 'approved' && (
            <div>
              <dt>Standing</dt>
              <dd>
                <span className="os-badge os-badge--warning">{account.approval_status}</span>
                {' '}from the old sign-up flow — this account reaches nothing until it is restored.
              </dd>
            </div>
          )}
        </dl>
        {account.admin_note && (
          <p className="adm-note-box" aria-label="Administrator's note">{account.admin_note}</p>
        )}
        {!account.academy_wide && (
          <div className="os-alert os-alert--warning mt-4" role="note">
            <AlertTriangle size={18} aria-hidden />
            <p>
              This account belongs to a single site: its address is also an administrator&apos;s, so it could not be
              made academy-wide. It can only hold that site&apos;s course.
            </p>
          </div>
        )}

        <div className="adm-actions">
          <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => { setNotice(null); setDialog('edit'); }}>
            <Pencil size={15} aria-hidden /> Edit account
          </button>
          <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => { setNotice(null); setDialog('password'); }}>
            <KeyRound size={15} aria-hidden /> Set a new password
          </button>
          {account.is_locked && (
            <button type="button" className="os-btn os-btn--outline os-btn--sm" disabled={busy}
              onClick={() => void run(() => adminApi.unlockUser(account.id), 'The account is unlocked.')}>
              <Unlock size={15} aria-hidden /> Unlock
            </button>
          )}
          {account.is_active ? (
            <button type="button" className="os-btn os-btn--outline os-btn--sm" disabled={busy}
              onClick={() => void run(() => adminApi.updateUser(account.id, { is_active: false }),
                'The account is deactivated and its sessions are ended.')}>
              <UserMinus size={15} aria-hidden /> Deactivate
            </button>
          ) : (
            <button type="button" className="os-btn os-btn--outline os-btn--sm" disabled={busy}
              onClick={() => void run(() => adminApi.updateUser(account.id, { is_active: true }),
                'The account is active again.')}>
              <UserPlus size={15} aria-hidden /> Reactivate
            </button>
          )}
          {account.approval_status !== 'approved' && (
            <button type="button" className="os-btn os-btn--outline os-btn--sm" disabled={busy}
              data-testid="restore-access"
              onClick={() => void run(() => adminApi.restoreAccess(account.id),
                'The account can reach its courses again.')}>
              <CheckCircle2 size={15} aria-hidden /> Restore access
            </button>
          )}
          <button type="button" className="os-btn os-btn--outline os-btn--sm" disabled={busy}
            data-testid="send-setup-link"
            onClick={() => void run(() => adminApi.sendSetupLink(account.id),
              'A link for setting a password has been sent.')}>
            <Mail size={15} aria-hidden /> Send a setup link
          </button>
          <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={() => { setNotice(null); setDialog('delete'); }}>
            <Trash2 size={15} aria-hidden /> Delete permanently
          </button>
        </div>
        <p className="os-hint mt-3">
          Deactivating keeps everything and closes the door — the account cannot sign in until it is
          reactivated, and its courses, progress and examination history are untouched. Deleting
          removes the account itself. Both are recorded.
        </p>
      </section>

      {/* ----------------------------------------------------- course access */}
      <CourseAccess
        account={account}
        enrollments={data.enrollments}
        products={products}
        loadingCourses={!courses.data && !courses.error}
        busy={busy}
        onGrant={() => { setNotice(null); setDialog('grant'); }}
        onRevoke={(row) => { setNotice(null); setRevoking(row); }}
      />

      <div className="os-two-col">
        <section className="os-card os-card--pad" aria-labelledby="progress-title">
          <h2 id="progress-title" className="os-card__title mb-3">Saved progress</h2>
          {data.progress.length === 0 ? <p className="os-hint">Nothing saved to the account yet.</p> : (
            <Table head={['Learning area', 'Last saved', 'Saves']} caption="Saved progress">
              {data.progress.map((row) => (
                <tr key={row.platform}>
                  <td>{AREA_LABEL[row.platform] ?? row.platform}</td>
                  <td>{formatWhen(row.updated_at)}</td>
                  <td>{row.revision}</td>
                </tr>
              ))}
            </Table>
          )}
          <p className="os-hint mt-2">Progress is kept when a course is revoked, and returns if it is granted again.</p>
          <div className="adm-actions">
            <button type="button" className="os-btn os-btn--ghost os-btn--sm"
              onClick={() => { setNotice(null); setDialog('exams'); }}>
              <ClipboardX size={15} aria-hidden /> Reset Exam Hall results
            </button>
          </div>
        </section>

        <section className="os-card os-card--pad" aria-labelledby="purchases-title">
          <div className="os-card__head">
            <h2 id="purchases-title" className="os-card__title">Purchases</h2>
          </div>
          {data.purchases.length === 0 ? <p className="os-hint">No purchases.</p> : (
            <Table head={['Purchase', 'Course', 'Status', 'Price', 'Created']} caption="Purchases">
              {data.purchases.map((row) => (
                <tr key={row.id}>
                  <td className="os-mono">{row.id}{row.environment !== 'production' && <div className="os-hint">{row.environment}</div>}</td>
                  <td>{row.course}</td>
                  <td>{row.status.replace(/_/g, ' ')}</td>
                  <td>${row.price_usd}</td>
                  <td>{formatDay(row.created_at)}</td>
                </tr>
              ))}
            </Table>
          )}
        </section>
      </div>

      {/* --------------------------------------------------------- history */}
      <section className="os-card os-card--pad" aria-labelledby="history-title">
        <div className="os-card__head">
          <div>
            <h2 id="history-title" className="os-card__title">Account history</h2>
            <p className="os-card__subtitle">
              What has happened to this account — administrators&apos; changes and its own sign-ins, newest first.
            </p>
          </div>
          <Link to={`/admin/audit?q=${encodeURIComponent(account.email)}`} className="os-btn os-btn--ghost os-btn--sm">
            Full audit trail
          </Link>
        </div>
        {data.history.length === 0 ? <p className="os-hint">Nothing recorded yet.</p> : (
          <ol className="adm-timeline">
            {data.history.map((entry) => (
              <li key={entry.id}>
                <span className="adm-timeline__when">{formatWhen(entry.at)}</span>
                <span className="adm-timeline__what">
                  <strong>{entry.action.replace(/[._]/g, ' ')}</strong>
                  <span className="os-hint"> by {entry.actor}</span>
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <EditAccountDialog
        open={dialog === 'edit'}
        account={account}
        onClose={() => setDialog(null)}
        onSaved={(message) => { setDialog(null); done(message); }}
      />
      <PasswordDialog
        open={dialog === 'password'}
        account={account}
        onClose={() => setDialog(null)}
        onSaved={(message) => { setDialog(null); done(message); }}
      />
      <DeleteDialog
        open={dialog === 'delete'}
        account={account}
        enrollments={data.enrollments.length}
        purchases={data.purchases.length}
        onClose={() => setDialog(null)}
      />
      <ExamResetDialog
        open={dialog === 'exams'}
        account={account}
        onClose={() => setDialog(null)}
        onDone={(message) => { setDialog(null); done(message); }}
      />
      <GrantDialog
        open={dialog === 'grant'}
        account={account}
        courses={products.filter((p) => p.available && !data.enrollments.some(
          (e) => e.course?.slug === p.slug && e.status === 'active' && e.counts_here))}
        loading={!courses.data && !courses.error}
        onClose={() => setDialog(null)}
        onDone={(message) => { setDialog(null); done(message); }}
      />
      <RevokeDialog
        enrollment={revoking}
        account={account}
        onClose={() => setRevoking(null)}
        onDone={(message) => { setRevoking(null); done(message); }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------------ */

/**
 * Every course the academy sells, and what this account has of it: active,
 * withdrawn, or never enrolled. One product may open several courses, so the
 * courses it opens are named under it.
 */
function CourseAccess({ account, enrollments, products, loadingCourses, busy, onGrant, onRevoke }: {
  account: AdminUserDetail['account'];
  enrollments: AdminEnrollment[];
  products: AdminProduct[];
  loadingCourses: boolean;
  busy: boolean;
  onGrant: () => void;
  onRevoke: (row: AdminEnrollment) => void;
}) {
  const isAdmin = account.role === 'admin';
  const byProduct = new Map(enrollments.map((row) => [row.course?.slug, row]));

  return (
    <section className="os-card os-card--pad" aria-labelledby="access-title">
      <div className="os-card__head">
        <div>
          <h2 id="access-title" className="os-card__title">Course access</h2>
          <p className="os-card__subtitle">
            {isAdmin ? 'Administrators open every course; they are never enrolled.'
              : 'What this account may open, and how it came to.'}
          </p>
        </div>
        {!isAdmin && (
          <button type="button" className="os-btn os-btn--primary os-btn--sm" onClick={onGrant} disabled={busy}>
            <UserPlus size={15} aria-hidden /> Grant a course
          </button>
        )}
      </div>

      {loadingCourses ? <LoadingState label="Loading courses…" /> : (
        <Table head={['Course', 'Access', 'Source', 'Enrolled', 'By', 'Note', '']} caption="Course access">
          {products.map((product) => {
            const row = byProduct.get(product.slug);
            const opens = coursesOpenedBy(product.slug);
            const active = isAdmin || (row?.status === 'active' && row.counts_here);
            return (
              <tr key={product.slug}>
                <td>
                  <Link className="os-link" to={`/admin/courses/${product.slug}`}>{courseName(product)}</Link>
                  {opens.length > 1 && <div className="os-hint">{opens.join(' · ')}</div>}
                </td>
                <td>
                  {isAdmin ? <span className="os-badge adm-badge--admin">Administrator</span>
                    : row ? <EnrollmentState row={row} />
                      : <span className="os-hint">Not enrolled</span>}
                </td>
                <td>{row ? <SourceLabel source={row.source} /> : '—'}</td>
                <td>
                  {row ? formatDay(row.enrolled_at) : '—'}
                  {row?.revoked_at && <div className="os-hint">withdrawn {formatDay(row.revoked_at)}</div>}
                </td>
                <td>{row?.purchase ? <span className="os-mono">{row.purchase.id}</span> : row?.granted_by ?? '—'}</td>
                <td className="adm-note">{row?.reason || '—'}</td>
                <td>
                  {!isAdmin && active && row && (
                    <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={() => onRevoke(row)}>
                      Revoke…
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </Table>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------------ */

function Field({ label, htmlFor, hint, children }: {
  label: string; htmlFor: string; hint?: ReactNode; children: ReactNode;
}) {
  return (
    <div className="os-field">
      <label className="os-label" htmlFor={htmlFor}>{label}</label>
      {children}
      {hint && <span className="os-hint">{hint}</span>}
    </div>
  );
}

function EditAccountDialog({ open, account, onClose, onSaved }: {
  open: boolean;
  account: AdminUserDetail['account'];
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const [name, setName] = useState(account.name);
  const [email, setEmail] = useState(account.email);
  const [role, setRole] = useState(account.role as 'student' | 'admin');
  const [verified, setVerified] = useState(account.email_verified_at !== null);
  const [note, setNote] = useState(account.admin_note);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const close = () => {
    setName(account.name);
    setEmail(account.email);
    setRole(account.role as 'student' | 'admin');
    setVerified(account.email_verified_at !== null);
    setNote(account.admin_note);
    setError(null);
    onClose();
  };

  const submit = async () => {
    const changes: AccountChanges = {};
    if (name.trim() !== account.name) changes.full_name = name.trim();
    if (email.trim().toLowerCase() !== account.email) changes.email = email.trim();
    if (role !== account.role) changes.role = role;
    if (verified !== (account.email_verified_at !== null)) changes.email_verified = verified;
    if (note.trim() !== account.admin_note) changes.admin_note = note.trim();
    if (Object.keys(changes).length === 0) {
      close();
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await adminApi.updateUser(account.id, changes);
      onSaved('The account is updated.');
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'The account could not be updated.');
    } finally {
      setBusy(false);
    }
  };

  const roleChanged = role !== account.role;
  return (
    <Modal
      open={open}
      title="Edit account"
      onClose={close}
      actions={(
        <>
          <button type="button" className="os-btn os-btn--outline" onClick={close}>Cancel</button>
          <button type="button" className="os-btn os-btn--primary" onClick={() => void submit()} disabled={busy}>
            {busy ? 'Saving…' : 'Save changes'}
          </button>
        </>
      )}
    >
      <div className="grid gap-3">
        <Field label="Full name" htmlFor="edit-name">
          <input id="edit-name" className="os-input" value={name} maxLength={120} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field
          label="Email address"
          htmlFor="edit-email"
          hint="This is what they sign in with. A new address counts as unverified until it is verified again."
        >
          <input id="edit-email" className="os-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="Role" htmlFor="edit-role" hint={roleChanged && role === 'admin'
          ? 'An administrator opens every course and every part of this console.'
          : 'Learners open the courses they are enrolled in.'}>
          <select id="edit-role" className="os-input" value={role} onChange={(e) => setRole(e.target.value as 'student' | 'admin')}>
            <option value="student">Learner</option>
            <option value="admin">Administrator</option>
          </select>
        </Field>
        <label className="adm-radio">
          <input type="checkbox" checked={verified} onChange={(e) => setVerified(e.target.checked)} />
          <span>Email address is verified</span>
        </label>
        <Field label="Internal note" htmlFor="edit-note" hint="For administrators only. The learner never sees it.">
          <textarea id="edit-note" className="os-input" rows={3} maxLength={2000} value={note} onChange={(e) => setNote(e.target.value)} />
        </Field>
      </div>
      {roleChanged && (
        <div className="os-alert os-alert--warning mt-3" role="note">
          <AlertTriangle size={18} aria-hidden />
          <p>
            {role === 'admin'
              ? 'This gives the account full control of the academy, including other accounts.'
              : 'This takes away administrative access. Their courses are whatever they are enrolled in.'}
          </p>
        </div>
      )}
      {error && <p className="os-hint mt-3" role="alert" style={{ color: 'var(--os-error)' }}>{error}</p>}
    </Modal>
  );
}

/** Replacing a password: generated or typed, shown once, hashed by the server. */
function PasswordDialog({ open, account, onClose, onSaved }: {
  open: boolean;
  account: AdminUserDetail['account'];
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const [mode, setMode] = useState<'generate' | 'manual'>('generate');
  const [password, setPassword] = useState('');
  const [mustChange, setMustChange] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [set, setSet] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const close = () => {
    setMode('generate');
    setPassword('');
    setMustChange(true);
    setError(null);
    setSet(null);
    setCopied(false);
    onClose();
  };

  const submit = async () => {
    const value = mode === 'generate' && !password ? generatePassword() : password;
    if (!value) {
      setError('Choose or generate a password first.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await adminApi.setPassword(account.id, value, mustChange);
      setSet(value);
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'The password could not be set.');
    } finally {
      setBusy(false);
    }
  };

  if (set) {
    return (
      <Modal
        open={open}
        title="New password set"
        onClose={() => { onSaved('The password was replaced and every session of that account ended.'); close(); }}
        actions={(
          <button type="button" className="os-btn os-btn--primary"
            onClick={() => { onSaved('The password was replaced and every session of that account ended.'); close(); }}>
            Done
          </button>
        )}
      >
        <p className="mb-3">
          <strong>{account.email}</strong> signs in with this from now on. Every session that account had
          is ended. This is the only time the password is shown.
        </p>
        <div className="os-field">
          <span className="os-label" id="set-password-label">Password</span>
          <div className="os-copyfield">
            <output className="os-copyfield__value os-mono" aria-labelledby="set-password-label" data-testid="set-password">{set}</output>
            <button
              type="button"
              className="os-btn os-btn--outline os-btn--sm"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(set);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 2000);
                } catch {
                  setCopied(false);
                }
              }}
            >
              {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      open={open}
      title="Set a new password"
      onClose={close}
      actions={(
        <>
          <button type="button" className="os-btn os-btn--outline" onClick={close}>Cancel</button>
          <button type="button" className="os-btn os-btn--primary" onClick={() => void submit()} disabled={busy}>
            {busy ? 'Setting…' : 'Set password'}
          </button>
        </>
      )}
    >
      <p className="mb-3">
        The existing password cannot be read — the server keeps only a hash of it. You can replace it;
        the new one is shown once, here.
      </p>
      <fieldset className="adm-fieldset">
        <legend className="sr-only">How to choose the password</legend>
        <label className="adm-radio">
          <input type="radio" name="reset-mode" checked={mode === 'generate'}
            onChange={() => { setMode('generate'); setPassword(''); }} />
          <span>Generate a secure password</span>
        </label>
        <label className="adm-radio">
          <input type="radio" name="reset-mode" checked={mode === 'manual'}
            onChange={() => { setMode('manual'); setPassword(''); }} />
          <span>Set one myself</span>
        </label>
        {mode === 'generate' ? (
          <div className="os-field mt-2">
            <div className="os-copyfield">
              <output className="os-copyfield__value os-mono" aria-label="Generated password">
                {password || '— generated when you set it —'}
              </output>
              <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => setPassword(generatePassword())}>
                <KeyRound size={15} aria-hidden /> Generate
              </button>
            </div>
          </div>
        ) : (
          <div className="os-field mt-2">
            <label className="os-label" htmlFor="reset-password">Temporary password</label>
            <input id="reset-password" className="os-input" type="text" value={password} autoComplete="off"
              onChange={(e) => setPassword(e.target.value)} />
            <span className="os-hint">
              At least 12 characters, with three of: lower case, upper case, digits, symbols — or simply 20+.
            </span>
          </div>
        )}
        <label className="adm-radio mt-2">
          <input type="checkbox" checked={mustChange} onChange={(e) => setMustChange(e.target.checked)} />
          <span>Ask for a new password at next sign-in</span>
        </label>
      </fieldset>
      {error && <p className="os-hint mt-3" role="alert" style={{ color: 'var(--os-error)' }}>{error}</p>}
    </Modal>
  );
}

/** Deleting an account: what goes, what stays, and a name typed to be sure. */
function DeleteDialog({ open, account, enrollments, purchases, onClose }: {
  open: boolean;
  account: AdminUserDetail['account'];
  enrollments: number;
  purchases: number;
  onClose: () => void;
}) {
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const close = () => {
    setTyped('');
    setError(null);
    onClose();
  };

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      await adminApi.deleteUser(account.id);
      navigate('/admin/users', { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'The account could not be deleted.');
      setBusy(false);
    }
  };

  return (
    <Modal
      open={open}
      title="Delete this account permanently?"
      onClose={close}
      actions={(
        <>
          <button type="button" className="os-btn os-btn--outline" onClick={close}>Cancel</button>
          <button type="button" className="os-btn os-btn--danger" disabled={busy || typed.trim().toLowerCase() !== account.email}
            onClick={() => void submit()}>
            <Trash2 size={15} aria-hidden /> {busy ? 'Deleting…' : 'Delete permanently'}
          </button>
        </>
      )}
    >
      <p className="mb-3">
        Deactivating is almost always the better choice: it closes the account and keeps everything.
        Deleting cannot be undone.
      </p>
      <p className="os-label mb-1">What is deleted with it</p>
      <ul className="adm-list mb-3">
        <li>the account and its password</li>
        <li>{enrollments} enrollment{enrollments === 1 ? '' : 's'}, including any that are active</li>
        <li>saved progress in every course</li>
        <li>examination attempts, papers and answers</li>
        <li>its sessions and unused email links</li>
      </ul>
      <p className="os-label mb-1">What is kept</p>
      <ul className="adm-list mb-3">
        <li>{purchases} purchase{purchases === 1 ? '' : 's'} and their payments, with no account attached</li>
        <li>the audit log and the commerce ledger, which name the address</li>
      </ul>
      <div className="os-field">
        <label className="os-label" htmlFor="delete-confirm">
          Type <span className="os-mono">{account.email}</span> to confirm
        </label>
        <input id="delete-confirm" className="os-input" value={typed} autoComplete="off"
          onChange={(e) => setTyped(e.target.value)} />
      </div>
      {error && <p className="os-hint mt-3" role="alert" style={{ color: 'var(--os-error)' }}>{error}</p>}
    </Modal>
  );
}

function GrantDialog({ open, account, courses, loading, onClose, onDone }: {
  open: boolean;
  account: AdminUserDetail['account'];
  courses: AdminProduct[];
  loading: boolean;
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  const [slug, setSlug] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chosen = courses.find((c) => c.slug === slug) ?? null;
  const opens = chosen ? coursesOpenedBy(chosen.slug) : [];

  const close = () => {
    setSlug('');
    setNote('');
    setError(null);
    onClose();
  };

  const submit = async () => {
    if (!chosen) return;
    setBusy(true);
    setError(null);
    try {
      await adminApi.grant(account.id, chosen.slug, note.trim());
      setSlug('');
      setNote('');
      onDone(`${courseName(chosen)} granted to ${account.name || account.email}.`);
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'The course could not be granted.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      open={open}
      title="Grant a course"
      onClose={close}
      actions={(
        <>
          <button type="button" className="os-btn os-btn--outline" onClick={close}>Cancel</button>
          <button type="button" className="os-btn os-btn--primary" onClick={() => void submit()} disabled={!chosen || busy}>
            {busy ? 'Granting…' : 'Grant access'}
          </button>
        </>
      )}
    >
      <p className="mb-3">
        Give <strong>{account.name || account.email}</strong> a course without a payment. They can open it straight
        away, and are emailed that it was added.
      </p>
      {loading ? <LoadingState label="Loading courses…" /> : courses.length === 0 ? (
        <p className="os-hint">This account already holds every course that is available.</p>
      ) : (
        <div className="grid gap-3">
          <Field label="Course" htmlFor="grant-course">
            <select id="grant-course" className="os-input" value={slug} onChange={(e) => setSlug(e.target.value)}>
              <option value="">Choose a course…</option>
              {courses.map((c) => <option key={c.slug} value={c.slug}>{courseName(c)}</option>)}
            </select>
          </Field>
          {opens.length > 1 && (
            <p className="os-hint" role="note">
              This is one enrollment that opens all {opens.length} technology courses: {opens.join(', ')}.
            </p>
          )}
          <Field label="Internal note (optional)" htmlFor="grant-note"
            hint="Recorded with your name and the time. Never shown to the learner.">
            <textarea id="grant-note" className="os-input" rows={2} maxLength={1000} value={note}
              onChange={(e) => setNote(e.target.value)} placeholder="e.g. Scholarship approved by the director" />
          </Field>
        </div>
      )}
      {error && <p className="os-hint mt-3" role="alert" style={{ color: 'var(--os-error)' }}>{error}</p>}
    </Modal>
  );
}

function RevokeDialog({ enrollment, account, onClose, onDone }: {
  enrollment: AdminEnrollment | null;
  account: AdminUserDetail['account'];
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const name = enrollment?.course ? courseName(enrollment.course) : 'this course';

  const close = () => {
    setNote('');
    setError(null);
    onClose();
  };

  const submit = async () => {
    if (!enrollment) return;
    setBusy(true);
    setError(null);
    try {
      await adminApi.revoke(enrollment.id, note.trim());
      setNote('');
      onDone(`${name} revoked from ${account.name || account.email}.`);
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'The course could not be revoked.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      open={enrollment !== null}
      title="Revoke course access?"
      onClose={close}
      actions={(
        <>
          <button type="button" className="os-btn os-btn--outline" onClick={close}>Cancel</button>
          <button type="button" className="os-btn os-btn--danger" onClick={() => void submit()} disabled={busy}>
            <Lock size={15} aria-hidden /> {busy ? 'Revoking…' : 'Revoke access'}
          </button>
        </>
      )}
    >
      <p className="mb-3">
        <strong>{account.name || account.email}</strong> loses access to <strong>{name}</strong> immediately. The
        enrollment record and their progress are kept, and return if the course is granted again.
      </p>
      {enrollment?.source === 'purchase' && (
        <p className="os-hint mb-3" role="note">
          This course was paid for. Revoking it does not refund the payment — refunds are handled in Payments.
        </p>
      )}
      <Field label="Internal note (optional)" htmlFor="revoke-note">
        <textarea id="revoke-note" className="os-input" rows={2} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} />
      </Field>
      {error && <p className="os-hint mt-3" role="alert" style={{ color: 'var(--os-error)' }}>{error}</p>}
    </Modal>
  );
}

/**
 * Clearing a learner's Exam Hall papers.
 *
 * The papers and their answers go; the account, its courses and its lesson
 * progress stay. There is no undo, so the administrator says so first.
 */
function ExamResetDialog({ open, account, onClose, onDone }: {
  open: boolean;
  account: AdminUserDetail['account'];
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      await adminApi.resetExamResults(account.id);
      onDone(`Every Exam Hall paper of ${account.email} has been cleared.`);
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'That did not work.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      open={open}
      title="Reset Exam Hall results?"
      onClose={onClose}
      actions={(
        <>
          <button type="button" className="os-btn os-btn--outline" onClick={onClose}>Cancel</button>
          <button type="button" className="os-btn os-btn--danger" onClick={() => void submit()} disabled={busy}>
            {busy ? 'Clearing…' : 'Clear the results'}
          </button>
        </>
      )}
    >
      <p className="os-hint">
        Every paper {account.email} has sat, and every answer on it, is deleted. The account, its
        courses and its lesson progress are untouched, and the change is recorded in the audit log.
        This cannot be undone.
      </p>
      {error && <p className="os-hint mt-3" role="alert" style={{ color: 'var(--os-error)' }}>{error}</p>}
    </Modal>
  );
}
