import type { Level } from './types';

/**
 * The six levels of EnglishPath, following the CEFR ladder the way the rest of
 * the academy does: A1 to C1, plus C1+ for the work that comes after "fluent"
 * — register, nuance, and the English of academic and professional writing.
 *
 * Each level states what the learner can do at the end of it, in the plain
 * terms a person would use to describe their own English.
 */
export const LEVELS: Level[] = [
  {
    id: 'a1',
    code: 'A1',
    name: 'Beginner',
    nameAr: 'مبتدئ',
    promise: 'Say who you are, ask for what you need, and understand slow, clear English.',
    canDo: [
      'Introduce yourself and ask someone about their name, job, country and family',
      'Order food, buy a ticket, ask a price and understand the answer',
      'Use the present of be, have and everyday verbs in statements, questions and negatives',
      'Read a short note or menu and write a simple message',
    ],
    hours: '80–100 hours',
  },
  {
    id: 'a2',
    code: 'A2',
    name: 'Elementary',
    nameAr: 'أساسي',
    promise: 'Handle everyday situations and talk about your past, your plans and your opinions in simple terms.',
    canDo: [
      'Tell a short story about the past with the past simple and past continuous',
      'Make plans and arrangements, and talk about the future with will, going to and the present continuous',
      'Compare things, describe people and places, and give directions',
      'Write a short email, a message of thanks, or a simple description of your day',
    ],
    hours: '100–120 hours',
  },
  {
    id: 'b1',
    code: 'B1',
    name: 'Intermediate',
    nameAr: 'متوسط',
    promise: 'Deal with most situations while travelling, working or studying, and explain your reasons.',
    canDo: [
      'Use the present perfect for experience and news, and tell the difference from the past simple',
      'Explain, agree, disagree and give reasons in a conversation that keeps moving',
      'Use the first and second conditionals, modal verbs and reported speech',
      'Write a clear paragraph: a complaint, an application, a description of a problem',
    ],
    hours: '150–180 hours',
  },
  {
    id: 'b2',
    code: 'B2',
    name: 'Upper intermediate',
    nameAr: 'فوق المتوسط',
    promise: 'Follow real conversation, argue a case, and write with structure and control.',
    canDo: [
      'Use the passive, relative clauses and the perfect tenses naturally',
      'Follow a discussion between native speakers and take part in it',
      'Argue a position in writing with linking, concession and evidence',
      'Read an article or report and separate fact from opinion',
    ],
    hours: '180–220 hours',
  },
  {
    id: 'c1',
    code: 'C1',
    name: 'Advanced',
    nameAr: 'متقدم',
    promise: 'Use English flexibly and precisely for academic, professional and social purposes.',
    canDo: [
      'Use inversion, cleft sentences and advanced conditionals to place emphasis exactly where you want it',
      'Choose between near-synonyms with the right connotation and register',
      'Read dense text quickly and summarise it accurately',
      'Write a structured essay, report or proposal that holds an argument together',
    ],
    hours: '220–260 hours',
  },
  {
    id: 'c1plus',
    code: 'C1+',
    name: 'Mastery track',
    nameAr: 'إتقان',
    promise: 'Write and speak like someone whose English no longer sounds translated.',
    canDo: [
      'Control register across academic, legal, journalistic and conversational English',
      'Use idiom, hedging and irony deliberately rather than by accident',
      'Edit your own writing for rhythm, precision and the words that carry weight',
      'Handle the English of negotiation, presentation and published writing',
    ],
    hours: '260+ hours',
  },
];

export const LEVEL_BY_ID = Object.fromEntries(LEVELS.map((level) => [level.id, level])) as Record<Level['id'], Level>;
