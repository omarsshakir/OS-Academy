/**
 * TurkishPath's routing, mounted at /turkish inside OS Academy.
 *
 * TurkishPath was written as a whole site: every link is absolute (`/alphabet`,
 * `/lesson/${id}`, `navigate('/review')`) and recommendation/search records
 * store hrefs the same way. Rather than rewrite hundreds of call sites, every
 * Turkish module imports its router primitives from here. This module re-exports
 * react-router-dom unchanged except for the four primitives that take a
 * destination, which resolve absolute paths inside the Turkish platform.
 *
 * Relative paths, numbers (history deltas) and paths already under /turkish
 * pass through untouched.
 */
import { forwardRef } from 'react';
import {
  Link as RouterLink,
  NavLink as RouterNavLink,
  Navigate as RouterNavigate,
  useNavigate as useRouterNavigate,
  type LinkProps,
  type NavLinkProps,
  type NavigateOptions,
  type NavigateProps,
  type To,
} from 'react-router-dom';

export * from 'react-router-dom';

export const TURKISH_BASE = '/turkish';

/** Resolves a TurkishPath-absolute destination to its OS Academy URL. */
export function turkishPath(to: To): To {
  if (typeof to === 'string') {
    if (!to.startsWith('/')) return to;
    if (to === TURKISH_BASE || to.startsWith(`${TURKISH_BASE}/`) || to.startsWith(`${TURKISH_BASE}?`) || to.startsWith(`${TURKISH_BASE}#`)) {
      return to;
    }
    if (to === '/') return TURKISH_BASE;
    if (to.startsWith('/?') || to.startsWith('/#')) return `${TURKISH_BASE}${to.slice(1)}`;
    return `${TURKISH_BASE}${to}`;
  }
  if (to.pathname && to.pathname.startsWith('/')) {
    return { ...to, pathname: turkishPath(to.pathname) as string };
  }
  return to;
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function TurkishLink(props, ref) {
  return <RouterLink ref={ref} {...props} to={turkishPath(props.to)} />;
});

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(function TurkishNavLink(props, ref) {
  return <RouterNavLink ref={ref} {...props} to={turkishPath(props.to)} />;
});

export function Navigate(props: NavigateProps) {
  return <RouterNavigate {...props} to={turkishPath(props.to)} />;
}

export function useNavigate() {
  const navigate = useRouterNavigate();
  return (to: To | number, options?: NavigateOptions) => {
    if (typeof to === 'number') {
      navigate(to);
      return;
    }
    navigate(turkishPath(to), options);
  };
}
