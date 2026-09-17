import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CloudOff, LogIn, RefreshCcw, Trophy } from 'lucide-react';
import { useAccounts, useSignedInSites } from '@/shared/auth/AuthProvider';
import { ProgressRing } from '@/shared/components/Progress';
import {
  AchievementGrid, ActivityFeed, ContinueList, PlatformProgressRows, RecommendedList, StreakCard,
} from '@/shared/components/LearningWidgets';
import { SiteAccountList } from '@/shared/components/SiteAccounts';
import { PLATFORM_BY_ID } from '@/shared/platforms';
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
              AIGoPath, TurkishPath and KurdishPath each have their own learner account. Sign in to a site and
              your progress on it appears here.
            </p>
          </div>
        </header>
        <section className="os-card os-card--pad" style={{ maxWidth: 760 }} aria-label="Sites">
          <SiteAccountList signOut={false} />
        </section>
      </main>
    );
  }

  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">My learning</p>
          <h1 className="os-page-title">{firstName ? `Welcome back, ${firstName}` : 'Your learning'}</h1>
          <p className="os-page-desc">
            {failing
              ? `${PLATFORM_BY_ID[failing].brand} sync paused: ${sync.sites[failing].error ?? 'the server did not respond'}.`
              : `Progress on ${signedIn.map((site) => PLATFORM_BY_ID[site].brand).join(', ')}, saved to each site’s account${lastSynced ? ` · synced ${timeAgo(lastSynced)}` : ''}.`}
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
              Sign in to another site
            </Link>
          )}
        </div>
      </header>

      <div className="os-profile-grid mb-5">
        <div className="os-card os-card--pad flex items-center gap-5">
          <ProgressRing value={overall ?? 0} label="Overall progress">
            {overall === null ? '…' : `${overall}%`}
          </ProgressRing>
          <div>
            <h2 className="os-card__title">Overall progress</h2>
            <p className="os-card__subtitle">The average of the sites you are signed in to.</p>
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
            <h2 id="learning-progress" className="os-card__title">Progress by site</h2>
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
              <p className="os-card__subtitle">The next unfinished lesson on each of your sites.</p>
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
