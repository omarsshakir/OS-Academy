import { Link } from 'react-router-dom';
import {
  BookOpen, ClipboardCheck, Cookie, CreditCard, FileText, KeyRound, ShieldCheck, ArrowRight,
} from 'lucide-react';
import {
  LEGAL_DOCUMENTS, LEGAL_EFFECTIVE_DATE, LEGAL_LAST_UPDATED, LEGAL_ROOT, LEGAL_VERSION,
  formatLegalDate, legalPath,
} from '@/shared/legal/registry';
import { PendingDetailsNotice } from '@/shared/legal/render';
import { useDocumentMeta, useDocumentTitle } from '@/shared/utilities/hooks';

/**
 * /legal — the Legal Center.
 *
 * One page that leads to every policy, so a learner looking for "the refund
 * rules" has one place to start rather than a guess between three paths.
 *
 * The icons are decorative and hidden from assistive technology: each card is
 * a link whose name is its title, and nothing here is distinguished by colour
 * or by icon alone.
 */

const ICONS: Record<string, typeof FileText> = {
  terms: FileText,
  privacy: ShieldCheck,
  courses: BookOpen,
  payments: CreditCard,
  exams: ClipboardCheck,
  accounts: KeyRound,
  cookies: Cookie,
};

const DESCRIPTION = 'Important information about using OS Academy, purchasing courses, managing your '
  + 'account, and protecting your information.';

export default function LegalCenterPage() {
  useDocumentTitle('Legal Center');
  useDocumentMeta({ description: DESCRIPTION, canonicalPath: LEGAL_ROOT });

  return (
    <main id="os-main" className="os-page os-doc-page" tabIndex={-1}>
      <header className="os-page-header">
        <p className="os-doc__eyebrow">OS Academy</p>
        <h1 className="os-page-title">Legal Center</h1>
        <p className="os-page-desc os-doc__lede">{DESCRIPTION}</p>
        <p className="os-doc__stamp">
          <span>Version {LEGAL_VERSION}</span>
          <span>Effective {formatLegalDate(LEGAL_EFFECTIVE_DATE)}</span>
          <span>Last updated {formatLegalDate(LEGAL_LAST_UPDATED)}</span>
        </p>
      </header>

      <PendingDetailsNotice />

      <nav className="os-doc-grid" aria-label="Policies">
        {LEGAL_DOCUMENTS.map((doc) => {
          const Icon = ICONS[doc.slug] ?? FileText;
          return (
            <Link key={doc.slug} to={legalPath(doc.slug)} className="os-doc-card">
              <span className="os-doc-card__icon" aria-hidden>
                <Icon size={20} />
              </span>
              <span className="os-doc-card__body">
                <span className="os-doc-card__title">{doc.title}</span>
                <span className="os-doc-card__desc">{doc.description}</span>
              </span>
              <ArrowRight className="os-doc-card__go" size={16} aria-hidden />
            </Link>
          );
        })}
      </nav>

      <section className="os-card os-card--pad os-doc__aside" aria-labelledby="legal-help">
        <h2 id="legal-help" className="os-card__title">Looking for something specific?</h2>
        <ul className="os-doc__aside-list">
          <li>
            <strong>What a purchase opens, and whether a refund is possible</strong> —{' '}
            <Link className="os-link" to={legalPath('payments')}>Payments &amp; Refund Policy</Link>.
          </li>
          <li>
            <strong>Which courses one enrolment includes</strong> —{' '}
            <Link className="os-link" to={legalPath('courses')}>Course &amp; Enrollment Policy</Link>.
          </li>
          <li>
            <strong>Whether anyone can see your password</strong> —{' '}
            <Link className="os-link" to={legalPath('accounts')}>Account &amp; Security Policy</Link>. They cannot.
          </li>
          <li>
            <strong>What is stored about you</strong> —{' '}
            <Link className="os-link" to={legalPath('privacy')}>Privacy Policy</Link>.
          </li>
          <li>
            <strong>How an examination is timed and marked</strong> —{' '}
            <Link className="os-link" to={legalPath('exams')}>Examination Policy</Link>.
          </li>
        </ul>
      </section>
    </main>
  );
}
