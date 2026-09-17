/**
 * Hand-written supplement to EnglishPath's derived examination bank.
 *
 * EnglishPath's word list thins out at the top — B2 carries 74 words, C1 68 and
 * C1+ 46 — because the upper levels of the course teach through grammar,
 * reading and usage rather than through word lists. Deriving 300 questions per
 * level from vocabulary alone would therefore mean asking about the same 46
 * words six times over at C1+, which is exactly the near-duplication the brief
 * rules out.
 *
 * These are the questions that fill that gap, and they test what actually
 * separates an advanced user from an intermediate one: idiom, collocation,
 * register, hedging, inversion, nominalisation and the shades of meaning that
 * a dictionary gloss does not carry.
 *
 * Every entry is one defensible answer with three plausible wrong ones, and an
 * explanation a learner can learn from. `wrong` holds exactly three options.
 */

const b2 = (item) => ({ level: 'b2', category: 'usage', kind: 'context', ...item });
const c1 = (item) => ({ level: 'c1', category: 'usage', kind: 'context', ...item });
const cp = (item) => ({ level: 'c1plus', category: 'usage', kind: 'context', ...item });

export const EXTRA_ENGLISH = [
  /* ================================================================= B2 */
  b2({
    prompt: 'Which word best completes the sentence?',
    passage: 'The two reports reached ___ different conclusions about the same data.',
    answer: 'markedly',
    wrong: ['heavily', 'strongly', 'largely'],
    why: '“Markedly different” is the standard collocation for a clear, noticeable difference. “Heavily” and “strongly” do not modify “different”, and “largely” means “mostly”, which changes the meaning.',
    source: 'collocation',
  }),
  b2({
    prompt: 'Choose the phrase that fits the register of a formal complaint.',
    passage: 'I am writing to ___ the service I received at your branch on Tuesday.',
    answer: 'express my dissatisfaction with',
    wrong: ['moan about', 'have a go at', 'tell you off about'],
    why: 'A formal letter needs a neutral, impersonal phrase. “Moan about”, “have a go at” and “tell off” are informal and carry an aggressive tone.',
    source: 'register',
  }),
  b2({
    prompt: 'Which sentence uses the passive correctly and naturally?',
    answer: 'The decision was taken without consulting the staff.',
    wrong: [
      'The decision was took without consulting the staff.',
      'The decision has been taking without consulting the staff.',
      'The decision was been taken without consulting the staff.',
    ],
    why: 'The passive is “be” + past participle: was taken. “Took” is the past simple, “taking” the present participle, and “was been” doubles the auxiliary.',
    source: 'passive',
    kind: 'correct-sentence', category: 'grammar',
  }),
  b2({
    prompt: 'What does “to put something on hold” mean?',
    answer: 'to delay it until later',
    wrong: ['to cancel it permanently', 'to hold it in your hands', 'to give it priority'],
    why: '“Put on hold” means to postpone, not to cancel — the thing is expected to resume.',
    source: 'idiom',
  }),
  b2({
    prompt: 'Which word completes the sentence?',
    passage: 'She is highly ___ of the new policy and has said so publicly.',
    answer: 'critical',
    wrong: ['criticised', 'criticism', 'critic'],
    why: 'After “highly” an adjective is needed. “Critical of” is the fixed pattern; “criticised” is a verb, “criticism” a noun, and “critic” a person.',
    source: 'word-form',
    kind: 'forms', category: 'grammar',
  }),
  b2({
    prompt: 'Which sentence is the most natural English?',
    answer: 'I look forward to hearing from you.',
    wrong: [
      'I look forward to hear from you.',
      'I am looking forward to hear from you.',
      'I look forward for hearing from you.',
    ],
    why: 'In “look forward to”, “to” is a preposition, so it is followed by the -ing form: hearing.',
    source: 'to-ing',
    kind: 'correct-sentence', category: 'grammar',
  }),
  b2({
    prompt: 'What does the speaker mean by “It’s not exactly cheap”?',
    answer: 'It is expensive.',
    wrong: ['It costs nothing.', 'It is reasonably priced.', 'The price is unknown.'],
    why: '“Not exactly” is understatement: saying something is “not exactly cheap” is an indirect way of saying it is expensive.',
    source: 'understatement',
  }),
  b2({
    prompt: 'Choose the correct linking word.',
    passage: 'The scheme was popular. ___, it was abandoned after eighteen months.',
    answer: 'Nevertheless',
    wrong: ['Therefore', 'Moreover', 'Similarly'],
    why: 'The second sentence contradicts the expectation set by the first, so a concessive linker is needed. “Therefore” shows result, “moreover” addition, “similarly” comparison.',
    source: 'discourse',
    kind: 'grammar', category: 'grammar',
  }),
  b2({
    prompt: 'Which verb collocates with “a decision”?',
    answer: 'reach',
    wrong: ['do', 'perform', 'commit'],
    why: 'English says “reach” or “make” a decision. “Do a decision” and “perform a decision” are not used.',
    source: 'collocation',
  }),
  b2({
    prompt: 'What does “to be in two minds about something” mean?',
    answer: 'to be unable to decide',
    wrong: ['to have forgotten it', 'to be thinking about two things', 'to strongly disagree with someone'],
    why: 'Being “in two minds” is indecision — you can see the case for both options.',
    source: 'idiom',
  }),

  /* ================================================================= C1 */
  c1({
    prompt: 'Which sentence uses inversion correctly for emphasis?',
    answer: 'Not only did she finish the report, but she also presented it.',
    wrong: [
      'Not only she finished the report, but she also presented it.',
      'Not only she did finish the report, but she also presented it.',
      'Not only finished she the report, but she also presented it.',
    ],
    why: 'After a fronted negative adverbial like “not only”, the subject and auxiliary invert: did she finish.',
    source: 'inversion',
    kind: 'correct-sentence', category: 'grammar',
  }),
  c1({
    prompt: 'Which word best completes the sentence?',
    passage: 'The findings ___ doubt on the assumption that the two events are linked.',
    answer: 'cast',
    wrong: ['throw', 'put', 'give'],
    why: '“Cast doubt on” is the fixed collocation. The others are not used with “doubt” in this pattern.',
    source: 'collocation',
  }),
  c1({
    prompt: 'What does “to gloss over something” mean?',
    answer: 'to deal with it too briefly, avoiding the difficulty',
    wrong: ['to explain it in careful detail', 'to make it shine', 'to translate it'],
    why: 'To “gloss over” a problem is to pass across its surface — mentioning it without confronting it.',
    source: 'idiom',
  }),
  c1({
    prompt: 'Which sentence is the most appropriately hedged for an academic report?',
    answer: 'The data suggest that the effect may be smaller than previously reported.',
    wrong: [
      'The data prove the effect is smaller than everyone thought.',
      'Obviously the effect is smaller, as anyone can see.',
      'The effect is definitely smaller than before.',
    ],
    why: 'Academic writing hedges claims: “suggest” and “may” leave room for the evidence to be incomplete. The others overstate certainty.',
    source: 'register',
  }),
  c1({
    prompt: 'Choose the correct form.',
    passage: 'Had I known about the deadline, I ___ the application in time.',
    answer: 'would have submitted',
    wrong: ['would submit', 'will have submitted', 'had submitted'],
    why: 'This is a third conditional with inverted “had I known”. The result clause takes would have + past participle.',
    source: 'conditional',
    kind: 'grammar', category: 'grammar',
  }),
  c1({
    prompt: 'Which sentence uses a cleft structure to emphasise the person?',
    answer: 'It was the treasurer who raised the objection.',
    wrong: [
      'The treasurer raised the objection.',
      'The objection was raised by the treasurer.',
      'What the treasurer did was raise the objection.',
    ],
    why: 'An “it”-cleft (It was X who…) puts the focus on X. The passive shifts emphasis differently, and the “what”-cleft emphasises the action, not the person.',
    source: 'cleft',
    kind: 'grammar', category: 'grammar',
  }),
  c1({
    prompt: 'What is the difference in meaning?',
    passage: 'He stopped to read the notice. / He stopped reading the notice.',
    answer: '“Stopped to read” means he paused in order to read; “stopped reading” means he read no further.',
    wrong: [
      'They mean the same thing.',
      '“Stopped to read” means he finished reading it.',
      '“Stopped reading” means he began reading.',
    ],
    why: 'After “stop”, the infinitive gives a purpose (he stopped in order to read) and the -ing form names the thing that ended.',
    source: 'verb-patterns',
  }),
  c1({
    prompt: 'Which word completes the sentence?',
    passage: 'The committee’s response was ___ at best, and hostile at worst.',
    answer: 'lukewarm',
    wrong: ['boiling', 'freezing', 'scalding'],
    why: '“Lukewarm” describes a reception that is unenthusiastic — the only one of these used figuratively of a response.',
    source: 'idiom',
  }),
  c1({
    prompt: 'Choose the most precise verb.',
    passage: 'The report ___ several weaknesses in the current procedure.',
    answer: 'identifies',
    wrong: ['tells', 'says', 'speaks'],
    why: 'A report “identifies”, “highlights” or “notes” weaknesses. “Tells”, “says” and “speaks” do not take this object in formal English.',
    source: 'register',
  }),
  c1({
    prompt: 'What does “a moot point” mean?',
    answer: 'a question that is debatable, or no longer relevant',
    wrong: ['a decision that is final', 'an obvious fact', 'a legal offence'],
    why: 'A moot point is arguable — and in modern use often one that has ceased to matter.',
    source: 'idiom',
  }),
  c1({
    prompt: 'Which sentence uses the subjunctive correctly?',
    answer: 'The board insisted that he resign immediately.',
    wrong: [
      'The board insisted that he resigns immediately.',
      'The board insisted that he resigned immediately.',
      'The board insisted that he will resign immediately.',
    ],
    why: 'After verbs of demand such as insist, require and recommend, the that-clause takes the bare form: resign.',
    source: 'subjunctive',
    kind: 'correct-sentence', category: 'grammar',
  }),
  c1({
    prompt: 'Choose the correct nominalisation.',
    passage: 'They refused to comply. Their ___ surprised no one.',
    answer: 'refusal',
    wrong: ['refusing', 'refusement', 'refuse'],
    why: 'The noun from “refuse” is “refusal”. “Refusement” does not exist, and “refusing” is a gerund, not the noun form wanted after a possessive.',
    source: 'word-form',
    kind: 'forms', category: 'grammar',
  }),

  /* ================================================================= C1+ */
  cp({
    prompt: 'What does “to damn something with faint praise” mean?',
    answer: 'to criticise it by praising it only mildly',
    wrong: ['to condemn it openly', 'to praise it enthusiastically', 'to curse at it'],
    why: 'Faint praise implies the speaker could find nothing better to say, so the mild compliment functions as criticism.',
    source: 'idiom',
  }),
  cp({
    prompt: 'Which sentence is the most idiomatic?',
    answer: 'The proposal fell at the first hurdle.',
    wrong: [
      'The proposal fell in the first hurdle.',
      'The proposal fell from the first hurdle.',
      'The proposal fell on the first hurdle.',
    ],
    why: 'The fixed idiom, from horse racing, is “fall at the first hurdle” — to fail at the earliest obstacle.',
    source: 'idiom',
    kind: 'correct-sentence',
  }),
  cp({
    prompt: 'What is the speaker conveying?',
    passage: '“I would hesitate to call it a success.”',
    answer: 'It was not a success, stated indirectly and politely.',
    wrong: [
      'It was a clear success.',
      'The speaker has not seen the result.',
      'The speaker is undecided and needs more time.',
    ],
    why: '“I would hesitate to call it X” is a formal litotes: a softened way of denying X without stating the denial baldly.',
    source: 'litotes',
  }),
  cp({
    prompt: 'Which word completes the sentence most precisely?',
    passage: 'His argument rests on a ___ distinction that the evidence does not support.',
    answer: 'spurious',
    wrong: ['genuine', 'candid', 'lucid'],
    why: '“Spurious” means false or not genuine, which fits a distinction the evidence fails to support. The others are all positive.',
    source: 'vocabulary',
  }),
  cp({
    prompt: 'Which sentence demonstrates correct use of the past subjunctive?',
    answer: 'If I were in your position, I would decline the offer.',
    wrong: [
      'If I was in your position, I will decline the offer.',
      'If I am in your position, I would decline the offer.',
      'If I would be in your position, I would decline the offer.',
    ],
    why: 'The hypothetical second conditional takes “were” for all persons in formal English, with “would” in the result clause.',
    source: 'subjunctive',
    kind: 'correct-sentence', category: 'grammar',
  }),
  cp({
    prompt: 'What does “to move the goalposts” mean?',
    answer: 'to change the rules or criteria after work has begun',
    wrong: ['to relocate a sports field', 'to aim for a more ambitious target', 'to abandon a project'],
    why: 'It describes unfairly altering the conditions for success once someone is already trying to meet them.',
    source: 'idiom',
  }),
  cp({
    prompt: 'Choose the option that preserves the meaning.',
    passage: 'Rarely has a policy been so poorly received.',
    answer: 'A policy has almost never been received so badly.',
    wrong: [
      'A policy is often received badly.',
      'The policy was received well on rare occasions.',
      'Policies are rarely received at all.',
    ],
    why: 'Fronted “rarely” with inversion is an emphatic way of saying “almost never”. The sentence is about the extremity of the reception, not its frequency over time.',
    source: 'inversion',
  }),
  cp({
    prompt: 'Which word is the odd one out by register?',
    answer: 'kick off',
    wrong: ['commence', 'initiate', 'inaugurate'],
    why: '“Commence”, “initiate” and “inaugurate” are formal; “kick off” is informal. All four mean to begin.',
    source: 'register',
  }),
  cp({
    prompt: 'Complete the sentence.',
    passage: 'The minister stopped short ___ admitting that the policy had failed.',
    answer: 'of',
    wrong: ['from', 'to', 'at'],
    why: '“Stop short of doing something” is the fixed pattern: to come close to it without going through with it.',
    source: 'preposition',
    kind: 'grammar', category: 'grammar',
  }),
  cp({
    prompt: 'What does “a Pyrrhic victory” describe?',
    answer: 'a win whose cost makes it hardly worth having',
    wrong: ['a victory won by a narrow margin', 'a victory that comes as a surprise', 'a victory in a legal case'],
    why: 'From King Pyrrhus, whose defeat of the Romans cost him his army. It names a success that ruins the winner.',
    source: 'idiom',
  }),
  cp({
    prompt: 'Which sentence uses “whereby” correctly?',
    answer: 'They introduced a system whereby claims are settled within a week.',
    wrong: [
      'They introduced a system whereby they were pleased.',
      'They introduced a system whereby of settling claims.',
      'They introduced a system whereby claims, and it works.',
    ],
    why: '“Whereby” means “by which” and introduces a relative clause describing the mechanism of the preceding noun.',
    source: 'relative',
    kind: 'correct-sentence', category: 'grammar',
  }),
  cp({
    prompt: 'What is the effect of the underlined structure?',
    passage: 'It is the scale of the failure, not its cause, that concerns the inquiry.',
    answer: 'It contrasts two elements while focusing attention on the first.',
    wrong: [
      'It states that the cause is unknown.',
      'It suggests the inquiry has finished.',
      'It makes the sentence a question.',
    ],
    why: 'The it-cleft with an inserted “not X” contrast foregrounds “the scale” and explicitly rules out the alternative.',
    source: 'cleft',
  }),
  cp({
    prompt: 'Which word completes the sentence?',
    passage: 'The account he gave was ___ with the evidence presented later.',
    answer: 'at odds',
    wrong: ['at large', 'at length', 'at ease'],
    why: '“At odds with” means in conflict with. “At large” means free, “at length” means in detail, “at ease” means relaxed.',
    source: 'idiom',
  }),
  cp({
    prompt: 'Choose the most accurate paraphrase.',
    passage: 'She was, if anything, more forthright than her predecessor.',
    answer: 'She was at least as forthright as her predecessor, and probably more so.',
    wrong: [
      'She was less forthright than her predecessor.',
      'She was exactly as forthright as her predecessor.',
      'It is not known how forthright she was.',
    ],
    why: '“If anything” adjusts a comparison upward from an expected equality — the speaker is correcting towards “more”.',
    source: 'nuance',
  }),
  cp({
    prompt: 'Which sentence is grammatically correct?',
    answer: 'Scarcely had the meeting begun when the fire alarm sounded.',
    wrong: [
      'Scarcely the meeting had begun when the fire alarm sounded.',
      'Scarcely had the meeting begun than the fire alarm sounded.',
      'Scarcely has the meeting begun when the fire alarm sounded.',
    ],
    why: 'Fronted “scarcely” inverts the auxiliary, takes the past perfect, and pairs with “when” — not “than”, which belongs with “no sooner”.',
    source: 'inversion',
    kind: 'correct-sentence', category: 'grammar',
  }),
  cp({
    prompt: 'What does “to take something as read” mean?',
    answer: 'to assume it is agreed without discussing it',
    wrong: ['to read it aloud', 'to refuse to believe it', 'to record it in the minutes'],
    why: 'From meeting procedure: the item is treated as already read and accepted, so no time is spent on it.',
    source: 'idiom',
  }),
  cp({
    prompt: 'Choose the correct verb pattern.',
    passage: 'The regulations require that every applicant ___ two references.',
    answer: 'provide',
    wrong: ['provides', 'provided', 'will provide'],
    why: '“Require that” triggers the mandative subjunctive, which uses the bare form regardless of the subject.',
    source: 'subjunctive',
    kind: 'grammar', category: 'grammar',
  }),
  cp({
    prompt: 'Which is the best formal equivalent of “we found out that”?',
    answer: 'it emerged that',
    wrong: ['we dug up that', 'we got wind that', 'we clocked that'],
    why: '“It emerged that” is the neutral, impersonal formal register. The others are informal or slang.',
    source: 'register',
  }),
  cp({
    prompt: 'What does the phrase suggest?',
    passage: '“The report is, to put it charitably, incomplete.”',
    answer: 'The speaker thinks it is much worse than incomplete.',
    wrong: [
      'The speaker is praising the report’s generosity.',
      'The speaker believes the report is nearly finished.',
      'The speaker has not read the report.',
    ],
    why: '“To put it charitably” flags that the speaker is choosing the kindest available description, implying the truth is harsher.',
    source: 'nuance',
  }),
  cp({
    prompt: 'Complete the collocation.',
    passage: 'The two accounts are difficult to ___ with one another.',
    answer: 'reconcile',
    wrong: ['reunite', 'reconvene', 'reconsider'],
    why: '“Reconcile A with B” means to make two conflicting accounts fit together. The others concern people, meetings and opinions respectively.',
    source: 'collocation',
  }),
];
