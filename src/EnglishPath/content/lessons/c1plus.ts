import { examples, fill, grammarBlock, lesson, listen, match, mcq, order, speak, text, tip, translate, wordsBlock } from '../helpers';

/**
 * C1+ lessons: the mastery track. Each one takes something a C1 learner can
 * already do correctly and asks the harder question — is this the version you
 * actually meant?
 */
export const C1PLUS_LESSONS = [
  lesson({
    id: 'c1plus-01',
    level: 'c1plus',
    order: 1,
    title: 'Three Englishes, one message',
    titleAr: 'ثلاثة سجلات، رسالة واحدة',
    goal: 'Move a message between formal, neutral and informal without breaking it.',
    minutes: 20,
    blocks: [
      text(
        'The last accent to lose is the register',
        'Most advanced learners write in one register: careful, complete, slightly formal. It is correct, and it is wrong for half the situations they are in — a message to a colleague should not read like a submission to a tribunal.',
      ),
      grammarBlock('register-control'),
      wordsBlock('Words that set the register', ['unequivocal', 'candid', 'diplomatic', 'pragmatic', 'perfunctory', 'with-respect-to', 'in-light-of']),
      examples('The same refusal, three ways', [
        { en: 'We are unable to accede to this request at the present time.', note: 'Formal to the point of coldness.' },
        { en: 'I am afraid we cannot do this at the moment.', note: 'Neutral — usually the right choice.' },
        { en: 'Sorry, we cannot manage that right now.', note: 'Informal, and fine between colleagues.' },
      ]),
      tip('If you cannot decide, write the neutral version. It is wrong less often than either extreme.'),
    ],
    exercises: [
      mcq('Which is the formal equivalent of "find out"?', ['ascertain', 'figure out', 'get', 'look up'], 0),
      mcq('Which sentence mixes registers?', ['Pursuant to our discussion, I reckon option two is best.', 'Following our discussion, I would suggest option two.', 'After we spoke, I think option two is best.', 'We spoke; option two looks best to me.'], 0),
      fill('I would be grateful if you could ___ the figures by Friday. (confirm)', ['confirm'], 'Formal request.'),
      fill('___ respect to the budget, nothing has changed.', ['With'], 'A formal opener.'),
      match('Informal to formal.', [['put off', 'defer'], ['ask for', 'request'], ['get in touch', 'make contact'], ['sorry about', 'apologise for']]),
      order('Put the words in order.', 'I am writing to enquire about the vacancy .'),
      translate('في ضوء الأرقام الجديدة، راجعنا الخطة.', ['In light of the new figures, we have revised the plan.', 'In light of the new figures, we revised the plan.']),
      speak('I am afraid we cannot extend the deadline, but we can look at the scope again.'),
    ],
  }),

  lesson({
    id: 'c1plus-02',
    level: 'c1plus',
    order: 2,
    title: 'Rhythm: where the weight falls',
    titleAr: 'إيقاع الجملة ووزنها',
    goal: 'Order a sentence so the important thing lands last.',
    minutes: 19,
    blocks: [
      text(
        'The end of the sentence is the loud part',
        'English puts old information first and new information last. That single habit explains end weight, the passive, clefts and most of what people call "flow".',
        'When a sentence feels awkward and the grammar is perfect, the fault is almost always order.',
      ),
      grammarBlock('end-weight'),
      wordsBlock('Verbs that carry structure', ['hinge-on', 'stem-from', 'account-for', 'give-rise-to', 'run-counter-to', 'delineate', 'reconcile']),
      examples('Fixing the order', [
        { en: 'I gave the report that we finished last night to Sara. → I gave Sara the report that we finished last night.' },
        { en: 'A man nobody recognised came in. → In came a man nobody recognised.' },
        { en: 'The strike caused the delay. → The delay was caused by the strike.', note: 'Choose by what came before.' },
      ]),
      tip('Read the last three words of each sentence in a paragraph. If none of them is the point, the paragraph is working against you.'),
    ],
    exercises: [
      mcq('Which reads better at the end of a paragraph about the strike?', ['The delay was caused by the strike.', 'The strike caused the delay.', 'It was a delay that the strike caused.', 'The strike, the delay was caused by.'], 1, 'The known thing — the strike — should lead.'),
      mcq('Which sentence keeps the parallel?', ['She is efficient, reliable and hard-working.', 'She is efficient, reliable and works hard.', 'She is efficient, reliable, and she is a hard worker too.', 'Efficient, reliable and she works hard.'], 0),
      fill('The whole case ___ on one document. (hinge)', ['hinges'], 'Depends entirely.'),
      fill('Exports ___ for a third of revenue. (account)', ['account'], 'Make up.'),
      order('Put the words in order.', 'What the report does not explain is the cost .'),
      translate('يتوقف القرار كله على وثيقة واحدة.', ['The whole decision hinges on one document.', 'The entire decision hinges on one document.']),
      listen('The finding runs counter to everything published before it.'),
      speak('What surprised the committee was not the cost but the timing of the request.'),
    ],
  }),

  lesson({
    id: 'c1plus-03',
    level: 'c1plus',
    order: 3,
    title: 'The colon, the semicolon and the comma splice',
    titleAr: 'الترقيم الذي يفضح النص',
    goal: 'Punctuate like an editor, and stop splicing sentences with commas.',
    minutes: 18,
    blocks: [
      text(
        'Punctuation is grammar you can see',
        'In Arabic, French and Spanish, joining two sentences with a comma is normal. In English it is an error with a name — the comma splice — and it is the single most reliable sign that a text has not been edited by a native speaker.',
      ),
      grammarBlock('punctuation-style'),
      wordsBlock('Editing vocabulary', ['redundant', 'meticulous', 'scathing', 'understated', 'inadvertently', 'categorically', 'gloss-over', 'downplay']),
      examples('Four marks, four jobs', [
        { en: 'There was one problem: nobody had checked the figures.' },
        { en: 'The plan was sound; the timing was not.' },
        { en: 'The contract — all ninety pages of it — arrived on a Friday.' },
        { en: 'It was late, so we went home.', note: 'A conjunction, because a comma alone cannot join them.' },
      ]),
      tip('If you can put a full stop where your comma is and both halves still stand alone, you have written a splice.'),
    ],
    exercises: [
      mcq('Which sentence is punctuated correctly?', ['The plan was sound; the timing was not.', 'The plan was sound, the timing was not.', 'The plan was sound: but the timing was not.', 'The plan was sound the timing was not.'], 0),
      mcq('Which mark introduces an explanation?', ['a colon', 'a semicolon', 'a comma', 'a dash pair'], 0),
      fill('There was one problem___ nobody had read it.', [':'], 'Introduce what follows.'),
      fill('It was late, ___ we went home.', ['so', 'and'], 'Join the two halves properly.'),
      order('Put the words in order.', 'Half the team agreed ; the rest said nothing .'),
      match('Match the mark to its job.', [['colon', 'introduces'], ['semicolon', 'joins two sentences'], ['dash', 'interrupts'], ['comma', 'separates within a sentence']]),
      translate('كانت المشكلة واحدة: لم يقرأ أحد العقد.', ['There was one problem: nobody had read the contract.', 'There was only one problem: nobody had read the contract.']),
      speak('The report was meticulous; the summary, unfortunately, glossed over the cost.'),
    ],
  }),

  lesson({
    id: 'c1plus-04',
    level: 'c1plus',
    order: 4,
    title: 'What the word says about you',
    titleAr: 'الدلالة الضمنية والتلطيف',
    goal: 'Choose between near-synonyms deliberately, and read euphemism accurately.',
    minutes: 19,
    blocks: [
      text(
        'Every evaluative word is an argument',
        'Firm or stubborn. Confident or arrogant. Says or claims. Each pair describes the same behaviour and takes a different side. In journalism and management writing, most of the persuasion happens at this level, below the level of the argument itself.',
      ),
      grammarBlock('connotation'),
      wordsBlock('Loaded and careful words', ['tenuous', 'spurious', 'contentious', 'unequivocal', 'tacitly', 'concede', 'perpetuate', 'at-face-value', 'take-with-a-pinch-of-salt']),
      examples('Reading between the words', [
        { en: 'The company announced a restructuring.', note: 'Usually: people lost their jobs.' },
        { en: 'He claims the figures were approved.', note: 'Claims casts doubt; says does not.' },
        { en: 'The minister conceded that mistakes had been made.', note: 'Conceded implies pressure; the passive hides who made them.' },
      ]),
      tip('"Mistakes were made" is the most famous passive in English precisely because it names nobody. Notice it when you read it — and when you write it.'),
    ],
    exercises: [
      mcq('Which word quietly doubts the speaker?', ['claims', 'says', 'explains', 'states'], 0),
      mcq('The link between the two studies is ___ — one sample, one year.', ['tenuous', 'unequivocal', 'compelling', 'meticulous'], 0),
      fill('The board ___ approved the change by saying nothing.', ['tacitly'], 'Without saying so.'),
      fill('Take those figures with a pinch of ___.', ['salt'], 'A fixed idiom.'),
      match('Neutral to negative.', [['careful', 'pedantic'], ['confident', 'arrogant'], ['inexpensive', 'cheap'], ['unusual', 'odd']]),
      order('Put the words in order.', 'The correlation turned out to be spurious .'),
      translate('لا تأخذ التقرير بظاهره.', ['Do not take the report at face value.', "Don't take the report at face value."]),
      speak('The statement was diplomatic, but it conceded more than the minister intended.'),
    ],
  }),

  lesson({
    id: 'c1plus-05',
    level: 'c1plus',
    order: 5,
    title: 'Writing the email that gets an answer',
    titleAr: 'كتابة رسالة تُجاب',
    goal: 'Open, request, refuse and close in professional correspondence.',
    minutes: 18,
    blocks: [
      text(
        'One screen, one purpose',
        'A professional email is read in about six seconds before the reader decides what to do with it. Everything in this lesson exists to survive those six seconds: purpose in line one, request in a form that can be said yes to, and a close that names the next step.',
      ),
      grammarBlock('correspondence'),
      wordsBlock('Correspondence vocabulary', ['acknowledge', 'address-an-issue', 'preclude', 'circumvent', 'in-hindsight', 'par-for-the-course', 'on-the-back-burner']),
      examples('The shapes that work', [
        { en: 'I am writing to follow up on the proposal we sent on 2 May.' },
        { en: 'I would be grateful if you could confirm the final figures by Friday.' },
        { en: 'I am afraid we are unable to extend the deadline on this occasion.' },
        { en: 'Please let me know if you need anything further from us.' },
      ]),
      tip('Yours sincerely goes with a name; Yours faithfully goes with Dear Sir or Madam. Everything else can take Best regards.'),
    ],
    exercises: [
      mcq('Which opening fits "Dear Sir or Madam"?', ['Yours faithfully', 'Yours sincerely', 'Best wishes', 'Cheers'], 0),
      mcq('Which is the most polite request?', ['I would be grateful if you could send it.', 'Send it please.', 'Can you send it?', 'You need to send it.'], 0),
      fill('I am writing to ___ up on my email of 3 June.', ['follow'], 'A standard opener.'),
      fill('I ___ for the delay in replying.', ['apologise', 'apologize'], 'Formal apology.'),
      fill('I am ___ we are unable to help on this occasion.', ['afraid'], 'The standard softener for bad news.'),
      order('Put the words in order.', 'Please let me know if you need anything further .'),
      translate('أكتب إليكم للاستفسار عن الوظيفة الشاغرة.', ['I am writing to enquire about the vacancy.', 'I am writing to enquire about the position.', 'I am writing to ask about the vacancy.']),
      speak('I am writing to follow up on our conversation, and to ask whether the revised figures are ready.'),
    ],
  }),

  lesson({
    id: 'c1plus-06',
    level: 'c1plus',
    order: 6,
    title: 'Editing: the last pass',
    titleAr: 'التحرير النهائي',
    goal: 'Cut, tighten and hear your own English before anyone else does.',
    minutes: 20,
    blocks: [
      text(
        'Writing is rewriting',
        'The difference between a competent piece of English and a good one is almost never a rule. It is a pass with a knife: the throat-clearing removed, the nominalisations turned back into verbs, the "very"s replaced by better adjectives, and the whole thing read aloud once.',
      ),
      grammarBlock('editing'),
      grammarBlock('spoken-fluency'),
      wordsBlock('Saying it more exactly', ['epitomise', 'galvanise', 'reconcile', 'delineate', 'the-bottom-line', 'a-grey-area', 'cut-corners', 'bite-the-bullet']),
      examples('Before and after', [
        { en: 'It is important to note that the data are incomplete. → The data are incomplete.' },
        { en: 'A decision was taken by the committee to postpone. → The committee postponed it.' },
        { en: 'In the event that you are unable to attend… → If you cannot attend…' },
        { en: 'The result was very good. → The result was excellent.' },
      ]),
      tip('Read the final version out loud. Every register break, broken parallel and sentence that runs out of air announces itself within one reading.'),
    ],
    exercises: [
      mcq('Which is the edited version?', ['The data are incomplete.', 'It is important to note that the data are incomplete.', 'It should be noted that the data, at this time, are incomplete.', 'Note should be taken of the incompleteness of the data.'], 0),
      mcq('Which phrase is redundant?', ['absolutely essential', 'clearly written', 'formally approved', 'widely used'], 0),
      fill('In the event that you cannot attend → ___ you cannot attend', ['If'], 'Four words become one.'),
      fill('A decision was taken by the board → The board ___', ['decided'], 'Give the verb back its actor.'),
      order('Put the words in order.', 'The post has been withdrawn : the budget was cut .'),
      match('Wordy to tight.', [['at this moment in time', 'now'], ['due to the fact that', 'because'], ['in the majority of cases', 'usually'], ['has the ability to', 'can']]),
      translate('الخلاصة أننا لا نستطيع تحمّل الخيارين معًا.', ['The bottom line is that we cannot afford both.', "The bottom line is that we can't afford both."]),
      speak('We bit the bullet, cut the second phase, and delivered what was left on time.'),
    ],
  }),
];
