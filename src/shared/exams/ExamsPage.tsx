import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Award, CheckCircle2, ClipboardList, Clock, History, Lock, Play, ShieldCheck,
} from 'lucide-react';
import { ApiError } from '@/shared/auth/api';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { ProgressBar } from '@/shared/components/Progress';
import { cx, timeAgo } from '@/shared/utilities/format';
import {
  EXAM_LANGUAGE, formatClock, getHistory, getOverview, startExam,
  type ExamHistoryRow, type ExamLevelId, type ExamOverview, type ExamSite,
} from './api';
import './exams.css';

/**
 * The examination hall for one language site: pick a level, sit the paper,
 * read your history.
 *
 * A level is only offered when its bank actually holds enough questions to
 * draw a full paper. That check reads the server's own count rather than
 * assuming the bank was seeded, so a fresh install shows "not ready yet"
 * instead of failing when the learner presses Start.
 */
export default function ExamsPage({ site }: { site: ExamSite }) {
  const navigate = useNavigate();
  const [overview, setOverview] = useState<ExamOverview | null>(null);
  const [history, setHistory] = useState<ExamHistoryRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<ExamLevelId | null>(null);

  const load = useCallback(() => {
    setError(null);
    Promise.all([getOverview(site), getHistory(site)])
      .then(([data, past]) => {
        setOverview(data);
        setHistory(past);
      })
      .catch((cause: unknown) => {
        setError(cause instanceof ApiError ? cause.message : 'The exam hall could not be loaded.');
      });
  }, [site]);

  useEffect(load, [load]);

  const begin = async (level: ExamLevelId) => {
    setBusy(level);
    setError(null);
    try {
      const attempt = await startExam(site, level);
      navigate(`/${site}/exams/${attempt.id}`);
    } catch (cause: unknown) {
      setError(cause instanceof ApiError ? cause.message : 'The exam could not be started.');
      setBusy(null);
    }
  };

  if (error && !overview) return <ErrorState message={error} onRetry={load} />;
  if (!overview) return <LoadingState label="Opening the exam hall…" />;

  const active = overview.active_attempt;
  const minutes = Math.round(overview.time_limit_s / 60);

  return (
    <div className="os-exam">
      <header className="os-page-header">
        <p className="os-eyebrow">{EXAM_LANGUAGE[site]} examinations</p>
        <h1 className="os-page-title">Test what you know</h1>
        <p className="os-page-desc">
          Each paper is {overview.exam_size} questions drawn at random from that level’s bank
          of {overview.bank_target}
          {overview.time_limit_s > 0 && <>, with {minutes} minutes to finish</>}.
          You need {overview.pass_mark}% to pass. No two papers are the same.
        </p>
      </header>

      {error && <div className="os-alert os-alert--error" role="alert">{error}</div>}

      {active && (
        <section className="os-card os-card--pad" aria-labelledby="os-exam-live">
          <div className="os-exam-result-head">
            <div>
              <p className="os-eyebrow">In progress</p>
              <h2 id="os-exam-live" className="os-section-title">
                {levelName(overview, active.level)} — paper {active.code}
              </h2>
              <p className="os-section-desc">
                Started {timeAgo(active.started_at)}
                {active.seconds_left != null && active.time_limit_s > 0 && (
                  <> · {formatClock(active.seconds_left)} left</>
                )}
              </p>
            </div>
            <Link to={`/${site}/exams/${active.id}`} className="os-btn os-btn--platform">
              <Play size={16} aria-hidden />
              Continue
            </Link>
          </div>
        </section>
      )}

      <section aria-labelledby="os-exam-levels-heading">
        <h2 id="os-exam-levels-heading" className="os-section-heading">Choose a level</h2>
        <div className="os-exam-levels">
          {overview.levels.map((level) => {
            const ready = level.ready;
            const best = level.best_percentage;
            return (
              <article
                key={level.level}
                className={cx('os-card os-card--pad os-exam-level', ready && 'os-card--interactive')}
              >
                <div className="os-exam-level__top">
                  <span className="os-exam-level__code" aria-hidden>{level.code}</span>
                  <div>
                    <p className="os-exam-level__name">{level.name}</p>
                    <p className="os-exam-level__meta">
                      {ready
                        ? `${level.bank_size} questions in the bank`
                        : `${level.bank_size} questions — not ready yet`}
                    </p>
                  </div>
                </div>

                {level.attempts > 0 && best != null ? (
                  <div>
                    <ProgressBar
                      value={best}
                      label={`Best result in ${level.code}`}
                      size="sm"
                    />
                    <p className="os-exam-level__meta" style={{ marginTop: '0.35rem' }}>
                      Best {best}% · {level.attempts} attempt{level.attempts === 1 ? '' : 's'}
                    </p>
                  </div>
                ) : (
                  <p className="os-exam-level__meta">Not attempted yet</p>
                )}

                <div className="os-exam-level__foot">
                  {level.passed ? (
                    <span className="os-badge os-badge--success">
                      <CheckCircle2 size={13} aria-hidden /> Passed
                    </span>
                  ) : <span />}
                  <button
                    type="button"
                    className="os-btn os-btn--platform os-btn--sm"
                    disabled={!ready || busy !== null || Boolean(active)}
                    onClick={() => begin(level.level)}
                    title={
                      active ? 'Finish the paper you have open first'
                        : ready ? undefined : 'This level does not have enough questions yet'
                    }
                  >
                    {!ready && <Lock size={14} aria-hidden />}
                    {busy === level.level ? 'Starting…'
                      : level.attempts > 0 ? 'Sit again' : 'Start exam'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="os-card os-card--pad" aria-labelledby="os-exam-rules">
        <h2 id="os-exam-rules" className="os-section-title">
          <ShieldCheck size={17} aria-hidden style={{ verticalAlign: '-2px' }} /> How the exam works
        </h2>
        <ul className="os-list">
          <li className="os-list-item">
            <ClipboardList size={15} aria-hidden />
            <span>
              Your {overview.exam_size} questions are chosen at random, then shuffled. Two people
              sitting the same level get different papers in a different order.
            </span>
          </li>
          {overview.time_limit_s > 0 && (
            <li className="os-list-item">
              <Clock size={15} aria-hidden />
              <span>
                You have {minutes} minutes. The clock runs on the server, so closing the tab does
                not stop it — but your answers are saved as you go, and you can carry on where you
                left off.
              </span>
            </li>
          )}
          <li className="os-list-item">
            <Award size={15} aria-hidden />
            <span>
              You can move between questions freely and change any answer until you hand the paper
              in. Nothing is marked, and no answer is revealed, until you submit.
            </span>
          </li>
        </ul>
      </section>

      {history.length > 0 && (
        <section aria-labelledby="os-exam-history-heading">
          <h2 id="os-exam-history-heading" className="os-section-heading">
            <History size={17} aria-hidden style={{ verticalAlign: '-3px' }} /> Your attempts
          </h2>
          <div className="os-exam-history">
            {history.map((row) => (
              <Link key={row.id} to={`/${site}/exams/${row.id}`} className="os-exam-history__row">
                <span className="os-exam-history__level">{levelCode(overview, row.level)}</span>
                <span>{row.score} / {row.size}</span>
                <span className={cx('os-badge', row.passed ? 'os-badge--success' : 'os-badge--error')}>
                  {row.percentage}% {row.passed ? 'Passed' : 'Failed'}
                </span>
                {row.status === 'expired' && (
                  <span className="os-badge os-badge--warning">Time ran out</span>
                )}
                <span className="os-exam-history__when">
                  {timeAgo(row.submitted_at ?? row.started_at)}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

const levelName = (overview: ExamOverview, level: ExamLevelId) =>
  overview.levels.find((entry) => entry.level === level)?.name ?? level;

const levelCode = (overview: ExamOverview, level: ExamLevelId) =>
  overview.levels.find((entry) => entry.level === level)?.code ?? level;
