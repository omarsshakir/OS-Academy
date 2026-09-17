import { Link } from 'react-router-dom';
import { Flame, Target, TrendingUp } from 'lucide-react';
import { COUNTS, LEVELS, grammarAt, lessonsAt, wordsAt } from '@/EnglishPath/content';
import { courseProgress, useEnglish } from '@/EnglishPath/state/ProgressContext';
import { percent } from '@/shared/utilities/format';

/** What the learner has actually done, level by level and day by day. */
export default function Progress() {
  const { progress, stats, streak, due } = useEnglish();
  const overall = courseProgress(progress);
  const accuracy = progress.attempts.total > 0
    ? percent(progress.attempts.correct, progress.attempts.total)
    : null;

  // The last fourteen days, as a small bar chart of activity.
  const days = Array.from({ length: 14 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (13 - index));
    const key = date.toISOString().slice(0, 10);
    return { key, label: date.toLocaleDateString(undefined, { weekday: 'narrow' }), active: progress.activeDays.includes(key) };
  });

  return (
    <div className="grid gap-6">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Progress</p>
          <h1 className="os-page-title">{overall}% of the course</h1>
          <p className="os-page-desc">
            Lessons count for sixty per cent of this figure and words for forty — which is roughly
            how much of your English each one is.
          </p>
        </div>
      </header>

      <section className="os-stat-grid">
        <div className="os-stat-card">
          <p className="os-stat-card__label">Lessons finished</p>
          <p className="os-stat-card__value">{progress.completedLessons.length}</p>
          <p className="os-stat-card__sub">of {COUNTS.lessons}</p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat-card__label">Words known</p>
          <p className="os-stat-card__value">{progress.learnedWords.length}</p>
          <p className="os-stat-card__sub">of {COUNTS.words}</p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat-card__label">Answers right</p>
          <p className="os-stat-card__value">{accuracy === null ? '—' : `${accuracy}%`}</p>
          <p className="os-stat-card__sub">{progress.attempts.total} answered</p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat-card__label">Streak</p>
          <p className="os-stat-card__value">{streak} <Flame size={18} aria-hidden style={{ color: 'var(--os-english-2)' }} /></p>
          <p className="os-stat-card__sub">{due.length} cards due now</p>
        </div>
      </section>

      <section className="os-card os-card--pad">
        <div className="os-card__head">
          <div>
            <h2 className="os-card__title">The last two weeks</h2>
            <p className="os-card__subtitle">A day counts when you finish anything at all.</p>
          </div>
          <TrendingUp size={18} aria-hidden style={{ color: 'var(--platform-accent)' }} />
        </div>
        <div className="flex items-end gap-1.5" style={{ height: 72 }}>
          {days.map((day) => (
            <div key={day.key} className="grid flex-1 gap-1 text-center">
              <span
                title={day.key}
                style={{
                  display: 'block',
                  height: day.active ? 48 : 10,
                  borderRadius: 6,
                  background: day.active
                    ? 'linear-gradient(180deg, var(--platform-accent), var(--platform-accent-2))'
                    : 'var(--os-surface-2)',
                }}
              />
              <span className="os-hint" style={{ fontSize: '0.65rem' }}>{day.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="os-card os-card--pad">
        <h2 className="os-card__title mb-3">Level by level</h2>
        <div className="ep-table-wrap">
          <table className="ep-table">
            <thead>
              <tr>
                <th scope="col">Level</th>
                <th scope="col">Lessons</th>
                <th scope="col">Words known</th>
                <th scope="col">Grammar</th>
                <th scope="col">Done</th>
              </tr>
            </thead>
            <tbody>
              {LEVELS.map((level) => {
                const lessons = lessonsAt(level.id);
                const done = lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
                const levelWords = wordsAt(level.id);
                const known = levelWords.filter((word) => progress.learnedWords.includes(word.id)).length;
                return (
                  <tr key={level.id}>
                    <td>
                      <Link to={`/english/levels/${level.id}`} className="inline-flex items-center gap-2">
                        <span className="ep-level-chip">{level.code}</span>
                        {level.name}
                      </Link>
                    </td>
                    <td>{done} / {lessons.length}</td>
                    <td>{known} / {levelWords.length}</td>
                    <td>{grammarAt(level.id).length}</td>
                    <td style={{ minWidth: 110 }}>
                      <span className="os-progress">
                        <span
                          className="os-progress__bar"
                          style={{ width: `${percent(done + known, lessons.length + levelWords.length)}%` }}
                        />
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="os-card os-card--pad">
        <div className="os-card__head">
          <div>
            <h2 className="os-card__title">Your review deck</h2>
            <p className="os-card__subtitle">
              {stats.total === 0
                ? 'Empty for now — finishing a lesson fills it.'
                : `${stats.mature} of ${stats.total} cards are settled at three weeks or more.`}
            </p>
          </div>
          <Target size={18} aria-hidden style={{ color: 'var(--platform-accent)' }} />
        </div>
        <div className="os-progress">
          <span className="os-progress__bar" style={{ width: `${percent(stats.mature, stats.total)}%` }} />
        </div>
      </section>
    </div>
  );
}
