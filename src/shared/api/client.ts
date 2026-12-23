import { SHOWCASE } from '@/shared/showcase';
import { LEARNER_HEADER, learnerKey } from './learner';

/**
 * The OS Academy API client.
 *
 * Everything is open: there is no account, sign-in, session or cookie. The
 * server is needed for the examinations alone — it draws each paper, keeps the
 * answer keys and grades the answers — so every call here is an exam call and
 * carries this browser's anonymous learner key (./learner.ts).
 *
 * A network failure is reported as status 0 with a message that says what is
 * actually wrong (the server is not running), rather than as a failed answer.
 */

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
  : 'The OS Academy exam server is temporarily unavailable. Please try again in a moment.';

export interface RequestOptions {
  method?: string;
  body?: unknown;
  signal?: AbortSignal;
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

const detailOf = (body: unknown): string | undefined => (
  body && typeof body === 'object' && 'detail' in body && typeof (body as { detail: unknown }).detail === 'string'
    ? (body as { detail: string }).detail
    : undefined
);

/** Calls the API (paths are absolute: /api/…) as this browser's learner. */
export async function apiRequest<T = unknown>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = { [LEARNER_HEADER]: learnerKey() };
  const hasBody = options.body !== undefined;
  if (hasBody) headers['Content-Type'] = 'application/json';

  let response: Response;
  try {
    response = await fetch(path, {
      method: options.method ?? 'GET',
      headers,
      // Nothing to send: the server sets no cookie.
      credentials: 'omit',
      cache: 'no-store',
      body: hasBody ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new ApiError(0, SERVER_OFFLINE_MESSAGE);
  }

  const body = await parse(response);
  if (!response.ok) {
    // A page that is not the API (a static host, a proxy error page) is the
    // server being unreachable, not an answer from it.
    const type = response.headers.get('content-type') ?? '';
    if (!type.includes('json')) throw new ApiError(0, SERVER_OFFLINE_MESSAGE);
    throw new ApiError(response.status, detailOf(body));
  }
  return body as T;
}

/** The surface AIGoPath's migrated Exam Hall script expects: /api/exam/… paths. */
export interface LegacyApi {
  ApiError: typeof ApiError;
  get: <T = unknown>(path: string) => Promise<T>;
  post: <T = unknown>(path: string, body?: unknown) => Promise<T>;
}

const programmingPath = (path: string) => path.replace(/^\/api\/exam\b/, '/api/programming/exam');

export const PROGRAMMING_LEGACY_API: LegacyApi = {
  ApiError,
  get: <T = unknown>(path: string) => apiRequest<T>(programmingPath(path)),
  post: <T = unknown>(path: string, body?: unknown) => (
    apiRequest<T>(programmingPath(path), { method: 'POST', body })
  ),
};

let lastHealthCheck: { at: number; result: Promise<boolean> } | null = null;

/**
 * True when the exam server answers its public health check. Pages check at
 * the same moment on load, so one answer is shared for a few seconds unless
 * `fresh` is asked for.
 */
export function serverIsUp({ fresh = false }: { fresh?: boolean } = {}): Promise<boolean> {
  // The GitHub Pages showcase has no server, and asking would only fetch a 404.
  if (SHOWCASE) return Promise.resolve(false);
  if (!fresh && lastHealthCheck && Date.now() - lastHealthCheck.at < 5000) return lastHealthCheck.result;
  const result = (async () => {
    try {
      const response = await fetch('/api/health', { cache: 'no-store', credentials: 'omit' });
      const type = response.headers.get('content-type') ?? '';
      await response.text().catch(() => undefined);
      return response.ok && type.includes('json');
    } catch {
      return false;
    }
  })();
  lastHealthCheck = { at: Date.now(), result };
  return result;
}
