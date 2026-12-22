import { defineConfig, type ProxyOptions } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

/**
 * OS Academy build.
 *
 * One Vite application serves all three learning platforms. Each platform is a
 * lazily-loaded route tree, so the home page never downloads the Programming
 * lesson data, the Turkish curriculum or the Kurdish exercise engine.
 *
 * The FastAPI backend (backend/) owns accounts, the Exam Hall and progress
 * sync. In development Vite proxies /api to it; in production the backend
 * serves the built `dist/` folder itself, so pages and API share one origin.
 *
 * `--mode pages` builds the public showcase for GitHub Pages instead (see
 * src/shared/showcase.ts), served from the repository's sub-path: whatever
 * OS_ACADEMY_BASE says (the Pages workflow sets it; empty means the domain's
 * root, as with a custom domain), else /OS-Academy/.
 */

const API_TARGET = process.env.OS_ACADEMY_API ?? 'http://127.0.0.1:8000';

const apiProxy: Record<string, ProxyOptions> = {
  '/api': { target: API_TARGET, changeOrigin: false },
};

const normalise = (id: string) => id.replace(/\\/g, '/');

/**
 * Which site a module belongs to exclusively. Each site has its own accounts,
 * and chunks made only of one site's modules are emitted under
 * assets/<site>/, which the backend serves only to that site's signed-in
 * learners.
 */
const SITE_MODULES: Array<[site: string, owns: (normalisedId: string) => boolean]> = [
  ['programming', (n) => n.includes('/src/AIGoPath/') || n.includes('/node_modules/codemirror/')],
  ['turkish', (n) => n.includes('/src/TurkishPath/')],
  ['kurdish', (n) => n.includes('/src/KurdishPath/')],
  ['english', (n) => n.includes('/src/EnglishPath/')],
];

/** The showcase's sub-path, with the leading and trailing slash Vite wants. */
function pagesBase(): string {
  const trimmed = (process.env.OS_ACADEMY_BASE ?? '/OS-Academy').replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? pagesBase() : '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  optimizeDeps: {
    // CodeMirror 5 modes and add-ons `require` the core. Pre-bundling them
    // together keeps a single CodeMirror instance, so the Python mode
    // registers on the editor the Exam Hall and Bug Bounty actually use.
    include: ['codemirror', 'codemirror/mode/python/python.js', 'codemirror/addon/edit/matchbrackets.js'],
  },
  server: {
    port: 5173,
    proxy: apiProxy,
    watch: {
      ignored: ['**/_archive/**', '**/backend/**', '**/dist/**'],
    },
  },
  preview: {
    port: 4173,
    proxy: apiProxy,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    // The Programming reference data (libraries, concept fusion) is several
    // megabytes of hand-written lessons. It is split per file and only loaded
    // on the page that needs it, so a large chunk here is expected.
    chunkSizeWarningLimit: 3200,
    rollupOptions: {
      output: {
        // Chunks made only of one site's code live under assets/<site>/. The
        // backend refuses that folder to anyone without that site's session.
        chunkFileNames: (chunk) => {
          const ids = chunk.moduleIds.map(normalise);
          const owner = ids.length > 0 ? SITE_MODULES.find(([, owns]) => ids.every(owns)) : undefined;
          return owner ? `assets/${owner[0]}/[name]-[hash].js` : 'assets/[name]-[hash].js';
        },
        manualChunks(id) {
          const n = normalise(id);
          if (/\/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler|@remix-run)\//.test(n)) return 'react';
          if (n.includes('/node_modules/lucide-react/')) return 'icons';
          // The showcase has no course applications, so these would be empty.
          if (mode === 'pages') return undefined;
          if (n.includes('/src/TurkishPath/content/')) return 'turkish-curriculum';
          if (n.includes('/src/EnglishPath/content/')) return 'english-curriculum';
          if (n.includes('/node_modules/codemirror/')) return 'programming-codemirror';
          if (n.includes('/node_modules/')) return 'vendor';
          return undefined;
        },
      },
    },
  },
}));
