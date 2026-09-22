import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { adminApi } from '@/shared/admin/api';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { AREA_LABEL } from '@/shared/courses/catalog';
import {
  AdminPage, EnrollmentState, Pagination, SearchField, SourceLabel, Table, courseName, coursesOpenedBy, formatWhen,
  useAdminData, useFilters,
} from './AdminShell';

const PER_PAGE = 25;

/** /admin/courses/:slug — one course's students, a page at a time. */
export default function AdminCoursePage() {
  const { slug = '' } = useParams();
  return (
    <AdminPage
      title="Course"
      actions={<Link to="/admin/courses" className="os-btn os-btn--ghost os-btn--sm"><ArrowLeft size={15} aria-hidden /> All courses</Link>}
    >
      <CourseStudents slug={slug} />
    </AdminPage>
  );
}

function CourseStudents({ slug }: { slug: string }) {
  const { values, page, set } = useFilters(['q', 'status', 'source'] as const);
  const key = JSON.stringify({ slug, ...values, page });
  const { data, error, loading, reload } = useAdminData(
    () => adminApi.courseEnrollments(slug, { ...values, page, per_page: PER_PAGE }),
    key,
  );

  if (error && !data) {
    return <ErrorState title={error === 'No such course.' ? 'No such course' : 'This course could not be loaded'} message={error} onRetry={reload} />;
  }
  if (!data) return <LoadingState label="Loading the course…" />;
  const { course } = data;
  const counts = course.enrollments;
  const opens = coursesOpenedBy(course.slug);

  return (
    <div className="grid gap-4">
      <section className="os-card os-card--pad" data-platform={course.site}>
        <div className="os-card__head">
          <div className="min-w-0">
            <h2 className="os-card__title">{courseName(course)}</h2>
            <p className="os-card__subtitle">
              {AREA_LABEL[course.site] ?? course.site} · ${course.price_usd} · <span className="os-mono">{course.slug}</span>
            </p>
          </div>
          <span className={`os-badge ${course.available ? 'os-badge--success' : 'os-badge--muted'}`}>
            {course.available ? 'On sale' : 'Not on sale'}
          </span>
        </div>
        {opens.length > 1 && <p className="os-hint mb-3">One enrollment opens: {opens.join(' · ')}</p>}
        {counts && (
          <dl className="adm-counts">
            <div><dt>Active</dt><dd>{counts.active}</dd></div>
            <div><dt>Paid</dt><dd>{counts.purchase}</dd></div>
            <div><dt>Admin grants</dt><dd>{counts.admin_granted}</dd></div>
            <div><dt>Revoked</dt><dd>{counts.revoked}</dd></div>
          </dl>
        )}
      </section>

      <div className="os-filters adm-filters" role="search">
        <SearchField id="course-q" label="Search students" value={values.q} onChange={(v) => set('q', v)} placeholder="Name or email address" />
        <div className="os-field">
          <label className="os-label" htmlFor="course-status">State</label>
          <select id="course-status" className="os-input" value={values.status} onChange={(e) => set('status', e.target.value)}>
            <option value="">Any</option>
            <option value="active">Active</option>
            <option value="revoked">Revoked</option>
          </select>
        </div>
        <div className="os-field">
          <label className="os-label" htmlFor="course-source">Source</label>
          <select id="course-source" className="os-input" value={values.source} onChange={(e) => set('source', e.target.value)}>
            <option value="">Any</option>
            <option value="purchase">Payment</option>
            <option value="admin_granted">Admin grant</option>
          </select>
        </div>
      </div>

      <div className={loading ? 'adm-stale' : undefined} aria-busy={loading}>
        <p className="os-hint mb-2" role="status">
          {data.total === 0 ? 'No students match.' : `${data.total.toLocaleString('en-US')} enrollment${data.total === 1 ? '' : 's'}`}
        </p>
        {data.items.length > 0 && (
          <Table head={['Student', 'State', 'Source', 'Enrolled', 'Granted by / payment']} caption="Students">
            {data.items.map((row) => (
              <tr key={row.id}>
                <td>
                  {row.user ? <Link className="os-link font-semibold" to={`/admin/users/${row.user.id}`}>{row.user.name || row.user.email}</Link> : '—'}
                  {row.user && <div className="os-hint">{row.user.email}</div>}
                </td>
                <td><EnrollmentState row={row} /></td>
                <td><SourceLabel source={row.source} /></td>
                <td>{formatWhen(row.enrolled_at)}</td>
                <td>{row.purchase ? <span className="os-mono">{row.purchase.id}</span> : row.granted_by ?? '—'}</td>
              </tr>
            ))}
          </Table>
        )}
        <Pagination page={data.page} perPage={data.per_page} total={data.total} onPage={(n) => set('page', String(n))} />
      </div>
    </div>
  );
}
