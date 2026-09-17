import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, Flame, GraduationCap, Layers, Repeat, Sparkles, Target, Volume2,
} from 'lucide-react';
import { COUNTS, LESSON_BY_ID, LEVELS, LEVEL_BY_ID, WORDS, lessonsAt } from '@/EnglishPath/content';
import { courseProgress, useEnglish } from '@/EnglishPath/state/ProgressContext';
import { Speak } from '@/EnglishPath/components/ui/Speak';
import { percent } from '@/shared/utilities/format';

/**
 * EnglishPath's dashboard: where you are, what is due, and the one button that
 * matters most — the next lesson.
 *
 * Every number here is read from what the learner has actually done. Nothing
 * is estimated, and nothing is shown as progress that the learner did not make.
 */
export default function Dashboard() {
  const { progress, due, stats, streak, currentLevel, nextLessonId } = useEnglish();
  const level = LEVEL_BY_ID[currentLevel];
  const next = nextLessonId ? LESSON_BY_ID[nextLessonId] : null;
  const last = progress.lastLessonId ? LESSON_BY_ID[progress.lastLessonId] : null;
  const overall = courseProgress(progress);
  const started = progress.completedLessons.length > 0 || progress.learnedWords.length > 0;

  // A word to take away, chosen from what this learner has not met yet.
  const fresh = WORDS.filter((word) => !progress.learnedWords.includes(word.id));
  const wordOfTheDay = fresh[new Date().getDate() % Math.max(1, fresh.length)] ?? WORDS[0];

  return (
    <div className="grid gap-6">
      <header className="ep-hero">
        <p className="os-eyebrow">EnglishPath</p>
        <h1 className="os-page-title" style={{ marginBottom: '0.35rem' }}>
          {started ? `Welcome back — ${level.code}` : 'Start with A1'}
        </h1>
        <p className="os-page-desc" style={{ maxWidth: '46rem' }}>{level.promise}</p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {next && (
            <Link to={`/english/lesson/${next.id}`} className="os-btn os-btn--platform">
              <GraduationCap size={17} aria-hidden />
              {started ? 'Continue' : 'Start'}: {next.title}
            </Link>
          )}
          <Link to="/english/review" className="os-btn os-btn--outline">
            <Repeat size={16} aria-hidden />
            Review {due.length > 0 ? `(${due.length} due)` : 'deck'}
          </Link>
          {last && last.id !== next?.id && (
            <Link to={`/english/lesson/${last.id}`} className="os-btn os-btn--ghost os-btn--sm">
              Back to {last.title}
              <ArrowRight size={14} aria-hidden />
            </Link>
          )}
        </div>

        <div className="mt-5 grid gap-1" style={{ maxWidth: '32rem' }}>
          <div className="flex items-center justify-between text-sm">
            <span className="os-hint">Course progress</span>
            <span style={{ color: 'var(--os-text)', fontWeight: 700 }}>{overall}%</span>
          </div>
          <div className="os-progress">
            <span className="os-progress__bar" style={{ width: `${overall}%` }} />
          </div>
        </div>
      </header>

      <section className="os-stat-grid" aria-label="Your figures">
        <div className="os-stat-card">
          <p className="os-stat-card__label">Lessons</p>
          <p className="os-stat-card__value">{progress.completedLessons.length} / {COUNTS.lessons}</p>
          <p className="os-stat-card__sub">across A1 → C1+</p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat-card__label">Words known</p>
          <p className="os-stat-card__value">{progress.learnedWords.length}</p>
          <p className="os-stat-card__sub">of {COUNTS.words} in the course</p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat-card__label">Review due</p>
          <p className="os-stat-card__value">{due.length}</p>
          <p className="os-stat-card__sub">{stats.mature} known for good</p>
        </div>
        <div className="os-stat-card">
          <p className="os-stat-card__label">Streak</p>
          <p className="os-stat-card__value">
            {streak} <Flame size={18} aria-hidden style={{ color: 'var(--os-english-2)' }} />
          </p>
          <p className="os-stat-card__sub">
            {progress.attempts.total > 0
              ? `${percent(progress.attempts.correct, progress.attempts.total)}% of answers right`
              : 'day by day'}
          </p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="os-card os-card--pad">
          <div className="os-card__head">
            <div>
              <h2 className="os-card__title">Your levels</h2>
              <p className="os-card__subtitle">Each one opens when three quarters of the one before it is done.</p>
            </div>
            <Link to="/english/levels" className="os-btn os-btn--ghost os-btn--sm">
              All levels <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
          <div className="grid gap-2">
            {LEVELS.map((item) => {
              const lessons = lessonsAt(item.id);
              const done = lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
              const open = progress.unlocked.includes(item.id);
              return (
                <Link
                  key={item.id}
                  to={`/english/levels/${item.id}`}
                  className="os-list-item"
                  style={{ opacity: open ? 1 : 0.55 }}
                >
                  <span className="ep-level-chip">{item.code}</span>
                  <span className="os-list-item__body">
                    <span className="os-list-item__title block">{item.name}</span>
                    <span className="os-list-item__meta">
                      {open ? `${done} of ${lessons.length} lessons` : 'Locked until the level before it is done'}
                    </span>
                  </span>
                  <span style={{ minWidth: 80 }}>
                    <span className="os-progress">
                      <span className="os-progress__bar" style={{ width: `${percent(done, lessons.length)}%` }} />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="os-card os-card--pad">
            <div className="os-card__head">
              <h2 className="os-card__title">A word for today</h2>
              <Sparkles size={18} aria-hidden style={{ color: 'var(--platform-accent)' }} />
            </div>
            <p className="flex flex-wrap items-baseline gap-2">
              <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--os-text)' }}>{wordOfTheDay.en}</span>
              <span className="ep-ipa">/{wordOfTheDay.ipa}/</span>
              <Speak text={wordOfTheDay.en} />
            </p>
            <p className="os-hint" lang="ar" dir="rtl">{wordOfTheDay.ar}</p>
            <p className="os-card__subtitle mt-2">{wordOfTheDay.example}</p>
            <Link to="/english/vocabulary" className="os-btn os-btn--outline os-btn--sm mt-3">
              <BookOpen size={14} aria-hidden />
              Vocabulary
            </Link>
          </div>

          <div className="os-card os-card--pad">
            <h2 className="os-card__title mb-3">Go straight to</h2>
            <div className="grid gap-2">
              <Link to="/english/grammar" className="os-btn os-btn--outline os-btn--sm justify-start">
                <Layers size={15} aria-hidden /> Grammar ({COUNTS.grammar} points)
              </Link>
              <Link to="/english/pronunciation" className="os-btn os-btn--outline os-btn--sm justify-start">
                <Volume2 size={15} aria-hidden /> Pronunciation ({COUNTS.sounds} sounds)
              </Link>
              <Link to="/english/verbs" className="os-btn os-btn--outline os-btn--sm justify-start">
                <Target size={15} aria-hidden /> Irregular verbs ({COUNTS.verbs})
              </Link>
              <Link to="/english/practice/listening" className="os-btn os-btn--outline os-btn--sm justify-start">
                <Repeat size={15} aria-hidden /> Listening practice
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
