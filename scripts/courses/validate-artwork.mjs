// Every course has one picture, every picture is on disk, and no two courses
// share one.
//
// This is the check that runs without a browser: it reads the canonical map in
// src/shared/courses/artwork.ts and the catalogue beside it, and holds them to
// each other. The end-to-end suite then proves the same map reaches the page a
// learner actually opens — a file on disk is not the same as a card that draws
// it, and both are worth knowing.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const ARTWORK = path.join(ROOT, 'src', 'shared', 'courses', 'artwork.ts');
const CATALOG = path.join(ROOT, 'src', 'shared', 'courses', 'catalog.ts');
const PUBLIC = path.join(ROOT, 'public');

const problems = [];
const fail = (message) => problems.push(message);

/** One of the maps in artwork.ts, read from the file that declares it. */
function artworkMap(name) {
  const source = fs.readFileSync(ARTWORK, 'utf8');
  const block = source.match(
    new RegExp(`export const ${name}[^{]*\\{([\\s\\S]*?)\\n\\};`));
  if (!block) throw new Error(`${name} not found in artwork.ts`);
  const map = new Map();
  // 'slug': `${DIR}/file.webp`  — or  slug: `${DIR}/file.webp`
  const entry = /^\s*'?([a-z0-9-]+)'?:\s*`\$\{DIR\}\/([^`]+)`,/gm;
  for (const [, slug, file] of block[1].matchAll(entry)) map.set(slug, file);
  return map;
}

/** Every course slug the catalogue defines, however it defines it. */
function catalogueSlugs() {
  const source = fs.readFileSync(CATALOG, 'utf8');
  const slugs = new Set();
  for (const [, slug] of source.matchAll(/^\s*slug: '([a-z0-9-]+)',/gm)) slugs.add(slug);
  // The announced courses are built from tables rather than written out.
  const roadmap = source.match(/const ROADMAP: Array<[\s\S]*?\n\];/);
  if (roadmap) {
    for (const [, slug] of roadmap[0].matchAll(/\['(?:technology|languages)', '([a-z0-9-]+)'/g)) slugs.add(slug);
  }
  const languages = source.match(/const ROADMAP_LANGUAGES: Array<[\s\S]*?\n\];/);
  if (languages) {
    for (const [, slug] of languages[0].matchAll(/\['([a-z0-9-]+)',/g)) slugs.add(slug);
  }
  const inline = source.match(/\[\n?\s*\['learn-arabic'[\s\S]*?\] as const/);
  if (inline) {
    for (const [, slug] of inline[0].matchAll(/\['([a-z0-9-]+)',/g)) slugs.add(slug);
  }
  return slugs;
}

const map = artworkMap('COURSE_ARTWORK');
// A package is not a course, so it is counted separately: its picture must
// exist and be sound, but it must never be mistaken for a sixteenth course.
const packages = artworkMap('PRODUCT_ARTWORK');
const courses = catalogueSlugs();

console.log(`  ${courses.size} courses in the catalogue, ${map.size} artwork mappings, `
  + `${packages.size} package artwork mapping(s)`);

if (courses.size !== 16) fail(`the catalogue defines ${courses.size} courses, not 16`);
if (map.size !== 16) fail(`the artwork map has ${map.size} entries, not 16`);

// Every course has artwork.
const missing = [...courses].filter((slug) => !map.has(slug)).sort();
if (missing.length) fail(`courses with no artwork: ${missing.join(', ')}`);

// And nothing has artwork that is not a course.
const orphaned = [...map.keys()].filter((slug) => !courses.has(slug)).sort();
if (orphaned.length) fail(`artwork for slugs that are not courses: ${orphaned.join(', ')}`);

// One picture per course, and no picture serving two courses. A package's
// picture is its own as well: nothing may be shared between them, or some
// card would end up showing the wrong thing.
const byFile = new Map();
for (const [slug, file] of [...map, ...packages]) {
  if (byFile.has(file)) fail(`${file} is the artwork for both ${byFile.get(file)} and ${slug}`);
  byFile.set(file, slug);
}

// Every file is really there, and is really a WebP with pixels in it.
for (const [slug, file] of [...map, ...packages]) {
  const onDisk = path.join(PUBLIC, 'course-art', file);
  if (!fs.existsSync(onDisk)) {
    fail(`${slug}: ${file} is not in public/course-art`);
    continue;
  }
  const bytes = fs.readFileSync(onDisk);
  const riff = bytes.subarray(0, 4).toString('latin1') === 'RIFF'
    && bytes.subarray(8, 12).toString('latin1') === 'WEBP';
  if (!riff) fail(`${slug}: ${file} is not a WebP`);
  if (bytes.length < 5_000) fail(`${slug}: ${file} is only ${bytes.length} bytes`);
  if (bytes.length > 400_000) fail(`${slug}: ${file} is ${Math.round(bytes.length / 1024)}KB — too heavy for a card`);
}

// Nothing may reach past the map for a course picture: one source of truth
// means no component naming a file for itself.
const SURFACES = ['src/app', 'src/shared'];
const hardcoded = [];
for (const dir of SURFACES) {
  const walk = (at) => {
    for (const item of fs.readdirSync(at, { withFileTypes: true })) {
      const full = path.join(at, item.name);
      if (item.isDirectory()) { walk(full); continue; }
      if (!/\.(tsx?|css)$/.test(item.name)) continue;
      if (full.endsWith(path.join('courses', 'artwork.ts'))) continue;   // the map itself
      const text = fs.readFileSync(full, 'utf8');
      if (text.includes('course-art/')) {
        hardcoded.push(path.relative(ROOT, full).replace(/\\/g, '/'));
      }
    }
  };
  walk(path.join(ROOT, dir));
}
if (hardcoded.length) {
  fail(`these name an artwork path directly instead of asking the map: ${hardcoded.join(', ')}`);
}

// An artwork file nobody points at is dead weight in the build.
const shipped = fs.readdirSync(path.join(PUBLIC, 'course-art'));
const unused = shipped.filter((file) => !byFile.has(file)).sort();
if (unused.length) fail(`artwork files no course uses: ${unused.join(', ')}`);

console.log(`  ${map.size} course mappings, ${packages.size} package mapping(s), `
  + `${shipped.length} files, ${new Set(byFile.keys()).size} distinct pictures`);

if (problems.length) {
  console.error('\nCOURSE ARTWORK — PROBLEMS\n');
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log('  Course artwork checks out.');
