import { useMemo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ClipboardCheck, CloudOff, Compass, Lock, LogIn, PlayCircle, RefreshCcw, Trophy,
} from 'lucide-react';
import { useAccount } from '@/shared/auth/AuthProvider';
import type { Enrollment } from '@/shared/commerce/api';
import {
  enrollmentFor, enrollmentOrigin, useMyEnrollments, useMyInstallmentPlans,
} from '@/shared/commerce/enrollments';
import { formatUsd, type InstallmentPlan } from '@/shared/commerce/api';
import { ProgressBar, ProgressRing } from '@/shared/components/Progress';
import { EmptyState, ErrorState, LoadingState } from '@/shared/components/States';
import {
  AchievementGrid, ActivityFeed, ContinueList, CourseProgressRows, RecommendedList, StreakCard,
} from '@/shared/components/LearningWidgets';
import { PLATFORMS, type PlatformId } from '@/shared/platforms';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { AREA_LABEL, COURSES, COURSE_BY_SLUG, courseKicker, type Course } from '@/shared/courses/catalog';
import { levelRange } from '@/shared/courses/components';
import type { PlatformSummary } from '@/shared/progress/summaries';
import { overallProgress, technologyCourseProgress, usePlatformSummaries } from '@/shared/progress/summaries';
import { academyStreak, computeAchievements } from '@/shared/progress/achievements';
import { readVisits } from '@/shared/progress/activity';
import { useProgressSync } from '@/shared/progress/sync';
import { useStorageVersion } from '@/shared/progress/useStorageVersion';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { initials, timeAgo } from '@/shared/utilities/format';

/**
 * My Learning: the courses this account is enrolled in, with real progress,
 * where to continue, and the courses whose access has been withdrawn.
 *
 * What is listed comes from the server's enrollments for this session's
 * account; progress comes from what each course saved. Neither decides access
 * — every course page, file and API call is checked by the server — so this
 * page only shows the right doors.
 */

interface CourseEntry {
  course: Course;
  enrollment: Enrollment | null;
}

/**
 * One course's own progress.
 *
 * A technology course counts the levels of its own curriculum — six courses
 * share a learning environment but not a syllabus, and not a percentage. A
 * language course is its whole environment, so it uses that summary.
 */
function progressOf(course: Course, summary: PlatformSummary | null) {
  const entry = course.entryPath ?? `/${course.site}`;
  const track = course.category === 'technology' ? technologyCourseProgress(course.entryPath) : null;
  if (track) {
    // Continue where the learner last was, when that was inside this course.
    const inside = summary?.continueTo && summary.continueTo.href.startsWith(entry);
    return {
      percent: track.percent,
      label: `${track.completed} of ${track.total} levels completed`,
      started: track.completed > 0,
      continueTo: inside ? summary!.continueTo!.href : entry,
      current: inside ? summary!.continueTo!.title : null,
    };
  }
  return {
    percent: summary?.percent ?? null,
    label: summary?.started ? summary.percentLabel : 'Not started yet',
    started: Boolean(summary?.started),
    continueTo: summary?.continueTo?.href ?? summary?.next?.href ?? entry,
    current: summary?.continueTo?.title ?? null,
  };
}

/**
 * The learner-facing courses an enrollment opens.
 *
 * The server says which they are — one for an individual course, six for the
 * Technology Complete Bundle — and this maps them onto the catalogue entries
 * the page renders. A learner holding the bundle sees six courses here, never
 * one row called "Technology": the bundle is how access was bought, not what
 * is studied.
 */
function coursesOf(enrollment: Enrollment): Course[] {
  const named = enrollment.product.courses ?? [];
  if (named.length > 0) {
    const found = named
      .map((course) => COURSE_BY_SLUG[course.slug])
      .filter((course): course is Course => Boolean(course));
    if (found.length > 0) return found;
  }
  return COURSES.filter((c) => c.site === enrollment.product.site && c.status === 'available');
}

export default function LearningPage() {
  useDocumentTitle('My Learning');
  const account = useAccount();
  const mine = useMyEnrollments();
  const { plans } = useMyInstallmentPlans();
  const summaries = usePlatformSummaries();
  const sync = useProgressSync();
  const version = useStorageVersion();

  const { visits, achievements, streak } = useMemo(() => {
    void version;
    return { visits: readVisits(), achievements: computeAchievements(), streak: academyStreak() };
  }, [version]);

  // Administrators open every course without an enrollment.
  const { open, unavailable, upcoming } = useMemo(() => {
    if (account.isAdmin) {
      return {
        open: COURSES.filter((c) => c.status === 'available').map((course) => ({ course, enrollment: null })),
        unavailable: [] as CourseEntry[],
        upcoming: [] as CourseEntry[],
      };
    }
    const slugs = [...new Set(mine.enrollments.map((row) => row.product.slug))];
    const opened: CourseEntry[] = [];
    const withdrawn: CourseEntry[] = [];
    const later: CourseEntry[] = [];
    for (const slug of slugs) {
      const enrollment = enrollmentFor(mine.enrollments, slug);
      if (!enrollment) continue;
      const target = enrollment.status === 'active' ? opened : withdrawn;
      coursesOf(enrollment).forEach((course) => {
        // A course the enrolment covers but the academy has not written yet
        // is not something to continue; it is something that is coming. It
        // stays visible so nobody wonders whether they have to buy it again.
        if (enrollment.status === 'active' && course.status !== 'available') {
          later.push({ course, enrollment });
          return;
        }
        target.push({ course, enrollment });
      });
    }
    return { open: opened, unavailable: withdrawn, upcoming: later };
  }, [account.isAdmin, mine.enrollments]);

  const activeSites = PLATFORMS.map((p) => p.id).filter((site) => (
    account.isAdmin || open.some((entry) => entry.course.site === site)
  ));

  // Progress course by course, in the order the courses are listed above.
  const courseRows = useMemo(() => {
    void version;
    return open.map(({ course }) => {
      const site = course.site as PlatformId;
      const info = progressOf(course, site ? summaries[site] : null);
      return {
        key: course.slug,
        title: course.title,
        site,
        href: info.continueTo,
        percent: info.percent,
        label: info.started ? info.label : 'Not started yet',
      };
    });
  }, [open, summaries, version]);
  const shownAchievements = achievements.filter((a) => a.platform === 'academy' || activeSites.includes(a.platform));
  const earned = shownAchievements.filter((a) => a.earned);
  const firstName = account.user?.full_name?.split(' ')[0];
  const overall = overallProgress(summaries, activeSites);

  const syncStates = activeSites.map((site) => sync.sites[site]);
  const failing = activeSites.find((site) => sync.sites[site].phase === 'error');
  const lastSynced = Math.max(0, ...syncStates.map((state) => state.lastSyncedAt ?? 0));
  const syncing = syncStates.some((state) => state.phase === 'syncing');

  const header = (description: string, actions?: ReactNode) => (
    <header className="os-page-header">
      <div>
        <p className="os-eyebrow">My Learning</p>
        <h1 className="os-page-title">{firstName ? `Welcome back, ${firstName}` : 'My Learning'}</h1>
        <p className="os-page-desc">{description}</p>
      </div>
      {actions}
    </header>
  );

  if (account.status === 'loading' || (account.status === 'authenticated' && mine.state === 'loading')) {
    return (
      <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
        <LoadingState label="Loading your courses…" />
      </main>
    );
  }

  if (!account.user) {
    return (
      <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
        {header('Your enrolled courses, your progress and where to continue — all in one place.')}
        <EmptyState
          icon={<LogIn size={26} />}
          title={account.status === 'offline' ? 'OS Academy is unavailable right now' : 'Sign in to see your courses'}
          message={account.status === 'offline'
            ? 'Your courses will appear here as soon as the server can be reached.'
            : 'One OS Academy account holds every course you enroll in.'}
          action={(
            <>
              <Link to="/login?next=%2Flearning" className="os-btn os-btn--primary"><LogIn size={16} aria-hidden /> Sign in</Link>
              <Link to="/courses" className="os-btn os-btn--outline"><Compass size={16} aria-hidden /> Explore courses</Link>
            </>
          )}
        />
      </main>
    );
  }

  if (mine.state === 'error' && !account.isAdmin) {
    return (
      <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
        {header('Your enrolled courses and your progress.')}
        <ErrorState title="Your courses could not be loaded" message={mine.error} onRetry={mine.reload} />
      </main>
    );
  }

  if (open.length === 0 && unavailable.length === 0) {
    return (
      <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
        {header('Your enrolled courses, your progress and where to continue — all in one place.')}
        <EmptyState
          icon={<Compass size={26} />}
          title="You haven't enrolled in any courses yet."
          message="Choose a course to start learning. Everything you enroll in appears here, on this one account."
          action={<Link to="/courses" className="os-btn os-btn--primary">Explore Courses <ArrowRight size={16} aria-hidden /></Link>}
        />
      </main>
    );
  }

  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="account">
      {header(
        failing
          ? `${AREA_LABEL[failing]}: saving progress paused — ${sync.sites[failing].error ?? 'the server did not respond'}.`
          : `Your courses and progress, saved to your account${lastSynced ? ` · synced ${timeAgo(lastSynced)}` : ''}.`,
        <div className="flex flex-wrap gap-2">
          {activeSites.length > 0 && (
            <button
              type="button"
              className="os-btn os-btn--outline os-btn--sm"
              onClick={() => void Promise.all(activeSites.map((site) => sync.syncNow(site)))}
              disabled={syncing}
            >
              {failing ? <CloudOff size={15} aria-hidden /> : <RefreshCcw size={15} aria-hidden />}
              {syncing ? 'Syncing…' : 'Sync now'}
            </button>
          )}
          <Link to="/courses" className="os-btn os-btn--ghost os-btn--sm">
            <Compass size={15} aria-hidden />
            Explore courses
          </Link>
        </div>,
      )}

      <AccountStrip
        name={account.user?.full_name || account.user?.email || ''}
        email={account.user?.email ?? ''}
        isAdmin={account.isAdmin}
        active={account.user?.is_active !== false}
        courses={open.length}
      />

      {open.length > 0 && (
        <section className="mb-6" aria-labelledby="your-courses">
          <h2 id="your-courses" className="ac-learn__title">Your courses</h2>
          <div className="ac-learn">
            {open.map(({ course, enrollment }) => (
              <CourseCard
                key={course.slug}
                course={course}
                enrollment={enrollment}
                summary={course.site ? summaries[course.site] : null}
                version={version}
              />
            ))}
          </div>
        </section>
      )}

      {plans.filter((plan) => !plan.complete).map((plan) => (
        <PackagePlan key={plan.product.slug} plan={plan} />
      ))}

      {upcoming.length > 0 && (
        <section className="mb-6" aria-labelledby="upcoming-courses">
          <h2 id="upcoming-courses" className="ac-learn__title">Included, and coming soon</h2>
          <p className="os-hint mb-3">
            These are part of your enrolment already. Each one opens here as it is released —
            there is nothing more to pay and nothing to enrol in again.
          </p>
          <ul className="ac-upcoming__list">
            {upcoming.map(({ course }) => (
              <li key={course.slug} className="ac-upcoming__item" data-testid={`included-${course.slug}`}>
                <Link to={`/courses/${course.slug}`}>{course.title}</Link>
                <span className="os-badge os-badge--muted">Coming soon</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {unavailable.length > 0 && (
        <section className="mb-6" aria-labelledby="unavailable-courses">
          <h2 id="unavailable-courses" className="ac-learn__title">Access unavailable</h2>
          <p className="os-hint mb-3">
            Access to these courses has been withdrawn. Your progress is kept, and returns if access is restored.
          </p>
          <div className="ac-learn">
            {unavailable.map(({ course }) => <UnavailableCard key={course.slug} course={course} />)}
          </div>
        </section>
      )}

      {activeSites.length > 0 && (
        <>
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
              <CourseProgressRows courses={courseRows} />
            </section>
            <section className="os-card os-card--pad" aria-labelledby="learning-continue">
              <div className="os-card__head">
                <h2 id="learning-continue" className="os-card__title">Continue learning</h2>
              </div>
              <ContinueList summaries={summaries} platforms={activeSites} />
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
              <RecommendedList summaries={summaries} platforms={activeSites} />
            </section>
            <section className="os-card os-card--pad" aria-labelledby="learning-activity">
              <div className="os-card__head">
                <h2 id="learning-activity" className="os-card__title">Recent activity</h2>
              </div>
              <ActivityFeed visits={visits} platforms={activeSites} />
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
        </>
      )}
    </main>
  );
}

/** Who is learning: the account, plainly, at the top of their own page. */
function AccountStrip({ name, email, isAdmin, active, courses }: {
  name: string; email: string; isAdmin: boolean; active: boolean; courses: number;
}) {
  return (
    <section className="ac-account" aria-label="Your account">
      <span className="os-avatar os-avatar--lg" aria-hidden>{initials(name || email)}</span>
      <div className="min-w-0">
        <p className="ac-account__name">{name || email}</p>
        <p className="ac-account__meta">
          {email}
          {isAdmin && <> · <span className="os-badge">Administrator</span></>}
          {!active && <> · <span className="os-badge os-badge--error">Deactivated</span></>}
        </p>
        <p className="ac-account__meta">
          {isAdmin
            ? 'Every course is open to you.'
            : `${courses} course${courses === 1 ? '' : 's'} on your account.`}
        </p>
      </div>
      <div className="ac-account__actions">
        <Link to="/profile" className="os-btn os-btn--outline os-btn--sm">Profile</Link>
        <Link to="/settings" className="os-btn os-btn--ghost os-btn--sm">Settings</Link>
      </div>
    </section>
  );
}

/** One enrolled course: its own progress, where to continue, and its exams. */
function CourseCard({ course, enrollment, summary, version }: {
  course: Course; enrollment: Enrollment | null; summary: PlatformSummary | null; version: number;
}) {
  const site = course.site as PlatformId;
  const { percent: percentValue, label, started, continueTo, current } = useMemo(() => {
    void version;
    return progressOf(course, summary);
  }, [course, summary, version]);
  const hasExams = site !== 'programming';

  return (
    <article className="ac-learn__card" data-platform={site} data-testid={`my-course-${course.slug}`}>
      <div className="ac-learn__head">
        <span className="ac-learn__icon" aria-hidden><PlatformGlyph platform={site} size={26} /></span>
        <div className="min-w-0">
          <h3 className="ac-learn__name">{course.title}</h3>
          <p className="ac-learn__meta">
            {courseKicker(course)}
            {levelRange(course) && ` · ${levelRange(course)}`}
          </p>
        </div>
      </div>
      <div className="ac-learn__progress">
        <span>{started ? label : 'Not started yet'}</span>
        <b>{percentValue === null ? '…' : `${percentValue}%`}</b>
      </div>
      <ProgressBar value={percentValue ?? 0} size="sm" label={`${course.title} progress`} />
      {current && <p className="ac-learn__current">Current: {current}</p>}
      <p className="ac-learn__meta">
        {enrollment
          ? `${enrollmentOrigin(enrollment)} · enrolled ${new Date(enrollment.enrolled_at).toLocaleDateString()}`
          : 'Administrator access'}
      </p>
      <div className="ac-learn__actions">
        <Link to={continueTo} className="os-btn os-btn--primary os-btn--sm">
          <PlayCircle size={15} aria-hidden /> {started ? 'Continue Learning' : 'Start learning'}
        </Link>
        {hasExams && (
          <Link to={`/${site}/exams`} className="os-btn os-btn--outline os-btn--sm">
            <ClipboardCheck size={15} aria-hidden /> Exams
          </Link>
        )}
      </div>
    </article>
  );
}

/**
 * A package being paid for in instalments, and how far along it is.
 *
 * Shown only while the plan is unfinished, because a finished one has opened
 * its courses and they speak for themselves. It is deliberately explicit that
 * nothing is open yet: a learner who has sent four payments should be able to
 * see exactly what they have committed to, what is left, and why the courses
 * are not there — rather than wondering where their money went.
 */
function PackagePlan({ plan }: { plan: InstallmentPlan }) {
  const courses = plan.product.courses ?? [];
  const percent = Math.round((plan.installments_paid / plan.installments_required) * 100);
  return (
    <section className="mb-6" aria-labelledby={`plan-${plan.product.slug}`}>
      <h2 id={`plan-${plan.product.slug}`} className="ac-learn__title">Your enrolment</h2>
      <article className="os-card os-card--pad ac-plan" data-testid={`plan-${plan.product.slug}`}>
        <div className="ac-plan__head">
          <div>
            <h3 className="ac-plan__name">{plan.product.title}</h3>
            <p className="ac-plan__meta">
              {courses.length} courses · {formatUsd(plan.total_usd)} ·{' '}
              {formatUsd(plan.installment_usd)} &times; {plan.installments_required} payments
            </p>
          </div>
          <span className="os-badge os-badge--muted">
            {plan.installments_paid} of {plan.installments_required} paid
          </span>
        </div>
        <div className="ac-plan__bar">
          <span className="ac-plan__fill" style={{ width: `${percent}%` }} />
        </div>
        <dl className="ac-plan__figures">
          {/* What earlier purchases were worth against the package, when there
              were any: it explains why this plan's total is what it is. */}
          {Number.parseFloat(plan.credit_usd) > 0 && (
            <div><dt>Credited</dt><dd>&minus;{formatUsd(plan.credit_usd)}</dd></div>
          )}
          <div><dt>Verified</dt><dd>{formatUsd(plan.paid_usd)}</dd></div>
          <div><dt>Remaining</dt><dd>{formatUsd(plan.remaining_usd)}</dd></div>
          {plan.next_installment !== null && (
            <div><dt>Next payment</dt><dd>{formatUsd(plan.installment_usd)}</dd></div>
          )}
        </dl>
        <p className="os-hint">
          Your enrolment covers all {courses.length} courses. They open once the whole{' '}
          {formatUsd(plan.total_usd)} has been verified — {formatUsd(plan.remaining_usd)} to go.
          Each payment is sent by you; nothing is charged automatically.
        </p>
        <Link to={`/checkout/${plan.product.slug}`} className="os-btn os-btn--primary os-btn--sm">
          Make the next payment
        </Link>
      </article>
    </section>
  );
}

function UnavailableCard({ course }: { course: Course }) {
  const site = course.site as PlatformId;
  return (
    <article className="ac-learn__card ac-learn__card--unavailable" data-platform={site} data-testid={`my-course-${course.slug}`}>
      <div className="ac-learn__head">
        <span className="ac-learn__icon" aria-hidden><Lock size={22} /></span>
        <div className="min-w-0">
          <h3 className="ac-learn__name">{course.title}</h3>
          <p className="ac-learn__meta">Access unavailable</p>
        </div>
      </div>
      <div className="ac-learn__actions">
        <Link to={`/courses/${course.slug}`} className="os-btn os-btn--outline os-btn--sm">
          View course <ArrowRight size={15} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
