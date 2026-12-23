import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { GRAMMAR_BY_ID, type GrammarTopic } from '@/EnglishPath/content';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { Speak } from './Speak';

/**
 * A grammar point, rendered the same way wherever it appears — inside a lesson
 * or on its own page. Explanation first, then the table if there is one, then
 * examples you can hear, then the mistakes that are actually made.
 *
 * The mistakes section is deliberate: a rule read once is forgotten, but a
 * wrong sentence you recognise as your own is not.
 */
export function GrammarView({ topic, heading = 'h2' }: {
  topic: GrammarTopic;
  /** h1 when the topic *is* the page, h2 when it sits inside a lesson. */
  heading?: 'h1' | 'h2' | 'h3';
}) {
  const { settings } = useEnglish();
  const Heading = heading;

  return (
    <section className="grid grid-cols-1 gap-4">
      <div>
        <Heading className={heading === 'h1' ? 'os-page-title' : 'os-card__title'}>{topic.title}</Heading>
        <p className="os-card__subtitle" lang="ar" dir="rtl">{topic.titleAr}</p>
        <p className="os-page-desc mt-1">{topic.summary}</p>
      </div>

      <div className="ep-prose">
        {topic.explain.map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}
      </div>

      {topic.tables?.map((table) => (
        <div key={table.head.join('|')} className="os-card os-card--pad">
          {table.caption && <p className="os-card__subtitle mb-2">{table.caption}</p>}
          <div className="ep-table-wrap">
            <table className="ep-table">
              <thead>
                <tr>{table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row.join('|')}>
                    {row.map((cell, index) => <td key={`${cell}-${index}`}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      <div className="os-card os-card--pad">
        <h3 className="os-card__title mb-3" style={{ fontSize: '1rem' }}>Examples</h3>
        <ul className="grid gap-2">
          {topic.examples.map((example) => (
            <li key={example.en} className="grid gap-1">
              <span className="flex flex-wrap items-center gap-2">
                <span style={{ color: 'var(--os-text)' }}>{example.en}</span>
                <Speak text={example.en} />
              </span>
              {settings.showArabic && example.ar && (
                <span className="os-hint" lang="ar" dir="rtl">{example.ar}</span>
              )}
              {example.note && <span className="os-hint">{example.note}</span>}
            </li>
          ))}
        </ul>
      </div>

      {topic.mistakes && topic.mistakes.length > 0 && (
        <div className="os-card os-card--pad">
          <h3 className="os-card__title mb-3 flex items-center gap-2" style={{ fontSize: '1rem' }}>
            <AlertTriangle size={16} aria-hidden style={{ color: 'var(--os-english-2)' }} />
            Mistakes worth avoiding
          </h3>
          <ul className="grid gap-3">
            {topic.mistakes.map((mistake) => (
              <li key={mistake.wrong} className="grid gap-1">
                <span className="ep-wrong">{mistake.wrong}</span>
                <span className="ep-right">{mistake.right}</span>
                <span className="os-hint">{mistake.why}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {topic.related && topic.related.length > 0 && (
        <p className="os-hint flex flex-wrap items-center gap-2">
          See also:
          {topic.related.filter((id) => GRAMMAR_BY_ID[id]).map((id) => (
            <Link key={id} to={`/english/grammar/${id}`} className="os-btn os-btn--ghost os-btn--sm">
              {GRAMMAR_BY_ID[id].title}
              <ArrowRight size={13} aria-hidden />
            </Link>
          ))}
        </p>
      )}
    </section>
  );
}
