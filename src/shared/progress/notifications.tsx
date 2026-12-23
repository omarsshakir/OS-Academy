import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Repeat } from 'lucide-react';
import type { AreaId } from '@/shared/platforms';
import { readJson, writeJson } from '@/shared/utilities/storage';
import { useStorageVersion } from './useStorageVersion';

/**
 * The academy's notifications: things that need the learner's attention now,
 * derived from real state in this browser — never marketing.
 *
 * There are no accounts, so every notification belongs to a course: today,
 * the spaced-repetition reviews that have fallen due in Turkish and English.
 *
 * READ STATE
 *
 * These notifications are derived from live state rather than stored as
 * events, so "read" cannot mean "deleted": the condition is still true, and
 * hiding it would be hiding the thing the learner has to act on. Read means
 * seen — it stops counting toward the badge while the item stays in the list
 * until the condition itself clears.
 *
 * Read state is persisted in this browser (see STORE), so a reload does not
 * make a seen notification unread again. It is keyed by a signature rather than by
 * id alone, so a notification whose substance changes — three reviews due
 * becoming nine — is new information and counts as unread again, while one
 * that merely re-derives unchanged stays read.
 *
 * It lives in this browser, like the progress it is derived from.
 */

export interface AcademyNotification {
  id: string;
  /** Set only on a notification that genuinely belongs to one course. */
  platform?: AreaId;
  icon: ReactNode;
  title: string;
  detail: string;
  to?: string;
  /** True once this exact notification has been seen. */
  read: boolean;
}

/** A notification before its read state is resolved. */
interface Derived extends Omit<AcademyNotification, 'read'> {
  /**
   * What makes this notification *this* one. Defaults to the id; a
   * notification whose substance can change includes that substance, so a
   * changed fact is unread again.
   */
  signature?: string;
}

const STORE = 'os-academy:notifications:read';

type ReadStore = Record<string, Record<string, string>>;

/** The store keeps one entry per reader; a browser is one reader. */
const READER = 'guest';

export interface NotificationCentre {
  items: AcademyNotification[];
  /** How many are unread — what the bell's badge counts. */
  unread: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
}

export function useNotifications(): NotificationCentre {
  const version = useStorageVersion(
    (key) => key === 'turkishpath:v1:progress' || key === 'englishpath:v1:progress',
  );
  const [minute, setMinute] = useState(0);
  const [seen, setSeen] = useState<Record<string, string>>(
    () => readJson<ReadStore>(STORE, {})[READER] ?? {},
  );

  // Reviews fall due with time, not only when progress changes.
  useEffect(() => {
    const id = window.setInterval(() => setMinute((m) => m + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const derived = useMemo<Derived[]>(() => {
    void version;
    void minute;
    const items: Derived[] = [];

    const reviewsDue = (storageKey: string, field: 'reviews' | 'cards') => {
      const saved = readJson<Record<string, Record<string, { due: string }>>>(storageKey, {});
      const cards = saved[field] ?? {};
      const now = Date.now();
      return Object.values(cards).filter((card) => new Date(card.due).getTime() <= now).length;
    };

    for (const [platform, storageKey, field, label, to] of [
      ['turkish', 'turkishpath:v1:progress', 'reviews', 'Turkish', '/turkish/review'],
      ['english', 'englishpath:v1:progress', 'cards', 'English', '/english/review'],
    ] as const) {
      const due = reviewsDue(storageKey, field);
      if (due === 0) continue;
      items.push({
        id: `${platform}-reviews`,
        // More reviews falling due is new information, so it is unread again.
        signature: `${platform}-reviews:${due}`,
        platform,
        icon: <Repeat size={17} />,
        title: `${due} ${label} review${due === 1 ? '' : 's'} due`,
        detail: 'Spaced repetition works best when reviews are done on time.',
        to,
      });
    }

    return items;
  }, [version, minute]);

  const items = useMemo(
    () => derived.map(({ signature, ...item }) => ({
      ...item,
      read: seen[item.id] === (signature ?? item.id),
    })),
    [derived, seen],
  );

  /**
   * The latest read state, readable without making the writers depend on it.
   *
   * markAllRead is called from an effect while the menu is open, and the
   * derived list is rebuilt whenever progress changes or a minute passes. If writing
   * always set state, that effect would fire again on every rebuild and the
   * open menu would re-render without end. Writing only when something
   * actually changed makes a repeated call free.
   */
  const seenRef = useRef(seen);
  seenRef.current = seen;

  const write = useCallback((next: Record<string, string>) => {
    const current = seenRef.current;
    const unchanged = Object.keys(next).length === Object.keys(current).length
      && Object.entries(next).every(([id, signature]) => current[id] === signature);
    if (unchanged) return;
    seenRef.current = next;
    setSeen(next);
    const store = readJson<ReadStore>(STORE, {});
    writeJson(STORE, { ...store, [READER]: next });
  }, []);

  const markRead = useCallback((id: string) => {
    const entry = derived.find((item) => item.id === id);
    if (!entry) return;
    write({ ...seenRef.current, [id]: entry.signature ?? entry.id });
  }, [derived, write]);

  const markAllRead = useCallback(() => {
    const next: Record<string, string> = {};
    for (const entry of derived) next[entry.id] = entry.signature ?? entry.id;
    write(next);
  }, [derived, write]);

  return {
    items,
    unread: items.filter((item) => !item.read).length,
    markRead,
    markAllRead,
  };
}
