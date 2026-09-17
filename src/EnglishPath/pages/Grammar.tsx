import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { GRAMMAR, GRAMMAR_BY_ID, LEVELS, LEVEL_BY_ID, grammarAt } from '@/EnglishPath/content';
import { GrammarView } from '@/EnglishPath/components/ui/GrammarView';

/** Every grammar point, level by level. */
export default function Grammar() {
  return (
    <div className="grid gap-6">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Grammar</p>
          <h1 className="os-page-title">{GRAMMAR.length} points, in the order they are needed</h1>
          <p className="os-page-desc">
            Each one explains the rule, shows it working, and names the mistake an Arabic speaker is
            most likely to make with it.
          </p>
        </div>
      </header>

      {LEVELS.map((level) => {
        const topics = grammarAt(level.id);
        if (topics.length === 0) return null;
        return (
          <section key={level.id} className="grid gap-3">
            <div className="flex items-center gap-2">
              <span className="ep-level-chip">{level.code}</span>
              <h2 className="os-card__title">{level.name}</h2>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {topics.map((topic) => (
                <Link key={topic.id} to={`/english/grammar/${topic.id}`} className="os-list-item">
                  <span className="os-list-item__body">
                    <span className="os-list-item__title block">{topic.title}</span>
                    <span className="os-list-item__meta">{topic.summary}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/** One grammar point on its own page. */
export function GrammarDetail() {
  const { topicId } = useParams<{ topicId: string }>();
  const topic = topicId ? GRAMMAR_BY_ID[topicId] : undefined;

  if (!topic) {
    return (
      <div className="os-card os-card--pad">
        <h1 className="os-card__title">No such grammar point</h1>
        <Link to="/english/grammar" className="os-btn os-btn--outline os-btn--sm mt-3">All grammar</Link>
      </div>
    );
  }

  const level = LEVEL_BY_ID[topic.level];

  return (
    <article className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Link to="/english/grammar" className="os-btn os-btn--ghost os-btn--sm">
          <ArrowLeft size={14} aria-hidden />
          Grammar
        </Link>
        <Link to={`/english/levels/${level.id}`} className="ep-level-chip">{level.code}</Link>
      </div>
      <div className="os-card os-card--pad">
        <GrammarView topic={topic} heading="h1" />
      </div>
    </article>
  );
}
