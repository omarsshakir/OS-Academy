import type { PlatformId } from '@/shared/platforms';
import { allKeys } from '@/shared/utilities/storage';

/**
 * Where each platform keeps its data in localStorage.
 *
 * The three original sites already used disjoint namespaces, which is what
 * makes data isolation dependable: a key belongs to exactly one platform, so a
 * Programming lesson can never write Turkish or Kurdish progress, and a sync or
 * reset of one platform can never touch another's keys.
 */
interface PlatformStorage {
  prefixes: string[];
  /** Device or interface preferences that are not learning progress. */
  excluded: string[];
  /** Keys whose change means the learner actually did something. */
  activityKeys: string[];
}

export const PLATFORM_STORAGE: Record<PlatformId, PlatformStorage> = {
  programming: {
    prefixes: ['algopath-'],
    excluded: ['algopath-theme', 'algopath-lesson-width-v1', 'algopath-admin-view'],
    activityKeys: ['algopath-progress-v1', 'algopath-bugbounty-v1'],
  },
  turkish: {
    prefixes: ['turkishpath:v1:'],
    // os-summary is derived from the progress and recomputed on demand.
    excluded: ['turkishpath:v1:device-id', 'turkishpath:v1:os-summary'],
    activityKeys: ['turkishpath:v1:progress'],
  },
  english: {
    prefixes: ['englishpath:v1:'],
    excluded: ['englishpath:v1:settings'],
    activityKeys: ['englishpath:v1:progress'],
  },
  kurdish: {
    prefixes: ['skk:v1:'],
    excluded: ['skk:v1:theme'],
    activityKeys: ['skk:v1:exerciseStats', 'skk:v1:favoriteWordIds', 'skk:v1:difficultWordIds'],
  },
};

export const PLATFORM_IDS = Object.keys(PLATFORM_STORAGE) as PlatformId[];

/** The platform that owns a storage key, or null for academy-level keys. */
export function platformOfKey(key: string): PlatformId | null {
  for (const id of PLATFORM_IDS) {
    if (PLATFORM_STORAGE[id].prefixes.some((prefix) => key.startsWith(prefix))) return id;
  }
  return null;
}

/** True for keys that hold a platform's learning data (not device preferences). */
export function isProgressKey(key: string): boolean {
  const platform = platformOfKey(key);
  return platform !== null && !PLATFORM_STORAGE[platform].excluded.includes(key);
}

export function isActivityKey(key: string): boolean {
  const platform = platformOfKey(key);
  return platform !== null && PLATFORM_STORAGE[platform].activityKeys.includes(key);
}

/** Every progress key currently stored for a platform. */
export function progressKeysOf(platform: PlatformId): string[] {
  return allKeys().filter((key) => platformOfKey(key) === platform && isProgressKey(key));
}
