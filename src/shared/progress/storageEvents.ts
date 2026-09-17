import { isActivityKey, platformOfKey } from './platformStorage';
import { recordActivity } from './activity';

/**
 * A single observer for every localStorage write in the academy.
 *
 * AIGoPath, TurkishPath and KurdishPath persist progress synchronously and in
 * their own ways. Wrapping Storage once lets the academy notice those writes —
 * to update the home page live, record learning activity and schedule a
 * progress sync — without editing each platform's persistence code.
 *
 * Writes from other tabs arrive as native `storage` events and are forwarded
 * through the same channel.
 */

export const STORAGE_CHANGE_EVENT = 'os-academy:storage';

export interface StorageChangeDetail {
  key: string | null;
  external: boolean;
}

let installed = false;
/** Writes made by the sync layer itself must not look like learner activity. */
let silent = 0;

export function withSilentStorage<T>(work: () => T): T {
  silent += 1;
  try {
    return work();
  } finally {
    silent -= 1;
  }
}

function emit(key: string | null, external: boolean) {
  if (!external && silent === 0 && key && isActivityKey(key)) {
    const platform = platformOfKey(key);
    if (platform) recordActivity(platform);
  }
  window.dispatchEvent(new CustomEvent<StorageChangeDetail>(STORAGE_CHANGE_EVENT, {
    detail: { key, external },
  }));
}

export function installStorageEvents(): void {
  if (installed || typeof window === 'undefined') return;
  installed = true;

  try {
    const proto = Storage.prototype;
    const setItem = proto.setItem;
    const removeItem = proto.removeItem;
    const clear = proto.clear;

    proto.setItem = function patchedSetItem(this: Storage, key: string, value: string) {
      const previous = this === window.localStorage ? this.getItem(key) : null;
      setItem.call(this, key, value);
      if (this === window.localStorage && previous !== value) emit(key, false);
    };

    proto.removeItem = function patchedRemoveItem(this: Storage, key: string) {
      const existed = this === window.localStorage && this.getItem(key) !== null;
      removeItem.call(this, key);
      if (existed) emit(key, false);
    };

    proto.clear = function patchedClear(this: Storage) {
      clear.call(this);
      if (this === window.localStorage) emit(null, false);
    };
  } catch {
    /* Storage is unavailable; the academy still works, it just cannot observe. */
  }

  window.addEventListener('storage', (event) => {
    if (event.storageArea === window.localStorage) emit(event.key, true);
  });
}
