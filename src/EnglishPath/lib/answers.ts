/**
 * Marking a learner's answer.
 *
 * The rule is: accept anything a teacher would accept, and refuse anything a
 * teacher would correct. Capital letters, a missing full stop and a curly
 * apostrophe are not English mistakes, so they pass. A contraction is the same
 * sentence as its long form, so "I'm" and "I am" both pass. A wrong word is a
 * wrong word, so nothing here quietly forgives one.
 */

const CONTRACTIONS: Array<[RegExp, string]> = [
  [/\bi'm\b/g, 'i am'],
  [/\b(he|she|it|that|there|what|who|here)'s\b/g, '$1 is'],
  [/\b(you|we|they)'re\b/g, '$1 are'],
  [/\b(i|you|we|they)'ve\b/g, '$1 have'],
  [/\b(i|he|she|it|you|we|they)'ll\b/g, '$1 will'],
  [/\b(i|he|she|it|you|we|they)'d\b/g, '$1 would'],
  [/\bcan't\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'],
  [/\b(do|does|did|is|are|was|were|has|have|had|could|should|would|must|might)n't\b/g, '$1 not'],
  [/\blet's\b/g, 'let us'],
];

/** Lower case, straight quotes, no end punctuation, single spaces. */
export function normalise(text: string): string {
  return text
    .toLowerCase()
    .replace(/[‘’ʼ]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.,!?;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Normalised, with contractions expanded, so both spellings compare equal. */
export function canonical(text: string): string {
  let value = normalise(text);
  for (const [pattern, replacement] of CONTRACTIONS) value = value.replace(pattern, replacement);
  return value.replace(/\s+/g, ' ').trim();
}

export function isCorrect(given: string, accepted: string[]): boolean {
  const answer = canonical(given);
  if (!answer) return false;
  return accepted.some((option) => canonical(option) === answer);
}

/** Levenshtein distance, used to tell "almost" from "not at all". */
export function distance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length];
}

/** 0 to 1, where 1 is identical after normalising. */
export function similarity(a: string, b: string): number {
  const left = canonical(a);
  const right = canonical(b);
  if (!left && !right) return 1;
  const longest = Math.max(left.length, right.length);
  return longest === 0 ? 1 : 1 - distance(left, right) / longest;
}

/**
 * How a typed answer should be marked: right, nearly right (a typo worth
 * showing rather than punishing), or wrong.
 */
export type Verdict = 'correct' | 'close' | 'wrong';

export function mark(given: string, accepted: string[]): Verdict {
  if (isCorrect(given, accepted)) return 'correct';
  const best = accepted.reduce((score, option) => Math.max(score, similarity(given, option)), 0);
  return best >= 0.86 ? 'close' : 'wrong';
}

/** What the learner said against what they were asked to say. */
export function markSpoken(heard: string, target: string): Verdict {
  const score = similarity(heard, target);
  if (score >= 0.9) return 'correct';
  return score >= 0.7 ? 'close' : 'wrong';
}

/** Deterministic shuffle helper for word-order exercises. */
export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
