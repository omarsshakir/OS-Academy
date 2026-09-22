import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck, KeyRound, LayoutDashboard, LogIn, MailWarning, Settings, ShieldCheck, Sparkles,
} from 'lucide-react';
import { useAccount } from '@/shared/auth/AuthProvider';
import { ApiError, type SiteId } from '@/shared/auth/api';
import {
  formatDateTime, getPurchases, resendVerification, type Purchase,
} from '@/shared/commerce/api';
import { enrollmentFor, enrollmentOrigin, useMyEnrollments } from '@/shared/commerce/enrollments';
import { ProgressRing } from '@/shared/components/Progress';
import { AchievementGrid } from '@/shared/components/LearningWidgets';
import { EmptyState, LoadingState } from '@/shared/components/States';
import { productListing } from '@/shared/courses/catalog';
import { PLATFORMS, PLATFORM_BY_ID } from '@/shared/platforms';
import { overallProgress, usePlatformSummaries } from '@/shared/progress/summaries';
import { academyStreak, computeAchievements } from '@/shared/progress/achievements';
import { readActiveDays } from '@/shared/progress/activity';
import { useStorageVersion } from '@/shared/progress/useStorageVersion';
import { useDocumentTitle, useScrollToHash } from '@/shared/utilities/hooks';
import { initials, timeAgo } from '@/shared/utilities/format';

/**
 * Your profile: the one OS Academy account — who it is, the courses it holds
 * and how, its purchases, and what has been learned. Everything shown is the
 * signed-in account's own, read through routes that take the account from the
 * session.
 */
export default function ProfilePage() {
  useDocumentTitle('Profile');
  const account = useAccount();
  const mine = useMyEnrollments();
  const summaries = usePlatformSummaries();
  const version = useStorageVersion();
  const user = account.user;

  const { achievements, streak, studyDays } = useMemo(() => {
    void version;
    return {
      achievements: computeAchievements(),
      streak: academyStreak(),
      studyDays: Object.keys(readActiveDays()).length,
    };
  }, [version]);

  const activeSites = PLATFORMS.map((p) => p.id).filter((site) => account.courseAccess[site]);
  const shownAchievements = achievements.filter((a) => a.platform === 'academy' || activeSites.includes(a.platform));
  const earned = shownAchievements.filter((a) => a.earned).length;
  const overall = overallProgress(summaries, activeSites);
  useScrollToHash(Boolean(user) && mine.state !== 'loading');

  if (account.status === 'loading') {
    return <main id="os-main" className="os-page"><LoadingState label="Loading your profile…" /></main>;
  }
  if (!user) {
    return (
      <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
        <EmptyState
          headingLevel={1}
          icon={<LogIn size={26} />}
          title="Sign in to see your profile"
          message="Your account, your courses and your purchases are shown here once you sign in."
          action={<Link to="/login?next=%2Fprofile" className="os-btn os-btn--primary"><LogIn size={16} aria-hidden /> Sign in</Link>}
        />
      </main>
    );
  }

  const products = [...new Set(mine.enrollments.map((row) => row.product.slug))]
    .map((slug) => enrollmentFor(mine.enrollments, slug))
    .filter((row): row is NonNullable<typeof row> => Boolean(row));

  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
      <section className="os-card os-card--pad mb-5" aria-labelledby="profile-name">
        <div className="os-profile-head">
          <span className="os-avatar os-avatar--lg" aria-hidden>{initials(user.full_name || user.email)}</span>
          <div className="min-w-0 flex-1">
            <p className="os-eyebrow" style={{ marginBottom: '0.4rem' }}>Profile</p>
            <h1 id="profile-name" className="os-page-title">{user.full_name || user.email}</h1>
            <p className="os-page-desc">
              {user.email}
              {account.isAdmin && <> · <span className="os-badge" style={{ verticalAlign: 'middle' }}>Administrator</span></>}
            </p>
            <p className="os-hint mt-1">
              Member since {new Date(user.created_at).toLocaleDateString()} · last sign-in {timeAgo(user.last_login_at)}
            </p>
            <VerificationLine site={account.session?.site ?? 'programming'} verifiedAt={user.email_verified_at} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/learning" className="os-btn os-btn--outline os-btn--sm">
              <Sparkles size={15} aria-hidden /> My Learning
            </Link>
            <Link to="/settings#security" className="os-btn os-btn--outline os-btn--sm">
              <KeyRound size={15} aria-hidden /> Security
            </Link>
            <Link to="/settings" className="os-btn os-btn--outline os-btn--sm">
              <Settings size={15} aria-hidden /> Settings
            </Link>
            {account.isAdmin && (
              <Link to="/admin" className="os-btn os-btn--outline os-btn--sm">
                <LayoutDashboard size={15} aria-hidden /> Admin Dashboard
              </Link>
            )}
          </div>
        </div>
      </section>

      {activeSites.length > 0 && (
        <section aria-labelledby="profile-stats" className="mb-5">
          <h2 id="profile-stats" className="sr-only">Learning statistics</h2>
          <div className="os-stat-grid">
            <div className="os-stat-card flex items-center gap-4" data-platform="home">
              <ProgressRing value={overall ?? 0} size={72} stroke={7} label="Overall progress">
                <span className="text-sm">{overall === null ? '…' : `${overall}%`}</span>
              </ProgressRing>
              <div>
                <p className="os-stat-card__label">Overall</p>
                <p className="os-stat-card__sub">Across your courses</p>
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

      <section id="courses" className="os-card os-card--pad mb-5" aria-labelledby="profile-courses">
        <div className="os-card__head">
          <div>
            <h2 id="profile-courses" className="os-card__title">Your courses</h2>
            <p className="os-card__subtitle">
              {account.isAdmin ? 'Administrators open every course.' : 'Every course on your account, and how it was added.'}
            </p>
          </div>
          <Link to="/courses" className="os-btn os-btn--ghost os-btn--sm">Explore courses</Link>
        </div>
        {mine.state === 'loading' ? <LoadingState label="Loading your courses…" />
          : mine.state === 'error' ? <p className="os-hint" role="alert">{mine.error}</p>
            : products.length === 0 ? (
              <p className="os-hint">
                {account.isAdmin ? 'No enrollments on this account.' : "You haven't enrolled in any courses yet."}
              </p>
            ) : (
              <div className="os-table-wrap">
                <table className="os-table">
                  <thead><tr><th>Course</th><th>Status</th><th>How</th><th>Enrolled</th><th /></tr></thead>
                  <tbody>
                    {products.map((row) => {
                      const listing = productListing(row.product);
                      const active = row.status === 'active';
                      return (
                        <tr key={row.product.slug}>
                          <td>{listing.title}<div className="os-hint">{listing.description}</div></td>
                          <td>
                            <span className={`os-badge ${active ? 'os-badge--success' : 'os-badge--muted'}`}>
                              {active ? 'Active' : 'Access unavailable'}
                            </span>
                          </td>
                          <td>{enrollmentOrigin(row)}</td>
                          <td>{formatDateTime(row.enrolled_at)}</td>
                          <td>
                            {active
                              ? <Link className="os-link" to={PLATFORM_BY_ID[row.product.site].path}>Open</Link>
                              : <Link className="os-link" to={listing.page}>View course</Link>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
      </section>

      <PurchaseHistory />

      {activeSites.length > 0 && (
        <section id="achievements" className="os-card os-card--pad" aria-labelledby="profile-achievements">
          <div className="os-card__head">
            <div>
              <h2 id="profile-achievements" className="os-card__title">Achievements &amp; badges</h2>
              <p className="os-card__subtitle">From your courses, plus academy-wide achievements.</p>
            </div>
            <span className="os-badge">{earned} earned</span>
          </div>
          {[...activeSites, 'academy' as const].map((group) => {
            const items = shownAchievements.filter((a) => a.platform === group);
            return (
              <div key={group} className="mt-5 first:mt-0">
                <h3 className="os-label mb-2">
                  {group === 'academy' ? 'OS Academy' : PLATFORM_BY_ID[group].brand}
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

function VerificationLine({ site, verifiedAt }: { site: SiteId; verifiedAt: string | null | undefined }) {
  const [note, setNote] = useState<string | null>(null);
  if (verifiedAt) {
    return (
      <p className="os-hint mt-1 inline-flex items-center gap-1">
        <BadgeCheck size={14} aria-hidden style={{ color: 'var(--os-success)' }} /> Email address verified
      </p>
    );
  }
  return (
    <p className="os-hint mt-1">
      <MailWarning size={14} aria-hidden style={{ display: 'inline', verticalAlign: '-2px', color: 'var(--os-warning)' }} />
      {' '}Email address not verified yet.{' '}
      <button
        type="button"
        className="os-link"
        onClick={async () => {
          try {
            setNote((await resendVerification(site)).detail);
          } catch (error) {
            setNote(error instanceof ApiError ? error.detail : 'The email could not be sent.');
          }
        }}
      >
        Send the link again
      </button>
      {note && <span role="status"> · {note}</span>}
    </p>
  );
}

/**
 * Purchases are recorded against the course site they were made on, so the
 * history asks each site for the account's own — the server takes the
 * account from the session.
 */
function PurchaseHistory() {
  const account = useAccount();
  const [rows, setRows] = useState<Purchase[] | null>(null);
  const [failed, setFailed] = useState(false);
  const userId = account.user?.id ?? null;
  const global = account.session?.isGlobal ?? false;
  const own = account.session?.site ?? null;

  useEffect(() => {
    if (userId === null || !own) return undefined;
    let cancelled = false;
    const sites: SiteId[] = global ? PLATFORMS.map((p) => p.id) : [own];
    Promise.allSettled(sites.map((site) => getPurchases(site))).then((results) => {
      if (cancelled) return;
      const all = results.flatMap((result) => (result.status === 'fulfilled' ? result.value : []));
      all.sort((a, b) => b.created_at.localeCompare(a.created_at));
      setRows(all);
      setFailed(results.some((result) => result.status === 'rejected'));
    });
    return () => {
      cancelled = true;
    };
  }, [userId, global, own]);

  if (account.isAdmin && rows !== null && rows.length === 0) return null;

  return (
    <section id="purchases" className="os-card os-card--pad mb-5" aria-labelledby="purchase-history">
      <div className="os-card__head">
        <h2 id="purchase-history" className="os-card__title">Purchase history</h2>
        {account.isAdmin && (
          <Link to="/admin/payments" className="os-btn os-btn--ghost os-btn--sm">
            <ShieldCheck size={14} aria-hidden /> Payments console
          </Link>
        )}
      </div>
      {rows === null ? <LoadingState label="Loading your purchases…" />
        : rows.length === 0 ? <p className="os-hint">{failed ? 'Your purchases could not be loaded.' : 'No purchases yet.'}</p>
          : (
            <div className="os-table-wrap">
              <table className="os-table">
                <thead>
                  <tr><th>Course</th><th>Amount</th><th>Status</th><th>Date</th><th>Purchase</th></tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={p.id}>
                      <td>{p.product ? productListing(p.product).title : p.product_title}</td>
                      <td>{p.payment ? p.payment.amount : p.amount_due} {p.token}</td>
                      <td>{p.status_label}</td>
                      <td>{formatDateTime(p.confirmed_at ?? p.created_at)}</td>
                      <td>
                        {p.product ? (
                          <Link className="os-link os-mono" to={`/checkout/${p.product.slug}/${p.id}`}>{p.id}</Link>
                        ) : <span className="os-mono">{p.id}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      {failed && rows !== null && rows.length > 0 && (
        <p className="os-hint mt-2">Some purchases could not be loaded. Reload the page to try again.</p>
      )}
    </section>
  );
}
