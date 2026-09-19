import type { PlatformId } from '@/shared/platforms';

/**
 * OS Academy API clients — one per site.
 *
 * AIGoPath (programming), TurkishPath (turkish) and KurdishPath (kurdish) each
 * have their own learner accounts, so each has its own client: its own access
 * token, its own refresh cookie (set by /api/{site}/auth) and its own sign-in
 * state. One learner signing in to a site never signs them in to another.
 *
 * Administrators are academy-wide: one account, one password, one session that
 * opens all three sites. That session is shared by the three clients rather
 * than held by each of them, and every refresh is queued behind the last —
 * two clients rotating the same refresh token at the same moment is exactly
 * what a stolen token being replayed looks like, and the server would end
 * the session for both.
 *
 * Each client keeps AIGoPath's security properties:
 *
 *   - The access token is held in memory only, never in localStorage. The
 *     durable half of a session is the refresh cookie, which is httpOnly and
 *     unreachable from JavaScript.
 *   - A page load starts with no token and refreshes once to trade the cookie
 *     for one. A request answered with 401 refreshes and retries exactly once,
 *     so an expired access token never surfaces as a spurious "sign in".
 *   - Refreshes are single-flight: concurrent 401s share one rotation instead
 *     of racing and invalidating each other.
 *
 * JavaScript cannot see an httpOnly cookie, so each client keeps a plain
 * "this browser has signed in to this site" hint — a boolean, not a
 * credential — and only refreshes on page load when it is set. A site's pages
 * still attempt a restore without it (see AuthProvider), so a session is never
 * missed.
 *
 * A network failure is reported as status 0 with a message that says what is
 * actually wrong (the backend is not running), rather than as a bad password.
 */

export type SiteId = PlatformId;
/** An administrator's account belongs to every site rather than to one. */
export const GLOBAL_SITE = 'all';
export type AccountScope = SiteId | typeof GLOBAL_SITE;

export interface AccountUser {
  id: number;
  /** The site this account belongs to, or 'all' for an administrator. */
  site: AccountScope;
  email: string;
  full_name: string;
  role: 'admin' | 'student' | string;
  is_active: boolean;
  must_change_password: boolean;
  created_at: string;
  last_login_at: string | null;
  /** 'admin' when an administrator created the account, 'self' for the sign-up page. */
  signup_source?: 'admin' | 'self' | string;
  email_verified_at?: string | null;
  /** Whether this account opens the site's paid course (an enrollment, or an administrator). */
  has_course_access?: boolean | null;
}

export interface RegisterPayload {
  full_name: string;
  email: string;
  password: string;
  password_confirmation: string;
  accept_terms: boolean;
}

/** 'queued': the verification email is on its way; 'unavailable': this server cannot send email. */
export type VerificationEmailState = 'queued' | 'unavailable' | 'not_required';

export class ApiError extends Error {
  readonly status: number;
  readonly detail: string;

  constructor(status: number, detail?: string | null) {
    super(detail || 'Request failed');
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail || 'Request failed';
  }
}

/** How to start the server is developer advice; a production visitor only needs to try again. */
export const SERVER_OFFLINE_MESSAGE = import.meta.env.DEV
  ? "Can't reach the OS Academy server. Start it with start-os-academy.bat (or: npm run dev) and reload this page."
  : 'OS Academy is temporarily unavailable. Please try again in a moment.';

export interface RequestOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
  retried?: boolean;
  signal?: AbortSignal;
}

const SESSION_HINT_PREFIX = 'os-academy:session:';
const SINGLE_ACCOUNT_HINT = 'os-academy:session';

// The single-account version kept one hint, and its accounts were AIGoPath's.
try {
  if (window.localStorage.getItem(SINGLE_ACCOUNT_HINT) === '1') {
    window.localStorage.setItem(`${SESSION_HINT_PREFIX}programming`, '1');
  }
  window.localStorage.removeItem(SINGLE_ACCOUNT_HINT);
} catch {
  /* storage unavailable */
}

/** True for an administrator: one account that opens every site. */
export const isGlobalAccount = (user: AccountUser | null | undefined): boolean => (
  user?.site === GLOBAL_SITE
);

const readHint = (key: string) => {
  try {
    return window.localStorage.getItem(key) === '1';
  } catch {
    return true; // storage unavailable: fall back to always checking
  }
};

const writeHint = (key: string, present: boolean) => {
  try {
    if (present) window.localStorage.setItem(key, '1');
    else window.localStorage.removeItem(key);
  } catch {
    /* storage unavailable */
  }
};

// ---- the academy-wide session, shared by the three clients ----------------
const GLOBAL_HINT = `${SESSION_HINT_PREFIX}${GLOBAL_SITE}`;
let globalToken: string | null = null;
let globalUser: AccountUser | null = null;
const globalWatchers: Array<() => void> = [];

function setGlobalSession(token: string | null, user: AccountUser | null): void {
  globalToken = token;
  globalUser = user;
  writeHint(GLOBAL_HINT, Boolean(token));
  globalWatchers.forEach((notify) => notify());
}

/**
 * One refresh at a time across all three clients. Each waits for the one
 * before it and then re-checks, so an administrator's single rotating token
 * is never rotated twice at once (see the note at the top of this file).
 */
let queue: Promise<unknown> = Promise.resolve();
function serialize<T>(work: () => Promise<T>): Promise<T> {
  const next = queue.then(work, work);
  queue = next.then(() => undefined, () => undefined);
  return next;
}

async function parse(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return { detail: text };
  }
}

/**
 * Reads and drops a body that is not needed. An unread response keeps its
 * connection busy, and a browser allows only a handful per host — the page's
 * own scripts and styles would queue behind it.
 */
const discard = (response: Response) => response.text().then(() => undefined, () => undefined);

const detailOf = (body: unknown): string | undefined => (
  body && typeof body === 'object' && 'detail' in body && typeof (body as { detail: unknown }).detail === 'string'
    ? (body as { detail: string }).detail
    : undefined
);

async function send(path: string, options: RequestOptions, token: string | null): Promise<Response> {
  const headers: Record<string, string> = { ...(options.headers ?? {}) };
  const hasBody = options.body !== undefined;
  if (hasBody) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    return await fetch(path, {
      method: options.method ?? 'GET',
      headers,
      credentials: 'same-origin',
      body: hasBody ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new ApiError(0, SERVER_OFFLINE_MESSAGE);
  }
}

/** The surface AIGoPath's migrated scripts (Exam Hall, admin console) expect. */
export interface LegacyApi {
  ApiError: typeof ApiError;
  request: <T = unknown>(path: string, options?: RequestOptions) => Promise<T>;
  login: (email: string, password: string) => Promise<AccountUser>;
  logout: () => Promise<void>;
  ensureSession: (options?: { force?: boolean }) => Promise<AccountUser | null>;
  user: () => AccountUser | null;
  get: <T = unknown>(path: string) => Promise<T>;
  post: <T = unknown>(path: string, body?: unknown) => Promise<T>;
  put: <T = unknown>(path: string, body?: unknown) => Promise<T>;
  patch: <T = unknown>(path: string, body?: unknown) => Promise<T>;
  del: <T = unknown>(path: string) => Promise<T>;
}

export interface SiteClient {
  readonly site: SiteId;
  /** Calls the API with this site's access token (paths are absolute: /api/…). */
  request: <T = unknown>(path: string, options?: RequestOptions) => Promise<T>;
  login: (email: string, password: string) => Promise<AccountUser>;
  /** Creates a learner account on this site and signs it in, exactly as signing in does. */
  register: (payload: RegisterPayload) => Promise<{ user: AccountUser; verification: VerificationEmailState }>;
  logout: () => Promise<void>;
  /** Re-reads the signed-in account from the server (e.g. after a course was unlocked). */
  reloadUser: () => Promise<AccountUser | null>;
  /**
   * Restores the session that opens this site — its own, or an administrator's
   * academy-wide one — from the refresh cookie. Resolves the user or null.
   * Without `force`, a browser that has never signed in is not asked. Rejects
   * with ApiError(0) only when the server cannot be reached.
   */
  ensureSession: (options?: { force?: boolean }) => Promise<AccountUser | null>;
  hasSessionHint: () => boolean;
  getUser: () => AccountUser | null;
  onSessionChange: (listener: (user: AccountUser | null) => void) => () => void;
  /** AIGoPath's scripts call /api/exam/… and /api/admin/…; this maps them onto this site. */
  legacy: LegacyApi;
}

function createSiteClient(site: SiteId): SiteClient {
  const base = `/api/${site}`;
  const hintKey = `${SESSION_HINT_PREFIX}${site}`;
  // This site's own learner session. An administrator's lives in the shared
  // globalToken/globalUser above, because it belongs to all three clients.
  let accessToken: string | null = null;
  let currentUser: AccountUser | null = null;
  const listeners = new Set<(user: AccountUser | null) => void>();

  /** Who is signed in here: this site's own account, else an administrator. */
  const sessionUser = () => currentUser ?? globalUser;
  const sessionToken = () => accessToken ?? globalToken;
  const announce = () => listeners.forEach((listener) => listener(sessionUser()));
  globalWatchers.push(announce);

  const hasSessionHint = () => readHint(hintKey) || readHint(GLOBAL_HINT);

  const adopt = (token: string, user: AccountUser) => {
    if (isGlobalAccount(user)) {
      // Not this client's session to hold: hand it to all three.
      accessToken = null;
      currentUser = null;
      writeHint(hintKey, false);
      setGlobalSession(token, user);
      return;
    }
    const changed = currentUser?.id !== user.id || currentUser?.role !== user.role;
    accessToken = token;
    currentUser = user;
    writeHint(hintKey, true);
    if (changed) announce();
  };

  /**
   * Ends the session this call was using, and only that one: a client with no
   * session of its own must never end the academy-wide one another client is
   * signed in with.
   */
  const clearSession = (used: string | null) => {
    if (accessToken || currentUser) {
      accessToken = null;
      currentUser = null;
      writeHint(hintKey, false);
      announce();
      return;
    }
    if (globalToken !== null && globalToken === used) setGlobalSession(null, null);
  };

  /**
   * Trades the refresh cookie for a new access token. `stale` is the token
   * that turned out to be no good, so a call that waited in the queue while
   * another client refreshed the shared session can tell it has nothing left
   * to do.
   */
  const refreshSession = (stale: string | null = null): Promise<boolean> => serialize(async () => {
    if (sessionToken() && sessionToken() !== stale) return true;
    try {
      const response = await send(`${base}/auth/refresh`, { method: 'POST' }, null);
      if (!response.ok) {
        await discard(response);
        clearSession(stale);
        return false;
      }
      const data = await parse(response) as { access_token: string; user: AccountUser };
      adopt(data.access_token, data.user);
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.status === 0) throw error;
      return false;
    }
  });

  const request = async <T = unknown>(path: string, options: RequestOptions = {}): Promise<T> => {
    const used = sessionToken();
    let response = await send(path, options, used);

    if (response.status === 401 && !options.retried) {
      // Keep the server's reason ("This account is no longer active.") in case
      // the refresh cannot recover the session.
      const detail = detailOf(await parse(response));
      const ok = await refreshSession(used).catch(() => false);
      if (!ok) throw new ApiError(401, detail);
      response = await send(path, { ...options, retried: true }, sessionToken());
    }

    if (!response.ok) {
      const body = await parse(response);
      throw new ApiError(response.status, detailOf(body));
    }
    if (response.status === 204) {
      await discard(response);
      return null as T;
    }
    return await parse(response) as T;
  };

  const login = async (email: string, password: string): Promise<AccountUser> => {
    const response = await send(`${base}/auth/login`, { method: 'POST', body: { email, password } }, null);
    const data = await parse(response);
    if (!response.ok) throw new ApiError(response.status, detailOf(data));
    const session = data as { access_token: string; user: AccountUser };
    adopt(session.access_token, session.user);
    return session.user;
  };

  const register = async (payload: RegisterPayload) => {
    const response = await send(`${base}/auth/register`, { method: 'POST', body: payload }, null);
    const data = await parse(response);
    if (!response.ok) throw new ApiError(response.status, detailOf(data));
    const session = data as { access_token: string; user: AccountUser; verification_email: VerificationEmailState };
    adopt(session.access_token, session.user);
    return { user: session.user, verification: session.verification_email };
  };

  const reloadUser = async (): Promise<AccountUser | null> => {
    if (!sessionToken()) return null;
    const me = await request<AccountUser>(`${base}/auth/me`);
    if (isGlobalAccount(me)) {
      setGlobalSession(globalToken, me);
    } else if (currentUser) {
      currentUser = me;
      announce();
    }
    return me;
  };

  const logout = async (): Promise<void> => {
    // An administrator has one session for the academy, so the server ends it
    // everywhere; a learner's sign-out touches this site alone.
    const used = sessionToken();
    try {
      await discard(await send(`${base}/auth/logout`, { method: 'POST' }, used));
    } catch {
      /* signing out locally regardless */
    }
    clearSession(used);
  };

  const ensureSession = async ({ force = false }: { force?: boolean } = {}) => {
    if (sessionUser() && sessionToken()) return sessionUser();
    if (!force && !hasSessionHint()) return null;
    const ok = await refreshSession();
    return ok ? sessionUser() : null;
  };

  const onSessionChange = (listener: (user: AccountUser | null) => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  const legacyPath = (path: string) => path.replace(/^\/api\/(auth|admin|exam|progress)\b/, `${base}/$1`);
  const legacy: LegacyApi = {
    ApiError,
    request: <T = unknown>(path: string, options?: RequestOptions) => request<T>(legacyPath(path), options),
    login,
    logout,
    ensureSession,
    user: () => sessionUser(),
    get: <T = unknown>(path: string) => request<T>(legacyPath(path)),
    post: <T = unknown>(path: string, body?: unknown) => request<T>(legacyPath(path), { method: 'POST', body }),
    put: <T = unknown>(path: string, body?: unknown) => request<T>(legacyPath(path), { method: 'PUT', body }),
    patch: <T = unknown>(path: string, body?: unknown) => request<T>(legacyPath(path), { method: 'PATCH', body }),
    del: <T = unknown>(path: string) => request<T>(legacyPath(path), { method: 'DELETE' }),
  };

  return {
    site,
    request,
    login,
    register,
    reloadUser,
    logout,
    ensureSession,
    hasSessionHint,
    getUser: () => sessionUser(),
    onSessionChange,
    legacy,
  };
}

export const SITE_CLIENTS: Record<SiteId, SiteClient> = {
  programming: createSiteClient('programming'),
  turkish: createSiteClient('turkish'),
  kurdish: createSiteClient('kurdish'),
  english: createSiteClient('english'),
};

/**
 * A call that needs no session (password reset, email verification). The
 * caller's page is public; the server decides what the request may do.
 */
export async function publicRequest<T = unknown>(path: string, body?: unknown): Promise<T> {
  const response = await send(path, { method: body === undefined ? 'GET' : 'POST', body }, null);
  const data = await parse(response);
  if (!response.ok) throw new ApiError(response.status, detailOf(data));
  return data as T;
}

let lastHealthCheck: { at: number; result: Promise<boolean> } | null = null;

/**
 * True when the backend answers its public health check. The three sites
 * check at the same moment on page load, so one answer is shared for a few
 * seconds unless `fresh` is asked for.
 */
export function serverIsUp({ fresh = false }: { fresh?: boolean } = {}): Promise<boolean> {
  if (!fresh && lastHealthCheck && Date.now() - lastHealthCheck.at < 5000) return lastHealthCheck.result;
  const result = (async () => {
    try {
      const response = await fetch('/api/health', { cache: 'no-store' });
      const type = response.headers.get('content-type') ?? '';
      await discard(response);
      return response.ok && type.includes('json');
    } catch {
      return false;
    }
  })();
  lastHealthCheck = { at: Date.now(), result };
  return result;
}
