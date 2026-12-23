import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, Lightbulb, Target } from 'lucide-react';
import {
  GRAMMAR_BY_ID, LESSON_BY_ID, LEVEL_BY_ID, WORD_BY_ID, nextLesson, type LessonBlock,
} from '@/EnglishPath/content';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { ExerciseSet } from '@/EnglishPath/components/ExerciseRunner';
import { GrammarView } from '@/EnglishPath/components/ui/GrammarView';
import { WordCard } from '@/EnglishPath/components/ui/WordCard';
import { Speak } from '@/EnglishPath/components/ui/Speak';

/**
 * A lesson, in one page: read it, then do it.
 *
 * The exercises sit at the bottom rather than in a separate place, because a
 * lesson that is only read is a lesson that is only half done — and finishing
 * the exercises is what puts the lesson's words into the review deck.
 */
export default function Lesson() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const lesson = lessonId ? LESSON_BY_ID[lessonId] : undefined;
  const { progress, completeLesson } = useEnglish();
  const [finished, setFinished] = useState(false);

  if (!lesson) {
    return (
      <div className="os-card os-card--pad">
        <h1 className="os-card__title">That lesson does not exist</h1>
        <Link to="/english/levels" className="os-btn os-btn--outline os-btn--sm mt-3">Back to the levels</Link>
      </div>
    );
  }

  const level = LEVEL_BY_ID[lesson.level];
  const following = nextLesson(lesson.id);
  const done = progress.completedLessons.includes(lesson.id);
  const score = progress.scores[lesson.id];

  return (
    <article className="grid grid-cols-1 gap-6">
      <header className="ep-hero">
        <div className="flex flex-wrap items-center gap-2">
          <Link to={`/english/levels/${level.id}`} className="os-btn os-btn--ghost os-btn--sm">
            <ArrowLeft size={14} aria-hidden />
            {level.code} · {level.name}
          </Link>
          {done && <span className="os-badge os-badge--success"><Check size={12} aria-hidden /> finished</span>}
          {score && <span className="os-badge os-badge--muted">best {score.correct}/{score.total}</span>}
        </div>
        <h1 className="os-page-title mt-3" style={{ marginBottom: '0.25rem' }}>{lesson.title}</h1>
        <p className="os-card__subtitle" lang="ar" dir="rtl">{lesson.titleAr}</p>
        <p className="os-page-desc mt-2 flex flex-wrap items-center gap-2">
          <Target size={15} aria-hidden style={{ color: 'var(--platform-accent)' }} />
          {lesson.goal}
        </p>
        <p className="os-hint mt-1 flex items-center gap-1">
          <Clock size={13} aria-hidden /> about {lesson.minutes} minutes
        </p>
      </header>

      {lesson.blocks.map((block, index) => <Block key={index} block={block} />)}

      <section className="grid gap-3" id="exercises">
        <h2 className="os-card__title">Your turn</h2>
        <ExerciseSet
          exercises={lesson.exercises}
          title={lesson.title}
          onFinish={(correct, total) => {
            completeLesson(lesson.id, correct, total, lesson.vocab);
            setFinished(true);
          }}
        />
      </section>

      {(finished || done) && (
        <nav className="os-card os-card--pad flex flex-wrap items-center justify-between gap-3">
          <p className="os-hint">
            {lesson.vocab.length > 0
              ? `${lesson.vocab.length} words from this lesson are now in your review deck.`
              : 'This lesson is marked as finished.'}
          </p>
          <span className="flex flex-wrap gap-2">
            <Link to="/english/review" className="os-btn os-btn--outline os-btn--sm">Review now</Link>
            {following && (
              <Link to={`/english/lesson/${following.id}`} className="os-btn os-btn--platform os-btn--sm">
                Next: {following.title}
                <ArrowRight size={15} aria-hidden />
              </Link>
            )}
          </span>
        </nav>
      )}
    </article>
  );
}

function Block({ block }: { block: LessonBlock }) {
  const { settings } = useEnglish();

  if (block.kind === 'text') {
    return (
      <section className="os-card os-card--pad">
        {block.title && <h2 className="os-card__title mb-2">{block.title}</h2>}
        <div className="ep-prose">
          {block.body.map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}
        </div>
      </section>
    );
  }

  if (block.kind === 'grammar') {
    const topic = GRAMMAR_BY_ID[block.topic];
    if (!topic) return null;
    return (
      <section className="os-card os-card--pad">
        <GrammarView topic={topic} heading="h2" />
      </section>
    );
  }

  if (block.kind === 'words') {
    const words = block.ids.map((id) => WORD_BY_ID[id]).filter(Boolean);
    if (words.length === 0) return null;
    return (
      <section className="grid gap-3">
        <h2 className="os-card__title">{block.title ?? 'Words'}</h2>
        <div className="grid gap-2">
          {words.map((word) => <WordCard key={word.id} word={word} />)}
        </div>
      </section>
    );
  }

  if (block.kind === 'examples') {
    return (
      <section className="os-card os-card--pad">
        <h2 className="os-card__title mb-3">{block.title ?? 'Examples'}</h2>
        <ul className="grid gap-2">
          {block.items.map((item) => (
            <li key={item.en} className="grid gap-1">
              <span className="flex flex-wrap items-center gap-2">
                <span style={{ color: 'var(--os-text)' }}>{item.en}</span>
                <Speak text={item.en} />
              </span>
              {settings.showArabic && item.ar && <span className="os-hint" lang="ar" dir="rtl">{item.ar}</span>}
              {item.note && <span className="os-hint">{item.note}</span>}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  if (block.kind === 'dialogue') {
    return (
      <section className="os-card os-card--pad">
        <div className="os-card__head">
          <h2 className="os-card__title">{block.title}</h2>
          <Speak
            text={block.lines.map((line) => line.en).join(' ')}
            label="Play all"
            className="os-btn os-btn--outline os-btn--sm"
          />
        </div>
        <div className="ep-dialogue">
          {block.lines.map((line) => (
            <div key={`${line.who}-${line.en}`} className="ep-line">
              <span className="ep-line__who">{line.who}</span>
              <span style={{ color: 'var(--os-text)' }}>{line.en}</span>
              <Speak text={line.en} />
              {settings.showArabic && line.ar && <span className="ep-line__ar" lang="ar" dir="rtl">{line.ar}</span>}
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (block.kind === 'tip') {
    return (
      <section className="os-alert" style={{ background: 'color-mix(in srgb, var(--platform-accent) 10%, transparent)' }}>
        <Lightbulb size={18} aria-hidden style={{ color: 'var(--platform-accent)' }} />
        <div>
          {block.title && <p className="os-alert__title">{block.title}</p>}
          <p>{block.body}</p>
        </div>
      </section>
    );
  }

  return null;
}
