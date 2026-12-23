/**
 * The canonical artwork for each course — one picture, one course, one place.
 *
 * Every surface that draws a course draws it through here: the catalogue card,
 * the home page feature, the course page's hero and the learning-path card all
 * go through `CourseVisual`, which asks this map and nothing else. A course's
 * picture is therefore changed in one line, and cannot drift between pages the
 * way a path copied into six components does.
 *
 * The key is the course slug, never the title. A title is a display string —
 * "Python Programming" became "Python Programming Basics" and the artwork did
 * not move, because the slug did not.
 *
 * The files live in `public/course-art/`, beside `public/brand/`, so they are
 * served as they are and are reachable by a signed-out visitor: the catalogue
 * is public, and the guard's private list (`/assets/{site}/`,
 * `/course-files/kurdish/data/`, `/course-files/turkish/audio/`) deliberately
 * does not include them. They are WebP, capped
 * at 1600px wide — twice the widest slot any of them is drawn in — and carry
 * no course-specific crop, because the containers crop.
 */
import type { Course } from './catalog';
import { publicUrl } from '@/shared/publicUrl';

const DIR = publicUrl('course-art');

/**
 * Course slug -> its artwork file.
 *
 * Written out rather than derived from the slug, so that adding a course is a
 * deliberate act: a course with no entry here has no artwork, and the
 * catalogue test says so by name rather than a card quietly falling back to a
 * gradient that looks finished.
 */
export const COURSE_ARTWORK: Record<string, string> = {
  // Technology
  'python-programming': `${DIR}/python-programming.webp`,
  'artificial-intelligence': `${DIR}/artificial-intelligence.webp`,
  cybersecurity: `${DIR}/cybersecurity.webp`,
  'data-analysis': `${DIR}/data-analysis.webp`,
  'application-development': `${DIR}/application-development.webp`,
  'user-interface-development': `${DIR}/user-interface-development.webp`,
  'web-development': `${DIR}/web-development.webp`,
  automation: `${DIR}/automation.webp`,
  'mobile-app-development': `${DIR}/mobile-app-development.webp`,
  robotics: `${DIR}/robotics.webp`,
  // Languages
  'learn-english': `${DIR}/learn-english.webp`,
  'learn-turkish': `${DIR}/learn-turkish.webp`,
  'learn-kurdish': `${DIR}/learn-kurdish.webp`,
  'learn-arabic': `${DIR}/learn-arabic.webp`,
  'learn-spanish': `${DIR}/learn-spanish.webp`,
  'learn-persian': `${DIR}/learn-persian.webp`,
};

/**
 * Artwork for a product rather than a course.
 *
 * A package is not a course — it has no curriculum and no course page — so it
 * cannot borrow a course's picture without claiming to be one of them. It gets
 * its own, keyed by the product slug for the same reason the courses are keyed
 * by theirs: the file is named after the record it belongs to, so the pairing
 * is mechanical and cannot drift.
 *
 * Only a product that opens more than one course needs one. A product selling
 * a single course shows that course's artwork.
 */
export const PRODUCT_ARTWORK: Record<string, string> = {
  aigopath: `${DIR}/aigopath.webp`,
};

/** The artwork for one course, or undefined if it has none yet. */
export const artworkFor = (slug: string | undefined): string | undefined =>
  (slug ? COURSE_ARTWORK[slug] : undefined);

/** The artwork for one product, or undefined if it has none. */
export const productArtworkFor = (slug: string | undefined): string | undefined =>
  (slug ? PRODUCT_ARTWORK[slug] : undefined);

/**
 * How a course's artwork is described to a screen reader.
 *
 * Every slot in the site draws the picture beside the course's own name — the
 * card title, the hero heading, the path name — so the picture adds nothing a
 * reader has not already been told, and repeating the title would make them
 * hear it twice. It is therefore decorative, which is what the generated
 * artwork it replaces already was (`aria-hidden` on the SVG).
 */
export const ARTWORK_IS_DECORATIVE = '';

/** Whether every course in a catalogue has artwork — asserted by the tests. */
export const coursesWithoutArtwork = (courses: Course[]): string[] =>
  courses.filter((course) => !COURSE_ARTWORK[course.slug]).map((course) => course.slug);
