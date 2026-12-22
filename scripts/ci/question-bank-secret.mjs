/**
 * Carries the Exam Hall bank into CI as repository secrets.
 *
 *   node scripts/ci/question-bank-secret.mjs encode   (your machine)
 *   node scripts/ci/question-bank-secret.mjs decode   (CI)
 *
 * backend/questions.json holds answer keys, so it is never committed, not
 * even encrypted. CI still needs it: the API, load and end-to-end suites are
 * written against the real 300-question bank, not the ten-question sample.
 *
 * GitHub limits one Actions secret to 48 KB. The bank is about 370 KB, and
 * about 90 KB once compressed, so it travels as several secrets. The file is
 * Brotli-compressed, base64-encoded and cut into parts named
 * EXAM_HALL_QUESTIONS_1, EXAM_HALL_QUESTIONS_2, and so on.
 *
 * Each part starts with a header, `<part>/<total>:<sha256 of the file>:`, so
 * decoding catches a part that is missing, out of order, left over from an
 * earlier upload, or cut short by a paste. The file it writes is byte-for-byte
 * the one that was encoded, checked against that hash.
 *
 * encode  writes each part to its own file in a new folder outside the
 *         repository and prints the paths. Paste each file's contents into the
 *         secret of the same name (GitHub: Settings > Secrets and variables >
 *         Actions), then delete the folder.
 * decode  reads the parts from the environment and writes
 *         backend/questions.json.
 */
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BANK = path.join(ROOT, 'backend', 'questions.json');
const PREFIX = 'EXAM_HALL_QUESTIONS_';
// GitHub's limit is 48 KB (49,152 bytes) a secret. This leaves room for the
// header and for a stray newline from the paste.
const PART_CHARS = 47_000;
// The workflow passes this many secrets to the decode step. Raise both
// together if the bank ever outgrows them.
const MAX_PARTS = 4;

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

function fail(message) {
  // On GitHub Actions this shows as an annotation on the run.
  console.error(process.env.GITHUB_ACTIONS ? `::error::${message}` : `\n  ${message}\n`);
  process.exit(1);
}

function checkBank(buf, where) {
  let questions;
  try {
    questions = JSON.parse(buf.toString('utf8'));
  } catch (err) {
    fail(`${where} is not valid JSON: ${err.message}`);
  }
  if (!Array.isArray(questions) || questions.length === 0) {
    fail(`${where} is not a list of questions.`);
  }
  return questions.length;
}

function encode() {
  let raw;
  try {
    raw = readFileSync(BANK);
  } catch {
    fail(`There is no ${path.relative(ROOT, BANK)} to encode.`);
  }
  const count = checkBank(raw, path.relative(ROOT, BANK));
  const packed = zlib.brotliCompressSync(raw, {
    params: {
      [zlib.constants.BROTLI_PARAM_QUALITY]: zlib.constants.BROTLI_MAX_QUALITY,
      [zlib.constants.BROTLI_PARAM_LGWIN]: zlib.constants.BROTLI_MAX_WINDOW_BITS,
      [zlib.constants.BROTLI_PARAM_SIZE_HINT]: raw.length,
    },
  }).toString('base64');

  const total = Math.ceil(packed.length / PART_CHARS);
  if (total > MAX_PARTS) {
    fail(`The bank needs ${total} secrets, but the workflow passes only ${MAX_PARTS}. `
      + 'Raise MAX_PARTS here and add the extra secrets to .github/workflows/ci.yml.');
  }
  const hash = sha256(raw);
  const dir = mkdtempSync(path.join(os.tmpdir(), 'os-academy-exam-hall-'));
  const files = [];
  for (let i = 0; i < total; i += 1) {
    const name = `${PREFIX}${i + 1}`;
    const file = path.join(dir, `${name}.txt`);
    writeFileSync(file, `${i + 1}/${total}:${hash}:${packed.slice(i * PART_CHARS, (i + 1) * PART_CHARS)}`);
    files.push([name, file]);
  }

  console.log(`\n  ${count} questions, ${raw.length.toLocaleString('en')} bytes, `
    + `as ${total} secret${total === 1 ? '' : 's'}:\n`);
  for (const [name, file] of files) console.log(`    ${name.padEnd(24)} ${file}`);
  console.log(`
  In the repository on GitHub: Settings > Secrets and variables > Actions >
  New repository secret. Give each secret the name above and paste the whole
  contents of its file as the value.

  Then delete ${dir}
  It holds the answer keys.
`);
  if (total < MAX_PARTS) {
    console.log(`  Any ${PREFIX}${total + 1} or higher left over from an earlier upload is`
      + ' ignored, and you can delete it.\n');
  }
}

function decode() {
  const read = (n) => (process.env[`${PREFIX}${n}`] ?? '').replace(/\s+/g, '');
  const header = /^(\d+)\/(\d+):([0-9a-f]{64}):/;

  const first = read(1);
  if (!first) {
    fail(`The ${PREFIX}1 secret is not set. CI needs the Exam Hall bank: run `
      + '`node scripts/ci/question-bank-secret.mjs encode` on a machine that has '
      + 'backend/questions.json, and add the secrets it names.');
  }
  const head = first.match(header);
  if (!head) fail(`${PREFIX}1 does not start with a part header. Encode the bank again.`);
  if (head[1] !== '1') {
    fail(`${PREFIX}1 holds part ${head[1]}, not part 1. Each secret takes the file of the same name.`);
  }
  const total = Number(head[2]);
  const hash = head[3];
  if (total < 1 || total > MAX_PARTS) fail(`${PREFIX}1 claims ${total} parts; at most ${MAX_PARTS} are passed.`);

  let packed = '';
  for (let n = 1; n <= total; n += 1) {
    const value = n === 1 ? first : read(n);
    if (!value) fail(`${PREFIX}${n} is not set, but the bank was encoded as ${total} parts.`);
    const m = value.match(header);
    if (!m || m[1] !== String(n) || m[2] !== String(total) || m[3] !== hash) {
      fail(`${PREFIX}${n} is not part ${n} of the same upload as ${PREFIX}1. `
        + 'Encode the bank again and replace every part.');
    }
    packed += value.slice(m[0].length);
  }

  let raw;
  try {
    raw = zlib.brotliDecompressSync(Buffer.from(packed, 'base64'));
  } catch (err) {
    fail(`The ${PREFIX}* secrets do not decompress (${err.message}). A part was probably cut short `
      + 'or changed when it was pasted. Encode the bank again and replace every part.');
  }
  if (sha256(raw) !== hash) {
    fail('The decoded bank does not match the file that was encoded. A part was probably cut short '
      + 'or changed when it was pasted. Encode the bank again and replace every part.');
  }
  const count = checkBank(raw, `The ${PREFIX}* secrets`);
  writeFileSync(BANK, raw);
  console.log(`  wrote ${path.relative(ROOT, BANK)}: ${count} questions, verified against its SHA-256`);
}

const command = process.argv[2];
if (command === 'encode') encode();
else if (command === 'decode') decode();
else fail('Usage: node scripts/ci/question-bank-secret.mjs encode|decode');
