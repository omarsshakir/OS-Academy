import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardCheck, Compass, Monitor, PlayCircle, Settings as SettingsIcon, Trophy,
} from 'lucide-react';
import { ProgressBar, ProgressRing } from '@/shared/components/Progress';
import {
  AchievementGrid, ActivityFeed, ContinueList, CourseProgressRows, RecommendedList, StreakCard,
} from '@/shared/components/LearningWidgets';
import { PLATFORMS, PLATFORM_BY_ID, type PlatformId } from '@/shared/platforms';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { COURSES, courseKicker, type Course } from '@/shared/courses/catalog';
import { levelRange } from '@/shared/courses/components';
import type { PlatformSummary } from '@/shared/progress/summaries';
import { overallProgress, technologyCourseProgress, usePlatformSummaries } from '@/shared/progress/summaries';
import { academyStreak, computeAchievements } from '@/shared/progress/achievements';
import { readVisits } from '@/shared/progress/activity';
import { useStorageVersion } from '@/shared/progress/useStorageVersion';
import { useDocumentTitle } from '@/shared/utilities/hooks';

/**
 * My Learning: every course, with the progress this browser has saved for it,
 * where to continue, and the achievements earned.
 *
 * There are no accounts. Everything on this page is read from this browser's
 * own storage: nothing is sent to a server, nothing identifies the visitor,
 * and nothing follows them to another browser or device — which the page says
 * plainly, at the top.
 */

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

const OPEN_COURSES = COURSES.filter((course) => course.status === 'available' && course.site);
const ALL_SITES = PLATFORMS.map((platform) => platform.id);

export default function LearningPage() {
  useDocumentTitle('My Learning');
  const summaries = usePlatformSummaries();
  const version = useStorageVersion();

  const { visits, achievements, streak } = useMemo(() => {
    void version;
    return { visits: readVisits(), achievements: computeAchievements(), streak: academyStreak() };
  }, [version]);

  // Every open course, the ones already started in this browser first.
  const courses = useMemo(() => {
    void version;
    return OPEN_COURSES
      .map((course) => ({ course, info: progressOf(course, summaries[course.site as PlatformId]) }))
      .sort((a, b) => Number(b.info.started) - Number(a.info.started));
  }, [summaries, version]);

  const started = courses.filter((entry) => entry.info.started);
  const courseRows = courses.map(({ course, info }) => ({
    key: course.slug,
    title: course.title,
    site: course.site as PlatformId,
    href: info.continueTo,
    percent: info.percent,
    label: info.started ? info.label : 'Not started yet',
  }));
  const earned = achievements.filter((a) => a.earned);
  const overall = overallProgress(summaries, ALL_SITES);

  return (
    <main id="os-main" tabIndex={-1} className="os-page outline-none" data-platform="academy">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">My Learning</p>
          <h1 className="os-page-title">{started.length > 0 ? 'Welcome back' : 'My Learning'}</h1>
          <p className="os-page-desc">Every course, your progress and where to continue — all in one place.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/courses" className="os-btn os-btn--ghost os-btn--sm">
            <Compass size={15} aria-hidden />
            Explore courses
          </Link>
        </div>
      </header>

      <section className="os-alert mb-6" aria-labelledby="local-progress-title" data-testid="local-progress-note">
        <Monitor size={18} aria-hidden />
        <div>
          <p id="local-progress-title" className="os-alert__title">Your progress is saved in this browser</p>
          <p>
            There is no account. Lessons, scores, achievements and examination results are kept on
            this device, in this browser only: they are not synchronised across browsers or devices,
            and nothing here identifies you. Clearing this site&apos;s data in your browser erases them;
            you can also reset them in <Link className="os-link" to="/settings">Settings</Link>.
          </p>
        </div>
      </section>

      <section className="mb-6" aria-labelledby="your-courses">
        <h2 id="your-courses" className="ac-learn__title">
          {started.length > 0 ? 'Your courses' : 'Start a course'}
        </h2>
        <div className="ac-learn">
          {courses.map(({ course, info }) => (
            <CourseCard key={course.slug} course={course} info={info} />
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
            <p className="os-card__subtitle">The average across every course, in this browser.</p>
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
            <p className="os-stat-card__value">{earned.length} / {achievements.length}</p>
            <a href="#achievements" className="os-stat-card__sub underline-offset-2 hover:underline">
              View all achievements
            </a>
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
          <ContinueList summaries={summaries} platforms={ALL_SITES} />
        </section>
      </div>

      <div className="os-two-col mt-5">
        <section className="os-card os-card--pad" aria-labelledby="learning-next">
          <div className="os-card__head">
            <div>
              <h2 id="learning-next" className="os-card__title">Recommended next</h2>
              <p className="os-card__subtitle">The next unfinished lesson in each learning area.</p>
            </div>
          </div>
          <RecommendedList summaries={summaries} platforms={ALL_SITES} />
        </section>
        <section className="os-card os-card--pad" aria-labelledby="learning-activity">
          <div className="os-card__head">
            <h2 id="learning-activity" className="os-card__title">Recent activity</h2>
          </div>
          <ActivityFeed visits={visits} platforms={ALL_SITES} />
        </section>
      </div>

      <section id="achievements" className="os-card os-card--pad mt-5" aria-labelledby="learning-achievements">
        <div className="os-card__head">
          <div>
            <h2 id="learning-achievements" className="os-card__title">Achievements &amp; badges</h2>
            <p className="os-card__subtitle">
              {earned.length
                ? 'Earned from the progress saved in this browser.'
                : 'Complete lessons and exercises to earn your first.'}
            </p>
          </div>
          <span className="os-badge">{earned.length} earned</span>
        </div>
        {[...ALL_SITES, 'academy' as const].map((group) => {
          const items = achievements.filter((a) => a.platform === group);
          if (items.length === 0) return null;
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

      <p className="os-hint mt-5">
        <SettingsIcon size={14} aria-hidden style={{ verticalAlign: '-2px' }} />{' '}
        To start again, reset a course&apos;s progress in <Link className="os-link" to="/settings">Settings</Link>.
      </p>
    </main>
  );
}

/** One course: its own progress, where to continue, and its exams. */
function CourseCard({ course, info }: { course: Course; info: ReturnType<typeof progressOf> }) {
  const site = course.site as PlatformId;
  const { percent: percentValue, label, started, continueTo, current } = info;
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
