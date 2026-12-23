import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Award, CheckCircle2, ClipboardList, Clock, GraduationCap, History, Hourglass, Monitor, Play,
  ShieldCheck,
} from 'lucide-react';
import { ErrorState, LoadingState } from '@/shared/components/States';
import { ProgressBar } from '@/shared/components/Progress';
import { cx, timeAgo } from '@/shared/utilities/format';
import {
  ExamError, formatClock, getHistory, getOverview, startExam,
  type ExamHistoryRow, type ExamLevelId, type ExamOverview, type ExamSite,
} from './api';
import { LANGUAGE_NAME, SITE_LANG, strings } from './strings';
import './exams.css';

/**
 * The examination hall for one language site: pick a level, sit the paper,
 * read your history.
 *
 * A level is only offered when its bank actually holds enough questions to
 * draw a full paper. That check reads the bank's own count, so a build made
 * without the banks shows "not ready yet" instead of failing when the
 * learner presses Start.
 */
export default function ExamsPage({ site }: { site: ExamSite }) {
  // The site decides the language of its own interface, exactly as it does
  // for its lessons: EnglishPath speaks English, TurkishPath and KurdishPath
  // speak Arabic — and so do their exam questions.
  const lang = SITE_LANG[site] ?? 'en';
  const t = strings(lang);
  const languageName = LANGUAGE_NAME[lang][site] ?? site;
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
        setError(cause instanceof ExamError ? cause.message : t.hallFailed);
      });
  }, [site, t]);

  useEffect(load, [load]);

  const begin = async (level: ExamLevelId) => {
    setBusy(level);
    setError(null);
    try {
      const attempt = await startExam(site, level);
      navigate(`/${site}/exams/${attempt.id}`);
    } catch (cause: unknown) {
      setError(cause instanceof ExamError ? cause.message : t.startFailed);
      setBusy(null);
    }
  };

  if (error && !overview) return <ErrorState message={error} onRetry={load} />;
  if (!overview) return <LoadingState label={t.openingHall} />;

  const active = overview.active_attempt;
  const minutes = Math.round(overview.time_limit_s / 60);

  return (
    <div className="os-exam" dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang}>
      <header className="os-page-header">
        <p className="os-eyebrow">{t.eyebrow(languageName)}</p>
        <h1 className="os-page-title">{t.hallTitle}</h1>
        <p className="os-page-desc">
          {t.hallIntro(overview.exam_size, overview.bank_target, minutes, overview.pass_mark)}
        </p>
      </header>

      {error && <div className="os-alert os-alert--error" role="alert">{error}</div>}

      {active && (
        <section className="os-card os-card--pad" aria-labelledby="os-exam-live">
          <div className="os-exam-result-head">
            <div>
              <p className="os-eyebrow">{t.inProgress}</p>
              <h2 id="os-exam-live" className="os-section-title">
                {t.levelName[active.level] ?? levelName(overview, active.level)} — {t.paperLabel} <bdi>{active.code}</bdi>
              </h2>
              <p className="os-section-desc">
                {timeAgo(active.started_at)}
                {active.seconds_left != null && active.time_limit_s > 0 && (
                  <> · {formatClock(active.seconds_left)}</>
                )}
              </p>
            </div>
            <Link to={`/${site}/exams/${active.id}`} className="os-btn os-btn--platform">
              <Play size={16} aria-hidden />
              {t.continueExam}
            </Link>
          </div>
        </section>
      )}

      <section aria-labelledby="os-exam-levels-heading">
        <h2 id="os-exam-levels-heading" className="os-section-heading">{t.chooseLevel}</h2>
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
                    <p className="os-exam-level__name">{t.levelName[level.level] ?? level.name}</p>
                    <p className="os-exam-level__meta">
                      {ready ? t.inBank(level.bank_size) : t.notReady(level.bank_size)}
                    </p>
                  </div>
                </div>

                {level.attempts > 0 && best != null ? (
                  <div>
                    <ProgressBar
                      value={best}
                      label={t.bestResultIn(level.code)}
                      size="sm"
                    />
                    <p className="os-exam-level__meta" style={{ marginTop: '0.35rem' }}>
                      {t.bestOf(best, level.attempts)}
                    </p>
                  </div>
                ) : (
                  <p className="os-exam-level__meta">{t.notAttempted}</p>
                )}

                <div className="os-exam-level__foot">
                  {level.passed ? (
                    <span className="os-badge os-badge--success">
                      <CheckCircle2 size={13} aria-hidden /> {t.passedBadge}
                    </span>
                  ) : <span />}
                  <button
                    type="button"
                    className="os-btn os-btn--platform os-btn--sm"
                    disabled={!ready || busy !== null || Boolean(active)}
                    onClick={() => begin(level.level)}
                    title={active ? t.finishFirst : ready ? undefined : t.levelNotReady}
                  >
                    {/* Not a lock: the level's questions are still being loaded. */}
                    {!ready && <Hourglass size={14} aria-hidden />}
                    {busy === level.level ? t.starting
                      : level.attempts > 0 ? t.sitAgain : t.start}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="os-card os-card--pad" aria-labelledby="os-exam-rules">
        <h2 id="os-exam-rules" className="os-section-title">
          <ShieldCheck size={17} aria-hidden style={{ verticalAlign: '-2px' }} /> {t.howItWorks}
        </h2>
        <ul className="os-list">
          <li className="os-list-item">
            <ClipboardList size={15} aria-hidden />
            <span>{t.ruleRandom(overview.exam_size)}</span>
          </li>
          {overview.time_limit_s > 0 && (
            <li className="os-list-item">
              <Clock size={15} aria-hidden />
              <span>{t.ruleTimer(minutes)}</span>
            </li>
          )}
          <li className="os-list-item">
            <Award size={15} aria-hidden />
            <span>{t.ruleFree}</span>
          </li>
          <li className="os-list-item">
            <Monitor size={15} aria-hidden />
            <span>{t.ruleBrowser}</span>
          </li>
          <li className="os-list-item">
            <GraduationCap size={15} aria-hidden />
            <span>{t.rulePractice}</span>
          </li>
        </ul>
      </section>

      {history.length > 0 && (
        <section aria-labelledby="os-exam-history-heading">
          <h2 id="os-exam-history-heading" className="os-section-heading">
            <History size={17} aria-hidden style={{ verticalAlign: '-3px' }} /> {t.yourAttempts}
          </h2>
          <div className="os-exam-history">
            {history.map((row) => (
              <Link key={row.id} to={`/${site}/exams/${row.id}`} className="os-exam-history__row">
                <span className="os-exam-history__level">{levelCode(overview, row.level)}</span>
                <span>{row.score} / {row.size}</span>
                <span className={cx('os-badge', row.passed ? 'os-badge--success' : 'os-badge--error')}>
                  {row.percentage}% {row.passed ? t.passed : t.notPassed}
                </span>
                {row.status === 'expired' && (
                  <span className="os-badge os-badge--warning">{t.timeRanOut}</span>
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
