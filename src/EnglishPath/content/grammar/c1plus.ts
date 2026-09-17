import type { GrammarTopic } from '../types';

/**
 * C1+ : the mastery track.
 *
 * These are not new rules — a C1 learner already knows the grammar. They are
 * the decisions that come after the grammar is settled: register, rhythm,
 * punctuation, connotation, and what to leave out.
 */
export const C1PLUS_GRAMMAR: GrammarTopic[] = [
  {
    id: 'register-control',
    level: 'c1plus',
    title: 'Register: saying the same thing in three Englishes',
    titleAr: 'التحكم في السجل اللغوي',
    summary: 'Formal, neutral and informal are three vocabularies for one idea — and mixing them is what sounds wrong.',
    explain: [
      'English marks register mostly through word choice and sentence length. Latin-derived words read formal; Anglo-Saxon words and phrasal verbs read informal. Compare: request / ask for, purchase / buy, terminate / end, investigate / look into.',
      'Contractions, phrasal verbs, "get", direct questions and short sentences pull a text towards speech. Nominalisation, the passive, longer subordinate clauses and impersonal subjects pull it towards a report.',
      'The mistake is rarely being too formal or too informal throughout — it is switching mid-paragraph. "The committee has resolved to terminate the agreement, so we are kind of stuck" is two texts in one sentence.',
      'Read anything you write out loud. Register breaks are almost always audible before they are visible.',
    ],
    tables: [
      {
        head: ['Informal', 'Neutral', 'Formal'],
        rows: [
          ['find out', 'discover', 'ascertain'],
          ['put off', 'postpone', 'defer'],
          ['get in touch', 'contact', 'make contact with'],
          ['sorry about', 'apologise for', 'regret any inconvenience caused'],
          ['a lot of', 'many', 'a considerable number of'],
          ['ask for', 'request', 'submit a request for'],
        ],
      },
    ],
    examples: [
      { en: 'We are writing to inform you that your application has been unsuccessful.', note: 'Formal, impersonal, distanced.' },
      { en: 'I am afraid we cannot offer you the place this year.', note: 'Neutral and human — often the better choice.' },
      { en: 'Thanks for getting back to me so quickly.', note: 'Informal, and perfectly professional in an email.' },
    ],
    mistakes: [
      { wrong: 'Pursuant to our conversation, I reckon we should go for option two.', right: 'Following our conversation, I would suggest option two.', why: 'Legal register and pub register in the same sentence.' },
    ],
    related: ['punctuation-style', 'connotation'],
  },
  {
    id: 'idiom-metaphor',
    level: 'c1plus',
    title: 'Idiom and dead metaphor',
    titleAr: 'التعابير الاصطلاحية',
    summary: 'Using idiom deliberately, and noticing the metaphors nobody hears any more.',
    explain: [
      'An idiom is fixed. "A blessing in disguise" cannot become "a blessing in a costume", and changing one word makes a sentence read as a mistake rather than a variation.',
      'Most business English is built on dead metaphor: bottlenecks, pipelines, traction, bandwidth, runway. Fluent users deploy them without noticing; learners who mix two of them produce accidental comedy — "we need to unlock the bandwidth in the pipeline".',
      'Use one metaphor per idea and let it finish. Mixed metaphors ("this opens a can of worms that we will have to nip in the bud") are the clearest sign of borrowed language.',
      'In academic writing, idiom is usually the wrong register. In speech, a well-placed one does more work than three adjectives.',
    ],
    examples: [
      { en: 'Losing that contract turned out to be a blessing in disguise.', ar: 'خسارة ذلك العقد كانت نعمة مقنّعة.' },
      { en: 'The missing invoices are only the tip of the iceberg.' },
      { en: 'Let me play devil’s advocate: what if the demand does not appear?' },
    ],
    mistakes: [
      { wrong: 'It is a blessing in a disguise.', right: 'It is a blessing in disguise.', why: 'Idioms are fixed, article and all.' },
      { wrong: 'We will burn that bridge when we come to it.', right: 'We will cross that bridge when we come to it.', why: 'One word turns the idiom into its opposite.' },
    ],
    related: ['connotation'],
  },
  {
    id: 'end-weight',
    level: 'c1plus',
    title: 'End weight, fronting and parallelism',
    titleAr: 'إيقاع الجملة',
    summary: 'English puts the heaviest, newest information last — and rewards symmetry.',
    explain: [
      'End weight: a long or complex element goes at the end of the sentence. "I gave the report that we finished last night to Sara" is clumsy; "I gave Sara the report that we finished last night" is not.',
      'End focus: new information belongs at the end too. That is why the passive is sometimes the better sentence — it lets the known thing lead.',
      'Fronting moves an element to the front for contrast or narrative drive: "Into the room walked the manager." "That I cannot accept." Used sparingly, it is powerful; used often, it is theatre.',
      'Parallelism means matching the shapes in a list: "The plan was cheap, fast and easy to explain" — not "cheap, fast and it was easy to explain". Readers feel a broken parallel even when they cannot name it.',
    ],
    tables: [
      {
        head: ['Awkward', 'Better', 'Why'],
        rows: [
          ['A man with a clipboard who never introduced himself came in.', 'In came a man with a clipboard who never introduced himself.', 'the heavy element moves to the end'],
          ['The delay was caused by the strike.', 'The strike caused the delay.', 'the known thing leads'],
          ['She is efficient, reliable and works hard.', 'She is efficient, reliable and hard-working.', 'parallel adjectives'],
        ],
      },
    ],
    examples: [
      { en: 'What the report does not explain is why the first estimate was so far out.' },
      { en: 'Never again would the committee approve a budget it had not read.' },
      { en: 'We came, we saw, we filed a complaint.', note: 'Parallelism, used for effect.' },
    ],
    mistakes: [
      { wrong: 'The findings were presented by the team that had spent two years collecting the data yesterday.', right: 'Yesterday the team that had spent two years collecting the data presented the findings.', why: 'The time adverb ended up stranded behind a heavy clause.' },
    ],
    related: ['cleft-sentences', 'inversion'],
  },
  {
    id: 'punctuation-style',
    level: 'c1plus',
    title: 'The colon, the semicolon and the dash',
    titleAr: 'علامات الترقيم الدقيقة',
    summary: 'Three marks that change how a sentence is read, and one error that marks a text as unedited.',
    explain: [
      'A colon introduces: it says "here it comes". What follows explains, lists or delivers the point of what came before.',
      'A semicolon joins two complete sentences that belong together; it is stronger than a comma and softer than a full stop. It is also the correct separator in a list whose items already contain commas.',
      'A dash — used singly or in pairs — interrupts. It is informal and emphatic, and two dashes do the job of brackets while keeping the aside inside the sentence.',
      'The comma splice joins two sentences with a comma alone: "It was late, we went home." In English this is an error, not a style; in several other languages it is perfectly normal, which is why it appears so often in translated prose.',
    ],
    tables: [
      {
        head: ['Mark', 'Job', 'Example'],
        rows: [
          [': ', 'introduces or explains', 'There was one problem: nobody had checked the figures.'],
          ['; ', 'joins two related sentences', 'The plan was sound; the timing was not.'],
          ['— ', 'interrupts or emphasises', 'The result — and nobody expected this — was unanimous.'],
          [', ', 'cannot join two sentences alone', 'It was late, so we went home.'],
        ],
      },
    ],
    examples: [
      { en: 'The conclusion is simple: the model does not fit the data.' },
      { en: 'Half the team supported it; the other half said nothing.' },
      { en: 'The contract — all ninety pages of it — arrived at five on a Friday.' },
    ],
    mistakes: [
      { wrong: 'It was late, we went home.', right: 'It was late, so we went home. / It was late; we went home.', why: 'A comma cannot join two complete sentences.' },
      { wrong: 'The reason is: because the data were wrong.', right: 'The reason is that the data were wrong.', why: 'A colon does not follow "is" in this pattern.' },
    ],
    related: ['register-control'],
  },
  {
    id: 'connotation',
    level: 'c1plus',
    title: 'Connotation and euphemism',
    titleAr: 'الدلالة الضمنية',
    summary: 'Words that mean the same thing and say very different things about the speaker.',
    explain: [
      'Near-synonyms carry attitude. Firm and stubborn describe identical behaviour; one approves. Slim, thin and skinny describe one body; only one is an insult. Determined, single-minded and obsessive form a scale.',
      'Euphemism softens: let go rather than sacked, pass away rather than die, restructuring rather than redundancies. Recognising euphemism is a reading skill — it usually marks the place where the real news is.',
      'Loaded words smuggle an argument in: regime rather than government, claims rather than says, admits rather than states. Journalists choose these deliberately; a careful reader notices.',
      'In your own writing, ask of every evaluative word: is that judgement mine, and do I want it in this sentence?',
    ],
    tables: [
      {
        head: ['Neutral', 'Positive', 'Negative'],
        rows: [
          ['careful', 'thorough', 'pedantic'],
          ['confident', 'assured', 'arrogant'],
          ['inexpensive', 'good value', 'cheap'],
          ['unusual', 'distinctive', 'odd'],
          ['says', 'explains', 'claims'],
        ],
      },
    ],
    examples: [
      { en: 'The company announced a restructuring.', note: 'Often means job losses.' },
      { en: 'He claims the figures were approved.', note: 'Claims quietly doubts him.' },
      { en: 'She is single-minded about it.', note: 'Somewhere between determined and obsessive — the context decides.' },
    ],
    related: ['idiom-metaphor'],
  },
  {
    id: 'correspondence',
    level: 'c1plus',
    title: 'Professional correspondence',
    titleAr: 'المراسلات المهنية',
    summary: 'The conventions of an email that gets an answer.',
    explain: [
      'Openings set the register: Dear Ms Aziz (formal), Dear Sara (standard), Hi Sara (informal but professional). Dear Sir or Madam is a last resort, and "To whom it may concern" reads as a circular.',
      'State the purpose in the first sentence: I am writing to ask… / I wanted to follow up on… Readers decide in one line whether to keep reading.',
      'Requests scale with distance: Could you send it? / Would you be able to send it? / I would be grateful if you could send it. Longer is politer, and too long is cold.',
      'Sign-offs match openings: Yours sincerely with a name, Yours faithfully with Dear Sir or Madam, Best regards or Best wishes for nearly everything else.',
      'Bad news takes the passive and a buffer; good news takes the active and the first line.',
    ],
    tables: [
      {
        head: ['Purpose', 'Phrase'],
        rows: [
          ['opening a thread', 'I am writing to enquire about…'],
          ['following up', 'I wanted to follow up on my email of 3 June.'],
          ['requesting', 'I would be grateful if you could…'],
          ['apologising', 'I apologise for the delay in replying.'],
          ['delivering bad news', 'I am afraid we are unable to…'],
          ['closing', 'Please let me know if you need anything further.'],
        ],
      },
    ],
    examples: [
      { en: 'I am writing to follow up on the proposal we sent on 2 May.' },
      { en: 'I would be grateful if you could confirm the final figures by Friday.' },
      { en: 'I am afraid we are unable to extend the deadline on this occasion.' },
    ],
    mistakes: [
      { wrong: 'Dear Mr. Sara,', right: 'Dear Sara, / Dear Ms Aziz,', why: 'Mr and Ms go with the family name, not the first name.' },
      { wrong: 'I am waiting your reply.', right: 'I look forward to hearing from you.', why: '"Waiting your reply" is a direct translation; English waits *for* something, and usually says it differently.' },
    ],
    related: ['register-control'],
  },
  {
    id: 'spoken-fluency',
    level: 'c1plus',
    title: 'How fluent speech actually works',
    titleAr: 'سلاسة الحديث الحقيقي',
    summary: 'Vague language, softeners and thinking time — the things textbooks leave out.',
    explain: [
      'Fluent speech is not dense speech. It is full of vague language (sort of, kind of, or something, a couple of), and that vagueness is doing real work: it signals that precision is not being claimed.',
      'Softeners make requests and disagreement possible: I might be wrong, but… / to be honest / if you do not mind me asking / I take your point, although…',
      'Fillers buy thinking time: well, I mean, you know, the thing is. A learner who eliminates all of them sounds rehearsed, not fluent.',
      'Interrupting and holding the floor have their own phrases: Sorry, can I just come in here? / If I could finish the point…',
      'Listen for how much of a real conversation is not content. Then borrow the phrases rather than the words.',
    ],
    examples: [
      { en: 'It is sort of a compromise, if I am honest.' },
      { en: 'I take your point, although I would still argue the timing was wrong.' },
      { en: 'Sorry — can I just come back to the first question?' },
    ],
    mistakes: [
      { wrong: 'You are wrong.', right: 'I am not sure I agree — my reading of it is different.', why: 'English disagreement is nearly always softened; the bare form reads as hostile.' },
    ],
    related: ['ellipsis', 'discourse-markers'],
  },
  {
    id: 'editing',
    level: 'c1plus',
    title: 'Editing your own English',
    titleAr: 'تحرير النص',
    summary: 'Six passes that turn correct English into good English.',
    explain: [
      'Cut the throat-clearing. "It is important to note that the results show…" is "The results show…".',
      'Prefer the verb to the nominalisation where the actor matters: "the board decided" beats "a decision was taken by the board".',
      'Check every "very", "really" and "quite". Usually the adjective wanted was a stronger one: very big → substantial; very bad → damaging.',
      'Hunt for doubled meaning: past history, future plans, end result, absolutely essential, completely unique.',
      'Vary sentence length on purpose. Three long sentences in a row lose a reader; three short ones sound like a telegram.',
      'Read it aloud last. Every mismatch of register, every broken parallel and every sentence that runs out of air will announce itself.',
    ],
    tables: [
      {
        head: ['Before', 'After'],
        rows: [
          ['It is important to note that the data are incomplete.', 'The data are incomplete.'],
          ['A decision was taken by the committee to postpone.', 'The committee postponed it.'],
          ['The result was very good.', 'The result was excellent.'],
          ['In the event that you are unable to attend…', 'If you cannot attend…'],
        ],
      },
    ],
    examples: [
      { en: 'We regret to inform you that, due to the fact that the budget has been reduced, the post is no longer available.' },
      { en: 'The post has been withdrawn: the budget was cut.', note: 'Same news, a third of the words.' },
    ],
    related: ['nominalisation', 'punctuation-style'],
  },
];
