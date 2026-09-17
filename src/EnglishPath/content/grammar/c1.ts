import type { GrammarTopic } from '../types';

/**
 * C1 grammar: emphasis and control. Nothing here is needed to be understood —
 * everything here is needed to be taken seriously. These are the structures
 * that decide which part of a sentence carries its weight.
 */
export const C1_GRAMMAR: GrammarTopic[] = [
  {
    id: 'inversion',
    level: 'c1',
    title: 'Inversion after negative adverbials',
    titleAr: 'التقديم بعد الظروف النافية',
    summary: 'Putting a negative adverbial first, and swapping subject and verb behind it.',
    explain: [
      'When a sentence opens with never, rarely, seldom, not only, no sooner, under no circumstances, little or only then, the subject and auxiliary change places: Never had I seen anything like it.',
      'If there is no auxiliary, do supplies one, exactly as in a question: Rarely do we see such consensus.',
      'Not only … but also inverts the first half only: Not only did the price rise, but the quality also fell.',
      'No sooner is followed by than, not "when": No sooner had we sat down than the fire alarm rang.',
      'This is formal, literary and emphatic. Used once in a paragraph it lands; used three times it reads as parody.',
    ],
    tables: [
      {
        head: ['Ordinary', 'Inverted'],
        rows: [
          ['I have never seen such a thing.', 'Never have I seen such a thing.'],
          ['We rarely receive complaints.', 'Rarely do we receive complaints.'],
          ['She had only just arrived when it began.', 'Only just had she arrived when it began.'],
          ['You must not open it under any circumstances.', 'Under no circumstances must you open it.'],
        ],
      },
    ],
    examples: [
      { en: 'Not until the final page does the argument become clear.', ar: 'لا تتضح الحجة إلا في الصفحة الأخيرة.' },
      { en: 'Little did we know how long it would take.' },
      { en: 'No sooner had the results appeared than the phone started ringing.' },
    ],
    mistakes: [
      { wrong: 'Never I have seen that.', right: 'Never have I seen that.', why: 'The inversion is the whole point of fronting the negative.' },
      { wrong: 'No sooner had we left when it rained.', right: 'No sooner had we left than it rained.', why: 'No sooner pairs with than.' },
    ],
    related: ['cleft-sentences'],
  },
  {
    id: 'cleft-sentences',
    level: 'c1',
    title: 'Cleft sentences',
    titleAr: 'الجمل المشطورة',
    summary: 'Splitting a sentence in two to spotlight one part of it.',
    explain: [
      'It-cleft: It was the delay that caused the problem — not the cost. The spotlight falls on whatever follows "it was".',
      'What-cleft: What we need is more time. What surprised me was the silence. This puts the new information at the end, where English likes it.',
      'All-cleft narrows: All I want is an answer. All that changed was the name.',
      'Cleft sentences are how spoken English corrects a misunderstanding, and how written English controls emphasis without italics.',
    ],
    tables: [
      {
        head: ['Neutral', 'Cleft', 'Emphasis on'],
        rows: [
          ['The delay caused the problem.', 'It was the delay that caused the problem.', 'the delay'],
          ['We need more time.', 'What we need is more time.', 'more time'],
          ['I only want an answer.', 'All I want is an answer.', 'the smallness of the request'],
          ['She said nothing.', 'What she did was say nothing.', 'the action itself'],
        ],
      },
    ],
    examples: [
      { en: 'It was not the price that worried them, but the delivery time.', ar: 'لم يكن السعر ما أقلقهم، بل موعد التسليم.' },
      { en: 'What struck me was how calm everyone was.' },
      { en: 'All that remains is to sign it.' },
    ],
    mistakes: [
      { wrong: 'It is the delay what caused it.', right: 'It is the delay that caused it.', why: 'An it-cleft takes that or who, never what.' },
    ],
    related: ['inversion'],
  },
  {
    id: 'participle-clauses',
    level: 'c1',
    title: 'Participle clauses',
    titleAr: 'الجمل الوصفية المختصرة',
    summary: 'Compressing a clause into a phrase: Having finished, she left.',
    explain: [
      'An -ing clause replaces an active clause: Because he knew the area, he took a short cut → Knowing the area, he took a short cut.',
      'Having + participle marks the earlier of two actions: Having read the report, she called a meeting.',
      'A past participle replaces a passive clause: Written in 1890, the book still sells.',
      'The subject of the participle must be the subject of the main clause. Break that and you produce the dangling modifier — "Walking to the station, the rain started" says the rain was walking.',
      'This is the single most useful structure for tightening academic prose, because it removes a subject and an auxiliary from every sentence it touches.',
    ],
    examples: [
      { en: 'Having considered the evidence, the committee rejected the appeal.', ar: 'بعد أن درست اللجنة الأدلة، رفضت الاستئناف.' },
      { en: 'Built in the 1890s, the bridge carries four times its original load.' },
      { en: 'Given the circumstances, the decision was reasonable.' },
    ],
    mistakes: [
      { wrong: 'Walking to the station, the rain started.', right: 'As I was walking to the station, it started to rain.', why: 'The participle must belong to the main subject.' },
      { wrong: 'Having wrote the report, he left.', right: 'Having written the report, he left.', why: 'Having takes the participle.' },
    ],
    related: ['relative-advanced'],
  },
  {
    id: 'hedging',
    level: 'c1',
    title: 'Hedging',
    titleAr: 'التحوّط في الصياغة',
    summary: 'Claiming exactly as much as your evidence allows — no more.',
    explain: [
      'Academic and professional English almost never says "X causes Y". It says the data suggest, this may indicate, it appears that, there is a tendency towards.',
      'The tools are modals (may, might, could), reporting verbs (suggest, indicate, appear, seem, tend), adverbs (possibly, arguably, largely, to some extent) and quantifiers (many, most, a number of).',
      'Hedging is not vagueness. "The rise is largely attributable to seasonal demand" is a precise claim about how much can be attributed.',
      'Over-hedging is its own failure: a sentence with four hedges says nothing at all. One is usually enough.',
    ],
    tables: [
      {
        head: ['Unhedged', 'Hedged'],
        rows: [
          ['This proves the theory.', 'This lends support to the theory.'],
          ['Students always struggle with it.', 'Students tend to struggle with it.'],
          ['The policy failed.', 'The policy appears to have had limited effect.'],
          ['Everyone agrees.', 'There is broad agreement.'],
        ],
      },
    ],
    examples: [
      { en: 'The findings suggest a link, although the sample was small.', ar: 'تشير النتائج إلى وجود صلة، رغم صغر العينة.' },
      { en: 'It would appear that the two events are unrelated.' },
      { en: 'Arguably, the second option was always the stronger one.' },
    ],
    mistakes: [
      { wrong: 'It might possibly perhaps suggest a small tendency.', right: 'It suggests a small tendency.', why: 'One hedge carries the caution; four cancel each other out.' },
    ],
    related: ['nominalisation'],
  },
  {
    id: 'nominalisation',
    level: 'c1',
    title: 'Nominalisation',
    titleAr: 'الاسمية',
    summary: 'Turning verbs into nouns — the grammar of formal writing, for better and worse.',
    explain: [
      'Formal English packs information into noun phrases: The committee decided to reduce spending → The committee’s decision to reduce spending → the reduction in spending.',
      'This buys density and lets you make the action itself a subject: The reduction in spending caused the delay.',
      'It costs clarity. An over-nominalised sentence hides who did what: "A determination was made regarding the implementation of the reduction" names nobody.',
      'Use it to carry an idea forward from the previous sentence, and reach for the verb again when the actor matters.',
    ],
    tables: [
      {
        head: ['Verb', 'Noun'],
        rows: [
          ['analyse', 'analysis'],
          ['decide', 'decision'],
          ['fail', 'failure'],
          ['reduce', 'reduction'],
          ['assume', 'assumption'],
          ['implement', 'implementation'],
        ],
      },
    ],
    examples: [
      { en: 'The failure of the first design led to a complete redesign.', ar: 'أدى فشل التصميم الأول إلى إعادة تصميم كاملة.' },
      { en: 'Implementation begins in March.' },
      { en: 'Their refusal to comment was itself informative.' },
    ],
    mistakes: [
      { wrong: 'The making of a decision regarding the cancellation of the project took place.', right: 'The board decided to cancel the project.', why: 'Nominalisation is a tool, not a style.' },
    ],
    related: ['hedging'],
  },
  {
    id: 'subjunctive',
    level: 'c1',
    title: 'The subjunctive and formal conditionals',
    titleAr: 'صيغة الالتزام والشرط الرسمي',
    summary: 'I suggest that he be told. Were it not for the delay…',
    explain: [
      'After verbs of proposal — suggest, recommend, insist, demand, propose, request — formal English uses the bare base form for every subject: The board insists that he attend. She recommended that the clause be removed.',
      'British English often prefers should: The board insists that he should attend. Both are correct; the bare form is more formal and more common in American writing.',
      'Conditionals can drop if by inverting: Were it not for the funding, the project would have stopped. Had we known, we would have acted. Should you need help, please write.',
      'Fixed subjunctives survive in set phrases: be that as it may, come what may, so be it, God forbid.',
    ],
    examples: [
      { en: 'The committee recommends that the policy be reviewed annually.', ar: 'توصي اللجنة بأن تُراجع السياسة سنويًا.' },
      { en: 'Had the warning come earlier, the damage would have been smaller.' },
      { en: 'Should you require further information, do not hesitate to contact us.' },
    ],
    mistakes: [
      { wrong: 'I suggest that he goes home.', right: 'I suggest that he go home. / I suggest he should go home.', why: 'A proposal takes the base form or should.' },
      { wrong: 'If I would have had the money…', right: 'Had I had the money…', why: 'The inverted conditional never takes would.' },
    ],
    related: ['third-conditional'],
  },
  {
    id: 'advanced-modality',
    level: 'c1',
    title: 'would rather, had better, may well, be to',
    titleAr: 'صيغ متقدمة للأفعال الناقصة',
    summary: 'Preference, warning, probability and official instruction.',
    explain: [
      'Would rather + base verb for your own preference: I would rather wait. With a different subject, it takes the past: I would rather you waited.',
      'Had better + base verb is a warning with an implied consequence: You had better tell them today. It is stronger than should.',
      'May well / might well raises probability: That may well be the cheapest option.',
      'Be to + base verb is the language of instructions, schedules and news: Staff are to report at eight. The minister is to visit on Friday.',
      'Be about to and be on the point of mark imminence: They are about to announce it.',
    ],
    examples: [
      { en: 'I would rather you did not mention the price.', ar: 'أفضّل ألا تذكر السعر.' },
      { en: 'We had better leave now if we want to be on time.' },
      { en: 'The changes are to take effect from January.' },
    ],
    mistakes: [
      { wrong: 'I would rather to stay.', right: 'I would rather stay.', why: 'No to after would rather.' },
      { wrong: 'You had better to call him.', right: 'You had better call him.', why: 'Same rule.' },
    ],
    related: ['modals-past'],
  },
  {
    id: 'ellipsis',
    level: 'c1',
    title: 'Ellipsis and substitution',
    titleAr: 'الحذف والإحلال',
    summary: 'Leaving out what has already been said — the mark of natural English.',
    explain: [
      'Ellipsis removes repeated words: She can speak Turkish and I can too → She can speak Turkish and so can I.',
      'So and neither invert: So do I. Neither did they. Nor have we.',
      'One and ones replace countable nouns: I prefer the blue one. Do replaces a verb phrase: He works harder than I do. So replaces a whole clause: I think so. I hope not.',
      'After to, the rest of the verb can vanish: I would like to, but I cannot. This is extremely common in speech and rare in learner English, which is why learners sound more formal than they intend.',
    ],
    examples: [
      { en: 'I have not finished. — Neither have I.', ar: 'لم أنته. — ولا أنا.' },
      { en: 'She runs faster than he does.' },
      { en: 'Are they coming? — I think so.' },
      { en: 'I meant to call, but I forgot to.' },
    ],
    mistakes: [
      { wrong: 'Me too I did not go.', right: 'Neither did I.', why: 'The negative echo inverts.' },
      { wrong: 'I hope no.', right: 'I hope not.', why: 'Not, rather than no, replaces the clause.' },
    ],
    related: ['question-tags'],
  },
  {
    id: 'discourse-markers',
    level: 'c1',
    title: 'Discourse markers',
    titleAr: 'روابط الخطاب',
    summary: 'The small phrases that tell a reader what you are doing next.',
    explain: [
      'Adding: moreover, furthermore, what is more, in addition.',
      'Conceding then countering: admittedly, granted, that said, having said that, even so.',
      'Rephrasing: in other words, that is to say, put differently.',
      'Exemplifying: for instance, notably, in particular, to take one example.',
      'Concluding: on balance, all things considered, ultimately.',
      'These are signposts, not decoration. A reader who knows a concession is coming reads the next sentence differently — which is exactly what you want.',
    ],
    examples: [
      { en: 'The plan is expensive. That said, the alternative is worse.', ar: 'الخطة مكلفة. ومع ذلك، البديل أسوأ.' },
      { en: 'Admittedly, the sample was small; the pattern is nonetheless clear.' },
      { en: 'On balance, the second proposal is the stronger of the two.' },
    ],
    mistakes: [
      { wrong: 'In other hand, the cost is high.', right: 'On the other hand, the cost is high.', why: 'A fixed phrase — no variation.' },
      { wrong: 'Moreover, but the cost is high.', right: 'The cost, however, is high.', why: 'Two markers cancel each other.' },
    ],
    related: ['linking-contrast'],
  },
];
