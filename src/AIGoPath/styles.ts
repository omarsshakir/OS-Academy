/*
 * AIGoPath's stylesheets, in their original order. PostCSS scopes each one to
 * .ap-scope (see scripts/postcss/scope-legacy-css.js); the *.scoped.css files
 * are written for OS Academy and already scoped.
 */
import './legacy/styles/style.css';
import './legacy/styles/fundamentals.css';
import './legacy/styles/oop.css';
import './legacy/styles/bug-bounty.css';
import './legacy/styles/exam.css';
import './legacy/styles/category-themes.scoped.css';
import './legacy/styles/defaults.scoped.css';
import './legacy/styles/overrides.scoped.css';

/*
 * public/course-files/programming/, not public/programming/: GitHub Pages
 * redirects a folder's address to the folder, so a folder of the build must
 * never share its name with a page of the site (here, /programming).
 */
export const PROGRAMMING_ASSETS = `${import.meta.env.BASE_URL}course-files/programming/`;

/** Resolves the `{{assets}}` placeholder the migrated fragments use for images. */
export const withAssets = (html: string) => html.split('{{assets}}').join(PROGRAMMING_ASSETS);

export const PYODIDE_WORKER_URL = `${PROGRAMMING_ASSETS}workers/pyodide-worker.js`;
