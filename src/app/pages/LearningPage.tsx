import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, CloudOff, LogIn, PlayCircle, RefreshCcw, Trophy } from 'lucide-react';
import { useAccounts, useSignedInSites } from '@/shared/auth/AuthProvider';
import { ProgressRing } from '@/shared/components/Progress';
import {
  AchievementGrid, ActivityFeed, ContinueList, PlatformProgressRows, RecommendedList, StreakCard,
} from '@/shared/components/LearningWidgets';
import { SiteAccountList } from '@/shared/components/SiteAccounts';
import { PLATFORM_BY_ID, type PlatformId } from '@/shared/platforms';
import { ProgressBar } from '@/shared/components/Progress';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { AREA_LABEL, SITE_COURSE_PAGE } from '@/shared/courses/catalog';
import type { PlatformSummary } from '@/shared/progress/summaries';
import { overallProgress, usePlatformSummaries } from '@/shared/progress/summaries';
import { academyStreak, computeAchievements } from '@/shared/progress/achievements';
import { readVisits } from '@/shared/progress/activity';
import { useProgressSync } from '@/shared/progress/sync';
import { useStorageVersion } from '@/shared/progress/useStorageVersion';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { timeAgo } from '@/shared/utilities/format';

/**
 * My Learning: progress on the sites you are signed in to. Continue where you
 * left off, what to do next, progress per site, recent activity, streak and
 * achievements — all from real saved progress, and only for sites whose
 * account is signed in, because each site's account is separate.
 */
export default function LearningPage() {
  useDocumentTitle('My learning');
  const accounts = useAccounts();
  const signedIn = useSignedInSites();
  const summaries = usePlatformSummaries();
  const sync = useProgressSync();
  const version = useStorageVersion();

  const { visits, achievements, streak } = useMemo(() => {
    void version;
    return { visits: readVisits(), achievements: computeAchievements(), streak: academyStreak() };
  }, [version]);

  const shownAchievements = achievements.filter((a) => a.platform === 'academy' || signedIn.includes(a.platform));
  const earned = shownAchievements.filter((a) => a.earned);
  const firstUser = signedIn.map((site) => accounts[site].user).find(Boolean);
  const firstName = firstUser?.full_name?.split(' ')[0];
  const overall = overallProgress(summaries, signedIn);

  const syncStates = signedIn.map((site) => sync.sites[site]);
  const failing = signedIn.find((site) => sync.sites[site].phase === 'error');
  const lastSynced = Math.max(0, ...syncStates.map((state) => state.lastSyncedAt ?? 0));
  const syncing = syncStates.some((state) => state.phase === 'syncing');

  if (signedIn.length === 0) {
    return (
      <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
        <header className="os-page-header">
          <div>
            <p className="os-eyebrow">My learning</p>
            <h1 className="os-page-title">Your learning</h1>
            <p className="os-page-desc">
              Your enrolled courses, your progress and where to continue — all in one place. Each course has its
              own sign-in: sign in to your course and it appears here. New here?{' '}
              <Link className="os-link" to="/courses">Explore courses</Link>
            </p>
          </div>
        </header>
        <section className="os-card os-card--pad" style={{ maxWidth: 760 }} aria-label="Your courses">
          <SiteAccountList signOut={false} />
        </section>
      </main>
    );
  }

  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">My Learning</p>
          <h1 className="os-page-title">{firstName ? `Welcome back, ${firstName}` : 'Your learning'}</h1>
          <p className="os-page-desc">
            {failing
              ? `${AREA_LABEL[failing]}: saving progress paused — ${sync.sites[failing].error ?? 'the server did not respond'}.`
              : `Your courses and progress, saved to your account${lastSynced ? ` · synced ${timeAgo(lastSynced)}` : ''}.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="os-btn os-btn--outline os-btn--sm"
            onClick={() => void Promise.all(signedIn.map((site) => sync.syncNow(site)))}
            disabled={syncing}
          >
            {failing ? <CloudOff size={15} aria-hidden /> : <RefreshCcw size={15} aria-hidden />}
            {syncing ? 'Syncing…' : 'Sync now'}
          </button>
          {signedIn.length < 3 && (
            <Link to="/login" className="os-btn os-btn--ghost os-btn--sm">
              <LogIn size={15} aria-hidden />
              Sign in to another course
            </Link>
          )}
        </div>
      </header>

      <section className="mb-6" aria-labelledby="your-courses">
        <h2 id="your-courses" className="ac-learn__title">Your courses</h2>
        <div className="ac-learn">
          {signedIn.map((site) => (
            <CourseProgressCard
              key={site}
              site={site}
              summary={summaries[site]}
              enrolled={Boolean(accounts[site].user?.has_course_access)}
            />
          ))}
        </div>
      </section>

      <div className="os-profile-grid mb-5">
        <div className="os-card os-card--pad flex items-center gap-5">
          <ProgressRing value={overall ?? 0} label="Overall progress">
            {overall === null ? '…' : `${overall}%`}
          </ProgressRing>
          <div>
            <h2 className="os-card__title">Overall progress</h2>
            <p className="os-card__subtitle">The average across your courses.</p>
          </div>
        </div>
        <div className="os-card os-card--pad">
          <StreakCard days={streak} />
        </div>
        <div className="os-card os-card--pad flex items-center gap-4">
          <span className="os-achievement__icon" style={{ width: 56, height: 56 }} aria-hidden>
            <Trophy size={26} style={{ color: 'var(--os-warning)' }} />
          </span>
          <div>
            <p className="os-stat-card__label">Achievements</p>
            <p className="os-stat-card__value">{earned.length} / {shownAchievements.length}</p>
            <Link to="/profile#achievements" className="os-stat-card__sub underline-offset-2 hover:underline">
              View all achievements
            </Link>
          </div>
        </div>
      </div>

      <div className="os-learning-grid">
        <section className="os-card os-card--pad" aria-labelledby="learning-progress">
          <div className="os-card__head">
            <h2 id="learning-progress" className="os-card__title">Progress by course</h2>
          </div>
          <PlatformProgressRows summaries={summaries} platforms={signedIn} />
        </section>
        <section className="os-card os-card--pad" aria-labelledby="learning-continue">
          <div className="os-card__head">
            <h2 id="learning-continue" className="os-card__title">Continue learning</h2>
          </div>
          <ContinueList summaries={summaries} platforms={signedIn} />
        </section>
      </div>

      <div className="os-two-col mt-5">
        <section className="os-card os-card--pad" aria-labelledby="learning-next">
          <div className="os-card__head">
            <div>
              <h2 id="learning-next" className="os-card__title">Recommended next</h2>
              <p className="os-card__subtitle">The next unfinished lesson in each of your courses.</p>
            </div>
          </div>
          <RecommendedList summaries={summaries} platforms={signedIn} />
        </section>
        <section className="os-card os-card--pad" aria-labelledby="learning-activity">
          <div className="os-card__head">
            <h2 id="learning-activity" className="os-card__title">Recent activity</h2>
          </div>
          <ActivityFeed visits={visits} platforms={signedIn} />
        </section>
      </div>

      <section className="os-card os-card--pad mt-5" aria-labelledby="learning-achievements">
        <div className="os-card__head">
          <div>
            <h2 id="learning-achievements" className="os-card__title">Recent achievements</h2>
            <p className="os-card__subtitle">
              {earned.length ? 'Earned from your saved progress.' : 'Complete lessons and exercises to earn your first.'}
            </p>
          </div>
          <Link to="/profile#achievements" className="os-btn os-btn--ghost os-btn--sm">
            All
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
        <AchievementGrid achievements={(earned.length ? earned : shownAchievements).slice(0, 8)} />
      </section>
    </main>
  );
}

/** One enrolled course in My Learning: progress, where to continue, exams. */
function CourseProgressCard({ site, summary, enrolled }: {
  site: PlatformId; summary: PlatformSummary; enrolled: boolean;
}) {
  const platform = PLATFORM_BY_ID[site];
  const continueTo = summary.continueTo?.href ?? summary.next?.href ?? platform.path;
  const hasExams = site !== 'programming';
  return (
    <article className="ac-learn__card" data-platform={site}>
      <div className="ac-learn__head">
        <span className="ac-learn__icon" aria-hidden><PlatformGlyph platform={site} size={26} /></span>
        <div className="min-w-0">
          <h3 className="ac-learn__name">{AREA_LABEL[site]}</h3>
          <p className="os-hint">{enrolled ? 'Enrolled' : 'Not enrolled yet'}</p>
        </div>
      </div>
      {enrolled ? (
        <>
          <div className="ac-learn__progress">
            <span>{summary.started ? summary.percentLabel : 'Not started yet'}</span>
            <b>{summary.percent === null ? '…' : `${summary.percent}%`}</b>
          </div>
          <ProgressBar value={summary.percent ?? 0} size="sm" label={`${AREA_LABEL[site]} progress`} />
          {summary.continueTo && <p className="ac-learn__current">Current: {summary.continueTo.title}</p>}
          <div className="ac-learn__actions">
            <Link to={continueTo} className="os-btn os-btn--primary os-btn--sm">
              <PlayCircle size={15} aria-hidden /> {summary.started ? 'Continue learning' : 'Start learning'}
            </Link>
            {hasExams && (
              <Link to={`${platform.path}/exams`} className="os-btn os-btn--outline os-btn--sm">
                <ClipboardCheck size={15} aria-hidden /> Exams
              </Link>
            )}
          </div>
        </>
      ) : (
        <div className="ac-learn__actions">
          <Link to={SITE_COURSE_PAGE[site]} className="os-btn os-btn--primary os-btn--sm">
            View enrollment <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
      )}
    </article>
  );
}
