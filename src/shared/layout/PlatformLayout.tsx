import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import type { PlatformId } from '@/shared/platforms';
import { cx } from '@/shared/utilities/format';
import { recordVisit } from '@/shared/progress/activity';
import { useShell } from './ShellContext';

/**
 * The frame every learning platform shares: a sticky sidebar beside the page,
 * with an optional platform toolbar pinned above the content.
 *
 * On phones and tablets the sidebar is hidden and the same navigation is
 * portalled into the shell's drawer, so each platform defines its navigation
 * once. `dir` flips the whole frame — KurdishPath is Arabic-first, so its
 * sidebar sits on the right.
 *
 * Styling scopes come in two sizes:
 *   scopeClassName    wraps sidebar and content (TurkishPath, whose sidebar
 *                     uses its own design tokens)
 *   contentClassName  wraps only the page content (KurdishPath, whose global
 *                     element rules must not reach the shared sidebar)
 */
export function PlatformLayout({
  platform,
  label,
  sidebar,
  toolbar,
  children,
  dir = 'ltr',
  lang,
  scopeClassName,
  contentClassName,
  contentAttributes,
  visitTitle,
}: {
  platform: PlatformId;
  /** Accessible name of the platform navigation. */
  label: string;
  /** Renders the navigation; `close` dismisses the mobile drawer after a choice. */
  sidebar: (close?: () => void) => ReactNode;
  toolbar?: ReactNode;
  children: ReactNode;
  dir?: 'ltr' | 'rtl';
  lang?: string;
  scopeClassName?: string;
  contentClassName?: string;
  contentAttributes?: Record<string, string | undefined>;
  /** Fallback title for the activity feed when the page has not set one. */
  visitTitle?: string;
}) {
  const { drawerSlot, closeDrawer, sidebarCollapsed } = useShell();
  const location = useLocation();
  const main = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  // Announce navigation to keyboard and screen-reader users by moving focus to
  // the new page — but not on first load, which would skip the skip-link.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    main.current?.focus({ preventScroll: true });
  }, [location.pathname]);

  // The document language follows the platform (Turkish, Arabic-first Kurdish),
  // so screen readers pick the right voice and CSS casing follows the right
  // rules; the shell's own English regions carry lang="en".
  useEffect(() => {
    if (!lang) return undefined;
    const root = document.documentElement;
    const previous = root.lang;
    root.lang = lang;
    return () => {
      root.lang = previous;
    };
  }, [lang]);

  // Record the visit once the page has had a moment to set its own title. An
  // address the site does not have (its not-found page marks itself) is not
  // somewhere to continue from, so it is not recorded.
  useEffect(() => {
    const path = `${location.pathname}${location.search}`;
    const id = window.setTimeout(() => {
      if (document.querySelector('[data-not-found]')) return;
      const title = document.title.replace(/\s+[—–-]\s+OS Academy.*$/, '').trim();
      recordVisit(platform, path, title && !title.startsWith('OS Academy') ? title : (visitTitle ?? ''));
    }, 600);
    return () => window.clearTimeout(id);
  }, [platform, visitTitle, location.pathname, location.search]);

  return (
    <div
      className={cx('os-platform', scopeClassName)}
      data-sidebar={sidebarCollapsed ? 'collapsed' : 'expanded'}
      dir={dir}
      lang={lang}
    >
      <aside className="os-sidebar">
        <nav className="os-sidebar__inner" aria-label={label}>{sidebar()}</nav>
      </aside>

      <main id="os-main" ref={main} tabIndex={-1} className="os-platform__main">
        {toolbar && <div className="os-platform-toolbar">{toolbar}</div>}
        {contentClassName || contentAttributes ? (
          <div className={contentClassName} dir={dir} lang={lang} {...contentAttributes}>
            {children}
          </div>
        ) : children}
      </main>

      {drawerSlot && createPortal(
        <nav aria-label={label} dir={dir} lang={lang} className={scopeClassName}>
          {sidebar(closeDrawer)}
        </nav>,
        drawerSlot,
      )}
    </div>
  );
}
