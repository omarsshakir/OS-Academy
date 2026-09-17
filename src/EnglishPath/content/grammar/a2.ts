import type { GrammarTopic } from '../types';

/**
 * A2 grammar: time. The past, the future, and the first tools for comparing
 * and qualifying — the point where a learner stops describing only the moment
 * they are standing in.
 */
export const A2_GRAMMAR: GrammarTopic[] = [
  {
    id: 'past-simple',
    level: 'a2',
    title: 'Past simple',
    titleAr: 'الماضي البسيط',
    summary: 'For finished actions at a finished time.',
    explain: [
      'Regular verbs add -ed: worked, played, started. The ending is said three ways: /t/ after voiceless sounds (worked), /d/ after voiced ones (played), and /ɪd/ after t or d (wanted, needed).',
      'Irregular verbs change instead: go → went, see → saw, buy → bought. There are about a hundred in daily use, and they are worth learning in groups by pattern.',
      'Negatives and questions use did, and the main verb goes back to the base form: I did not go, Did you see it? The past is already carried by did, so the verb must not carry it as well.',
      'The past simple wants a finished time — yesterday, last week, in 2019, an hour ago. If the time is unfinished or unstated, English often prefers the present perfect instead.',
    ],
    tables: [
      {
        head: ['', 'Positive', 'Negative', 'Question'],
        rows: [
          ['Regular', 'I worked', 'I did not work', 'Did you work?'],
          ['Irregular', 'She went', 'She did not go', 'Did she go?'],
          ['be', 'They were', 'They were not', 'Were they?'],
        ],
      },
    ],
    examples: [
      { en: 'We arrived at nine and left at midnight.', ar: 'وصلنا التاسعة وغادرنا منتصف الليل.' },
      { en: 'She did not say anything.', ar: 'لم تقل شيئًا.' },
      { en: 'Did you speak to the manager?' },
      { en: 'I was at home all evening.', note: 'be does not use did.' },
    ],
    mistakes: [
      { wrong: 'I didn’t went.', right: 'I didn’t go.', why: 'did already marks the past.' },
      { wrong: 'Did you saw him?', right: 'Did you see him?', why: 'Same rule in questions.' },
      { wrong: 'I was go to the market.', right: 'I went to the market.', why: 'be and a main verb cannot share the clause.' },
    ],
    related: ['past-continuous', 'present-perfect'],
  },
  {
    id: 'past-continuous',
    level: 'a2',
    title: 'Past continuous',
    titleAr: 'الماضي المستمر',
    summary: 'For what was going on when something else happened.',
    explain: [
      'Form: was / were + verb-ing. I was working, they were waiting.',
      'It sets the scene; the past simple delivers the event: I was cooking when the phone rang. The longer action takes the continuous, the sudden one takes the simple.',
      'Use while with the continuous and when with the simple, and the sentence almost writes itself: While I was reading, the lights went out.',
    ],
    examples: [
      { en: 'It was raining when we left.', ar: 'كانت تمطر عندما غادرنا.' },
      { en: 'What were you doing at eight o’clock?' },
      { en: 'They were arguing while the baby was sleeping.' },
    ],
    mistakes: [
      { wrong: 'While I cooked, the phone rang.', right: 'While I was cooking, the phone rang.', why: 'While introduces the background action, which takes the continuous.' },
      { wrong: 'I was knowing the answer.', right: 'I knew the answer.', why: 'State verbs do not take the continuous.' },
    ],
    related: ['past-simple'],
  },
  {
    id: 'future-forms',
    level: 'a2',
    title: 'will, going to, and the present continuous',
    titleAr: 'صيغ المستقبل',
    summary: 'Three futures, chosen by how decided the thing already is.',
    explain: [
      'Will: decided at this moment, or a prediction with no evidence in front of you. "The phone is ringing — I will get it."',
      'Going to: already decided, or a prediction with evidence you can point at. "We are going to move in June." "Look at those clouds — it is going to rain."',
      'Present continuous: a fixed arrangement, usually with a time and often another person. "I am meeting the manager at four."',
      'All three are correct English; choosing the wrong one rarely breaks the sentence, but choosing the right one makes it sound native.',
    ],
    tables: [
      {
        head: ['Form', 'Use', 'Example'],
        rows: [
          ['will', 'decision now, offer, promise', 'I will help you.'],
          ['going to', 'plan already made', 'She is going to study medicine.'],
          ['going to', 'prediction from evidence', 'It is going to rain.'],
          ['present continuous', 'fixed arrangement', 'We are flying on Tuesday.'],
        ],
      },
    ],
    examples: [
      { en: 'I think it will be fine.', ar: 'أظن أن الأمور ستكون بخير.' },
      { en: 'They are going to open a second shop.' },
      { en: 'I am seeing the doctor tomorrow at ten.' },
    ],
    mistakes: [
      { wrong: 'I will meet him tomorrow at four — it is arranged.', right: 'I am meeting him tomorrow at four.', why: 'An arrangement takes the present continuous.' },
      { wrong: 'When I will arrive, I will call you.', right: 'When I arrive, I will call you.', why: 'After when, if, before and until, English uses the present for future time.' },
    ],
    related: ['present-continuous', 'first-conditional'],
  },
  {
    id: 'comparatives',
    level: 'a2',
    title: 'Comparatives and superlatives',
    titleAr: 'المقارنة والتفضيل',
    summary: 'Short adjectives add -er and -est; longer ones take more and most.',
    explain: [
      'One syllable: cheap → cheaper → the cheapest. A final consonant after a single vowel doubles: big → bigger. A final -y becomes -i: happy → happier.',
      'Two syllables or more: expensive → more expensive → the most expensive.',
      'Irregulars to learn once: good → better → best; bad → worse → worst; far → further → furthest.',
      'Than follows a comparative; the goes before a superlative: cheaper than that one, the cheapest in the shop. For equality, use as … as: as cheap as this one.',
    ],
    tables: [
      {
        head: ['Adjective', 'Comparative', 'Superlative'],
        rows: [
          ['cheap', 'cheaper', 'the cheapest'],
          ['big', 'bigger', 'the biggest'],
          ['easy', 'easier', 'the easiest'],
          ['expensive', 'more expensive', 'the most expensive'],
          ['good', 'better', 'the best'],
        ],
      },
    ],
    examples: [
      { en: 'This flat is cheaper than the last one.', ar: 'هذه الشقة أرخص من السابقة.' },
      { en: 'It was the best meal of the trip.' },
      { en: 'My English is not as good as his.' },
    ],
    mistakes: [
      { wrong: 'more cheaper', right: 'cheaper', why: 'Never both at once.' },
      { wrong: 'It is more big than mine.', right: 'It is bigger than mine.', why: 'One-syllable adjectives take -er.' },
      { wrong: 'the most cheapest', right: 'the cheapest', why: 'Same rule for superlatives.' },
    ],
    related: ['adverbs'],
  },
  {
    id: 'countable',
    level: 'a2',
    title: 'Countable and uncountable',
    titleAr: 'المعدود وغير المعدود',
    summary: 'Some nouns can be counted; others are measured, and English decides which is which.',
    explain: [
      'Countable nouns have a plural and take a/an: a chair, three chairs. Uncountable nouns have no plural and no a/an: water, money, bread, advice, information, news, furniture, luggage, homework, traffic, weather.',
      'Some of these are countable in Arabic and not in English, which is why "informations" and "advices" are such frequent mistakes.',
      'Quantity words split the same way: many chairs / much water; a few chairs / a little water. A lot of works with both, which is why it is so common.',
      'To count an uncountable noun, add a container or a unit: a glass of water, a piece of advice, two loaves of bread.',
    ],
    tables: [
      {
        head: ['Countable', 'Uncountable'],
        rows: [
          ['How many chairs?', 'How much water?'],
          ['a few problems', 'a little time'],
          ['three suitcases', 'a lot of luggage'],
          ['some ideas', 'some information'],
        ],
      },
    ],
    examples: [
      { en: 'Could I have some information about the course?' },
      { en: 'There is not much time left.' },
      { en: 'He gave me two pieces of advice.' },
    ],
    mistakes: [
      { wrong: 'many informations', right: 'a lot of information', why: 'Information is uncountable.' },
      { wrong: 'I have a homework.', right: 'I have homework. / I have a piece of homework.', why: 'No article with an uncountable noun.' },
      { wrong: 'The news are bad.', right: 'The news is bad.', why: 'News looks plural but is uncountable.' },
    ],
    related: ['articles', 'plurals'],
  },
  {
    id: 'present-perfect',
    level: 'a2',
    title: 'Present perfect: the past that still matters',
    titleAr: 'المضارع التام',
    summary: 'For experience, for news, and for what started in the past and is still true.',
    explain: [
      'Form: have / has + past participle. I have seen it, she has gone.',
      'Use it when the time is not finished or not stated: I have been to Istanbul (some time in my life). Compare: I went to Istanbul in 2019 (a finished time, so past simple).',
      'Ever and never go with experience; just, already and yet go with news; for and since go with things still going on: for three years, since 2020.',
      'This is the tense Arabic speakers most often skip, because Arabic marks the same meanings differently. The test is simple: if you can add "yesterday" or "last week", use the past simple instead.',
    ],
    tables: [
      {
        head: ['Present perfect', 'Past simple'],
        rows: [
          ['I have finished the report.', 'I finished it on Monday.'],
          ['She has lived here for ten years.', 'She lived there for two years, then moved.'],
          ['Have you ever flown?', 'Did you fly last summer?'],
        ],
      },
    ],
    examples: [
      { en: 'I have never eaten sushi.', ar: 'لم آكل السوشي قط.' },
      { en: 'They have just arrived.' },
      { en: 'We have known each other since school.' },
      { en: 'Have you finished yet?' },
    ],
    mistakes: [
      { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', why: 'A finished time takes the past simple.' },
      { wrong: 'I am here since Monday.', right: 'I have been here since Monday.', why: 'Something that started in the past and continues takes the present perfect.' },
      { wrong: 'She has went home.', right: 'She has gone home.', why: 'The perfect takes the participle, not the past.' },
    ],
    related: ['past-simple'],
  },
  {
    id: 'adverbs',
    level: 'a2',
    title: 'Adverbs of manner and frequency',
    titleAr: 'ظروف الحال والتكرار',
    summary: 'How something is done, and how often.',
    explain: [
      'Most adverbs of manner add -ly to the adjective: quick → quickly, careful → carefully. A final -y becomes -ily: easy → easily. Some do not change at all: fast, hard, late. Good becomes well.',
      'Adverbs of frequency (always, usually, often, sometimes, rarely, never) go before the main verb but after be: He always arrives early. He is always early.',
      'Longer frequency phrases (every day, twice a week, once a month) go at the end: I go to the gym twice a week.',
    ],
    examples: [
      { en: 'She speaks English fluently.' },
      { en: 'He drives carefully in the rain.' },
      { en: 'I usually work from home on Fridays.' },
      { en: 'They hardly ever go out during the week.' },
    ],
    mistakes: [
      { wrong: 'She speaks good English fluent.', right: 'She speaks English fluently.', why: 'The verb takes an adverb, not an adjective.' },
      { wrong: 'I go always by bus.', right: 'I always go by bus.', why: 'Frequency adverbs sit before the main verb.' },
      { wrong: 'He plays good.', right: 'He plays well.', why: 'Good is the adjective; well is the adverb.' },
    ],
    related: ['comparatives'],
  },
  {
    id: 'modals-advice',
    level: 'a2',
    title: 'should, must and have to',
    titleAr: 'النصيحة والالتزام',
    summary: 'Advice, obligation, and the difference between them.',
    explain: [
      'Should: advice or a good idea. You should see a doctor. The negative is should not.',
      'Must: strong obligation, usually from the speaker. Rules and notices use it: Passengers must show a ticket.',
      'Have to: obligation from outside — a rule, a job, a situation. I have to work on Saturday. In questions and the past, have to is the one that survives: Did you have to pay?',
      'The negatives split apart completely. Must not = it is forbidden. Do not have to = it is not necessary. Getting these two the wrong way round changes the meaning entirely.',
    ],
    tables: [
      {
        head: ['Form', 'Meaning', 'Example'],
        rows: [
          ['should', 'advice', 'You should rest.'],
          ['must', 'strong obligation or rule', 'You must wear a seatbelt.'],
          ['have to', 'obligation from outside', 'I have to be there at eight.'],
          ['must not', 'forbidden', 'You must not park here.'],
          ['do not have to', 'not necessary', 'You do not have to come.'],
        ],
      },
    ],
    examples: [
      { en: 'You should take the earlier train.', ar: 'يجدر بك أن تأخذ القطار الأبكر.' },
      { en: 'I had to wait an hour.', note: 'Past of both must and have to.' },
      { en: 'You do not have to pay today.' },
    ],
    mistakes: [
      { wrong: 'You must not to smoke here.', right: 'You must not smoke here.', why: 'No to after a modal.' },
      { wrong: 'You must not come if you are busy.', right: 'You do not have to come if you are busy.', why: 'Must not forbids; do not have to releases.' },
      { wrong: 'I must worked late.', right: 'I had to work late.', why: 'Must has no past — have to supplies it.' },
    ],
    related: ['can-ability'],
  },
  {
    id: 'gerund-infinitive',
    level: 'a2',
    title: 'Verb + -ing or verb + to',
    titleAr: 'المصدر أو الاسم الفعلي',
    summary: 'Some verbs take -ing, some take to, and the list has to be learned.',
    explain: [
      'Verb + -ing: enjoy, finish, avoid, mind, suggest, practise, keep. I enjoy reading. He finished working at six.',
      'Verb + to: want, need, decide, hope, plan, promise, learn, offer, agree. I want to leave. She decided to stay.',
      'After a preposition, always -ing: interested in learning, good at cooking, before leaving, instead of waiting.',
      'A few verbs take both with the same meaning (start, begin, continue, like, love, hate) and a few change meaning: "I stopped smoking" (I gave it up) is not "I stopped to smoke" (I paused in order to smoke).',
    ],
    tables: [
      {
        head: ['+ -ing', '+ to', 'Both'],
        rows: [
          ['enjoy, finish, avoid', 'want, need, decide', 'start, begin, continue'],
          ['mind, suggest, practise', 'hope, plan, promise', 'like, love, hate'],
          ['keep, imagine, miss', 'learn, offer, agree', 'prefer'],
        ],
      },
    ],
    examples: [
      { en: 'I enjoy walking to work.' },
      { en: 'She wants to change jobs.' },
      { en: 'He is good at fixing things.', note: 'After a preposition: -ing.' },
      { en: 'They stopped to buy petrol.', note: 'They paused in order to buy it.' },
    ],
    mistakes: [
      { wrong: 'I enjoy to read.', right: 'I enjoy reading.', why: 'Enjoy takes -ing.' },
      { wrong: 'I am interested in to learn Turkish.', right: 'I am interested in learning Turkish.', why: 'After a preposition, -ing.' },
      { wrong: 'She wants going home.', right: 'She wants to go home.', why: 'Want takes to.' },
    ],
    related: ['present-continuous'],
  },
  {
    id: 'compounds',
    level: 'a2',
    title: 'somebody, anything, nowhere',
    titleAr: 'المركّبات مع some / any / no / every',
    summary: 'The four words combine with -body, -one, -thing and -where in a fixed grid.',
    explain: [
      'Some- in statements and offers, any- in questions and negatives, no- to be negative on its own, every- for all of them: someone called, did anyone call, no one called, everyone called.',
      'These words are singular: Everybody is here, not "are here". Somebody has left their bag — English now accepts "their" for an unknown person.',
      'Anything and any- can also mean "it does not matter which" in a positive sentence: Ask anyone, they will tell you.',
    ],
    tables: [
      {
        head: ['', 'people', 'things', 'places'],
        rows: [
          ['some-', 'someone / somebody', 'something', 'somewhere'],
          ['any-', 'anyone / anybody', 'anything', 'anywhere'],
          ['no-', 'no one / nobody', 'nothing', 'nowhere'],
          ['every-', 'everyone / everybody', 'everything', 'everywhere'],
        ],
      },
    ],
    examples: [
      { en: 'Is there anything to eat?' },
      { en: 'There is nothing in the fridge.' },
      { en: 'Everyone was late because of the traffic.' },
    ],
    mistakes: [
      { wrong: 'I did not see nobody.', right: 'I did not see anybody.', why: 'English allows one negative per clause.' },
      { wrong: 'Everybody are ready.', right: 'Everybody is ready.', why: 'These words are grammatically singular.' },
    ],
    related: ['articles'],
  },
];
