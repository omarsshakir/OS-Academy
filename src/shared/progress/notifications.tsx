import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { KeyRound, Repeat, RefreshCcw, ServerOff } from 'lucide-react';
import { useAccounts } from '@/shared/auth/AuthProvider';
import { PLATFORMS, PLATFORM_BY_ID, type AreaId } from '@/shared/platforms';
import { readJson, writeJson } from '@/shared/utilities/storage';
import { useStorageVersion } from './useStorageVersion';
import { useProgressSync } from './sync';

/**
 * The academy's notifications: things that need the learner's attention now,
 * derived from real state — never marketing.
 *
 * TWO SCOPES, AND THE DIFFERENCE MATTERS
 *
 * A notification belongs either to the ACCOUNT or to a COURSE.
 *
 *   account   Something true of the person, wherever they are in the academy:
 *             the server is down, an administrator requires a new password.
 *             One account, one notification. It carries no `platform`.
 *   course    Something true of one course: its progress needs a decision,
 *             its reviews are due. It carries that course's `platform`.
 *
 * This is the distinction the old code missed. It looped over PLATFORMS and
 * raised a password notification for each one whose session was signed in —
 * but since accounts became academy-wide (migration 0005) all four entries of
 * that map are the SAME account, so one administrator's request produced four
 * identical notifications: "Choose a new OS Academy Technology password",
 * "... OS Academy Turkish password", and so on. Account-level facts are now
 * gathered per distinct signed-in identity instead, which is one notification
 * for an academy account and still one each for the few unmerged per-site
 * accounts migration 0005 had to leave behind.
 *
 * READ STATE
 *
 * These notifications are derived from live state rather than stored as
 * events, so "read" cannot mean "deleted": the condition is still true, and
 * hiding it would be hiding the thing the learner has to act on. Read means
 * seen — it stops counting toward the badge while the item stays in the list
 * until the condition itself clears.
 *
 * Read state is persisted per account (see STORE), so a reload does not make
 * a seen notification unread again. It is keyed by a signature rather than by
 * id alone, so a notification whose substance changes — three reviews due
 * becoming nine — is new information and counts as unread again, while one
 * that merely re-derives unchanged stays read.
 *
 * It lives in this browser. That is the right weight for "have I looked at
 * this yet", and it keeps the fix inside the existing architecture: no new
 * table, no new API and no per-course notification records.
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

/** Read state belongs to an account, so signing in as someone else starts clean. */
const accountKey = (ids: number[]) => (ids.length ? ids.join('-') : 'guest');

export interface NotificationCentre {
  items: AcademyNotification[];
  /** How many are unread — what the bell's badge counts. */
  unread: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
}

export function useNotifications(): NotificationCentre {
  const accounts = useAccounts();
  const { conflicts } = useProgressSync();
  const version = useStorageVersion(
    (key) => key === 'turkishpath:v1:progress' || key === 'englishpath:v1:progress',
  );
  const [minute, setMinute] = useState(0);
  const [seen, setSeen] = useState<Record<string, string>>({});

  // Reviews fall due with time, not only when progress changes.
  useEffect(() => {
    const id = window.setInterval(() => setMinute((m) => m + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);

  /**
   * The distinct accounts signed in, by id. An academy-wide account appears
   * under all four sites and must be counted once; the unmerged per-site
   * accounts from before 0005 are genuinely different people and are not
   * folded together.
   */
  const identities = useMemo(() => {
    const byId = new Map<number, { id: number; mustChangePassword: boolean }>();
    for (const platform of PLATFORMS) {
      const account = accounts[platform.id];
      if (account.status === 'authenticated' && account.user) {
        byId.set(account.user.id, {
          id: account.user.id,
          mustChangePassword: Boolean(account.user.must_change_password),
        });
      }
    }
    return [...byId.values()];
  }, [accounts]);

  const key = accountKey(identities.map((identity) => identity.id));

  // Load this account's read state, and follow it when the account changes.
  useEffect(() => {
    setSeen(readJson<ReadStore>(STORE, {})[key] ?? {});
  }, [key]);

  const derived = useMemo<Derived[]>(() => {
    void version;
    void minute;
    const items: Derived[] = [];

    /* ---- the account ---------------------------------------------------- */

    if (PLATFORMS.some((platform) => accounts[platform.id].status === 'offline')) {
      items.push({
        id: 'offline',
        icon: <ServerOff size={17} />,
        title: 'Server offline',
        detail: 'Signing in and saving progress to your account are paused until the backend is started.',
      });
    }

    // One OS Academy account, one password, one notification — whichever
    // course the learner happens to be reading when it is raised.
    for (const identity of identities) {
      if (!identity.mustChangePassword) continue;
      items.push({
        id: `password-${identity.id}`,
        signature: 'password',
        icon: <KeyRound size={17} />,
        title: 'Password update required',
        detail: 'Your administrator asked you to choose a new password for your OS Academy account.',
        to: '/settings#account',
      });
    }

    /* ---- one course ----------------------------------------------------- */

    for (const conflict of conflicts) {
      items.push({
        id: `sync-${conflict.platform}`,
        platform: conflict.platform,
        icon: <RefreshCcw size={17} />,
        title: 'Progress needs a decision',
        detail: `Your ${PLATFORM_BY_ID[conflict.platform].brand} progress differs between this device and your account.`,
        to: '/settings#sync',
      });
    }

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
      if (accounts[platform].status !== 'authenticated') continue;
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
  }, [accounts, conflicts, identities, version, minute]);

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
   * derived list is rebuilt whenever the auth context re-renders. If writing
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
    writeJson(STORE, { ...store, [key]: next });
  }, [key]);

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
