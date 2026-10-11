import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, KeyRound, Plus, StickyNote, UserPlus } from 'lucide-react';
import { adminApi, type AdminProduct, type NewAccount, type UserSort } from '@/shared/admin/api';
import { ApiError } from '@/shared/auth/api';
import { Modal } from '@/shared/components/Modal';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { generatePassword } from '@/shared/utilities/password';
import {
  AccountState, AdminPage, Pagination, SearchField, Table, courseName, coursesOpenedBy, formatDay,
  formatWhen, useAdminData, useFilters,
} from './AdminShell';

const PER_PAGE = 25;

const SORTS: Array<{ value: UserSort; label: string }> = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'email', label: 'Email (A–Z)' },
  { value: 'recent', label: 'Recently active' },
  { value: 'quiet', label: 'Least recently active' },
];

function labelOf(bySlug: Map<string, AdminProduct>, slug: string): string {
  const product = bySlug.get(slug);
  return product ? courseName(product) : slug;
}

/** /admin/users — every account, searched, filtered and sorted on the server. */
export default function AdminUsersPage() {
  return (
    <AdminPage title="Users" description="Every OS Academy account: one per person, holding any number of courses.">
      <Users />
    </AdminPage>
  );
}

function Users() {
  const { values, page, set } = useFilters(['q', 'status', 'role', 'course', 'sort'] as const);
  const courses = useAdminData(() => adminApi.courses(), 'courses');
  const sort = (values.sort || 'newest') as UserSort;
  const key = JSON.stringify({ ...values, sort, page });
  const { data, error, loading, reload } = useAdminData(
    () => adminApi.users({ ...values, sort, page, per_page: PER_PAGE }),
    key,
  );
  const [creating, setCreating] = useState(false);
  const products = courses.data ?? [];
  const bySlug = new Map<string, AdminProduct>(products.map((p) => [p.slug, p]));

  return (
    <div className="grid gap-4">
      <div className="adm-bar">
        <p className="os-hint" role="status">
          {!data ? 'Loading accounts…'
            : data.total === 0 ? 'No accounts match.'
              : `${data.total.toLocaleString('en-US')} account${data.total === 1 ? '' : 's'}`}
        </p>
        <button type="button" className="os-btn os-btn--primary os-btn--sm" onClick={() => setCreating(true)}>
          <Plus size={15} aria-hidden /> Create user
        </button>
      </div>

      <div className="os-filters adm-filters" role="search">
        <SearchField id="users-q" label="Search" value={values.q} onChange={(v) => set('q', v)} placeholder="Name or email address" />
        <div className="os-field">
          <label className="os-label" htmlFor="users-status">Account</label>
          <select id="users-status" className="os-input" value={values.status || 'all'} onChange={(e) => set('status', e.target.value)}>
            <option value="all">Any</option>
            <option value="active">Active</option>
            <option value="inactive">Deactivated</option>
            <option value="locked">Locked</option>
          </select>
        </div>
        <div className="os-field">
          <label className="os-label" htmlFor="users-role">Role</label>
          <select id="users-role" className="os-input" value={values.role || 'all'} onChange={(e) => set('role', e.target.value)}>
            <option value="all">Any</option>
            <option value="student">Learner</option>
            <option value="admin">Administrator</option>
          </select>
        </div>
        <div className="os-field">
          <label className="os-label" htmlFor="users-course">Holds course</label>
          <select id="users-course" className="os-input" value={values.course} onChange={(e) => set('course', e.target.value)}>
            <option value="">Any or none</option>
            {products.map((p) => <option key={p.slug} value={p.slug}>{courseName(p)}</option>)}
          </select>
        </div>
        <div className="os-field">
          <label className="os-label" htmlFor="users-sort">Sort by</label>
          <select id="users-sort" className="os-input" value={sort} onChange={(e) => set('sort', e.target.value)}>
            {SORTS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </div>
      </div>

      {error && !data ? <ErrorState message={error} onRetry={reload} /> : !data ? <LoadingState label="Loading accounts…" /> : (
        <div className={loading ? 'adm-stale' : undefined} aria-busy={loading}>
          {data.items.length > 0 && (
            <Table head={['Name', 'Role', 'Account', 'Email', 'Courses', 'Joined', 'Last sign-in']} caption="Accounts">
              {data.items.map((user) => (
                <tr key={user.id}>
                  <td>
                    <Link className="os-link font-semibold" to={`/admin/users/${user.id}`}>{user.name || user.email}</Link>
                    <div className="os-hint">
                      {user.email}
                      {user.has_note && (
                        <span title="An administrator left a note on this account">
                          {' '}<StickyNote size={12} aria-label="has a note" style={{ display: 'inline', verticalAlign: '-1px' }} />
                        </span>
                      )}
                    </div>
                  </td>
                  <td>{user.role === 'admin' ? <span className="os-badge adm-badge--admin">Administrator</span> : 'Learner'}</td>
                  <td><AccountState active={user.is_active} locked={user.is_locked} /></td>
                  <td>{user.email_verified ? 'Verified' : <span className="os-hint">Not verified</span>}</td>
                  <td>
                    {user.role === 'admin' ? <span className="os-hint">Every course</span>
                      : user.course_count === 0 ? <span className="os-hint">None</span> : (
                        <ul className="adm-chips">
                          {user.courses.map((slug) => (
                            <li key={slug} className="adm-chip">{labelOf(bySlug, slug)}</li>
                          ))}
                        </ul>
                      )}
                  </td>
                  <td>{formatDay(user.created_at)}</td>
                  <td>{formatWhen(user.last_login_at)}</td>
                </tr>
              ))}
            </Table>
          )}
          <Pagination page={data.page} perPage={data.per_page} total={data.total} onPage={(n) => set('page', String(n))} />
        </div>
      )}

      <CreateUserDialog
        open={creating}
        courses={products}
        onClose={() => setCreating(false)}
        onCreated={reload}
      />
    </div>
  );
}

/**
 * Creating an account.
 *
 * By default the student is emailed a single-use link and chooses their own
 * password, so no password is ever written down, sent, or held by the
 * teacher. When email cannot be delivered the teacher can set one instead;
 * that password is shown once, because the server keeps only its hash.
 */
function CreateUserDialog({ open, courses, onClose, onCreated }: {
  open: boolean;
  courses: AdminProduct[];
  onClose: () => void;
  onCreated: () => void;
}) {
  const blank = {
    name: '', email: '', role: 'student' as 'student' | 'admin', courses: [] as string[],
    mode: 'link' as 'link' | 'generate' | 'manual', password: '', mustChange: true, note: '',
  };
  const [form, setForm] = useState(blank);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [made, setMade] = useState<
    { id: number; email: string; password: string; onboarding: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const change = <K extends keyof typeof blank>(key: K, value: (typeof blank)[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const close = () => {
    setForm(blank);
    setError(null);
    setMade(null);
    setCopied(false);
    onClose();
  };

  const submit = async () => {
    const byLink = form.mode === 'link';
    const password = byLink
      ? ''
      : (form.mode === 'generate' && !form.password ? generatePassword() : form.password);
    if (!form.email.trim()) {
      setError('An email address is needed.');
      return;
    }
    if (!byLink && !password) {
      setError('Give a password, or choose to email a setup link instead.');
      return;
    }
    setBusy(true);
    setError(null);
    const account: NewAccount = {
      email: form.email.trim(),
      full_name: form.name.trim(),
      role: form.role,
      grant_access: false,
      admin_note: form.note.trim(),
      // Leaving the password out is what asks the server to email a link.
      ...(byLink ? {} : { password, must_change_password: form.mustChange }),
      // Each chosen course becomes its own enrollment, so any one of them can
      // be revoked later without touching the rest.
      ...(form.role === 'student' && form.courses.length > 0 ? { courses: form.courses } : {}),
    };
    try {
      const created = await adminApi.createUser(account);
      setMade({
        id: created.id, email: created.email, password,
        onboarding: created.onboarding,
      });
      onCreated();
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'The account could not be created.');
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    if (!made) return;
    try {
      await navigator.clipboard.writeText(made.password);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (made) {
    return (
      <Modal
        open={open}
        title="Account created"
        onClose={close}
        actions={<button type="button" className="os-btn os-btn--primary" onClick={close}>Done</button>}
      >
        {made.password ? (
          <>
            <p className="mb-3">
              <strong>{made.email}</strong> can sign in now. Give them this password — it is shown
              here and nowhere else, and nobody, including you, can read it again afterwards.
            </p>
            <div className="os-field">
              <span className="os-label" id="made-password-label">Password</span>
              <div className="os-copyfield">
                <output className="os-copyfield__value os-mono" aria-labelledby="made-password-label" data-testid="new-password">
                  {made.password}
                </output>
                <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => void copy()}>
                  {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
            <p className="os-hint mt-3">
              Send it the way you would send any secret — not in a message you cannot take back.
              They are asked to choose their own password at first sign-in.
            </p>
          </>
        ) : (
          <p className="mb-3" data-testid="onboarding-result">
            {made.onboarding === 'emailed' && (
              <><strong>{made.email}</strong> has been emailed a link for choosing their password.
                It can be used once and expires, so send another from the account page if it
                is missed.</>
            )}
            {made.onboarding === 'outbox' && (
              <>The account is made. This server has no email configured, so the message was
                written to its outbox instead of being sent — which is what development does.
                Nothing has reached <strong>{made.email}</strong>.</>
            )}
            {made.onboarding === 'unavailable' && (
              <>The account is made, but <strong>no email could be sent</strong>: this server has
                no mail configured. Set a password on the account page and give it to them
                yourself.</>
            )}
          </p>
        )}
        <p className="mt-3">
          <Link className="os-link" to={`/admin/users/${made.id}`} onClick={close}>Open the account →</Link>
        </p>
      </Modal>
    );
  }

  return (
    <Modal
      open={open}
      title="Create user"
      onClose={close}
      actions={(
        <>
          <button type="button" className="os-btn os-btn--outline" onClick={close}>Cancel</button>
          <button type="button" className="os-btn os-btn--primary" onClick={() => void submit()} disabled={busy}>
            <UserPlus size={15} aria-hidden /> {busy ? 'Creating…' : 'Create account'}
          </button>
        </>
      )}
    >
      <div className="grid gap-3">
        <div className="os-field">
          <label className="os-label" htmlFor="new-name">Full name</label>
          <input id="new-name" className="os-input" value={form.name} maxLength={120} autoComplete="off"
            onChange={(e) => change('name', e.target.value)} />
        </div>
        <div className="os-field">
          <label className="os-label" htmlFor="new-email">Email address</label>
          <input id="new-email" className="os-input" type="email" required value={form.email} autoComplete="off"
            onChange={(e) => change('email', e.target.value)} />
          <span className="os-hint">One account per address, for the whole academy.</span>
        </div>
        <div className="os-field">
          <label className="os-label" htmlFor="new-role">Role</label>
          <select id="new-role" className="os-input" value={form.role}
            onChange={(e) => change('role', e.target.value as 'student' | 'admin')}>
            <option value="student">Learner</option>
            <option value="admin">Administrator</option>
          </select>
        </div>

        {/*
          Courses, one tick each. The old control was a single dropdown whose
          only technology entry opened all six at once, so an administrator
          could not give somebody Python without also giving them the other
          five. Every course an administrator can grant is listed here, the
          bundle among them, and any combination is a valid answer.
        */}
        {form.role === 'admin' ? (
          <p className="os-hint">Administrators open every course; there is nothing to choose.</p>
        ) : (
          <fieldset className="adm-fieldset" id="new-courses">
            <legend className="os-label">Courses</legend>
            <div className="adm-checklist">
              {courses.filter((c) => c.available).map((c) => {
                const opens = coursesOpenedBy(c.slug);
                const bundle = opens.length > 1;
                return (
                  <label key={c.slug} className="adm-check" data-bundle={bundle ? 'true' : 'false'}>
                    <input
                      type="checkbox"
                      value={c.slug}
                      checked={form.courses.includes(c.slug)}
                      onChange={(e) => change('courses', e.target.checked
                        ? [...form.courses, c.slug]
                        : form.courses.filter((slug) => slug !== c.slug))}
                    />
                    <span className="min-w-0">
                      <span className="adm-check__name">{courseName(c)}</span>
                      {bundle && (
                        <span className="adm-check__meta">
                          A bundle: opens {opens.length} courses — {opens.join(', ')}
                        </span>
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
            <span className="os-hint">
              {form.courses.length === 0
                ? 'No course yet — the account can be given one at any time, or buy one.'
                : `${form.courses.length} selected. More can be granted or revoked afterwards.`}
            </span>
          </fieldset>
        )}

        <fieldset className="adm-fieldset">
          <legend className="os-label">How they get in</legend>
          <label className="adm-radio">
            <input type="radio" name="password-mode" checked={form.mode === 'link'}
              data-testid="onboard-by-link"
              onChange={() => { change('mode', 'link'); change('password', ''); }} />
            <span>Email them a link to choose their own password</span>
          </label>
          <label className="adm-radio">
            <input type="radio" name="password-mode" checked={form.mode === 'generate'}
              data-testid="onboard-generate"
              onChange={() => { change('mode', 'generate'); change('password', ''); }} />
            <span>Generate a secure password</span>
          </label>
          <label className="adm-radio">
            <input type="radio" name="password-mode" checked={form.mode === 'manual'}
              data-testid="onboard-manual"
              onChange={() => { change('mode', 'manual'); change('password', ''); }} />
            <span>Set one myself</span>
          </label>

          {form.mode === 'link' ? (
            <p className="os-hint mt-2">
              The link can be used once and expires. No password is written down or sent, and the
              student chooses their own. This needs email to be configured; if it is not, the
              account is still created and you will be told that nothing was sent.
            </p>
          ) : form.mode === 'generate' ? (
            <div className="os-field mt-2">
              <div className="os-copyfield">
                <output className="os-copyfield__value os-mono" aria-label="Generated password">
                  {form.password || '— generated when you create the account —'}
                </output>
                <button type="button" className="os-btn os-btn--outline os-btn--sm"
                  onClick={() => change('password', generatePassword())}>
                  <KeyRound size={15} aria-hidden /> Generate
                </button>
              </div>
              <span className="os-hint">20 characters from a cryptographic source. Shown once, after the account is created.</span>
            </div>
          ) : (
            <div className="os-field mt-2">
              <label className="os-label" htmlFor="new-password">Temporary password</label>
              <input id="new-password" className="os-input" type="text" value={form.password} autoComplete="off"
                onChange={(e) => change('password', e.target.value)} />
              <span className="os-hint">
                At least 12 characters, with three of: lower case, upper case, digits, symbols — or simply 20+.
              </span>
            </div>
          )}

          <label className="adm-radio mt-2">
            <input type="checkbox" checked={form.mustChange} onChange={(e) => change('mustChange', e.target.checked)} />
            <span>Ask for a new password at first sign-in</span>
          </label>
        </fieldset>

        <div className="os-field">
          <label className="os-label" htmlFor="new-note">Internal note (optional)</label>
          <textarea id="new-note" className="os-input" rows={2} maxLength={2000} value={form.note}
            onChange={(e) => change('note', e.target.value)}
            placeholder="e.g. Scholarship agreed by the director" />
          <span className="os-hint">For administrators only. The learner never sees it.</span>
        </div>
      </div>
      {error && <p className="os-hint mt-3" role="alert" style={{ color: 'var(--os-error)' }}>{error}</p>}
    </Modal>
  );
}
