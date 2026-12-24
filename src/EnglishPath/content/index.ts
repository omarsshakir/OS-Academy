import { A1_CORE_WORDS } from './vocabulary/a1-core';
import { A1_LIFE_WORDS } from './vocabulary/a1-life';
import { A2_DAILY_WORDS } from './vocabulary/a2-daily';
import { A2_WORLD_WORDS } from './vocabulary/a2-world';
import { B1_SOCIETY_WORDS } from './vocabulary/b1-society';
import { B1_LIFE_WORDS } from './vocabulary/b1-life';
import { B2_WORDS } from './vocabulary/b2';
import { C1_WORDS } from './vocabulary/c1';
import { C1PLUS_WORDS } from './vocabulary/c1plus';
import { EXTRA_WORDS } from './vocabulary/extra';
import { A1_EXPANSION_WORDS } from './vocabulary/a1-expansion';
import { A2_EXPANSION_WORDS } from './vocabulary/a2-expansion';
import { B1_EXPANSION_WORDS } from './vocabulary/b1-expansion';
import { B2_EXPANSION_WORDS } from './vocabulary/b2-expansion';
import { C1_EXPANSION_WORDS } from './vocabulary/c1-expansion';
import { A1_GRAMMAR } from './grammar/a1';
import { A2_GRAMMAR } from './grammar/a2';
import { B1_GRAMMAR } from './grammar/b1';
import { B2_GRAMMAR } from './grammar/b2';
import { C1_GRAMMAR } from './grammar/c1';
import { C1PLUS_GRAMMAR } from './grammar/c1plus';
import { EXTRA_GRAMMAR } from './grammar/extra';
import { EXPANSION_GRAMMAR } from './grammar/expansion';
import { A1_LESSONS } from './lessons/a1';
import { A2_LESSONS } from './lessons/a2';
import { B1_LESSONS } from './lessons/b1';
import { B2_LESSONS } from './lessons/b2';
import { C1_LESSONS } from './lessons/c1';
import { C1PLUS_LESSONS } from './lessons/c1plus';
import { EXTRA_LESSONS } from './lessons/extra';
import { EXPANSION_LESSONS } from './lessons/expansion';
import { IRREGULAR_VERBS, VERB_PATTERNS } from './irregular-verbs';
import { MINIMAL_PAIRS, PHONEMES, STRESS_RULES } from './pronunciation';
import { READINGS, READING_BY_ID } from './reading';
import { LEVELS, LEVEL_BY_ID } from './levels';
import { LEVEL_IDS, type GrammarTopic, type Lesson, type LevelId, type TopicId, type Word } from './types';

/**
 * The curriculum, assembled.
 *
 * Everything the app shows comes from here: the lesson player, the word list,
 * the review deck, the dashboard counts and the search. Assembling it in one
 * place is what lets the build split it into a single chunk that is served
 * only to signed-in EnglishPath learners.
 */

export * from './types';
export { LEVELS, LEVEL_BY_ID, LEVEL_IDS };
export { IRREGULAR_VERBS, VERB_PATTERNS, PHONEMES, MINIMAL_PAIRS, STRESS_RULES };
export { READINGS, READING_BY_ID };

export const WORDS: Word[] = [
  ...A1_CORE_WORDS, ...A1_LIFE_WORDS,
  ...A2_DAILY_WORDS, ...A2_WORLD_WORDS,
  ...B1_SOCIETY_WORDS, ...B1_LIFE_WORDS,
  ...B2_WORDS, ...C1_WORDS, ...C1PLUS_WORDS,
  ...EXTRA_WORDS,
  // The expansion is appended, so every existing word keeps its place.
  ...A1_EXPANSION_WORDS, ...A2_EXPANSION_WORDS, ...B1_EXPANSION_WORDS,
  ...B2_EXPANSION_WORDS, ...C1_EXPANSION_WORDS,
];

export const WORD_BY_ID: Record<string, Word> = Object.fromEntries(WORDS.map((word) => [word.id, word]));

export const GRAMMAR: GrammarTopic[] = [
  ...A1_GRAMMAR, ...A2_GRAMMAR, ...B1_GRAMMAR, ...B2_GRAMMAR, ...C1_GRAMMAR, ...C1PLUS_GRAMMAR,
  ...EXTRA_GRAMMAR, ...EXPANSION_GRAMMAR,
];

export const GRAMMAR_BY_ID: Record<string, GrammarTopic> = Object.fromEntries(
  GRAMMAR.map((topic) => [topic.id, topic]),
);

export const LESSONS: Lesson[] = [
  ...A1_LESSONS, ...A2_LESSONS, ...B1_LESSONS, ...B2_LESSONS, ...C1_LESSONS, ...C1PLUS_LESSONS,
  ...EXTRA_LESSONS, ...EXPANSION_LESSONS,
].sort(
  (a, b) => LEVEL_IDS.indexOf(a.level) - LEVEL_IDS.indexOf(b.level) || a.order - b.order,
);

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((lesson) => [lesson.id, lesson]),
);

export const lessonsAt = (level: LevelId): Lesson[] => LESSONS.filter((lesson) => lesson.level === level);
export const wordsAt = (level: LevelId): Word[] => WORDS.filter((word) => word.level === level);
export const grammarAt = (level: LevelId): GrammarTopic[] => GRAMMAR.filter((topic) => topic.level === level);
export const verbsAt = (level: LevelId) => IRREGULAR_VERBS.filter((verb) => verb.level === level);

/** The lesson that follows this one, across level boundaries. */
export function nextLesson(id: string): Lesson | null {
  const index = LESSONS.findIndex((lesson) => lesson.id === id);
  return index >= 0 && index + 1 < LESSONS.length ? LESSONS[index + 1] : null;
}

export const TOPIC_LABELS: Record<TopicId, string> = {
  core: 'Core verbs',
  people: 'People',
  family: 'Family',
  home: 'Home',
  food: 'Food and drink',
  work: 'Work and study',
  study: 'Study',
  travel: 'Travel',
  city: 'The city',
  health: 'Health and body',
  money: 'Money',
  time: 'Time',
  weather: 'Weather',
  clothes: 'Clothes',
  technology: 'Technology',
  nature: 'Nature',
  feelings: 'Feelings',
  communication: 'Communication',
  society: 'Society',
  business: 'Business',
  science: 'Science',
  arts: 'Arts and media',
  sport: 'Sport',
  law: 'Law and politics',
  environment: 'Environment',
  academic: 'Academic English',
  idioms: 'Idioms',
  function: 'Grammar words',
  greetings: 'Greetings and introductions',
  numbers: 'Numbers and maths',
  colours: 'Colours and descriptions',
  jobs: 'Jobs and professions',
  computing: 'Programming and cybersecurity',
  culture: 'Culture and traditions',
};

/** Topics that actually have words, with their counts — for the vocabulary filters. */
export function topicsWithCounts(list: Word[] = WORDS): Array<{ id: TopicId; label: string; count: number }> {
  const counts = new Map<TopicId, number>();
  list.forEach((word) => counts.set(word.topic, (counts.get(word.topic) ?? 0) + 1));
  return [...counts.entries()]
    .map(([id, count]) => ({ id, label: TOPIC_LABELS[id], count }))
    .sort((a, b) => b.count - a.count);
}

export const COUNTS = {
  levels: LEVELS.length,
  readings: READINGS.length,
  lessons: LESSONS.length,
  words: WORDS.length,
  grammar: GRAMMAR.length,
  verbs: IRREGULAR_VERBS.length,
  sounds: PHONEMES.length,
  exercises: LESSONS.reduce((sum, lesson) => sum + lesson.exercises.length, 0),
};

/** One search across words, grammar and lessons — what the site's search box uses. */
export interface SearchHit {
  kind: 'word' | 'grammar' | 'lesson';
  id: string;
  title: string;
  subtitle: string;
  href: string;
  level: LevelId;
}

export function search(query: string, limit = 24): SearchHit[] {
  const needle = query.trim().toLowerCase();
  if (needle.length < 2) return [];

  const hits: SearchHit[] = [];
  const matches = (value: string) => value.toLowerCase().includes(needle);

  for (const word of WORDS) {
    if (matches(word.en) || matches(word.ar) || matches(word.example)) {
      hits.push({
        kind: 'word',
        id: word.id,
        title: word.en,
        subtitle: `${word.ar} · /${word.ipa}/`,
        href: `/english/vocabulary?word=${encodeURIComponent(word.id)}`,
        level: word.level,
      });
    }
  }
  for (const topic of GRAMMAR) {
    if (matches(topic.title) || matches(topic.titleAr) || matches(topic.summary)) {
      hits.push({
        kind: 'grammar',
        id: topic.id,
        title: topic.title,
        subtitle: topic.summary,
        href: `/english/grammar/${topic.id}`,
        level: topic.level,
      });
    }
  }
  for (const item of LESSONS) {
    if (matches(item.title) || matches(item.goal)) {
      hits.push({
        kind: 'lesson',
        id: item.id,
        title: item.title,
        subtitle: item.goal,
        href: `/english/lesson/${item.id}`,
        level: item.level,
      });
    }
  }

  // Words first: a learner searching "water" wants the word, not a lesson that
  // happens to mention it.
  const rank = { word: 0, grammar: 1, lesson: 2 };
  return hits
    .sort((a, b) => rank[a.kind] - rank[b.kind] || a.title.length - b.title.length)
    .slice(0, limit);
}
