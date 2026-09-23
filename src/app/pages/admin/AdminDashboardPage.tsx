import { Link } from 'react-router-dom';
import { ArrowRight, RefreshCcw } from 'lucide-react';
import { adminApi } from '@/shared/admin/api';
import { ErrorState, LoadingState } from '@/shared/components/States';
import {
  AdminPage, EnrollmentState, SourceLabel, Table, courseName, formatWhen, useAdminData,
} from './AdminShell';

/**
 * /admin — the academy at a glance. Every figure is a count of rows the
 * server read for this request; nothing is estimated or cached here.
 */
export default function AdminDashboardPage() {
  return (
    <AdminPage title="Dashboard" description="Learners, courses and enrollments across OS Academy.">
      <Dashboard />
    </AdminPage>
  );
}

/** The last few administrative actions, from the same record as /admin/audit. */
function AdminActivity() {
  const { data, error } = useAdminData(() => adminApi.audit({ per_page: 6 }), 'audit:recent');
  if (error && !data) return <p className="os-hint">{error}</p>;
  if (!data) return <LoadingState label="Loading the record…" />;
  if (data.items.length === 0) return <p className="os-hint">Nothing recorded yet.</p>;
  return (
    <Table head={['When', 'Who', 'Did what', 'To whom']} caption="Recent administration">
      {data.items.map((entry) => (
        <tr key={entry.id}>
          <td>{formatWhen(entry.at)}</td>
          <td>{entry.actor}</td>
          <td>{entry.action.replace(/[._]/g, ' ')}</td>
          <td>
            {entry.target
              ? <Link className="os-link" to={`/admin/users?q=${encodeURIComponent(entry.target)}`}>{entry.target}</Link>
              : '—'}
          </td>
        </tr>
      ))}
    </Table>
  );
}

function Dashboard() {
  const { data, error, loading, reload } = useAdminData(() => adminApi.summary(), 'summary');
  if (error && !data) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <LoadingState label="Loading the figures…" />;

  const figures: Array<{ label: string; value: number | string; sub?: string; to?: string }> = [
    { label: 'Learners', value: data.learners, sub: `${data.active_learners} active accounts`, to: '/admin/users?role=student' },
    { label: 'Learners with a course', value: data.learners_with_a_course, sub: 'hold at least one course now', to: '/admin/enrollments?status=active' },
    { label: 'Active enrollments', value: data.active_enrollments, sub: `${data.inactive_enrollments} revoked or inactive`, to: '/admin/enrollments' },
    { label: 'Paid enrollments', value: data.active_by_source.purchase, sub: 'active, from a verified payment', to: '/admin/enrollments?status=active&source=purchase' },
    { label: 'Admin grants', value: data.active_by_source.admin_granted, sub: 'active, granted by an administrator', to: '/admin/enrollments?status=active&source=admin_granted' },
    { label: 'Courses on sale', value: `${data.courses_on_sale} / ${data.courses}`, sub: 'products available to enroll in', to: '/admin/courses' },
    { label: 'Administrators', value: data.admins, sub: 'open every course', to: '/admin/users?role=admin' },
  ];

  return (
    <div className="grid gap-6">
      <div className="adm-stats">
        {figures.map((figure) => {
          const body = (
            <>
              <p className="os-stat-card__label">{figure.label}</p>
              <p className="os-stat-card__value">
                {typeof figure.value === 'number' ? figure.value.toLocaleString('en-US') : figure.value}
              </p>
              {figure.sub && <p className="os-stat-card__sub">{figure.sub}</p>}
            </>
          );
          return figure.to
            ? <Link key={figure.label} to={figure.to} className="os-stat-card adm-stat">{body}</Link>
            : <div key={figure.label} className="os-stat-card adm-stat">{body}</div>;
        })}
      </div>

      <section className="os-card os-card--pad" aria-labelledby="recent-title">
        <div className="os-card__head">
          <div>
            <h2 id="recent-title" className="os-card__title">Recent enrollment changes</h2>
            <p className="os-card__subtitle">Grants, payments and revocations, newest first.</p>
          </div>
          <Link to="/admin/enrollments" className="os-btn os-btn--ghost os-btn--sm">
            All enrollments <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
        {data.recent.length === 0 ? <p className="os-hint">No enrollments yet.</p> : (
          <Table head={['When', 'Learner', 'Course', 'Source', 'State', 'By']} caption="Recent enrollment changes">
            {data.recent.map((row) => (
              <tr key={row.id}>
                <td>{formatWhen(row.updated_at ?? row.enrolled_at)}</td>
                <td>
                  {row.user ? <Link className="os-link" to={`/admin/users/${row.user.id}`}>{row.user.name || row.user.email}</Link> : '—'}
                  {row.user && <div className="os-hint">{row.user.email}</div>}
                </td>
                <td>{row.course ? courseName(row.course) : '—'}</td>
                <td><SourceLabel source={row.source} /></td>
                <td><EnrollmentState row={row} /></td>
                <td>{row.granted_by ?? (row.source === 'purchase' ? 'Payment' : '—')}</td>
              </tr>
            ))}
          </Table>
        )}
      </section>

      <section className="os-card os-card--pad" aria-labelledby="activity-title">
        <div className="os-card__head">
          <div>
            <h2 id="activity-title" className="os-card__title">Recent administration</h2>
            <p className="os-card__subtitle">What administrators have done, newest first.</p>
          </div>
          <Link to="/admin/audit" className="os-btn os-btn--ghost os-btn--sm">
            Audit trail <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
        <AdminActivity />
      </section>

      <p className="os-hint flex flex-wrap items-center gap-3">
        Figures as of {formatWhen(data.generated_at)}.
        <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={reload} disabled={loading}>
          <RefreshCcw size={14} aria-hidden /> {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </p>
    </div>
  );
}
