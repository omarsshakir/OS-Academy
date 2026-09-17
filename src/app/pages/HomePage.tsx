import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, CheckCircle2, Lock, LogIn, Sparkles } from 'lucide-react';
import { PLATFORMS, type PlatformInfo } from '@/shared/platforms';
import { useAccounts, useSignedInSites } from '@/shared/auth/AuthProvider';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { ProgressBar } from '@/shared/components/Progress';
import { ContinueList, PlatformProgressRows, StreakCard } from '@/shared/components/LearningWidgets';
import { SiteAccountList } from '@/shared/components/SiteAccounts';
import { overallProgress, usePlatformSummaries, type PlatformSummary } from '@/shared/progress/summaries';
import { academyStreak } from '@/shared/progress/achievements';
import { useStorageVersion } from '@/shared/progress/useStorageVersion';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { formatNumber } from '@/shared/utilities/format';
import { PROGRAMMING_CATALOG } from '@/AIGoPath/catalog';
import turkishCatalog from '@/generated/turkish-catalog.json';
import kurdishCatalog from '@/generated/kurdish-catalog.json';
import englishCatalog from '@/generated/english-catalog.json';

/**
 * The OS Academy home page: the way into four sites that share one design —
 * AIGoPath, TurkishPath and KurdishPath — each with its own sign-in. Built
 * from AIGoPath's hero, category cards and progress panels, and kept light:
 * no site's code loads until that site is opened.
 */
export default function HomePage() {
  useDocumentTitle(undefined);
  const accounts = useAccounts();
  const signedIn = useSignedInSites();
  const summaries = usePlatformSummaries();
  const version = useStorageVersion();
  const streak = useMemo(() => {
    void version;
    return academyStreak();
  }, [version]);

  const stats = [
    { value: formatNumber(PROGRAMMING_CATALOG.levels), label: 'Programming levels' },
    { value: formatNumber(turkishCatalog.counts.words), label: 'Turkish words' },
    { value: formatNumber(englishCatalog.counts.words), label: 'English words' },
    { value: formatNumber(englishCatalog.counts.grammar), label: 'English grammar points' },
    { value: formatNumber(kurdishCatalog.counts.words), label: 'Kurdish words' },
  ];

  const overall = overallProgress(summaries, signedIn);

  return (
    <main id="os-main" tabIndex={-1} className="outline-none">
      <section className="os-hero" aria-labelledby="home-title">
        <div className="os-container os-hero__inner">
          <p className="os-eyebrow">OS Academy</p>
          <h1 id="home-title" className="os-hero__title os-gradient-text">
            Learn. Practice. Build. Master.
          </h1>
          <p className="os-hero__desc">
            One academy for code and languages. Master Python, AI and cybersecurity with AIGoPath,
            and learn English, Turkish and Kurdish with EnglishPath, TurkishPath and KurdishPath —
            four sites with one
            look and feel, each with its own sign-in.
          </p>
          <div className="os-hero__actions">
            <a href="#platforms" className="os-btn os-btn--primary os-btn--lg">
              Choose what to learn
              <ArrowDown size={18} aria-hidden />
            </a>
            {signedIn.length > 0 ? (
              <Link to="/learning" className="os-btn os-btn--secondary os-btn--lg">
                <Sparkles size={18} aria-hidden />
                My learning
              </Link>
            ) : (
              <Link to="/login" className="os-btn os-btn--secondary os-btn--lg">
                <LogIn size={18} aria-hidden />
                Sign in
              </Link>
            )}
          </div>
          <dl className="os-hero__stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="os-stat__value">{stat.value}</span>
                  <span className="os-stat__label" aria-hidden>{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="platforms" className="os-section" aria-labelledby="platforms-title">
        <div className="os-container">
          <div className="os-section-heading">
            <p className="os-eyebrow">Learning sites</p>
            <h2 id="platforms-title" className="os-section-title">Four sites. One academy.</h2>
            <p className="os-section-desc">
              Each site keeps its own depth and personality — a coding lab, and two language schools —
              and its own learner accounts, inside the same OS Academy design. Sign in to a site with the
              account you were given for it.
            </p>
          </div>
          <div className="os-platform-grid">
            {PLATFORMS.map((platform) => (
              <PlatformCard
                key={platform.id}
                platform={platform}
                summary={summaries[platform.id]}
                email={accounts[platform.id].status === 'authenticated' ? accounts[platform.id].user?.email ?? null : null}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="os-section" style={{ paddingTop: 0 }} aria-labelledby="learning-title">
        <div className="os-container">
          <div className="os-section-heading">
            <p className="os-eyebrow">My learning</p>
            <h2 id="learning-title" className="os-section-title">
              {signedIn.length > 0 ? 'Pick up where you left off' : 'Your progress lives here'}
            </h2>
            <p className="os-section-desc">
              {signedIn.length > 0
                ? 'Progress on the sites you are signed in to, saved to each site’s account.'
                : 'Sign in to a site to see your progress on it here.'}
            </p>
          </div>

          {signedIn.length === 0 ? (
            <div className="os-card os-card--pad" data-platform="home" style={{ maxWidth: 760 }}>
              <SiteAccountList signOut={false} />
            </div>
          ) : (
            <div className="os-learning-grid">
              <div className="os-card os-card--pad" data-platform="home">
                <div className="os-card__head">
                  <div>
                    <h3 className="os-card__title">Progress by site</h3>
                    <p className="os-card__subtitle">
                      {overall === null ? 'Calculating…' : `Overall ${overall}% across your sites`}
                    </p>
                  </div>
                  <Link to="/learning" className="os-btn os-btn--ghost os-btn--sm">
                    Details
                    <ArrowRight size={15} aria-hidden />
                  </Link>
                </div>
                <PlatformProgressRows summaries={summaries} platforms={signedIn} />
              </div>

              <div className="grid gap-6">
                <div className="os-card os-card--pad" data-platform="home">
                  <div className="os-card__head">
                    <h3 className="os-card__title">Continue learning</h3>
                  </div>
                  <ContinueList summaries={summaries} platforms={signedIn} />
                </div>
                <div className="os-card os-card--pad" data-platform="home">
                  <StreakCard days={streak} />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function PlatformCard({ platform, summary, email }: {
  platform: PlatformInfo;
  summary: PlatformSummary;
  /** The signed-in account on this site, if any. */
  email: string | null;
}) {
  return (
    <article className="os-platform-card" data-platform={platform.id} aria-labelledby={`platform-${platform.id}`}>
      <div className="os-platform-card__top">
        <span className="os-platform-card__icon" aria-hidden>
          <PlatformGlyph platform={platform.id} size={60} />
        </span>
        {email ? (
          <span className="os-badge os-badge--success"><CheckCircle2 size={12} aria-hidden /> Signed in</span>
        ) : (
          <span className="os-badge os-badge--muted"><Lock size={12} aria-hidden /> Own account</span>
        )}
      </div>
      <div>
        <p className="os-platform-card__kicker">{platform.kicker}</p>
        <h3 id={`platform-${platform.id}`} className="os-platform-card__title">{platform.brand}</h3>
      </div>
      <p className="os-platform-card__desc">{platform.description}</p>
      <ul className="os-platform-card__features" aria-label={`${platform.brand} highlights`}>
        {platform.features.map((feature) => (
          <li key={feature} className="os-platform-card__feature">{feature}</li>
        ))}
      </ul>
      <div className="os-platform-card__footer">
        <div className="os-platform-card__progress">
          {!email ? (
            <Link to={platform.loginPath} className="os-hint underline-offset-2 hover:underline">
              Sign in to {platform.brand} to see your progress
            </Link>
          ) : summary.started ? (
            <>
              <div className="mb-1.5 flex justify-between text-xs font-semibold" style={{ color: 'var(--os-text-secondary)' }}>
                <span>Your progress</span>
                <span>{summary.percent === null ? '…' : `${summary.percent}%`}</span>
              </div>
              <ProgressBar value={summary.percent ?? 0} size="sm" label={`${platform.name} progress`} />
            </>
          ) : (
            <span className="os-hint">Not started yet</span>
          )}
        </div>
        <Link to={platform.path} className="os-btn os-btn--platform">
          {platform.cta}
          <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
