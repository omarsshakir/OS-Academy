import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ShoppingCart } from 'lucide-react';
import { useAccounts, useSignedInSites } from '@/shared/auth/AuthProvider';
import type { SiteId } from '@/shared/auth/api';
import { ProgressBar } from '@/shared/components/Progress';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { PLATFORM_BY_ID } from '@/shared/platforms';
import { usePlatformSummaries } from '@/shared/progress/summaries';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import {
  formatDateTime, getPurchases, getSiteAccess, type Purchase, type SiteAccess,
} from '@/shared/commerce/api';
import { productListing } from '@/shared/courses/catalog';

/**
 * My courses: for every site this browser is signed in to, whether the
 * account holds the course, progress on it, and the purchase history.
 * Each site's account is separate, so each is asked separately.
 */
export default function MyCoursesPage() {
  useDocumentTitle('My courses');
  const accounts = useAccounts();
  const signedIn = useSignedInSites();
  const summaries = usePlatformSummaries();
  const [access, setAccess] = useState<Partial<Record<SiteId, SiteAccess>>>({});
  const [purchases, setPurchases] = useState<Partial<Record<SiteId, Purchase[]>>>({});
  const key = signedIn.join(',');
  const global = signedIn.length > 0 && accounts[signedIn[0]].isGlobal;

  useEffect(() => {
    const sites = key ? (key.split(',') as SiteId[]) : [];
    sites.forEach((site) => {
      getSiteAccess(site).then((a) => setAccess((cur) => ({ ...cur, [site]: a }))).catch(() => undefined);
      if (!global) {
        getPurchases(site).then((p) => setPurchases((cur) => ({ ...cur, [site]: p }))).catch(() => undefined);
      }
    });
  }, [key, global]);

  const history = Object.values(purchases).flat().filter(Boolean) as Purchase[];
  history.sort((a, b) => b.created_at.localeCompare(a.created_at));

  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">My account</p>
          <h1 className="os-page-title">My courses</h1>
          <p className="os-page-desc">
            {signedIn.length === 0
              ? 'Each OS Academy site has its own account. Sign in to a site to see your courses here.'
              : global ? 'Administrators open every course.' : 'Your courses and purchases on the sites you are signed in to.'}
          </p>
        </div>
      </header>

      {signedIn.length === 0 && (
        <Link to="/courses" className="os-btn os-btn--primary"><ShoppingCart size={16} aria-hidden /> Browse courses</Link>
      )}

      <div className="os-course-grid">
        {signedIn.map((site) => {
          const platform = PLATFORM_BY_ID[site];
          const state = access[site];
          const summary = summaries[site];
          return (
            <article key={site} className="os-course-card" data-platform={site}>
              <div className="os-course-card__head">
                <PlatformGlyph platform={site} size={40} />
                <div>
                  <h2 className="os-course-card__title">{platform.brand}</h2>
                  <p className="os-course-card__meta">
                    {!state ? 'Checking…' : state.has_access
                      ? (state.is_admin ? 'Administrator' : state.enrollment?.source === 'purchase' ? 'Paid' : 'Included in your account')
                      : 'Not included in your account'}
                  </p>
                </div>
              </div>
              {state?.has_access && summary.percent !== null && (
                <div>
                  <p className="os-course-card__meta mb-1">Progress: {summary.percent}%</p>
                  <ProgressBar value={summary.percent} label={`${platform.brand} progress`} size="sm" />
                </div>
              )}
              {state?.has_access ? (
                <Link to={summary.continueTo?.href ?? platform.path} className="os-btn os-btn--platform os-btn--block">
                  <BookOpen size={16} aria-hidden /> Continue course <ArrowRight size={15} aria-hidden />
                </Link>
              ) : state?.product ? (
                <Link to={productListing(state.product).page} className="os-btn os-btn--outline os-btn--block">
                  <ShoppingCart size={16} aria-hidden /> Get {platform.brand}
                </Link>
              ) : null}
            </article>
          );
        })}
      </div>

      {!global && signedIn.length > 0 && (
        <section className="os-section mt-10" aria-labelledby="purchase-history">
          <h2 id="purchase-history" className="os-section-title">Purchase history</h2>
          {history.length === 0 ? (
            <p className="os-hint">No purchases yet.</p>
          ) : (
            <div className="os-table-wrap">
              <table className="os-table">
                <thead>
                  <tr><th>Course</th><th>Amount</th><th>Status</th><th>Date</th><th>Purchase</th></tr>
                </thead>
                <tbody>
                  {history.map((p) => (
                    <tr key={p.id}>
                      <td>{p.product ? productListing(p.product).title : p.product_title}</td>
                      <td>{p.payment ? p.payment.amount : p.amount_due} {p.token}</td>
                      <td>{p.status_label}</td>
                      <td>{formatDateTime(p.confirmed_at ?? p.created_at)}</td>
                      <td>
                        {p.product ? (
                          <Link className="os-link os-mono" to={`/checkout/${p.product.slug}/${p.id}`}>{p.id}</Link>
                        ) : <span className="os-mono">{p.id}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
