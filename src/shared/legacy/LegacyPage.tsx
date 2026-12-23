import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { useNavigate, type NavigateFunction } from 'react-router-dom';
import { ErrorState } from '@/shared/components/States';
import { createLifecycle, type Lifecycle } from './lifecycle';

/**
 * Hosts a page built with plain DOM code — AIGoPath's lesson player and Exam
 * Hall, and every KurdishPath page — inside React.
 *
 * The host owns three things the standalone sites got from full page loads:
 *
 *   1. A fresh container per mount. Page renderers are async (they fetch data
 *      and then write HTML); a renderer still running when the page changes
 *      writes into a detached container instead of the new page.
 *   2. Cleanup. The renderer receives a Lifecycle and may return a function;
 *      both run on unmount (see lifecycle.ts).
 *   3. Navigation. Plain `<a href>` links inside the page are routed through
 *      React Router instead of reloading the application, and `#section`
 *      links scroll within the page. The pages write their links from the
 *      site's root (`/kurdish/grammar`); the host adds the address the site
 *      is served from (`/OS-Academy/kurdish/grammar` on GitHub Pages), so a
 *      link opened in a new tab or copied goes to the right place too.
 */

/** Where the site is served from, with a trailing slash: `/` or `/OS-Academy/`. */
const BASE = import.meta.env.BASE_URL;

/** Adds the site's base to every root-relative link under `root`. */
function rebaseLinks(root: ParentNode) {
  if (BASE === '/') return;
  root.querySelectorAll<HTMLAnchorElement>('a[href^="/"]').forEach((anchor) => {
    const href = anchor.getAttribute('href') ?? '';
    if (href.startsWith('//') || href.startsWith(BASE) || `${href}/` === BASE) return;
    anchor.setAttribute('href', `${BASE}${href.slice(1)}`);
  });
}

export interface LegacyContext {
  params: Record<string, string | undefined>;
  navigate: NavigateFunction;
  life: Lifecycle;
}

export type LegacyCleanup = void | (() => void);
export type LegacyRender = (
  container: HTMLElement,
  context: LegacyContext,
) => LegacyCleanup | Promise<LegacyCleanup>;

export function LegacyPage({
  render,
  html,
  params = {},
  className,
  bodyClass,
}: {
  render?: LegacyRender;
  /** Static markup inserted before `render` runs. */
  html?: string;
  params?: Record<string, string | undefined>;
  className?: string;
  /** A class the page's CSS expects on <body> while it is shown. */
  bodyClass?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const navigateRef = useRef(navigate);
  const [error, setError] = useState<Error | null>(null);
  const paramsKey = JSON.stringify(params);

  useEffect(() => {
    navigateRef.current = navigate;
  }, [navigate]);

  useLayoutEffect(() => {
    const root = host.current;
    if (!root) return undefined;

    const container = document.createElement('div');
    container.className = 'os-legacy-root';
    if (html) container.innerHTML = html;
    rebaseLinks(container);
    // The renderers write their markup later, and again as the page changes.
    const links = new MutationObserver(() => rebaseLinks(container));
    links.observe(container, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    root.appendChild(container);
    if (bodyClass) document.body.classList.add(bodyClass);

    const life = createLifecycle();
    let cleanup: LegacyCleanup;
    setError(null);

    const context: LegacyContext = {
      params: JSON.parse(paramsKey) as Record<string, string | undefined>,
      navigate: (...args: Parameters<NavigateFunction>) => (navigateRef.current as (...a: unknown[]) => void)(...args),
      life,
    } as LegacyContext;

    try {
      const result = render?.(container, context);
      if (result instanceof Promise) {
        result
          .then((value) => {
            if (life.active) cleanup = value;
            else if (typeof value === 'function') value();
          })
          .catch((err: unknown) => {
            if (!life.active) return;
            console.error('[OS Academy] page failed to load', err);
            setError(err instanceof Error ? err : new Error(String(err)));
          });
      } else {
        cleanup = result;
      }
    } catch (err) {
      console.error('[OS Academy] page failed to render', err);
      setError(err instanceof Error ? err : new Error(String(err)));
    }

    return () => {
      links.disconnect();
      life.dispose();
      if (typeof cleanup === 'function') {
        try {
          cleanup();
        } catch (err) {
          console.warn('[OS Academy] page cleanup failed', err);
        }
      }
      if (bodyClass) document.body.classList.remove(bodyClass);
      container.remove();
    };
  }, [render, html, paramsKey, bodyClass]);

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = (event.target as HTMLElement).closest('a[href]') as HTMLAnchorElement | null;
    if (!anchor || !host.current?.contains(anchor)) return;
    if (anchor.target && anchor.target !== '_self') return;
    if (anchor.hasAttribute('download')) return;

    const raw = anchor.getAttribute('href') ?? '';
    if (raw.startsWith('#')) {
      const target = raw.length > 1 ? document.getElementById(decodeURIComponent(raw.slice(1))) : null;
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(window.history.state, '', raw);
      }
      return;
    }

    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    // A path outside the site (another project on the same host) is not ours to route.
    if (!`${url.pathname}/`.startsWith(BASE)) return;
    event.preventDefault();
    const path = `/${url.pathname.slice(BASE.length)}`;
    navigateRef.current(`${path}${url.search}${url.hash}`);
  };

  return (
    // Delegation for the page's links, which are keyboard-activated natively.
    <div ref={host} className={className} onClick={onClick}>
      {error && (
        <ErrorState
          title="This page could not be loaded"
          message={error.message || 'Check your connection and try again.'}
          onRetry={() => window.location.reload()}
        />
      )}
    </div>
  );
}
