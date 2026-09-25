import { useEffect, useState } from 'react';
import { getCatalogue, type Catalogue, type Product } from '@/shared/commerce/api';
import type { Course } from './catalog';

/**
 * The server's product list (prices, availability, whether payments are open),
 * fetched once per page load and shared by every page that shows a price.
 * Prices are never written in the frontend: until the server answers, the
 * course pages simply do not show one.
 */
let pending: Promise<Catalogue> | null = null;
let cached: Catalogue | null = null;

function load(): Promise<Catalogue> {
  if (!pending) {
    pending = getCatalogue()
      .then((catalogue) => {
        cached = catalogue;
        return catalogue;
      })
      .catch((error) => {
        pending = null; // let a later visit try again
        throw error;
      });
  }
  return pending;
}

export interface CatalogueState {
  catalogue: Catalogue | null;
  failed: boolean;
}

export function useCatalogue(): CatalogueState {
  const [state, setState] = useState<CatalogueState>({ catalogue: cached, failed: false });
  useEffect(() => {
    if (cached) return undefined;
    let live = true;
    load()
      .then((catalogue) => { if (live) setState({ catalogue, failed: false }); })
      .catch(() => { if (live) setState({ catalogue: null, failed: true }); });
    return () => { live = false; };
  }, []);
  return state;
}

/** The product whose enrollment opens this course, as the server describes it. */
export function productFor(course: Course, catalogue: Catalogue | null): Product | undefined {
  if (!catalogue || !course.productSlug) return undefined;
  return catalogue.products.find((product) => product.slug === course.productSlug);
}

/* ------------------------------------------------------------------------ */
/* Bundles                                                                   */
/* ------------------------------------------------------------------------ */

/** Cents from the server's decimal string ("100.00"), which is the only form money travels in. */
const cents = (price: string): number => Math.round(Number.parseFloat(price) * 100);

export interface BundleOffer {
  /** The bundle product itself, as the server describes it. */
  product: Product;
  /** What the same courses cost bought one at a time, in cents. */
  individually: number;
  /** The bundle's own price, in cents. */
  together: number;
  /** individually − together, in cents. Always positive when this is returned. */
  saving: number;
  /** The saving as a whole percentage of the individual total. */
  percent: number;
  /** The courses the bundle opens. */
  courses: NonNullable<Product['courses']>;
}

/**
 * The bundle that contains a course, and what it saves — worked out from the
 * server's own prices rather than from arithmetic written into the frontend.
 *
 * A comparison is only offered when it is honest end to end:
 *
 *   * the bundle must open more than one course;
 *   * EVERY course it opens must also be separately purchasable, so the
 *     individual total is a real alternative and not a guess;
 *   * every one of those products must be on sale, since a price nobody can
 *     pay is not a saving;
 *   * and the total must actually exceed the bundle price.
 *
 * If any of that fails the function returns null and the interface simply says
 * nothing, which is the right answer: a saving claim that cannot be checked
 * against the catalogue is a marketing claim, and this is not the place for
 * one.
 */
export function bundleFor(course: Course, catalogue: Catalogue | null): BundleOffer | null {
  if (!catalogue) return null;
  const bundle = catalogue.products.find((product) => (product.courses ?? []).length > 1
    && (product.courses ?? []).some((c) => c.slug === course.slug));
  if (!bundle || !bundle.on_sale) return null;

  const courses = bundle.courses ?? [];
  let individually = 0;
  for (const included of courses) {
    // The product that sells exactly this one course, and nothing else.
    const single = catalogue.products.find((product) => product.slug !== bundle.slug
      && (product.courses ?? []).length === 1
      && (product.courses ?? [])[0]?.slug === included.slug);
    if (!single || !single.on_sale) return null;
    individually += cents(single.price_usd);
  }

  const together = cents(bundle.price_usd);
  const saving = individually - together;
  if (saving <= 0) return null;
  return {
    product: bundle,
    individually,
    together,
    saving,
    percent: Math.round((saving / individually) * 100),
    courses,
  };
}

/** "$600.00" from cents, matching the way the server formats a price. */
export const formatCents = (value: number): string =>
  `$${(value / 100).toFixed(2)}`;
