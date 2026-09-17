import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Headphones, ListChecks, Mic, RotateCcw } from 'lucide-react';
import { LESSONS, LEVELS, WORDS, wordsAt, type Exercise, type LevelId } from '@/EnglishPath/content';
import { shuffle } from '@/EnglishPath/lib/answers';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { ExerciseSet } from '@/EnglishPath/components/ExerciseRunner';

/**
 * Practice, built from the course itself rather than from a separate bank.
 *
 * Vocabulary questions are generated from the word list — which means every
 * word a learner meets can be tested, and the wrong options are always other
 * real words from the same level, so a question is never given away by one
 * option looking obviously out of place.
 */
export default function Practice() {
  const { mode } = useParams<{ mode: string }>();
  const kind = (mode ?? 'vocabulary') as 'vocabulary' | 'listening' | 'speaking' | 'grammar';
  const { progress, currentLevel } = useEnglish();
  const [level, setLevel] = useState<LevelId | 'known'>(currentLevel);
  const [round, setRound] = useState(0);

  const exercises = useMemo(
    () => {
      void round;      // a new round rebuilds the set, which is the point of the button
      return buildExercises(kind, level, progress.learnedWords);
    },
    [kind, level, progress.learnedWords, round],
  );

  const titles: Record<typeof kind, { title: string; blurb: string; icon: typeof ListChecks }> = {
    vocabulary: {
      title: 'Vocabulary practice',
      blurb: 'Ten questions drawn from the words at this level — meaning, spelling and use.',
      icon: ListChecks,
    },
    listening: {
      title: 'Listening practice',
      blurb: 'Hear a word or sentence and write it down. Play it as often as you need.',
      icon: Headphones,
    },
    speaking: {
      title: 'Speaking practice',
      blurb: 'Say each sentence out loud. In Chrome and Edge the browser listens and marks it.',
      icon: Mic,
    },
    grammar: {
      title: 'Grammar practice',
      blurb: 'Questions from the lessons you have already finished.',
      icon: ListChecks,
    },
  };

  const Icon = titles[kind].icon;

  return (
    <div className="grid gap-5">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Practise</p>
          <h1 className="os-page-title flex items-center gap-2">
            <Icon size={22} aria-hidden style={{ color: 'var(--platform-accent)' }} />
            {titles[kind].title}
          </h1>
          <p className="os-page-desc">{titles[kind].blurb}</p>
        </div>
        <div className="os-field" style={{ minWidth: '12rem' }}>
          <label className="os-label" htmlFor="practice-level">From</label>
          <select
            id="practice-level"
            className="os-select"
            value={level}
            onChange={(event) => {
              setLevel(event.target.value as LevelId | 'known');
              setRound((value) => value + 1);
            }}
          >
            {LEVELS.map((item) => <option key={item.id} value={item.id}>{item.code} · {item.name}</option>)}
            <option value="known">Words I know</option>
          </select>
        </div>
      </header>

      {exercises.length === 0 ? (
        <p className="os-hint">
          Nothing to practise here yet — finish a lesson or mark some words as known first.
        </p>
      ) : (
        <ExerciseSet
          key={`${kind}-${level}-${round}`}
          exercises={exercises}
          title={titles[kind].title}
        />
      )}

      <div>
        <button
          type="button"
          className="os-btn os-btn--outline os-btn--sm"
          onClick={() => setRound((value) => value + 1)}
        >
          <RotateCcw size={14} aria-hidden />
          New set
        </button>
      </div>
    </div>
  );
}

/** Ten questions of the requested kind, built from real content. */
function buildExercises(
  kind: 'vocabulary' | 'listening' | 'speaking' | 'grammar',
  level: LevelId | 'known',
  learned: string[],
): Exercise[] {
  const pool = level === 'known'
    ? WORDS.filter((word) => learned.includes(word.id))
    : wordsAt(level);

  if (kind === 'grammar') {
    const finished = LESSONS.filter((lesson) => (level === 'known' ? true : lesson.level === level));
    const questions = finished.flatMap((lesson) => lesson.exercises.filter(
      (exercise) => exercise.kind === 'mcq' || exercise.kind === 'fill' || exercise.kind === 'order',
    ));
    return shuffle(questions).slice(0, 10);
  }

  if (pool.length < 4) return [];
  const chosen = shuffle(pool).slice(0, 10);

  if (kind === 'listening') {
    return chosen.map((word, index): Exercise => (index % 2 === 0
      ? {
        kind: 'listen',
        id: `listen-${word.id}`,
        prompt: 'Listen, then type the word you hear.',
        say: word.en,
        answer: [word.en],
      }
      : {
        kind: 'listen',
        id: `listen-sentence-${word.id}`,
        prompt: 'Listen, then type the whole sentence.',
        say: word.example,
        answer: [word.example],
      }));
  }

  if (kind === 'speaking') {
    return chosen.map((word): Exercise => ({
      kind: 'speak',
      id: `speak-${word.id}`,
      prompt: 'Say this sentence out loud.',
      say: word.example,
    }));
  }

  // Vocabulary: alternate between meaning, use and production.
  return chosen.map((word, index): Exercise => {
    const others = shuffle(pool.filter((item) => item.id !== word.id)).slice(0, 3);

    if (index % 3 === 0) {
      const options = shuffle([word, ...others]).map((item) => item.ar);
      return {
        kind: 'mcq',
        id: `vocab-meaning-${word.id}`,
        prompt: `What does “${word.en}” mean?`,
        options,
        answer: options.indexOf(word.ar),
        why: word.example,
      };
    }

    if (index % 3 === 1) {
      const options = shuffle([word, ...others]).map((item) => item.en);
      return {
        kind: 'mcq',
        id: `vocab-use-${word.id}`,
        prompt: word.example.replace(new RegExp(`\\b${word.en}\\b`, 'i'), '______'),
        options,
        answer: options.indexOf(word.en),
        why: word.note ?? `${word.en} — ${word.ar}`,
      };
    }

    return {
      kind: 'translate',
      id: `vocab-produce-${word.id}`,
      prompt: 'Write this word in English.',
      ar: word.ar,
      answer: [word.en],
      why: word.example,
    };
  });
}
