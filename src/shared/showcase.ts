/**
 * The GitHub Pages showcase (`npm run build:pages`).
 *
 * GitHub Pages serves files and nothing else, so it cannot run the academy's
 * server, which draws, times and grades the examinations. So the showcase does
 * not pretend to be the platform: it is the home page, the catalogue, each
 * course's page and the academy pages. Wherever the real site would open a
 * lesson or an examination, the showcase says where the full platform runs
 * (APP_URL below) instead, and it never calls the API.
 *
 * SHOWCASE is a build-time constant (Vite replaces import.meta.env.MODE), so
 * the bundler drops whichever branch a build does not use: the showcase ships
 * none of the course applications, and the normal build none of this.
 */
export const SHOWCASE = import.meta.env.MODE === 'pages';

/**
 * Where the full platform runs, for the showcase's links: VITE_APP_URL at
 * build time, without a trailing slash. Empty when the platform is not
 * deployed at a public address, and then the showcase says so.
 */
export const APP_URL = SHOWCASE
  ? (import.meta.env.VITE_APP_URL ?? '').trim().replace(/\/+$/, '')
  : '';

/** A path on the full platform, or null when there is no public one to link to. */
export function fullPlatformUrl(path: string): string | null {
  if (!/^https:\/\//.test(APP_URL)) return null;
  return `${APP_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * A file from public/, at the address the site is served from: `/brand/x.png`
 * on the academy's own server, `/OS-Academy/brand/x.png` on GitHub Pages.
 */
export function publicUrl(file: string): string {
  return `${import.meta.env.BASE_URL}${file.replace(/^\/+/, '')}`;
}
