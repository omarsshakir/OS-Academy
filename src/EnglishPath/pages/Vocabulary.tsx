import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Star, X } from 'lucide-react';
import {
  LEVELS, TOPIC_LABELS, WORDS, topicsWithCounts, type LevelId, type TopicId, type Word,
} from '@/EnglishPath/content';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { WordCard } from '@/EnglishPath/components/ui/WordCard';

/**
 * The word list: every word in the course, filterable the way a learner
 * actually looks for one — by level, by subject, or by whether they already
 * know it.
 */
export default function Vocabulary() {
  const { progress } = useEnglish();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<LevelId | 'all'>('all');
  const [topic, setTopic] = useState<TopicId | 'all'>('all');
  const [only, setOnly] = useState<'all' | 'new' | 'known' | 'starred'>('all');

  // A search hit from the toolbar links straight to one word.
  const focused = params.get('word');
  useEffect(() => {
    if (!focused) return;
    const node = document.querySelector(`[data-word="${CSS.escape(focused)}"]`);
    node?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [focused]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return WORDS.filter((word: Word) => {
      if (level !== 'all' && word.level !== level) return false;
      if (topic !== 'all' && word.topic !== topic) return false;
      if (only === 'known' && !progress.learnedWords.includes(word.id)) return false;
      if (only === 'new' && progress.learnedWords.includes(word.id)) return false;
      if (only === 'starred' && !progress.favourites.includes(word.id)) return false;
      if (!needle) return true;
      return word.en.toLowerCase().includes(needle)
        || word.ar.includes(needle)
        || word.example.toLowerCase().includes(needle);
    });
  }, [query, level, topic, only, progress.learnedWords, progress.favourites]);

  const topics = useMemo(() => topicsWithCounts(), []);

  return (
    <div className="grid gap-5">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Vocabulary</p>
          <h1 className="os-page-title">{WORDS.length} words</h1>
          <p className="os-page-desc">
            Every word with its pronunciation, its Arabic meaning and a sentence that shows it in use.
            Mark what you know — those words go into your review deck.
          </p>
        </div>
      </header>

      <section className="os-card os-card--pad grid gap-3" aria-label="Filters">
        <div className="ep-search">
          <Search size={16} aria-hidden className="ep-search__icon" />
          <input
            className="ep-search__input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search in English or Arabic…"
            aria-label="Search the word list"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="os-field">
            <label className="os-label" htmlFor="vocab-level">Level</label>
            <select id="vocab-level" className="os-select" value={level} onChange={(event) => setLevel(event.target.value as LevelId | 'all')}>
              <option value="all">Every level</option>
              {LEVELS.map((item) => <option key={item.id} value={item.id}>{item.code} · {item.name}</option>)}
            </select>
          </div>
          <div className="os-field">
            <label className="os-label" htmlFor="vocab-topic">Subject</label>
            <select id="vocab-topic" className="os-select" value={topic} onChange={(event) => setTopic(event.target.value as TopicId | 'all')}>
              <option value="all">Every subject</option>
              {topics.map((item) => (
                <option key={item.id} value={item.id}>{TOPIC_LABELS[item.id]} ({item.count})</option>
              ))}
            </select>
          </div>
          <div className="os-field">
            <label className="os-label" htmlFor="vocab-only">Show</label>
            <select id="vocab-only" className="os-select" value={only} onChange={(event) => setOnly(event.target.value as typeof only)}>
              <option value="all">All words</option>
              <option value="new">Not yet known</option>
              <option value="known">Known</option>
              <option value="starred">Favourites</option>
            </select>
          </div>
        </div>

        <p className="os-hint flex flex-wrap items-center gap-2">
          {filtered.length} of {WORDS.length} words
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Star size={13} aria-hidden style={{ color: 'var(--os-english-2)' }} />
            {progress.favourites.length} starred
          </span>
          {focused && (
            <button
              type="button"
              className="os-btn os-btn--ghost os-btn--sm"
              onClick={() => setParams({}, { replace: true })}
            >
              <X size={13} aria-hidden /> clear link
            </button>
          )}
        </p>
      </section>

      {filtered.length === 0 ? (
        <p className="os-hint">No words match that. Try a different filter.</p>
      ) : (
        <div className="grid gap-2">
          {filtered.map((word) => <WordCard key={word.id} word={word} />)}
        </div>
      )}
    </div>
  );
}
