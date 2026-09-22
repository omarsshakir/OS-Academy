import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode,
} from 'react';
import { useAccounts, type SiteAuth } from '@/shared/auth/AuthProvider';
import { ApiError } from '@/shared/auth/api';
import { Modal } from '@/shared/components/Modal';
import { PLATFORM_BY_ID, type PlatformId } from '@/shared/platforms';
import { OS_PREFIX, readJson, readRaw, removeKey, writeJson, writeRaw } from '@/shared/utilities/storage';
import { timeAgo } from '@/shared/utilities/format';
import { clearActivity } from './activity';
import { isProgressKey, platformOfKey, progressKeysOf } from './platformStorage';
import { STORAGE_CHANGE_EVENT, withSilentStorage, type StorageChangeDetail } from './storageEvents';

/**
 * Progress sync: each learning area's progress, mirrored to the account.
 *
 * Each site keeps working exactly as it did — reading and writing its own
 * localStorage keys. While the learner is signed in, each site's keys are
 * mirrored to its own record on the account (/api/{site}/progress). The
 * sites sync independently, one record per site, and the server accepts
 * only a site's own keys into its record — so technology progress can never
 * reach the Turkish record, locally or on the server.
 *
 * The rules are conservative, because progress is precious:
 *
 *   - only this device changed           -> upload
 *   - only the account changed           -> download (fast-forward)
 *   - both changed, or first sign-in on a
 *     device that already has progress   -> ask the learner; nothing is
 *                                             discarded without a choice, and
 *                                             "use my account" keeps a backup
 *
 * A device's own write is never mistaken for another device's. Progress is
 * uploaded when a page is hidden, which includes leaving it: that write can
 * reach the server after the page is gone, so the page never learns the new
 * revision. Each upload is remembered before it is sent, and the next page
 * recognises the account's newest revision as its own when it is exactly
 * that upload.
 */

export const PROGRESS_APPLIED_EVENT = 'os-academy:progress-applied';

interface ServerRecord {
  platform: PlatformId;
  revision: number;
  /** Null when the account has nothing saved yet. */
  updated_at: string | null;
  data: Record<string, string>;
}

interface SyncMeta {
  revision: number;
  hash: string;
  at: number;
}

/** An upload on its way: the revision it was based on and what it carried. */
interface PendingWrite {
  base: number;
  hash: string;
}

export interface SyncConflict {
  platform: PlatformId;
  server: ServerRecord;
}

export type SyncPhase = 'disabled' | 'idle' | 'syncing' | 'error';

export interface PlatformSyncState {
  phase: SyncPhase;
  lastSyncedAt: number | null;
  error: string | null;
}

interface SyncValue {
  sites: Record<PlatformId, PlatformSyncState>;
  conflicts: SyncConflict[];
  syncNow: (platform: PlatformId) => Promise<void>;
  /** Clears a site's progress on this device and, when signed in to it, in its account. */
  resetPlatform: (platform: PlatformId) => Promise<void>;
}

const DISABLED: PlatformSyncState = { phase: 'disabled', lastSyncedAt: null, error: null };

const SyncContext = createContext<SyncValue>({
  sites: { programming: DISABLED, turkish: DISABLED, kurdish: DISABLED, english: DISABLED },
  conflicts: [],
  syncNow: async () => undefined,
  resetPlatform: async () => undefined,
});

export const useProgressSync = () => useContext(SyncContext);

const PUSH_DELAY_MS = 4000;
const PULL_INTERVAL_MS = 5 * 60_000;

/* ------------------------------------------------------------------------ */

function snapshot(platform: PlatformId): Record<string, string> {
  const data: Record<string, string> = {};
  for (const key of progressKeysOf(platform).sort()) {
    const value = readRaw(key);
    if (value !== null) data[key] = value;
  }
  return data;
}

/** FNV-1a over the sorted entries: cheap, stable, and plenty to detect change. */
function hashOf(data: Record<string, string>): string {
  let hash = 0x811c9dc5;
  for (const key of Object.keys(data).sort()) {
    const chunk = `${key} ${data[key]}`;
    for (let i = 0; i < chunk.length; i += 1) {
      hash ^= chunk.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193) >>> 0;
    }
  }
  return hash.toString(16).padStart(8, '0');
}

const metaKey = (userId: number, platform: PlatformId) => `${OS_PREFIX}sync:${userId}:${platform}`;
const readMeta = (userId: number, platform: PlatformId) => readJson<SyncMeta | null>(metaKey(userId, platform), null);
const writeMeta = (userId: number, platform: PlatformId, revision: number, hash: string) => (
  writeJson(metaKey(userId, platform), { revision, hash, at: Date.now() } satisfies SyncMeta)
);

const pendingKey = (userId: number, platform: PlatformId) => `${OS_PREFIX}sync-pending:${userId}:${platform}`;
const readPending = (userId: number, platform: PlatformId) => (
  readJson<PendingWrite | null>(pendingKey(userId, platform), null)
);

/** True when the account's record is exactly this device's unanswered upload. */
const isOwnWrite = (pending: PendingWrite | null, server: ServerRecord) => Boolean(
  pending && server.revision === pending.base + 1 && hashOf(server.data) === pending.hash,
);

function applyServerData(platform: PlatformId, data: Record<string, string>) {
  withSilentStorage(() => {
    for (const key of progressKeysOf(platform)) removeKey(key);
    for (const [key, value] of Object.entries(data)) {
      // Defence in depth: never let a record write outside its own site.
      if (platformOfKey(key) === platform && isProgressKey(key)) writeRaw(key, value);
    }
  });
  window.dispatchEvent(new CustomEvent(PROGRESS_APPLIED_EVENT, { detail: { platform } }));
}

/* ------------------------------------------------------------------------ */

interface PlatformSync {
  state: PlatformSyncState;
  conflict: SyncConflict | null;
  syncNow: () => Promise<void>;
  reset: () => Promise<void>;
  resolve: (choice: 'device' | 'account') => Promise<void>;
}

function usePlatformSync(account: SiteAuth): PlatformSync {
  const { site: platform, client } = account;
  // One session reaches every site, so being signed in is not enough: a course
  // the account does not hold has nothing to mirror, and asking after it on
  // every page load would be four requests where one is due. Access returning
  // (a grant restored) starts the sync again, and finds the progress waiting.
  const holdsCourse = account.status === 'authenticated' && account.user?.has_course_access === true;
  const userId = holdsCourse ? account.user?.id ?? null : null;
  const endpoint = `/api/${platform}/progress`;

  const [phase, setPhase] = useState<SyncPhase>('disabled');
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [conflict, setConflict] = useState<SyncConflict | null>(null);

  const dirty = useRef(false);
  const timer = useRef<number>();
  const running = useRef(false);

  const push = useCallback(async (uid: number, baseRevision: number | null) => {
    const data = snapshot(platform);
    const hash = hashOf(data);
    // An earlier upload whose answer this device never saw (see the note at the top).
    const previous = readPending(uid, platform);
    const send = (base: number | null) => {
      writeJson(pendingKey(uid, platform), { base: base ?? 0, hash } satisfies PendingWrite);
      return client.request<{ revision: number }>(endpoint, {
        method: 'PUT',
        body: { data, base_revision: base },
      });
    };
    const conflictWith = async () => {
      removeKey(pendingKey(uid, platform));
      setConflict({ platform, server: await client.request<ServerRecord>(endpoint) });
    };

    let saved: { revision: number };
    try {
      saved = await send(baseRevision);
    } catch (err) {
      if (!(err instanceof ApiError && err.status === 409)) throw err;
      const server = await client.request<ServerRecord>(endpoint);
      if (!isOwnWrite(previous, server)) {
        removeKey(pendingKey(uid, platform));
        setConflict({ platform, server });
        return;
      }
      // The newer revision was this device's own: upload again on top of it.
      try {
        saved = await send(server.revision);
      } catch (again) {
        if (again instanceof ApiError && again.status === 409) {
          await conflictWith();
          return;
        }
        throw again;
      }
    }
    writeMeta(uid, platform, saved.revision, hash);
    removeKey(pendingKey(uid, platform));
  }, [client, endpoint, platform]);

  const reconcile = useCallback(async (uid: number, server: ServerRecord) => {
    const local = snapshot(platform);
    const localHash = hashOf(local);
    const localEmpty = Object.keys(local).length === 0;
    // The account's newest revision may be this device's own upload, sent as
    // the previous page closed: then it is simply what this device last synced.
    const pending = readPending(uid, platform);
    removeKey(pendingKey(uid, platform));
    if (pending && isOwnWrite(pending, server)) writeMeta(uid, platform, server.revision, pending.hash);
    const meta = readMeta(uid, platform);

    if (server.revision === 0) {
      if (!localEmpty) await push(uid, meta?.revision ?? null);
      else writeMeta(uid, platform, 0, localHash);
      return;
    }

    const serverHash = hashOf(server.data);
    if (serverHash === localHash) {
      writeMeta(uid, platform, server.revision, localHash);
      return;
    }

    if (!meta) {
      if (localEmpty) {
        applyServerData(platform, server.data);
        writeMeta(uid, platform, server.revision, serverHash);
      } else {
        setConflict({ platform, server });
      }
      return;
    }

    const localChanged = localHash !== meta.hash;
    const serverChanged = server.revision !== meta.revision;
    if (serverChanged && !localChanged) {
      applyServerData(platform, server.data);
      writeMeta(uid, platform, server.revision, serverHash);
    } else if (localChanged && !serverChanged) {
      await push(uid, meta.revision);
    } else {
      setConflict({ platform, server });
    }
  }, [platform, push]);

  /** Runs one sync step at a time and records its outcome. */
  const run = useCallback(async (work: (uid: number) => Promise<void>) => {
    if (userId === null || running.current) return;
    running.current = true;
    setPhase('syncing');
    try {
      await work(userId);
      setError(null);
      setLastSyncedAt(Date.now());
      setPhase('idle');
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'Progress could not be synced.');
      setPhase('error');
    } finally {
      running.current = false;
    }
  }, [userId]);

  const fullSync = useCallback(() => run(async (uid) => {
    dirty.current = false;
    await reconcile(uid, await client.request<ServerRecord>(endpoint));
  }), [run, reconcile, client, endpoint]);

  const flush = useCallback(async () => {
    if (!dirty.current || conflict) return;
    await run(async (uid) => {
      dirty.current = false;
      try {
        const meta = readMeta(uid, platform);
        if (!meta) await reconcile(uid, await client.request<ServerRecord>(endpoint));
        else if (hashOf(snapshot(platform)) !== meta.hash) await push(uid, meta.revision);
      } catch (err) {
        dirty.current = true;
        throw err;
      }
    });
  }, [run, conflict, platform, reconcile, client, endpoint, push]);

  // Signing in (or a restored session) triggers a full sync; signing out stops it.
  useEffect(() => {
    if (userId === null) {
      setPhase('disabled');
      setConflict(null);
      return undefined;
    }
    void fullSync();
    const id = window.setInterval(() => void fullSync(), PULL_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [userId, fullSync]);

  // Local progress changes are uploaded shortly after they settle.
  useEffect(() => {
    if (userId === null) return undefined;
    const onChange = (event: Event) => {
      const { key } = (event as CustomEvent<StorageChangeDetail>).detail;
      if (!key || !isProgressKey(key) || platformOfKey(key) !== platform) return;
      dirty.current = true;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => void flush(), PUSH_DELAY_MS);
    };
    const onHide = () => {
      if (document.visibilityState === 'hidden') void flush();
    };
    window.addEventListener(STORAGE_CHANGE_EVENT, onChange);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      window.removeEventListener(STORAGE_CHANGE_EVENT, onChange);
      document.removeEventListener('visibilitychange', onHide);
      window.clearTimeout(timer.current);
    };
  }, [userId, platform, flush]);

  const resolve = useCallback(async (choice: 'device' | 'account') => {
    if (userId === null || !conflict) return;
    const { server } = conflict;
    setConflict(null);
    try {
      if (choice === 'device') {
        await push(userId, server.revision);
      } else {
        writeJson(`${OS_PREFIX}backup:${platform}`, { at: Date.now(), data: snapshot(platform) });
        applyServerData(platform, server.data);
        writeMeta(userId, platform, server.revision, hashOf(server.data));
      }
      setLastSyncedAt(Date.now());
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'Progress could not be synced.');
      setPhase('error');
    }
  }, [userId, conflict, platform, push]);

  const reset = useCallback(async () => {
    withSilentStorage(() => {
      for (const key of progressKeysOf(platform)) removeKey(key);
    });
    clearActivity(platform);
    if (userId !== null) {
      await client.request(endpoint, { method: 'DELETE' });
      writeMeta(userId, platform, 0, hashOf({}));
      setConflict(null);
    }
    window.dispatchEvent(new CustomEvent(PROGRESS_APPLIED_EVENT, { detail: { platform } }));
  }, [userId, platform, client, endpoint]);

  return useMemo<PlatformSync>(() => ({
    state: { phase, lastSyncedAt, error },
    conflict,
    syncNow: fullSync,
    reset,
    resolve,
  }), [phase, lastSyncedAt, error, conflict, fullSync, reset, resolve]);
}

/* ------------------------------------------------------------------------ */

export function ProgressSyncProvider({ children }: { children: ReactNode }) {
  const accounts = useAccounts();
  const programming = usePlatformSync(accounts.programming);
  const turkish = usePlatformSync(accounts.turkish);
  const kurdish = usePlatformSync(accounts.kurdish);
  const english = usePlatformSync(accounts.english);

  const value = useMemo<SyncValue>(() => {
    const syncs = { programming, turkish, kurdish, english };
    return {
      sites: {
        programming: programming.state,
        turkish: turkish.state,
        kurdish: kurdish.state,
        english: english.state,
      },
      conflicts: [programming.conflict, turkish.conflict, kurdish.conflict, english.conflict]
        .filter((conflict): conflict is SyncConflict => conflict !== null),
      syncNow: (platform) => syncs[platform].syncNow(),
      resetPlatform: (platform) => syncs[platform].reset(),
    };
  }, [programming, turkish, kurdish, english]);

  const pending = [programming, turkish, kurdish, english].find((sync) => sync.conflict !== null);
  const conflict = pending?.conflict;

  return (
    <SyncContext.Provider value={value}>
      {children}
      {pending && conflict && (
        <Modal
          open
          dismissible={false}
          title={`Choose which ${PLATFORM_BY_ID[conflict.platform].brand} progress to keep`}
          onClose={() => undefined}
          actions={(
            <>
              <button type="button" className="os-btn os-btn--outline" onClick={() => void pending.resolve('account')}>
                Use my account&apos;s progress
              </button>
              <button type="button" className="os-btn os-btn--primary" onClick={() => void pending.resolve('device')}>
                Keep this device&apos;s progress
              </button>
            </>
          )}
        >
          <p>
            This device has {PLATFORM_BY_ID[conflict.platform].brand} progress that is different from the
            progress saved in your {PLATFORM_BY_ID[conflict.platform].brand} account
            {conflict.server.updated_at ? ` (last saved ${timeAgo(conflict.server.updated_at)})` : ' (which is currently empty)'}.
          </p>
          <p className="mt-3">
            Keeping this device&apos;s progress replaces the copy in your account. Using your
            account&apos;s progress replaces this device&apos;s copy — a backup of it is kept on this
            device. Your other sites are not affected either way.
          </p>
        </Modal>
      )}
    </SyncContext.Provider>
  );
}
