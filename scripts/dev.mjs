/**
 * npm run dev — OS Academy for development.
 *
 * Starts both halves of the application and prefixes their output:
 *
 *   api   the FastAPI examination server on http://127.0.0.1:8000, reloading
 *         on Python changes (the Exam Hall and the language examinations)
 *   web   the Vite dev server on http://localhost:5173, with hot reload; it
 *         proxies /api to the api process
 *
 * Open http://localhost:5173. Ctrl+C stops both.
 *
 * If Python is not available the web app still starts: every lesson works
 * without the server (progress is kept in the browser), and the examination
 * pages explain that the server is offline.
 */
import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PYTHON = process.env.PYTHON ?? (process.platform === 'win32' ? 'python' : 'python3');
const COLORS = { api: '\x1b[35m', web: '\x1b[36m' };
const RESET = '\x1b[0m';

const children = new Map();
let stopping = false;

function log(name, text) {
  const prefix = `${COLORS[name] ?? ''}${name.padEnd(3)}${RESET} │ `;
  for (const line of text.split(/\r?\n/)) {
    if (line.trim()) process.stdout.write(`${prefix}${line}\n`);
  }
}

function start(name, command, args, env = {}) {
  const child = spawn(command, args, {
    cwd: ROOT,
    // Keep the tools' colours through the pipe, unless the user asked for none.
    env: { ...process.env, ...(process.env.NO_COLOR ? {} : { FORCE_COLOR: '1' }), ...env },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  children.set(name, child);
  child.stdout.on('data', (chunk) => log(name, chunk.toString()));
  child.stderr.on('data', (chunk) => log(name, chunk.toString()));
  child.on('error', (error) => {
    children.delete(name);
    if (name === 'api') {
      log('api', `Could not start Python (${PYTHON}): ${error.message}`);
      log('api', 'Install Python 3.11+ and run: python -m pip install -r backend/requirements.txt');
      log('api', 'Continuing without the examination server. Set PYTHON=<path> to use another interpreter.');
    } else {
      log(name, error.message);
      stop(1);
    }
  });
  child.on('exit', (code, signal) => {
    children.delete(name);
    if (stopping) return;
    log(name, `exited (${signal ?? code})`);
    if (name === 'web') stop(code ?? 1);
  });
  return child;
}

function kill(child) {
  if (child.exitCode !== null) return;
  if (process.platform === 'win32') {
    // uvicorn --reload runs a worker process; take the whole tree down so
    // nothing keeps port 8000 busy.
    spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    child.kill('SIGTERM');
  }
}

function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children.values()) kill(child);
  process.exit(code);
}

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));

// The home page reads course sizes from catalogs generated from the content.
const catalogs = spawnSync(process.execPath, ['scripts/generate-catalogs.mjs'], { cwd: ROOT, stdio: 'inherit' });
if (catalogs.status !== 0) process.exit(catalogs.status ?? 1);

start('api', PYTHON, ['backend/run.py', '--reload'], {
  // In development the web app comes from Vite; don't serve an old build.
  ALGOPATH_SERVE_STATIC: '0',
  PYTHONUNBUFFERED: '1',
  // Output is read through a pipe and decoded as UTF-8. On Windows, Python
  // otherwise writes pipes in the ANSI code page: "—" arrives as "�", and
  // Arabic or Kurdish text in a log line cannot be written at all.
  PYTHONIOENCODING: 'utf-8',
});
start('web', process.execPath, [path.join('node_modules', 'vite', 'bin', 'vite.js')]);

// Vite picks the next free port when 5173 is taken, so point at its own
// "Local:" line rather than printing an address that may be wrong.
console.log('\n  OS Academy (development) — open the "Local:" address printed by web below.\n');
