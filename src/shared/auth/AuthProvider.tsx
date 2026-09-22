import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from 'react';
import {
  ApiError, SITE_CLIENTS, isGlobalAccount, serverIsUp,
  type AccountUser, type RegisterPayload, type SiteClient, type SiteId, type VerificationEmailState,
} from './api';

/**
 * The OS Academy account, as each course site sees it.
 *
 * An account is academy-wide: one session, shared by every site's client (see
 * api.ts), so signing in anywhere signs in everywhere and signing out anywhere
 * ends it everywhere. Each site still keeps its own view of that session —
 * status, and whether the account holds *this* site's course — because the
 * course pages, checkout and progress sync are per site.
 *
 * `useAccount()` is the one account, for pages that are about the person
 * rather than a course: My Learning, Profile, Settings, the account menu.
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
  /** True for an academy-wide account (every account but a few unmerged old ones). */
  isGlobal: boolean;
  /** True once this site's refresh cookie has been tried during this page's life. */
  restoreTried: boolean;
  login: (email: string, password: string) => Promise<AccountUser>;
  /** Creates an academy account and signs it in. */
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
  && a?.is_active === b?.is_active
  && JSON.stringify(a?.course_access ?? null) === JSON.stringify(b?.course_access ?? null)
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

  // A session can be ended by an administrator (account disabled, password
  // reset), and a course granted or withdrawn. Noticing within a minute is the
  // difference between "it signed me out" and "nothing works any more".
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

/** Every site's view of the session. */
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
 * The academy-wide account signed in, if there is one. Every site's session
 * is the same session then, so the interface shows one account rather than
 * repeating it per site.
 */
export function useGlobalAccount(): SiteAuth | null {
  const accounts = useAccounts();
  return accounts.programming.isGlobal ? accounts.programming : null;
}

const SITE_ORDER: SiteId[] = ['programming', 'turkish', 'kurdish', 'english'];

export interface AccountState {
  /** 'authenticated' once any session is known; 'loading' while any site is still checking. */
  status: AuthStatus;
  /** The session to act through: the academy-wide one, else an old single-site one. */
  session: SiteAuth | null;
  user: AccountUser | null;
  isAdmin: boolean;
  /** Which sites' courses the account opens, from its enrollments. */
  courseAccess: Record<SiteId, boolean>;
  /** Ends every session this browser holds. */
  signOut: () => Promise<void>;
  /** Re-reads the account, e.g. after a course was granted. */
  reload: () => Promise<void>;
}

/**
 * The person signed in to OS Academy, for pages about them rather than about
 * one course. Almost always the academy-wide account; an account migration
 * 0005 had to leave on a single site shows through that site's session.
 */
export function useAccount(): AccountState {
  const accounts = useAccounts();
  return useMemo(() => {
    const signedIn = SITE_ORDER.filter((site) => accounts[site].status === 'authenticated' && accounts[site].user);
    const session = accounts.programming.isGlobal ? accounts.programming
      : signedIn.length > 0 ? accounts[signedIn[0]] : null;
    const user = session?.user ?? null;
    const isAdmin = user?.role === 'admin';
    let status: AuthStatus = 'anonymous';
    if (session) status = 'authenticated';
    else if (SITE_ORDER.some((site) => accounts[site].status === 'loading')) status = 'loading';
    else if (SITE_ORDER.every((site) => accounts[site].status === 'offline')) status = 'offline';
    const courseAccess = Object.fromEntries(SITE_ORDER.map((site) => {
      if (!user) return [site, false];
      if (isAdmin) return [site, true];
      const own = accounts[site].status === 'authenticated' ? accounts[site].user : null;
      return [site, Boolean(own?.has_course_access ?? user.course_access?.[site])];
    })) as Record<SiteId, boolean>;
    return {
      status,
      session,
      user,
      isAdmin,
      courseAccess,
      signOut: async () => {
        if (session?.isGlobal) {
          await session.logout();
          return;
        }
        await Promise.all(signedIn.map((site) => accounts[site].logout()));
      },
      reload: async () => {
        await Promise.all(signedIn.map((site) => accounts[site].reloadUser().catch(() => null)));
      },
    };
  }, [accounts]);
}

/** The sites this browser's session reaches, in site order (every site, for an academy-wide account). */
export function useSignedInSites(): SiteId[] {
  const accounts = useAccounts();
  return useMemo(
    () => (Object.keys(accounts) as SiteId[])
      .filter((site) => accounts[site].status === 'authenticated' && accounts[site].user !== null),
    [accounts],
  );
}
