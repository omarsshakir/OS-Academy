import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from 'react';
import { readJson, readRaw, writeRaw } from '@/shared/utilities/storage';

/**
 * One theme for the whole academy.
 *
 * AIGoPath, TurkishPath and KurdishPath each had their own switch and their own
 * storage key. They now all follow this provider, which writes the resolved
 * theme to <html> in every form the three platforms understand:
 *
 *   data-theme="light" | "dark"   AIGoPath and KurdishPath stylesheets
 *   class="dark"                  TurkishPath's Tailwind `dark:` variants
 *   color-scheme                  native form controls and scrollbars
 *
 * The first visit inherits whichever choice the learner had already made on
 * one of the original sites, so nobody's preference is lost in the merge.
 */

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'os-academy:theme';
const SWEEP_MS = 700;

const isPreference = (value: unknown): value is ThemePreference => (
  value === 'light' || value === 'dark' || value === 'system'
);

export function readThemePreference(): ThemePreference {
  const stored = readRaw(THEME_STORAGE_KEY);
  if (isPreference(stored)) return stored;

  // Migrate a choice made on one of the original sites.
  const aigopath = readRaw('algopath-theme');
  if (aigopath === 'light' || aigopath === 'dark') return aigopath;
  const turkish = readJson<{ theme?: unknown } | null>('turkishpath:v1:settings', null)?.theme;
  if (isPreference(turkish)) return turkish;
  const kurdish = readJson<unknown>('skk:v1:theme', null);
  if (isPreference(kurdish)) return kurdish;

  // AIGoPath — the academy's design reference — is dark first.
  return 'dark';
}

const systemPrefersDark = () => (
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches
);

export function resolveTheme(preference: ThemePreference, systemDark = systemPrefersDark()): ResolvedTheme {
  if (preference === 'system') return systemDark ? 'dark' : 'light';
  return preference;
}

export function applyTheme(resolved: ResolvedTheme): void {
  const html = document.documentElement;
  html.setAttribute('data-theme', resolved);
  html.classList.toggle('dark', resolved === 'dark');
  html.style.colorScheme = resolved;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', resolved === 'dark' ? '#07111f' : '#f7f9fc');
}

const prefersReducedMotion = () => (
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
);

interface ThemeValue {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
  /** Flips between light and dark, with AIGoPath's page-wide colour sweep. */
  toggle: () => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>(readThemePreference);
  const [systemDark, setSystemDark] = useState<boolean>(systemPrefersDark);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const resolved = resolveTheme(preference, systemDark);

  useEffect(() => {
    applyTheme(resolved);
  }, [resolved]);

  const setPreference = useCallback((next: ThemePreference) => {
    if (!prefersReducedMotion()) {
      const html = document.documentElement;
      html.classList.add('theme-transitioning');
      window.setTimeout(() => html.classList.remove('theme-transitioning'), SWEEP_MS);
    }
    writeRaw(THEME_STORAGE_KEY, next);
    setPreferenceState(next);
  }, []);

  const toggle = useCallback(() => {
    setPreference(resolved === 'dark' ? 'light' : 'dark');
  }, [resolved, setPreference]);

  const value = useMemo<ThemeValue>(
    () => ({ preference, resolved, setPreference, toggle }),
    [preference, resolved, setPreference, toggle],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>');
  return context;
}
