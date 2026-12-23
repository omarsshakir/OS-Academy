import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Clock, Flag, RotateCcw, XCircle,
} from 'lucide-react';
import { ApiError } from '@/shared/api/client';
import { Modal } from '@/shared/components/Modal';
import { ProgressBar } from '@/shared/components/Progress';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { cx } from '@/shared/utilities/format';
import {
  answerQuestion, formatClock, getAttempt, submitExam,
  type ExamAttempt, type ExamSite,
} from './api';
import { LANGUAGE_NAME, SITE_LANG, strings } from './strings';
import './exams.css';

const LETTERS = 'ABCDEFGH';

/**
 * One attempt: the paper while it is being sat, and the result once it is in.
 *
 * The same route serves both, because they are the same object at two points
 * in its life — and because it means a learner can reopen a finished paper from
 * their history at the address they sat it at.
 *
 * The timer here is display only. It counts down to the deadline implied by
 * the `seconds_left` the server sent and asks the server to submit when it
 * reaches zero, but the server decides whether a submission is late; pausing
 * this countdown in a debugger buys nothing. It reads the wall clock on every
 * tick rather than subtracting a second per tick, because a browser slows the
 * timers of a tab in the background: counting ticks, a learner who switched
 * tabs for ten minutes would come back to a clock ten minutes slow.
 */
export default function ExamSitting({ site }: { site: ExamSite }) {
  const lang = SITE_LANG[site] ?? 'en';
  const t = strings(lang);
  const { attemptId } = useParams();
  const id = Number(attemptId);

  const [attempt, setAttempt] = useState<ExamAttempt | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [at, setAt] = useState(0);
  const [left, setLeft] = useState<number | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saving, setSaving] = useState(false);
  // Saves still on their way to the server. Handing the paper in waits for
  // them, so an answer chosen just before Submit (or just before the time
  // runs out) is marked rather than arriving after the paper is closed.
  const pending = useRef(new Set<Promise<unknown>>());
  const track = useCallback(<T,>(work: Promise<T>): Promise<T> => {
    pending.current.add(work);
    work.then(() => pending.current.delete(work), () => pending.current.delete(work));
    return work;
  }, []);

  // Answers are held here as well as on the server so the interface responds
  // immediately; the server copy is authoritative and is what gets marked.
  const [picked, setPicked] = useState<Record<number, number | null>>({});
  const [flags, setFlags] = useState<Record<number, boolean>>({});
  // When the server says time is up, as a wall-clock time in milliseconds.
  const deadline = useRef<number | null>(null);

  const adopt = useCallback((data: ExamAttempt) => {
    setPicked(Object.fromEntries(data.responses.map((r) => [r.question_id, r.choice_index])));
    setFlags(Object.fromEntries(data.responses.map((r) => [r.question_id, r.flagged])));
    deadline.current = data.seconds_left == null ? null : Date.now() + data.seconds_left * 1000;
    setLeft(data.seconds_left);
  }, []);

  const load = useCallback(() => {
    if (!Number.isFinite(id)) {
      setError(t.badAddress);
      return;
    }
    setError(null);
    getAttempt(site, id)
      .then((data) => {
        setAttempt(data);
        adopt(data);
      })
      .catch((cause: unknown) => {
        setError(cause instanceof ApiError ? cause.message : t.examFailed);
      });
  }, [site, id, t, adopt]);

  useEffect(load, [load]);

  /**
   * After a save fails, ask the server what it actually holds. A request can
   * fail after the server stored it (the connection dropped on the way back),
   * so the answer on screen must come from the server, not from a guess. If
   * the paper has been handed in meanwhile — the time ran out — show that.
   * Offline, this fails quietly and the restored answer stands.
   */
  const resync = useCallback(() => {
    getAttempt(site, id)
      .then((data) => {
        adopt(data);
        if (data.status !== 'in_progress') setAttempt(data);
      })
      .catch(() => undefined);
  }, [site, id, adopt]);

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
      const end = deadline.current;
      setLeft(end == null ? null : Math.max(0, Math.ceil((end - Date.now()) / 1000)));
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
      await track(answerQuestion(site, attempt.id, { question_id: questionId, choice_index: next }));
    } catch (cause: unknown) {
      // Put it back: the server is the record, so a failed save must not leave
      // the learner believing an answer was stored.
      setPicked((current) => ({ ...current, [questionId]: picked[questionId] ?? null }));
      setError(cause instanceof ApiError ? cause.message : t.saveFailed);
      resync();
    } finally {
      setSaving(pending.current.size > 0);
    }
  };

  const toggleFlag = async (questionId: number) => {
    if (!attempt || !live) return;
    const next = !flags[questionId];
    setFlags((current) => ({ ...current, [questionId]: next }));
    try {
      await track(answerQuestion(site, attempt.id, { question_id: questionId, flagged: next }));
    } catch {
      setFlags((current) => ({ ...current, [questionId]: !next }));
      resync();
    }
  };

  const hand_in = useCallback(async () => {
    if (!attempt) return;
    setSubmitting(true);
    setConfirming(false);
    try {
      // A save that fails has already put its answer back and resynced.
      await Promise.allSettled([...pending.current]);
      const done = await submitExam(site, attempt.id);
      setAttempt(done);
      deadline.current = null;
      setLeft(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (cause: unknown) {
      if (cause instanceof ApiError && cause.status === 409) {
        load();      // already submitted elsewhere — show the result
      } else {
        setError(cause instanceof ApiError ? cause.message : t.submitFailed);
      }
    } finally {
      setSubmitting(false);
    }
  }, [attempt, site, load, t]);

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
  if (!attempt) return <LoadingState label={t.openingPaper} />;

  if (!live) return <Result site={site} attempt={attempt} />;

  const unanswered = questions.length - answeredCount;
  const flagged = questions.filter((q) => flags[q.id]).length;
  const clockClass = left == null ? ''
    : left <= 60 ? 'os-exam-clock--danger'
      : left <= 300 ? 'os-exam-clock--warn' : '';

  return (
    <div className="os-exam" dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang}>
      <div className="os-exam-bar">
        <div className="os-exam-bar__group">
          <strong>{t.questionOf(at + 1, questions.length)}</strong>
          <span className="os-badge os-badge--muted">{attempt.level.toUpperCase().replace('PLUS', '+')}</span>
        </div>
        <div className="os-exam-bar__group">
          <span aria-live="polite" className="os-exam-level__meta">
            {t.answeredLeft(answeredCount, unanswered)}
            {saving && <> · {t.saving}</>}
          </span>
          {attempt.time_limit_s > 0 && left != null && (
            <span className={cx('os-exam-clock', clockClass)} role="timer" aria-live="off">
              <Clock size={14} aria-hidden />
              {formatClock(left)}
              <span className="sr-only">
                {left <= 60 ? t.underAMinute : t.timeRemaining}
              </span>
            </span>
          )}
          <button
            type="button"
            className="os-btn os-btn--platform os-btn--sm"
            onClick={() => setConfirming(true)}
            disabled={submitting}
          >
            {submitting ? t.submitting : t.submit}
          </button>
        </div>
      </div>

      <ProgressBar
        value={(answeredCount / (questions.length || 1)) * 100}
        label={t.questionsAnswered}
        size="sm"
      />

      {error && <div className="os-alert os-alert--error" role="alert">{error}</div>}

      <div className="os-exam-grid">
        <section className="os-card os-card--pad os-exam-question" aria-live="polite">
          {current && (
            <>
              <div className="os-exam-bar__group" style={{ justifyContent: 'space-between' }}>
                <span className="os-eyebrow">{t.category(current.category)}</span>
                <button
                  type="button"
                  className={cx('os-btn os-btn--ghost os-btn--sm')}
                  onClick={() => toggleFlag(current.id)}
                  aria-pressed={Boolean(flags[current.id])}
                >
                  <Flag size={14} aria-hidden />
                  {flags[current.id] ? t.flagged : t.flag}
                </button>
              </div>

              {current.passage && <p className="os-exam-passage" dir="auto">{current.passage}</p>}
              <h1 className="os-exam-prompt">{current.prompt}</h1>

              <div className="os-exam-options" role="group" aria-label={t.answerOptions}>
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
                      <span className="os-exam-option__text" dir="auto">{option}</span>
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
                  <ArrowLeft size={15} aria-hidden /> {t.previous}
                </button>
                <button
                  type="button"
                  className="os-btn os-btn--outline os-btn--sm"
                  onClick={() => setAt((value) => Math.min(questions.length - 1, value + 1))}
                  disabled={at === questions.length - 1}
                >
                  {t.next} <ArrowRight size={15} aria-hidden />
                </button>
              </div>
            </>
          )}
        </section>

        <aside className="os-exam-aside">
          <div className="os-card os-card--pad">
            <h2 className="os-section-title" style={{ fontSize: '0.95rem' }}>{t.yourPaper}</h2>
            <div className="os-exam-palette" role="group" aria-label={t.goToQuestion}>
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
                    `${t.questionN(index + 1)} — `
                    + (picked[question.id] != null ? t.legendAnswered : t.legendUnanswered)
                    + (flags[question.id] ? `, ${t.legendFlagged}` : '')
                  }
                >
                  {index + 1}
                </button>
              ))}
            </div>
            <div className="os-exam-legend" style={{ marginTop: '0.75rem' }}>
              <span><i style={{ background: 'var(--platform-accent, var(--os-primary))' }} /> {t.legendAnswered}</span>
              <span><i /> {t.legendUnanswered}</span>
              <span><i style={{ background: 'var(--os-warning)' }} /> {t.legendFlagged}</span>
            </div>
          </div>

          {(unanswered > 0 || flagged > 0) && (
            <div className="os-card os-card--pad">
              <p className="os-exam-level__meta">
                {unanswered > 0 && <>{t.unansweredCount(unanswered)} </>}
                {flagged > 0 && <>{t.flaggedCount(flagged)}</>}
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
                  {t.goToFirstUnanswered}
                </button>
              )}
            </div>
          )}
        </aside>
      </div>

      <Modal
        open={confirming}
        title={t.confirmTitle}
        onClose={() => setConfirming(false)}
        actions={(
          <>
            <button type="button" className="os-btn os-btn--ghost" onClick={() => setConfirming(false)}>
              {t.keepWorking}
            </button>
            <button type="button" className="os-btn os-btn--platform" onClick={hand_in}>
              {t.submitExam}
            </button>
          </>
        )}
      >
        <p>{t.confirmAnswered(answeredCount, questions.length)}</p>
        {unanswered > 0 && (
          <p className="os-hint">
            <AlertTriangle size={14} aria-hidden /> {t.confirmBlank(unanswered)}
          </p>
        )}
        <p className="os-hint">{t.confirmFinal}</p>
      </Modal>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* the result                                                          */
/* ------------------------------------------------------------------ */

function Result({ site, attempt }: { site: ExamSite; attempt: ExamAttempt }) {
  const lang = SITE_LANG[site] ?? 'en';
  const t = strings(lang);
  const languageName = LANGUAGE_NAME[lang][site] ?? site;
  const chosen = useMemo(
    () => Object.fromEntries(attempt.responses.map((r) => [r.question_id, r.choice_index])),
    [attempt.responses],
  );
  const when = attempt.submitted_at ?? attempt.started_at;

  return (
    <div className="os-exam" dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang}>
      <header className="os-page-header">
        <p className="os-eyebrow">
          {t.resultEyebrow(languageName, attempt.level.toUpperCase().replace('PLUS', '+'))}
        </p>
        <h1 className="os-page-title">{t.resultTitle}</h1>
      </header>

      {attempt.status === 'expired' && (
        <div className="os-alert os-alert--warning" role="status">{t.expiredNotice}</div>
      )}

      <section className="os-card os-card--pad">
        <div className="os-exam-result-head">
          <div className="os-exam-score">
            <span className="os-exam-score__value">{attempt.score}</span>
            <span className="os-exam-score__of">/ {attempt.size}</span>
          </div>
          <div className={cx('os-exam-verdict', attempt.passed ? 'os-exam-verdict--pass' : 'os-exam-verdict--fail')}>
            {attempt.passed ? <CheckCircle2 size={18} aria-hidden /> : <XCircle size={18} aria-hidden />}
            {attempt.percentage}% — {attempt.passed ? t.passed : t.notPassed}
          </div>
        </div>

        <ProgressBar value={attempt.percentage} label={t.yourScore} size="lg" />

        <div className="os-stat-grid" style={{ marginTop: '1rem' }}>
          <div className="os-stat-card">
            <p className="os-stat__label">{t.correct}</p>
            <p className="os-stat__value">{attempt.correct}</p>
          </div>
          <div className="os-stat-card">
            <p className="os-stat__label">{t.incorrect}</p>
            <p className="os-stat__value">{attempt.incorrect}</p>
          </div>
          <div className="os-stat-card">
            <p className="os-stat__label">{t.unanswered}</p>
            <p className="os-stat__value">{attempt.unanswered}</p>
          </div>
          <div className="os-stat-card">
            <p className="os-stat__label">{t.passMark}</p>
            <p className="os-stat__value">{attempt.pass_mark}%</p>
          </div>
        </div>

        <p className="os-exam-level__meta" style={{ marginTop: '1rem' }}>
          {/* The code is Latin and the date is digits and slashes: left bare in
              right-to-left text they merge into one run and scramble. */}
          {t.paperLabel} <bdi>{attempt.code}</bdi>
          {' · '}
          <bdi>{new Date(when).toLocaleString(lang === 'ar' ? 'ar' : 'en-GB')}</bdi>
        </p>

        <div className="os-exam-bar__group" style={{ marginTop: '1rem' }}>
          <Link to={`/${site}/exams`} className="os-btn os-btn--platform os-btn--sm">
            <RotateCcw size={15} aria-hidden /> {t.backToHall}
          </Link>
        </div>
      </section>

      <section aria-labelledby="os-exam-review-heading">
        <h2 id="os-exam-review-heading" className="os-section-heading">{t.everyQuestion}</h2>
        <div className="os-exam-review">
          {attempt.questions.map((question, index) => {
            const mine = chosen[question.id] ?? null;
            const right = question.answer_index ?? -1;
            return (
              <article key={question.id} className="os-card os-card--pad os-exam-review__item">
                <div className="os-exam-review__head">
                  <span>{t.questionN(index + 1)}</span>
                  <span>·</span>
                  <span>{t.category(question.category)}</span>
                  {mine == null ? (
                    <span className="os-badge os-badge--warning">{t.notAnswered}</span>
                  ) : mine === right ? (
                    <span className="os-badge os-badge--success">{t.correct}</span>
                  ) : (
                    <span className="os-badge os-badge--error">{t.incorrect}</span>
                  )}
                </div>

                {question.passage && <p className="os-exam-passage" dir="auto">{question.passage}</p>}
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
                        {/* isolated, so the verdict after it stays in the page's direction */}
                        <bdi>{option}</bdi>
                        {optionIndex === right && <strong>{t.correctAnswer}</strong>}
                        {optionIndex === mine && optionIndex !== right && <strong>{t.yourAnswer}</strong>}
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
