import type { ReadingText } from './types';

/**
 * Six more graded texts, one per level.
 *
 * Each is written at its level rather than simplified down from something
 * harder, and each carries the grammar its level has just learned: A1 gets
 * "have got" and demonstratives, B1 an argument with a concession in it, C1 a
 * piece whose conclusion outruns its evidence on purpose, so a critical reader
 * has something to find.
 */
export const EXTRA_READINGS: ReadingText[] = [
  {
    id: 'a1-market-day',
    level: 'a1',
    title: 'Market day',
    minutes: 2,
    kind: 'story',
    paragraphs: [
      'On Friday morning Hana goes to the market. She goes early, at seven, because the market is quiet then. After twelve it is very crowded and hot.',
      'She always buys the same things: bread, vegetables and cheese. The bread is warm, because the bakery is next to the market. The cheese is from a small shop near the gate.',
      'Hana has got a favourite seller. He is an old man with a grey beard and he sells vegetables. He is quiet and friendly, and he always says "take this one, it is better". He is right.',
      'At home, Hana puts everything on the kitchen shelf. Then she makes tea and sits on the balcony with one plate, one spoon and the newspaper.',
      'It is her favourite hour of the week.',
    ],
    glossary: [
      { en: 'crowded', ar: 'مزدحم' },
      { en: 'seller', ar: 'بائع' },
      { en: 'grey', ar: 'رمادي / أشيب' },
      { en: 'favourite', ar: 'مفضّل', note: 'American spelling: favorite.' },
    ],
    questions: [
      { q: 'Where does Hana go on Friday morning?', options: ['To the market', 'To work', 'To her sister', 'To the bank'], answer: 0 },
      { q: 'Why does she go at seven?', options: ['The shops close early', 'The market is quiet then', 'The bus is cheap', 'She starts work at eight'], answer: 1 },
      { q: 'Why does she like the vegetable seller?', options: ['He is cheap', 'He is quiet and friendly', 'He is her cousin', 'He gives presents'], answer: 1 },
      { q: 'What does she do at home?', options: ['She sleeps', 'She cooks lunch', 'She makes tea and sits on the balcony', 'She goes back to the market'], answer: 2 },
    ],
  },
  {
    id: 'a2-flat-above-bakery',
    level: 'a2',
    title: 'The flat above the bakery',
    minutes: 3,
    kind: 'story',
    paragraphs: [
      'Dilan found her first flat in a hurry. It was cheap, it was close to the university, and she signed the contract the same afternoon. She paid a deposit of two months rent and moved in on a Thursday.',
      'The problem started at eleven at night. The flat was above a café, and the café was open until two. She could hear every chair, every conversation and, at midnight, a man who sang. After three weeks she had not slept properly once.',
      'So she looked again, and this time she asked questions. Is it noisy? What is under the flat? When does it get loud? The agent showed her a small flat above a bakery on a quiet street, with a good discount because the last tenant had left suddenly.',
      'Dilan took it. Then, at four in the morning on her first night, the bakery started work. The smell came up through the floor — warm bread, every single morning, before the sun.',
      'She was furious for a week. After that, she started getting up at four as well. She now writes for two hours before work, with fresh bread from downstairs, and she tells everyone it was the best decision she ever made by accident.',
    ],
    glossary: [
      { en: 'in a hurry', ar: 'على عجل' },
      { en: 'deposit', ar: 'عربون' },
      { en: 'agent', ar: 'وكيل عقاري' },
      { en: 'furious', ar: 'غاضب جدًا', note: 'Much stronger than "angry".' },
      { en: 'by accident', ar: 'بالصدفة' },
    ],
    questions: [
      { q: 'Why did Dilan want to leave the first flat?', options: ['It was too expensive', 'It was too far from the university', 'It was noisy at night', 'The landlord sold it'], answer: 2 },
      { q: 'What did she do differently the second time?', options: ['She asked questions first', 'She paid more rent', 'She lived with a friend', 'She bought a flat'], answer: 0 },
      { q: 'What was the problem with the flat above the bakery?', options: ['The rent rose', 'The bakery started work at four in the morning', 'There was no water', 'It was too small'], answer: 1 },
      { q: 'How did the story end?', options: ['She moved again', 'She got used to it and now works early', 'She bought the bakery', 'She complained to the council'], answer: 1 },
    ],
  },
  {
    id: 'b1-should-we-move',
    level: 'b1',
    title: 'Should we move out of the centre?',
    minutes: 4,
    kind: 'essay',
    paragraphs: [
      'Every family in a growing city eventually has the same argument. Rents in the centre rise faster than salaries, the flats get smaller, and somebody suggests moving out to where the same money buys twice the space. The answer is usually no, and I think that is a mistake.',
      'The case for staying is convenience, and it is real. If you live centrally you can walk to work, the hospital is ten minutes away, and your children can get themselves to school. Those are not small things, and nobody should give them up without counting the cost.',
      'But the cost is also real, and it is easier to see than people admit. A family I know pays 58% of its income in rent for two rooms on a main road. They have no savings, they cannot take a week off without borrowing, and the flat is too small for anyone to study in. That is not convenience; that is a trap with a short walk to work.',
      'Admittedly, the commute from outside is longer. Forty minutes each way is real time, and on a bad day it is an hour. Anyone who tells you it does not matter has not done it in August.',
      'The question, though, is what you get in exchange. For that family, moving out would mean a third room, a rent of 31% instead of 58%, and for the first time some money that is not already spent. Forty minutes a day is a high price. Twenty-seven percent of everything you earn is a higher one.',
    ],
    glossary: [
      { en: 'convenience', ar: 'سهولة الوصول / الراحة' },
      { en: 'admittedly', ar: 'لا بدّ من الإقرار', note: 'Signals a concession: the writer is agreeing with the other side for a moment.' },
      { en: 'commute', ar: 'التنقل اليومي للعمل' },
      { en: 'in exchange', ar: 'في المقابل' },
    ],
    questions: [
      { q: "What is the writer's main claim?", options: ['The city centre is better for work', 'Moving out of the centre is usually worth the longer commute', 'Rent is always too high', 'Schools should decide where you live'], answer: 1 },
      { q: 'Which point does the writer concede?', options: ['The commute is longer', 'The rent is higher outside', 'The air is worse outside', 'Flats outside are smaller'], answer: 0 },
      { q: 'Which word signals that concession?', options: ['Admittedly', 'Therefore', 'For example', 'In addition'], answer: 0 },
      { q: 'What does the writer say is the highest price?', options: ['Forty minutes a day', 'The cost of a car', '27% of income', 'Leaving friends behind'], answer: 2 },
    ],
  },
  {
    id: 'b2-remote-support',
    level: 'b2',
    title: 'Support desk review: in-house or outsourced?',
    minutes: 5,
    kind: 'report',
    paragraphs: [
      'Summary. This review compared our in-house support desk with three outsourcing proposals. It recommends keeping support in-house for at least the next twelve months, and revisiting the question once the new ticketing system has been running for two quarters.',
      'Cost. The headline figures favour outsourcing: the lowest proposal quoted 41% less per ticket than our current internal cost. That figure, however, excludes the management time our own staff would spend supervising the contract, which comparable organisations report at between 8% and 15% of the contract value.',
      'Quality. Customer satisfaction has averaged 4.4 out of 5 over the past year, against an industry benchmark of 3.9. Two of the three providers declined to commit to that level in writing; the third offered it with a six-month exclusion period.',
      'Retention. This is the strongest finding. Staff turnover on the support desk has fallen from 34% to 11% since the team moved to a four-day rota, and the average time to resolve a complex ticket has fallen with it, from 2.6 days to 1.4. The data suggest that experience, not headcount, is what drives resolution time.',
      'Risk. Response time during peak periods remains our weakest measure and would probably improve under a contract with guaranteed staffing. This is the one area where the case for outsourcing is stronger than the case against, and it should be addressed directly rather than argued away.',
      'Recommendation. Retain the desk in-house, add two posts to cover peak hours, and review again in twelve months with response time as the primary measure.',
    ],
    glossary: [
      { en: 'benchmark', ar: 'مؤشر مرجعي' },
      { en: 'turnover', ar: 'معدل دوران الموظفين', note: 'Also means total sales, in a different context.' },
      { en: 'exclusion period', ar: 'فترة استثناء' },
      { en: 'headcount', ar: 'عدد الموظفين' },
    ],
    questions: [
      { q: 'What does the report recommend?', options: ['Outsourcing the support desk', 'Keeping support in-house for now', 'Closing the support desk', 'Hiring a consultant'], answer: 1 },
      { q: 'Which finding does the report call the strongest?', options: ['Cost per ticket', 'Staff retention', 'Customer satisfaction', 'Response time'], answer: 1 },
      { q: 'Why is the 41% cost saving treated cautiously?', options: ['It was an estimate', 'It excludes internal management time', 'It came from one provider only', 'It covered a different service'], answer: 1 },
      { q: 'Where does the report admit outsourcing is stronger?', options: ['Cost', 'Retention', 'Response time at peak periods', 'Customer satisfaction'], answer: 2 },
    ],
  },
  {
    id: 'c1-four-day-week',
    level: 'c1',
    title: 'What the four-day week trials actually showed',
    minutes: 6,
    kind: 'article',
    paragraphs: [
      'The results of the large four-day week trials have been reported with a confidence the underlying data do not quite support. Output held steady or rose at the great majority of participating firms; staff wellbeing improved on every measure collected; and a large share of employers chose to continue afterwards. From this, a strong claim is routinely drawn: that a four-day week raises productivity.',
      'The first difficulty is selection. Firms that volunteer for a trial of this kind are not a random sample of the economy. They tend to be smaller, to be in knowledge work rather than shift work, and — most importantly — to have leadership already persuaded that the change might work. Whatever these trials measure, it is not the effect of a four-day week on a firm that does not want one.',
      'The second is measurement. In sectors where output is countable, the finding is reasonably solid. In sectors where it is not, productivity was frequently reported by the participants themselves, which invites precisely the bias you would expect from people hoping the experiment succeeds.',
      'None of this means the trials were worthless. The retention results in particular are difficult to argue with: turnover fell sharply and stayed down, and that is a measure nobody has an incentive to inflate. A firm that saves three months of recruitment for every departure avoided has a strong financial case whatever happens to output.',
      'What the evidence supports, then, is a narrower claim than the headline one: for knowledge-work firms whose leadership wants this, a four-day week appears not to reduce output and does improve retention. That is a useful finding. It is not the same as a general law of productivity, and treating it as one will eventually produce a wave of disappointed employers and a backlash the idea does not deserve.',
    ],
    glossary: [
      { en: 'selection', ar: 'انحياز الاختيار', note: 'Here, who ends up in the sample and why.' },
      { en: 'incentive', ar: 'حافز' },
      { en: 'inflate', ar: 'يضخّم' },
      { en: 'backlash', ar: 'ردّ فعل عنيف' },
    ],
    questions: [
      { q: "What is the article's central claim?", options: ['The trials were worthless', 'The conclusion drawn is broader than the evidence supports', 'A four-day week reduces output', 'Retention is irrelevant'], answer: 1 },
      { q: 'Which assumption does the article say is unstated in the usual conclusion?', options: ['That participating firms are typical', 'That the trials lasted six months', 'That output was measured', 'That staff were surveyed'], answer: 0 },
      { q: 'Why does the writer treat the retention finding differently?', options: ['It is easier to measure and nobody gains by inflating it', 'It was collected by governments', 'It came from a larger sample', 'It was measured twice'], answer: 0 },
      { q: 'What does the writer fear will follow overstatement?', options: ['More trials', 'Disappointed employers and a backlash', 'Government regulation', 'Higher wages'], answer: 1 },
    ],
  },
  {
    id: 'c1plus-editing-pass',
    level: 'c1plus',
    title: 'Three passes over a paragraph',
    minutes: 5,
    kind: 'essay',
    paragraphs: [
      'Here is a paragraph as it was first written. "It is important to note that, due to the fact that the supplier was unable to make a delivery of the components within the agreed timeframe, we were subsequently required to undertake a postponement of the product launch, which in turn had a not insignificant impact upon the projected revenue figures for the quarter in question."',
      'Fifty-three words, and one fact. The first pass removes the empty openers and the phrases doing the work of a single word: "it is important to note that" tells the reader nothing, and "due to the fact that" is "because". Already the sentence is shorter than the excuse for it.',
      'The second pass turns the nouns back into verbs. "Make a delivery of" is "deliver". "Undertake a postponement of" is "postpone". "Had a not insignificant impact upon" is "cut", if you are confident, or "reduced", if you are not. English hides its verbs inside nouns when a writer is nervous, and the cure is to find every abstract noun ending in -ion, -ment or -ance and ask what verb it came from.',
      'The third pass restores the hedge that carries meaning and deletes the rest. "Not insignificant" is a double negative pretending to be careful; "projected" is doing real work and stays, because the revenue figures were indeed a projection.',
      'What survives: "Because the supplier delivered late, we postponed the launch, which reduced projected revenue for the quarter." Nineteen words. Nothing has been lost except the writer\'s discomfort, which was never information in the first place.',
    ],
    glossary: [
      { en: 'nominalisation', ar: 'تحويل الفعل إلى اسم', note: 'Turning a verb into a noun: investigate → investigation.' },
      { en: 'hedge', ar: 'تحفّظ لغوي' },
      { en: 'double negative', ar: 'نفي مزدوج' },
      { en: 'timeframe', ar: 'إطار زمني' },
    ],
    questions: [
      { q: 'What does the first pass remove?', options: ['Empty openers and long phrases for single words', 'All the hedges', 'The verbs', 'The subject of the sentence'], answer: 0 },
      { q: 'What does the second pass do?', options: ['Turns nominalisations back into verbs', 'Shortens the paragraph to one line', 'Adds evidence', 'Changes the tense'], answer: 0 },
      { q: 'Which hedge does the writer keep, and why?', options: ['"Projected", because the figures really were a projection', '"Not insignificant", because it is cautious', '"It is important to note", for emphasis', 'None of them'], answer: 0 },
      { q: 'What is the writer\'s conclusion about the cut material?', options: ['It was information', 'It was the writer\'s discomfort, not information', 'It was necessary for legal reasons', 'It should be restored in formal writing'], answer: 1 },
    ],
  },
];
