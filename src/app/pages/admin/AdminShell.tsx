import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { NavLink, Navigate, useLocation, useSearchParams } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, GraduationCap, LayoutDashboard, ListChecks, ScrollText, Users, Wallet,
} from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { ApiError } from '@/shared/auth/api';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { coursesOfProduct, productListing } from '@/shared/courses/catalog';
import type { AdminEnrollment, AdminProduct } from '@/shared/admin/api';
import { useDocumentTitle } from '@/shared/utilities/hooks';

/**
 * The academy administration pages' shared frame: the administrators-only
 * gate, the navigation between the pages, and the pieces every page uses.
 *
 * The gate decides what to render; it is not what protects the data. The
 * server refuses these pages (page guard) and every call behind them
 * (require_admin) to anyone but an administrator.
 */

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'Users', icon: Users, end: false },
  { to: '/admin/courses', label: 'Courses', icon: GraduationCap, end: false },
  { to: '/admin/enrollments', label: 'Enrollments', icon: ListChecks, end: false },
  { to: '/admin/audit', label: 'Audit', icon: ScrollText, end: false },
  { to: '/admin/payments', label: 'Payments', icon: Wallet, end: false },
] as const;

export function AdminNav() {
  return (
    <nav className="adm-nav" aria-label="Administration">
      {NAV.map(({ to, label, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end} className="adm-nav__link">
          <Icon size={16} aria-hidden />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

/** Renders its children only for a signed-in administrator. */
export function RequireAdmin({ children }: { children: ReactNode }) {
  // An administrator's session is academy-wide, so any site's client holds it.
  const { status, user, restoreTried, recheck } = useSiteAuth('programming');
  const location = useLocation();
  useEffect(() => {
    if (status === 'anonymous' && !restoreTried) void recheck();
  }, [status, restoreTried, recheck]);

  if (status === 'loading' || (status === 'anonymous' && !restoreTried)) {
    return <main id="os-main" className="os-page"><LoadingState label="Checking your session…" /></main>;
  }
  if (status === 'offline') {
    return <main id="os-main" className="os-page"><ErrorState title="OS Academy is unavailable" message="The server cannot be reached." onRetry={recheck} /></main>;
  }
  if (status !== 'authenticated' || !user) {
    const next = `${location.pathname}${location.search}`;
    return <Navigate to={`/login?next=${encodeURIComponent(next)}`} replace />;
  }
  if (user.role !== 'admin') {
    return (
      <main id="os-main" className="os-page">
        <ErrorState title="Administrators only" message="This page is for the academy's administrators." />
      </main>
    );
  }
  return <>{children}</>;
}

export function AdminPage({ title, description, actions, children }: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}) {
  useDocumentTitle(`${title} · Administration`);
  return (
    <RequireAdmin>
      <main id="os-main" tabIndex={-1} className="os-page adm outline-none" data-platform="account">
        <AdminNav />
        <header className="os-page-header">
          <div>
            <p className="os-eyebrow">Administration</p>
            <h1 className="os-page-title">{title}</h1>
            {description && <p className="os-page-desc">{description}</p>}
          </div>
          {actions}
        </header>
        {children}
      </main>
    </RequireAdmin>
  );
}

/**
 * Loads data for an admin view, again whenever `key` changes. The last answer
 * stays on screen while the next page or filter loads, so tables do not blink.
 */
export function useAdminData<T>(load: () => Promise<T>, key: string) {
  const loader = useRef(load);
  loader.current = load;
  const [tick, setTick] = useState(0);
  const [state, setState] = useState<{ key: string; data: T | null; error: string | null }>({
    key: '', data: null, error: null,
  });
  const current = `${key}#${tick}`;

  useEffect(() => {
    let cancelled = false;
    loader.current().then(
      (data) => {
        if (!cancelled) setState({ key: current, data, error: null });
      },
      (error: unknown) => {
        if (!cancelled) {
          setState((previous) => ({
            key: current,
            data: previous.data,
            error: error instanceof ApiError ? error.detail : 'This could not be loaded.',
          }));
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [current]);

  const reload = useCallback(() => setTick((value) => value + 1), []);
  return { data: state.data, error: state.error, loading: state.key !== current, reload };
}

/**
 * Filters kept in the address bar, so a filtered list survives a reload, can
 * be shared, and Back returns to it. Changing a filter returns to page 1.
 */
export function useFilters<K extends string>(names: readonly K[]) {
  const [params, setParams] = useSearchParams();
  const values = Object.fromEntries(names.map((name) => [name, params.get(name) ?? ''])) as Record<K, string>;
  const page = Math.max(1, Number(params.get('page')) || 1);
  const set = useCallback((name: K | 'page', value: string) => {
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (value) next.set(name, value);
      else next.delete(name);
      if (name !== 'page') next.delete('page');
      return next;
    }, { replace: true });
  }, [setParams]);
  return { values, page, set };
}

/** A search box that asks the server once typing pauses. */
export function SearchField({ id, label, value, onChange, placeholder }: {
  id: string; label: string; value: string; onChange: (value: string) => void; placeholder?: string;
}) {
  const [text, setText] = useState(value);
  const changed = useRef(onChange);
  changed.current = onChange;
  useEffect(() => setText(value), [value]);
  useEffect(() => {
    if (text === value) return undefined;
    const timer = window.setTimeout(() => changed.current(text.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [text, value]);
  return (
    <div className="os-field adm-search">
      <label className="os-label" htmlFor={id}>{label}</label>
      <input
        id={id}
        className="os-input"
        type="search"
        value={text}
        placeholder={placeholder}
        maxLength={120}
        onChange={(event) => setText(event.target.value)}
      />
    </div>
  );
}

export function Pagination({ page, perPage, total, onPage }: {
  page: number; perPage: number; total: number; onPage: (page: number) => void;
}) {
  const pages = Math.max(1, Math.ceil(total / perPage));
  if (total === 0) return null;
  const first = (page - 1) * perPage + 1;
  const last = Math.min(total, page * perPage);
  return (
    <nav className="adm-pager" aria-label="Pages">
      <span className="os-hint">{first}–{last} of {total.toLocaleString('en-US')}</span>
      <span className="adm-pager__buttons">
        <button type="button" className="os-btn os-btn--outline os-btn--sm" disabled={page <= 1} onClick={() => onPage(page - 1)}>
          <ChevronLeft size={15} aria-hidden /> Previous
        </button>
        <span className="os-hint">Page {page} of {pages}</span>
        <button type="button" className="os-btn os-btn--outline os-btn--sm" disabled={page >= pages} onClick={() => onPage(page + 1)}>
          Next <ChevronRight size={15} aria-hidden />
        </button>
      </span>
    </nav>
  );
}

export function Table({ head, children, caption }: { head: string[]; children: ReactNode; caption?: string }) {
  return (
    <div className="os-table-wrap">
      <table className="os-table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead><tr>{head.map((h, i) => <th key={`${h}-${i}`} scope="col">{h}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/** An enrollment's state in words: active, withdrawn, or bought in the other payment environment. */
export function EnrollmentState({ row }: { row: Pick<AdminEnrollment, 'status' | 'counts_here'> }) {
  if (row.status === 'active' && row.counts_here) return <span className="os-badge os-badge--success">Active</span>;
  if (row.status === 'revoked') return <span className="os-badge os-badge--error">Revoked</span>;
  return <span className="os-badge os-badge--muted" title="Paid in the other payment environment: it opens nothing here.">Other environment</span>;
}

export function SourceLabel({ source }: { source: string }) {
  return <>{source === 'purchase' ? 'Payment' : source === 'admin_granted' ? 'Admin grant' : source}</>;
}

export function AccountState({ active, locked }: { active: boolean; locked?: boolean }) {
  if (!active) return <span className="os-badge os-badge--error">Deactivated</span>;
  if (locked) return <span className="os-badge os-badge--warning">Locked</span>;
  return <span className="os-badge os-badge--success">Active</span>;
}

/** A product as learners know it, with the courses it opens. */
export function courseName(product: Pick<AdminProduct, 'slug' | 'site' | 'title'>): string {
  return productListing({ ...product, description: '' }).title;
}

export function coursesOpenedBy(slug: string): string[] {
  return coursesOfProduct(slug).map((course) => course.title);
}

export function formatWhen(iso: string | null | undefined): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}

export function formatDay(iso: string | null | undefined): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString(undefined, { dateStyle: 'medium' });
}
