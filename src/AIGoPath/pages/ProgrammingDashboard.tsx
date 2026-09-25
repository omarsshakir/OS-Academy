import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { PROGRAMMING_BADGES, readProgrammingProgress } from '@/shared/progress/summaries';
import { useStorageVersion } from '@/shared/progress/useStorageVersion';
import { readJson } from '@/shared/utilities/storage';
import { formatNumber, percent } from '@/shared/utilities/format';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import {
  PROGRAMMING_CATALOG, PROGRAMMING_CATEGORIES, PROGRAMMING_CATEGORY_BY_ID, categoryLevelIds,
  categoryOfLevel, courseTrackIds, programmingAsset,
  type ProgrammingCategoryId,
} from '../catalog';
import levelTitles from '../generated/level-titles.json';

/**
 * A course's own progress — or, with no course named, every course at once.
 *
 * Each technology course has its own progress page at
 * /programming/<course>/progress: its curriculum, the parts that belong to it
 * and its own Concept Clarity, and nothing from the other five. The figures
 * come from the same saved progress the lesson engine writes; scoping them is
 * a matter of which track ids are counted.
 *
 * /programming/dashboard keeps the view across every course, for a learner
 * who wants to compare them.
 */

const CARD_CLASS: Record<ProgrammingCategoryId, string> = {
  'python-basics': 'cat-card-python',
  applications: 'cat-card-apps',
  'user-interface': 'cat-card-ui',
  'artificial-intelligence': 'cat-card-ai',
  'cyber-security': 'cat-card-cyber',
  'data-analysis': 'cat-card-data',
  'concept-fusion': 'cat-card-fusion',
  'concept-clarity': 'cat-card-clarity',
  // The other Concept Clarity libraries reuse the same card treatment.
  'ai-clarity': 'cat-card-clarity',
  'security-clarity': 'cat-card-clarity',
  'data-clarity': 'cat-card-clarity',
  'apps-clarity': 'cat-card-clarity',
  'ui-clarity': 'cat-card-clarity',
};

interface ExamSummary {
  bank_size: number;
  papers_sat: number;
  lifetime_seen: number;
  lifetime_unaided: number;
  current: { code: string; size: number; answered: number; unaided: number } | null;
}

const titles = levelTitles as Record<string, string>;

export default function ProgrammingDashboard({ course }: { course?: ProgrammingCategoryId } = {}) {
  const meta = course ? PROGRAMMING_CATEGORY_BY_ID[course] : undefined;
  useDocumentTitle(meta ? `My progress · ${meta.title}` : 'My progress');
  const { status, client } = useSiteAuth('programming');
  const version = useStorageVersion((key) => key?.startsWith('algopath-') ?? true);
  const [exam, setExam] = useState<ExamSummary | 'unavailable' | null>(null);

  useEffect(() => {
    if (status !== 'authenticated') return undefined;
    let cancelled = false;
    client.request<ExamSummary>('/api/programming/exam/summary')
      .then((summary) => { if (!cancelled) setExam(summary); })
      .catch(() => { if (!cancelled) setExam('unavailable'); });
    return () => {
      cancelled = true;
    };
  }, [status, client]);

  const data = useMemo(() => {
    void version;
    const progress = readProgrammingProgress();
    const completed = new Set(progress.completedLessons ?? []);
    const explored = progress.exploredChallenges?.length ?? 0;
    // A course counts its own tracks; without one, every track there is.
    const scope = course ? courseTrackIds(course) : PROGRAMMING_CATEGORIES.map((c) => c.id);
    const scoped = PROGRAMMING_CATEGORIES.filter((category) => scope.includes(category.id));
    const levelIds = scope.flatMap((id) => categoryLevelIds(id));
    const total = levelIds.length;
    const done = levelIds.filter((id) => completed.has(id)).length;
    const xp = done * 180 + explored * 35;
    // The lesson engine opens level 1 of every track before anything is saved.
    const unlocked = scoped.reduce(
      (sum, category) => sum + Math.max(1, Number(progress.unlockedByCategory?.[category.id] ?? 1)),
      0,
    );
    const tracks = scoped.map((category) => {
      const ids = categoryLevelIds(category.id);
      const finished = ids.filter((id) => completed.has(id)).length;
      return { ...category, total: ids.length, finished, value: percent(finished, ids.length) };
    });
    const badges = PROGRAMMING_BADGES.map((badge) => ({
      ...badge,
      earned: 'lessons' in badge ? done >= badge.lessons : explored >= badge.challenges,
    }));
    const found = progress.currentLevelId ? categoryOfLevel(progress.currentLevelId) : undefined;
    const currentCategory = found && scope.includes(found) ? found : undefined;
    const current = currentCategory && progress.currentLevelId
      ? {
        category: PROGRAMMING_CATEGORIES.find((c) => c.id === currentCategory)!,
        position: categoryLevelIds(currentCategory).indexOf(progress.currentLevelId) + 1,
        title: titles[String(progress.currentLevelId)] ?? '',
      }
      : null;
    const solved = readJson<{ solved?: number[] }>('algopath-bugbounty-v1', {}).solved?.length ?? 0;
    const predictions = { attempts: progress.predictionAttempts ?? 0, correct: progress.correctPredictions ?? 0 };
    return { total, done, xp, unlocked, explored, tracks, badges, current, solved, predictions };
  }, [course, version]);

  const maxXp = data.total * 180;

  return (
    <>
      <section className="cat-hero-section">
        <div className="container cat-hero-inner">
          <h1 className="cat-hero-title">{meta ? `My ${meta.title} Progress` : 'My Progress'}</h1>
          <p className="cat-hero-desc">
            {meta
              ? `Every level of ${meta.title} you have completed, the XP and badges you have `
                + 'earned, and your practice results.'
              : 'Every level you have completed, the XP and badges you have earned, and your '
                + 'practice results, across all of your courses.'}
          </p>
          <div className="cat-hero-meta">
            <span className="cat-hero-count">{formatNumber(data.xp)} XP</span>
            <span className="cat-hero-count">{data.done} / {data.total} levels</span>
          </div>
        </div>
      </section>

      <section className="progress-section" aria-labelledby="dash-progress">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">Your Progress</p>
            <h2 id="dash-progress" className="section-title">Track Your Learning</h2>
          </div>
          <div className="progress-layout">
            <article className="progress-card xp-card">
              <h3 className="progress-title">XP Progress</h3>
              <div className="xp-bar-wrapper">
                <div className="xp-bar" role="progressbar" aria-label="XP progress" aria-valuenow={percent(data.xp, maxXp)} aria-valuemin={0} aria-valuemax={100}>
                  <div className="xp-fill" style={{ width: `${Math.min(100, percent(data.xp, maxXp))}%` }} />
                </div>
                <p className="xp-text">
                  {formatNumber(data.xp)} XP earned — {data.done} of {data.total} lessons completed
                </p>
              </div>
            </article>

            <article className="progress-card stats-card">
              <h3 className="progress-title">Learning Stats</h3>
              <div className="stats-grid">
                <div className="stat-box"><span className="stat-number">{data.total}</span><span className="stat-label">Total Levels</span></div>
                <div className="stat-box"><span className="stat-number">{data.unlocked}</span><span className="stat-label">Unlocked</span></div>
                <div className="stat-box"><span className="stat-number">{data.total - data.done}</span><span className="stat-label">Remaining</span></div>
                <div className="stat-box"><span className="stat-number">{data.done}</span><span className="stat-label">Completed</span></div>
              </div>
            </article>

            <article className="progress-card unlock-card">
              <h3 className="progress-title">Continue</h3>
              {data.current ? (
                <p className="unlock-text">
                  You were last on <strong>Level {data.current.position}</strong> of{' '}
                  <strong>{data.current.category.title}</strong>
                  {data.current.title ? <> — {data.current.title}</> : null}.{' '}
                  <Link className="nav-link is-active" to={`/programming/${data.current.category.id}`}>Resume →</Link>
                </p>
              ) : (
                <p className="unlock-text">
                  {meta ? (
                    <>
                      Nothing saved in this course yet.{' '}
                      <Link className="nav-link is-active" to={`/programming/${meta.id}`}>Start {meta.title} →</Link>
                    </>
                  ) : (
                    <>
                      Pick a course to start.{' '}
                      <Link className="nav-link is-active" to="/programming/python-basics">Python Programming Basics →</Link>
                    </>
                  )}
                </p>
              )}
              {data.predictions.attempts > 0 && (
                <p className="unlock-text" style={{ marginTop: '0.75rem' }}>
                  Output predictions: <strong>{data.predictions.correct}</strong> correct of {data.predictions.attempts}.
                </p>
              )}
            </article>

            <article className="progress-card badges-card">
              <h3 className="progress-title">Badges</h3>
              <div className="badges-grid">
                {data.badges.map((badge) => (
                  <div key={badge.name} className="badge-item" style={{ opacity: badge.earned ? 1 : 0.45 }} title={badge.earned ? 'Earned' : 'Not earned yet'}>
                    {badge.icon} {badge.name}
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="categories-section" aria-labelledby="dash-tracks">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">{meta ? meta.title : 'Your courses'}</p>
            <h2 id="dash-tracks" className="section-title">
              {meta ? 'Progress in This Course' : 'Progress by Course'}
            </h2>
          </div>
          <div className="categories-grid">
            {/*
              Across every course this lists the six courses; inside one it
              also lists that course's own parts, which is where Concept
              Fusion belongs — never as a seventh course beside Python.
            */}
            {data.tracks
              .filter((track) => track.mode !== 'clarity' && (Boolean(meta) || !track.partOf))
              .map((track) => (
                <Link key={track.id} to={`/programming/${track.id}`} className={`cat-card ${CARD_CLASS[track.id]}`}>
                  <span className="cat-card-icon"><img src={programmingAsset(track.image)} alt="" /></span>
                  <h3 className="cat-card-title">{track.title}</h3>
                  <div className="xp-bar" role="progressbar" aria-label={`${track.title} progress`} aria-valuenow={track.value} aria-valuemin={0} aria-valuemax={100}>
                    <div className="xp-fill" style={{ width: `${track.value}%` }} />
                  </div>
                  <div className="cat-card-meta">
                    <span className="cat-card-count">{track.finished} / {track.total} levels · {track.value}%</span>
                  </div>
                  <span className="cat-card-link">{track.finished > 0 ? 'Continue →' : `${track.cta} →`}</span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {data.tracks.some((track) => track.mode === 'clarity') && (
      <section className="categories-section" aria-labelledby="dash-clarity">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">Concept Clarity</p>
            <h2 id="dash-clarity" className="section-title">
              {meta ? `${meta.title} — Concept Clarity` : 'Progress by Concept Library'}
            </h2>
            <p className="section-description">
              Concept libraries are not sequences — every concept is open from the start, so
              these figures are how many you have read, not how far you have unlocked.
            </p>
          </div>
          <div className="categories-grid">
            {data.tracks.filter((track) => track.mode === 'clarity').map((track) => (
              <Link key={track.id} to={`/programming/${track.id}`} className={`cat-card ${CARD_CLASS[track.id]}`}>
                <span className="cat-card-icon"><img src={programmingAsset(track.image)} alt="" /></span>
                <h3 className="cat-card-title">{track.title}</h3>
                <div className="xp-bar" role="progressbar" aria-label={`${track.title} progress`} aria-valuenow={track.value} aria-valuemin={0} aria-valuemax={100}>
                  <div className="xp-fill" style={{ width: `${track.value}%` }} />
                </div>
                <div className="cat-card-meta">
                  <span className="cat-card-count">{track.finished} / {track.total} concepts read</span>
                </div>
                <span className="cat-card-link">{track.finished > 0 ? 'Continue →' : `${track.cta} →`}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      )}

      <section className="challenges-section" aria-labelledby="dash-practice">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">Practice</p>
            <h2 id="dash-practice" className="section-title">Bug Bounty &amp; Exam Hall</h2>
          </div>
          <div className="progress-layout">
            <article className="progress-card stats-card">
              <h3 className="progress-title">🐞 Bug Bounty</h3>
              <div className="stats-grid">
                <div className="stat-box"><span className="stat-number">{data.solved}</span><span className="stat-label">Collected</span></div>
                <div className="stat-box"><span className="stat-number">{PROGRAMMING_CATALOG.bugBounty.length - data.solved}</span><span className="stat-label">Remaining</span></div>
              </div>
              <p className="unlock-text" style={{ marginTop: '0.75rem' }}>
                <Link className="nav-link is-active" to="/programming/bug-bounty">Open Bug Bounty →</Link>
              </p>
            </article>
            <article className="progress-card stats-card">
              <h3 className="progress-title">📝 Exam Hall</h3>
              {exam && exam !== 'unavailable' ? (
                <div className="stats-grid">
                  <div className="stat-box"><span className="stat-number">{exam.current ? `${exam.current.unaided}/${exam.current.size}` : '—'}</span><span className="stat-label">Current paper, unaided</span></div>
                  <div className="stat-box"><span className="stat-number">{exam.papers_sat}</span><span className="stat-label">Papers sat</span></div>
                  <div className="stat-box"><span className="stat-number">{exam.lifetime_seen}/{exam.bank_size}</span><span className="stat-label">Bank seen</span></div>
                  <div className="stat-box"><span className="stat-number">{exam.lifetime_unaided}</span><span className="stat-label">Solved unaided</span></div>
                </div>
              ) : (
                <p className="unlock-text">
                  {exam === 'unavailable' ? 'Exam results are unavailable while the server is unreachable.' : 'Loading your results…'}
                </p>
              )}
              <p className="unlock-text" style={{ marginTop: '0.75rem' }}>
                <Link className="nav-link is-active" to="/programming/exam">Open the Exam Hall →</Link>
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
