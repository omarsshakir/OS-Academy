/**
 * Randomness for drawing examination papers.
 *
 * A paper is drawn from a 32-bit seed, and the seed is kept with the attempt,
 * so a paper can be drawn again exactly from its record and its code (below)
 * names it. The seed itself comes from the browser's cryptographic generator,
 * so one paper's seed says nothing about the next; everything after that is a
 * small deterministic generator (mulberry32) fed with it.
 */

/** A fresh, unpredictable 32-bit seed. */
export function randomSeed(): number {
  const word = new Uint32Array(1);
  crypto.getRandomValues(word);
  return word[0];
}

export type Random = () => number;

/** A generator of numbers in [0, 1), the same sequence for the same seed. */
export function seededRandom(seed: number): Random {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher–Yates, in place. */
export function shuffle<T>(items: T[], random: Random): T[] {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

/** The six-character code shown for a paper: its seed in base 36. */
export function paperCode(seed: number): string {
  return (seed >>> 0).toString(36).toUpperCase().padStart(6, '0').slice(-6);
}

/**
 * Rounds half to even, as the examinations always have: 2.5% shows as 2%,
 * 3.5% as 4%. Only the displayed percentage is rounded; a pass is decided on
 * the exact ratio.
 */
export function roundHalfEven(value: number): number {
  const floor = Math.floor(value);
  const diff = value - floor;
  if (Math.abs(diff - 0.5) < 1e-9) return floor % 2 === 0 ? floor : floor + 1;
  return Math.round(value);
}
