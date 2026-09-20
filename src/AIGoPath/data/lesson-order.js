/* =========================================================
   The order of the lessons within a track, and how far a learner
   may go in it.

   Lessons were first ordered by id. Lessons added later carry an
   explicit `order`, so a foundation lesson can sit before a track's
   first original lesson without renumbering anything — progress is
   saved against ids, and ids never change. An original lesson's
   order is its id.

   Tracks open one lesson at a time. Progress used to record only a
   count per track ("the first N lessons are open"); that count means
   something different once lessons are inserted, so progress now also
   records the frontier — the last open lesson — by id. Counts saved
   before lessons carried an order are read against the original
   lessons alone, in id order, which is what they meant when saved.
   ========================================================= */

/**
 * Concept Clarity tracks.
 *
 * A curriculum track is a sequence: each lesson builds on the one before it,
 * so it opens one lesson at a time. A Concept Clarity track is the opposite
 * design — every level is a self-contained example of exactly one idea, with
 * nothing carried over from the level before it. Gating those sequentially
 * would contradict the thing that makes them useful: a learner who does not
 * understand decorators should be able to open "Decorators" and read it,
 * without first working through everything numbered below it.
 *
 * So these tracks are never locked. They are a concept library, not a course.
 * This list is the single source of truth: the lesson engine reads it to
 * decide what is open, the catalogue generator copies it into the generated
 * index for the UI, and the content validator checks the two agree.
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
 * The number of open lessons in every track, from saved progress.
 *
 *   levels     every track's levels
 *   counts     the saved count per track (the only record in older progress)
 *   frontiers  the saved frontier lesson id per track, when there is one
 *   completed  a Set of completed lesson ids
 *
 * A completed lesson always opens the lesson after it, so learners who
 * finished a track keep going into lessons added after its end.
 */
export function reconcileUnlocks(levels, counts = {}, frontiers = {}, completed = new Set()) {
  const byCategory = {};
  for (const level of levels) (byCategory[level.category] ??= []).push(level);

  const result = { ...counts };
  for (const [category, list] of Object.entries(byCategory)) {
    const ordered = inLessonOrder(list);

    // Concept Clarity: every concept is independently accessible, always.
    if (isClarityTrack(category)) {
      result[category] = ordered.length;
      continue;
    }

    let open = 1;

    const frontier = ordered.findIndex((level) => level.id === frontiers[category]);
    if (frontier !== -1) {
      open = frontier + 1;
    } else if (Number(counts[category]) > 0) {
      // A count saved before this track gained ordered lessons. It counted the
      // original lessons in id order, so read it against those alone and open
      // everything up to that lesson — including anything inserted before it,
      // or the learner would lose a lesson they had already reached.
      const saved = Math.max(1, Number(counts[category]));
      const original = list.filter((level) => typeof level.order !== "number").sort((a, b) => a.id - b.id);
      const last = original[Math.min(saved, original.length) - 1];
      open = last ? ordered.indexOf(last) + 1 : saved;
    }
    // No saved count for this track at all: a learner who has never opened it
    // starts at its first lesson, wherever that lesson came from.

    ordered.forEach((level, index) => {
      if (completed.has(level.id)) open = Math.max(open, index + 2);
    });
    result[category] = Math.min(Math.max(1, open), ordered.length);
  }
  return result;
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
