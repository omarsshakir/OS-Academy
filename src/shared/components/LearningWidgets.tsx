import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Compass, Flame } from 'lucide-react';
import { PLATFORMS, PLATFORM_BY_ID, type PlatformId } from '@/shared/platforms';
import { courseNameOfPath, type AcademySummaries, type PlatformSummary } from '@/shared/progress/summaries';
import type { Achievement } from '@/shared/progress/achievements';
import type { Visit } from '@/shared/progress/activity';
import { PlatformGlyph } from '@/shared/icons/Logo';
import { timeAgo } from '@/shared/utilities/format';
import { ProgressBar } from './Progress';

/**
 * The pieces of "My learning" shared by the home page, the learning dashboard
 * and the profile.
 */

/** The summaries of the given sites (all sites when none are given), in site order. */
const summaryList = (summaries: AcademySummaries, platforms?: PlatformId[]): PlatformSummary[] => (
  PLATFORMS
    .filter((platform) => !platforms || platforms.includes(platform.id))
    .map((platform) => summaries[platform.id])
);

interface SummaryProps {
  summaries: AcademySummaries;
  /** Limit to these sites — typically the ones the learner is signed in to. */
  platforms?: PlatformId[];
}

/** One course's line in a progress list: its own name, its own figures. */
export interface CourseProgress {
  key: string;
  title: string;
  site: PlatformId;
  href: string;
  percent: number | null;
  label: string;
}

/**
 * Progress course by course.
 *
 * Not by learning area: a learner holding the technology courses has six of
 * them, each with its own curriculum and its own percentage, and one merged
 * "Programming" bar would say nothing about any of them.
 */
export function CourseProgressRows({ courses }: { courses: CourseProgress[] }) {
  if (courses.length === 0) return <p className="os-hint">No courses yet.</p>;
  return (
    <div>
      {courses.map((course) => (
        <div key={course.key} className="os-progress-row" data-platform={course.site}>
          <div className="os-progress-row__head">
            <Link to={course.href} className="os-progress-row__name">
              <span style={{ color: 'var(--platform-accent)' }}>
                <PlatformGlyph platform={course.site} size={20} />
              </span>
              {course.title}
            </Link>
            <span className="os-progress-row__value">
              {course.percent === null ? '…' : `${course.percent}%`}
            </span>
          </div>
          <ProgressBar value={course.percent ?? 0} label={`${course.title} progress`} />
          <span className="os-progress-row__meta">{course.label}</span>
        </div>
      ))}
    </div>
  );
}

export function ContinueList({ summaries, platforms }: SummaryProps) {
  const items = summaryList(summaries, platforms)
    .map((summary) => {
      const platform = PLATFORM_BY_ID[summary.platform];
      if (summary.continueTo) {
        return {
          key: summary.platform,
          platform: summary.platform,
          title: summary.continueTo.title,
          href: summary.continueTo.href,
          meta: `${courseNameOfPath(summary.continueTo.href, summary.platform)} · ${timeAgo(summary.continueTo.at)}`,
          at: summary.continueTo.at,
        };
      }
      return {
        key: summary.platform,
        platform: summary.platform,
        title: `Start ${courseNameOfPath(summary.next?.href ?? platform.path, summary.platform)}`,
        href: summary.next?.href ?? platform.path,
        meta: platform.tagline,
        at: 0,
      };
    })
    .sort((a, b) => b.at - a.at);

  return (
    <div className="os-list">
      {items.map((item) => (
        <Link key={item.key} to={item.href} className="os-list-item" data-platform={item.platform}>
          <span className="os-list-item__icon" aria-hidden>
            {item.at ? <PlatformGlyph platform={item.platform} size={19} /> : <Compass size={18} />}
          </span>
          <span className="os-list-item__body">
            <span className="os-list-item__title block">{item.title}</span>
            <span className="os-list-item__meta">{item.meta}</span>
          </span>
          <ArrowRight size={16} aria-hidden style={{ color: 'var(--os-text-muted)' }} />
        </Link>
      ))}
    </div>
  );
}

export function RecommendedList({ summaries, platforms }: SummaryProps) {
  const items = summaryList(summaries, platforms).filter((summary) => summary.next);
  if (items.length === 0) {
    return <p className="os-hint">Everything available is complete. Remarkable work.</p>;
  }
  return (
    <div className="os-list">
      {items.map((summary) => (
        <Link key={summary.platform} to={summary.next!.href} className="os-list-item" data-platform={summary.platform}>
          <span className="os-list-item__icon" aria-hidden>
            <PlatformGlyph platform={summary.platform} size={19} />
          </span>
          <span className="os-list-item__body">
            <span className="os-list-item__title block" dir="auto">{summary.next!.title}</span>
            <span className="os-list-item__meta">
              {courseNameOfPath(summary.next!.href, summary.platform)} · {summary.next!.hint}
            </span>
          </span>
          <ArrowRight size={16} aria-hidden style={{ color: 'var(--os-text-muted)' }} />
        </Link>
      ))}
    </div>
  );
}

export function ActivityFeed({ visits, limit = 8, platforms }: {
  visits: Visit[];
  limit?: number;
  platforms?: PlatformId[];
}) {
  const shown = visits
    .filter((visit) => visit.area in PLATFORM_BY_ID)
    .filter((visit) => !platforms || platforms.includes(visit.area as PlatformId))
    .slice(0, limit);
  if (shown.length === 0) {
    return <p className="os-hint">Your recent lessons and practice will appear here.</p>;
  }
  return (
    <div className="os-list">
      {shown.map((visit) => (
        <Link
          key={`${visit.path}-${visit.at}`}
          to={visit.path}
          className="os-list-item"
          data-platform={visit.area}
        >
          <span className="os-list-item__icon" aria-hidden>
            <PlatformGlyph platform={visit.area as PlatformId} size={18} />
          </span>
          <span className="os-list-item__body">
            <span className="os-list-item__title block" dir="auto">{visit.title}</span>
            <span className="os-list-item__meta">
              <Clock size={11} className="mr-1 inline" aria-hidden />
              {courseNameOfPath(visit.path, visit.area as PlatformId)} · {timeAgo(visit.at)}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export function AchievementGrid({ achievements }: { achievements: Achievement[] }) {
  return (
    <div className="os-achievement-grid">
      {achievements.map((achievement) => (
        <div
          key={achievement.id}
          className="os-achievement"
          data-earned={achievement.earned ? 'true' : 'false'}
          data-platform={achievement.platform === 'academy' ? 'home' : achievement.platform}
        >
          <span className="os-achievement__icon" aria-hidden>{achievement.icon}</span>
          <span className="min-w-0">
            <span className="os-achievement__title block">{achievement.title}</span>
            <span className="os-achievement__meta block">
              {achievement.earned ? 'Earned' : 'Locked'} · {achievement.description}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

export function StreakCard({ days }: { days: number }) {
  return (
    <div className="flex items-center gap-4">
      <span
        className="os-achievement__icon"
        style={{ width: 56, height: 56, fontSize: '1.6rem', color: 'var(--os-warning)' }}
        aria-hidden
      >
        <Flame size={28} />
      </span>
      <div>
        <p className="os-stat-card__label">Learning streak</p>
        <p className="os-stat-card__value">
          {days} <span className="text-base font-semibold" style={{ color: 'var(--os-text-muted)' }}>day{days === 1 ? '' : 's'}</span>
        </p>
        <p className="os-stat-card__sub">Consecutive days of study in any course.</p>
      </div>
    </div>
  );
}
