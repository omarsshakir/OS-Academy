/**
 * EnglishPath's content model.
 *
 * The curriculum is data, not components: every word, grammar point, lesson
 * and exercise is a plain object checked by these types. That is what makes
 * the whole of it searchable, reviewable and countable — the dashboard, the
 * spaced-repetition deck and the practice runners all read the same objects
 * the lessons are built from, so nothing can drift apart.
 *
 * Arabic support runs alongside the English, the way TurkishPath carries it:
 * the learner reads English first and can reveal their own language when a
 * word will not land otherwise.
 */

export type LevelId = 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c1plus';

export const LEVEL_IDS: LevelId[] = ['a1', 'a2', 'b1', 'b2', 'c1', 'c1plus'];

export interface Level {
  id: LevelId;
  /** CEFR label as learners know it: A1, A2, … C1+ */
  code: string;
  name: string;
  nameAr: string;
  /** One line, in the learner's own terms. */
  promise: string;
  /** What this level lets you do, in CEFR "can do" style. */
  canDo: string[];
  hours: string;
}

export type PartOfSpeech =
  | 'noun' | 'verb' | 'adjective' | 'adverb' | 'preposition' | 'pronoun'
  | 'determiner' | 'conjunction' | 'phrase' | 'number' | 'exclamation';

export type TopicId =
  | 'core'
  | 'people' | 'family' | 'home' | 'food' | 'work' | 'study' | 'travel' | 'city'
  | 'health' | 'money' | 'time' | 'weather' | 'clothes' | 'technology' | 'nature'
  | 'feelings' | 'communication' | 'society' | 'business' | 'science' | 'arts'
  | 'sport' | 'law' | 'environment' | 'academic' | 'idioms' | 'function'
  | 'greetings' | 'numbers' | 'colours' | 'jobs' | 'computing' | 'culture';

export interface Word {
  /** Stable slug; unique across the whole word list. */
  id: string;
  en: string;
  /** IPA without slashes, stress marked: ˈwɔː.tə */
  ipa: string;
  pos: PartOfSpeech;
  level: LevelId;
  topic: TopicId;
  /** Arabic gloss. */
  ar: string;
  /** One natural sentence that shows how the word is actually used. */
  example: string;
  /** Usage note: collocation, register, a false friend, a common error. */
  note?: string;
  /** Other forms worth knowing: plural, past tense, comparative… */
  forms?: string;
}

export interface GrammarExample {
  en: string;
  ar?: string;
  note?: string;
}

export interface GrammarMistake {
  wrong: string;
  right: string;
  why: string;
}

export interface GrammarTable {
  head: string[];
  rows: string[][];
  caption?: string;
}

export interface GrammarTopic {
  id: string;
  level: LevelId;
  title: string;
  titleAr: string;
  /** One sentence: what this point is for. */
  summary: string;
  /** The explanation, one paragraph per entry. */
  explain: string[];
  tables?: GrammarTable[];
  examples: GrammarExample[];
  /** Errors Arabic-speaking learners actually make, with the fix. */
  mistakes?: GrammarMistake[];
  related?: string[];
}

export type Exercise =
  | {
    kind: 'mcq';
    id: string;
    prompt: string;
    options: string[];
    /** Index into options. */
    answer: number;
    why?: string;
  }
  | {
    kind: 'fill';
    id: string;
    /** The gap is written as ___ */
    prompt: string;
    /** Every spelling that counts as right; the first is the model answer. */
    answer: string[];
    hint?: string;
    why?: string;
  }
  | {
    kind: 'order';
    id: string;
    prompt: string;
    /** Shown shuffled; the answer is the correct sentence. */
    words: string[];
    answer: string;
    why?: string;
  }
  | {
    kind: 'match';
    id: string;
    prompt: string;
    pairs: Array<[string, string]>;
  }
  | {
    kind: 'listen';
    id: string;
    prompt: string;
    /** Spoken by the browser's English voice; the learner types what they hear. */
    say: string;
    answer: string[];
    why?: string;
  }
  | {
    kind: 'speak';
    id: string;
    prompt: string;
    /** What the learner says; checked against speech recognition where available. */
    say: string;
    ipa?: string;
  }
  | {
    kind: 'translate';
    id: string;
    /** Arabic prompt to render in English. */
    prompt: string;
    ar: string;
    answer: string[];
    why?: string;
  };

export type LessonBlock =
  | { kind: 'text'; title?: string; body: string[] }
  | { kind: 'grammar'; topic: string; title?: string }
  | { kind: 'words'; ids: string[]; title?: string }
  | { kind: 'examples'; title?: string; items: GrammarExample[] }
  | { kind: 'dialogue'; title: string; lines: Array<{ who: string; en: string; ar?: string }> }
  | { kind: 'tip'; title?: string; body: string }
  | { kind: 'reading'; id: string };

export interface Lesson {
  id: string;
  level: LevelId;
  order: number;
  title: string;
  titleAr: string;
  /** The can-do statement this lesson delivers. */
  goal: string;
  minutes: number;
  blocks: LessonBlock[];
  /** Word ids taught here — the review deck is built from these. */
  vocab: string[];
  /** Grammar topic ids covered. */
  grammar: string[];
  exercises: Exercise[];
}

export interface IrregularVerb {
  base: string;
  past: string;
  participle: string;
  ipa: string;
  ar: string;
  level: LevelId;
  /** Verbs that change in the same way are grouped for memory. */
  pattern: string;
  example: string;
}

export interface PhrasalVerb {
  id: string;
  verb: string;
  meaning: string;
  ar: string;
  level: LevelId;
  separable: boolean;
  example: string;
  register?: 'neutral' | 'informal' | 'formal';
}

export interface Phoneme {
  id: string;
  /** IPA symbol. */
  symbol: string;
  kind: 'vowel' | 'diphthong' | 'consonant';
  /** How to make it, in plain words. */
  how: string;
  /** For an Arabic speaker: the nearest sound they already have, and the trap. */
  arabicNote: string;
  examples: string[];
  spellings: string[];
}

export interface MinimalPair {
  id: string;
  a: string;
  b: string;
  ipaA: string;
  ipaB: string;
  contrast: string;
  why: string;
}

export interface ReadingText {
  id: string;
  level: LevelId;
  title: string;
  /** Roughly how long it takes to read. */
  minutes: number;
  kind: 'story' | 'article' | 'email' | 'review' | 'report' | 'essay';
  paragraphs: string[];
  /** Words worth pre-teaching: ids from the word list where possible. */
  glossary: Array<{ en: string; ar: string; note?: string }>;
  questions: Array<{ q: string; options: string[]; answer: number }>;
}

export interface Dialogue {
  id: string;
  level: LevelId;
  title: string;
  setting: string;
  lines: Array<{ who: string; en: string; ar?: string; note?: string }>;
  /** Phrases from the dialogue worth keeping. */
  phrases: Array<{ en: string; ar: string; when: string }>;
}
