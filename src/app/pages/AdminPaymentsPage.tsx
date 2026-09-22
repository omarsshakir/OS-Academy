import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { AlertTriangle, RefreshCcw } from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { ApiError, SITE_CLIENTS } from '@/shared/auth/api';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { formatDateTime } from '@/shared/commerce/api';
import { AdminNav } from './admin/AdminShell';

/**
 * /admin/payments — the administrators' payments console.
 *
 * The server refuses this page to anyone but an administrator (page guard),
 * and every call behind it to anyone but an administrator (require_admin);
 * the checks here only decide what to render. Every change asks for a written
 * reason, which the server stores in the append-only ledger and the audit log.
 * No secret is ever shown: the server holds no private key, and never returns
 * its OKX API secret or passphrase.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
type Row = Record<string, any>;

const API = '/api/programming/admin/commerce';
const call = <T = any>(path: string, options?: { method?: string; body?: unknown }) =>
  SITE_CLIENTS.programming.request<T>(`${API}${path}`, options);

const TABS = ['Overview', 'Review queue', 'Purchases', 'Payments', 'Enrollments', 'Products', 'Ledger'] as const;
type Tab = (typeof TABS)[number];

function Badge({ value }: { value: string }) {
  const tone = ['confirmed', 'matched', 'active', 'resolved', 'ok', 'HEALTHY'].includes(value) ? 'success'
    : ['manual_review', 'review', 'open', 'pending', 'detected', 'confirming', 'refund_requested', 'refund_pending', 'DEGRADED'].includes(value) ? 'warning'
      : ['failed', 'rejected', 'revoked', 'expired', 'cancelled', 'refunded', 'UNAVAILABLE'].includes(value) ? 'error' : 'muted';
  return <span className={`os-badge os-badge--${tone}`}>{value.replace(/_/g, ' ')}</span>;
}

function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="os-table-wrap">
      <table className="os-table">
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function useLoad<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(() => {
    call<T>(path).then((d) => { setData(d); setError(null); })
      .catch((e: unknown) => setError(e instanceof ApiError ? e.detail : 'Could not load.'));
  }, [path]);
  useEffect(load, [load]);
  return { data, error, reload: load };
}

function askReason(what: string): string | null {
  const reason = window.prompt(`Reason for ${what} (recorded permanently, at least 5 characters):`);
  if (reason === null) return null;
  if (reason.trim().length < 5) {
    window.alert('A reason of at least 5 characters is required.');
    return null;
  }
  return reason.trim();
}

// --------------------------------------------------------------------------
function SystemHealth() {
  const [probe, setProbe] = useState(false);
  const { data, error, reload } = useLoad<Row>(`/health${probe ? '?probe=1' : ''}`);
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <LoadingState label="Checking the system…" />;
  return (
    <section aria-labelledby="system-health">
      <h3 id="system-health" className="os-section-title mb-2">
        System health — <Badge value={data.overall} />
      </h3>
      {data.alerts.length > 0 && (
        <div className="os-alert os-alert--warning mb-3" role="status">
          <AlertTriangle size={18} aria-hidden />
          <ul>{data.alerts.map((a: string) => <li key={a}>{a}</li>)}</ul>
        </div>
      )}
      <Table head={['Component', 'Status', 'Detail']}>
        {data.components.map((c: Row) => (
          <tr key={c.name}><td>{c.name}</td><td><Badge value={c.status} /></td><td>{c.summary}</td></tr>
        ))}
      </Table>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={reload}>
          <RefreshCcw size={14} aria-hidden /> Check again
        </button>
        <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={() => setProbe(true)}>
          Probe the Cloudflare Workers
        </button>
      </div>
    </section>
  );
}

function Overview() {
  const { data, error, reload } = useLoad<Row>('/overview');
  const [note, setNote] = useState<string | null>(null);
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <LoadingState />;
  const c = data.configuration;
  const run = async (path: string, label: string) => {
    try {
      const result = await call(path, { method: 'POST' });
      setNote(`${label}: ${JSON.stringify(result.problems ?? result)}`);
      reload();
    } catch (e) {
      setNote(e instanceof ApiError ? e.detail : `${label} failed.`);
    }
  };
  return (
    <div className="grid gap-6">
      {!c.payments_enabled && (
        <div className="os-alert os-alert--warning" role="status"><AlertTriangle size={18} aria-hidden />
          <p><strong>Payments are disabled</strong> (PAYMENTS_ENABLED=false): no payment instructions are shown and no
            course is granted from a payment.</p></div>
      )}
      {c.payments_enabled && !c.accepting_payments && (
        <div className="os-alert os-alert--error" role="status"><AlertTriangle size={18} aria-hidden />
          <p><strong>Payments are enabled but not accepted</strong>: the OKX configuration has not passed its check.</p></div>
      )}
      {c.environment === 'test' && <p className="os-testmode">TEST ENVIRONMENT — {c.provider} provider</p>}
      <SystemHealth />

      <div className="os-stat-grid">
        {[
          ['Gross confirmed sales', `$${data.gross_confirmed_sales_usd}`],
          ['Settled for those sales', `${data.settled_for_confirmed_sales} ${data.token}`],
          ['Received at the address (final)', `${data.received_at_address_final} ${data.token}`],
          ['In review', `${data.in_review_amount} ${data.token}`],
          ['Refunded sales', `$${data.refunded_sales_usd}`],
          ['Open reviews', data.open_reviews],
        ].map(([label, value]) => (
          <div key={label as string} className="os-stat-card">
            <p className="os-stat-card__label">{label}</p>
            <p className="os-stat-card__value">{value}</p>
          </div>
        ))}
      </div>
      <p className="os-hint">Sales and settlement are counted separately: identifiers, payments in review, refunds and
        timing mean they are not expected to be equal.</p>

      <section>
        <h3 className="os-section-title mb-2">Purchases by status</h3>
        <Table head={Object.keys(data.purchases)}>
          <tr>{Object.values(data.purchases).map((n, i) => <td key={i}>{n as number}</td>)}</tr>
        </Table>
      </section>

      <section>
        <h3 className="os-section-title mb-2">By course</h3>
        <Table head={['Course', 'Site / language', 'Confirmed', 'Gross']}>
          {data.by_product.map((p: Row) => (
            <tr key={p.slug}><td>{p.title}</td><td>{p.site} · {p.language}</td><td>{p.confirmed}</td><td>${p.gross_usd}</td></tr>
          ))}
        </Table>
      </section>

      <section>
        <h3 className="os-section-title mb-2">Configuration</h3>
        <Table head={['Setting', 'Value']}>
          {[
            ['Payments enabled', String(c.payments_enabled)], ['Accepting payments now', String(c.accepting_payments)],
            ['Environment', c.environment], ['Provider', c.provider], ['Token', c.token],
            ['Network', `${c.network} (${c.network_label})`], ['Receiving address', c.receiving_address || '— not set —'],
            ['Payment window', `${c.window_hours} h, reserved ${c.reservation_hours} h more`],
            ['OKX configuration verified', c.okx_verified === null ? 'n/a' : String(c.okx_verified)],
            ['OKX API domain', c.okx_api_domain ?? 'n/a'], ['OKX credentials on the server', String(c.okx_credentials_present)],
            ['Email configured', String(c.email_configured)], ['Refunds', c.refunds],
          ].map(([k, v]) => <tr key={k}><td>{k}</td><td className="os-mono">{v}</td></tr>)}
        </Table>
      </section>

      <section>
        <h3 className="os-section-title mb-2">Background services</h3>
        <Table head={['Service', 'Status', 'Last run', 'Last success', 'Last error']}>
          {Object.entries(data.services).map(([key, s]) => {
            const svc = s as Row | null;
            return (
              <tr key={key}>
                <td>{key}</td>
                <td>{svc ? <Badge value={svc.ok ? 'ok' : 'failed'} /> : 'never run'}</td>
                <td>{formatDateTime(svc?.last_run_at)}</td>
                <td>{formatDateTime(svc?.last_ok_at)}</td>
                <td className="os-mono">{svc?.last_error || (svc?.detail?.skipped ?? '')}</td>
              </tr>
            );
          })}
        </Table>
      </section>

      <div className="flex flex-wrap gap-2">
        <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => run('/reconcile', 'Reconciliation')}>Run reconciliation</button>
        <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => run('/provider/check', 'OKX check')}>Check OKX configuration</button>
        <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={reload}><RefreshCcw size={14} aria-hidden /> Refresh</button>
      </div>
      {note && <p className="os-hint os-mono">{note}</p>}
      {c.environment === 'test' && c.provider === 'simulated' && <SimulateDeposit />}
    </div>
  );
}

function SimulateDeposit() {
  const [amount, setAmount] = useState('');
  const [chain, setChain] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      const r = await call('/test/deposits', { method: 'POST', body: { amount, chain: chain || undefined } });
      setMessage(`Simulated deposit ${r.dep_id}. The worker picks it up within a poll.`);
    } catch (e) {
      setMessage(e instanceof ApiError ? e.detail : 'Failed.');
    }
  };
  return (
    <form className="os-summary" onSubmit={submit}>
      <p className="os-section-title">Test environment: simulate a deposit</p>
      <div className="os-filters">
        <div className="os-field"><label className="os-label" htmlFor="sim-amount">Amount</label>
          <input id="sim-amount" className="os-input" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="300.437" /></div>
        <div className="os-field"><label className="os-label" htmlFor="sim-chain">Chain (optional)</label>
          <input id="sim-chain" className="os-input" value={chain} onChange={(e) => setChain(e.target.value)} placeholder="USDT-TRC20" /></div>
        <button type="submit" className="os-btn os-btn--outline os-btn--sm">Simulate</button>
      </div>
      {message && <p className="os-hint">{message}</p>}
    </form>
  );
}

// --------------------------------------------------------------------------
function Reviews() {
  const [status, setStatus] = useState<'open' | 'resolved' | 'all'>('open');
  const { data, error, reload } = useLoad<Row[]>(`/reviews?status=${status}`);
  const [message, setMessage] = useState<string | null>(null);
  const resolve = async (review: Row, action: 'confirm_purchase' | 'reject' | 'dismiss') => {
    let purchaseId = review.purchase?.id as string | undefined;
    if (action === 'confirm_purchase') {
      const entered = window.prompt('Purchase ID this payment pays for:', purchaseId ?? '');
      if (!entered) return;
      purchaseId = entered.trim();
    }
    const reason = askReason(`${action.replace('_', ' ')} on review ${review.id}`);
    if (!reason) return;
    try {
      await call(`/reviews/${review.id}/resolve`, { method: 'POST', body: { action, reason, purchase_id: purchaseId } });
      setMessage(`Review ${review.id}: ${action.replace('_', ' ')} recorded.`);
      reload();
    } catch (e) {
      setMessage(e instanceof ApiError ? e.detail : 'Failed.');
    }
  };
  if (error) return <ErrorState message={error} onRetry={reload} />;
  return (
    <div className="grid gap-4">
      <div className="os-filters">
        <div className="os-field"><label className="os-label" htmlFor="rv-status">Show</label>
          <select id="rv-status" className="os-input" value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
            <option value="open">Open</option><option value="resolved">Resolved</option><option value="all">All</option>
          </select></div>
      </div>
      <p className="os-hint">Nothing in this queue opens a course by itself. Confirming attaches the recorded deposit to a
        checkout and grants the course; rejecting records that it will be refunded by hand.</p>
      {message && <p className="os-hint">{message}</p>}
      {!data ? <LoadingState /> : data.length === 0 ? <p className="os-hint">No reviews.</p> : (
        <Table head={['#', 'Kind', 'Summary', 'Payment', 'Purchase / student', 'Created', 'Status', '']}>
          {data.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td><Badge value={r.kind} /></td>
              <td>{r.summary}{r.detail?.near_misses?.length ? <div className="os-hint">{r.detail.near_misses.join('; ')}</div> : null}</td>
              <td className="os-mono">{r.payment ? `${r.payment.amount} ${r.payment.token} · ${r.payment.network} · ${r.payment.tx_hash || r.payment.provider_ref}` : '—'}</td>
              <td>{r.purchase ? <><span className="os-mono">{r.purchase.id}</span><div className="os-hint">{r.purchase.student.email}</div></> : '—'}</td>
              <td>{formatDateTime(r.created_at)}</td>
              <td><Badge value={r.status} />{r.resolution && <div className="os-hint">{r.resolution} — {r.resolved_by}: {r.resolution_reason}</div>}</td>
              <td>
                {r.status === 'open' && (
                  <div className="flex flex-col gap-1">
                    {r.payment && <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => resolve(r, 'confirm_purchase')}>Confirm…</button>}
                    <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => resolve(r, 'reject')}>Reject…</button>
                    <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={() => resolve(r, 'dismiss')}>Dismiss…</button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}

// --------------------------------------------------------------------------
function Purchases() {
  const [filters, setFilters] = useState({ status: '', product: '', course_site: '', since: '', until: '', method: '', q: '' });
  const query = new URLSearchParams(Object.entries(filters).filter(([, v]) => v)).toString();
  const { data, error, reload } = useLoad<Row>(`/purchases${query ? `?${query}` : ''}`);
  const [detail, setDetail] = useState<Row | null>(null);
  const set = (k: keyof typeof filters) => (e: { target: { value: string } }) => setFilters((f) => ({ ...f, [k]: e.target.value }));
  const open = async (id: string) => setDetail(await call(`/purchases/${id}`));
  const refund = async (id: string, state: string) => {
    const reason = askReason(`marking ${id} ${state}`);
    if (!reason) return;
    const revoke = state === 'refunded' && window.confirm('Also end the learner\'s access to the course?');
    try {
      await call(`/purchases/${id}/refund`, { method: 'POST', body: { state, reason, revoke_access: revoke } });
      reload();
      void open(id);
    } catch (e) {
      window.alert(e instanceof ApiError ? e.detail : 'Failed.');
    }
  };
  if (error) return <ErrorState message={error} onRetry={reload} />;
  return (
    <div className="grid gap-4">
      <div className="os-filters">
        {([['status', 'Status'], ['product', 'Course (slug)'], ['course_site', 'Site / language'], ['method', 'Payment method'], ['q', 'Search']] as const).map(([k, label]) => (
          <div key={k} className="os-field"><label className="os-label" htmlFor={`pf-${k}`}>{label}</label>
            <input id={`pf-${k}`} className="os-input" value={filters[k]} onChange={set(k)} /></div>
        ))}
        <div className="os-field"><label className="os-label" htmlFor="pf-since">From</label>
          <input id="pf-since" type="date" className="os-input" value={filters.since} onChange={set('since')} /></div>
        <div className="os-field"><label className="os-label" htmlFor="pf-until">To</label>
          <input id="pf-until" type="date" className="os-input" value={filters.until} onChange={set('until')} /></div>
      </div>
      {!data ? <LoadingState /> : (
        <>
          <p className="os-hint">{data.total} purchase(s)</p>
          <Table head={['Purchase', 'Student', 'Course', 'Amount', 'Network', 'Status', 'Created', 'Detected', 'Confirmed', 'Transaction']}>
            {data.rows.map((p: Row) => (
              <tr key={p.id}>
                <td><button type="button" className="os-link os-mono" onClick={() => void open(p.id)}>{p.id}</button></td>
                <td>{p.student.email}<div className="os-hint">{p.student.site}</div></td>
                <td>{p.product.title}</td>
                <td className="os-mono">{p.amount_due} {p.token}</td>
                <td>{p.network}</td>
                <td><Badge value={p.status} /></td>
                <td>{formatDateTime(p.created_at)}</td>
                <td>{formatDateTime(p.detected_at)}</td>
                <td>{formatDateTime(p.confirmed_at)}</td>
                <td className="os-mono">{p.tx_hash ?? p.claimed_tx_hash ?? '—'}</td>
              </tr>
            ))}
          </Table>
        </>
      )}
      {detail && (
        <section className="os-summary" aria-label="Purchase detail">
          <p className="os-section-title">Purchase {detail.purchase.id} — <Badge value={detail.purchase.status} /></p>
          <p className="os-hint">{detail.purchase.status_reason}</p>
          <div className="flex flex-wrap gap-2">
            {['refund_requested', 'refund_pending', 'refunded'].map((s) => (
              <button key={s} type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => refund(detail.purchase.id, s)}>
                Mark {s.replace('_', ' ')}…
              </button>
            ))}
          </div>
          <p className="os-hint">Refunds are paid by hand, outside the application: it holds no key that can move funds.</p>
          <h4 className="os-section-title mt-3">Payments</h4>
          <Table head={['Amount', 'Network', 'To', 'Transaction', 'State', 'Confirmations', 'Match']}>
            {detail.payments.map((p: Row) => (
              <tr key={p.id}><td className="os-mono">{p.amount} {p.token}</td><td>{p.network}</td><td className="os-mono">{p.to_address}</td>
                <td className="os-mono">{p.tx_hash || p.provider_ref}</td><td>{p.provider_state}</td><td>{p.confirmations}</td><td><Badge value={p.match_status} /></td></tr>
            ))}
          </Table>
          <h4 className="os-section-title mt-3">History</h4>
          <Table head={['When', 'Event', 'From', 'To', 'By', 'Reason']}>
            {detail.events.map((e: Row) => (
              <tr key={e.id}><td>{formatDateTime(e.at)}</td><td>{e.kind}</td><td>{e.previous_state}</td><td>{e.new_state}</td><td>{e.actor}</td><td>{e.reason}</td></tr>
            ))}
          </Table>
        </section>
      )}
    </div>
  );
}

// --------------------------------------------------------------------------
function Payments() {
  const [match, setMatch] = useState('');
  const [q, setQ] = useState('');
  const query = new URLSearchParams(Object.entries({ match_status: match, q }).filter(([, v]) => v)).toString();
  const { data, error, reload } = useLoad<Row>(`/payments${query ? `?${query}` : ''}`);
  if (error) return <ErrorState message={error} onRetry={reload} />;
  return (
    <div className="grid gap-4">
      <div className="os-filters">
        <div className="os-field"><label className="os-label" htmlFor="pm-match">Match</label>
          <select id="pm-match" className="os-input" value={match} onChange={(e) => setMatch(e.target.value)}>
            <option value="">All</option>{['matched', 'review', 'unmatched', 'unrelated', 'rejected'].map((m) => <option key={m}>{m}</option>)}
          </select></div>
        <div className="os-field"><label className="os-label" htmlFor="pm-q">Transaction / reference</label>
          <input id="pm-q" className="os-input" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      </div>
      {!data ? <LoadingState /> : (
        <Table head={['Arrived', 'Amount', 'Token', 'Network', 'Destination', 'Transaction', 'OKX ref', 'State', 'Conf.', 'Final', 'Match', 'Purchase']}>
          {data.rows.map((p: Row) => (
            <tr key={p.id}>
              <td>{formatDateTime(p.provider_ts)}</td><td className="os-mono">{p.amount}</td><td>{p.token}</td><td>{p.network}</td>
              <td className="os-mono">{p.to_address || (p.onchain ? '' : 'internal transfer')}</td><td className="os-mono">{p.tx_hash}</td>
              <td className="os-mono">{p.provider_ref}</td><td>{p.provider_state}</td><td>{p.confirmations}</td>
              <td>{formatDateTime(p.final_at)}</td><td><Badge value={p.match_status} /></td><td className="os-mono">{p.purchase ?? '—'}</td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}

// --------------------------------------------------------------------------
function Enrollments() {
  const [q, setQ] = useState('');
  const { data, error, reload } = useLoad<Row[]>(`/enrollments${q ? `?q=${encodeURIComponent(q)}` : ''}`);
  const [form, setForm] = useState({ user_id: '', product: '', reason: '' });
  const [message, setMessage] = useState<string | null>(null);
  const grant = async (event: FormEvent) => {
    event.preventDefault();
    try {
      await call('/enrollments', { method: 'POST', body: { user_id: Number(form.user_id), product: form.product, reason: form.reason } });
      setMessage('Enrollment granted and recorded.');
      setForm({ user_id: '', product: '', reason: '' });
      reload();
    } catch (e) {
      setMessage(e instanceof ApiError ? e.detail : 'Failed.');
    }
  };
  const revoke = async (id: number) => {
    const reason = askReason(`revoking enrollment ${id}`);
    if (!reason) return;
    try {
      await call(`/enrollments/${id}/revoke`, { method: 'POST', body: { reason } });
      reload();
    } catch (e) {
      window.alert(e instanceof ApiError ? e.detail : 'Failed.');
    }
  };
  if (error) return <ErrorState message={error} onRetry={reload} />;
  return (
    <div className="grid gap-4">
      <form className="os-summary" onSubmit={grant}>
        <p className="os-section-title">Grant a course without a payment</p>
        <div className="os-filters">
          <div className="os-field"><label className="os-label" htmlFor="en-user">Learner id</label>
            <input id="en-user" className="os-input" value={form.user_id} onChange={(e) => setForm({ ...form, user_id: e.target.value })} /></div>
          <div className="os-field"><label className="os-label" htmlFor="en-product">Course (slug)</label>
            <input id="en-product" className="os-input" value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} /></div>
          <div className="os-field" style={{ flex: 1 }}><label className="os-label" htmlFor="en-reason">Reason (recorded)</label>
            <input id="en-reason" className="os-input" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} /></div>
          <button type="submit" className="os-btn os-btn--outline os-btn--sm" disabled={form.reason.trim().length < 5}>Grant</button>
        </div>
        {message && <p className="os-hint">{message}</p>}
      </form>
      <div className="os-filters"><div className="os-field"><label className="os-label" htmlFor="en-q">Search by email</label>
        <input id="en-q" className="os-input" value={q} onChange={(e) => setQ(e.target.value)} /></div></div>
      {!data ? <LoadingState /> : (
        <Table head={['Learner', 'Course', 'Source', 'Status', 'Since', 'Purchase', 'Granted by', 'Reason', '']}>
          {data.map((e) => (
            <tr key={e.id}>
              <td>{e.student?.email}<div className="os-hint">id {e.student?.id} · {e.student?.site}</div></td>
              <td>{e.product}</td><td>{e.source}</td><td><Badge value={e.status} /></td>
              <td>{formatDateTime(e.enrolled_at)}</td><td className="os-mono">{e.purchase ?? '—'}</td>
              <td>{e.granted_by ?? '—'}</td><td>{e.reason}</td>
              <td>{e.status === 'active' && <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={() => revoke(e.id)}>Revoke…</button>}</td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}

// --------------------------------------------------------------------------
function Products() {
  const { data, error, reload } = useLoad<Row[]>('/products');
  const edit = async (product: Row, change: Row, what: string) => {
    const reason = askReason(what);
    if (!reason) return;
    try {
      await call(`/products/${product.slug}`, { method: 'PATCH', body: { ...change, reason } });
      reload();
    } catch (e) {
      window.alert(e instanceof ApiError ? e.detail : 'Failed.');
    }
  };
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <LoadingState />;
  return (
    <Table head={['Product', 'Site', 'Price', 'Status', 'Published', 'Description', '']}>
      {data.map((p) => (
        <tr key={p.slug}>
          <td>{p.title}<div className="os-hint os-mono">{p.slug}</div></td><td>{p.site}</td>
          <td>${p.price_usd} {p.currency}</td><td><Badge value={p.status} /></td><td>{String(p.published)}</td>
          <td>{p.description}</td>
          <td>
            <div className="flex flex-col gap-1">
              <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => {
                const price = window.prompt('New price in USD (applies to new checkouts only):', p.price_usd);
                if (price) void edit(p, { price_usd: price }, `changing the price of ${p.slug}`);
              }}>Price…</button>
              <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={() =>
                void edit(p, { status: p.status === 'active' ? 'inactive' : 'active' }, `${p.status === 'active' ? 'withdrawing' : 'restoring'} ${p.slug}`)}>
                {p.status === 'active' ? 'Withdraw from sale…' : 'Put on sale…'}
              </button>
            </div>
          </td>
        </tr>
      ))}
    </Table>
  );
}

// --------------------------------------------------------------------------
function Ledger() {
  const { data, error, reload } = useLoad<Row[]>('/events?limit=300');
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <LoadingState />;
  return (
    <>
      <p className="os-hint mb-2">Append-only: the database refuses to change or delete these records.</p>
      <Table head={['When', 'Event', 'From', 'To', 'By', 'Purchase', 'Payment', 'Reason']}>
        {data.map((e) => (
          <tr key={e.id}><td>{formatDateTime(e.at)}</td><td>{e.kind}</td><td>{e.previous_state}</td><td>{e.new_state}</td>
            <td>{e.actor}</td><td>{e.purchase_id ?? ''}</td><td>{e.payment_id ?? ''}</td><td>{e.reason}</td></tr>
        ))}
      </Table>
    </>
  );
}

export default function AdminPaymentsPage() {
  useDocumentTitle('Payments · Administration');
  // An administrator's session is academy-wide, so any site's client holds it.
  const { status, user, restoreTried, recheck } = useSiteAuth('programming');
  const [tab, setTab] = useState<Tab>('Overview');
  useEffect(() => {
    if (status === 'anonymous' && !restoreTried) void recheck();
  }, [status, restoreTried, recheck]);
  if (status === 'loading' || (status === 'anonymous' && !restoreTried)) {
    return <main id="os-main" className="os-page"><LoadingState label="Checking your session…" /></main>;
  }
  if (status !== 'authenticated' || !user) {
    return <Navigate to={`/login?next=${encodeURIComponent('/admin/payments')}`} replace />;
  }
  if (user.role !== 'admin') {
    return <main id="os-main" className="os-page"><ErrorState title="Administrators only" message="This page is for the academy's administrators." /></main>;
  }
  return (
    <main id="os-main" tabIndex={-1} className="os-page adm outline-none" data-platform="account">
      <AdminNav />
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Administration</p>
          <h1 className="os-page-title">Payments</h1>
          <p className="os-page-desc">Courses, purchases, USDT payments, the review queue and reconciliation.</p>
        </div>
      </header>
      <div className="os-tabs-bar" role="tablist">
        {TABS.map((name) => (
          <button key={name} type="button" role="tab" aria-selected={tab === name} onClick={() => setTab(name)}>{name}</button>
        ))}
      </div>
      {tab === 'Overview' && <Overview />}
      {tab === 'Review queue' && <Reviews />}
      {tab === 'Purchases' && <Purchases />}
      {tab === 'Payments' && <Payments />}
      {tab === 'Enrollments' && <Enrollments />}
      {tab === 'Products' && <Products />}
      {tab === 'Ledger' && <Ledger />}
    </main>
  );
}
