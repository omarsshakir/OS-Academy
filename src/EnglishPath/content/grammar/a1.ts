import type { GrammarTopic } from '../types';

/**
 * A1 grammar: the frame everything else hangs on.
 *
 * Each topic states the rule, shows it in a table where a table helps, gives
 * examples a learner could say today, and names the mistake that is actually
 * made — most often a sentence that is correct word for word in Arabic and
 * wrong in English.
 */
export const A1_GRAMMAR: GrammarTopic[] = [
  {
    id: 'be-present',
    level: 'a1',
    title: 'The verb be: am, is, are',
    titleAr: 'فعل الكينونة',
    summary: 'English needs a verb in every sentence, even where Arabic needs none.',
    explain: [
      'Be links a subject to what it is: a name, a job, a place, an adjective. Arabic can say "الطقس جميل" with no verb at all; English cannot. Leave be out and the sentence is not just informal, it is broken.',
      'The short forms (I’m, he’s, they’re) are what people actually say. Use them in speech and in ordinary writing; keep the full forms for emphasis and formal documents.',
      'Negatives add not, and questions swap the subject and be. No helper verb is needed — be does the work itself.',
    ],
    tables: [
      {
        caption: 'Positive, negative, question',
        head: ['Subject', 'Positive', 'Negative', 'Question'],
        rows: [
          ['I', 'I am (I’m)', 'I am not (I’m not)', 'Am I?'],
          ['you / we / they', 'you are (you’re)', 'you are not (aren’t)', 'Are you?'],
          ['he / she / it', 'he is (he’s)', 'he is not (isn’t)', 'Is he?'],
        ],
      },
    ],
    examples: [
      { en: 'I am a student.', ar: 'أنا طالب.' },
      { en: 'She is at work.', ar: 'هي في العمل.' },
      { en: 'The shops are closed today.', ar: 'المتاجر مغلقة اليوم.' },
      { en: 'Are you from Erbil?', ar: 'هل أنت من أربيل؟' },
    ],
    mistakes: [
      { wrong: 'He teacher.', right: 'He is a teacher.', why: 'Arabic drops the verb; English keeps it, and adds the article too.' },
      { wrong: 'I am agree.', right: 'I agree.', why: 'Agree is a verb on its own — be does not go in front of it.' },
      { wrong: 'She is have a car.', right: 'She has a car.', why: 'Two main verbs cannot share a clause like this.' },
    ],
    related: ['articles', 'present-simple'],
  },
  {
    id: 'articles',
    level: 'a1',
    title: 'a, an and the',
    titleAr: 'أدوات التنكير والتعريف',
    summary: 'A/an introduces something new; the points at something both of you already know.',
    explain: [
      'Use a or an the first time you mention a countable thing: I saw a dog. After that, it is known, so it takes the: The dog was huge.',
      'The choice between a and an follows the sound, not the letter: an hour (the h is silent), a university (it starts with a "y" sound).',
      'Do not use a/an with uncountable nouns (water, money, information, advice, homework) or with plurals: some water, not "a water"; cars are expensive, not "the cars are expensive" when you mean cars in general.',
      'Arabic marks definiteness with ال on both the noun and its adjective. English marks it once, at the front: البيت الكبير → the big house.',
    ],
    tables: [
      {
        head: ['Situation', 'Article', 'Example'],
        rows: [
          ['First mention, countable', 'a / an', 'I bought a phone.'],
          ['Already known', 'the', 'The phone was cheap.'],
          ['Only one of it', 'the', 'the sun, the internet, the manager'],
          ['General, plural', '(none)', 'Books are expensive.'],
          ['General, uncountable', '(none)', 'Water is life.'],
        ],
      },
    ],
    examples: [
      { en: 'There is a café on the corner. The café opens at seven.', note: 'New, then known.' },
      { en: 'She is an engineer.', note: 'Jobs take a/an in English.' },
      { en: 'I need advice, not "an advice".' },
    ],
    mistakes: [
      { wrong: 'I am student.', right: 'I am a student.', why: 'Singular countable nouns need an article.' },
      { wrong: 'The life is short.', right: 'Life is short.', why: 'General ideas take no article.' },
      { wrong: 'I have a homework.', right: 'I have homework.', why: 'Homework is uncountable.' },
    ],
    related: ['plurals', 'be-present'],
  },
  {
    id: 'plurals',
    level: 'a1',
    title: 'Plural nouns',
    titleAr: 'الجمع',
    summary: 'Most plurals add -s; the exceptions are few, common, and worth learning by heart.',
    explain: [
      'Add -s to most nouns. Add -es after s, sh, ch, x and o: buses, dishes, watches, boxes, potatoes. A consonant + y becomes -ies: city → cities. Words ending in -f or -fe often become -ves: knife → knives.',
      'A small group changes completely: man → men, woman → women, child → children, foot → feet, tooth → teeth, person → people. These are the ones you will use every day.',
      'English has no dual form. Arabic’s المثنى has no equivalent: two books, not a special ending.',
      'The plural -s is pronounced three ways: /s/ after voiceless sounds (books), /z/ after voiced ones (dogs), and /ɪz/ after s, z, sh, ch, ge (buses, watches).',
    ],
    examples: [
      { en: 'one box → two boxes' },
      { en: 'one country → three countries' },
      { en: 'There are two children in the garden.' },
    ],
    mistakes: [
      { wrong: 'two childs', right: 'two children', why: 'Irregular plural.' },
      { wrong: 'many informations', right: 'a lot of information', why: 'Information is uncountable in English.' },
      { wrong: 'a peoples', right: 'a person / some people', why: 'People is already the plural of person.' },
    ],
    related: ['articles', 'there-is'],
  },
  {
    id: 'present-simple',
    level: 'a1',
    title: 'Present simple',
    titleAr: 'المضارع البسيط',
    summary: 'For habits, routines, timetables and facts that are generally true.',
    explain: [
      'Use the base verb for I, you, we and they. For he, she and it, add -s: she works, he goes, it costs. That single -s is the most forgotten letter in English.',
      'Negatives and questions use do or does, and the main verb goes back to its base form: she does not work (not "does not works").',
      'Frequency words sit before the main verb but after be: I usually walk. I am usually late.',
    ],
    tables: [
      {
        head: ['', 'Positive', 'Negative', 'Question'],
        rows: [
          ['I / you / we / they', 'work', 'do not (don’t) work', 'Do you work?'],
          ['he / she / it', 'works', 'does not (doesn’t) work', 'Does he work?'],
        ],
      },
    ],
    examples: [
      { en: 'I start work at eight.', ar: 'أبدأ العمل الساعة الثامنة.' },
      { en: 'He does not eat meat.', ar: 'هو لا يأكل اللحم.' },
      { en: 'Does the bus stop here?', ar: 'هل تتوقف الحافلة هنا؟' },
      { en: 'Water boils at 100 degrees.', note: 'A fact, so present simple.' },
    ],
    mistakes: [
      { wrong: 'She work in a bank.', right: 'She works in a bank.', why: 'Third person singular needs -s.' },
      { wrong: 'Does she works here?', right: 'Does she work here?', why: 'Does already carries the -s.' },
      { wrong: 'I no like tea.', right: 'I do not like tea.', why: 'Negatives need do/does + not.' },
    ],
    related: ['questions', 'present-continuous'],
  },
  {
    id: 'questions',
    level: 'a1',
    title: 'Asking questions',
    titleAr: 'صياغة الأسئلة',
    summary: 'English changes the word order to ask; it does not just change the tone.',
    explain: [
      'Yes/no questions put the helper first: Do you live here? Is she ready? Can he swim?',
      'Wh- questions put the question word first, then the same helper order: Where do you live? What is she doing?',
      'When the question word is the subject, nothing is inverted and no do is used: Who wants tea? — not "Who does want tea?"',
      'Arabic can ask by intonation alone ("أنت جاهز؟"). English needs the word order. A statement with a rising tone reads as surprise, not a question.',
    ],
    tables: [
      {
        head: ['Type', 'Pattern', 'Example'],
        rows: [
          ['Yes/no with be', 'be + subject', 'Are you ready?'],
          ['Yes/no with do', 'do/does + subject + verb', 'Does she drive?'],
          ['Wh- question', 'wh- + helper + subject + verb', 'Where does he work?'],
          ['Subject question', 'wh- + verb', 'Who lives here?'],
        ],
      },
    ],
    examples: [
      { en: 'What time does the train leave?' },
      { en: 'Why are you laughing?' },
      { en: 'How much is this?' },
    ],
    mistakes: [
      { wrong: 'You are from where?', right: 'Where are you from?', why: 'The question word comes first.' },
      { wrong: 'Where you live?', right: 'Where do you live?', why: 'The helper do is missing.' },
      { wrong: 'What means this word?', right: 'What does this word mean?', why: 'English inverts with do, and mean stays in the base form.' },
    ],
    related: ['present-simple', 'be-present'],
  },
  {
    id: 'possessives',
    level: 'a1',
    title: 'Possession: my, your, and ’s',
    titleAr: 'الملكية',
    summary: 'Two ways to say whose: a possessive adjective, or an apostrophe + s.',
    explain: [
      'Possessive adjectives come before the noun and never change with number: my book, my books.',
      'For people, add ’s: Omar’s car, my sister’s house. For plural nouns already ending in -s, add only the apostrophe: the students’ room.',
      'For things, English usually prefers "of" or a compound: the door of the car / the car door, rather than "the car’s door".',
      'Its (possessive) has no apostrophe. It’s means it is. This is the most common spelling mistake in English, including among native speakers.',
    ],
    tables: [
      {
        head: ['Subject', 'Possessive adjective', 'Possessive pronoun'],
        rows: [
          ['I', 'my', 'mine'],
          ['you', 'your', 'yours'],
          ['he / she / it', 'his / her / its', 'his / hers / —'],
          ['we / they', 'our / their', 'ours / theirs'],
        ],
      },
    ],
    examples: [
      { en: 'This is my brother’s flat.' },
      { en: 'Is this bag yours?' },
      { en: 'The company changed its name.', note: 'No apostrophe in its.' },
    ],
    mistakes: [
      { wrong: 'The book of Ahmed', right: 'Ahmed’s book', why: 'People take ’s; of sounds heavy and foreign here.' },
      { wrong: 'He is my friend brother.', right: 'He is my friend’s brother.', why: 'The ’s is doing the work of Arabic’s إضافة.' },
    ],
    related: ['articles'],
  },
  {
    id: 'there-is',
    level: 'a1',
    title: 'There is / there are',
    titleAr: 'يوجد / توجد',
    summary: 'To say that something exists or is present somewhere.',
    explain: [
      'There is + singular or uncountable; there are + plural. The word there carries no meaning of place here — it is a grammatical subject, the way هناك works in Arabic.',
      'In speech, there’s is used for both, but in writing keep there are with plurals.',
      'Do not confuse it with have: There is a problem (it exists) vs I have a problem (it is mine).',
    ],
    examples: [
      { en: 'There is a bank near the station.', ar: 'يوجد مصرف قرب المحطة.' },
      { en: 'There are three rooms in the flat.' },
      { en: 'Is there any milk?' },
      { en: 'There were a lot of people at the market.', note: 'Past: there was / there were.' },
    ],
    mistakes: [
      { wrong: 'It has a bank near here.', right: 'There is a bank near here.', why: 'Some languages use "have" for existence; English uses there is.' },
      { wrong: 'There is three rooms.', right: 'There are three rooms.', why: 'Plural noun needs are.' },
    ],
    related: ['plurals', 'prepositions-place'],
  },
  {
    id: 'prepositions-place',
    level: 'a1',
    title: 'in, on, at for place',
    titleAr: 'حروف الجر للمكان',
    summary: 'in a space, on a surface, at a point.',
    explain: [
      'In: inside something with borders — in a room, in a bag, in Istanbul, in the water.',
      'On: touching a surface or a line — on the table, on the wall, on the second floor, on the bus, on the left.',
      'At: a point, an address, or an activity — at the door, at 14 King Street, at work, at home, at the station.',
      'These do not map onto Arabic في / على one for one, so learn them with the noun: at home, in bed, on the train.',
    ],
    tables: [
      {
        head: ['in', 'on', 'at'],
        rows: [
          ['in a box', 'on the table', 'at the bus stop'],
          ['in Baghdad', 'on the wall', 'at the airport'],
          ['in the car', 'on the bus', 'at home'],
          ['in the newspaper', 'on the first floor', 'at work'],
        ],
      },
    ],
    examples: [
      { en: 'Your keys are on the table, not in the drawer.' },
      { en: 'I will meet you at the station.' },
      { en: 'She lives in a small village.' },
    ],
    mistakes: [
      { wrong: 'I am in home.', right: 'I am at home.', why: 'Home takes at for the place, and no article.' },
      { wrong: 'in the bus', right: 'on the bus', why: 'Public transport you can walk in takes on.' },
    ],
    related: ['prepositions-time'],
  },
  {
    id: 'prepositions-time',
    level: 'a1',
    title: 'in, on, at for time',
    titleAr: 'حروف الجر للزمن',
    summary: 'at a clock time, on a day, in a month, season or year.',
    explain: [
      'At: exact times and a few fixed phrases — at six o’clock, at night, at the weekend (UK), at Christmas.',
      'On: days and dates — on Monday, on 5 June, on my birthday, on Friday morning.',
      'In: longer periods — in the morning, in July, in winter, in 2026, in two hours.',
      'No preposition at all with this, next, last, every: I saw him last week. See you next Monday.',
    ],
    examples: [
      { en: 'The meeting is at ten on Tuesday.' },
      { en: 'It gets cold in December.' },
      { en: 'I will call you in an hour.' },
      { en: 'We travelled last summer.', note: 'No preposition with last.' },
    ],
    mistakes: [
      { wrong: 'in Monday', right: 'on Monday', why: 'Days take on.' },
      { wrong: 'in the last week', right: 'last week', why: 'Last, next, this and every take no preposition.' },
    ],
    related: ['prepositions-place'],
  },
  {
    id: 'can-ability',
    level: 'a1',
    title: 'can and cannot',
    titleAr: 'القدرة والإذن',
    summary: 'Ability, permission and requests — with no -s, no do, and no to.',
    explain: [
      'Can is a modal verb: the verb after it is always the bare base form, and it never takes -s. He can swim, not "he cans swim" or "he can to swim".',
      'Questions invert: Can you help me? Negatives: cannot / can’t.',
      'Can covers ability (I can drive), permission (Can I sit here?) and requests (Can you pass the salt?). Could is the politer version of the last two.',
    ],
    examples: [
      { en: 'I can speak three languages.' },
      { en: 'She cannot come today.' },
      { en: 'Can I ask a question?' },
      { en: 'Could you say that again, please?', note: 'More polite than "can".' },
    ],
    mistakes: [
      { wrong: 'I can to drive.', right: 'I can drive.', why: 'No to after a modal.' },
      { wrong: 'He cans play.', right: 'He can play.', why: 'Modals never take -s.' },
    ],
    related: ['questions'],
  },
  {
    id: 'present-continuous',
    level: 'a1',
    title: 'Present continuous',
    titleAr: 'المضارع المستمر',
    summary: 'For what is happening now, or around now.',
    explain: [
      'Form: be + verb-ing. I am working, she is reading, they are waiting.',
      'Use it for actions in progress at this moment (I am cooking), for temporary situations (I am staying with my cousin this week), and for arrangements in the near future (We are meeting at seven).',
      'Some verbs describe states, not actions, and are not normally used in the continuous: know, want, need, like, love, believe, understand, belong. Say I know, not "I am knowing".',
    ],
    tables: [
      {
        head: ['Present simple', 'Present continuous'],
        rows: [
          ['I work in a bank. (every day)', 'I am working late tonight. (now)'],
          ['She speaks English.', 'She is speaking to her manager.'],
          ['It rains a lot here.', 'Look — it is raining.'],
        ],
      },
    ],
    examples: [
      { en: 'The children are sleeping.', ar: 'الأطفال نائمون الآن.' },
      { en: 'What are you doing?' },
      { en: 'We are having dinner with friends on Friday.', note: 'A fixed arrangement.' },
    ],
    mistakes: [
      { wrong: 'I am wanting a coffee.', right: 'I want a coffee.', why: 'Want is a state verb.' },
      { wrong: 'She working now.', right: 'She is working now.', why: 'The be is not optional.' },
    ],
    related: ['present-simple'],
  },
  {
    id: 'imperatives',
    level: 'a1',
    title: 'Instructions and requests',
    titleAr: 'الأمر والطلب',
    summary: 'The base verb alone gives an instruction; please and could soften it.',
    explain: [
      'The imperative is just the verb: Sit down. Open your books. Turn left. The negative adds do not / don’t: Do not worry.',
      'On its own an imperative can sound blunt in English — much blunter than in Arabic. Soften it with please, or turn it into a question: Could you open the window?',
      'Let us (let’s) makes a suggestion that includes you: Let’s take a taxi.',
    ],
    examples: [
      { en: 'Please sit down.' },
      { en: 'Do not touch that — it is hot.' },
      { en: 'Let us start.', note: 'Normally written let’s.' },
      { en: 'Could you speak more slowly, please?', note: 'The polite version of "Speak slowly".' },
    ],
    related: ['can-ability'],
  },
];
