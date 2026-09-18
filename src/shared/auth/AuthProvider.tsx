import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from 'react';
import {
  ApiError, SITE_CLIENTS, isGlobalAccount, serverIsUp,
  type AccountUser, type RegisterPayload, type SiteClient, type SiteId, type VerificationEmailState,
} from './api';

/**
 * Site accounts.
 *
 * AIGoPath, TurkishPath and KurdishPath each have their own learner accounts,
 * sign-in page and session, and each requires signing in. The academy tracks
 * the three sessions side by side: a browser can be signed in to any
 * combination of sites, and one learner signing in to or out of a site never
 * touches the others.
 *
 * An administrator is academy-wide: one account whose single session shows as
 * signed in on all three sites at once (the clients share it — see api.ts),
 * and signing out anywhere ends it everywhere.
 *
 *   loading        the first session check is running
 *   authenticated  signed in to this site
 *   anonymous      the server is up and there is no session for this site
 *   offline        the server cannot be reached — shown as such, never as a bad password
 *
 * The first check only asks the server when this browser has signed in to the
 * site before (see api.ts). `restoreTried` says whether the site's refresh
 * cookie has actually been tried; a site's pages call `recheck` first when it
 * has not, so a session is never mistaken for none.
 */

export type AuthStatus = 'loading' | 'authenticated' | 'anonymous' | 'offline';

export interface SiteAuth {
  site: SiteId;
  client: SiteClient;
  status: AuthStatus;
  user: AccountUser | null;
  isAdmin: boolean;
  /** True when this session is an administrator's: one account, every site. */
  isGlobal: boolean;
  /** True once this site's refresh cookie has been tried during this page's life. */
  restoreTried: boolean;
  login: (email: string, password: string) => Promise<AccountUser>;
  /** Creates a learner account on this site and signs it in. */
  register: (payload: RegisterPayload) => Promise<{ user: AccountUser; verification: VerificationEmailState }>;
  logout: () => Promise<void>;
  /** Re-reads the account from the server: its verification and course access. */
  reloadUser: () => Promise<AccountUser | null>;
  /** Tries the site's refresh cookie and re-checks the server, e.g. after the backend was started. */
  recheck: () => Promise<void>;
  /** Changes the password. The server ends every session of the account, so the caller should sign in again. */
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
}

export type SiteAccounts = Record<SiteId, SiteAuth>;

const AuthContext = createContext<SiteAccounts | null>(null);

const SESSION_CHECK_MS = 60_000;

const sameUser = (a: AccountUser | null, b: AccountUser | null) => (
  a?.id === b?.id
  && a?.role === b?.role
  && a?.full_name === b?.full_name
  && a?.email === b?.email
  && a?.must_change_password === b?.must_change_password
  && a?.email_verified_at === b?.email_verified_at
  && a?.has_course_access === b?.has_course_access
);

function useSiteSession(site: SiteId): SiteAuth {
  const client = SITE_CLIENTS[site];
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [user, setUser] = useState<AccountUser | null>(null);
  const [restoreTried, setRestoreTried] = useState(false);

  const adopt = useCallback((next: AccountUser | null, nextStatus: AuthStatus) => {
    setUser((current) => (sameUser(current, next) ? current : next));
    setStatus(nextStatus);
  }, []);

  const check = useCallback(async (force: boolean) => {
    const hinted = client.hasSessionHint();
    try {
      const restored = await client.ensureSession({ force });
      if (restored) {
        adopt(restored, 'authenticated');
        return;
      }
      adopt(null, (await serverIsUp({ fresh: force })) ? 'anonymous' : 'offline');
    } catch {
      adopt(null, 'offline');
    } finally {
      if (force || hinted) setRestoreTried(true);
    }
  }, [adopt, client]);

  const recheck = useCallback(() => check(true), [check]);

  useEffect(() => {
    void check(false);
  }, [check]);

  // A refresh that fails deep inside some API call ends the session here too.
  useEffect(() => client.onSessionChange((next) => {
    if (next) adopt(next, 'authenticated');
    else setStatus((current) => (current === 'authenticated' ? 'anonymous' : current));
  }), [adopt, client]);

  // A session can be revoked from the site's accounts page (account disabled,
  // password reset). Noticing within a minute is the difference between
  // "it signed me out" and "nothing works any more".
  useEffect(() => {
    if (status !== 'authenticated') return undefined;
    let failures = 0;
    const id = window.setInterval(async () => {
      try {
        const me = await client.request<AccountUser>(`/api/${site}/auth/me`);
        failures = 0;
        adopt(me, 'authenticated');
      } catch (error) {
        if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
          failures += 1;
          if (failures >= 2) {
            await client.logout();
            adopt(null, 'anonymous');
          }
        }
      }
    }, SESSION_CHECK_MS);
    return () => window.clearInterval(id);
  }, [status, adopt, client, site]);

  const login = useCallback(async (email: string, password: string) => {
    const signedIn = await client.login(email, password);
    adopt(signedIn, 'authenticated');
    setRestoreTried(true);
    return signedIn;
  }, [adopt, client]);

  const register = useCallback(async (payload: RegisterPayload) => {
    const created = await client.register(payload);
    adopt(created.user, 'authenticated');
    setRestoreTried(true);
    return created;
  }, [adopt, client]);

  const reloadUser = useCallback(async () => {
    const me = await client.reloadUser();
    if (me) adopt(me, 'authenticated');
    return me;
  }, [adopt, client]);

  const logout = useCallback(async () => {
    await client.logout();
    adopt(null, 'anonymous');
  }, [adopt, client]);

  const changePassword = useCallback(async (currentPassword: string, newPassword: string) => {
    await client.request(`/api/${site}/auth/change-password`, {
      method: 'POST',
      body: { current_password: currentPassword, new_password: newPassword },
    });
    // The server revokes every refresh token of the account on a password
    // change, including this one, so the honest state is "signed out".
    await client.logout();
    adopt(null, 'anonymous');
  }, [adopt, client, site]);

  return useMemo<SiteAuth>(() => ({
    site,
    client,
    status,
    user,
    isAdmin: user?.role === 'admin',
    isGlobal: isGlobalAccount(user),
    restoreTried,
    login,
    register,
    logout,
    reloadUser,
    recheck,
    changePassword,
  }), [site, client, status, user, restoreTried, login, register, logout, reloadUser, recheck, changePassword]);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const programming = useSiteSession('programming');
  const turkish = useSiteSession('turkish');
  const kurdish = useSiteSession('kurdish');
  const english = useSiteSession('english');
  const accounts = useMemo<SiteAccounts>(
    () => ({ programming, turkish, kurdish, english }),
    [programming, turkish, kurdish, english],
  );
  return <AuthContext.Provider value={accounts}>{children}</AuthContext.Provider>;
}

/** All three site sessions. */
export function useAccounts(): SiteAccounts {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAccounts must be used inside <AuthProvider>');
  return context;
}

/** One site's session. */
export function useSiteAuth(site: SiteId): SiteAuth {
  return useAccounts()[site];
}

/**
 * The administrator signed in to the whole academy, if there is one. The three
 * site sessions are the same session then, so the interface shows one account
 * rather than repeating it three times.
 */
export function useGlobalAccount(): SiteAuth | null {
  const accounts = useAccounts();
  return accounts.programming.isGlobal ? accounts.programming : null;
}

/** The sites this browser is signed in to, in site order. */
export function useSignedInSites(): SiteId[] {
  const accounts = useAccounts();
  return useMemo(
    () => (Object.keys(accounts) as SiteId[])
      .filter((site) => accounts[site].status === 'authenticated' && accounts[site].user !== null),
    [accounts],
  );
}
