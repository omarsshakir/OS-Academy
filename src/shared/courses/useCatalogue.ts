import { useEffect, useState } from 'react';
import {
  formatUsd, getCatalogue, getCourseList, type Catalogue, type Product,
} from '@/shared/commerce/api';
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

/**
 * What each course costs on its own, by slug — including the announced ones,
 * which have a price and no product. Loaded once beside the product list so
 * that no price anywhere in the interface is written in the frontend.
 */
let coursePrices: Record<string, string> | null = null;
let pendingPrices: Promise<Record<string, string>> | null = null;

function loadCoursePrices(): Promise<Record<string, string>> {
  if (!pendingPrices) {
    pendingPrices = getCourseList()
      .then(({ courses }) => {
        coursePrices = Object.fromEntries(
          courses.filter((course) => course.list_price_usd)
            .map((course) => [course.slug, course.list_price_usd as string]),
        );
        return coursePrices;
      })
      .catch((error) => {
        pendingPrices = null;
        throw error;
      });
  }
  return pendingPrices;
}

export interface CatalogueState {
  catalogue: Catalogue | null;
  failed: boolean;
  /** Course slug -> its own price, for every course the academy has priced. */
  prices: Record<string, string>;
}

export function useCatalogue(): CatalogueState {
  const [state, setState] = useState<CatalogueState>({
    catalogue: cached, failed: false, prices: coursePrices ?? {},
  });
  useEffect(() => {
    let live = true;
    if (!cached) {
      load()
        .then((catalogue) => { if (live) setState((was) => ({ ...was, catalogue, failed: false })); })
        .catch(() => { if (live) setState((was) => ({ ...was, catalogue: null, failed: true })); });
    }
    if (!coursePrices) {
      // A price that will not load is simply not shown; it never blocks the
      // page, and it never falls back to a figure written in the browser.
      loadCoursePrices()
        .then((prices) => { if (live) setState((was) => ({ ...was, prices })); })
        .catch(() => { /* the catalogue still renders without list prices */ });
    }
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

export interface PackageOffer {
  /** The multi-course product, as the server describes it. */
  product: Product;
  /** The courses it opens. */
  courses: NonNullable<Product['courses']>;
  /** Its price in cents. */
  together: number;
  /** Its instalment terms, when it is paid for over several payments. */
  installments: NonNullable<Product['installment_terms']> | null;
  /**
   * What its courses cost bought one at a time, in cents, added up from the
   * price the server publishes for each of them — and the difference. Null
   * when the server has not priced every course in it, because a saving that
   * cannot be checked against the catalogue is a marketing claim.
   */
  individually: number | null;
  saving: number | null;
  /** How many of its courses a learner can open today. */
  availableNow: number;
}

/**
 * The multi-course package a course belongs to, if any.
 *
 * Deliberately separate from `bundleFor`: that one answers "what does this
 * save?" and refuses to answer unless the saving is real, which is right for
 * a claim. This one answers "is there a package, and what does it cost?",
 * which stays true whether or not it is cheaper than buying one at a time —
 * otherwise a package with no saving to advertise would quietly vanish from
 * the interface and become unreachable.
 */
export function packageFor(course: Course, catalogue: Catalogue | null,
                           prices: Record<string, string> = {}): PackageOffer | null {
  if (!catalogue) return null;
  const product = catalogue.products.find((p) => (p.courses ?? []).length > 1
    && (p.courses ?? []).some((c) => c.slug === course.slug));
  if (!product || !product.on_sale) return null;
  return packageOf(product.site, catalogue, prices);
}

/**
 * The multi-course package sold for one learning environment, if there is one.
 *
 * Found by shape rather than by slug — a product that opens more than one
 * course is a package — so nothing in the browser has to know what the
 * technology package happens to be called.
 */
export function packageOf(site: string, catalogue: Catalogue | null,
                          prices: Record<string, string> = {}): PackageOffer | null {
  if (!catalogue) return null;
  const product = catalogue.products.find((p) => p.site === site && (p.courses ?? []).length > 1);
  if (!product) return null;

  const courses = product.courses ?? [];
  const together = cents(product.price_usd);
  // Every course in the package must have a published price, or the total is
  // a guess. The prices come from the server's own course list.
  const listed = courses.map((course) => prices[course.slug] ?? course.list_price_usd);
  const individually = listed.every(Boolean)
    ? listed.reduce((sum, price) => sum + cents(price as string), 0)
    : null;
  const saving = individually !== null && individually > together
    ? individually - together : null;

  return {
    product,
    courses,
    together,
    installments: product.installment_terms ?? null,
    individually,
    saving,
    availableNow: courses.filter((course) => course.status === 'available').length,
  };
}

/** "$600.00" from cents, formatted exactly as a price from the server is. */
export const formatCents = (value: number): string =>
  formatUsd((value / 100).toFixed(2));
