import type { GrammarTopic } from '../types';

/**
 * B2 grammar: regret, distance and emphasis. The structures here are what let
 * a speaker talk about what did not happen, report without committing to it,
 * and put the weight of a sentence exactly where they want it.
 */
export const B2_GRAMMAR: GrammarTopic[] = [
  {
    id: 'third-conditional',
    level: 'b2',
    title: 'Third conditional: the past that did not happen',
    titleAr: 'الشرط الثالث',
    summary: 'If + past perfect, would have + participle — for regret and hindsight.',
    explain: [
      'Pattern: If I had known, I would have told you. Both halves point at a past that never occurred.',
      'This is the grammar of regret, blame and analysis: If we had booked earlier, it would have been cheaper.',
      'Could have and might have soften the result: If you had asked, I might have helped.',
      'Mixed conditionals join a past condition to a present result: If I had taken that job, I would be in Ankara now. The condition is past; the consequence is today.',
    ],
    tables: [
      {
        head: ['Condition', 'Result', 'Time'],
        rows: [
          ['If I had studied,', 'I would have passed.', 'both past'],
          ['If I had studied medicine,', 'I would be a doctor now.', 'past condition, present result'],
          ['If I were more organised,', 'I would have finished by now.', 'present condition, past result'],
        ],
      },
    ],
    examples: [
      { en: 'If we had left earlier, we would not have missed the train.', ar: 'لو غادرنا أبكر لما فاتنا القطار.' },
      { en: 'She would have called if she had had your number.' },
      { en: 'If they had listened, none of this would be happening.' },
    ],
    mistakes: [
      { wrong: 'If I would have known…', right: 'If I had known…', why: 'Would never appears in the if clause.' },
      { wrong: 'If I had known, I would told you.', right: '…I would have told you.', why: 'The result needs have + participle.' },
    ],
    related: ['second-conditional', 'wish'],
  },
  {
    id: 'wish',
    level: 'b2',
    title: 'wish and if only',
    titleAr: 'التمني',
    summary: 'Wanting the present to be different, the past undone, or someone to stop.',
    explain: [
      'Wish + past simple: the present is not as you want. I wish I had more time. I wish I spoke Turkish.',
      'Wish + past perfect: regret about the past. I wish I had said something.',
      'Wish + would: annoyance at something someone keeps doing, or a wish for change. I wish it would stop raining. I wish you would listen.',
      'You cannot use wish + would about yourself — "I wish I would be taller" is not English; use wish + past: I wish I were taller.',
      'If only works the same way, with more feeling: If only we had known.',
    ],
    tables: [
      {
        head: ['Form', 'Meaning', 'Example'],
        rows: [
          ['wish + past simple', 'the present is wrong', 'I wish I had a car.'],
          ['wish + past perfect', 'regret about the past', 'I wish I had studied harder.'],
          ['wish + would', 'annoyance, or wanting change', 'I wish he would answer.'],
        ],
      },
    ],
    examples: [
      { en: 'I wish I knew the answer.', ar: 'ليتني أعرف الجواب.' },
      { en: 'She wishes she had taken the other job.' },
      { en: 'If only they had told us sooner.' },
    ],
    mistakes: [
      { wrong: 'I wish I would have more time.', right: 'I wish I had more time.', why: 'Wish + would is not used about yourself.' },
      { wrong: 'I wish I would know.', right: 'I wish I knew.', why: 'The present wish takes the past simple.' },
    ],
    related: ['third-conditional'],
  },
  {
    id: 'narrative-tenses',
    level: 'b2',
    title: 'Narrative tenses',
    titleAr: 'أزمنة السرد',
    summary: 'Four past tenses working together to tell one story.',
    explain: [
      'Past simple carries the events: I arrived, opened the door, sat down.',
      'Past continuous sets the scene: It was raining and the street was emptying.',
      'Past perfect reaches further back: Someone had left a note on the table.',
      'Past perfect continuous gives the duration of that earlier action: They had been waiting for an hour before anyone came.',
      'Good narrative writing moves between all four. Using only the past simple is what makes a story read like a list.',
    ],
    examples: [
      { en: 'It had been raining all night, and the road was still wet when we set off.', ar: 'كانت السماء تمطر طوال الليل، وكان الطريق ما زال مبللًا عندما انطلقنا.' },
      { en: 'She had been working there for a year when the company closed.' },
      { en: 'By the time the police arrived, the crowd had gone.' },
    ],
    mistakes: [
      { wrong: 'I was arriving at eight and had opened the door.', right: 'I arrived at eight and opened the door.', why: 'Plain events take the past simple.' },
    ],
    related: ['past-perfect', 'past-continuous'],
  },
  {
    id: 'passive-advanced',
    level: 'b2',
    title: 'Advanced passive',
    titleAr: 'المبني للمجهول المتقدم',
    summary: 'Reporting without naming, and having things done for you.',
    explain: [
      'Reporting passives distance the writer from the claim: It is said that the company is for sale. He is thought to have left the country. This is the standard voice of careful journalism.',
      'The causative have or get puts the doing on someone else: I had my laptop repaired. We are getting the kitchen painted. The subject arranges it; somebody else does it.',
      'Passive with two objects: verbs like give, send, offer and tell allow either object to lead. She was given the award. The award was given to her.',
      'Passive infinitives and -ing forms exist too: It needs to be checked. I hate being interrupted.',
    ],
    tables: [
      {
        head: ['Structure', 'Example'],
        rows: [
          ['It is said / believed / thought that…', 'It is believed that the fire started in the kitchen.'],
          ['subject + be said to + verb', 'He is said to be living abroad.'],
          ['have something done', 'We had the car serviced last week.'],
          ['get something done', 'I need to get my visa renewed.'],
        ],
      },
    ],
    examples: [
      { en: 'The building is thought to date from the 1890s.', ar: 'يُعتقد أن المبنى يعود إلى تسعينيات القرن التاسع عشر.' },
      { en: 'She had her passport stolen at the station.', note: 'Something happened to her — not something she arranged.' },
      { en: 'These figures need to be checked again.' },
    ],
    mistakes: [
      { wrong: 'I repaired my laptop at the shop.', right: 'I had my laptop repaired at the shop.', why: 'If someone else did the work, the causative says so.' },
      { wrong: 'It is said that he is left the country.', right: 'He is said to have left the country.', why: 'Match the structure to the tense you mean.' },
    ],
    related: ['passive'],
  },
  {
    id: 'modals-past',
    level: 'b2',
    title: 'should have, needn’t have, was supposed to',
    titleAr: 'الأفعال الناقصة في الماضي',
    summary: 'Criticising, regretting and describing what was expected but did not happen.',
    explain: [
      'Should have + participle: it was the right thing and it did not happen. You should have told me.',
      'Should not have: it happened and it was wrong. I should not have sent that email.',
      'Need not have + participle: it happened but was unnecessary. You need not have waited.',
      'Did not need to + verb: it was unnecessary, so it probably did not happen. I did not need to wait — that pair is worth keeping apart.',
      'Was supposed to: this was the plan, and reality differed. The delivery was supposed to arrive on Tuesday.',
    ],
    examples: [
      { en: 'You should have called — we waited an hour.', ar: 'كان عليك أن تتصل، انتظرنا ساعة.' },
      { en: 'I need not have brought my umbrella.' },
      { en: 'The meeting was supposed to last twenty minutes.' },
    ],
    mistakes: [
      { wrong: 'You should called me.', right: 'You should have called me.', why: 'Past modals need have + participle.' },
      { wrong: 'I didn’t need to bring an umbrella, so I brought one.', right: 'I need not have brought an umbrella.', why: 'The two forms say different things about what actually happened.' },
    ],
    related: ['modals-deduction', 'modals-advice'],
  },
  {
    id: 'relative-advanced',
    level: 'b2',
    title: 'Relative clauses, extended',
    titleAr: 'جمل الوصل المتقدمة',
    summary: 'whom, whose, prepositions, and clauses that comment on a whole sentence.',
    explain: [
      'In formal English, whom is the object form: the candidate whom we interviewed. In speech, who or nothing at all is normal.',
      'A preposition can move to the front in formal writing: the colleague to whom I sent it, the meeting at which it was decided. In ordinary English it stays at the end: the colleague I sent it to.',
      'Which can refer to the whole preceding clause: The train was late, which meant we missed the connection. Note the comma — this is always non-defining.',
      'Reduced relative clauses drop the relative word and the verb be: the report (which was) written last year, the people (who are) waiting outside.',
    ],
    examples: [
      { en: 'The engineer whose design won the contract is only thirty.', ar: 'المهندسة التي فاز تصميمها بالعقد عمرها ثلاثون فقط.' },
      { en: 'He arrived two hours late, which did not help.' },
      { en: 'This is the report referred to in the email.', note: 'A reduced relative clause.' },
    ],
    mistakes: [
      { wrong: 'The man which I spoke with him is outside.', right: 'The man I spoke to is outside.', why: 'Do not repeat the object pronoun after a relative clause.' },
    ],
    related: ['relative-clauses'],
  },
  {
    id: 'linking-contrast',
    level: 'b2',
    title: 'although, despite, however, whereas',
    titleAr: 'أدوات التضاد',
    summary: 'Four ways to say "but", each with its own grammar.',
    explain: [
      'Although / though + a clause: Although it was expensive, we bought it.',
      'Despite / in spite of + a noun or -ing: Despite the cost, we bought it. Despite being expensive… Never "despite of".',
      'However + a new sentence, with a comma: It was expensive. However, we bought it.',
      'Whereas and while draw a straight comparison between two facts: The first option is cheap, whereas the second is fast.',
      'Choosing the wrong one is the commonest punctuation mistake in B2 writing, because each takes a different structure after it.',
    ],
    tables: [
      {
        head: ['Word', 'Followed by', 'Example'],
        rows: [
          ['although / though', 'a clause', 'Although we tried, it failed.'],
          ['despite / in spite of', 'noun or -ing', 'Despite trying, we failed.'],
          ['however', 'a new sentence', 'We tried. However, it failed.'],
          ['whereas / while', 'a contrasting clause', 'He is cautious, whereas she takes risks.'],
        ],
      },
    ],
    examples: [
      { en: 'Despite the delay, the audience stayed.', ar: 'رغم التأخير، بقي الجمهور.' },
      { en: 'Although the data are incomplete, the trend is clear.' },
      { en: 'Sales rose in the north, whereas they fell in the south.' },
    ],
    mistakes: [
      { wrong: 'Despite of the rain, we walked.', right: 'Despite the rain, we walked.', why: 'Despite takes no "of"; in spite of does.' },
      { wrong: 'Although it was late, however we stayed.', right: 'Although it was late, we stayed.', why: 'One contrast word per sentence.' },
    ],
    related: ['articles-advanced'],
  },
  {
    id: 'articles-advanced',
    level: 'b2',
    title: 'Articles, the hard cases',
    titleAr: 'أدوات التعريف: الحالات الصعبة',
    summary: 'Generic statements, institutions, and the places where English uses no article at all.',
    explain: [
      'Three ways to generalise: Dogs are loyal (plural, no article) — A dog is loyal (any one) — The dog is a loyal animal (the species, formal). The plural is by far the most common.',
      'Institutions take no article when you mean the activity, and the when you mean the building: go to school / to the school to collect a form; in hospital / at the hospital where she works.',
      'No article with meals, most illnesses, languages, academic subjects, sports, or before someone’s job after "as": She works as a translator — but "as" with a role: He acted as chairman.',
      'The is used with rivers, seas, mountain ranges, deserts, plural countries and unique things: the Nile, the Alps, the Netherlands, the internet.',
    ],
    examples: [
      { en: 'Nurses are underpaid in most countries.', note: 'A general statement.' },
      { en: 'He is in hospital.', note: 'A patient. "At the hospital" would be a visitor or an employee.' },
      { en: 'She studied economics at university.' },
      { en: 'The Danube passes through four capitals.' },
    ],
    mistakes: [
      { wrong: 'The life is short.', right: 'Life is short.', why: 'General ideas take no article.' },
      { wrong: 'He plays the football.', right: 'He plays football.', why: 'Sports take no article; musical instruments take the.' },
    ],
    related: ['articles'],
  },
  {
    id: 'gerund-infinitive-meaning',
    level: 'b2',
    title: 'Verbs that change meaning',
    titleAr: 'أفعال يتغيّر معناها',
    summary: 'remember, forget, stop, try, regret — where -ing and to are not interchangeable.',
    explain: [
      'Remember / forget + -ing looks back at something you did: I remember locking the door. With to, it looks forward at a duty: Remember to lock the door.',
      'Stop + -ing ends the activity: He stopped smoking. Stop + to says why you paused: He stopped to smoke.',
      'Try + -ing is an experiment: Try turning it off and on. Try + to is an effort: I tried to fix it.',
      'Regret + -ing is about the past: I regret saying that. Regret + to is a formal way to deliver bad news: We regret to inform you…',
      'Mean, go on and need also split this way — which is why a dictionary entry alone will not tell you which one you want.',
    ],
    tables: [
      {
        head: ['Verb', '+ -ing', '+ to'],
        rows: [
          ['remember', 'I remember paying.', 'Remember to pay.'],
          ['stop', 'He stopped working.', 'He stopped to work.'],
          ['try', 'Try restarting it.', 'Try to restart it.'],
          ['regret', 'I regret telling him.', 'We regret to inform you…'],
        ],
      },
    ],
    examples: [
      { en: 'I remember sending the email, but it is not in the folder.' },
      { en: 'Please remember to send the email.' },
      { en: 'She stopped to answer the phone.' },
    ],
    mistakes: [
      { wrong: 'I stopped to smoke last year — I am much healthier.', right: 'I stopped smoking last year.', why: 'With to, "stopped to smoke" means you paused in order to smoke.' },
    ],
    related: ['gerund-infinitive'],
  },
  {
    id: 'future-perfect',
    level: 'b2',
    title: 'Future perfect and future continuous',
    titleAr: 'المستقبل التام والمستمر',
    summary: 'What will be finished by a point, and what will be in progress at one.',
    explain: [
      'Future perfect: will have + participle, for something completed before a future moment. By December we will have finished the first phase.',
      'Future continuous: will be + -ing, for something in progress at a future moment. This time tomorrow I will be flying to Ankara.',
      'The continuous also makes a polite, neutral enquiry that avoids sounding like a request: Will you be using the car tonight?',
      'Both often appear with by then, by the time, this time next week — the phrases that fix the future point they measure from.',
    ],
    examples: [
      { en: 'By the end of the year, the team will have doubled.', ar: 'بحلول نهاية العام سيكون الفريق قد تضاعف.' },
      { en: 'At nine tomorrow we will be sitting in the meeting.' },
      { en: 'Will you be joining us for lunch?' },
    ],
    mistakes: [
      { wrong: 'By June I will finish the course.', right: 'By June I will have finished the course.', why: '"By" a future point calls for the future perfect.' },
    ],
    related: ['future-forms'],
  },
];
