import type { GrammarTopic } from '../types';

/**
 * Grammar, third pass.
 *
 * Thirteen points the curriculum used without teaching: A1 described things
 * and joined sentences before it had said how; A2 asked waiters for things
 * with no lesson on asking politely; B1 sent learners to registration offices
 * without indirect questions, and used British and American words side by
 * side without ever explaining the difference. The upper levels gain what
 * academic and professional English actually demand: citing a source, and
 * holding an audience through a spoken argument.
 */
export const EXPANSION_GRAMMAR: GrammarTopic[] = [
  /* ------------------------------------------------------------------ A1 -- */
  {
    id: 'adjectives-basic',
    level: 'a1',
    title: 'Adjectives: where they go',
    titleAr: 'الصفات: موقعها في الجملة',
    summary: 'An adjective comes before its noun, comes after be, and never changes for the plural.',
    explain: [
      'In English the adjective comes before the noun: a red car, a big house. Arabic puts it after — سيارة حمراء — so the first habit to build is to say the describing word first.',
      'An adjective never changes. It has no plural and no masculine or feminine form: a tall man, a tall woman, two tall men. Adding -s to an adjective ("talls men") is one of the commonest mistakes Arabic speakers make, because Arabic adjectives agree with their noun.',
      'After be the adjective stands alone: The car is red. The rooms are big. Here too there is no -s and no article — not "The car is a red".',
      'To make an adjective stronger, put very or really in front of it: very cold, really good. Too means more than you want: too expensive to buy.',
    ],
    tables: [
      {
        head: ['', 'before a noun', 'after be'],
        rows: [
          ['one', 'a big room', 'The room is big.'],
          ['many', 'big rooms', 'The rooms are big.'],
          ['stronger', 'a very big room', 'The room is very big.'],
        ],
        caption: 'The adjective itself is the same in every cell.',
      },
    ],
    examples: [
      { en: 'She has a new phone.', ar: 'لديها هاتف جديد.' },
      { en: 'These shoes are too small.', ar: 'هذا الحذاء أصغر من مقاسي.', note: 'too = more than you want; very = a lot.' },
      { en: 'It is a very old mosque.', ar: 'إنه مسجد قديم جدًا.' },
      { en: 'Our teachers are friendly.', ar: 'معلّمونا ودودون.', note: 'friendly, not "friendlys" — the adjective never takes -s.' },
    ],
    mistakes: [
      { wrong: 'I have a car red.', right: 'I have a red car.', why: 'In English the adjective goes before the noun.' },
      { wrong: 'They are olds houses.', right: 'They are old houses.', why: 'Adjectives never take a plural -s.' },
      { wrong: 'The weather is a cold.', right: 'The weather is cold.', why: 'After be, an adjective on its own takes no article.' },
    ],
    related: ['be-present', 'articles'],
  },
  {
    id: 'conjunctions-basic',
    level: 'a1',
    title: 'and, but, or, because, so',
    titleAr: 'أدوات الربط الأساسية',
    summary: 'Five small words that join two ideas into one sentence.',
    explain: [
      'And adds: I like tea and coffee. But contrasts: I like tea, but I don\'t like coffee. Or gives a choice: Tea or coffee?',
      'Because gives the reason and so gives the result. They point in opposite directions: I stayed at home because I was ill (the reason). I was ill, so I stayed at home (the result).',
      'Arabic often begins sentence after sentence with و. In English, joining every sentence with and sounds childish; in writing, start a new sentence instead. And a because-clause cannot stand alone as a written sentence: "Because I was tired." is only half of one.',
    ],
    tables: [
      {
        head: ['word', 'job', 'example'],
        rows: [
          ['and', 'adds', 'I speak Arabic and Kurdish.'],
          ['but', 'contrasts', 'The flat is small, but it is cheap.'],
          ['or', 'gives a choice', 'Do you want rice or bread?'],
          ['because', 'gives the reason', 'I am late because the bus was slow.'],
          ['so', 'gives the result', 'The bus was slow, so I am late.'],
        ],
      },
    ],
    examples: [
      { en: 'My brother is a doctor and my sister is a teacher.', ar: 'أخي طبيب وأختي معلّمة.' },
      { en: 'I like the city, but it is very noisy.', ar: 'أحب المدينة، لكنها صاخبة جدًا.' },
      { en: 'Is the meeting on Monday or Tuesday?', ar: 'هل الاجتماع يوم الاثنين أم الثلاثاء؟' },
      { en: 'She is happy because she passed the exam.', ar: 'هي سعيدة لأنها نجحت في الامتحان.' },
      { en: 'It was raining, so we took a taxi.', ar: 'كانت السماء تمطر، لذلك ركبنا سيارة أجرة.' },
    ],
    mistakes: [
      { wrong: 'I was tired, because I went to bed.', right: 'I was tired, so I went to bed.', why: 'Going to bed is the result, not the reason — the result takes so.' },
      { wrong: 'Although it was late, but we stayed.', right: 'Although it was late, we stayed.', why: 'One contrast word per sentence. Arabic can say رغم … لكن; English cannot.' },
      { wrong: 'Because the bus was late.', right: 'I missed the start because the bus was late.', why: 'A because-clause needs a main clause to attach to.' },
    ],
    related: ['present-simple', 'linking-contrast'],
  },
  {
    id: 'numbers-dates',
    level: 'a1',
    title: 'Numbers, dates and years',
    titleAr: 'الأعداد والتواريخ والسنوات',
    summary: 'Say a price, a date and a year the way English speakers say them.',
    explain: [
      'From 13 to 19 the ending is -teen, and it is stressed: thirTEEN, fourTEEN. The tens end in -ty and are stressed at the start: THIRty, FORty. That stress is often the only way a listener can tell 13 from 30, so say it clearly.',
      'Big numbers are said in groups: 2,450 is "two thousand, four hundred and fifty". British English puts and before the last part; American English often leaves it out. Hundred, thousand and million never take -s after a number: three hundred, not three hundreds.',
      'Dates use ordinal numbers. British English writes 3 April and says "the third of April"; American English writes April 3 and says "April third". In numbers only, 3/4 is 3 April in Britain and March 4 in the US — when it matters, write the month as a word.',
      'Years are said in two halves: 1998 is "nineteen ninety-eight". From 2000 to 2009 people say "two thousand and five"; from 2010, both "twenty twenty-five" and "two thousand and twenty-five" are heard.',
    ],
    tables: [
      {
        head: ['written', 'said'],
        rows: [
          ['13 / 30', 'thirTEEN / THIRty'],
          ['105', 'a hundred and five'],
          ['2,450', 'two thousand, four hundred and fifty'],
          ['1st, 2nd, 3rd, 4th', 'first, second, third, fourth'],
          ['21st', 'twenty-first'],
        ],
      },
      {
        head: ['', 'British', 'American'],
        rows: [
          ['written', '3 April 2025', 'April 3, 2025'],
          ['said', 'the third of April', 'April third'],
          ['numbers only', '3/4/2025', '4/3/2025'],
        ],
        caption: 'The same day, written two ways.',
      },
    ],
    examples: [
      { en: 'The flat costs three hundred and fifty dollars a month.', ar: 'إيجار الشقة ثلاثمئة وخمسون دولارًا في الشهر.' },
      { en: 'My birthday is on the twelfth of March.', ar: 'عيد ميلادي في الثاني عشر من آذار.' },
      { en: 'She was born in nineteen ninety-nine.', ar: 'وُلدت في عام ألف وتسعمئة وتسعة وتسعين.' },
      { en: 'There were about fifteen thousand people at the match.', ar: 'كان في المباراة نحو خمسة عشر ألف شخص.' },
    ],
    mistakes: [
      { wrong: 'two hundreds students', right: 'two hundred students', why: 'After a number, hundred, thousand and million stay singular.' },
      { wrong: 'I was born in 5 May.', right: 'I was born on 5 May.', why: 'on for a date; in for a month or a year alone: in May, in 1999, on 5 May.' },
      { wrong: 'the five of May', right: 'the fifth of May', why: 'Dates take the ordinal: fifth, not five.' },
    ],
    related: ['prepositions-time'],
  },

  /* ------------------------------------------------------------------ A2 -- */
  {
    id: 'stative-verbs',
    level: 'a2',
    title: 'Verbs that are not usually continuous',
    titleAr: 'أفعال الحالة',
    summary: 'Know, like, want and need describe a state, not an action — so they stay in the present simple even right now.',
    explain: [
      'Most verbs describe actions, and an action happening now takes the present continuous: I am reading. Some verbs describe a state instead — what you think, feel, own or perceive — and a state is not "in progress". These verbs normally stay in the present simple even when you mean now: I know the answer, not "I am knowing".',
      'The main groups are thinking (know, understand, believe, remember, mean), feeling (like, love, hate, want, need, prefer), having (have for possession, own, belong) and the senses used without effort (see, hear, smell, taste).',
      'A few verbs are both, with a change of meaning. "I think it is a good idea" is an opinion — a state. "I am thinking about it" is the process of thinking — an action. "She has a car" is possession; "She is having lunch" is an action. Feel is flexible: "I feel ill" and "I am feeling ill" are both correct.',
    ],
    tables: [
      {
        head: ['state (simple)', 'action (continuous)'],
        rows: [
          ['I think it is expensive.', 'I am thinking about the offer.'],
          ['She has two brothers.', 'She is having a shower.'],
          ['This soup tastes good.', 'The chef is tasting the soup.'],
          ['I see what you mean.', 'I am seeing the doctor at four.'],
        ],
        caption: 'The same verb, two meanings.',
      },
    ],
    examples: [
      { en: "I don't understand this question.", ar: 'لا أفهم هذا السؤال.' },
      { en: 'Do you need any help?', ar: 'هل تحتاج إلى أي مساعدة؟' },
      { en: 'This bag belongs to my sister.', ar: 'هذه الحقيبة لأختي.' },
      { en: "We're having dinner at the moment — can I call you back?", ar: 'نتناول العشاء الآن، هل يمكنني معاودة الاتصال بك؟', note: 'Here have means eat — an action — so the continuous is right.' },
    ],
    mistakes: [
      { wrong: 'I am wanting a coffee.', right: "I want a coffee. / I'd like a coffee.", why: 'want is a state; it stays in the simple form.' },
      { wrong: 'Are you understanding me?', right: 'Do you understand me?', why: 'understand is a state of mind, not an action in progress.' },
      { wrong: 'She is having a big house.', right: 'She has a big house.', why: 'have for possession is a state. Only have for an action — a shower, lunch — takes -ing.' },
    ],
    related: ['present-simple', 'present-continuous'],
  },
  {
    id: 'polite-requests',
    level: 'a2',
    title: 'Asking politely: can, could, would',
    titleAr: 'الطلب بأدب',
    summary: 'How to ask for something, and ask someone to do something, without sounding rude.',
    explain: [
      'English speakers soften requests far more than Arabic or Kurdish speakers expect. "Give me the bill" is grammatically correct and sounds rude. The same request with a modal verb and please is normal: Could I have the bill, please?',
      'To ask for something: Can I have…? is friendly, Could I have…? is more polite, and I\'d like… is neutral and very common in shops and restaurants. To ask someone to do something: Can you…?, Could you…? or Would you mind + -ing?',
      '"Would you mind" works backwards: it asks whether the thing bothers the listener. The polite yes is "No, not at all" — it does not bother them. Answering "Yes" means you do mind.',
    ],
    tables: [
      {
        head: ['', 'friendly', 'polite', 'very polite'],
        rows: [
          ['asking for something', 'Can I have some water?', 'Could I have some water, please?', 'Would it be possible to have some water?'],
          ['asking someone to act', 'Can you open the window?', 'Could you open the window, please?', 'Would you mind opening the window?'],
        ],
      },
    ],
    examples: [
      { en: 'Could I have the menu, please?', ar: 'هل يمكنني الحصول على قائمة الطعام من فضلك؟' },
      { en: "I'd like a table for two, please.", ar: 'أريد طاولة لشخصين من فضلك.' },
      { en: 'Could you speak a bit more slowly, please?', ar: 'هل يمكنك التحدّث ببطء أكثر قليلًا من فضلك؟' },
      { en: 'Would you mind closing the door?', ar: 'هل تمانع أن تغلق الباب؟', note: 'The reply "No, not at all" means: yes, I will.' },
    ],
    mistakes: [
      { wrong: 'Give me a coffee.', right: 'Could I have a coffee, please?', why: 'A bare imperative sounds like an order. A modal and please turn it into a request.' },
      { wrong: 'Would you mind to open the window?', right: 'Would you mind opening the window?', why: 'mind is followed by -ing, never by to.' },
      { wrong: 'I want the bill.', right: 'Could we have the bill, please?', why: '"I want" is fine with family, but to a waiter it sounds like a demand.' },
    ],
    related: ['can-ability', 'modals-advice'],
  },

  /* ------------------------------------------------------------------ B1 -- */
  {
    id: 'phrasal-verbs',
    level: 'b1',
    title: 'Phrasal verbs: verb + particle',
    titleAr: 'الأفعال المركّبة',
    summary: 'A verb and a small word that together mean something new — and where the object goes.',
    explain: [
      'A phrasal verb is a verb plus a particle — up, down, out, off, on, in, over — that together mean something you often cannot guess from the parts. Give up means stop trying; look after means take care of; turn down means refuse.',
      'They are everyday English. In formal writing a one-word verb often replaces them — postpone for put off, investigate for look into — but in speech the phrasal verb is what people say, and a learner who avoids them sounds stiff.',
      'Some are separable: a noun object can go between the verb and the particle or after both. Turn off the light / Turn the light off. A pronoun object MUST go in the middle: Turn it off, never "Turn off it". Others are inseparable, and the object always comes after: look after the children, look after them.',
      'Dictionaries show the difference: "turn sth off" separates; "look after sb" does not.',
    ],
    tables: [
      {
        head: ['type', 'with a noun', 'with a pronoun'],
        rows: [
          ['separable', 'Turn off the TV. / Turn the TV off.', 'Turn it off.'],
          ['separable', 'Fill in the form. / Fill the form in.', 'Fill it in.'],
          ['inseparable', 'Look after the baby.', 'Look after her.'],
          ['inseparable', 'Get on the bus.', 'Get on it.'],
        ],
      },
    ],
    examples: [
      { en: 'I gave up smoking last year.', ar: 'أقلعت عن التدخين العام الماضي.' },
      { en: 'Can you pick me up at six?', ar: 'هل يمكنك أن تمرّ لتأخذني في السادسة؟' },
      { en: 'They turned down my offer.', ar: 'رفضوا عرضي.' },
      { en: 'Please fill in this form.', ar: 'املأ هذه الاستمارة من فضلك.' },
      { en: 'We ran out of milk.', ar: 'نفد الحليب لدينا.', note: 'Three parts — run + out + of — that never separate.' },
    ],
    mistakes: [
      { wrong: 'Turn off it.', right: 'Turn it off.', why: 'With a separable phrasal verb, a pronoun goes between the verb and the particle.' },
      { wrong: 'I am looking the children after.', right: 'I am looking after the children.', why: 'look after is inseparable: the object comes after the particle.' },
      { wrong: 'She gave up to smoke.', right: 'She gave up smoking.', why: 'After give up, use -ing.' },
    ],
    related: ['gerund-infinitive'],
  },
  {
    id: 'indirect-questions',
    level: 'b1',
    title: 'Indirect questions: Could you tell me…?',
    titleAr: 'الأسئلة غير المباشرة',
    summary: 'The polite way to ask a stranger a question — and the word order that changes with it.',
    explain: [
      'A direct question can sound abrupt to a stranger: Where is the station? A polite opener softens it: Could you tell me where the station is? Do you know when the bank opens?',
      'The word order changes. After the opener, the question becomes a normal statement — subject first, then verb. "Where is the station?" becomes "…where the station is". The do, does or did of the direct question disappears: "When does the bank open?" becomes "…when the bank opens".',
      'For a yes/no question, add if or whether: "Is the museum open?" becomes "Do you know if the museum is open?"',
      'The question mark depends on the opener. "Could you tell me…?" is itself a question, so it ends with a question mark. "I wonder where she is." is a statement and ends with a full stop.',
    ],
    tables: [
      {
        head: ['direct', 'indirect'],
        rows: [
          ['Where is the library?', 'Could you tell me where the library is?'],
          ['What time does the film start?', 'Do you know what time the film starts?'],
          ['Did she call?', 'Do you know if she called?'],
          ['How much is this?', 'Can you tell me how much this is?'],
        ],
      },
    ],
    examples: [
      { en: 'Could you tell me where the registration office is?', ar: 'هل يمكنك أن تخبرني أين مكتب التسجيل؟' },
      { en: 'Do you know if the library is open on Friday?', ar: 'هل تعرف إن كانت المكتبة مفتوحة يوم الجمعة؟' },
      { en: 'I was wondering whether you could help me.', ar: 'كنت أتساءل إن كان بإمكانك مساعدتي.', note: 'Very polite: the past tense softens it further.' },
      { en: 'Can you tell me how long the course lasts?', ar: 'هل يمكنك أن تخبرني كم تستغرق الدورة؟' },
    ],
    mistakes: [
      { wrong: 'Could you tell me where is the station?', right: 'Could you tell me where the station is?', why: 'After the opener, use statement word order: subject before verb.' },
      { wrong: 'Do you know what time does the shop open?', right: 'Do you know what time the shop opens?', why: 'The helper does disappears, and the verb takes -s instead.' },
      { wrong: 'Can you tell me does the bus stop here?', right: 'Can you tell me if the bus stops here?', why: 'A yes/no question needs if or whether.' },
    ],
    related: ['questions', 'reported-speech'],
  },
  {
    id: 'british-american',
    level: 'b1',
    title: 'British and American English',
    titleAr: 'الإنجليزية البريطانية والأمريكية',
    summary: 'Where the two main varieties differ in spelling, words and grammar — and why both are correct.',
    explain: [
      'British and American English are one language. Speakers of each understand the other without effort; the differences are small, regular and worth knowing so that neither surprises you. This course uses British spelling and notes the American form where it differs.',
      'Spelling: British colour, favourite, centre, organise, travelled; American color, favorite, center, organize, traveled. Choose one system and keep to it within a piece of writing — mixing them looks careless.',
      'Vocabulary: a small set of everyday words differ — flat and apartment, lift and elevator, holiday and vacation, autumn and fall, queue and line, mobile and cell phone, rubbish and trash, petrol and gas.',
      'Grammar: the differences are few. British English uses the present perfect more ("I\'ve just eaten", where Americans often say "I just ate"). British says "at the weekend", American "on the weekend". British has "have got" where American prefers "have", and the past participle of get is got in Britain and often gotten in the US.',
    ],
    tables: [
      {
        head: ['', 'British', 'American'],
        rows: [
          ['spelling', 'colour, centre, organise', 'color, center, organize'],
          ['spelling', 'travelled, cancelled', 'traveled, canceled'],
          ['words', 'flat, lift, holiday', 'apartment, elevator, vacation'],
          ['words', 'autumn, queue, rubbish', 'fall, line, trash'],
          ['grammar', 'at the weekend', 'on the weekend'],
          ['grammar', "I've just had lunch.", 'I just had lunch.'],
        ],
        caption: 'Both columns are correct English.',
      },
    ],
    examples: [
      { en: "We're going on holiday in August.", ar: 'سنذهب في عطلة في آب.', note: "American: We're going on vacation in August." },
      { en: 'Our flat is on the third floor.', ar: 'شقّتنا في الطابق الثالث.', note: 'The British ground floor is the American first floor, so floor numbers differ by one.' },
      { en: 'Has she got a car?', ar: 'هل لديها سيارة؟', note: 'American: Does she have a car?' },
      { en: 'Please wait in the queue.', ar: 'انتظر في الطابور من فضلك.', note: 'American: Please wait in line.' },
    ],
    mistakes: [
      { wrong: 'My favourite color is gray.', right: 'My favourite colour is grey. / My favorite color is gray.', why: 'Each spelling system is correct; mixing them in one sentence is not.' },
      { wrong: "I've just ate.", right: "I've just eaten. (British) / I just ate. (American)", why: 'Both varieties are fine; a blend of the two — have with a past simple — is wrong in both.' },
    ],
    related: ['have-got', 'present-perfect'],
  },
  {
    id: 'so-such',
    level: 'b1',
    title: 'so and such',
    titleAr: 'so و such للتوكيد',
    summary: 'Two ways to say "very", each with its own grammar — and how to add the result.',
    explain: [
      'Both make a description stronger. So goes before an adjective or an adverb on its own: so cold, so quickly. Such goes before a noun phrase — an adjective with its noun: such a cold day, such good food.',
      'With a singular countable noun, such needs a: such a nice man. With plurals and uncountable nouns there is no a: such nice people, such bad weather.',
      'Add that and a result: It was so hot that we stayed inside. It was such a hot day that we stayed inside. In speech that is often dropped: It was so hot we stayed inside.',
    ],
    tables: [
      {
        head: ['', 'pattern', 'example'],
        rows: [
          ['so', 'so + adjective', 'The film was so long.'],
          ['so', 'so + adverb', 'She speaks so fast.'],
          ['such', 'such a + adjective + singular noun', 'It was such a long film.'],
          ['such', 'such + adjective + plural or uncountable noun', 'They are such kind people.'],
        ],
      },
    ],
    examples: [
      { en: 'The exam was so difficult that nobody finished it.', ar: 'كان الامتحان صعبًا إلى درجة أن أحدًا لم ينهِه.' },
      { en: 'It was such a beautiful day that we went to the mountains.', ar: 'كان يومًا جميلًا إلى درجة أننا ذهبنا إلى الجبال.' },
      { en: 'Thank you — you have been so helpful.', ar: 'شكرًا لك، لقد ساعدتني كثيرًا.' },
      { en: 'They have such a big family!', ar: 'عائلتهم كبيرة جدًا!' },
    ],
    mistakes: [
      { wrong: 'It was so a nice day.', right: 'It was such a nice day. / The day was so nice.', why: 'Before a noun phrase use such; so takes the adjective alone.' },
      { wrong: 'They are such a kind people.', right: 'They are such kind people.', why: 'No a with a plural noun.' },
      { wrong: 'It was such hot that we stayed in.', right: 'It was so hot that we stayed in.', why: 'Hot has no noun after it, so it takes so.' },
    ],
    related: ['adverbs', 'too-enough'],
  },

  /* ------------------------------------------------------------------ B2 -- */
  {
    id: 'mixed-conditionals',
    level: 'b2',
    title: 'Mixed conditionals',
    titleAr: 'الجمل الشرطية المختلطة',
    summary: 'When the condition is in the past and the result is now — or the other way round.',
    explain: [
      'The second and third conditionals each keep to one time: the second is about now or the future, the third about the past. Real situations often cross the line: a past event changes the present, or a permanent fact explains something that happened.',
      'Past condition, present result: if + past perfect, would + base form. "If I had studied medicine, I would be a doctor now." The studying did not happen; the result — not being a doctor — is true today.',
      'Present condition, past result: if + past simple, would have + past participle. "If I spoke Turkish, I would have understood the announcement." Not speaking Turkish is a permanent fact; the announcement was yesterday.',
      'Time words — now, today, yesterday, last year — make the timing visible, and they are a good sign that a mixed conditional is the right choice.',
    ],
    tables: [
      {
        head: ['condition', 'result', 'example'],
        rows: [
          ['past (had + participle)', 'present (would + base)', 'If she had taken the job, she would live in Dubai now.'],
          ['present (past simple)', 'past (would have + participle)', "If I weren't so busy, I would have come to the wedding."],
        ],
      },
    ],
    examples: [
      { en: 'If I had saved my work, I would not be so stressed now.', ar: 'لو أنني حفظت عملي، لما كنت متوترًا هكذا الآن.' },
      { en: 'If we had left earlier, we would be at the airport by now.', ar: 'لو غادرنا أبكر، لكنّا في المطار الآن.' },
      { en: 'If he were more careful, he would not have clicked that link.', ar: 'لو كان أكثر حذرًا، لما نقر على ذلك الرابط.', note: 'Being careless is a lasting trait; the click was one past event.' },
      { en: "If I didn't trust you, I wouldn't have told you.", ar: 'لو لم أكن أثق بك، لما أخبرتك.' },
    ],
    mistakes: [
      { wrong: 'If I studied harder last year, I would have a better job now.', right: 'If I had studied harder last year, I would have a better job now.', why: 'last year is past, so the condition needs the past perfect.' },
      { wrong: 'If I had known Turkish, I would have understand.', right: 'If I had known Turkish, I would have understood.', why: 'After would have, use the past participle.' },
      { wrong: 'If I would have left earlier, I would be there now.', right: 'If I had left earlier, I would be there now.', why: 'would never goes in the if-clause.' },
    ],
    related: ['second-conditional', 'third-conditional'],
  },
  {
    id: 'word-formation',
    level: 'b2',
    title: 'Word formation: prefixes and suffixes',
    titleAr: 'اشتقاق الكلمات: السوابق واللواحق',
    summary: 'Build a noun, an adjective or an opposite from a word you already know.',
    explain: [
      'English builds families of words from one root, much as Arabic builds them from a three-letter root — but English does it by adding pieces to the front and the back. Know the pieces and one word becomes four: employ, employer, employee, unemployment.',
      'Suffixes usually change the word class. -tion, -ment, -ness and -ity make nouns: inform → information, agree → agreement, kind → kindness, secure → security. -able, -ful, -less, -al and -ive make adjectives: rely → reliable, use → useful and useless, nation → national, create → creative. -ise and -en make verbs: modern → modernise, wide → widen. -ly makes adverbs.',
      'Prefixes change the meaning but not the word class. un-, in-, im-, il-, ir- and dis- make opposites: unhappy, incorrect, impossible, illegal, irregular, disagree. re- means again (rewrite), mis- means wrongly (misunderstand), over- means too much (overwork), pre- means before (preview).',
      'Stress often moves as the word grows: PHOtograph, phoTOgrapher, photoGRAPHic. When you learn a new form, check where the stress falls.',
    ],
    tables: [
      {
        head: ['suffix', 'makes', 'examples'],
        rows: [
          ['-tion / -sion', 'a noun', 'inform → information, decide → decision'],
          ['-ment', 'a noun', 'develop → development'],
          ['-ness', 'a noun', 'aware → awareness'],
          ['-ity', 'a noun', 'secure → security'],
          ['-able / -ible', 'an adjective', 'rely → reliable, access → accessible'],
          ['-ful / -less', 'an adjective', 'use → useful, useless'],
          ['-ise / -ize', 'a verb', 'priority → prioritise'],
          ['-er / -ee', 'a person', 'employ → employer, employee'],
        ],
      },
      {
        head: ['prefix', 'meaning', 'examples'],
        rows: [
          ['un- / in- / im- / dis-', 'not, the opposite', 'unsafe, incorrect, impossible, dislike'],
          ['re-', 'again', 'restart, rewrite'],
          ['mis-', 'wrongly', 'misread, misunderstand'],
          ['over- / under-', 'too much / too little', 'overestimate, underpaid'],
        ],
      },
    ],
    examples: [
      { en: 'The program is unreliable — it crashes every day.', ar: 'البرنامج غير موثوق، فهو يتعطّل كل يوم.' },
      { en: 'Encryption improves the security of your data.', ar: 'يحسّن التشفير أمن بياناتك.' },
      { en: 'I misunderstood the instructions.', ar: 'أسأت فهم التعليمات.' },
      { en: 'The developers need to rewrite this function.', ar: 'على المطوّرين إعادة كتابة هذه الدالّة.' },
    ],
    mistakes: [
      { wrong: 'It is unpossible to finish today.', right: 'It is impossible to finish today.', why: 'Before p, b and m the opposite prefix is im-.' },
      { wrong: 'His explain was very clear.', right: 'His explanation was very clear.', why: 'After his you need a noun; explain is a verb.' },
      { wrong: 'This app is very use.', right: 'This app is very useful.', why: 'After very you need an adjective: use + -ful.' },
    ],
    related: ['participle-adjectives', 'compounds'],
  },

  /* ------------------------------------------------------------------ C1 -- */
  {
    id: 'citing-sources',
    level: 'c1',
    title: 'Citing sources in academic writing',
    titleAr: 'الاستشهاد بالمصادر في الكتابة الأكاديمية',
    summary: 'How to bring other writers into your text — quoting, paraphrasing, and the tense that goes with each.',
    explain: [
      'Academic writing is a conversation with other writers, and every idea that is not yours needs a source. There are two ways to bring one in. A quotation copies the exact words, in quotation marks, with a page number. A paraphrase restates the idea in your own words and your own sentence structure — and still carries a citation. Most of a good literature review is paraphrase; quotation is kept for wording that matters.',
      'A citation can put the author in the sentence or in brackets. "Ahmed (2021) argues that…" makes the author the subject and focuses on who said it. "Water use rose by a third (Ahmed, 2021)." keeps the focus on the finding. Both are correct, and good writers vary them.',
      'Tense carries meaning. The present simple presents an idea as still current: Ahmed argues that… . The past simple reports one specific study: Ahmed found that… . The present perfect summarises a body of work: Several studies have examined… .',
      'The reporting verb shows your stance. argue, claim and suggest keep a distance; show, demonstrate and establish accept the finding as true. Choose deliberately: "Ahmed shows that…" commits you to the claim.',
    ],
    tables: [
      {
        head: ['purpose', 'tense', 'example'],
        rows: [
          ["an author's current position", 'present simple', 'Ahmed (2021) argues that farming is the main cause.'],
          ['one specific past study', 'past simple', 'Ahmed (2021) found that water use rose by a third.'],
          ['a body of research', 'present perfect', 'Several studies have examined drought and migration.'],
        ],
        caption: 'The authors and dates in these examples are invented to show the pattern.',
      },
      {
        head: ['keeps a distance', 'accepts the claim'],
        rows: [
          ['argue, claim, suggest, propose', 'show, demonstrate, establish, confirm'],
          ['according to X', 'as X shows'],
        ],
        caption: 'Choosing the verb is choosing whether you agree.',
      },
    ],
    examples: [
      { en: 'According to Hassan (2020), the region lost a fifth of its farmland.', ar: 'وفقًا لحسن (2020)، فقدت المنطقة خُمس أراضيها الزراعية.' },
      { en: 'Several studies have examined how drought affects migration.', ar: 'تناولت دراسات عدّة كيفية تأثير الجفاف في الهجرة.' },
      { en: 'Rahman (2019) found that attendance fell after fees were introduced.', ar: 'وجد رحمن (2019) أن نسبة الحضور انخفضت بعد فرض الرسوم.', note: 'Past simple: one specific study and its result.' },
      { en: 'This view has been challenged (Karim, 2022).', ar: 'تعرّض هذا الرأي للنقد (كريم، 2022).' },
    ],
    mistakes: [
      { wrong: 'Ahmed (2021) says in his book that water is important.', right: 'Ahmed (2021) argues that water scarcity is the main threat to farming.', why: '"Says" is too informal for academic writing, and a claim that vague is not worth citing.' },
      { wrong: 'According to Ahmed (2021), he argues that farming is the cause.', right: 'According to Ahmed (2021), farming is the cause.', why: '"According to" already names the source; adding "he argues" says it twice.' },
      { wrong: 'Water use rose by a third in ten years. (taken from Ahmed, with no citation)', right: 'Water use rose by a third in ten years (Ahmed, 2021).', why: 'Every borrowed idea needs a citation, even when the wording is your own.' },
    ],
    related: ['reporting-verbs', 'hedging'],
  },

  /* ----------------------------------------------------------------- C1+ -- */
  {
    id: 'presentation-language',
    level: 'c1plus',
    title: 'Signposting a talk',
    titleAr: 'لغة العروض التقديمية',
    summary: 'The phrases that let an audience follow a spoken argument it cannot reread.',
    explain: [
      'A reader can look back; a listener cannot. That is why a good talk says what it is doing far more often than a good essay does. Signposts — the phrases that announce structure — are not filler in speech. They are the headings the audience cannot see.',
      'A talk needs signposts at four points: the opening (what you will cover), each move (where you are going next), the examples (what this one shows) and the close (what to remember). Keep them short and plain. "Let me turn to the cost" works far better than "I would now like to proceed to a consideration of the financial implications".',
      'Questions need their own language. Thank the person, check you have understood, and answer the question that was asked: "That\'s a fair point — if I understand you, you\'re asking whether…". If you do not know, say so and offer a next step: "I don\'t have that figure with me, but I\'ll send it to you."',
    ],
    tables: [
      {
        head: ['moment', 'phrases'],
        rows: [
          ['opening', "Today I'd like to talk about… / I'll cover three things."],
          ['moving on', 'Let me turn to… / That brings me to my second point.'],
          ['giving an example', 'To give you an example… / Take the case of…'],
          ['summing up', 'To sum up… / The key point to take away is…'],
          ['questions', "That's a fair question. / I'm not sure, but I'll find out."],
        ],
      },
    ],
    examples: [
      { en: "I'll cover three things: the problem, our solution and the cost.", ar: 'سأتناول ثلاثة أمور: المشكلة، وحلّنا، والتكلفة.' },
      { en: 'That brings me to my second point.', ar: 'وهذا يقودني إلى نقطتي الثانية.' },
      { en: 'To give you an example, last year we lost four clients in one month.', ar: 'لأعطيكم مثالًا، خسرنا العام الماضي أربعة عملاء في شهر واحد.' },
      { en: 'The key point to take away is that delay costs more than repair.', ar: 'النقطة الأساسية التي ينبغي تذكّرها هي أن التأخير يكلّف أكثر من الإصلاح.' },
      { en: "That's a fair question — I don't have the figure with me, but I'll email it to you today.", ar: 'سؤال وجيه، ليس معي الرقم الآن، لكنني سأرسله إليك بالبريد الإلكتروني اليوم.' },
    ],
    mistakes: [
      { wrong: 'Now I will speak about the second point, which is about the cost, which is very important.', right: 'That brings me to the cost.', why: 'Signposts should be short; a long one buries the structure it is meant to show.' },
      { wrong: "Sorry, I don't know. (and nothing more)", right: "I don't know offhand, but I'll find out and get back to you.", why: 'Not knowing is fine; ending the answer there is not. Offer a next step.' },
    ],
    related: ['discourse-markers', 'spoken-fluency'],
  },
];
