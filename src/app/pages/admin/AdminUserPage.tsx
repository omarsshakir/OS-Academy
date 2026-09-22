import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, CheckCircle2, Plus, ShieldCheck } from 'lucide-react';
import { adminApi, type AdminEnrollment, type AdminProduct, type AdminUserDetail } from '@/shared/admin/api';
import { ApiError } from '@/shared/auth/api';
import { Modal } from '@/shared/components/Modal';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { AREA_LABEL } from '@/shared/courses/catalog';
import {
  AccountState, AdminPage, EnrollmentState, SourceLabel, Table, courseName, coursesOpenedBy, formatDay, formatWhen,
  useAdminData,
} from './AdminShell';

/**
 * /admin/users/:id — one account: who it is, every course it holds or held
 * and how, its saved progress and its purchases. Courses are granted and
 * withdrawn here, each behind a confirmation; the server records who did it,
 * when, and any note, and rejects a duplicate or an unavailable course.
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

function UserDetail({ userId }: { userId: number }) {
  const { data, error, reload } = useAdminData(() => adminApi.user(userId), `user:${userId}`);
  const courses = useAdminData(() => adminApi.courses(), 'courses');
  const [granting, setGranting] = useState(false);
  const [revoking, setRevoking] = useState<AdminEnrollment | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  if (error && !data) {
    return <ErrorState title={error === 'No such user.' ? 'No such user' : 'This account could not be loaded'} message={error} onRetry={reload} />;
  }
  if (!data) return <LoadingState label="Loading the account…" />;

  const { account } = data;
  const isAdmin = account.role === 'admin';
  const held = new Set(data.enrollments.filter((e) => e.status === 'active' && e.counts_here).map((e) => e.course?.slug));
  const grantable = (courses.data ?? []).filter((p) => p.available && !held.has(p.slug));

  const done = (message: string) => {
    setNotice(message);
    reload();
  };

  return (
    <div className="grid gap-5">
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
          {account.must_change_password && <div><dt>Password</dt><dd>Must be changed at next sign-in</dd></div>}
        </dl>
        {!account.academy_wide && (
          <div className="os-alert os-alert--warning mt-4" role="note">
            <AlertTriangle size={18} aria-hidden />
            <p>
              This account belongs to a single site: its address is also an administrator&apos;s, so it could not be
              made academy-wide. It can only hold that site&apos;s course.
            </p>
          </div>
        )}
        <p className="os-hint mt-4">
          Passwords, deactivation and account details are managed in the{' '}
          <Link className="os-link" to="/turkish/accounts">accounts console</Link>.
        </p>
      </section>

      <section className="os-card os-card--pad" aria-labelledby="courses-title">
        <div className="os-card__head">
          <div>
            <h2 id="courses-title" className="os-card__title">Courses</h2>
            <p className="os-card__subtitle">
              {isAdmin ? 'Administrators open every course; they are never enrolled.' : 'Every enrollment this account has had, and how it came about.'}
            </p>
          </div>
          {!isAdmin && (
            <button type="button" className="os-btn os-btn--primary os-btn--sm" onClick={() => { setNotice(null); setGranting(true); }}>
              <Plus size={15} aria-hidden /> Grant a course
            </button>
          )}
        </div>
        {notice && (
          <div className="os-alert os-alert--success mb-3" role="status">
            <CheckCircle2 size={18} aria-hidden />
            <p>{notice}</p>
          </div>
        )}
        {data.enrollments.length === 0 ? <p className="os-hint">No enrollments.</p> : (
          <Table head={['Course', 'State', 'Source', 'Enrolled', 'Granted by / payment', 'Note', '']} caption="Enrollments">
            {data.enrollments.map((row) => (
              <tr key={row.id}>
                <td>
                  {row.course ? <Link className="os-link" to={`/admin/courses/${row.course.slug}`}>{courseName(row.course)}</Link> : '—'}
                  {row.course && coursesOpenedBy(row.course.slug).length > 1 && (
                    <div className="os-hint">{coursesOpenedBy(row.course.slug).join(' · ')}</div>
                  )}
                </td>
                <td>
                  <EnrollmentState row={row} />
                  {row.revoked_at && <div className="os-hint">{formatDay(row.revoked_at)}</div>}
                </td>
                <td><SourceLabel source={row.source} /></td>
                <td>{formatWhen(row.enrolled_at)}</td>
                <td>
                  {row.purchase
                    ? <span className="os-mono">{row.purchase.id}</span>
                    : row.granted_by ?? '—'}
                </td>
                <td className="adm-note">{row.reason || '—'}</td>
                <td>
                  {row.status === 'active' && (
                    <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={() => { setNotice(null); setRevoking(row); }}>
                      Revoke…
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </section>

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
        </section>

        <section className="os-card os-card--pad" aria-labelledby="purchases-title">
          <div className="os-card__head">
            <h2 id="purchases-title" className="os-card__title">Purchases</h2>
            <Link to="/admin/payments" className="os-btn os-btn--ghost os-btn--sm"><ShieldCheck size={14} aria-hidden /> Payments</Link>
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

      <GrantDialog
        open={granting}
        account={account}
        courses={grantable}
        loading={!courses.data && !courses.error}
        onClose={() => setGranting(false)}
        onDone={(message) => {
          setGranting(false);
          done(message);
        }}
      />
      <RevokeDialog
        enrollment={revoking}
        account={account}
        onClose={() => setRevoking(null)}
        onDone={(message) => {
          setRevoking(null);
          done(message);
        }}
      />
    </div>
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
          <div className="os-field">
            <label className="os-label" htmlFor="grant-course">Course</label>
            <select id="grant-course" className="os-input" value={slug} onChange={(e) => setSlug(e.target.value)}>
              <option value="">Choose a course…</option>
              {courses.map((c) => <option key={c.slug} value={c.slug}>{courseName(c)}</option>)}
            </select>
          </div>
          {opens.length > 1 && (
            <p className="os-hint" role="note">
              This is one enrollment that opens all {opens.length} technology courses: {opens.join(', ')}.
            </p>
          )}
          <div className="os-field">
            <label className="os-label" htmlFor="grant-note">Internal note (optional)</label>
            <textarea
              id="grant-note"
              className="os-input"
              rows={2}
              maxLength={1000}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Scholarship approved by the director"
            />
            <p className="os-hint">Recorded with your name and the time. Never shown to the learner.</p>
          </div>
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
            {busy ? 'Revoking…' : 'Revoke access'}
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
      <div className="os-field">
        <label className="os-label" htmlFor="revoke-note">Internal note (optional)</label>
        <textarea id="revoke-note" className="os-input" rows={2} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} />
      </div>
      {error && <p className="os-hint mt-3" role="alert" style={{ color: 'var(--os-error)' }}>{error}</p>}
    </Modal>
  );
}
