/**
 * Spaced repetition for EnglishPath.
 *
 * A word is not learned when it is recognised once; it is learned when it is
 * still there a month later. The scheduler is a compact SM-2: each card keeps
 * an interval and an ease factor, and every answer moves both. What matters
 * for a learner is the shape — wrong answers come back within minutes, right
 * ones stretch out fast — rather than the exact constants.
 */

export type CardKind = 'word' | 'grammar' | 'verb';
export type Grade = 'again' | 'hard' | 'good' | 'easy';

export interface ReviewCard {
  id: string;
  kind: CardKind;
  /** ISO date-time when the card is next due. */
  due: string;
  /** Days until the next review after a "good" answer. */
  interval: number;
  /** How quickly the interval grows; 2.5 is the starting point. */
  ease: number;
  reps: number;
  lapses: number;
  lastReviewed?: string;
}

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

const MIN_EASE = 1.3;
const MAX_INTERVAL = 365;

const at = (now: Date, ms: number) => new Date(now.getTime() + ms).toISOString();

export function createCard(id: string, kind: CardKind, now = new Date()): ReviewCard {
  return {
    id,
    kind,
    due: now.toISOString(),
    interval: 0,
    ease: 2.5,
    reps: 0,
    lapses: 0,
  };
}

/**
 * Applies an answer to a card.
 *
 * "again" sends it back into the same session — ten minutes, not tomorrow,
 * because the point of getting it wrong is to see it again while the correction
 * is still in mind.
 */
export function review(card: ReviewCard, grade: Grade, now = new Date()): ReviewCard {
  const next: ReviewCard = { ...card, reps: card.reps + 1, lastReviewed: now.toISOString() };

  if (grade === 'again') {
    next.lapses = card.lapses + 1;
    next.ease = Math.max(MIN_EASE, card.ease - 0.2);
    next.interval = 0;
    next.due = at(now, 10 * MINUTE);
    return next;
  }

  if (grade === 'hard') {
    next.ease = Math.max(MIN_EASE, card.ease - 0.15);
    next.interval = card.interval === 0 ? 1 : Math.max(1, Math.round(card.interval * 1.2));
  } else if (grade === 'easy') {
    next.ease = card.ease + 0.15;
    next.interval = card.interval === 0 ? 4 : Math.round(card.interval * next.ease * 1.3);
  } else {
    next.interval = card.interval === 0 ? 1 : Math.round(card.interval * card.ease);
  }

  next.interval = Math.min(MAX_INTERVAL, Math.max(1, next.interval));
  next.due = at(now, next.interval * DAY);
  return next;
}

export const isDue = (card: ReviewCard, now = new Date()): boolean =>
  new Date(card.due).getTime() <= now.getTime();

/** Due cards, oldest first — what the learner should see today. */
export function dueCards(cards: ReviewCard[], now = new Date(), limit?: number): ReviewCard[] {
  const due = cards
    .filter((card) => isDue(card, now))
    .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime());
  return limit ? due.slice(0, limit) : due;
}

/** What the next interval would be for each answer — shown on the buttons. */
export function previewIntervals(card: ReviewCard, now = new Date()): Record<Grade, string> {
  const label = (next: ReviewCard): string => {
    const ms = new Date(next.due).getTime() - now.getTime();
    if (ms < 90 * MINUTE) return `${Math.max(1, Math.round(ms / MINUTE))} min`;
    const days = Math.round(ms / DAY);
    if (days < 30) return `${days} d`;
    if (days < 365) return `${Math.round(days / 30)} mo`;
    return `${(days / 365).toFixed(1)} y`;
  };
  return {
    again: label(review(card, 'again', now)),
    hard: label(review(card, 'hard', now)),
    good: label(review(card, 'good', now)),
    easy: label(review(card, 'easy', now)),
  };
}

export interface DeckStats {
  total: number;
  due: number;
  new: number;
  learning: number;
  mature: number;
}

/** A card is "mature" once it survives three weeks between reviews. */
export function deckStats(cards: ReviewCard[], now = new Date()): DeckStats {
  return {
    total: cards.length,
    due: cards.filter((card) => isDue(card, now)).length,
    new: cards.filter((card) => card.reps === 0).length,
    learning: cards.filter((card) => card.reps > 0 && card.interval < 21).length,
    mature: cards.filter((card) => card.interval >= 21).length,
  };
}
