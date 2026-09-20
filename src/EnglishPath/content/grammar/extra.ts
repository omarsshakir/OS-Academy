import type { GrammarTopic } from '../types';

/**
 * Grammar the first pass left out.
 *
 * Every topic here was chosen because a learner meets it before the level that
 * would otherwise teach it: "have got" appears in the first conversation anyone
 * has, quantifiers decide whether A2 can talk about quantity at all, and the
 * causative is in every sentence about getting something repaired. The order
 * inside each level is the order the gaps appear in.
 */
export const EXTRA_GRAMMAR: GrammarTopic[] = [
  /* ------------------------------------------------------------------ A1 -- */
  {
    id: 'have-got',
    level: 'a1',
    title: 'have and have got',
    titleAr: 'الملكية: have و have got',
    summary: 'Two ways to say what you own, what you look like and what is wrong with you.',
    explain: [
      'British English says "I have got a car" where American English says "I have a car". They mean exactly the same thing. In speech the British form is almost always shortened: I\'ve got, she\'s got, they\'ve got.',
      'The two forms make questions and negatives differently, and this is where the mistakes happen. "Have got" needs no helper — the have is already the helper: Have you got a pen? I haven\'t got a pen. Plain "have" needs do: Do you have a pen? I don\'t have a pen.',
      'Use either for possession, family, appearance and illness. For actions — have breakfast, have a shower, have a good time — only plain "have" works. Nobody has got breakfast.',
    ],
    tables: [
      {
        head: ['', 'have got', 'have'],
        rows: [
          ['positive', "I've got a brother.", 'I have a brother.'],
          ['negative', "I haven't got a brother.", "I don't have a brother."],
          ['question', 'Have you got a brother?', 'Do you have a brother?'],
          ['short answer', "Yes, I have. / No, I haven't.", "Yes, I do. / No, I don't."],
        ],
        caption: 'Same meaning, different machinery.',
      },
    ],
    examples: [
      { en: "I've got two sisters and one brother.", ar: 'لديّ أختان وأخ واحد.' },
      { en: 'Have you got a minute?', ar: 'هل لديك دقيقة؟', note: 'The everyday way to ask for someone\'s time.' },
      { en: "She's got brown eyes.", ar: 'عيناها بنّيتان.' },
      { en: "I've got a headache.", ar: 'عندي صداع.' },
      { en: 'We have breakfast at seven.', note: 'An action, so "got" is impossible here.' },
    ],
    mistakes: [
      { wrong: 'Do you have got a car?', right: 'Have you got a car? / Do you have a car?', why: 'Choose one machine. "Got" already carries the question, so it never takes do.' },
      { wrong: 'I have got breakfast at eight.', right: 'I have breakfast at eight.', why: '"Have got" is only for possession, never for an action.' },
      { wrong: 'He have got a bike.', right: 'He has got a bike. / He\'s got a bike.', why: 'Third person singular takes has, exactly as with any other verb.' },
    ],
    related: ['be-present', 'present-simple'],
  },
  {
    id: 'demonstratives',
    level: 'a1',
    title: 'this, that, these, those',
    titleAr: 'أسماء الإشارة',
    summary: 'Point at something near or far, singular or plural, and know when to drop the noun.',
    explain: [
      'English splits pointing two ways at once: near or far, one or many. This book is in my hand; that book is across the room. These shoes are mine; those shoes are yours.',
      'They work both with a noun after them (this bag) and alone (this is my bag). Alone, they are the subject of the sentence, which is why "This is my brother" introduces a person and "This my brother" is not a sentence at all — the verb is missing.',
      '"That" also points backwards at something already said: "The bus was late." — "That happens every morning." Arabic does the same with ذلك, so the habit transfers.',
    ],
    tables: [
      {
        head: ['', 'near', 'far'],
        rows: [['one', 'this book', 'that book'], ['many', 'these books', 'those books']],
      },
    ],
    examples: [
      { en: 'This is my sister, Lina.', ar: 'هذه أختي، لينا.' },
      { en: 'How much are these?', ar: 'بكم هذه؟', note: 'In a shop, holding something.' },
      { en: 'That was a long meeting.', ar: 'كان ذلك اجتماعًا طويلًا.' },
      { en: 'Those are not my keys.', ar: 'تلك ليست مفاتيحي.' },
    ],
    mistakes: [
      { wrong: 'This are my books.', right: 'These are my books.', why: 'This is singular; the plural is these.' },
      { wrong: 'This is my brother Omar. This is student.', right: 'This is my brother Omar. He is a student.', why: 'Once the person is introduced, English switches to he or she.' },
    ],
    related: ['articles', 'plurals'],
  },
  {
    id: 'object-pronouns',
    level: 'a1',
    title: 'me, him, her, us, them',
    titleAr: 'ضمائر المفعول',
    summary: 'The form of a pronoun changes when it stops doing the action and starts receiving it.',
    explain: [
      'English has two sets of pronouns. One does the action: I, you, he, she, it, we, they. The other receives it, or follows a preposition: me, you, him, her, it, us, them.',
      'The rule is positional, not about meaning: before the verb, use the subject form; after the verb or after a preposition, use the object form. She called me. I called her. Wait for us. Tell them.',
      'Arabic marks this with attached suffixes rather than separate words, which is why the two English sets are worth learning as a pair from the first week — they appear in almost every sentence.',
    ],
    tables: [
      {
        head: ['subject', 'object', 'example'],
        rows: [
          ['I', 'me', 'She saw me.'],
          ['you', 'you', 'I saw you.'],
          ['he', 'him', 'I called him.'],
          ['she', 'her', 'I called her.'],
          ['it', 'it', 'I like it.'],
          ['we', 'us', 'Come with us.'],
          ['they', 'them', 'I know them.'],
        ],
      },
    ],
    examples: [
      { en: 'Can you help me, please?', ar: 'هل يمكنك مساعدتي من فضلك؟' },
      { en: 'I told her about the meeting.', ar: 'أخبرتها عن الاجتماع.' },
      { en: 'This present is for you and them.', ar: 'هذه الهدية لك ولهم.' },
      { en: 'He works with us on Tuesdays.' },
    ],
    mistakes: [
      { wrong: 'She gave the book to I.', right: 'She gave the book to me.', why: 'After a preposition, English always uses the object form.' },
      { wrong: 'Me and him went to the shop.', right: 'He and I went to the shop.', why: 'Before the verb both pronouns are subjects. Test it by removing the other person: "Me went" is wrong.' },
    ],
    related: ['possessives', 'be-present'],
  },

  /* ------------------------------------------------------------------ A2 -- */
  {
    id: 'quantifiers',
    level: 'a2',
    title: 'some, any, much, many, a lot of',
    titleAr: 'كلمات الكمية',
    summary: 'Say how much or how many without a number, and know which words a question prefers.',
    explain: [
      'Countable nouns take many and a few; uncountable nouns take much and a little. A lot of takes either, which is why it rescues most sentences: a lot of people, a lot of water.',
      'Some and any divide by sentence type rather than by quantity. Some belongs in positive sentences and in offers or requests where you expect yes: Would you like some tea? Any belongs in questions and negatives: Is there any milk? There isn\'t any bread.',
      'Much sounds formal or odd in positive sentences. "I have much work" is grammatical but nobody says it; "I have a lot of work" is what a native speaker uses. Keep much for questions and negatives: How much time do we have? I don\'t have much time.',
    ],
    tables: [
      {
        head: ['', 'countable', 'uncountable', 'both'],
        rows: [
          ['a large amount', 'many books', 'much time', 'a lot of / lots of'],
          ['a small amount', 'a few coins', 'a little sugar', 'some'],
          ['almost none', 'few friends', 'little money', '—'],
          ['questions', 'How many…?', 'How much…?', 'any'],
        ],
        caption: 'A few means some; few means almost none. The article changes the meaning completely.',
      },
    ],
    examples: [
      { en: 'There are a lot of cars on the road today.', ar: 'هناك الكثير من السيارات على الطريق اليوم.' },
      { en: 'How much does it cost?', ar: 'كم يكلّف؟' },
      { en: 'Would you like some coffee?', ar: 'هل ترغب ببعض القهوة؟', note: 'An offer, so "some" rather than "any".' },
      { en: "We don't have any sugar left.", ar: 'لم يبقَ لدينا أي سكّر.' },
      { en: 'I have a few questions.', note: 'A few = a small number, and that is fine.' },
    ],
    mistakes: [
      { wrong: 'How many money do you have?', right: 'How much money do you have?', why: 'Money is uncountable in English, whatever it is in Arabic.' },
      { wrong: 'I have much friends here.', right: 'I have a lot of friends here.', why: 'Much is for uncountables, and even then it is rare in positive sentences.' },
      { wrong: 'Do you want some help? — No, I want some.', right: 'No, I don\'t want any.', why: 'Negatives take any.' },
    ],
    related: ['countable', 'articles'],
  },
  {
    id: 'too-enough',
    level: 'a2',
    title: 'too, enough and so',
    titleAr: 'too و enough و so',
    summary: 'Say that something is more than you want, or exactly as much as you need.',
    explain: [
      'Too means more than is acceptable, and it is always negative in feeling: the coffee is too hot to drink. Very is neutral: the coffee is very hot, and that may be exactly how you like it. Mixing them up changes the message completely.',
      'Enough means the necessary amount. It goes after an adjective or adverb (old enough, quickly enough) but before a noun (enough time, enough chairs). That change of position is the part learners have to practise.',
      'Both are commonly followed by "to" and a verb: too tired to cook, warm enough to swim. That pattern turns two ideas into one short sentence, which is what makes it worth learning at this level.',
    ],
    tables: [
      {
        head: ['pattern', 'example'],
        rows: [
          ['too + adjective', 'It is too expensive.'],
          ['too + adjective + to + verb', 'It is too expensive to buy.'],
          ['adjective + enough', 'She is tall enough.'],
          ['enough + noun', 'We have enough chairs.'],
          ['not + adjective + enough', 'The soup is not hot enough.'],
        ],
      },
    ],
    examples: [
      { en: 'This bag is too heavy for me.', ar: 'هذه الحقيبة ثقيلة جدًا بالنسبة لي.' },
      { en: 'He is not old enough to drive.', ar: 'ليس كبيرًا بما يكفي ليقود.' },
      { en: 'Do we have enough time before the train?', ar: 'هل لدينا وقت كافٍ قبل القطار؟' },
      { en: 'The room was so cold that I could not sleep.' },
    ],
    mistakes: [
      { wrong: 'The film was too good.', right: 'The film was very good.', why: 'Too means there is a problem. Nothing is too good unless you are complaining.' },
      { wrong: 'She is enough old to vote.', right: 'She is old enough to vote.', why: 'Enough follows an adjective and precedes a noun.' },
    ],
    related: ['comparatives', 'adverbs'],
  },
  {
    id: 'prepositions-movement',
    level: 'a2',
    title: 'Prepositions of movement',
    titleAr: 'حروف الحركة والاتجاه',
    summary: 'to, into, out of, through, across, along, past — the words that describe a journey.',
    explain: [
      'Place prepositions say where something is; movement prepositions say where it is going. In the room is a position; into the room is a change of position. English keeps them apart more strictly than Arabic does.',
      '"Go to" is the default for a destination, but three destinations refuse it: go home, go abroad, go downstairs — no preposition at all. This is a small list worth memorising, because "go to home" is the single most common learner error at this level.',
      'The picture behind each word is worth holding: through goes in one side and out the other, across goes from edge to edge, along follows the length of something, past goes by without stopping.',
    ],
    tables: [
      {
        head: ['preposition', 'picture', 'example'],
        rows: [
          ['to', 'destination', 'I went to the market.'],
          ['into / out of', 'entering, leaving', 'She walked into the office.'],
          ['through', 'in one side, out the other', 'We drove through the tunnel.'],
          ['across', 'edge to edge', 'He swam across the river.'],
          ['along', 'following the length', 'Walk along this street.'],
          ['past', 'by, without stopping', 'The bus went past the school.'],
          ['towards', 'in the direction of', 'She ran towards the door.'],
        ],
      },
    ],
    examples: [
      { en: 'I go to work by bus, and I come home on foot.', ar: 'أذهب إلى العمل بالحافلة، وأعود إلى البيت مشيًا.' },
      { en: 'The cat jumped out of the window.', ar: 'قفز القط من النافذة.' },
      { en: 'Go along this road and then turn left past the bank.' },
    ],
    mistakes: [
      { wrong: 'I went to home early.', right: 'I went home early.', why: 'Home, abroad and downstairs take no preposition after go.' },
      { wrong: 'She arrived to Erbil at six.', right: 'She arrived in Erbil at six.', why: 'Arrive takes in for a city or country and at for a building or event.' },
    ],
    related: ['prepositions-place', 'prepositions-time'],
  },

  /* ------------------------------------------------------------------ B1 -- */
  {
    id: 'zero-conditional',
    level: 'b1',
    title: 'The zero conditional',
    titleAr: 'الشرط الصفري: الحقائق العامة',
    summary: 'Describe what always happens, in rules, instructions and science.',
    explain: [
      'The first conditional talks about one future occasion: if it rains tomorrow, I will stay home. The zero conditional talks about every occasion: if it rains, the street floods. Both clauses stay in the present simple, because nothing is being predicted — it is a rule.',
      'In this pattern "if" can be replaced by "when" with no change of meaning, which is a useful test: if you can say when, you are in the zero conditional. If you cannot, you are predicting a single event and need will.',
      'It is the language of instructions, contracts and machines: if the light is red, the door is locked. That is why it appears in every manual and safety notice a learner will read at work.',
    ],
    tables: [
      {
        head: ['type', 'if clause', 'main clause', 'meaning'],
        rows: [
          ['zero', 'present simple', 'present simple', 'always true'],
          ['first', 'present simple', 'will + verb', 'one likely future event'],
        ],
      },
    ],
    examples: [
      { en: 'If you heat water to 100 degrees, it boils.', ar: 'إذا سخّنت الماء إلى مئة درجة فإنه يغلي.' },
      { en: 'When the alarm rings, everybody leaves the building.', ar: 'عندما يرنّ الإنذار يغادر الجميع المبنى.' },
      { en: 'If the payment fails, the system sends an email.' },
      { en: 'If you press this button, the machine stops.', note: 'An instruction: the same shape as a scientific fact.' },
    ],
    mistakes: [
      { wrong: 'If you will heat water, it boils.', right: 'If you heat water, it boils.', why: 'The if clause never takes will, in any conditional.' },
      { wrong: 'If the alarm rings, everybody will leave — every time.', right: 'If the alarm rings, everybody leaves.', why: 'For something that happens every time, both halves stay present.' },
    ],
    related: ['first-conditional', 'present-simple'],
  },
  {
    id: 'obligation-modals',
    level: 'b1',
    title: 'must, have to, should, need to',
    titleAr: 'أفعال الوجوب والضرورة',
    summary: 'Distinguish your own decision from an outside rule, and an obligation from its absence.',
    explain: [
      'Must is usually the speaker\'s own sense of obligation: I must call my mother. Have to points at a rule from outside: I have to wear a uniform at work. Native speakers often use have to for both in speech, but the distinction still shows in writing.',
      'The negatives are not related at all, and this trips up every learner. "You mustn\'t park here" is a prohibition — it is forbidden. "You don\'t have to park here" means there is no obligation — park somewhere else if you prefer. Choosing the wrong one reverses the meaning of a sign.',
      'Must has no past and no future, so have to fills in: I had to work late; I will have to leave early. Should is weaker than both: advice rather than obligation.',
    ],
    tables: [
      {
        head: ['form', 'meaning', 'example'],
        rows: [
          ['must', 'obligation, often my own', 'I must finish this today.'],
          ['have to', 'obligation from outside', 'We have to show our passports.'],
          ["mustn't", 'prohibition', "You mustn't smoke here."],
          ["don't have to", 'no obligation', "You don't have to come."],
          ['should', 'advice', 'You should see a doctor.'],
          ['need to', 'necessity, neutral', 'We need to leave by six.'],
        ],
      },
    ],
    examples: [
      { en: 'Passengers must keep their seatbelts fastened.', ar: 'على الركاب إبقاء أحزمة الأمان مربوطة.' },
      { en: 'I had to wait two hours at the clinic.', ar: 'اضطررت للانتظار ساعتين في العيادة.' },
      { en: "You don't have to pay today — the invoice is due next month.", ar: 'لست مضطرًا للدفع اليوم — الفاتورة مستحقة الشهر القادم.' },
      { en: "You mustn't tell anyone about this yet." },
    ],
    mistakes: [
      { wrong: "You don't must be late.", right: "You mustn't be late.", why: 'Modals form their own negative; they never take do.' },
      { wrong: 'Yesterday I must work late.', right: 'Yesterday I had to work late.', why: 'Must has no past form; have to supplies one.' },
      { wrong: "It's free, so you mustn't pay.", right: "It's free, so you don't have to pay.", why: 'Mustn\'t forbids; don\'t have to releases.' },
    ],
    related: ['modals-advice', 'modals-deduction'],
  },
  {
    id: 'purpose-clauses',
    level: 'b1',
    title: 'Saying why: to, in order to, so that',
    titleAr: 'جُمل الغرض',
    summary: 'Give the reason for an action without starting a new sentence.',
    explain: [
      'The simplest way to give a purpose is "to" plus a verb: I came here to study. In order to and so as to say the same thing more formally, and are worth having for written English.',
      'When the purpose involves a different subject, or a modal, English needs "so that": I left early so that the children could eat on time. You cannot say "I left early to the children eat".',
      'Careful with "for": it takes a noun, not a verb. For the exam, yes; for to study, never. "For studying" is possible but means something different — it describes what a thing is used for: This room is for studying.',
    ],
    tables: [
      {
        head: ['pattern', 'when', 'example'],
        rows: [
          ['to + verb', 'same subject', 'She called to apologise.'],
          ['in order to + verb', 'formal, same subject', 'We met in order to agree the budget.'],
          ['so that + clause', 'different subject, or a modal', 'Speak slowly so that everyone can follow.'],
          ['for + noun', 'purpose as a thing', 'I came for the meeting.'],
        ],
      },
    ],
    examples: [
      { en: 'I am studying English to get a better job.', ar: 'أدرس الإنجليزية للحصول على وظيفة أفضل.' },
      { en: 'We wrote the guide so that new staff could start on their own.', ar: 'كتبنا الدليل حتى يتمكن الموظفون الجدد من البدء بأنفسهم.' },
      { en: 'She took a taxi in order not to be late.', note: 'The negative form is "in order not to", never "to not".' },
    ],
    mistakes: [
      { wrong: 'I came here for study English.', right: 'I came here to study English.', why: 'For is followed by a noun; a verb needs to.' },
      { wrong: 'I closed the door for that the noise stops.', right: 'I closed the door so that the noise would stop.', why: 'The clause pattern is "so that", and it usually takes a modal.' },
    ],
    related: ['gerund-infinitive', 'linking-contrast'],
  },

  /* ------------------------------------------------------------------ B2 -- */
  {
    id: 'causative',
    level: 'b2',
    title: 'have and get something done',
    titleAr: 'صيغة التسبّب: جعل شيء يُنجَز',
    summary: 'Say that you arranged for someone else to do the work, without naming them.',
    explain: [
      '"I cut my hair" means you held the scissors. "I had my hair cut" means a hairdresser did it and you arranged it. The structure is have plus object plus past participle, and it is everywhere in adult conversation: repairs, services, paperwork.',
      'Get is the informal alternative and is slightly more active: I got the car serviced. Both work in every tense: I am having the kitchen painted; we had the report translated; you should get your eyes tested.',
      'The same structure covers unpleasant events where you arranged nothing at all: she had her bag stolen, he had his licence taken away. Context, not grammar, tells you which reading applies.',
    ],
    tables: [
      {
        head: ['you do it', 'someone does it for you'],
        rows: [
          ['I repaired the laptop.', 'I had the laptop repaired.'],
          ['We are painting the office.', 'We are having the office painted.'],
          ['She translated the contract.', 'She got the contract translated.'],
        ],
      },
    ],
    examples: [
      { en: 'We are having the roof repaired next week.', ar: 'سنقوم بإصلاح السقف الأسبوع القادم عبر عامل.' },
      { en: 'You should get your blood pressure checked.', ar: 'ينبغي أن تفحص ضغط دمك.' },
      { en: 'He had his phone stolen on the bus.', note: 'Nothing was arranged here; it simply happened to him.' },
      { en: 'How often do you have your car serviced?' },
    ],
    mistakes: [
      { wrong: 'I had cut my hair yesterday.', right: 'I had my hair cut yesterday.', why: 'The object comes between have and the participle. Without it, you have made a past perfect by accident.' },
      { wrong: 'I made repair my car.', right: 'I had my car repaired.', why: 'Make + person + verb orders someone; the causative arranges a service.' },
    ],
    related: ['passive-advanced', 'modals-past'],
  },
  {
    id: 'participle-adjectives',
    level: 'b2',
    title: 'interested or interesting',
    titleAr: 'الصفات من الأفعال: -ed و -ing',
    summary: 'The -ing form describes the thing; the -ed form describes the person feeling it.',
    explain: [
      'A film is interesting; you are interested. The -ing adjective names the cause, the -ed adjective names the effect. Saying "I am interesting" is grammatically fine and claims something quite different about you.',
      'The pattern runs through a long list: boring and bored, tiring and tired, confusing and confused, surprising and surprised, frightening and frightened, exciting and excited. Learning them as pairs is faster than learning them one at a time.',
      'The prepositions that follow are fixed and worth memorising with the word: interested in, bored with, worried about, excited about, surprised by, tired of. These are the details that make writing sound natural.',
    ],
    tables: [
      {
        head: ['the cause (-ing)', 'the person (-ed)'],
        rows: [
          ['The lecture was boring.', 'The students were bored.'],
          ['The journey was tiring.', 'We were tired.'],
          ['The instructions are confusing.', 'I am confused.'],
          ['The result was surprising.', 'Everyone was surprised.'],
        ],
      },
    ],
    examples: [
      { en: 'I am interested in economics, but that article was not very interesting.', ar: 'أنا مهتم بالاقتصاد، لكن ذلك المقال لم يكن مثيرًا للاهتمام.' },
      { en: 'She was embarrassed by the embarrassing question.', ar: 'شعرت بالإحراج من السؤال المحرج.' },
      { en: 'It has been an exhausting week and I am exhausted.' },
    ],
    mistakes: [
      { wrong: 'I am very boring in this class.', right: 'I am very bored in this class.', why: 'The -ing form says you are the cause of the boredom.' },
      { wrong: 'I am interested about history.', right: 'I am interested in history.', why: 'The preposition is fixed: interested in.' },
    ],
    related: ['adverbs', 'gerund-infinitive-meaning'],
  },
  {
    id: 'reporting-verbs',
    level: 'b2',
    title: 'Reporting verbs and their patterns',
    titleAr: 'أفعال النقل وأنماطها',
    summary: 'Move beyond "said" — and get the pattern each verb demands right.',
    explain: [
      'Said and told carry no attitude. Choosing a precise reporting verb carries one for free: he admitted the mistake, she refused to sign, they suggested meeting on Friday. In academic and professional writing this is most of the work.',
      'The difficulty is that each verb takes its own pattern, and they cannot be swapped. Some take that plus a clause (admit, explain, claim), some take an infinitive (refuse, promise, offer), some take an object plus an infinitive (advise, persuade, remind), and a few take a gerund (suggest, recommend, deny).',
      'Two verbs cause most errors. Suggest never takes an infinitive: not "he suggested to meet" but "he suggested meeting" or "he suggested that we meet". Explain never takes a person as its direct object: not "he explained me" but "he explained to me".',
    ],
    tables: [
      {
        head: ['pattern', 'verbs', 'example'],
        rows: [
          ['verb + that + clause', 'admit, explain, claim, insist, complain', 'He admitted that he was late.'],
          ['verb + to + infinitive', 'refuse, promise, offer, agree, threaten', 'She refused to comment.'],
          ['verb + object + to + infinitive', 'advise, persuade, remind, warn, invite', 'They advised us to wait.'],
          ['verb + gerund', 'suggest, recommend, deny, admit', 'He suggested postponing the meeting.'],
        ],
      },
    ],
    examples: [
      { en: 'The supplier apologised for the delay and promised to deliver on Monday.', ar: 'اعتذر المورّد عن التأخير ووعد بالتسليم يوم الاثنين.' },
      { en: 'She recommended reading the report before the meeting.', ar: 'أوصت بقراءة التقرير قبل الاجتماع.' },
      { en: 'He denied knowing anything about the payment.' },
      { en: 'They reminded me to bring the documents.' },
    ],
    mistakes: [
      { wrong: 'He suggested to meet at nine.', right: 'He suggested meeting at nine.', why: 'Suggest takes a gerund or a that-clause, never an infinitive.' },
      { wrong: 'She explained me the problem.', right: 'She explained the problem to me.', why: 'Explain cannot take a person as its direct object.' },
      { wrong: 'They said me to wait.', right: 'They told me to wait.', why: 'Say does not take a person; tell requires one.' },
    ],
    related: ['reported-speech', 'gerund-infinitive-meaning'],
  },

  /* ------------------------------------------------------------------ C1 -- */
  {
    id: 'cohesion-reference',
    level: 'c1',
    title: 'Cohesion: this, such, the former',
    titleAr: 'الترابط والإحالة في النص',
    summary: 'Tie sentences together so a reader never has to work out what "it" refers to.',
    explain: [
      'A paragraph holds together through reference: pronouns, demonstratives and substitute words that point back at something already said. Used well they are invisible; used carelessly they leave the reader hunting for the referent.',
      'The most useful habit in formal writing is the "this + noun" pattern. Bare "this" after a complex sentence is ambiguous — this what? Adding a noun names the idea and summarises it at the same time: this delay, this assumption, this finding. It is the single cheapest improvement to academic style.',
      'Other devices do related work: "such" generalises (such problems are common), "the former and the latter" pick between two things already named, and "do so" or "one" avoid repeating a verb or noun. Keep them for where repetition would actually be clumsy.',
    ],
    examples: [
      { en: 'Sales fell for three consecutive quarters. This decline was not anticipated.', ar: 'انخفضت المبيعات ثلاثة أرباع متتالية. لم يكن هذا الانخفاض متوقعًا.', note: '"This decline" names what "this" refers to.' },
      { en: 'Two options were considered: expanding the team and outsourcing. The latter was cheaper but slower.' },
      { en: 'Applicants may submit by post or online; most do so online.' },
      { en: 'Such an approach would require a change in the contract.' },
    ],
    mistakes: [
      { wrong: 'The system failed twice and the report was late. This was a problem.', right: '…This combination of failures was a problem.', why: 'After more than one idea, bare "this" is ambiguous.' },
      { wrong: 'The former is better than the former.', right: 'The former is better than the latter.', why: 'Former is the first mentioned, latter the second.' },
    ],
    related: ['discourse-markers', 'nominalisation'],
  },
  {
    id: 'fronting',
    level: 'c1',
    title: 'Fronting and emphasis',
    titleAr: 'التقديم والتأكيد',
    summary: 'Move an element to the front to control what the reader notices first.',
    explain: [
      'English word order is fixed enough that breaking it is meaningful. Moving a phrase to the front gives it emphasis and links a sentence to the one before: "In the second trial, results were reversed" puts the trial in focus; "Results were reversed in the second trial" does not.',
      'Some fronted elements force inversion of subject and verb. Negative adverbials do it reliably: never have I seen, rarely does it happen, not only did they refuse, under no circumstances should you reply. This is formal, and one instance per page is usually enough.',
      'Fronting also serves the information principle that governs good English prose: known information first, new information last. A paragraph reads smoothly when each sentence starts from what the previous one ended with.',
    ],
    tables: [
      {
        head: ['neutral', 'fronted'],
        rows: [
          ['I have never seen such a case.', 'Never have I seen such a case.'],
          ['The committee rarely meets in August.', 'Rarely does the committee meet in August.'],
          ['They refused and they complained.', 'Not only did they refuse, but they also complained.'],
        ],
      },
    ],
    examples: [
      { en: 'Only after the audit did the scale of the problem become clear.', ar: 'لم يتضح حجم المشكلة إلا بعد التدقيق.' },
      { en: 'Among the findings, one stands out.' },
      { en: 'Under no circumstances should the data be shared.' },
    ],
    mistakes: [
      { wrong: 'Never I have seen such a case.', right: 'Never have I seen such a case.', why: 'A fronted negative adverbial requires inversion.' },
      { wrong: 'Rarely the committee meets in August.', right: 'Rarely does the committee meet in August.', why: 'With no auxiliary present, do supplies one.' },
    ],
    related: ['inversion', 'cleft-sentences'],
  },
  {
    id: 'complex-noun-phrases',
    level: 'c1',
    title: 'Building a complex noun phrase',
    titleAr: 'العبارات الاسمية المركّبة',
    summary: 'Pack detail before and after a noun — and know when the packing has gone too far.',
    explain: [
      'Academic and professional English carries most of its information inside noun phrases rather than in extra clauses. A phrase such as "the recently published government report on rural transport funding" contains an adverb, a participle, a noun modifier and two prepositional phrases, all attached to one head noun.',
      'The order before the head noun is fixed and native speakers follow it without thinking: determiner, opinion, size, age, shape, colour, origin, material, purpose. A "lovely small old round brown Italian wooden dining table" is correct in exactly that order and strange in any other.',
      'The cost is readability. Two or three modifiers add precision; five or six make a reader parse the sentence twice. When a phrase grows past that, move some of it into a relative clause and let the sentence breathe.',
    ],
    tables: [
      {
        head: ['position', 'element', 'example'],
        rows: [
          ['before', 'determiner + adjectives + noun modifier', 'the three main safety concerns'],
          ['head', 'the noun itself', 'concerns'],
          ['after', 'prepositional phrase', 'concerns about the new process'],
          ['after', 'relative or participle clause', 'concerns raised by the inspectors'],
        ],
      },
    ],
    examples: [
      { en: 'The long-term effects of the policy on small businesses remain unclear.', ar: 'لا تزال الآثار طويلة الأمد للسياسة على الشركات الصغيرة غير واضحة.' },
      { en: 'A detailed independent review of the procurement process has been commissioned.' },
      { en: 'Rather than: the government commissioned rural small business procurement process review document.', note: 'Five noun modifiers in a row: technically possible, unreadable in practice.' },
    ],
    mistakes: [
      { wrong: 'a wooden Italian old lovely table', right: 'a lovely old Italian wooden table', why: 'Opinion, age, origin, material — the order is not negotiable.' },
      { wrong: 'the increase of prices of fuel of last year', right: "last year's increase in fuel prices", why: 'Chained "of" phrases are the clearest sign that a noun phrase needs rebuilding.' },
    ],
    related: ['nominalisation', 'relative-advanced'],
  },

  /* -------------------------------------------------------------- C1 plus -- */
  {
    id: 'collocation-precision',
    level: 'c1plus',
    title: 'Collocation: the word that goes with it',
    titleAr: 'المتلازمات اللفظية',
    summary: 'At this level, accuracy is less about grammar than about which words keep company.',
    explain: [
      'Everything in "we should do a decision quickly" is grammatical, and no native speaker would write it: decisions are made, not done. Collocation is what separates correct English from natural English, and it is the last thing to arrive.',
      'The commonest traps are the delexical verbs — make, do, take, have, give — which carry almost no meaning of their own and are chosen by convention: make an effort, do research, take a decision (British) or make a decision, have an impact, give a presentation.',
      'Adjective and adverb pairings are equally fixed: heavy rain, strong coffee, deep concern, highly unlikely, bitterly disappointed. Learning these as blocks is faster than learning the words separately, and a good dictionary lists them under the noun.',
    ],
    tables: [
      {
        head: ['not English', 'English'],
        rows: [
          ['do a mistake', 'make a mistake'],
          ['make homework', 'do homework'],
          ['say a speech', 'give a speech'],
          ['strong rain', 'heavy rain'],
          ['big difference in price', 'significant price difference'],
          ['very unlikely possible', 'highly unlikely'],
        ],
      },
    ],
    examples: [
      { en: 'The delay had a significant impact on the budget.', ar: 'كان للتأخير أثر كبير في الميزانية.' },
      { en: 'She made a strong case for postponing the launch.' },
      { en: 'We are bitterly disappointed by the decision.', note: 'Bitterly goes with disappointed; deeply goes with concerned.' },
    ],
    mistakes: [
      { wrong: 'I want to do a suggestion.', right: 'I want to make a suggestion.', why: 'Suggestions, offers, decisions and mistakes are made.' },
      { wrong: 'This research makes an important role.', right: 'This research plays an important role.', why: 'Roles are played, not made.' },
    ],
    related: ['idiom-metaphor', 'register-control'],
  },
  {
    id: 'paragraph-architecture',
    level: 'c1plus',
    title: 'How a paragraph is built',
    titleAr: 'بناء الفقرة',
    summary: 'One idea, announced first, developed in the middle, and linked forward at the end.',
    explain: [
      'A paragraph in formal English is not a group of sentences about a topic; it is a single claim with support. The first sentence states the claim, the middle sentences develop it with evidence, examples or reasoning, and the last either concludes it or turns towards the next paragraph.',
      'The rule that makes paragraphs readable is old-to-new: begin each sentence with information the reader already has, and put the new information at the end. That is what makes a well-written paragraph feel like a chain rather than a list.',
      'Length is a signal. A paragraph of one sentence is an announcement; one of fifteen is a chapter that lost its structure. Three to six sentences is the range most professional writing lives in, and a paragraph that will not fit there usually contains two claims that should be separated.',
    ],
    examples: [
      {
        en: 'Remote work reduced our office costs sharply. In the first year, rent and utilities fell by 38%. Travel spending fell by a further 12%. Those savings, however, were partly offset by higher software and equipment budgets.',
        note: 'Claim, evidence, evidence, qualification — and each sentence starts from what the last one established.',
      },
      { en: 'This pattern holds across every department we examined.', note: 'A closing sentence that both concludes and points forward.' },
    ],
    mistakes: [
      { wrong: 'A paragraph covering costs, hiring and morale in six sentences.', right: 'Three paragraphs, one claim each.', why: 'If the topic sentence cannot cover the whole paragraph, the paragraph is doing too much.' },
      { wrong: 'Starting every sentence with the newest information.', right: 'Start from what the reader already knows.', why: 'Old-to-new is what makes prose feel connected rather than jerky.' },
    ],
    related: ['end-weight', 'discourse-markers'],
  },
  {
    id: 'argument-structure',
    level: 'c1plus',
    title: 'Making an argument in writing',
    titleAr: 'بناء الحجة في الكتابة',
    summary: 'Claim, evidence, counter-argument, response — and the language that signals each move.',
    explain: [
      'A persuasive text in English follows a recognisable shape: state the position, support it with evidence, acknowledge the strongest objection, answer it, and close with what follows. Readers trained in this tradition look for the objection, and a text that never concedes anything reads as weak rather than strong.',
      'Each move has its own signals. Evidence arrives with "the data show", "a recent review found"; concession with "admittedly", "it is true that", "while X may be the case"; the response with "nevertheless", "even so", "what this overlooks is". Using them accurately is most of what makes writing sound authoritative.',
      'Hedging is part of the argument, not a weakening of it. "The evidence suggests that fees deter applicants" is a stronger claim than "fees deter applicants", because it is one the writer can defend. Overstatement is the fastest way to lose an expert reader.',
    ],
    tables: [
      {
        head: ['move', 'language'],
        rows: [
          ['claim', 'This paper argues that… / The evidence points to…'],
          ['evidence', 'A 2024 review found… / The data show…'],
          ['concession', 'Admittedly… / It is true that… / While this may hold in…'],
          ['response', 'Nevertheless… / What this overlooks is… / The difficulty with this view is…'],
          ['conclusion', 'On balance… / The implication is that…'],
        ],
      },
    ],
    examples: [
      { en: 'Admittedly, the sample was small. Nevertheless, the effect was consistent across all three sites.', ar: 'صحيح أن العينة كانت صغيرة، ومع ذلك كان الأثر متسقًا في المواقع الثلاثة جميعها.' },
      { en: 'The evidence suggests a link, though it stops short of establishing cause.' },
      { en: 'On balance, the case for delay is stronger than the case for launching now.' },
    ],
    mistakes: [
      { wrong: 'Everyone knows that remote work is better.', right: 'The available evidence suggests that remote work improves retention.', why: 'An appeal to what everyone knows is the weakest possible support.' },
      { wrong: 'Ignoring the obvious objection.', right: 'Naming it and answering it.', why: 'An unanswered objection is the first thing a critical reader will raise.' },
    ],
    related: ['hedging', 'register-control'],
  },
];
