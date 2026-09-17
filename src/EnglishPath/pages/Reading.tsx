import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Check, Clock, X } from 'lucide-react';
import { LEVEL_BY_ID, READINGS, READING_BY_ID } from '@/EnglishPath/content';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { Speak } from '@/EnglishPath/components/ui/Speak';

/** The reading library, graded A1 to C1+. */
export default function Reading() {
  return (
    <div className="grid gap-5">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Reading</p>
          <h1 className="os-page-title">{READINGS.length} texts, each written at its level</h1>
          <p className="os-page-desc">
            Read it, listen to it, check the words you did not know, then answer four questions. The
            point is to finish a whole text — not to understand every word in it.
          </p>
        </div>
      </header>

      <div className="grid gap-2 sm:grid-cols-2">
        {READINGS.map((text) => (
          <Link key={text.id} to={`/english/reading/${text.id}`} className="os-list-item">
            <span className="os-list-item__icon" aria-hidden><BookOpen size={18} /></span>
            <span className="os-list-item__body">
              <span className="os-list-item__title block">{text.title}</span>
              <span className="os-list-item__meta">
                {text.kind} · {text.minutes} min · {text.questions.length} questions
              </span>
            </span>
            <span className="ep-level-chip">{LEVEL_BY_ID[text.level].code}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** One text, with its glossary and comprehension questions. */
export function ReadingDetail() {
  const { textId } = useParams<{ textId: string }>();
  const text = textId ? READING_BY_ID[textId] : undefined;
  const { settings, recordAnswer } = useEnglish();
  const [answers, setAnswers] = useState<Record<number, number>>({});

  if (!text) {
    return (
      <div className="os-card os-card--pad">
        <h1 className="os-card__title">No such text</h1>
        <Link to="/english/reading" className="os-btn os-btn--outline os-btn--sm mt-3">The reading library</Link>
      </div>
    );
  }

  const level = LEVEL_BY_ID[text.level];
  const answered = Object.keys(answers).length;
  const right = text.questions.filter((question, index) => answers[index] === question.answer).length;

  return (
    <article className="grid gap-5">
      <header className="ep-hero">
        <div className="flex flex-wrap items-center gap-2">
          <Link to="/english/reading" className="os-btn os-btn--ghost os-btn--sm">
            <ArrowLeft size={14} aria-hidden />
            Reading
          </Link>
          <span className="ep-level-chip">{level.code}</span>
          <span className="os-hint flex items-center gap-1"><Clock size={13} aria-hidden /> {text.minutes} min</span>
        </div>
        <h1 className="os-page-title mt-3" style={{ marginBottom: 0 }}>{text.title}</h1>
        <div className="mt-3">
          <Speak
            text={text.paragraphs.join(' ')}
            label="Listen to the whole text"
            className="os-btn os-btn--outline os-btn--sm"
          />
        </div>
      </header>

      <section className="os-card os-card--pad">
        <div className="ep-prose" style={{ fontSize: '1.02rem' }}>
          {text.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="os-card os-card--pad">
        <h2 className="os-card__title mb-3">Words from the text</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {text.glossary.map((entry) => (
            <div key={entry.en} className="os-list-item">
              <span className="os-list-item__body">
                <span className="os-list-item__title block">
                  {entry.en} <Speak text={entry.en} />
                </span>
                {settings.showArabic && <span className="os-list-item__meta" lang="ar" dir="rtl">{entry.ar}</span>}
                {entry.note && <span className="os-hint">{entry.note}</span>}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="os-card os-card--pad grid gap-4">
        <div className="os-card__head">
          <h2 className="os-card__title">Did you follow it?</h2>
          {answered > 0 && <span className="os-badge os-badge--muted">{right} / {answered}</span>}
        </div>

        {text.questions.map((question, index) => {
          const chosen = answers[index];
          return (
            <div key={question.q} className="grid gap-2">
              <p style={{ color: 'var(--os-text)' }}>{index + 1}. {question.q}</p>
              <div className="ep-options">
                {question.options.map((option, optionIndex) => {
                  const state = chosen === undefined ? undefined
                    : optionIndex === question.answer ? 'correct'
                      : optionIndex === chosen ? 'wrong' : undefined;
                  return (
                    <button
                      key={option}
                      type="button"
                      className="ep-option"
                      data-state={state}
                      disabled={chosen !== undefined}
                      onClick={() => {
                        setAnswers((current) => ({ ...current, [index]: optionIndex }));
                        recordAnswer(optionIndex === question.answer);
                      }}
                    >
                      <span className="ep-option__key" aria-hidden>{String.fromCharCode(65 + optionIndex)}</span>
                      {option}
                    </button>
                  );
                })}
              </div>
              {chosen !== undefined && (
                <p className="ep-feedback" data-state={chosen === question.answer ? 'correct' : 'wrong'}>
                  {chosen === question.answer ? <Check size={16} aria-hidden /> : <X size={16} aria-hidden />}
                  {chosen === question.answer ? 'Correct.' : `The answer is “${question.options[question.answer]}”.`}
                </p>
              )}
            </div>
          );
        })}
      </section>
    </article>
  );
}
