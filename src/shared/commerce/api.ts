import { ApiError, SITE_CLIENTS, type SiteId } from '@/shared/auth/api';
import { SHOWCASE, publicUrl } from '@/shared/showcase';

/**
 * Courses and the learner's access.
 *
 * Access is granted by an administrator, never bought: the catalogue is
 * public, and what a learner may open comes from their enrollments, which the
 * server reads from its own database. There is deliberately nothing in this
 * file that could grant access or change an approval status.
 */

/** A course as the server describes it: what it is, and whether it is open. */
export interface ProductCourse {
  slug: string;
  site: SiteId;
  title: string;
  description: string;
  category: string;
  status: 'available' | 'coming_soon' | string;
  /**
   * What this course costs on its own, as a decimal string — "" when the
   * academy has not priced it. A price is not a product: an announced course
   * has one and still cannot be bought, because nothing sells it.
   */
  list_price_usd?: string;
}


export interface Product {
  slug: string;
  site: SiteId;
  title: string;
  description: string;
  language: string;
  level: string;
  /** Decimal string, e.g. "300.00" — money never travels as a float. */
  price_usd: string;
  currency: string;
  on_sale: boolean;
  /**
   * The courses this product opens — one for an individual course, six for
   * the Full Technology Courses package. The server decides it; nothing in
   * the browser works it out from a slug.
   */
  courses?: ProductCourse[];
  /**
   * anything until the whole total is verified; the server enforces that
   * regardless of what the browser believes.
   */
}


export interface Catalogue {
  products: Product[];
}

export interface Enrollment {
  product: Product;
  source: 'purchase' | 'admin_granted' | string;
  status: string;
  enrolled_at: string;
  purchase_id: string | null;
}

export interface SiteAccess {
  site: SiteId;
  has_access: boolean;
  is_admin: boolean;
  product: Product | null;
  enrollment: Enrollment | null;
}


async function publicGet<T>(path: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, { credentials: 'same-origin', cache: 'no-store' });
  } catch {
    throw new ApiError(0, "Can't reach the OS Academy server.");
  }
  const text = await response.text();
  const body = text ? JSON.parse(text) : null;
  if (!response.ok) throw new ApiError(response.status, body?.detail);
  return body as T;
}

/**
 * The GitHub Pages showcase reads the same catalogue from a file instead:
 * scripts/pages/export-catalogue.py writes it at build time by calling the
 * server's own catalogue code against a freshly migrated database.
 */
export const getCatalogue = () => publicGet<Catalogue>(
  SHOWCASE ? publicUrl('catalogue.json') : '/api/commerce/products',
);


const client = (site: SiteId) => SITE_CLIENTS[site];

export const getSiteAccess = (site: SiteId) =>
  client(site).request<SiteAccess>(`/api/${site}/commerce/access`);

export const getEnrollments = (site: SiteId) =>
  client(site).request<Enrollment[]>(`/api/${site}/commerce/enrollments`);


/** The signed-in learner's instalment plans, read from their own session. */


export const resendVerification = (site: SiteId) =>
  client(site).request<{ detail: string }>(`/api/${site}/auth/verify-email/resend`, { method: 'POST' });

/**
 * The waitlist for a course that is announced but not open.
 *
 * Interest, never a transaction: joining takes no money, grants no access and
 * promises no date. Any site's door will do — the list belongs to the account,
 * not to the environment the learner happened to be in when they asked.
 */
export const getWaitlist = (site: SiteId) =>
  client(site).request<{ courses: string[] }>(`/api/${site}/commerce/waitlist`);

export const joinWaitlist = (site: SiteId, course: string) =>
  client(site).request<{ course: string; waiting: boolean }>(`/api/${site}/commerce/waitlist`, {
    method: 'POST', body: { course },
  });

export const leaveWaitlist = (site: SiteId, course: string) =>
  client(site).request<void>(`/api/${site}/commerce/waitlist/${encodeURIComponent(course)}`, {
    method: 'DELETE',
  });

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}
