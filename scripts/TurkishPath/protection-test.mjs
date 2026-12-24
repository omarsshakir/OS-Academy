/**
 * Protection regression test.
 *
 * The validator's checks are only worth having if they still bite. Every phase
 * has added checks and every phase has also rewritten the content they guard,
 * so a check can quietly stop working — the classic failure is a check that
 * imports something that no longer exists and silently passes for months.
 *
 * This does the only thing that actually proves a check works: it breaks the
 * content on purpose, runs the validator, asserts the expected failure, and
 * restores the file. Nothing is left modified — the script restores from an
 * in-memory copy in a `finally`, and verifies the restore.
 *
 *   node scripts/protection-test.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const CASES = [
  {
    name: 'Turkish identity is exact (göl ≠ gol, tür ≠ tur)',
    file: 'src/TurkishPath/content/a1/vocabulary.ts',
    // Duplicating an existing word must fail; a near-miss must not.
    break: (s) => s.replace(
      "  w('kitap',",
      "  w('kitap', 'ki-TAP', 'x', 'x'),\n  w('kitap',",
    ),
    expect: /Duplicate word|duplicate/i,
  },
  {
    name: 'Overlay ambiguity (homonym protection)',
    file: 'src/TurkishPath/content/senses.ts',
    break: (s) => s.replace(
      'export const EXTRA_SENSES: Record<string, VocabSense[]> = {',
      "export const EXTRA_SENSES: Record<string, VocabSense[]> = {\n  'yemek': [sense('x', 'x')],",
    ),
    expect: /ambiguous/i,
  },
  {
    name: 'Orphan overlay key (no vocabulary behind it)',
    file: 'src/TurkishPath/content/collocations.ts',
    break: (s) => s.replace(
      'export const COLLOCATIONS: Record<string, string[]> = {',
      "export const COLLOCATIONS: Record<string, string[]> = {\n  zzznotaword: ['zzznotaword yapmak'],",
    ),
    expect: /matches no vocabulary item/i,
  },
  {
    name: 'Collocation stem validation',
    file: 'src/TurkishPath/content/collocations.ts',
    break: (s) => s.replace(
      'export const COLLOCATIONS: Record<string, string[]> = {',
      "export const COLLOCATIONS: Record<string, string[]> = {\n  kitap: ['tamamen alakasiz bir sey'],",
    ),
    expect: /shares no stem/i,
    warningOnly: true,
  },
  {
    name: 'Duplicate sentence detection',
    file: 'src/TurkishPath/content/sentences-functional.ts',
    break: (s) => s.replace(
      "      p('Evet, öyle.'",
      "      p('Tabii ki.', 'ta-Bİ-i ki', 'بالتأكيد.', 'بێگومان.'),\n      p('Evet, öyle.'",
    ),
    expect: /Duplicate sentence/i,
    warningOnly: true,
  },
  {
    name: 'Syllable section id uniqueness',
    file: 'src/TurkishPath/content/syllables-harmony.ts',
    break: (s) => s.replace("  id: 'harmony-two',", "  id: 'vowels',"),
    expect: /Duplicate syllable section id/i,
  },
  {
    name: 'Malformed Arabic root',
    file: 'src/TurkishPath/content/arabic/origin.ts',
    break: (s) => s.replace("root: 'ك ت ب'", "root: 'notaroot'"),
    expect: /root/i,
  },
  {
    name: 'Origin overlay orphan',
    file: 'src/TurkishPath/content/arabic/origin.ts',
    break: (s) => s.replace(
      'export const ARABIC_ORIGIN: Record<string, WordOrigin> = {',
      "export const ARABIC_ORIGIN: Record<string, WordOrigin> = {\n  zzzghostword: ar('كتاب', 'everyday', { root: 'ك ت ب' }),",
    ),
    expect: /matches no vocabulary item/i,
  },
  {
    name: 'Verb pattern overlay orphan',
    file: 'src/TurkishPath/content/verb-patterns.ts',
    break: (s) => s.replace(
      'export const VERB_PATTERNS: Record<string, Bilingual> = {',
      "export const VERB_PATTERNS: Record<string, Bilingual> = {\n  zzzghostverb: b('x', 'x'),",
    ),
    expect: /matches no vocabulary item/i,
  },
  {
    name: 'Missing translation',
    file: 'src/TurkishPath/content/a1/vocabulary-function-3.ts',
    break: (s) => s.replace("'و (حرف العطف)', 'و',", "'', 'و',"),
    expect: /missing ar|missing/i,
  },
  {
    name: 'Letter example must contain its letter',
    file: 'src/TurkishPath/content/a1/alphabet.ts',
    // kedi has no b in it, so it cannot be an example of B.
    break: (s) => s.replace("example: p('baba', 'ba-BA'", "example: p('kedi', 'ke-Dİ'"),
    expect: /does not contain/i,
  },
  {
    name: 'Every letter keeps its thirteen extra examples',
    file: 'src/TurkishPath/content/a1/alphabet.ts',
    break: (s) => s.replace(
      'more: LETTER_EXAMPLES[letter.id],',
      'more: LETTER_EXAMPLES[letter.id]?.slice(0, 12),',
    ),
    expect: /extra examples, expected 13/i,
  },
  {
    name: 'Letter examples still match the vocabulary they came from',
    file: 'src/TurkishPath/content/a1/alphabet.ts',
    break: (s) => s.replace(
      'more: LETTER_EXAMPLES[letter.id],',
      "more: LETTER_EXAMPLES[letter.id]?.map((x) => ({ ...x, pron: 'zzz' })),",
    ),
    expect: /disagrees with the vocabulary/i,
  },
  {
    name: 'Theme word reference must exist in the vocabulary',
    file: 'src/TurkishPath/content/themes.ts',
    break: (s) => s.replace("{ word: 'kuzey' }", "{ word: 'kuzeyy' }"),
    expect: /is not in the vocabulary/i,
  },
  {
    name: 'Ambiguous theme reference must name its category',
    file: 'src/TurkishPath/content/themes.ts',
    // yüz is both the number and the face; without the category it is a coin toss.
    break: (s) => s.replace("{ word: 'yüz', category: 'body' }", "{ word: 'yüz' }"),
    expect: /name the category to pick one/i,
  },
  {
    name: 'Colour swatches must be real hex values',
    file: 'src/TurkishPath/content/themes.ts',
    break: (s) => s.replace("swatch: '#DC2626'", "swatch: 'red'"),
    expect: /malformed swatch/i,
  },
  {
    name: 'Icon names must be in the CategoryIcon registry',
    file: 'src/TurkishPath/content/themes.ts',
    // An unregistered name renders a generic book instead of failing.
    break: (s) => s.replace("icon: 'Compass'", "icon: 'Kompas'"),
    expect: /not in the CategoryIcon registry/i,
  },
  {
    name: 'Shipped vocabulary ids must not move (SRS progress)',
    file: 'src/TurkishPath/content/a1/vocabulary-directions.ts',
    // One word inserted into an early module shifts every later id by one.
    break: (s) => s.replace(
      "const COMPASS: VocabItem[] = pack('directions', 'a1', 'noun', [",
      "const COMPASS: VocabItem[] = pack('directions', 'a1', 'noun', [\n  w('zzzproba', 'zzz-pro-BA', 'تجربة', 'تاقیکردنەوە'),",
    ),
    expect: /shipped vocabulary id/i,
  },
  {
    name: 'Pronunciation guide must spell its word',
    file: 'src/TurkishPath/content/a1/vocabulary-directions.ts',
    break: (s) => s.replace("w('kuzey', 'ku-ZEY',", "w('kuzey', 'gü-NEY',"),
    expect: /does not spell the word/i,
  },
  {
    name: 'No English left inside an Arabic translation',
    file: 'src/TurkishPath/content/a1/vocabulary-directions.ts',
    break: (s) => s.replace("w('kuzey', 'ku-ZEY', 'شمال',", "w('kuzey', 'ku-ZEY', 'شمال (north)',"),
    expect: /Arabic translation contains Latin/i,
  },
  {
    name: 'No placeholder text in vocabulary',
    file: 'src/TurkishPath/content/a1/vocabulary-directions.ts',
    break: (s) => s.replace("'Kuzeyde hava soğuk.'", "'TODO'"),
    expect: /placeholder text/i,
  },
  {
    name: 'Part of speech must be a known one',
    file: 'src/TurkishPath/content/a1/vocabulary-directions.ts',
    break: (s) => s.replace("'adverb'),", "'adverbial'),"),
    expect: /unknown part of speech/i,
  },
  {
    name: 'Match exercise translations must be distinct',
    file: 'src/TurkishPath/content/expansion-lessons.ts',
    // Two cards reading «افتحوا كتابكم.» cannot be told apart by the learner.
    break: (s) => s.replace("{ tr: 'Dinleyin.', ar: 'استمعوا.'", "{ tr: 'Dinleyin.', ar: 'افتحوا كتابكم.'"),
    expect: /duplicate ar sides/i,
  },
];

let passed = 0;
const failures = [];

console.log('\n  Validator protection regression');
console.log('  ' + '='.repeat(62));
console.log('  Each check is proved by breaking the content and restoring it.\n');

for (const testCase of CASES) {
  const original = readFileSync(testCase.file, 'utf8');
  let output;
  try {
    const broken = testCase.break(original);
    if (broken === original) {
      failures.push(`${testCase.name}: could not apply the break (content moved?)`);
      console.log(`  ?  ${testCase.name} — SKIPPED, break no longer applies`);
      continue;
    }
    writeFileSync(testCase.file, broken);
    try {
      output = execFileSync('node', ['scripts/TurkishPath/validate-content.mjs'], {
        encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
      });
    } catch (err) {
      // A non-zero exit is the expected outcome for a hard failure.
      output = `${err.stdout ?? ''}${err.stderr ?? ''}`;
    }
    if (testCase.expect.test(output)) {
      passed += 1;
      console.log(`  ok ${testCase.name}`);
    } else {
      failures.push(`${testCase.name}: validator did not complain`);
      console.log(`  XX ${testCase.name} — NOT CAUGHT`);
    }
  } finally {
    writeFileSync(testCase.file, original);
    if (readFileSync(testCase.file, 'utf8') !== original) {
      failures.push(`${testCase.name}: RESTORE FAILED for ${testCase.file}`);
    }
  }
}

console.log('  ' + '-'.repeat(62));
if (failures.length === 0) {
  console.log(`  All ${passed} protections still bite. Content restored.\n`);
} else {
  console.log(`  ${passed} passed, ${failures.length} problem(s):`);
  for (const f of failures) console.log(`    - ${f}`);
  console.log('');
  process.exit(1);
}
