import { LEVEL_IDS, lessonsAt, type LevelId } from '@/EnglishPath/content';

/**
 * Which levels a learner may open.
 *
 * This lives apart from the React context for one reason: it has to be
 * testable. The rule decides what a paying learner can reach, and it is the
 * kind of rule that breaks silently — a level that quietly closes again looks
 * like a bug in the app rather than a change in the curriculum.
 */

/** Share of a level that must be finished before the next one opens. */
export const UNLOCK_THRESHOLD = 0.75;

/** A level opens when three quarters of the level before it is done. */
export function unlockedLevels(completed: string[]): LevelId[] {
  const open: LevelId[] = ['a1'];
  for (let index = 0; index + 1 < LEVEL_IDS.length; index += 1) {
    const lessons = lessonsAt(LEVEL_IDS[index]);
    const done = lessons.filter((lesson) => completed.includes(lesson.id)).length;
    if (lessons.length > 0 && done / lessons.length >= UNLOCK_THRESHOLD) open.push(LEVEL_IDS[index + 1]);
    else break;
  }
  return open;
}

/**
 * Keeps whatever was already open.
 *
 * The threshold is a share of a level, so adding lessons to a level lowers
 * every existing learner's percentage inside it. Without this, a learner who
 * had finished five of six A1 lessons — and had A2 open — would find A2 locked
 * again the next time the curriculum grew. Access is granted once and never
 * withdrawn; because the levels are a sequence, that is the longer prefix.
 */
export function keepUnlocked(previous: readonly LevelId[] | undefined, computed: readonly LevelId[]): LevelId[] {
  const furthest = [...(previous ?? []), ...computed]
    .map((id) => LEVEL_IDS.indexOf(id))
    .reduce((best, index) => (index > best ? index : best), 0);
  return LEVEL_IDS.slice(0, furthest + 1);
}
