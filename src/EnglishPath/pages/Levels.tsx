import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, CircleDot, Lock } from 'lucide-react';
import { LEVELS, LEVEL_BY_ID, grammarAt, lessonsAt, wordsAt, type LevelId } from '@/EnglishPath/content';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { percent } from '@/shared/utilities/format';

/** The six levels, as a journey. */
export default function Levels() {
  const { progress } = useEnglish();

  return (
    <div className="grid gap-6">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">The course</p>
          <h1 className="os-page-title">A1 to C1+</h1>
          <p className="os-page-desc">
            Six levels, each one built on the last. A level opens when three quarters of the level
            before it is finished — the order is the point, not a restriction.
          </p>
        </div>
      </header>

      <div className="ep-levels">
        {LEVELS.map((level) => {
          const lessons = lessonsAt(level.id);
          const done = lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
          const open = progress.unlocked.includes(level.id);
          return (
            <Link
              key={level.id}
              to={`/english/levels/${level.id}`}
              className="ep-level-card"
              data-locked={open ? undefined : 'true'}
              aria-disabled={open ? undefined : true}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="ep-level-card__code">{level.code}</span>
                {open
                  ? done === lessons.length && lessons.length > 0
                    ? <Check size={18} aria-hidden style={{ color: '#34d399' }} />
                    : <CircleDot size={18} aria-hidden style={{ color: 'var(--platform-accent)' }} />
                  : <Lock size={16} aria-hidden />}
              </div>
              <div>
                <h2 className="os-card__title">{level.name}</h2>
                <p className="os-card__subtitle" lang="ar" dir="rtl">{level.nameAr}</p>
              </div>
              <p className="os-hint">{level.promise}</p>
              <div className="grid gap-1">
                <div className="os-progress">
                  <span className="os-progress__bar" style={{ width: `${percent(done, lessons.length)}%` }} />
                </div>
                <p className="os-hint">
                  {lessons.length > 0 ? `${done} of ${lessons.length} lessons · ` : ''}
                  {wordsAt(level.id).length} words · {grammarAt(level.id).length} grammar points
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** One level: what it gives you, its lessons, its grammar. */
export function LevelDetail() {
  const { levelId } = useParams<{ levelId: string }>();
  const level = levelId ? LEVEL_BY_ID[levelId as LevelId] : undefined;
  const { progress } = useEnglish();

  if (!level) {
    return (
      <div className="os-card os-card--pad">
        <h1 className="os-card__title">No such level</h1>
        <Link to="/english/levels" className="os-btn os-btn--outline os-btn--sm mt-3">All levels</Link>
      </div>
    );
  }

  const lessons = lessonsAt(level.id);
  const done = lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
  const topics = grammarAt(level.id);
  const open = progress.unlocked.includes(level.id);
  const next = lessons.find((lesson) => !progress.completedLessons.includes(lesson.id));

  return (
    <div className="grid gap-6">
      <header className="ep-hero">
        <p className="os-eyebrow">Level</p>
        <div className="flex flex-wrap items-center gap-3">
          <span className="ep-level-card__code">{level.code}</span>
          <div>
            <h1 className="os-page-title" style={{ marginBottom: 0 }}>{level.name}</h1>
            <p className="os-card__subtitle" lang="ar" dir="rtl">{level.nameAr}</p>
          </div>
        </div>
        <p className="os-page-desc mt-3" style={{ maxWidth: '46rem' }}>{level.promise}</p>
        <p className="os-hint mt-1">Typically {level.hours} of study.</p>
        {open && next && (
          <Link to={`/english/lesson/${next.id}`} className="os-btn os-btn--platform mt-4">
            {done === 0 ? 'Start this level' : 'Continue'}
            <ArrowRight size={16} aria-hidden />
          </Link>
        )}
        {!open && (
          <p className="os-alert os-alert--warning mt-4">
            <Lock size={16} aria-hidden />
            Finish three quarters of the level before this one to open it.
          </p>
        )}
      </header>

      <section className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="os-card os-card--pad">
          <div className="os-card__head">
            <div>
              <h2 className="os-card__title">Lessons</h2>
              <p className="os-card__subtitle">{done} of {lessons.length} finished</p>
            </div>
          </div>
          {lessons.length === 0 ? (
            <p className="os-hint">The lessons for this level are still being written.</p>
          ) : (
            <ol className="grid gap-2">
              {lessons.map((lesson) => {
                const finished = progress.completedLessons.includes(lesson.id);
                const score = progress.scores[lesson.id];
                return (
                  <li key={lesson.id}>
                    <Link to={`/english/lesson/${lesson.id}`} className="os-list-item">
                      <span className="os-list-item__icon" aria-hidden>
                        {finished ? <Check size={18} style={{ color: '#34d399' }} /> : <span className="ep-level-chip">{lesson.order}</span>}
                      </span>
                      <span className="os-list-item__body">
                        <span className="os-list-item__title block">{lesson.title}</span>
                        <span className="os-list-item__meta">{lesson.goal}</span>
                      </span>
                      <span className="os-hint">
                        {score ? `${score.correct}/${score.total}` : `${lesson.minutes} min`}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        <div className="grid gap-4">
          <div className="os-card os-card--pad">
            <h2 className="os-card__title mb-2">What you can do after it</h2>
            <ul className="grid gap-2">
              {level.canDo.map((item) => (
                <li key={item} className="flex gap-2 os-hint">
                  <Check size={15} aria-hidden style={{ color: 'var(--platform-accent)', flex: 'none', marginTop: 2 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="os-card os-card--pad">
            <h2 className="os-card__title mb-2">Grammar at this level</h2>
            {topics.length === 0 ? (
              <p className="os-hint">Coming with the lessons for this level.</p>
            ) : (
              <div className="grid gap-1">
                {topics.map((topic) => (
                  <Link key={topic.id} to={`/english/grammar/${topic.id}`} className="os-btn os-btn--ghost os-btn--sm justify-start">
                    {topic.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
