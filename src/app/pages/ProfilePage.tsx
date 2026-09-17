import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { LogIn, LogOut, Settings, ShieldCheck, Sparkles, UsersRound } from 'lucide-react';
import { useAccounts, useSignedInSites } from '@/shared/auth/AuthProvider';
import { ProgressBar, ProgressRing } from '@/shared/components/Progress';
import { AchievementGrid } from '@/shared/components/LearningWidgets';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { PLATFORMS, PLATFORM_BY_ID } from '@/shared/platforms';
import { overallProgress, usePlatformSummaries } from '@/shared/progress/summaries';
import { academyStreak, computeAchievements } from '@/shared/progress/achievements';
import { readActiveDays } from '@/shared/progress/activity';
import { useStorageVersion } from '@/shared/progress/useStorageVersion';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { initials, timeAgo } from '@/shared/utilities/format';

/**
 * Your profile: the account you hold on each site, and what you have learned
 * on the sites you are signed in to. AIGoPath, TurkishPath and KurdishPath
 * accounts are separate, so each one is shown on its own.
 */
export default function ProfilePage() {
  useDocumentTitle('Profile');
  const accounts = useAccounts();
  const signedIn = useSignedInSites();
  const summaries = usePlatformSummaries();
  const version = useStorageVersion();

  const { achievements, streak, studyDays } = useMemo(() => {
    void version;
    return {
      achievements: computeAchievements(),
      streak: academyStreak(),
      studyDays: Object.keys(readActiveDays()).length,
    };
  }, [version]);

  const shownAchievements = achievements.filter((a) => a.platform === 'academy' || signedIn.includes(a.platform));
  const earned = shownAchievements.filter((a) => a.earned).length;
  const overall = overallProgress(summaries, signedIn);

  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
      <section className="os-card os-card--pad mb-5" aria-labelledby="profile-name">
        <div className="os-profile-head">
          <span className="os-avatar os-avatar--lg" aria-hidden>
            <UsersRound size={34} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="os-eyebrow" style={{ marginBottom: '0.4rem' }}>Profile</p>
            <h1 id="profile-name" className="os-page-title">Your site accounts</h1>
            <p className="os-page-desc">
              {signedIn.length === 0
                ? 'You are not signed in to any site. Each site has its own learner account.'
                : `Signed in to ${signedIn.map((site) => PLATFORM_BY_ID[site].brand).join(', ')}.`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/learning" className="os-btn os-btn--outline os-btn--sm">
              <Sparkles size={15} aria-hidden />
              My learning
            </Link>
            <Link to="/settings" className="os-btn os-btn--outline os-btn--sm">
              <Settings size={15} aria-hidden />
              Settings
            </Link>
          </div>
        </div>
      </section>

      {signedIn.length > 0 && (
        <section aria-labelledby="profile-stats" className="mb-5">
          <h2 id="profile-stats" className="sr-only">Learning statistics</h2>
          <div className="os-stat-grid">
            <div className="os-stat-card flex items-center gap-4" data-platform="home">
              <ProgressRing value={overall ?? 0} size={72} stroke={7} label="Overall progress">
                <span className="text-sm">{overall === null ? '…' : `${overall}%`}</span>
              </ProgressRing>
              <div>
                <p className="os-stat-card__label">Overall</p>
                <p className="os-stat-card__sub">Across your signed-in sites</p>
              </div>
            </div>
            <div className="os-stat-card">
              <p className="os-stat-card__label">Learning streak</p>
              <p className="os-stat-card__value">{streak}</p>
              <p className="os-stat-card__sub">consecutive days</p>
            </div>
            <div className="os-stat-card">
              <p className="os-stat-card__label">Study days</p>
              <p className="os-stat-card__value">{studyDays}</p>
              <p className="os-stat-card__sub">recorded in OS Academy</p>
            </div>
            <div className="os-stat-card">
              <p className="os-stat-card__label">Achievements</p>
              <p className="os-stat-card__value">{earned}</p>
              <p className="os-stat-card__sub">of {shownAchievements.length}</p>
            </div>
          </div>
        </section>
      )}

      <section className="os-profile-grid mb-5" aria-label="Site accounts">
        {PLATFORMS.map((platform) => {
          const account = accounts[platform.id];
          const user = account.status === 'authenticated' ? account.user : null;
          const summary = summaries[platform.id];
          return (
            <article key={platform.id} className="os-card os-card--pad flex flex-col" data-platform={platform.id}>
              <div className="os-card__head">
                <div className="flex min-w-0 items-center gap-3">
                  <PlatformGlyph platform={platform.id} size={44} />
                  <div className="min-w-0">
                    <h2 className="os-card__title">{platform.brand}</h2>
                    <p className="os-card__subtitle">{platform.name}</p>
                  </div>
                </div>
                {user && <span className="os-avatar" aria-hidden>{initials(user.full_name || user.email)}</span>}
              </div>

              {user ? (
                <>
                  <p className="font-semibold" style={{ color: 'var(--os-text)' }}>{user.full_name || user.email}</p>
                  <p className="os-hint">
                    {user.email} · <span className="os-badge" style={{ verticalAlign: 'middle' }}>{user.role}</span>
                  </p>
                  <p className="os-hint mt-1">
                    Member since {new Date(user.created_at).toLocaleDateString()} · last sign-in {timeAgo(user.last_login_at)}
                  </p>

                  <div className="mt-4">
                    <div className="mb-1.5 flex justify-between text-xs font-semibold" style={{ color: 'var(--os-text-secondary)' }}>
                      <span>{summary.started ? summary.percentLabel : 'Not started yet'}</span>
                      <span>{summary.percent === null ? '…' : `${summary.percent}%`}</span>
                    </div>
                    <ProgressBar value={summary.percent ?? 0} label={`${platform.name} progress`} />
                  </div>
                  <dl className="mt-4 grid grid-cols-2 gap-3">
                    {summary.stats.map((stat) => (
                      <div key={stat.label} className="os-stat-card" style={{ padding: '0.7rem 0.8rem' }}>
                        <dt className="os-stat-card__label">{stat.label}</dt>
                        <dd className="mt-1 text-lg font-extrabold tabular-nums" style={{ color: 'var(--os-text)' }}>
                          {stat.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    <Link to={platform.path} className="os-btn os-btn--platform os-btn--sm">Open {platform.brand}</Link>
                    {account.isAdmin && (
                      <Link to={platform.accountsPath} className="os-btn os-btn--outline os-btn--sm">
                        <ShieldCheck size={14} aria-hidden />
                        Accounts
                      </Link>
                    )}
                    <button type="button" className="os-btn os-btn--ghost os-btn--sm" onClick={() => void account.logout()}>
                      <LogOut size={14} aria-hidden />
                      Sign out
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="os-card__subtitle flex-1">
                    {account.status === 'offline'
                      ? 'The server is offline, so this site’s account cannot be checked.'
                      : `Not signed in to ${platform.brand}. Its progress and account details appear here once you sign in.`}
                  </p>
                  <div className="pt-4">
                    <Link to={platform.loginPath} className="os-btn os-btn--platform os-btn--sm">
                      <LogIn size={14} aria-hidden />
                      Sign in to {platform.brand}
                    </Link>
                  </div>
                </>
              )}
            </article>
          );
        })}
      </section>

      {signedIn.length > 0 && (
        <section id="achievements" className="os-card os-card--pad" aria-labelledby="profile-achievements">
          <div className="os-card__head">
            <div>
              <h2 id="profile-achievements" className="os-card__title">Achievements &amp; badges</h2>
              <p className="os-card__subtitle">
                From the sites you are signed in to, plus academy-wide achievements.
              </p>
            </div>
            <span className="os-badge">{earned} earned</span>
          </div>
          {[...signedIn, 'academy' as const].map((group) => {
            const items = shownAchievements.filter((a) => a.platform === group);
            return (
              <div key={group} className="mt-5 first:mt-0">
                <h3 className="os-label mb-2">
                  {group === 'academy' ? 'OS Academy' : `${PLATFORM_BY_ID[group].name} · ${PLATFORM_BY_ID[group].brand}`}
                </h3>
                <AchievementGrid achievements={items} />
              </div>
            );
          })}
        </section>
      )}
    </main>
  );
}
