import type { GrammarTopic } from '../types';

/**
 * B1 grammar: the structures that let a speaker reason rather than only
 * report — conditions, consequences, other people's words, and the passive.
 */
export const B1_GRAMMAR: GrammarTopic[] = [
  {
    id: 'present-perfect-continuous',
    level: 'b1',
    title: 'Present perfect continuous',
    titleAr: 'المضارع التام المستمر',
    summary: 'For how long something has been going on — with the emphasis on the going on.',
    explain: [
      'Form: have / has been + verb-ing. I have been waiting, she has been working.',
      'Use it for an activity that started in the past and is still happening, or has just stopped and left a trace: "I have been running" (that is why I am out of breath).',
      'The simple perfect looks at the result; the continuous looks at the activity. "I have read three chapters" counts what is finished. "I have been reading all morning" describes how the morning was spent.',
      'State verbs (know, be, own, believe) do not take it: say "I have known her for years", never "I have been knowing".',
    ],
    tables: [
      {
        head: ['Present perfect', 'Present perfect continuous'],
        rows: [
          ['I have written three emails.', 'I have been writing emails all morning.'],
          ['She has fixed the problem.', 'She has been fixing it since nine.'],
          ['We have lived here for ten years.', 'We have been living here for ten years.'],
        ],
        caption: 'With live, work and study, both are natural and mean nearly the same thing.',
      },
    ],
    examples: [
      { en: 'How long have you been learning English?', ar: 'منذ متى وأنت تتعلم الإنجليزية؟' },
      { en: 'It has been raining since lunchtime.' },
      { en: 'They have been waiting for an answer for weeks.' },
    ],
    mistakes: [
      { wrong: 'I am working here since 2020.', right: 'I have been working here since 2020.', why: 'Something that started in the past and continues takes a perfect form.' },
      { wrong: 'I have been knowing him for years.', right: 'I have known him for years.', why: 'Know is a state verb.' },
    ],
    related: ['present-perfect', 'past-perfect'],
  },
  {
    id: 'past-perfect',
    level: 'b1',
    title: 'Past perfect',
    titleAr: 'الماضي التام',
    summary: 'The past before the past — for putting two finished events in order.',
    explain: [
      'Form: had + past participle, the same for every person. I had left, they had finished.',
      'Use it when you are already talking about the past and need to reach further back: "When I arrived, they had already eaten." The eating came first; the arriving is the story’s present.',
      'If the order is already obvious — from after, before, or simply from the sequence — the past simple is enough. English uses the past perfect where the order would otherwise be unclear or surprising.',
      'It is also what by the time, already, never before and it was the first time pull after them.',
    ],
    examples: [
      { en: 'The train had left by the time we got to the platform.', ar: 'كان القطار قد غادر قبل أن نصل إلى الرصيف.' },
      { en: 'She told me she had seen the film before.' },
      { en: 'It was the first time I had flown.' },
      { en: 'I ate after I had finished work.', note: 'After makes the order clear, so "after I finished" is also fine.' },
    ],
    mistakes: [
      { wrong: 'When I arrived, they already ate.', right: 'When I arrived, they had already eaten.', why: 'The earlier of two past events takes the past perfect.' },
      { wrong: 'I had gone there yesterday.', right: 'I went there yesterday.', why: 'One past event on its own needs only the past simple.' },
    ],
    related: ['past-simple', 'reported-speech'],
  },
  {
    id: 'first-conditional',
    level: 'b1',
    title: 'First conditional: real possibilities',
    titleAr: 'الشرط الأول',
    summary: 'If + present, will + base — for what is genuinely likely.',
    explain: [
      'Pattern: If it rains, we will stay in. The if clause takes the present even though it points at the future; the result clause takes will.',
      'Either half can come first. When the if clause leads, it is followed by a comma; when it trails, no comma is needed.',
      'Will can be replaced by may, might, can, should or an imperative: If you see him, tell him to call me.',
      'Unless means "if not": Unless you book now, there will be nothing left.',
    ],
    tables: [
      {
        head: ['Condition', 'Result', 'Meaning'],
        rows: [
          ['If I have time,', 'I will call you.', 'a real possibility'],
          ['If you heat water to 100°C,', 'it boils.', 'always true — the zero conditional'],
          ['Unless we leave now,', 'we will miss it.', 'if we do not leave'],
        ],
      },
    ],
    examples: [
      { en: 'If the shop is closed, we will go tomorrow.', ar: 'إذا كان المتجر مغلقًا، سنذهب غدًا.' },
      { en: 'I will let you know if anything changes.' },
      { en: 'If you are late again, they might not wait.' },
    ],
    mistakes: [
      { wrong: 'If it will rain, we will stay in.', right: 'If it rains, we will stay in.', why: 'No will in the if clause.' },
      { wrong: 'If you will not hurry, we are late.', right: 'If you do not hurry, we will be late.', why: 'Present in the condition, will in the result.' },
    ],
    related: ['second-conditional', 'future-forms'],
  },
  {
    id: 'second-conditional',
    level: 'b1',
    title: 'Second conditional: imagined situations',
    titleAr: 'الشرط الثاني',
    summary: 'If + past, would + base — for the unreal, the unlikely and the hypothetical.',
    explain: [
      'Pattern: If I had more time, I would learn another language. The past form here is not about past time; it marks distance from reality.',
      'With be, formal English uses were for every person: If I were you, I would wait. "If I was you" is common in speech and still marked wrong in exams.',
      'Compare the two conditionals directly. "If I win the lottery, I will buy a house" — I have a ticket. "If I won the lottery, I would buy a house" — I am dreaming.',
      'Could and might replace would when the result is less certain: If we left now, we might still catch it.',
    ],
    examples: [
      { en: 'If I were you, I would take the earlier flight.', ar: 'لو كنت مكانك لأخذت الرحلة الأبكر.' },
      { en: 'If we had a car, we would visit more often.' },
      { en: 'What would you do if they said no?' },
    ],
    mistakes: [
      { wrong: 'If I would have money, I would travel.', right: 'If I had money, I would travel.', why: 'Would belongs in the result, not in the condition.' },
      { wrong: 'If I was you…', right: 'If I were you…', why: 'The fixed form for advice.' },
    ],
    related: ['first-conditional'],
  },
  {
    id: 'reported-speech',
    level: 'b1',
    title: 'Reported speech',
    titleAr: 'الكلام المنقول',
    summary: 'Saying what someone said, one step back in time.',
    explain: [
      'When the reporting verb is in the past, the tense usually shifts back: present → past, past → past perfect, will → would, can → could, must → had to.',
      'Pronouns and time words move with it: "I will call you tomorrow" → He said he would call me the next day.',
      'Say takes no person; tell needs one: He said that he was tired. He told me that he was tired.',
      'Reported questions keep statement word order and drop do: "Where do you live?" → She asked where I lived. Yes/no questions take if or whether: She asked if I had finished.',
      'No shift is needed when the thing is still true: He said he lives in Ankara — and he still does.',
    ],
    tables: [
      {
        head: ['Direct', 'Reported'],
        rows: [
          ['"I am busy."', 'He said he was busy.'],
          ['"We finished it."', 'She said they had finished it.'],
          ['"I will help."', 'He said he would help.'],
          ['"Where is the office?"', 'She asked where the office was.'],
          ['"Do you agree?"', 'He asked if I agreed.'],
        ],
      },
    ],
    examples: [
      { en: 'She told me she had already sent it.', ar: 'قالت لي إنها أرسلته بالفعل.' },
      { en: 'They asked whether we needed more time.' },
      { en: 'He asked me to wait outside.', note: 'Requests: ask someone to do something.' },
    ],
    mistakes: [
      { wrong: 'He said me that he was late.', right: 'He told me that he was late.', why: 'Say takes no object; tell does.' },
      { wrong: 'She asked where was the office.', right: 'She asked where the office was.', why: 'A reported question keeps statement order.' },
    ],
    related: ['past-perfect'],
  },
  {
    id: 'relative-clauses',
    level: 'b1',
    title: 'Relative clauses',
    titleAr: 'جمل الوصل',
    summary: 'who, which, that, where — joining two sentences into one.',
    explain: [
      'Use who for people, which for things, where for places, whose for possession, and that for people or things in defining clauses.',
      'A defining clause says which one, and takes no commas: The man who called is waiting. Remove it and the sentence no longer identifies anyone.',
      'A non-defining clause adds extra information, takes commas, and cannot use that: My manager, who studied in Cairo, speaks four languages.',
      'When the relative word is the object, it can be dropped: The book (that) I bought is over there. When it is the subject, it cannot: The man who called, never "The man called is waiting".',
    ],
    tables: [
      {
        head: ['Word', 'Used for', 'Example'],
        rows: [
          ['who', 'people', 'the colleague who helped me'],
          ['which', 'things', 'the report which arrived late'],
          ['that', 'people or things (defining)', 'the email that you sent'],
          ['where', 'places', 'the office where we met'],
          ['whose', 'possession', 'the student whose laptop broke'],
        ],
      },
    ],
    examples: [
      { en: 'The woman who interviewed me was the head of department.', ar: 'المرأة التي أجرت معي المقابلة كانت رئيسة القسم.' },
      { en: 'This is the café where we first met.' },
      { en: 'The flat, which had been empty for a year, needed painting.' },
    ],
    mistakes: [
      { wrong: 'The man which called…', right: 'The man who called…', why: 'Which is not used for people.' },
      { wrong: 'The book that I bought it is good.', right: 'The book that I bought is good.', why: 'The relative word replaces the object — do not repeat it.' },
    ],
    related: ['passive'],
  },
  {
    id: 'passive',
    level: 'b1',
    title: 'The passive',
    titleAr: 'المبني للمجهول',
    summary: 'For when what happened matters more than who did it.',
    explain: [
      'Form: be + past participle, in whatever tense you need: is built, was built, has been built, will be built, is being built.',
      'Use it when the doer is unknown, obvious, or simply not the point: My bike was stolen. The results will be published in June.',
      'Add by only when the doer is worth naming: The report was written by the whole team.',
      'English uses the passive far more than Arabic does, especially in news, science and official writing — which is why translated Arabic can read as oddly personal in English.',
    ],
    tables: [
      {
        head: ['Tense', 'Active', 'Passive'],
        rows: [
          ['present', 'They clean the office daily.', 'The office is cleaned daily.'],
          ['past', 'Someone stole my bike.', 'My bike was stolen.'],
          ['present perfect', 'They have repaired the road.', 'The road has been repaired.'],
          ['future', 'They will announce it tomorrow.', 'It will be announced tomorrow.'],
        ],
      },
    ],
    examples: [
      { en: 'The building was finished in 1974.', ar: 'اكتمل المبنى عام ١٩٧٤.' },
      { en: 'Applications are reviewed within two weeks.' },
      { en: 'Nothing has been decided yet.' },
    ],
    mistakes: [
      { wrong: 'The report was wrote yesterday.', right: 'The report was written yesterday.', why: 'The passive takes the participle.' },
      { wrong: 'It was happened last night.', right: 'It happened last night.', why: 'Happen has no passive — nobody does it to anything.' },
    ],
    related: ['relative-clauses'],
  },
  {
    id: 'modals-deduction',
    level: 'b1',
    title: 'must be, might be, cannot be',
    titleAr: 'الاستنتاج',
    summary: 'Saying how sure you are about what is true.',
    explain: [
      'Must: you are almost certain it is true. They must be at home — the lights are on.',
      'Might, may, could: it is possible. He might be stuck in traffic.',
      'Cannot (can’t): you are almost certain it is not true. That cannot be right — the total is wrong.',
      'For the past, add have + participle: He must have left already. She might have forgotten. They cannot have finished so quickly.',
    ],
    tables: [
      {
        head: ['How sure', 'Now', 'In the past'],
        rows: [
          ['almost certain it is true', 'must be', 'must have been'],
          ['possible', 'might / may / could be', 'might have been'],
          ['almost certain it is not', 'cannot be', 'cannot have been'],
        ],
      },
    ],
    examples: [
      { en: 'You must be tired after that journey.', ar: 'لا بد أنك متعب بعد تلك الرحلة.' },
      { en: 'She might have missed the message.' },
      { en: 'It cannot have been him — he was with me.' },
    ],
    mistakes: [
      { wrong: 'He must to be at work.', right: 'He must be at work.', why: 'No to after a modal.' },
      { wrong: 'It must not be true.', right: 'It cannot be true.', why: 'For a confident negative deduction, English uses cannot.' },
    ],
    related: ['modals-advice'],
  },
  {
    id: 'used-to',
    level: 'b1',
    title: 'used to, be used to, get used to',
    titleAr: 'اعتاد / معتاد',
    summary: 'Three lookalike phrases with three different meanings.',
    explain: [
      'Used to + base verb: a past habit or state that is over. I used to smoke. She used to live here.',
      'Be used to + noun or -ing: familiar with something now. I am used to the cold. He is not used to working nights.',
      'Get used to + noun or -ing: becoming familiar. You will get used to the accent.',
      'In negatives and questions the first one loses its d: I did not use to like tea. Did you use to work there?',
    ],
    examples: [
      { en: 'I used to walk to school every day.', ar: 'كنت أمشي إلى المدرسة كل يوم.' },
      { en: 'She is used to driving on the left now.' },
      { en: 'It takes a month to get used to the shifts.' },
    ],
    mistakes: [
      { wrong: 'I am used to smoke.', right: 'I used to smoke. / I am used to smoking.', why: 'Two different meanings — choose the one you mean.' },
      { wrong: 'I didn’t used to like it.', right: 'I didn’t use to like it.', why: 'Did already carries the past.' },
    ],
    related: ['past-simple'],
  },
  {
    id: 'question-tags',
    level: 'b1',
    title: 'Question tags',
    titleAr: 'الأسئلة الذيلية',
    summary: 'The little question at the end: isn’t it? don’t you? did they?',
    explain: [
      'The tag mirrors the sentence and flips it: a positive sentence takes a negative tag, a negative sentence takes a positive one. You are coming, aren’t you? You have not eaten, have you?',
      'It repeats the auxiliary. Where there is none, do supplies it: She works here, doesn’t she?',
      'Two irregulars worth learning: I am right, aren’t I? and Let us go, shall we?',
      'The intonation decides the meaning. Falling: you expect agreement. Rising: you are genuinely asking.',
    ],
    examples: [
      { en: 'It is cold today, isn’t it?' },
      { en: 'You did not tell him, did you?' },
      { en: 'They have finished, haven’t they?' },
    ],
    mistakes: [
      { wrong: 'You are coming, no?', right: 'You are coming, aren’t you?', why: '"No?" is common in other languages; English mirrors the verb instead.' },
      { wrong: 'She works here, isn’t she?', right: 'She works here, doesn’t she?', why: 'The tag repeats the auxiliary the sentence would use.' },
    ],
    related: ['questions'],
  },
];
