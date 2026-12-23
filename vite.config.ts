import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

/**
 * OS Academy build: a static site for GitHub Pages.
 *
 * One Vite application holds the academy and its four courses. Each course is
 * a lazily-loaded route tree, so the home page never downloads the Programming
 * lesson data, the Turkish curriculum or the Kurdish exercise engine. There is
 * no server: lessons, progress and examinations all run in the browser.
 *
 * The build is served from the repository's sub-path on GitHub Pages: whatever
 * OS_ACADEMY_BASE says (empty means the domain's root, as with a custom
 * domain), else /OS-Academy/. `npm run dev` serves from / for convenience;
 * `npm run preview` serves the build from its real sub-path.
 */

/** The sub-path, with the leading and trailing slash Vite wants. */
function pagesBase(): string {
  const trimmed = (process.env.OS_ACADEMY_BASE ?? '/OS-Academy').replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

/**
 * The Exam Hall's bank. Every file the build uses is published with the site,
 * answers and explanations included, so the default is the ten-question public
 * sample. EXAM_HALL_BANK names another file only when a build is meant to
 * publish that bank.
 */
const SAMPLE_BANK = path.resolve(__dirname, 'src/AIGoPath/exam/questions.sample.json');

function examHallBank(): string {
  const chosen = (process.env.EXAM_HALL_BANK ?? '').trim();
  if (!chosen) return SAMPLE_BANK;
  const file = path.resolve(chosen);
  if (!existsSync(file)) throw new Error(`EXAM_HALL_BANK names ${file}, which does not exist.`);
  const questions = JSON.parse(readFileSync(file, 'utf8')) as unknown;
  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error(`EXAM_HALL_BANK names ${file}, which is not a list of questions.`);
  }
  console.warn(`\n  Exam Hall bank: ${file} (${questions.length} questions).`
    + '\n  It is published with the site, answers and explanations included.\n');
  return file;
}

const normalise = (id: string) => id.replace(/\\/g, '/');

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? pagesBase() : '/',
  plugins: [react()],
  resolve: {
    alias: [
      { find: '@exam-hall-bank', replacement: command === 'build' ? examHallBank() : SAMPLE_BANK },
      { find: '@', replacement: path.resolve(__dirname, 'src') },
    ],
  },
  optimizeDeps: {
    // CodeMirror 5 modes and add-ons `require` the core. Pre-bundling them
    // together keeps a single CodeMirror instance, so the Python mode
    // registers on the editor the Exam Hall and Bug Bounty actually use.
    include: ['codemirror', 'codemirror/mode/python/python.js', 'codemirror/addon/edit/matchbrackets.js'],
  },
  server: {
    port: 5173,
    watch: {
      ignored: ['**/_archive/**', '**/backend/**', '**/dist/**'],
    },
  },
  preview: {
    port: 4173,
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
        manualChunks(id) {
          const n = normalise(id);
          if (/\/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler|@remix-run)\//.test(n)) return 'react';
          if (n.includes('/node_modules/lucide-react/')) return 'icons';
          // One file per examination level, downloaded when that level is sat.
          const bank = /\/src\/generated\/exam-banks\/([a-z]+)\/([a-z0-9]+)\.json$/.exec(n);
          if (bank) return `exam-${bank[1]}-${bank[2]}`;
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
