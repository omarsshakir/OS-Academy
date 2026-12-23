import { useEffect, type RefObject } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls to the element the URL's fragment names (/settings#security) once
 * the page has rendered it — `ready` says when that is. A router navigation
 * does not do this by itself.
 */
export function useScrollToHash(ready = true) {
  const { hash } = useLocation();
  useEffect(() => {
    if (!ready || !hash) return;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    target?.scrollIntoView({ block: 'start' });
  }, [hash, ready]);
}

/** Sets the document title, suffixed with the academy name. */
export function useDocumentTitle(title: string | undefined) {
  useEffect(() => {
    document.title = title ? `${title} — OS Academy` : 'OS Academy — Learn. Practice. Build. Master.';
  }, [title]);
}

/** The description index.html ships with, restored when a page that set its own leaves. */
const BASE_DESCRIPTION = document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';

/**
 * Gives one page its own meta description and canonical address.
 *
 * For the pages people arrive at from a search rather than from inside the
 * application — the policies, above all — where the shared description of the
 * whole academy says nothing useful about the page in front of them. The
 * elements are restored on the way out, so a page that sets nothing keeps the
 * document's own.
 *
 * `canonicalPath` is a path, not a URL: the origin is whatever the page is
 * being served from, which is what makes the same build correct in
 * development, on a staging host and in production.
 */
export function useDocumentMeta({ description, canonicalPath }:
{ description?: string; canonicalPath?: string }) {
  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }

    let link: HTMLLinkElement | null = null;
    if (canonicalPath) {
      link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      // The app's own path, under the address the site is served from.
      const path = `${import.meta.env.BASE_URL}${canonicalPath.replace(/^\/+/, '')}`;
      link.href = new URL(path, window.location.origin).toString();
    }

    return () => {
      if (description && meta && BASE_DESCRIPTION) meta.setAttribute('content', BASE_DESCRIPTION);
      link?.remove();
    };
  }, [description, canonicalPath]);
}

/** Closes a popover when the pointer goes down outside it, or on Escape. */
export function useDismiss(ref: RefObject<HTMLElement>, open: boolean, onDismiss: () => void) {
  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) onDismiss();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDismiss();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [ref, open, onDismiss]);
}
