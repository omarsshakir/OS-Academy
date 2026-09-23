import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  LEGAL_DOCUMENTS, LEGAL_EFFECTIVE_DATE, LEGAL_LAST_UPDATED, LEGAL_ROOT, LEGAL_VERSION,
  findLegalDocument, formatLegalDate, legalPath, type LegalBlock, type LegalDocument,
} from '@/shared/legal/registry';
import { LegalText } from '@/shared/legal/render';
import { useDocumentMeta, useDocumentTitle, useScrollToHash } from '@/shared/utilities/hooks';

/**
 * /legal/:slug — one policy.
 *
 * The layout is a reading layout: a column of text at a comfortable measure,
 * with the other policies and this one's own contents beside it on a wide
 * screen and above it on a narrow one.
 *
 * The contents list is a real <details> rather than a scripted accordion, so
 * it works with the keyboard and with assistive technology for free. It is
 * open by default on a wide screen — where its summary is hidden, since there
 * is room for the list to simply be there — and closed on a phone, where
 * fourteen headings would otherwise push the document off the screen.
 */

/** True while the viewport is wide enough for the sidebar to stand beside the text. */
function useWideScreen(query = '(min-width: 1024px)') {
  const [wide, setWide] = useState(() => window.matchMedia?.(query).matches ?? true);
  useEffect(() => {
    const media = window.matchMedia?.(query);
    if (!media) return undefined;
    const onChange = (event: MediaQueryListEvent) => setWide(event.matches);
    setWide(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);
  return wide;
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case 'text':
      return <p className="os-doc__p"><LegalText text={block.text} /></p>;
    case 'list':
      return (
        <>
          {block.lead && <p className="os-doc__p"><LegalText text={block.lead} /></p>}
          <ul className="os-doc__list">
            {block.items.map((item) => <li key={item}><LegalText text={item} /></li>)}
          </ul>
        </>
      );
    case 'facts':
      return (
        <>
          {block.lead && <p className="os-doc__p os-doc__facts-lead"><LegalText text={block.lead} /></p>}
          <dl className="os-doc__facts">
            {block.rows.map(([term, meaning]) => (
              <div key={term} className="os-doc__fact">
                <dt>{term}</dt>
                <dd><LegalText text={meaning} /></dd>
              </div>
            ))}
          </dl>
        </>
      );
    case 'note':
      return (
        <aside className="os-doc__note" role="note">
          <p className="os-doc__note-title">{block.title}</p>
          <p><LegalText text={block.text} /></p>
        </aside>
      );
    default:
      return null;
  }
}

function Document({ doc }: { doc: LegalDocument }) {
  const wide = useWideScreen();
  useDocumentTitle(doc.title);
  useDocumentMeta({ description: doc.description, canonicalPath: legalPath(doc.slug) });
  useScrollToHash();

  return (
    <main id="os-main" className="os-page os-doc-page" tabIndex={-1}>
      <p className="os-doc__back">
        <Link className="os-link os-doc__back-link" to={LEGAL_ROOT}>
          <ArrowLeft size={15} aria-hidden /> Legal Center
        </Link>
      </p>

      <div className="os-doc-layout">
        {/*
          Both lists are disclosures. On a wide screen they are open and their
          summaries are hidden, so the sidebar simply stands beside the text;
          on a phone they are closed, so twenty-one links do not sit between
          the reader and the first line of the policy.
        */}
        <aside className="os-doc-side">
          <nav aria-label="Policies">
            <details className="os-doc-side__block os-doc-fold" open={wide}>
              <summary className="os-doc-side__title">Policies</summary>
              <ul className="os-doc-side__list">
                {LEGAL_DOCUMENTS.map((entry) => (
                  <li key={entry.slug}>
                    <Link
                      to={legalPath(entry.slug)}
                      className="os-doc-side__link"
                      aria-current={entry.slug === doc.slug ? 'page' : undefined}
                    >
                      {entry.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </nav>

          <nav aria-label="On this page">
            <details className="os-doc-side__block os-doc-fold os-doc-toc" open={wide}>
              <summary className="os-doc-side__title">On this page</summary>
              <ul className="os-doc-side__list">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a className="os-doc-side__link" href={`#${section.id}`}>{section.heading}</a>
                  </li>
                ))}
              </ul>
            </details>
          </nav>
        </aside>

        <article className="os-doc">
          <header className="os-doc__header">
            <p className="os-doc__eyebrow">OS Academy · Legal Center</p>
            <h1 className="os-page-title">{doc.title}</h1>
            <p className="os-doc__lede">{doc.intro}</p>
            <p className="os-doc__stamp">
              <span>Version {LEGAL_VERSION}</span>
              <span>Effective {formatLegalDate(LEGAL_EFFECTIVE_DATE)}</span>
              <span>Last updated {formatLegalDate(LEGAL_LAST_UPDATED)}</span>
            </p>
          </header>

          {doc.sections.map((section) => (
            <section key={section.id} id={section.id} className="os-doc__section">
              <h2 className="os-doc__heading">{section.heading}</h2>
              {section.blocks.map((block, index) => (
                <Block key={`${section.id}-${index}`} block={block} />
              ))}
            </section>
          ))}

          <footer className="os-doc__footer">
            <p>
              This is version {LEGAL_VERSION} of the {doc.title}, effective{' '}
              {formatLegalDate(LEGAL_EFFECTIVE_DATE)} and last updated{' '}
              {formatLegalDate(LEGAL_LAST_UPDATED)}. Updates are published in the{' '}
              <Link className="os-link" to={LEGAL_ROOT}>Legal Center</Link>, and the version and dates
              above tell you which text you are reading.
            </p>
          </footer>
        </article>
      </div>
    </main>
  );
}

export default function LegalDocumentPage() {
  const { slug } = useParams();
  const doc = findLegalDocument(slug);
  // An address that names no policy goes to the Legal Center rather than to a
  // "not found" page: whoever followed it was looking for a policy.
  if (!doc) return <Navigate to={LEGAL_ROOT} replace />;
  return <Document doc={doc} />;
}
