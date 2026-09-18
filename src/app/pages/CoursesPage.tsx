import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { PLATFORM_BY_ID } from '@/shared/platforms';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { getCatalogue, formatUsd, type Catalogue, type Product } from '@/shared/commerce/api';
import { CourseAction } from '@/shared/commerce/components';

/**
 * /courses — every course OS Academy sells — and /courses/:slug, one course.
 *
 * A learner lands here from a site they have no course on (the server sends
 * them to /courses?site=…&locked=1), so the page says plainly why, and what
 * buying involves, before anyone reaches a payment.
 */
export default function CoursesPage() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const lockedSite = params.get('locked') ? params.get('site') : null;
  const highlight = params.get('site');
  const [catalogue, setCatalogue] = useState<Catalogue | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getCatalogue().then(setCatalogue).catch(() => setError('The courses could not be loaded.'));
  }, []);

  const single = slug ? catalogue?.products.find((p) => p.slug === slug) : undefined;
  useDocumentTitle(single ? `${single.title} · Courses` : 'Courses');

  if (error) return <main id="os-main" className="os-page"><ErrorState message={error} /></main>;
  if (!catalogue) return <main id="os-main" className="os-page"><LoadingState label="Loading courses…" /></main>;
  if (slug && !single) {
    return <main id="os-main" className="os-page"><ErrorState title="No such course" message="This course does not exist." /></main>;
  }

  const products = single ? [single] : catalogue.products;
  const locked = lockedSite && lockedSite in PLATFORM_BY_ID ? PLATFORM_BY_ID[lockedSite as Product['site']] : null;
  const { payments } = catalogue;

  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">OS Academy</p>
          <h1 className="os-page-title">{single ? single.title : 'Courses'}</h1>
          <p className="os-page-desc">
            {single
              ? single.description
              : 'Each course is one complete OS Academy site — every lesson, exercise and examination on it.'}
          </p>
        </div>
      </header>

      {locked && (
        <div className="os-alert os-alert--warning mb-6" role="status">
          <Lock size={18} aria-hidden />
          <div>
            <p className="os-alert__title">Your account does not include {locked.brand} yet</p>
            <p>Buy the course below to open it. You stay signed in while you do.</p>
          </div>
        </div>
      )}
      {payments.enabled && payments.environment === 'test' && (
        <p className="os-testmode mb-6" role="note">
          TEST MODE — payments here are simulated. Do not send real funds.
        </p>
      )}

      <div className="os-course-grid">
        {products.map((product) => {
          const platform = PLATFORM_BY_ID[product.site];
          return (
            <article
              key={product.slug}
              className={`os-course-card${highlight === product.site ? ' os-course-card--highlight' : ''}`}
              data-platform={product.site}
            >
              <div className="os-course-card__head">
                <PlatformGlyph platform={product.site} size={44} />
                <div>
                  <h2 className="os-course-card__title">
                    {single ? platform.brand : <Link to={`/courses/${product.slug}`}>{product.title}</Link>}
                  </h2>
                  <p className="os-course-card__meta">{[product.language, product.level].filter(Boolean).join(' · ')}</p>
                </div>
              </div>
              {!single && <p className="os-course-card__desc">{product.description}</p>}
              <div className="os-price">
                <span className="os-price__amount">{formatUsd(product.price_usd)}</span>
                <span className="os-price__unit">{product.currency} · one payment · full course</span>
              </div>
              <CourseAction product={product} paymentsOpen={payments.enabled} />
            </article>
          );
        })}
      </div>

      <section className="os-section mt-10" aria-labelledby="how-payment-works">
        <h2 id="how-payment-works" className="os-section-title flex items-center gap-2">
          <ShieldCheck size={20} aria-hidden /> How payment works
        </h2>
        <ul className="os-legal__facts">
          <li>The price is {products[0] ? formatUsd(products[0].price_usd) : 'shown above'} (USD), paid in {payments.token} on {payments.network_label} only.</li>
          <li>At checkout you get an exact amount — the price plus a small identifier under $1 — that tells your payment apart from everyone else&apos;s.</li>
          <li>Your enrollment is activated after the payment is independently verified. It stays active when you sign out and back in.</li>
          <li>You can close the page while a payment confirms: it is checked on our side, not in your browser.</li>
        </ul>
        <p className="os-hint mt-3">
          <Link className="os-link" to="/terms">Terms of Service</Link> ·{' '}
          <Link className="os-link" to="/refunds">Refund Policy</Link> ·{' '}
          <Link className="os-link" to="/privacy">Privacy Policy</Link>
        </p>
      </section>
    </main>
  );
}
