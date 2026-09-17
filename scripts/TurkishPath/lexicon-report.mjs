/**
 * Lexicon inventory and quality report.
 *
 * `content-report` answers "what is in the curriculum?". This answers the
 * question a vocabulary expansion has to keep asking: "is the lexicon still
 * GOOD?" — measured per entry, so a batch that adds a thousand words with thin
 * translations or copy-paste examples shows up as a drop in a number rather
 * than as a feeling.
 *
 *   node scripts/lexicon-report.mjs            summary
 *   node scripts/lexicon-report.mjs --json F   also write every entry's score to F
 *   node scripts/lexicon-report.mjs --worst N  list the N lowest-scoring entries
 *
 * A score is a checklist, not a verdict. A particle has no example sentence
 * worth writing and a C1 abstract noun has no opposite; the score counts what
 * applies, so a legitimate word is never penalised for a field that does not
 * fit it.
 */
import { build } from 'esbuild';
import { unlinkSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const ROOT = process.cwd();
const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : (args[i + 1] ?? true);
};

const OUT = path.join(ROOT, 'node_modules', `.cache-lexicon-${process.pid}.mjs`);
await build({
  entryPoints: [path.join(ROOT, 'src', 'TurkishPath', 'content', 'index.ts')],
  bundle: true, format: 'esm', platform: 'node', outfile: OUT, logLevel: 'silent',
  alias: { '@': path.join(ROOT, 'src') },
});
const C = await import(pathToFileURL(OUT).href);
unlinkSync(OUT);

const V = C.VOCABULARY;
const LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'c1plus'];
const LEVEL_LABEL = { a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2', c1: 'C1', c1plus: 'C1+' };

/* ------------------------------------------------------------------ */
/* Text helpers                                                        */
/* ------------------------------------------------------------------ */

/** Turkish lowercase: I → ı and İ → i, which the built-in gets wrong. */
const trLower = (s) => s.replace(/İ/g, 'i').replace(/I/g, 'ı').toLocaleLowerCase('tr-TR');

const ARABIC_SCRIPT = /[؀-ۿ]/;
const LATIN_WORD = /[A-Za-z]{3,}/;
const PLACEHOLDER = /\b(todo|tbd|xxx|lorem|placeholder|fixme)\b|\?\?\?/i;

/**
 * Does the pronunciation spell the same word?
 *
 * The guide respells a word — `ço-DJUK` for `çocuk`, `DAA` for `dağ` — so a
 * direct comparison is useless. Folding both sides the same way (drop hyphens,
 * spaces and stress capitals, read `dj` as `c`, drop the soft g, collapse the
 * doubled vowel it leaves) turns "is this the right guide?" into a string
 * comparison that still catches the real error: a guide copied from the
 * neighbouring word.
 */
function pronFold(s) {
  return trLower(s)
    .normalize('NFC')
    .replace(/[âà]/g, 'a').replace(/[îì]/g, 'i').replace(/[ûù]/g, 'u')
    .replace(/dj/g, 'c')
    .replace(/tch/g, 'ç')
    .replace(/ğ/g, '')
    .replace(/[^a-zçıöşü]/g, '')
    .replace(/(.)\1+/g, '$1');
}
const pronMatches = (word, pron) => pronFold(word) === pronFold(pron);

/** A crude stem: long enough to find the word inside its own example. */
function stemOf(word) {
  const low = trLower(word.split(/\s+/)[0]);
  const bare = low.replace(/(mek|mak)$/, '');
  return bare.length <= 3 ? bare : bare.slice(0, Math.max(3, bare.length - 2));
}

/* ------------------------------------------------------------------ */
/* Per-entry scoring                                                   */
/* ------------------------------------------------------------------ */

const FUNCTION_POS = new Set(['particle', 'conjunction', 'preposition', 'pronoun', 'interjection']);
const exampleKey = new Map();
for (const v of V) {
  if (!v.example?.tr) continue;
  const k = trLower(v.example.tr).trim();
  exampleKey.set(k, (exampleKey.get(k) ?? 0) + 1);
}

function score(v) {
  const checks = {};
  const issues = [];

  checks.lexical = /^[a-zA-ZçÇğĞıIiİöÖşŞüÜâÂîÎûÛ\s'’-]+$/.test(v.tr) && !PLACEHOLDER.test(v.tr);
  if (!checks.lexical) issues.push('headword has unexpected characters');

  checks.arabic = ARABIC_SCRIPT.test(v.ar) && !LATIN_WORD.test(v.ar.replace(/«[^»]*»|"[^"]*"/g, ''));
  if (!checks.arabic) issues.push('Arabic field is not Arabic script or contains Latin');

  checks.kurdish = ARABIC_SCRIPT.test(v.ku) && v.ku.trim() !== v.ar.trim();
  if (!checks.kurdish) issues.push('Kurdish field missing, not Arabic script, or identical to Arabic');

  checks.pron = pronMatches(v.tr, v.pron);
  if (!checks.pron) issues.push(`pronunciation "${v.pron}" does not spell "${v.tr}"`);

  checks.stress = /[A-ZÇĞİÖŞÜ]/.test(v.pron);
  if (!checks.stress) issues.push('pronunciation marks no stressed syllable');

  const exApplies = !FUNCTION_POS.has(v.pos);
  if (v.example) {
    const full = ['tr', 'pron', 'ar', 'ku'].every((f) => v.example[f]?.trim());
    const hasWord = trLower(v.example.tr).includes(stemOf(v.tr));
    const unique = (exampleKey.get(trLower(v.example.tr).trim()) ?? 0) === 1;
    checks.example = full && hasWord && unique;
    if (!full) issues.push('example is missing a field');
    if (!hasWord) issues.push('example does not contain the word');
    if (!unique) issues.push('example sentence is shared with another entry');
  } else if (exApplies) {
    checks.example = false;
    issues.push('no example sentence');
  }

  if (v.pos === 'verb' || (['b1', 'b2', 'c1', 'c1plus'].includes(v.level) && v.pos === 'noun')) {
    checks.collocations = (v.collocations?.length ?? 0) > 0;
  }

  const passed = Object.values(checks).filter(Boolean).length;
  const total = Object.keys(checks).length;
  return { id: v.id, tr: v.tr, level: v.level, pos: v.pos, category: v.category,
    score: Math.round((passed / total) * 100), checks, issues };
}

const scored = V.map(score);

/* ------------------------------------------------------------------ */
/* Report                                                              */
/* ------------------------------------------------------------------ */

const pct = (n, d) => (d === 0 ? '—' : `${Math.round((n / d) * 100)}%`);
const row = (label, value, extra = '') => console.log(`  ${label.padEnd(34)}${String(value).padStart(8)}  ${extra}`);
const rule = () => console.log('  ' + '─'.repeat(64));
const head = (t) => { console.log(`\n  ${t}`); rule(); };

const count = (fn) => V.filter(fn).length;
const tally = (key) => {
  const m = new Map();
  for (const v of V) m.set(v[key], (m.get(v[key]) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
};

console.log('\n  TurkishPath — lexicon inventory & quality');
console.log('  ' + '═'.repeat(64));

head('Size');
row('Vocabulary entries', V.length);
row('Distinct written forms', new Set(V.map((v) => v.tr)).size);
row('Homonym spellings (same form, other POS)', V.length - new Set(V.map((v) => v.tr)).size);

head('By CEFR level');
for (const l of LEVELS) row(LEVEL_LABEL[l], count((v) => v.level === l), pct(count((v) => v.level === l), V.length));

head('By part of speech');
for (const [pos, n] of tally('pos')) row(pos, n, pct(n, V.length));

head('Coverage');
const withEx = count((v) => v.example);
row('With example sentence', withEx, pct(withEx, V.length));
row('With collocations', count((v) => v.collocations?.length), pct(count((v) => v.collocations?.length), V.length));
row('Collocation pairings', V.reduce((s, v) => s + (v.collocations?.length ?? 0), 0));
row('With extra senses', count((v) => v.senses?.length));
row('With a usage note', count((v) => v.note));
row('With opposite', count((v) => v.opposite?.length));
row('Arabic origin recorded', count((v) => v.origin?.language === 'arabic'));
row('Arabic connection', count((v) => v.arabic));
row('Kurdish needs-review', count((v) => v.review?.ku === 'needs-review'));
row('Kurdish verified', count((v) => v.review?.ku === 'verified'));

head('Collocation coverage by level (verbs + B1+ nouns)');
for (const l of LEVELS) {
  const pool = scored.filter((s) => s.level === l && 'collocations' in s.checks);
  const hit = pool.filter((s) => s.checks.collocations).length;
  row(LEVEL_LABEL[l], `${hit}/${pool.length}`, pct(hit, pool.length));
}

head('Quality checks (share of entries passing)');
for (const key of ['lexical', 'arabic', 'kurdish', 'pron', 'stress', 'example', 'collocations']) {
  const pool = scored.filter((s) => key in s.checks);
  const hit = pool.filter((s) => s.checks[key]).length;
  row(key, `${hit}/${pool.length}`, pct(hit, pool.length));
}
const mean = Math.round(scored.reduce((s, x) => s + x.score, 0) / scored.length);
row('Mean entry score', `${mean}`);
for (const l of LEVELS) {
  const pool = scored.filter((s) => s.level === l);
  const m = pool.length ? Math.round(pool.reduce((s, x) => s + x.score, 0) / pool.length) : 0;
  row(`  mean score ${LEVEL_LABEL[l]}`, m);
}

head('Pronunciation conventions in use');
const withC = V.filter((v) => /c/i.test(v.tr.replace(/ç/gi, '')));
row('words with c: guide writes dj', withC.filter((v) => /dj/i.test(v.pron)).length, `of ${withC.length}`);
const withG = V.filter((v) => /ğ/i.test(v.tr));
row('words with ğ: guide keeps ğ', withG.filter((v) => /ğ/i.test(v.pron)).length, `of ${withG.length}`);

const worstN = Number(flag('--worst') ?? 0);
if (worstN > 0) {
  head(`Lowest-scoring ${worstN}`);
  for (const s of [...scored].sort((a, b) => a.score - b.score).slice(0, worstN)) {
    console.log(`  ${String(s.score).padStart(3)}  ${s.tr.padEnd(22)} ${LEVEL_LABEL[s.level].padEnd(4)} ${s.issues.join('; ')}`);
  }
}

/* Regenerate the id snapshot the validator checks. Only after a DELIBERATE
   rename — a corrected headword changes its slug and so its id — or once a
   release has shipped new words that should now be protected. Never to
   silence the check after registering vocabulary mid-registry: that is the
   exact bug the snapshot exists to catch. */
if (args.includes('--update-id-snapshot')) {
  const snap = Object.fromEntries(V.map((v) => [v.id, v.tr]));
  writeFileSync('scripts/TurkishPath/vocab-id-snapshot.json', `${JSON.stringify(snap).replace(/","/g, '",\n"')}\n`);
  console.log(`\n  id snapshot rewritten: ${V.length} ids`);
}

const jsonPath = flag('--json');
if (typeof jsonPath === 'string') {
  writeFileSync(jsonPath, JSON.stringify(scored, null, 1));
  console.log(`\n  wrote ${scored.length} scored entries to ${jsonPath}`);
}
console.log('');
