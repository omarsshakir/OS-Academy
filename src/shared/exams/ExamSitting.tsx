import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Clock, Flag, RotateCcw, XCircle,
} from 'lucide-react';
import { ApiError } from '@/shared/auth/api';
import { Modal } from '@/shared/components/Modal';
import { ProgressBar } from '@/shared/components/Progress';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { cx } from '@/shared/utilities/format';
import {
  EXAM_LANGUAGE, answerQuestion, formatClock, getAttempt, submitExam,
  type ExamAttempt, type ExamSite,
} from './api';
import './exams.css';

const LETTERS = 'ABCDEFGH';

/**
 * One attempt: the paper while it is being sat, and the result once it is in.
 *
 * The same route serves both, because they are the same object at two points
 * in its life — and because it means a learner can reopen a finished paper from
 * their history at the address they sat it at.
 *
 * The timer here is display only. It counts down from the `seconds_left` the
 * server sent and asks the server to submit when it reaches zero, but the
 * server decides whether a submission is late; pausing this countdown in a
 * debugger buys nothing.
 */
export default function ExamSitting({ site }: { site: ExamSite }) {
  const { attemptId } = useParams();
  const id = Number(attemptId);

  const [attempt, setAttempt] = useState<ExamAttempt | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [at, setAt] = useState(0);
  const [left, setLeft] = useState<number | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saving, setSaving] = useState(false);

  // Answers are held here as well as on the server so the interface responds
  // immediately; the server copy is authoritative and is what gets marked.
  const [picked, setPicked] = useState<Record<number, number | null>>({});
  const [flags, setFlags] = useState<Record<number, boolean>>({});

  const load = useCallback(() => {
    if (!Number.isFinite(id)) {
      setError('That exam address is not valid.');
      return;
    }
    setError(null);
    getAttempt(site, id)
      .then((data) => {
        setAttempt(data);
        setPicked(Object.fromEntries(data.responses.map((r) => [r.question_id, r.choice_index])));
        setFlags(Object.fromEntries(data.responses.map((r) => [r.question_id, r.flagged])));
        setLeft(data.seconds_left);
      })
      .catch((cause: unknown) => {
        setError(cause instanceof ApiError ? cause.message : 'This exam could not be opened.');
      });
  }, [site, id]);

  useEffect(load, [load]);

  const live = attempt?.status === 'in_progress';

  /* ---- the countdown ------------------------------------------------- */
  const submitRef = useRef<() => void>(() => {});
  useEffect(() => {
    if (!live || left == null) return undefined;
    if (left <= 0) {
      submitRef.current();
      return undefined;
    }
    const timer = window.setInterval(() => {
      setLeft((value) => (value == null ? null : Math.max(0, value - 1)));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [live, left]);

  /* ---- answering ------------------------------------------------------ */
  const choose = async (questionId: number, choiceIndex: number) => {
    if (!attempt || !live) return;
    // Pressing the chosen option again clears it, which is how a learner
    // un-answers a question they want to come back to.
    const next = picked[questionId] === choiceIndex ? null : choiceIndex;
    setPicked((current) => ({ ...current, [questionId]: next }));
    setSaving(true);
    try {
      await answerQuestion(site, attempt.id, { question_id: questionId, choice_index: next });
    } catch (cause: unknown) {
      // Put it back: the server is the record, so a failed save must not leave
      // the learner believing an answer was stored.
      setPicked((current) => ({ ...current, [questionId]: picked[questionId] ?? null }));
      setError(cause instanceof ApiError ? cause.message : 'That answer could not be saved.');
    } finally {
      setSaving(false);
    }
  };

  const toggleFlag = async (questionId: number) => {
    if (!attempt || !live) return;
    const next = !flags[questionId];
    setFlags((current) => ({ ...current, [questionId]: next }));
    try {
      await answerQuestion(site, attempt.id, { question_id: questionId, flagged: next });
    } catch {
      setFlags((current) => ({ ...current, [questionId]: !next }));
    }
  };

  const hand_in = useCallback(async () => {
    if (!attempt) return;
    setSubmitting(true);
    setConfirming(false);
    try {
      const done = await submitExam(site, attempt.id);
      setAttempt(done);
      setLeft(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (cause: unknown) {
      if (cause instanceof ApiError && cause.status === 409) {
        load();      // already submitted elsewhere — show the result
      } else {
        setError(cause instanceof ApiError ? cause.message : 'The exam could not be submitted.');
      }
    } finally {
      setSubmitting(false);
    }
  }, [attempt, site, load]);

  submitRef.current = hand_in;

  /* ---- keyboard ------------------------------------------------------- */
  // Memoised because `attempt?.questions ?? []` builds a new array on every
  // render, which would make every hook depending on it re-run each time.
  const questions = useMemo(() => attempt?.questions ?? [], [attempt]);
  const current = questions[at];

  useEffect(() => {
    if (!live) return undefined;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (event.key === 'ArrowRight') setAt((value) => Math.min(questions.length - 1, value + 1));
      if (event.key === 'ArrowLeft') setAt((value) => Math.max(0, value - 1));
      const digit = Number(event.key);
      if (current && digit >= 1 && digit <= current.options.length) {
        choose(current.id, digit - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, questions.length, current, picked]);

  const answeredCount = useMemo(
    () => questions.filter((q) => picked[q.id] != null).length,
    [questions, picked],
  );

  if (error && !attempt) return <ErrorState message={error} onRetry={load} />;
  if (!attempt) return <LoadingState label="Opening your paper…" />;

  if (!live) return <Result site={site} attempt={attempt} />;

  const unanswered = questions.length - answeredCount;
  const flagged = questions.filter((q) => flags[q.id]).length;
  const clockClass = left == null ? ''
    : left <= 60 ? 'os-exam-clock--danger'
      : left <= 300 ? 'os-exam-clock--warn' : '';

  return (
    <div className="os-exam">
      <div className="os-exam-bar">
        <div className="os-exam-bar__group">
          <strong>Question {at + 1} / {questions.length}</strong>
          <span className="os-badge os-badge--muted">{attempt.level.toUpperCase().replace('PLUS', '+')}</span>
        </div>
        <div className="os-exam-bar__group">
          <span aria-live="polite" className="os-exam-level__meta">
            {answeredCount} answered · {unanswered} left
            {saving && <> · saving…</>}
          </span>
          {attempt.time_limit_s > 0 && left != null && (
            <span className={cx('os-exam-clock', clockClass)} role="timer" aria-live="off">
              <Clock size={14} aria-hidden />
              {formatClock(left)}
              <span className="sr-only">
                {left <= 60 ? ' remaining — less than a minute' : ' remaining'}
              </span>
            </span>
          )}
          <button
            type="button"
            className="os-btn os-btn--platform os-btn--sm"
            onClick={() => setConfirming(true)}
            disabled={submitting}
          >
            {submitting ? 'Submitting…' : 'Submit'}
          </button>
        </div>
      </div>

      <ProgressBar
        value={(answeredCount / (questions.length || 1)) * 100}
        label="Questions answered"
        size="sm"
      />

      {error && <div className="os-alert os-alert--error" role="alert">{error}</div>}

      <div className="os-exam-grid">
        <section className="os-card os-card--pad os-exam-question" aria-live="polite">
          {current && (
            <>
              <div className="os-exam-bar__group" style={{ justifyContent: 'space-between' }}>
                <span className="os-eyebrow">{current.category}</span>
                <button
                  type="button"
                  className={cx('os-btn os-btn--ghost os-btn--sm')}
                  onClick={() => toggleFlag(current.id)}
                  aria-pressed={Boolean(flags[current.id])}
                >
                  <Flag size={14} aria-hidden />
                  {flags[current.id] ? 'Flagged for review' : 'Flag for review'}
                </button>
              </div>

              {current.passage && <p className="os-exam-passage">{current.passage}</p>}
              <h1 className="os-exam-prompt">{current.prompt}</h1>

              <div className="os-exam-options" role="group" aria-label="Answer options">
                {current.options.map((option, index) => {
                  const chosen = picked[current.id] === index;
                  return (
                    <button
                      key={index}
                      type="button"
                      className={cx('os-exam-option', chosen && 'os-exam-option--picked')}
                      aria-pressed={chosen}
                      onClick={() => choose(current.id, index)}
                    >
                      <span className="os-exam-option__key" aria-hidden>{LETTERS[index]}</span>
                      <span className="os-exam-option__text">{option}</span>
                    </button>
                  );
                })}
              </div>

              <div className="os-exam-bar__group" style={{ justifyContent: 'space-between' }}>
                <button
                  type="button"
                  className="os-btn os-btn--outline os-btn--sm"
                  onClick={() => setAt((value) => Math.max(0, value - 1))}
                  disabled={at === 0}
                >
                  <ArrowLeft size={15} aria-hidden /> Previous
                </button>
                <button
                  type="button"
                  className="os-btn os-btn--outline os-btn--sm"
                  onClick={() => setAt((value) => Math.min(questions.length - 1, value + 1))}
                  disabled={at === questions.length - 1}
                >
                  Next <ArrowRight size={15} aria-hidden />
                </button>
              </div>
            </>
          )}
        </section>

        <aside className="os-exam-aside">
          <div className="os-card os-card--pad">
            <h2 className="os-section-title" style={{ fontSize: '0.95rem' }}>Your paper</h2>
            <div className="os-exam-palette" role="group" aria-label="Go to question">
              {questions.map((question, index) => (
                <button
                  key={question.id}
                  type="button"
                  className={cx(
                    'os-exam-pip',
                    picked[question.id] != null && 'os-exam-pip--done',
                    index === at && 'os-exam-pip--current',
                    flags[question.id] && 'os-exam-pip--flagged',
                  )}
                  onClick={() => setAt(index)}
                  aria-current={index === at ? 'true' : undefined}
                  aria-label={
                    `Question ${index + 1}`
                    + (picked[question.id] != null ? ', answered' : ', not answered')
                    + (flags[question.id] ? ', flagged' : '')
                  }
                >
                  {index + 1}
                </button>
              ))}
            </div>
            <div className="os-exam-legend" style={{ marginTop: '0.75rem' }}>
              <span><i style={{ background: 'var(--platform-accent, var(--os-primary))' }} /> Answered</span>
              <span><i /> Not answered</span>
              <span><i style={{ background: 'var(--os-warning)' }} /> Flagged</span>
            </div>
          </div>

          {(unanswered > 0 || flagged > 0) && (
            <div className="os-card os-card--pad">
              <p className="os-exam-level__meta">
                {unanswered > 0 && <>{unanswered} question{unanswered === 1 ? '' : 's'} unanswered. </>}
                {flagged > 0 && <>{flagged} flagged for review.</>}
              </p>
              {unanswered > 0 && (
                <button
                  type="button"
                  className="os-btn os-btn--outline os-btn--sm os-btn--block"
                  style={{ marginTop: '0.5rem' }}
                  onClick={() => {
                    const next = questions.findIndex((q) => picked[q.id] == null);
                    if (next >= 0) setAt(next);
                  }}
                >
                  Go to the first unanswered
                </button>
              )}
            </div>
          )}
        </aside>
      </div>

      <Modal
        open={confirming}
        title="Hand in your paper?"
        onClose={() => setConfirming(false)}
        actions={(
          <>
            <button type="button" className="os-btn os-btn--ghost" onClick={() => setConfirming(false)}>
              Keep working
            </button>
            <button type="button" className="os-btn os-btn--platform" onClick={hand_in}>
              Submit exam
            </button>
          </>
        )}
      >
        <p>
          You have answered {answeredCount} of {questions.length} questions.
        </p>
        {unanswered > 0 && (
          <p className="os-hint">
            <AlertTriangle size={14} aria-hidden /> {unanswered} question
            {unanswered === 1 ? ' is' : 's are'} still blank and will be marked as wrong.
          </p>
        )}
        <p className="os-hint">Once you submit you cannot change your answers.</p>
      </Modal>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* the result                                                          */
/* ------------------------------------------------------------------ */

function Result({ site, attempt }: { site: ExamSite; attempt: ExamAttempt }) {
  const chosen = useMemo(
    () => Object.fromEntries(attempt.responses.map((r) => [r.question_id, r.choice_index])),
    [attempt.responses],
  );
  const when = attempt.submitted_at ?? attempt.started_at;

  return (
    <div className="os-exam">
      <header className="os-page-header">
        <p className="os-eyebrow">{EXAM_LANGUAGE[site]} examination · {attempt.level.toUpperCase().replace('PLUS', '+')}</p>
        <h1 className="os-page-title">Your result</h1>
      </header>

      {attempt.status === 'expired' && (
        <div className="os-alert os-alert--warning" role="status">
          Time ran out, so the paper was handed in automatically. It has been marked on the
          answers you gave.
        </div>
      )}

      <section className="os-card os-card--pad">
        <div className="os-exam-result-head">
          <div className="os-exam-score">
            <span className="os-exam-score__value">{attempt.score}</span>
            <span className="os-exam-score__of">/ {attempt.size}</span>
          </div>
          <div className={cx('os-exam-verdict', attempt.passed ? 'os-exam-verdict--pass' : 'os-exam-verdict--fail')}>
            {attempt.passed ? <CheckCircle2 size={18} aria-hidden /> : <XCircle size={18} aria-hidden />}
            {attempt.percentage}% — {attempt.passed ? 'Passed' : 'Not passed'}
          </div>
        </div>

        <ProgressBar value={attempt.percentage} label="Your score" size="lg" />

        <div className="os-stat-grid" style={{ marginTop: '1rem' }}>
          <div className="os-stat-card">
            <p className="os-stat__label">Correct</p>
            <p className="os-stat__value">{attempt.correct}</p>
          </div>
          <div className="os-stat-card">
            <p className="os-stat__label">Incorrect</p>
            <p className="os-stat__value">{attempt.incorrect}</p>
          </div>
          <div className="os-stat-card">
            <p className="os-stat__label">Unanswered</p>
            <p className="os-stat__value">{attempt.unanswered}</p>
          </div>
          <div className="os-stat-card">
            <p className="os-stat__label">Pass mark</p>
            <p className="os-stat__value">{attempt.pass_mark}%</p>
          </div>
        </div>

        <p className="os-exam-level__meta" style={{ marginTop: '1rem' }}>
          Paper {attempt.code} · {new Date(when).toLocaleString()}
        </p>

        <div className="os-exam-bar__group" style={{ marginTop: '1rem' }}>
          <Link to={`/${site}/exams`} className="os-btn os-btn--platform os-btn--sm">
            <RotateCcw size={15} aria-hidden /> Back to the exam hall
          </Link>
        </div>
      </section>

      <section aria-labelledby="os-exam-review-heading">
        <h2 id="os-exam-review-heading" className="os-section-heading">Every question</h2>
        <div className="os-exam-review">
          {attempt.questions.map((question, index) => {
            const mine = chosen[question.id] ?? null;
            const right = question.answer_index ?? -1;
            return (
              <article key={question.id} className="os-card os-card--pad os-exam-review__item">
                <div className="os-bank-question__head">
                  <span>Question {index + 1}</span>
                  <span>·</span>
                  <span>{question.category}</span>
                  {mine == null ? (
                    <span className="os-badge os-badge--warning">Not answered</span>
                  ) : mine === right ? (
                    <span className="os-badge os-badge--success">Correct</span>
                  ) : (
                    <span className="os-badge os-badge--error">Incorrect</span>
                  )}
                </div>

                {question.passage && <p className="os-exam-passage">{question.passage}</p>}
                <p className="os-exam-prompt">{question.prompt}</p>

                <div className="os-exam-options">
                  {question.options.map((option, optionIndex) => (
                    <div
                      key={optionIndex}
                      className={cx(
                        'os-exam-option',
                        optionIndex === right && 'os-exam-option--right',
                        optionIndex === mine && optionIndex !== right && 'os-exam-option--wrong',
                      )}
                    >
                      <span className="os-exam-option__key" aria-hidden>{LETTERS[optionIndex]}</span>
                      <span className="os-exam-option__text">
                        {option}
                        {optionIndex === right && <strong> — correct answer</strong>}
                        {optionIndex === mine && optionIndex !== right && <strong> — your answer</strong>}
                      </span>
                    </div>
                  ))}
                </div>

                {question.explanation && (
                  <p className="os-exam-why">{question.explanation}</p>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
