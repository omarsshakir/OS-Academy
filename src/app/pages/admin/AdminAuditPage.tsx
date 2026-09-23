import { Link } from 'react-router-dom';
import { adminApi } from '@/shared/admin/api';
import { ErrorState, LoadingState } from '@/shared/components/States';
import {
  AdminPage, Pagination, SearchField, Table, formatWhen, useAdminData, useFilters,
} from './AdminShell';

const PER_PAGE = 25;

/** Actions read better as sentences than as their stored names. */
const ACTION_LABEL: Record<string, string> = {
  'user.created': 'created an account',
  'user.updated': 'changed an account',
  'user.deleted': 'deleted an account',
  'user.password_reset': 'set a new password',
  'user.unlocked': 'unlocked an account',
  'user.progress_reset': 'reset saved progress',
  'enrollment.granted': 'granted a course',
  'enrollment.revoked': 'revoked a course',
  'enrollment.restored': 'restored a course',
  'enrollment.migrated': 'carried a course over',
  'account.merged': 'merged accounts',
  'account.unified': 'made an account academy-wide',
  'account.locked': 'locked after failed sign-ins',
  'auth.login': 'signed in',
  'auth.password_changed': 'changed their own password',
  'auth.refresh_replay': 'reused session blocked',
};

const label = (action: string) => ACTION_LABEL[action] ?? action.replace(/[._]/g, ' ');

/**
 * /admin/audit — the record of what administrators did: who, to whom, when.
 * Written by the server as each action happens; nothing here can be edited,
 * and no entry has ever carried a password or a token.
 */
export default function AdminAuditPage() {
  return (
    <AdminPage
      title="Audit trail"
      description="Every administrative action, newest first — accounts created and changed, passwords set, courses granted and revoked."
    >
      <AuditTrail />
    </AdminPage>
  );
}

function AuditTrail() {
  const { values, page, set } = useFilters(['q', 'action'] as const);
  const key = JSON.stringify({ ...values, page });
  const { data, error, loading, reload } = useAdminData(
    () => adminApi.audit({ ...values, page, per_page: PER_PAGE }),
    key,
  );

  return (
    <div className="grid gap-4">
      <div className="os-filters adm-filters" role="search">
        <SearchField id="audit-q" label="Search" value={values.q} onChange={(v) => set('q', v)}
          placeholder="Who did it, or who it was done to" />
        <div className="os-field">
          <label className="os-label" htmlFor="audit-action">Action</label>
          <select id="audit-action" className="os-input" value={values.action} onChange={(e) => set('action', e.target.value)}>
            <option value="">Any</option>
            {(data?.actions ?? []).map((action) => (
              <option key={action} value={action}>{label(action)}</option>
            ))}
          </select>
        </div>
      </div>

      {error && !data ? <ErrorState message={error} onRetry={reload} /> : !data ? <LoadingState label="Loading the record…" /> : (
        <div className={loading ? 'adm-stale' : undefined} aria-busy={loading}>
          <p className="os-hint mb-2" role="status">
            {data.total === 0 ? 'Nothing recorded yet.' : `${data.total.toLocaleString('en-US')} entr${data.total === 1 ? 'y' : 'ies'}`}
          </p>
          {data.items.length > 0 && (
            <Table head={['When', 'Who', 'Did what', 'To whom', 'Details']} caption="Audit trail">
              {data.items.map((entry) => (
                <tr key={entry.id}>
                  <td>{formatWhen(entry.at)}</td>
                  <td>{entry.actor}</td>
                  <td>{label(entry.action)}</td>
                  <td>
                    {entry.target
                      ? <Link className="os-link" to={`/admin/users?q=${encodeURIComponent(entry.target)}`}>{entry.target}</Link>
                      : '—'}
                  </td>
                  <td className="adm-note">{describe(entry.detail)}</td>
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

/** The stored detail, as a short readable line. Never a secret: none is stored. */
function describe(detail: Record<string, unknown>): string {
  const parts = Object.entries(detail)
    .filter(([, value]) => value !== null && value !== '' && typeof value !== 'object')
    .map(([key, value]) => `${key.replace(/_/g, ' ')}: ${value}`);
  return parts.length > 0 ? parts.join(' · ') : '—';
}
