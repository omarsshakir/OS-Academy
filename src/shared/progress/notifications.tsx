import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { KeyRound, Repeat, RefreshCcw, ServerOff } from 'lucide-react';
import { useAccounts } from '@/shared/auth/AuthProvider';
import { PLATFORMS, PLATFORM_BY_ID, type AreaId } from '@/shared/platforms';
import { readJson } from '@/shared/utilities/storage';
import { useStorageVersion } from './useStorageVersion';
import { useProgressSync } from './sync';

export interface AcademyNotification {
  id: string;
  platform?: AreaId;
  icon: ReactNode;
  title: string;
  detail: string;
  to?: string;
}

/**
 * Notifications the academy can honestly raise: things that need the
 * learner's attention right now, derived from real state — never marketing.
 * Each learning area's session raises its own.
 */
export function useNotifications(): AcademyNotification[] {
  const accounts = useAccounts();
  const { conflicts } = useProgressSync();
  const version = useStorageVersion(
    (key) => key === 'turkishpath:v1:progress' || key === 'englishpath:v1:progress',
  );
  const [minute, setMinute] = useState(0);

  // Reviews fall due with time, not only when progress changes.
  useEffect(() => {
    const id = window.setInterval(() => setMinute((m) => m + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return useMemo(() => {
    void version;
    void minute;
    const items: AcademyNotification[] = [];

    if (PLATFORMS.some((platform) => accounts[platform.id].status === 'offline')) {
      items.push({
        id: 'offline',
        icon: <ServerOff size={17} />,
        title: 'Server offline',
        detail: 'Signing in to the sites and saving progress to your accounts are paused until the backend is started.',
      });
    }

    for (const platform of PLATFORMS) {
      const account = accounts[platform.id];
      if (account.status === 'authenticated' && account.user?.must_change_password) {
        items.push({
          id: `password-${platform.id}`,
          platform: platform.id,
          icon: <KeyRound size={17} />,
          title: `Choose a new ${platform.brand} password`,
          detail: 'Your administrator asked you to change your password.',
          to: `/settings#account-${platform.id}`,
        });
      }
    }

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

    if (accounts.turkish.status === 'authenticated') {
      const reviews = readJson<{ reviews?: Record<string, { due: string }> }>('turkishpath:v1:progress', {}).reviews ?? {};
      const now = Date.now();
      const due = Object.values(reviews).filter((card) => new Date(card.due).getTime() <= now).length;
      if (due > 0) {
        items.push({
          id: 'turkish-reviews',
          platform: 'turkish',
          icon: <Repeat size={17} />,
          title: `${due} Turkish review${due === 1 ? '' : 's'} due`,
          detail: 'Spaced repetition works best when reviews are done on time.',
          to: '/turkish/review',
        });
      }
    }

    if (accounts.english.status === 'authenticated') {
      const cards = readJson<{ cards?: Record<string, { due: string }> }>('englishpath:v1:progress', {}).cards ?? {};
      const now = Date.now();
      const due = Object.values(cards).filter((card) => new Date(card.due).getTime() <= now).length;
      if (due > 0) {
        items.push({
          id: 'english-reviews',
          platform: 'english',
          icon: <Repeat size={17} />,
          title: `${due} English review${due === 1 ? '' : 's'} due`,
          detail: 'Spaced repetition works best when reviews are done on time.',
          to: '/english/review',
        });
      }
    }

    return items;
  }, [accounts, conflicts, version, minute]);
}
