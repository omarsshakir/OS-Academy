/* =========================================================
   The order of the lessons within a track.

   Lessons were first ordered by id. Lessons added later carry an
   explicit `order`, so a foundation lesson can sit before a track's
   first original lesson without renumbering anything — progress is
   saved against ids, and ids never change. An original lesson's
   order is its id.

   The order is the recommended path through a track, not a gate:
   every lesson is open to every visitor. Tracks used to open one
   lesson at a time, so progress saved in a browser still carries a
   count and a frontier per track; they are read and kept, and they
   no longer narrow anything.
   ========================================================= */

/**
 * Concept Clarity tracks.
 *
 * A curriculum track is a sequence: each lesson builds on the one before it,
 * so it is best read in order. A Concept Clarity track is the opposite
 * design — every level is a self-contained example of exactly one idea, with
 * nothing carried over from the level before it, so a learner who does not
 * understand decorators can open "Decorators" and read it on its own.
 *
 * They are a concept library, not a course. This list is the single source of
 * truth: the loaders read it to fetch a library only when it is the page being
 * read, the catalogue generator copies it into the generated index for the UI,
 * and the content validator checks the two agree.
 */
export const CLARITY_TRACKS = [
  "concept-clarity",      // Python
  "ai-clarity",           // Artificial Intelligence
  "security-clarity",     // Cybersecurity
  "data-clarity",         // Data Analysis
  "apps-clarity",         // Application Development
  "ui-clarity",           // UI Development
];

/** True when a track is a concept library rather than a sequence. */
export const isClarityTrack = (category) => CLARITY_TRACKS.includes(category);

export const lessonOrder = (level) => (typeof level.order === "number" ? level.order : level.id);

export const byLessonOrder = (a, b) => lessonOrder(a) - lessonOrder(b);

export const inLessonOrder = (levels) => [...levels].sort(byLessonOrder);

/**
 * The number of open lessons in every track: all of them.
 *
 *   levels     every track's levels
 *   counts     the count per track saved in this browser, if any
 *
 * Nothing is locked, so every track is open to its last lesson whatever was
 * saved. Counts for tracks that are not in `levels` are kept as they were.
 */
export function reconcileUnlocks(levels, counts = {}) {
  const sizes = {};
  for (const level of levels) sizes[level.category] = (sizes[level.category] ?? 0) + 1;
  return { ...counts, ...sizes };
}

/** The id of the last open lesson in every track, for saving. */
export function unlockFrontiers(levels, counts) {
  const byCategory = {};
  for (const level of levels) (byCategory[level.category] ??= []).push(level);
  const result = {};
  for (const [category, list] of Object.entries(byCategory)) {
    const ordered = inLessonOrder(list);
    const open = Math.min(Math.max(1, Number(counts[category]) || 1), ordered.length);
    result[category] = ordered[open - 1].id;
  }
  return result;
}
