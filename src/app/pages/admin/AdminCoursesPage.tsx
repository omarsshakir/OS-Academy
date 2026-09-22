import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { adminApi } from '@/shared/admin/api';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { AREA_LABEL } from '@/shared/courses/catalog';
import { AdminPage, courseName, coursesOpenedBy, useAdminData } from './AdminShell';

/**
 * /admin/courses — what the academy sells, and who holds it. A product is
 * what a learner enrolls in; the technology product opens six courses, each
 * language product one. The counts are the server's, per product.
 */
export default function AdminCoursesPage() {
  return (
    <AdminPage
      title="Courses"
      description="Each enrollment is in a product. The technology enrollment opens all six technology courses; each language is its own."
    >
      <Courses />
    </AdminPage>
  );
}

function Courses() {
  const { data, error, reload } = useAdminData(() => adminApi.courses(), 'courses');
  if (error && !data) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <LoadingState label="Loading courses…" />;
  if (data.length === 0) return <p className="os-hint">No courses.</p>;

  return (
    <div className="adm-courses">
      {data.map((product) => {
        const counts = product.enrollments;
        const opens = coursesOpenedBy(product.slug);
        return (
          <article key={product.slug} className="os-card os-card--pad adm-course" data-platform={product.site}>
            <div className="os-card__head">
              <div className="min-w-0">
                <h2 className="os-card__title">{courseName(product)}</h2>
                <p className="os-card__subtitle">
                  {AREA_LABEL[product.site] ?? product.site} · ${product.price_usd} · <span className="os-mono">{product.slug}</span>
                </p>
              </div>
              <span className={`os-badge ${product.available ? 'os-badge--success' : 'os-badge--muted'}`}>
                {product.available ? 'On sale' : product.published ? 'Withdrawn from sale' : 'Unpublished'}
              </span>
            </div>
            {opens.length > 1 && <p className="os-hint mb-3">Opens: {opens.join(' · ')}</p>}
            {counts && (
              <dl className="adm-counts">
                <div><dt>Active</dt><dd>{counts.active}</dd></div>
                <div><dt>Paid</dt><dd>{counts.purchase}</dd></div>
                <div><dt>Admin grants</dt><dd>{counts.admin_granted}</dd></div>
                <div><dt>Revoked</dt><dd>{counts.revoked}</dd></div>
                {counts.other_environment > 0 && <div><dt>Other environment</dt><dd>{counts.other_environment}</dd></div>}
              </dl>
            )}
            <div className="mt-4">
              <Link to={`/admin/courses/${product.slug}`} className="os-btn os-btn--outline os-btn--sm">
                Students <ArrowRight size={15} aria-hidden />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
