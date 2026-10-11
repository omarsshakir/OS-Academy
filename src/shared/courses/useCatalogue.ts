import { useEffect, useState } from 'react';
import { getCatalogue, type Catalogue, type Product } from '@/shared/commerce/api';
import type { Course } from './catalog';

/**
 * The server's product list — which courses exist and which are taught yet —
 * fetched once per page load and shared by every page that needs it.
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
    let live = true;
    if (!cached) {
      load()
        .then((catalogue) => { if (live) setState((was) => ({ ...was, catalogue, failed: false })); })
        .catch(() => { if (live) setState((was) => ({ ...was, catalogue: null, failed: true })); });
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

export interface PackageOffer {
  /** The multi-course product, as the server describes it. */
  product: Product;
  /** The courses it opens. */
  courses: NonNullable<Product['courses']>;
  /** How many of its courses are taught today. */
  availableNow: number;
}

/**
 * The multi-course package a course belongs to, if any.
 */
export function packageFor(course: Course, catalogue: Catalogue | null): PackageOffer | null {
  if (!catalogue) return null;
  const product = catalogue.products.find((p) => (p.courses ?? []).length > 1
    && (p.courses ?? []).some((c) => c.slug === course.slug));
  if (!product || !product.on_sale) return null;
  return packageOf(product.site, catalogue);
}

/**
 * The multi-course package sold for one learning environment, if there is one.
 *
 * Found by shape rather than by slug — a product that opens more than one
 * course is a package — so nothing in the browser has to know what the
 * technology package happens to be called.
 */
export function packageOf(site: string, catalogue: Catalogue | null): PackageOffer | null {
  if (!catalogue) return null;
  const product = catalogue.products.find((p) => p.site === site && (p.courses ?? []).length > 1);
  if (!product) return null;

  const courses = product.courses ?? [];
  return {
    product,
    courses,
    availableNow: courses.filter((course) => course.status === 'available').length,
  };
}
