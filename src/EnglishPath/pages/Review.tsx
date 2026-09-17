import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { GRAMMAR_BY_ID, IRREGULAR_VERBS, WORD_BY_ID } from '@/EnglishPath/content';
import { previewIntervals, type Grade, type ReviewCard } from '@/EnglishPath/lib/srs';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { Speak } from '@/EnglishPath/components/ui/Speak';

/**
 * Today's review: the cards the scheduler says are due, one at a time.
 *
 * The learner answers from memory, reveals, and then says how it went. Self-
 * grading is what spaced repetition needs — the four buttons decide when the
 * card comes back, and the intervals are shown on them so the choice is not a
 * guess.
 */
export default function Review() {
  const { due, stats, gradeCard, settings } = useEnglish();
  const [revealed, setRevealed] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  const card = due[0];
  const face = useMemo(() => (card ? faceOf(card) : null), [card]);
  const intervals = useMemo(() => (card ? previewIntervals(card) : null), [card]);

  if (!card || !face) {
    return (
      <div className="grid gap-5">
        <header className="os-page-header">
          <div>
            <p className="os-eyebrow">Review</p>
            <h1 className="os-page-title">Nothing due right now</h1>
            <p className="os-page-desc">
              {stats.total === 0
                ? 'Finish a lesson or mark some words as known, and they will start arriving here.'
                : `${reviewed > 0 ? `${reviewed} reviewed. ` : ''}Your deck holds ${stats.total} cards — ${stats.mature} of them are settled for the long term.`}
            </p>
          </div>
        </header>
        <div className="flex flex-wrap gap-2">
          <Link to="/english/levels" className="os-btn os-btn--platform os-btn--sm">Carry on with a lesson</Link>
          <Link to="/english/vocabulary" className="os-btn os-btn--outline os-btn--sm">Add words</Link>
        </div>
        <DeckSummary />
      </div>
    );
  }

  const answer = (grade: Grade) => {
    const [kind, id] = splitId(card.id);
    gradeCard(id, kind, grade);
    setRevealed(false);
    setReviewed((value) => value + 1);
  };

  return (
    <div className="grid gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="os-eyebrow">Today&apos;s review</p>
          <h1 className="os-page-title" style={{ marginBottom: 0 }}>{due.length} to go</h1>
        </div>
        <span className="os-badge os-badge--muted">{reviewed} done</span>
      </header>

      <section className="os-card os-card--pad grid gap-4 text-center">
        <p className="os-eyebrow">{face.kindLabel}</p>
        <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--os-text)' }}>{face.front}</p>
        {face.ipa && <p className="ep-ipa" style={{ fontSize: '1rem' }}>/{face.ipa}/</p>}
        {face.speak && <div className="flex justify-center"><Speak text={face.speak} label="Listen" className="os-btn os-btn--outline os-btn--sm" /></div>}

        {revealed ? (
          <div className="grid gap-2">
            {settings.showArabic && face.back && <p style={{ fontSize: '1.15rem' }} lang="ar" dir="rtl">{face.back}</p>}
            {face.backEn && <p style={{ color: 'var(--os-text)' }}>{face.backEn}</p>}
            {face.example && <p className="os-hint">{face.example}</p>}
          </div>
        ) : (
          <div>
            <button type="button" className="os-btn os-btn--platform" onClick={() => setRevealed(true)} autoFocus>
              <Eye size={16} aria-hidden />
              Show the answer
            </button>
          </div>
        )}
      </section>

      {revealed && intervals && (
        <section className="grid gap-2" aria-label="How did that go?">
          <p className="os-hint">How did that go?</p>
          <div className="ep-grades">
            {(['again', 'hard', 'good', 'easy'] as Grade[]).map((grade) => (
              <button key={grade} type="button" className="ep-grade" data-grade={grade} onClick={() => answer(grade)}>
                {grade[0].toUpperCase() + grade.slice(1)}
                <small>{intervals[grade]}</small>
              </button>
            ))}
          </div>
        </section>
      )}

      <DeckSummary />
    </div>
  );
}

function DeckSummary() {
  const { stats } = useEnglish();
  return (
    <section className="os-stat-grid" aria-label="Your deck">
      <div className="os-stat-card">
        <p className="os-stat-card__label">Cards</p>
        <p className="os-stat-card__value">{stats.total}</p>
      </div>
      <div className="os-stat-card">
        <p className="os-stat-card__label">New</p>
        <p className="os-stat-card__value">{stats.new}</p>
      </div>
      <div className="os-stat-card">
        <p className="os-stat-card__label">Learning</p>
        <p className="os-stat-card__value">{stats.learning}</p>
      </div>
      <div className="os-stat-card">
        <p className="os-stat-card__label">Settled</p>
        <p className="os-stat-card__value">{stats.mature}</p>
        <p className="os-stat-card__sub">three weeks or more apart</p>
      </div>
    </section>
  );
}

const splitId = (key: string): [kind: 'word' | 'grammar' | 'verb', id: string] => {
  const [kind, ...rest] = key.split(':');
  return [kind as 'word' | 'grammar' | 'verb', rest.join(':')];
};

interface Face {
  kindLabel: string;
  front: string;
  back?: string;
  backEn?: string;
  ipa?: string;
  example?: string;
  speak?: string;
}

function faceOf(card: ReviewCard): Face | null {
  const [kind, id] = splitId(card.id);

  if (kind === 'word') {
    const word = WORD_BY_ID[id];
    if (!word) return null;
    return {
      kindLabel: 'Word',
      front: word.en,
      ipa: word.ipa,
      back: word.ar,
      example: word.example,
      speak: word.en,
    };
  }

  if (kind === 'verb') {
    const verb = IRREGULAR_VERBS.find((item) => item.base === id);
    if (!verb) return null;
    return {
      kindLabel: 'Irregular verb',
      front: verb.base,
      backEn: `${verb.past} · ${verb.participle}`,
      back: verb.ar,
      example: verb.example,
      speak: `${verb.base}, ${verb.past}, ${verb.participle}`,
    };
  }

  const topic = GRAMMAR_BY_ID[id];
  if (!topic) return null;
  return {
    kindLabel: 'Grammar',
    front: topic.title,
    backEn: topic.summary,
    example: topic.examples[0]?.en,
    speak: topic.examples[0]?.en,
  };
}
