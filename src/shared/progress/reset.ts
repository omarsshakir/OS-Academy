import type { PlatformId } from '@/shared/platforms';
import { removeKey } from '@/shared/utilities/storage';
import { clearActivity } from './activity';
import { progressKeysOf } from './platformStorage';

/**
 * Clears one learning area's progress from this browser.
 *
 * Progress lives only in this browser, so this is the whole of it: there is
 * no account copy to delete. Device preferences (theme, panel width, the
 * translation language) are kept, and no other area's keys are touched.
 */
export function resetPlatformProgress(platform: PlatformId): void {
  for (const key of progressKeysOf(platform)) removeKey(key);
  // Derived from the progress just cleared; recomputed the next time it is needed.
  if (platform === 'turkish') removeKey('turkishpath:v1:os-summary');
  clearActivity(platform);
}
