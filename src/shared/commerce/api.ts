import { ApiError, SITE_CLIENTS, type SiteId } from '@/shared/auth/api';

/**
 * Courses, checkout and purchases — the learner's side.
 *
 * The browser sends the server a product's slug and nothing else. Prices,
 * amounts, the network, the receiving address and every payment status come
 * back from the server, which reads them from its database and from the
 * payment provider — never from here. There is deliberately no function in
 * this file that could report a payment as made.
 */

/** A course as the server describes it: what it is, and whether it is open. */
export interface ProductCourse {
  slug: string;
  site: SiteId;
  title: string;
  description: string;
  category: string;
  status: 'available' | 'coming_soon' | string;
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
   * the Technology Complete Bundle. The server decides it; nothing in the
   * browser works it out from a slug.
   */
  courses?: ProductCourse[];
}

export interface PaymentsInfo {
  enabled: boolean;
  environment: 'test' | 'production' | string;
  token: string;
  network: string;
  network_label: string;
  window_hours: number;
}

export interface Catalogue {
  products: Product[];
  payments: PaymentsInfo;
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

export type PurchaseStatus =
  | 'pending' | 'detected' | 'confirming' | 'confirmed' | 'manual_review' | 'failed'
  | 'expired' | 'cancelled' | 'refund_requested' | 'refund_pending' | 'refunded';

export interface Purchase {
  id: string;
  product: Product | null;
  product_title: string;
  site: SiteId;
  status: PurchaseStatus;
  status_label: string;
  status_reason: string;
  price_usd: string;
  currency: string;
  amount_due: string;
  token: string;
  network: string;
  network_label: string;
  environment: string;
  /** Present only while the checkout is open for payment. */
  receiving_address: string | null;
  created_at: string;
  expires_at: string;
  detected_at: string | null;
  confirmed_at: string | null;
  claimed_tx_hash: string | null;
  payment: { tx_hash: string | null; amount: string; confirmations: number; final: boolean } | null;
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

export const getCatalogue = () => publicGet<Catalogue>('/api/commerce/products');

const client = (site: SiteId) => SITE_CLIENTS[site];

export const getSiteAccess = (site: SiteId) =>
  client(site).request<SiteAccess>(`/api/${site}/commerce/access`);

export const getEnrollments = (site: SiteId) =>
  client(site).request<Enrollment[]>(`/api/${site}/commerce/enrollments`);

export const getPurchases = (site: SiteId) =>
  client(site).request<Purchase[]>(`/api/${site}/commerce/purchases`);

export const getPurchase = (site: SiteId, id: string) =>
  client(site).request<Purchase>(`/api/${site}/commerce/purchases/${encodeURIComponent(id)}`);

export const startCheckout = (site: SiteId, product: string) =>
  client(site).request<Purchase>(`/api/${site}/commerce/checkout`, { method: 'POST', body: { product } });

export const cancelPurchase = (site: SiteId, id: string) =>
  client(site).request<Purchase>(`/api/${site}/commerce/purchases/${encodeURIComponent(id)}/cancel`, {
    method: 'POST',
  });

export const submitTxHash = (site: SiteId, id: string, txHash: string) =>
  client(site).request<Purchase>(`/api/${site}/commerce/purchases/${encodeURIComponent(id)}/tx-hash`, {
    method: 'POST', body: { tx_hash: txHash },
  });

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

/** Open for payment: the learner may still pay into this checkout. */
export const isOpen = (p: Purchase) => ['pending', 'detected', 'confirming'].includes(p.status);

export function formatUsd(value: string): string {
  const [whole, frac = '00'] = value.split('.');
  return `$${Number(whole).toLocaleString('en-US')}.${frac.padEnd(2, '0').slice(0, 2)}`;
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}
