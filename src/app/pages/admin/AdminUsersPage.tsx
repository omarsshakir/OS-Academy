import { Link } from 'react-router-dom';
import { adminApi, type AdminProduct } from '@/shared/admin/api';
import { ErrorState, LoadingState } from '@/shared/components/States';
import {
  AccountState, AdminPage, Pagination, SearchField, Table, courseName, formatDay, formatWhen, useAdminData,
  useFilters,
} from './AdminShell';

const PER_PAGE = 25;

function labelOf(bySlug: Map<string, AdminProduct>, slug: string): string {
  const product = bySlug.get(slug);
  return product ? courseName(product) : slug;
}

/** /admin/users — every account, searched and filtered on the server, a page at a time. */
export default function AdminUsersPage() {
  return (
    <AdminPage title="Users" description="Every OS Academy account: one per person, holding any number of courses.">
      <Users />
    </AdminPage>
  );
}

function Users() {
  const { values, page, set } = useFilters(['q', 'status', 'role', 'course'] as const);
  const courses = useAdminData(() => adminApi.courses(), 'courses');
  const key = JSON.stringify({ ...values, page });
  const { data, error, loading, reload } = useAdminData(
    () => adminApi.users({ ...values, page, per_page: PER_PAGE }),
    key,
  );
  const products = courses.data ?? [];
  const bySlug = new Map<string, AdminProduct>(products.map((p) => [p.slug, p]));

  return (
    <div className="grid gap-4">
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
      </div>

      {error && !data ? <ErrorState message={error} onRetry={reload} /> : !data ? <LoadingState label="Loading accounts…" /> : (
        <div className={loading ? 'adm-stale' : undefined} aria-busy={loading}>
          <p className="os-hint mb-2" role="status">
            {data.total === 0 ? 'No accounts match.' : `${data.total.toLocaleString('en-US')} account${data.total === 1 ? '' : 's'}`}
          </p>
          {data.items.length > 0 && (
            <Table head={['Name', 'Role', 'Account', 'Email', 'Courses', 'Joined', 'Last sign-in']} caption="Accounts">
              {data.items.map((user) => (
                <tr key={user.id}>
                  <td>
                    <Link className="os-link font-semibold" to={`/admin/users/${user.id}`}>{user.name || user.email}</Link>
                    <div className="os-hint">{user.email}</div>
                  </td>
                  <td>{user.role === 'admin' ? <span className="os-badge adm-badge--admin">Administrator</span> : 'Learner'}</td>
                  <td><AccountState active={user.is_active} locked={user.is_locked} /></td>
                  <td>{user.email_verified ? 'Verified' : <span className="os-hint">Not verified</span>}</td>
                  <td>
                    {user.role === 'admin' ? <span className="os-hint">Every course</span>
                      : user.courses.length === 0 ? <span className="os-hint">None</span> : (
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
    </div>
  );
}
