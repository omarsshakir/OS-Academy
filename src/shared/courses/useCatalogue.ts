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
