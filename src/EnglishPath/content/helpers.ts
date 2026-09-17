import type {
  Exercise, GrammarExample, Lesson, LessonBlock, LevelId, PartOfSpeech, TopicId, Word,
} from './types';

/**
 * Authoring helpers.
 *
 * A curriculum is written far more often than it is read by a compiler, so the
 * shapes the author types are short and the ids are derived. Exercise ids come
 * from the lesson that owns them, which is what keeps a learner's answers
 * attached to the right question after the content is edited.
 */

export const slug = (text: string): string => text
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const POS: Record<string, PartOfSpeech> = {
  n: 'noun',
  v: 'verb',
  adj: 'adjective',
  adv: 'adverb',
  prep: 'preposition',
  pron: 'pronoun',
  det: 'determiner',
  conj: 'conjunction',
  phr: 'phrase',
  num: 'number',
  excl: 'exclamation',
};

/** [headword, IPA, part of speech, Arabic, example, note?, forms?] */
export type WordRow = [
  en: string,
  ipa: string,
  pos: keyof typeof POS,
  ar: string,
  example: string,
  note?: string,
  forms?: string,
];

/** A themed block of vocabulary, all at one level. */
export function words(level: LevelId, topic: TopicId, rows: WordRow[]): Word[] {
  return rows.map(([en, ipa, pos, ar, example, note, forms]) => ({
    id: slug(en),
    en,
    ipa,
    pos: POS[pos],
    level,
    topic,
    ar,
    example,
    ...(note ? { note } : {}),
    ...(forms ? { forms } : {}),
  }));
}

/* ---------------------------------------------------------------- blocks -- */

export const text = (title: string, ...body: string[]): LessonBlock => ({ kind: 'text', title, body });
export const grammarBlock = (topic: string, title?: string): LessonBlock => ({ kind: 'grammar', topic, ...(title ? { title } : {}) });
export const wordsBlock = (title: string, ids: string[]): LessonBlock => ({ kind: 'words', title, ids });
export const examples = (title: string, items: GrammarExample[]): LessonBlock => ({ kind: 'examples', title, items });
export const tip = (body: string, title?: string): LessonBlock => ({ kind: 'tip', body, ...(title ? { title } : {}) });
export const reading = (id: string): LessonBlock => ({ kind: 'reading', id });
export const dialogue = (
  title: string,
  lines: Array<{ who: string; en: string; ar?: string }>,
): LessonBlock => ({ kind: 'dialogue', title, lines });

/* ------------------------------------------------------------- exercises -- */

/**
 * An exercise before it is given an id. The union has to be distributed by
 * hand: Omit over a union collapses it to the properties they all share, which
 * would throw away everything that makes each kind of question different.
 */
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type Unnamed = DistributiveOmit<Exercise, 'id'>;

export const mcq = (prompt: string, options: string[], answer: number, why?: string): Unnamed =>
  ({ kind: 'mcq', prompt, options, answer, ...(why ? { why } : {}) });

export const fill = (prompt: string, answer: string | string[], hint?: string, why?: string): Unnamed =>
  ({ kind: 'fill', prompt, answer: Array.isArray(answer) ? answer : [answer], ...(hint ? { hint } : {}), ...(why ? { why } : {}) });

export const order = (prompt: string, sentence: string, why?: string): Unnamed => ({
  kind: 'order',
  prompt,
  // Punctuation becomes its own tile, so a learner has to place the question
  // mark too — but the answer itself is written the way a person would.
  words: sentence.replace(/([.?!,])/g, ' $1').split(/\s+/).filter(Boolean),
  answer: sentence.replace(/\s+([.?!,])/g, '$1'),
  ...(why ? { why } : {}),
});

export const match = (prompt: string, pairs: Array<[string, string]>): Unnamed =>
  ({ kind: 'match', prompt, pairs });

export const listen = (say: string, answer?: string | string[], prompt = 'Listen, then type what you hear.'): Unnamed =>
  ({ kind: 'listen', prompt, say, answer: answer ? (Array.isArray(answer) ? answer : [answer]) : [say] });

export const speak = (say: string, ipa?: string, prompt = 'Say this sentence out loud.'): Unnamed =>
  ({ kind: 'speak', prompt, say, ...(ipa ? { ipa } : {}) });

export const translate = (ar: string, answer: string | string[], prompt = 'Say this in English.'): Unnamed =>
  ({ kind: 'translate', prompt, ar, answer: Array.isArray(answer) ? answer : [answer] });

/* ---------------------------------------------------------------- lesson -- */

export interface LessonInput {
  id: string;
  level: LevelId;
  order: number;
  title: string;
  titleAr: string;
  goal: string;
  minutes?: number;
  blocks: LessonBlock[];
  vocab?: string[];
  grammar?: string[];
  exercises: Unnamed[];
}

/**
 * Builds a lesson, giving every exercise an id derived from the lesson's own.
 * Vocabulary and grammar lists are read off the blocks when they are not given
 * explicitly, so a lesson cannot claim to teach a word it never shows.
 */
export function lesson(input: LessonInput): Lesson {
  const fromBlocks = (kind: 'words' | 'grammar'): string[] => input.blocks.flatMap((block) => {
    if (kind === 'words' && block.kind === 'words') return block.ids;
    if (kind === 'grammar' && block.kind === 'grammar') return [block.topic];
    return [];
  });

  return {
    id: input.id,
    level: input.level,
    order: input.order,
    title: input.title,
    titleAr: input.titleAr,
    goal: input.goal,
    minutes: input.minutes ?? 12,
    blocks: input.blocks,
    vocab: input.vocab ?? fromBlocks('words'),
    grammar: input.grammar ?? fromBlocks('grammar'),
    exercises: input.exercises.map((exercise, index) => ({
      ...exercise,
      id: `${input.id}-e${index + 1}`,
    }) as Exercise),
  };
}
