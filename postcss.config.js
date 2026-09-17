import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import scopeLegacyCss from './scripts/postcss/scope-legacy-css.js';

/**
 * The Programming (AIGoPath) and Kurdish (KurdishPath) stylesheets were written
 * for standalone pages, so they style `:root`, `body` and bare class names like
 * `.btn` and `.card`. `scopeLegacyCss` rewrites every selector in those files
 * to live under the platform's wrapper element, which lets all three platforms
 * share one document without their CSS leaking into each other or the shell.
 */
export default {
  plugins: [
    tailwindcss(),
    autoprefixer(),
    scopeLegacyCss({
      rules: [
        {
          test: /\/src\/programming\/legacy\/styles\/(?!.*\.scoped\.css$)[^/]+\.css$/,
          scope: '.ap-scope',
          keyframePrefix: 'ap-',
          htmlAttributes: ['data-theme'],
          scopeAttributes: [],
          // Section stylesheets used to redefine the palette on :root, and each
          // was only loaded on its own pages. Scoped, each one applies only
          // where the page declares the matching data-ap-theme.
          rootSelectorByFile: {
            'fundamentals.css': '.ap-scope[data-ap-theme="fundamentals"]',
            'oop.css': '.ap-scope[data-ap-theme="objects"]',
            'bug-bounty.css': '.ap-scope[data-ap-theme="bug-bounty"]',
            'exam.css': '.ap-scope[data-ap-theme="exam"]',
          },
        },
        {
          test: /\/src\/kurdish\/legacy\/styles\/(?!.*\.scoped\.css$).+\.css$/,
          scope: '.ku-scope',
          keyframePrefix: 'ku-',
          htmlAttributes: ['data-theme'],
          scopeAttributes: ['data-section', 'dir'],
        },
      ],
    }),
  ],
};
