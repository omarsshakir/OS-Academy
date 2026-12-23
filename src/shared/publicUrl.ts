/**
 * A file from public/, at the address the site is served from: `/brand/x.png`
 * in development, `/OS-Academy/brand/x.png` on GitHub Pages (the build's base
 * path, vite.config.ts).
 */
export function publicUrl(file: string): string {
  return `${import.meta.env.BASE_URL}${file.replace(/^\/+/, '')}`;
}
