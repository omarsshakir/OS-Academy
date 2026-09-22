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
