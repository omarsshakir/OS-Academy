import { EXTRA_READINGS } from './reading-extra';
import { EXPANSION_READINGS } from './reading-expansion';
import type { ReadingText } from './types';

/**
 * Graded reading. Each text is written at its level — not simplified from a
 * harder original, which is what makes most "graded readers" read like a
 * translation of something better.
 *
 * The glossary carries only what the level cannot be expected to know, and the
 * questions check understanding rather than memory for detail.
 */
export const READINGS: ReadingText[] = [
  {
    id: 'a1-new-flat',
    level: 'a1',
    title: 'A new flat',
    minutes: 2,
    kind: 'email',
    paragraphs: [
      'Hi Leyla,',
      'I am in my new flat! It is small, but it is very nice. There are two rooms, a kitchen and a bathroom. The kitchen is my favourite room, because it has a big window and a lot of light in the morning.',
      'The building is on a quiet street near the market. There is a good bakery on the corner, and the bus stop is two minutes from the door. I go to work at eight and I am home at six.',
      'My neighbour is an old man. He has a cat and he speaks very fast, so I understand about half of it. He is kind, though — yesterday he gave me bread and cheese.',
      'Come and see it on Friday. We can have tea in the kitchen.',
      'Omar',
    ],
    glossary: [
      { en: 'building', ar: 'مبنى' },
      { en: 'bakery', ar: 'مخبز' },
      { en: 'quiet', ar: 'هادئ' },
      { en: 'though', ar: 'لكن / مع ذلك', note: 'At the end of a sentence it softens what came before.' },
    ],
    questions: [
      { q: 'How many rooms does the flat have, apart from the kitchen and bathroom?', options: ['One', 'Two', 'Three', 'Four'], answer: 1 },
      { q: 'Why does Omar like the kitchen?', options: ['It is big', 'It is new', 'It has a big window and light', 'It has a table'], answer: 2 },
      { q: 'What does the neighbour do that is difficult for Omar?', options: ['He speaks very fast', 'He plays music', 'He asks questions', 'He is unkind'], answer: 0 },
      { q: 'When does Omar invite Leyla?', options: ['Tomorrow', 'On Friday', 'At the weekend', 'In the morning'], answer: 1 },
    ],
  },
  {
    id: 'a2-late-train',
    level: 'a2',
    title: 'The train that did not come',
    minutes: 3,
    kind: 'story',
    paragraphs: [
      'Last Tuesday I had an interview in another city. The train was at seven, so I got up at half past five, drank a coffee and walked to the station in the dark.',
      'At the station, a man was cleaning the floor and the screens were empty. I waited twenty minutes. Then a voice said that the seven o’clock train was cancelled because of a problem on the line.',
      'I was going to panic, but instead I asked at the desk. The woman there told me about a bus that left at half past seven and arrived at ten. My interview was at eleven, so it was still possible.',
      'The bus was slow and full, and a child behind me sang the same song for an hour. But I arrived at ten, I found the office, and I drank a second coffee before I went in.',
      'The interview went well. Two weeks later they offered me the job — and the first thing I bought with my first salary was a car.',
    ],
    glossary: [
      { en: 'interview', ar: 'مقابلة عمل' },
      { en: 'cancelled', ar: 'أُلغي' },
      { en: 'panic', ar: 'يذعر' },
      { en: 'salary', ar: 'راتب' },
      { en: 'instead', ar: 'بدلًا من ذلك' },
    ],
    questions: [
      { q: 'Why was the train cancelled?', options: ['Bad weather', 'A problem on the line', 'No driver', 'The story does not say'], answer: 1 },
      { q: 'How did the writer get to the other city?', options: ['By a later train', 'By car', 'By bus', 'By taxi'], answer: 2 },
      { q: 'What time did the writer arrive?', options: ['Seven', 'Half past seven', 'Ten', 'Eleven'], answer: 2 },
      { q: 'How did the story end?', options: ['They missed the interview', 'They got the job', 'They went home', 'They complained'], answer: 1 },
    ],
  },
  {
    id: 'b1-remote-work',
    level: 'b1',
    title: 'Working from anywhere',
    minutes: 4,
    kind: 'article',
    paragraphs: [
      'Ten years ago, working from home was something companies allowed occasionally, usually when someone was ill or waiting for a delivery. Today it is written into contracts, and in some industries it is the normal arrangement rather than the exception.',
      'The advantages are easy to list. People save the time they used to spend travelling, they can live further from expensive city centres, and many report that they concentrate better without the interruptions of an open-plan office.',
      'The difficulties are quieter but real. New employees learn a job partly by overhearing it, and that is hard to reproduce on a video call. Teams that never meet tend to become efficient at tasks and poor at trust. And the boundary between work and home, once physical, now depends entirely on the person.',
      'Most companies have settled on a compromise: two or three days in the office, the rest wherever the work gets done. It is not a perfect answer, but it recognises something important — that an office is not a place where work happens, but a place where people who work together happen to be.',
    ],
    glossary: [
      { en: 'occasionally', ar: 'أحيانًا' },
      { en: 'contract', ar: 'عقد' },
      { en: 'interruption', ar: 'مقاطعة' },
      { en: 'boundary', ar: 'حدّ / فاصل' },
      { en: 'compromise', ar: 'حل وسط' },
    ],
    questions: [
      { q: 'What was working from home ten years ago?', options: ['Normal', 'Occasional and exceptional', 'Forbidden', 'Only for managers'], answer: 1 },
      { q: 'Which advantage is mentioned?', options: ['Higher salaries', 'Saving travel time', 'More holidays', 'Better equipment'], answer: 1 },
      { q: 'What does the writer say is hard for new employees?', options: ['Using the software', 'Learning by overhearing', 'Getting paid', 'Meeting clients'], answer: 1 },
      { q: 'What is the writer’s view of the compromise?', options: ['It is perfect', 'It is useless', 'It is imperfect but sensible', 'It will end soon'], answer: 2 },
    ],
  },
  {
    id: 'b2-city-water',
    level: 'b2',
    title: 'The city that ran out of water',
    minutes: 5,
    kind: 'report',
    paragraphs: [
      'In 2018, Cape Town came within three months of what its officials called Day Zero: the date on which the municipal supply would be shut off and four million residents would queue at collection points for a daily ration of twenty-five litres.',
      'The crisis had been building for three years of drought, but drought alone does not empty a reservoir. The city had grown by roughly a third since the last serious shortage, and a plan drawn up for a smaller population had been repeatedly postponed on the grounds that the rains had always returned before.',
      'What averted Day Zero was not a single measure but an uncomfortable combination of them. Tariffs were raised steeply for heavy users. Pressure in the pipes was reduced, which cut both consumption and leaks. Agricultural allocations were diverted. And, most controversially, the city published a map showing which households were meeting their targets, turning a private matter into a visible one.',
      'Consumption fell by more than half. The rains came in June, the reservoirs recovered, and the restrictions were eased — but the lesson that stayed was less about weather than about arithmetic. A supply designed for a city that no longer exists will fail; the only question is which year it does so.',
    ],
    glossary: [
      { en: 'municipal', ar: 'بلدي' },
      { en: 'ration', ar: 'حصة' },
      { en: 'drought', ar: 'جفاف' },
      { en: 'postpone', ar: 'يؤجّل' },
      { en: 'avert', ar: 'يتفادى' },
      { en: 'tariff', ar: 'تعريفة' },
      { en: 'allocation', ar: 'تخصيص' },
    ],
    questions: [
      { q: 'What was Day Zero?', options: ['The first day of the drought', 'The day the taps would be turned off', 'A protest', 'A government report'], answer: 1 },
      { q: 'Why does the writer say drought alone was not the cause?', options: ['The rains never stopped', 'The city had grown and the plan was postponed', 'The reservoirs were new', 'Farmers used no water'], answer: 1 },
      { q: 'Which measure is described as most controversial?', options: ['Raising tariffs', 'Reducing pipe pressure', 'Publishing a map of household use', 'Diverting farm water'], answer: 2 },
      { q: 'What is the lesson the writer draws?', options: ['Rain always returns', 'Supply must match the city that exists now', 'Cities should not grow', 'Rationing does not work'], answer: 1 },
    ],
  },
  ...EXTRA_READINGS,
  ...EXPANSION_READINGS,
];

export const READING_BY_ID: Record<string, ReadingText> = Object.fromEntries(
  READINGS.map((text) => [text.id, text]),
);
