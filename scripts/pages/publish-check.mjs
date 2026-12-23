/**
 * Checks a build before it is published: every file of dist/ becomes public
 * on GitHub Pages, so this looks through all of them for what must not be.
 *
 *   node scripts/pages/publish-check.mjs            (checks dist/)
 *   node scripts/pages/publish-check.mjs some/dir
 *
 * It fails on:
 *
 *   - files that are never meant for the web: .env files, databases (by name
 *     or by content), Python sources, source maps, private keys, a
 *     questions.json, anything from backend/;
 *   - credentials: GitHub, OpenAI, Anthropic, AWS, Google, Slack and
 *     Cloudflare token shapes, and private-key blocks;
 *   - personal e-mail addresses (gmail.com, outlook.com and the like), and
 *     this machine's own git e-mail address wherever it appears;
 *   - analytics and tracking loaders (Google Analytics and Tag Manager,
 *     Facebook, Hotjar, Segment, Plausible, Clarity), which the site does not
 *     use;
 *   - a script that fetches /api/ (there is no server), or one that names a
 *     Cloudflare Worker when the build was not given one;
 *   - the private Exam Hall bank: when backend/questions.json is on this
 *     machine and the build was not told to publish it (EXAM_HALL_BANK), none
 *     of its explanations or titles may be anywhere in the build.
 *
 * It also lists the other hosts the build refers to, for the record.
 *
 * It prints counts and file names only, never a match itself, so its output
 * is safe in a CI log.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, openSync, readSync, closeSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TARGET = path.resolve(ROOT, process.argv[2] ?? 'dist');
const PRIVATE_HALL_BANK = path.join(ROOT, 'backend', 'questions.json');
const TEXT = new Set(['.js', '.mjs', '.html', '.json', '.css', '.txt', '.map', '.svg', '.xml', '.webmanifest', '.md', '']);

if (!existsSync(TARGET) || !statSync(TARGET).isDirectory()) {
  console.error(`\n  ${path.relative(ROOT, TARGET) || TARGET} is not a build. Run \`npm run build\` first.\n`);
  process.exit(1);
}

const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else files.push(full);
  }
};
walk(TARGET);

const where = (file) => path.relative(TARGET, file).split(path.sep).join('/');
const problems = [];
const notes = [];

/* ---- files that are never published ---------------------------------- */
const FORBIDDEN_NAMES = [
  [/(?:^|\/)\.env(?:\.|$)/i, 'an environment file'],
  [/\.(?:db|sqlite3?|db-wal|db-shm|db-journal)$/i, 'a database'],
  [/\.py[cdo]?$/i, 'Python source'],
  [/\.map$/i, 'a source map'],
  [/\.(?:pem|key|p12|pfx|crt)$/i, 'a key or certificate'],
  [/(?:^|\/)questions\.json$/i, 'an Exam Hall bank file'],
  // The repository's own private folders, at the root of the build.
  // (course-files/programming/workers/ is the public Pyodide worker, and is meant to be there.)
  [/^(?:backend|workers|prompts|backups|outbox)\//i, 'a private folder'],
  [/(?:^|\/)seed_accounts/i, 'an accounts seed file'],
];
for (const file of files) {
  const name = where(file);
  for (const [pattern, what] of FORBIDDEN_NAMES) {
    if (pattern.test(name)) problems.push(`${name} is ${what}`);
  }
  // A database under any name.
  if (statSync(file).size >= 16) {
    const fd = openSync(file, 'r');
    const head = Buffer.alloc(16);
    readSync(fd, head, 0, 16, 0);
    closeSync(fd);
    if (head.toString('latin1') === 'SQLite format 3\0') problems.push(`${name} is an SQLite database`);
  }
}

const texts = files
  .filter((file) => TEXT.has(path.extname(file).toLowerCase()))
  .map((file) => ({ file, text: readFileSync(file, 'utf8') }));

/**
 * Placeholders the lessons teach with, reviewed one by one: none is a real
 * credential or anyone's address. The security lessons show what a leaked key
 * looks like (AKIAIOSFODNN7EXAMPLE is the example key from Amazon's own
 * documentation), the Slack lesson leaves its token for the learner to fill
 * in, and two Python exercises count the mail domains in a made-up list of
 * people. Anything else these patterns find still fails the check.
 */
const TEACHING_EXAMPLES = new Set([
  'AKIAIOSFODNN7EXAMPLE',
  'AKIAABCD1234EFGH5678',
  'xoxb-your-bot-token-here',
  'alice@gmail.com', 'bob@yahoo.com', 'carol@gmail.com', 'dave@outlook.com', 'erin@yahoo.com',
  'sara@mail.com',
]);

function count(pattern, label, { fail = true } = {}) {
  for (const { file, text } of texts) {
    const found = (text.match(new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`)) ?? [])
      .filter((match) => !TEACHING_EXAMPLES.has(match.toLowerCase()) && !TEACHING_EXAMPLES.has(match));
    if (found.length) (fail ? problems : notes).push(`${where(file)} carries ${found.length} ${label}`);
  }
}

/* ---- credentials ------------------------------------------------------- */
const SECRETS = [
  [/\bghp_[A-Za-z0-9]{36}\b|\bgithub_pat_[A-Za-z0-9_]{60,}\b|\bgh[osur]_[A-Za-z0-9]{36}\b/, 'GitHub token(s)'],
  [/\bsk-(?:proj-|ant-)?[A-Za-z0-9_-]{32,}\b/, 'API key(s) shaped like OpenAI or Anthropic keys'],
  [/\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/, 'AWS access key id(s)'],
  [/\bAIza[0-9A-Za-z_-]{35}\b/, 'Google API key(s)'],
  [/\bxox[abprs]-[A-Za-z0-9-]{10,}\b/, 'Slack token(s)'],
  [/-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/, 'private key block(s)'],
  [/\b(?:CLOUDFLARE_API_TOKEN|CF_API_TOKEN|ALGOPATH_SECRET_KEY|ALGOPATH_DATABASE_URL)\b\s*[=:]\s*["']?[A-Za-z0-9_\-:/@.]{12,}/, 'server credential assignment(s)'],
];
for (const [pattern, label] of SECRETS) count(pattern, label);

/* ---- personal e-mail addresses --------------------------------------- */
const PERSONAL = /\b[A-Za-z0-9._%+-]+@(?:gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|icloud|me|mac|aol|proton|protonmail|pm|gmx|yandex|mail|zoho|qq|163|126)\.[a-z.]{2,6}\b/i;
count(PERSONAL, 'personal e-mail address(es)');
let ownEmail = '';
try {
  ownEmail = execFileSync('git', ['config', 'user.email'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
} catch { /* no git, or no address configured */ }
if (ownEmail) {
  for (const { file, text } of texts) {
    if (text.toLowerCase().includes(ownEmail.toLowerCase())) problems.push(`${where(file)} carries this machine's git e-mail address`);
  }
}
// Any other address, for the record: e.g. a licence notice in a vendor library.
const OTHER_EMAIL = /\b[A-Za-z0-9._%+-]+@(?!example\.(?:com|org|net)\b)[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[a-z]{2,}\b/g;
let otherEmails = 0;
for (const { text } of texts) otherEmails += (text.match(OTHER_EMAIL) ?? []).filter((m) => !PERSONAL.test(m)).length;

/* ---- tracking -------------------------------------------------------- */
const TRACKERS = /googletagmanager\.com\/gtag|google-analytics\.com\/(?:analytics|ga|collect)|connect\.facebook\.net|static\.hotjar\.com|cdn\.segment\.com|plausible\.io\/js|clarity\.ms\/tag|\bgtag\(\s*['"]config/;
count(TRACKERS, 'analytics or tracking loader(s)');

/* ---- no server -------------------------------------------------------- */
count(/fetch\(\s*[`'"][^`'"\n]*\/api\//, 'request(s) to a server API');
const configuredWorkers = Boolean((process.env.VITE_TUTOR_URL ?? '').trim() || (process.env.VITE_KURDISH_TTS_URL ?? '').trim());
if (!configuredWorkers) count(/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev/i, 'Cloudflare Worker address(es), though none was configured');

/* ---- the private Exam Hall bank -------------------------------------- */
const squash = (value) => String(value ?? '').split(/\s+/).filter(Boolean).join(' ');
/**
 * The longest stretch of a text that a bundler writes out unchanged: quotes,
 * backslashes, line breaks and non-ASCII letters may be escaped inside a
 * JavaScript string, so a probe never spans one.
 */
function probe(value, min) {
  const [longest = ''] = squash(value)
    .split(/[^\x20-\x7e]|["'`\\]/)
    .map((part) => part.trim())
    .sort((a, b) => b.length - a.length);
  return longest.length >= min ? longest : null;
}

let hallChecked = 0;
const chosenBank = (process.env.EXAM_HALL_BANK ?? '').trim();
const publishingPrivate = chosenBank && path.resolve(chosenBank) === PRIVATE_HALL_BANK;
if (!existsSync(PRIVATE_HALL_BANK)) {
  notes.push('skipped the private Exam Hall bank check (backend/questions.json is not on this machine)');
} else if (publishingPrivate) {
  notes.push('EXAM_HALL_BANK names backend/questions.json: this build publishes the full Exam Hall bank, answers included');
} else {
  const hall = JSON.parse(readFileSync(PRIVATE_HALL_BANK, 'utf8'));
  const probes = hall.flatMap((q) => [probe(q.explanation, 30), probe(q.description, 40)]).filter(Boolean);
  const squashed = texts.map(({ file, text }) => ({ file, text: squash(text) }));
  for (const { file, text } of squashed) {
    const found = probes.filter((part) => text.includes(part)).length;
    if (found > 0) problems.push(`${where(file)} carries ${found} passage(s) of the private Exam Hall bank`);
  }
  hallChecked = probes.length;
}

/* ---- the record -------------------------------------------------------- */
const hosts = new Map();
for (const { text } of texts) {
  for (const [, host] of text.matchAll(/https:\/\/([a-z0-9.-]+\.[a-z]{2,})(?=[/"'`\s)])/gi)) {
    hosts.set(host.toLowerCase(), (hosts.get(host.toLowerCase()) ?? 0) + 1);
  }
}

const label = path.relative(ROOT, TARGET) || TARGET;
if (problems.length > 0) {
  console.error(`\n  ${label} must not be published as it is:\n${problems.map((p) => `    - ${p}`).join('\n')}\n`);
  process.exit(1);
}
console.log(`  ok  ${files.length} files in ${label}: no private file, credential, personal address or tracker`
  + (hallChecked ? `, and none of ${hallChecked} passages of the private Exam Hall bank` : ''));
for (const note of notes) console.log(`  --  ${note}`);
if (otherEmails) console.log(`  --  ${otherEmails} other e-mail-shaped string(s), none on a personal mail domain`);
const top = [...hosts].sort((a, b) => b[1] - a[1]);
console.log(`  --  ${top.length} https host(s) named in the build (links in lessons included); most named: `
  + top.slice(0, 12).map(([host, n]) => `${host} (${n})`).join(', '));
