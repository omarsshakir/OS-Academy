import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Mic, RotateCcw, Volume2, X } from 'lucide-react';
import type { Exercise } from '@/EnglishPath/content';
import { isCorrect, mark, markSpoken, shuffle, type Verdict } from '@/EnglishPath/lib/answers';
import { listenOnce, recognitionAvailable, speak } from '@/EnglishPath/lib/speech';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { Speak } from './ui/Speak';

/**
 * The exercise runner: one component for all seven kinds of question.
 *
 * Two rules shape it. A learner is told why an answer was wrong, not only that
 * it was — the explanation is the part that teaches. And an answer that is
 * right apart from a typo is marked "nearly", because punishing a slip teaches
 * nothing except to be afraid of the keyboard.
 */

export function ExerciseSet({
  exercises,
  onFinish,
  title = 'Practice',
}: {
  exercises: Exercise[];
  onFinish?: (correct: number, total: number) => void;
  title?: string;
}) {
  const { recordAnswer } = useEnglish();
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const exercise = exercises[index];
  const isLast = index === exercises.length - 1;

  const handleAnswered = useCallback((verdict: Verdict) => {
    recordAnswer(verdict === 'correct');
    if (verdict === 'correct') setCorrect((value) => value + 1);
  }, [recordAnswer]);

  const next = () => {
    if (isLast) {
      setDone(true);
      onFinish?.(correct, exercises.length);
    } else {
      setIndex((value) => value + 1);
    }
  };

  if (exercises.length === 0) {
    return <p className="os-hint">No exercises here yet.</p>;
  }

  if (done) {
    const percent = Math.round((correct / exercises.length) * 100);
    return (
      <div className="os-card os-card--pad text-center">
        <p className="os-eyebrow">Finished</p>
        <p className="os-page-title" style={{ fontSize: '2.2rem' }}>{correct} / {exercises.length}</p>
        <p className="os-page-desc">
          {percent >= 80
            ? 'Strong. These are yours now — the review deck will keep them.'
            : percent >= 50
              ? 'A fair pass. Run it again and the shaky ones will settle.'
              : 'Worth another go: read the explanations, then try again.'}
        </p>
        <button
          type="button"
          className="os-btn os-btn--outline os-btn--sm mt-4"
          onClick={() => {
            setIndex(0);
            setCorrect(0);
            setDone(false);
          }}
        >
          <RotateCcw size={14} aria-hidden />
          Try again
        </button>
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-4" aria-label={title}>
      <div className="flex items-center justify-between gap-3">
        <p className="os-eyebrow">{title} · {index + 1} of {exercises.length}</p>
        <p className="os-hint">{correct} correct</p>
      </div>
      <div className="os-progress" aria-hidden>
        <span className="os-progress__bar" style={{ width: `${(index / exercises.length) * 100}%` }} />
      </div>

      <ExerciseView
        key={exercise.id}
        exercise={exercise}
        onAnswered={handleAnswered}
        onNext={next}
        nextLabel={isLast ? 'Finish' : 'Next question'}
      />
    </section>
  );
}

export function ExerciseView({
  exercise,
  onAnswered,
  onNext,
  nextLabel = 'Next question',
}: {
  exercise: Exercise;
  onAnswered?: (verdict: Verdict) => void;
  onNext?: () => void;
  nextLabel?: string;
}) {
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const settle = (result: Verdict) => {
    if (verdict) return;
    setVerdict(result);
    onAnswered?.(result);
  };

  return (
    <div className="os-card os-card--pad grid gap-4">
      {exercise.kind === 'mcq' && <Mcq exercise={exercise} verdict={verdict} onSettle={settle} />}
      {exercise.kind === 'fill' && <Fill exercise={exercise} verdict={verdict} onSettle={settle} />}
      {exercise.kind === 'translate' && <Fill exercise={exercise} verdict={verdict} onSettle={settle} />}
      {exercise.kind === 'listen' && <Listen exercise={exercise} verdict={verdict} onSettle={settle} />}
      {exercise.kind === 'order' && <Order exercise={exercise} verdict={verdict} onSettle={settle} />}
      {exercise.kind === 'match' && <Match exercise={exercise} onSettle={settle} />}
      {exercise.kind === 'speak' && <SpeakTask exercise={exercise} verdict={verdict} onSettle={settle} />}

      {verdict && (
        <>
          <Feedback verdict={verdict} exercise={exercise} />
          {onNext && (
            <div>
              <button type="button" className="os-btn os-btn--platform os-btn--sm" onClick={onNext} autoFocus>
                {nextLabel}
                <ArrowRight size={15} aria-hidden />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ parts -- */

function Prompt({ children, ar }: { children: React.ReactNode; ar?: string }) {
  const { settings } = useEnglish();
  return (
    <div className="grid gap-1">
      <p style={{ color: 'var(--os-text)', fontSize: '1.05rem' }}>{children}</p>
      {ar && settings.showArabic && <p className="os-hint" lang="ar" dir="rtl">{ar}</p>}
    </div>
  );
}

function Feedback({ verdict, exercise }: { verdict: Verdict; exercise: Exercise }) {
  const why = 'why' in exercise ? exercise.why : undefined;
  const model = modelAnswer(exercise);
  return (
    <div className="ep-feedback" data-state={verdict} role="status">
      {verdict === 'correct' ? <Check size={18} aria-hidden /> : <X size={18} aria-hidden />}
      <div className="grid gap-1">
        <strong>
          {verdict === 'correct' ? 'Correct.' : verdict === 'close' ? 'Nearly — check the spelling.' : 'Not quite.'}
        </strong>
        {model && verdict !== 'correct' && (
          <span>
            Answer: <span className="ep-right">{model}</span>
          </span>
        )}
        {why && <span className="os-hint">{why}</span>}
      </div>
    </div>
  );
}

function modelAnswer(exercise: Exercise): string | null {
  switch (exercise.kind) {
    case 'mcq': return exercise.options[exercise.answer];
    case 'fill':
    case 'translate':
    case 'listen': return exercise.answer[0];
    case 'order': return exercise.answer;
    case 'speak': return exercise.say;
    default: return null;
  }
}

function Mcq({ exercise, verdict, onSettle }: {
  exercise: Extract<Exercise, { kind: 'mcq' }>;
  verdict: Verdict | null;
  onSettle: (verdict: Verdict) => void;
}) {
  const [chosen, setChosen] = useState<number | null>(null);
  return (
    <>
      <Prompt>{exercise.prompt}</Prompt>
      <div className="ep-options">
        {exercise.options.map((option, index) => {
          const state = verdict === null ? undefined
            : index === exercise.answer ? 'correct'
              : index === chosen ? 'wrong' : undefined;
          return (
            <button
              key={option}
              type="button"
              className="ep-option"
              data-state={state}
              disabled={verdict !== null}
              onClick={() => {
                setChosen(index);
                onSettle(index === exercise.answer ? 'correct' : 'wrong');
              }}
            >
              <span className="ep-option__key" aria-hidden>{String.fromCharCode(65 + index)}</span>
              {option}
            </button>
          );
        })}
      </div>
    </>
  );
}

function Fill({ exercise, verdict, onSettle }: {
  exercise: Extract<Exercise, { kind: 'fill' | 'translate' }>;
  verdict: Verdict | null;
  onSettle: (verdict: Verdict) => void;
}) {
  const [value, setValue] = useState('');
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (verdict || !value.trim()) return;
    onSettle(mark(value, exercise.answer));
  };

  return (
    <form className="grid gap-3" onSubmit={submit}>
      <Prompt ar={exercise.kind === 'translate' ? exercise.ar : undefined}>{exercise.prompt}</Prompt>
      <div className="flex flex-wrap gap-2">
        <input
          className="os-input"
          style={{ maxWidth: '26rem' }}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          disabled={verdict !== null}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Your answer"
          placeholder="Type your answer"
        />
        {verdict === null && (
          <button type="submit" className="os-btn os-btn--platform os-btn--sm" disabled={!value.trim()}>
            Check
          </button>
        )}
      </div>
      {'hint' in exercise && exercise.hint && verdict === null && (
        <p className="os-hint">Hint: {exercise.hint}</p>
      )}
    </form>
  );
}

function Listen({ exercise, verdict, onSettle }: {
  exercise: Extract<Exercise, { kind: 'listen' }>;
  verdict: Verdict | null;
  onSettle: (verdict: Verdict) => void;
}) {
  const { settings } = useEnglish();
  const [value, setValue] = useState('');

  // Play it once on arrival: this exercise is about hearing, so make the sound
  // the first thing that happens.
  useEffect(() => {
    speak(exercise.say, { accent: settings.accent, rate: settings.rate });
    return () => undefined;
  }, [exercise.say, settings.accent, settings.rate]);

  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (verdict || !value.trim()) return;
        onSettle(mark(value, exercise.answer));
      }}
    >
      <Prompt>{exercise.prompt}</Prompt>
      <div className="flex flex-wrap items-center gap-2">
        <Speak text={exercise.say} label="Play" className="os-btn os-btn--outline os-btn--sm" />
        <Speak text={exercise.say} slow label="Slowly" className="os-btn os-btn--outline os-btn--sm" />
      </div>
      <div className="flex flex-wrap gap-2">
        <input
          className="os-input"
          style={{ maxWidth: '26rem' }}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          disabled={verdict !== null}
          autoComplete="off"
          spellCheck={false}
          aria-label="What you heard"
          placeholder="Type what you hear"
        />
        {verdict === null && (
          <button type="submit" className="os-btn os-btn--platform os-btn--sm" disabled={!value.trim()}>
            Check
          </button>
        )}
      </div>
    </form>
  );
}

function Order({ exercise, verdict, onSettle }: {
  exercise: Extract<Exercise, { kind: 'order' }>;
  verdict: Verdict | null;
  onSettle: (verdict: Verdict) => void;
}) {
  const pool = useMemo(() => shuffle(exercise.words.map((word, index) => ({ word, key: `${word}-${index}` }))), [exercise]);
  const [picked, setPicked] = useState<Array<{ word: string; key: string }>>([]);
  const remaining = pool.filter((token) => !picked.some((item) => item.key === token.key));
  const sentence = picked.map((token) => token.word).join(' ').replace(/\s([.?!,])/g, '$1');

  return (
    <div className="grid gap-3">
      <Prompt>{exercise.prompt}</Prompt>
      <div className="ep-answer-line" aria-live="polite">
        {picked.length === 0 && <span className="os-hint">Tap the words in order</span>}
        {picked.map((token) => (
          <button
            key={token.key}
            type="button"
            className="ep-token"
            disabled={verdict !== null}
            onClick={() => setPicked((current) => current.filter((item) => item.key !== token.key))}
          >
            {token.word}
          </button>
        ))}
      </div>
      <div className="ep-tokens">
        {remaining.map((token) => (
          <button
            key={token.key}
            type="button"
            className="ep-token"
            disabled={verdict !== null}
            onClick={() => setPicked((current) => [...current, token])}
          >
            {token.word}
          </button>
        ))}
      </div>
      {verdict === null && (
        <div>
          <button
            type="button"
            className="os-btn os-btn--platform os-btn--sm"
            disabled={picked.length === 0}
            onClick={() => onSettle(isCorrect(sentence, [exercise.answer]) ? 'correct' : 'wrong')}
          >
            Check
          </button>
        </div>
      )}
    </div>
  );
}

function Match({ exercise, onSettle }: {
  exercise: Extract<Exercise, { kind: 'match' }>;
  onSettle: (verdict: Verdict) => void;
}) {
  const rights = useMemo(() => shuffle(exercise.pairs.map(([, right]) => right)), [exercise]);
  const [selected, setSelected] = useState<string | null>(null);
  const [solved, setSolved] = useState<Record<string, string>>({});
  const [missed, setMissed] = useState(0);

  const complete = Object.keys(solved).length === exercise.pairs.length;
  useEffect(() => {
    if (complete) onSettle(missed === 0 ? 'correct' : missed <= 1 ? 'close' : 'wrong');
  }, [complete, missed, onSettle]);

  const choose = (right: string) => {
    if (!selected) return;
    const pair = exercise.pairs.find(([left]) => left === selected);
    if (pair && pair[1] === right) {
      setSolved((current) => ({ ...current, [selected]: right }));
    } else {
      setMissed((value) => value + 1);
    }
    setSelected(null);
  };

  return (
    <div className="grid gap-3">
      <Prompt>{exercise.prompt}</Prompt>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="ep-options">
          {exercise.pairs.map(([left]) => (
            <button
              key={left}
              type="button"
              className="ep-option"
              data-state={solved[left] ? 'correct' : undefined}
              aria-pressed={selected === left}
              disabled={Boolean(solved[left])}
              onClick={() => setSelected(left)}
              style={selected === left ? { borderColor: 'var(--platform-accent)' } : undefined}
            >
              {left}
            </button>
          ))}
        </div>
        <div className="ep-options">
          {rights.map((right) => {
            const matched = Object.values(solved).includes(right);
            return (
              <button
                key={right}
                type="button"
                className="ep-option"
                data-state={matched ? 'correct' : undefined}
                disabled={matched || !selected}
                onClick={() => choose(right)}
              >
                {right}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SpeakTask({ exercise, verdict, onSettle }: {
  exercise: Extract<Exercise, { kind: 'speak' }>;
  verdict: Verdict | null;
  onSettle: (verdict: Verdict) => void;
}) {
  const { settings } = useEnglish();
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const canRecognise = recognitionAvailable();

  const record = async () => {
    setProblem(null);
    setListening(true);
    try {
      const result = await listenOnce(settings.accent);
      setHeard(result.transcript);
      onSettle(markSpoken(result.transcript, exercise.say));
    } catch (error) {
      const reason = error instanceof Error ? error.message : 'error';
      setProblem(
        reason === 'not-allowed' ? 'The microphone is blocked for this site.'
          : reason === 'no-speech' ? 'Nothing was heard — try again, a little louder.'
            : 'This browser could not listen. Mark it yourself below.',
      );
    } finally {
      setListening(false);
    }
  };

  return (
    <div className="grid gap-3">
      <Prompt>{exercise.prompt}</Prompt>
      <div className="os-card os-card--pad" style={{ background: 'var(--os-surface-2)' }}>
        <p style={{ color: 'var(--os-text)', fontSize: '1.1rem' }}>{exercise.say}</p>
        {exercise.ipa && <p className="ep-ipa">/{exercise.ipa}/</p>}
        <div className="mt-2 flex flex-wrap gap-2">
          <Speak text={exercise.say} label="Listen" className="os-btn os-btn--outline os-btn--sm" />
          <Speak text={exercise.say} slow label="Slowly" className="os-btn os-btn--outline os-btn--sm" />
        </div>
      </div>

      {heard && <p className="os-hint">Heard: “{heard}”</p>}
      {problem && <p className="os-hint">{problem}</p>}

      {verdict === null && (
        <div className="flex flex-wrap gap-2">
          {canRecognise && (
            <button type="button" className="os-btn os-btn--platform os-btn--sm" onClick={() => void record()} disabled={listening}>
              <Mic size={15} aria-hidden />
              {listening ? 'Listening…' : 'Say it'}
            </button>
          )}
          <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={() => onSettle('correct')}>
            <Check size={15} aria-hidden />
            I said it
          </button>
          {!canRecognise && (
            <span className="os-hint self-center">
              <Volume2 size={13} aria-hidden /> This browser cannot listen; Chrome and Edge can.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
