import { Link } from 'react-router-dom';
import { adminApi } from '@/shared/admin/api';
import { ErrorState, LoadingState } from '@/shared/components/States';
import {
  AdminPage, EnrollmentState, Pagination, SearchField, SourceLabel, Table, courseName, formatWhen, useAdminData,
  useFilters,
} from './AdminShell';

const PER_PAGE = 25;

/**
 * /admin/enrollments — every enrollment in the academy, filtered on the
 * server. Grant and revoke from a learner's page, where the whole account is
 * in view.
 */
export default function AdminEnrollmentsPage() {
  return (
    <AdminPage title="Enrollments" description="Who holds which course, since when, and how — by payment or by an administrator.">
      <Enrollments />
    </AdminPage>
  );
}

function Enrollments() {
  const { values, page, set } = useFilters(['q', 'course', 'status', 'source'] as const);
  const courses = useAdminData(() => adminApi.courses(), 'courses');
  const key = JSON.stringify({ ...values, page });
  const { data, error, loading, reload } = useAdminData(
    () => adminApi.enrollments({ ...values, page, per_page: PER_PAGE }),
    key,
  );

  return (
    <div className="grid gap-4">
      <div className="os-filters adm-filters" role="search">
        <SearchField id="enr-q" label="Search learners" value={values.q} onChange={(v) => set('q', v)} placeholder="Name or email address" />
        <div className="os-field">
          <label className="os-label" htmlFor="enr-course">Course</label>
          <select id="enr-course" className="os-input" value={values.course} onChange={(e) => set('course', e.target.value)}>
            <option value="">Any</option>
            {(courses.data ?? []).map((p) => <option key={p.slug} value={p.slug}>{courseName(p)}</option>)}
          </select>
        </div>
        <div className="os-field">
          <label className="os-label" htmlFor="enr-status">State</label>
          <select id="enr-status" className="os-input" value={values.status} onChange={(e) => set('status', e.target.value)}>
            <option value="">Any</option>
            <option value="active">Active</option>
            <option value="revoked">Revoked</option>
          </select>
        </div>
        <div className="os-field">
          <label className="os-label" htmlFor="enr-source">Source</label>
          <select id="enr-source" className="os-input" value={values.source} onChange={(e) => set('source', e.target.value)}>
            <option value="">Any</option>
            <option value="purchase">Payment</option>
            <option value="admin_granted">Admin grant</option>
          </select>
        </div>
      </div>

      {error && !data ? <ErrorState message={error} onRetry={reload} /> : !data ? <LoadingState label="Loading enrollments…" /> : (
        <div className={loading ? 'adm-stale' : undefined} aria-busy={loading}>
          <p className="os-hint mb-2" role="status">
            {data.total === 0 ? 'No enrollments match.' : `${data.total.toLocaleString('en-US')} enrollment${data.total === 1 ? '' : 's'}`}
          </p>
          {data.items.length > 0 && (
            <Table head={['Learner', 'Course', 'State', 'Source', 'Enrolled', 'Granted by / payment', 'Note']} caption="Enrollments">
              {data.items.map((row) => (
                <tr key={row.id}>
                  <td>
                    {row.user ? <Link className="os-link font-semibold" to={`/admin/users/${row.user.id}`}>{row.user.name || row.user.email}</Link> : '—'}
                    {row.user && <div className="os-hint">{row.user.email}</div>}
                  </td>
                  <td>{row.course ? <Link className="os-link" to={`/admin/courses/${row.course.slug}`}>{courseName(row.course)}</Link> : '—'}</td>
                  <td><EnrollmentState row={row} /></td>
                  <td><SourceLabel source={row.source} /></td>
                  <td>{formatWhen(row.enrolled_at)}</td>
                  <td>{row.purchase ? <span className="os-mono">{row.purchase.id}</span> : row.granted_by ?? '—'}</td>
                  <td className="adm-note">{row.reason || '—'}</td>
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
