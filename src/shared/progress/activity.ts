import type { AreaId, PlatformId } from '@/shared/platforms';
import { dayKey } from '@/shared/utilities/format';
import { OS_PREFIX, readJson, writeJson } from '@/shared/utilities/storage';

/**
 * Academy-level learning activity: where the learner has been and on which
 * days they studied. This is what powers "Continue learning", the recent
 * activity feed and the cross-platform streak.
 *
 * It records facts only — a page opened, progress saved on a given day — and
 * never estimates anything.
 */

const VISITS_KEY = `${OS_PREFIX}activity`;
const DAYS_KEY = `${OS_PREFIX}active-days`;
const MAX_VISITS = 60;
const MAX_DAYS = 400;

export interface Visit {
  area: AreaId;
  path: string;
  title: string;
  at: number;
}

export type ActiveDays = Record<string, PlatformId[]>;

/**
 * Pages that no longer exist: the account, sign-in and administration pages
 * of the private platform. A browser that visited one keeps it in its
 * history, and "Continue learning" must not send anyone back there.
 */
const REMOVED_PAGE = /\/(?:login|logout|accounts|admin|exam-bank|profile|security|forgot-password|reset-password|verify-email)(?:[/?#]|$)/;

export function readVisits(): Visit[] {
  const visits = readJson<Visit[]>(VISITS_KEY, []);
  return Array.isArray(visits)
    ? visits.filter((visit) => typeof visit?.path === 'string' && !REMOVED_PAGE.test(visit.path))
    : [];
}

export function recordVisit(area: AreaId, path: string, title: string): void {
  if (!title) return;
  const visits = readVisits();
  const latest = visits[0];
  // Re-rendering the same page (or a refresh) is not a new visit.
  if (latest && latest.path === path && Date.now() - latest.at < 5 * 60_000) {
    if (latest.title !== title) {
      visits[0] = { ...latest, title };
      writeJson(VISITS_KEY, visits);
    }
    return;
  }
  const next = [{ area, path, title, at: Date.now() }, ...visits.filter((v) => v.path !== path)]
    .slice(0, MAX_VISITS);
  writeJson(VISITS_KEY, next);
}

/** The most recent page visited in a platform — the "continue" destination. */
export function lastVisit(platform: PlatformId): Visit | undefined {
  return readVisits().find((visit) => visit.area === platform);
}

export function readActiveDays(): ActiveDays {
  const days = readJson<ActiveDays>(DAYS_KEY, {});
  return days && typeof days === 'object' ? days : {};
}

/** Marks today as a study day for a platform. Called when its progress changes. */
export function recordActivity(platform: PlatformId): void {
  const days = readActiveDays();
  const today = dayKey();
  const platforms = days[today] ?? [];
  if (platforms.includes(platform)) return;
  days[today] = [...platforms, platform];
  const trimmed = Object.keys(days).sort().slice(-MAX_DAYS);
  writeJson(DAYS_KEY, Object.fromEntries(trimmed.map((key) => [key, days[key]])));
}

export function clearActivity(platform: PlatformId): void {
  writeJson(VISITS_KEY, readVisits().filter((visit) => visit.area !== platform));
  const days = readActiveDays();
  const next: ActiveDays = {};
  for (const [day, platforms] of Object.entries(days)) {
    const remaining = platforms.filter((p) => p !== platform);
    if (remaining.length) next[day] = remaining;
  }
  writeJson(DAYS_KEY, next);
}
