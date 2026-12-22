/**
 * The GitHub Pages showcase (`npm run build:pages`).
 *
 * GitHub Pages serves files and nothing else, so it cannot run the academy's
 * server, which owns accounts, lessons, examinations and progress. The
 * showcase is the public half of the site: the home page, the catalogue,
 * each course's page and the academy pages. Everything that needs an account
 * is replaced by a page saying where it lives, and the showcase never calls
 * the API.
 *
 * SHOWCASE is a build-time constant (Vite replaces import.meta.env.MODE), so
 * the bundler drops whichever branch a build does not use: the showcase ships
 * none of the course applications, and the normal build none of this.
 */
export const SHOWCASE = import.meta.env.MODE === 'pages';

/**
 * A file from public/, at the address the site is served from: `/brand/x.png`
 * on the academy's own server, `/OS-Academy/brand/x.png` on GitHub Pages.
 */
export function publicUrl(file: string): string {
  return `${import.meta.env.BASE_URL}${file.replace(/^\/+/, '')}`;
}
