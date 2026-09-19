import { AlertTriangle } from 'lucide-react';
import { useDocumentTitle } from '@/shared/utilities/hooks';

/**
 * /terms, /privacy and /refunds — the structure of the academy's policies.
 *
 * DELIBERATELY NOT LEGAL TEXT. These pages hold the headings a policy of each
 * kind needs and mark every place where the academy's own, approved wording
 * must go. Launch is blocked until that wording exists (README.md,
 * "Production Go-Live Checklist"). Nothing here should be read as a
 * promise, a legal term or legal advice.
 */

type Kind = 'terms' | 'privacy' | 'refunds';

interface Section {
  heading: string;
  /** What the final text has to cover — guidance for whoever writes it. */
  covers: string;
  /** Plain facts about how the software behaves, which the policy may rely on. */
  facts?: string[];
}

const PAGES: Record<Kind, { title: string; sections: Section[] }> = {
  terms: {
    title: 'Terms of Service',
    sections: [
      { heading: 'Who we are', covers: 'The legal entity operating OS Academy, its address and how to contact it.' },
      { heading: 'Accounts', covers: 'Who may create an account, account security, and when an account may be suspended.',
        facts: ['Each area of OS Academy — the technology courses, Turkish, English and Kurdish — has its own learner accounts.'] },
      { heading: 'Courses and access', covers: 'What buying a course includes, for how long, and on how many devices.',
        facts: ['Buying a course opens the whole course, including its graded examinations, for the account that bought it. One technology enrollment opens every technology course.'] },
      { heading: 'Prices and payment', covers: 'Prices, currency, taxes, and the accepted payment method.',
        facts: [
          'The course price is set by the academy on the server; the checkout shows the exact amount before payment.',
          'Payment is made in USDT on one stated network, to the academy\'s own deposit address.',
          'A course opens only after the payment has been independently verified.',
        ] },
      { heading: 'Refunds', covers: 'See the Refund Policy.' },
      { heading: 'Acceptable use', covers: 'What learners may not do with the course material and the service.' },
      { heading: 'Liability, changes and governing law', covers: 'Limits of liability, how these terms change, and which law applies.' },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      { heading: 'Controller and contact', covers: 'Who is responsible for personal data and how to reach them.' },
      { heading: 'What we collect', covers: 'The personal data collected and why.',
        facts: [
          'Account: name, email address, a password hash (never the password), sign-in times and addresses.',
          'Learning: progress saved by the learner\'s browser and examination results.',
          'Purchases: the course, the amount, the payment status, and the blockchain transaction reference reported by the payment provider.',
        ] },
      { heading: 'Legal basis and purposes', covers: 'The legal basis for each kind of processing.' },
      { heading: 'Processors and transfers', covers: 'Service providers (hosting, email, the exchange that receives payments) and international transfers.' },
      { heading: 'Retention', covers: 'How long each kind of data is kept, including financial records.' },
      { heading: 'Your rights', covers: 'Access, correction, deletion and objection, and how to exercise them.' },
      { heading: 'Cookies', covers: 'The cookies used.',
        facts: ['A single httpOnly session cookie per site keeps the learner signed in. No advertising or tracking cookies are set by OS Academy.'] },
    ],
  },
  refunds: {
    title: 'Refund Policy',
    sections: [
      { heading: 'When a refund is available', covers: 'The conditions under which a purchase can be refunded, and any time limit.' },
      { heading: 'How to ask', covers: 'How a learner requests a refund, and what information they need to give.' },
      { heading: 'How refunds are paid', covers: 'The currency, network and address a refund is sent to, who pays network fees, and how long it takes.',
        facts: [
          'Refunds are not automatic: the application holds no key that can move funds. An administrator records the refund, and the payment itself is made manually from the academy\'s account.',
          'Refunding a purchase can end access to the course.',
        ] },
      { heading: 'Payments that need review', covers: 'What happens to an incorrect payment (wrong amount, wrong network, late) that could not open a course.',
        facts: ['Such a payment is never lost or silently rejected: it is recorded and reviewed by an administrator.'] },
    ],
  },
};

export default function LegalPage({ kind }: { kind: Kind }) {
  const page = PAGES[kind];
  useDocumentTitle(`${page.title} (draft) · OS Academy`);
  return (
    <main id="os-main" className="os-page" tabIndex={-1}>
      <header className="os-page-header">
        <h1 className="os-page-title">{page.title}</h1>
      </header>
      <div className="os-alert os-alert--warning mb-6" role="note">
        <AlertTriangle size={18} aria-hidden />
        <div>
          <p className="os-alert__title">Draft — not the final policy</p>
          <p>
            This page shows what the {page.title} will cover. Its wording has not been written or approved
            yet, and nothing on it is a legal term or legal advice. The final text will replace this page
            before OS Academy accepts payments.
          </p>
        </div>
      </div>
      {page.sections.map((section) => (
        <section key={section.heading} className="os-legal__section">
          <h2 className="os-section-title">{section.heading}</h2>
          <p className="os-legal__placeholder">[Final text to be provided and approved: {section.covers}]</p>
          {section.facts && (
            <ul className="os-legal__facts">
              {section.facts.map((fact) => <li key={fact}>{fact}</li>)}
            </ul>
          )}
        </section>
      ))}
    </main>
  );
}
