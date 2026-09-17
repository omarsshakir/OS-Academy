import { dialogue, examples, fill, grammarBlock, lesson, listen, match, mcq, order, speak, text, tip, translate, wordsBlock } from '../helpers';

/**
 * A1 lessons. Six of them, each one sitting: read, look, try, speak.
 *
 * A lesson teaches one grammar point and the words that point needs, then
 * asks the learner to produce something — not only to recognise it. The last
 * exercise in every lesson is spoken, because a beginner who never says a
 * sentence out loud never learns to say one.
 */
export const A1_LESSONS = [
  lesson({
    id: 'a1-01',
    level: 'a1',
    order: 1,
    title: 'Hello — saying who you are',
    titleAr: 'التعريف بالنفس',
    goal: 'Greet someone, give your name, and say where you are from.',
    minutes: 12,
    blocks: [
      text(
        'The first thing English asks of you',
        'English will not let you leave out the verb. In Arabic "أنا عمر" is a complete sentence with no verb at all. In English you must put one in: I am Omar.',
        'That verb is be, and it changes with the person: I am, you are, he is. It is the most common verb in the language, and for the next few minutes it is the only one you need.',
      ),
      grammarBlock('be-present'),
      wordsBlock('Words for meeting someone', ['hello', 'goodbye', 'name', 'please', 'thank-you', 'excuse-me', 'friend', 'student', 'teacher', 'person']),
      dialogue('At a language school', [
        { who: 'Sara', en: 'Hello. My name is Sara. What is your name?', ar: 'مرحبًا. اسمي سارة. ما اسمك؟' },
        { who: 'Omar', en: 'Hi, I am Omar. Nice to meet you.', ar: 'أهلًا، أنا عمر. سعيد بلقائك.' },
        { who: 'Sara', en: 'Where are you from?', ar: 'من أين أنت؟' },
        { who: 'Omar', en: 'I am from Erbil. And you?', ar: 'أنا من أربيل. وأنت؟' },
        { who: 'Sara', en: 'I am from Istanbul. Are you a student here?', ar: 'أنا من إسطنبول. هل أنت طالب هنا؟' },
        { who: 'Omar', en: 'Yes, I am. I am in the evening class.', ar: 'نعم. أنا في الصف المسائي.' },
      ]),
      tip('"Nice to meet you" is said once, when you first meet. The next time you see the person, say "Nice to see you again."'),
    ],
    exercises: [
      mcq('___ from Turkey.', ['I am', 'I is', 'I are', 'Am I'], 0, 'I always takes am.'),
      mcq('___ your name?', ['What is', 'What are', 'What be', 'How is'], 0, 'Name is singular, so is.'),
      fill('She ___ a teacher at my school.', ['is', "'s"], 'he / she / it → is'),
      fill('They ___ from Baghdad.', ['are', "'re"]),
      order('Put the words in order.', 'Where are you from ?'),
      translate('أنا لست طالبًا.', ['I am not a student.', "I'm not a student."]),
      listen('My name is Sara and I am from Istanbul.'),
      speak('Hello. My name is Omar. I am from Erbil.', 'həˈləʊ | maɪ neɪm ɪz ˈəʊ.mɑː'),
    ],
  }),

  lesson({
    id: 'a1-02',
    level: 'a1',
    order: 2,
    title: 'Family and people',
    titleAr: 'العائلة والأشخاص',
    goal: 'Describe your family and say whose something is.',
    minutes: 14,
    blocks: [
      text(
        'Whose is it?',
        'Arabic builds possession by putting two nouns together: بيت أحمد. English puts an apostrophe and an s on the owner: Ahmed’s house. The owner comes first, and the thing owned comes second — the same order, with a small mark added.',
      ),
      grammarBlock('possessives'),
      grammarBlock('plurals'),
      wordsBlock('The family', ['family', 'mother', 'father', 'sister', 'brother', 'son', 'daughter', 'wife', 'husband', 'baby', 'parents', 'grandmother', 'grandfather', 'married', 'child', 'people']),
      examples('Talking about your family', [
        { en: 'I have one sister and two brothers.', ar: 'لدي أخت واحدة وأخوان.' },
        { en: 'My brother’s wife is a doctor.', ar: 'زوجة أخي طبيبة.' },
        { en: 'Their children are at school.', ar: 'أطفالهم في المدرسة.' },
        { en: 'My parents live in another city.', ar: 'والداي يعيشان في مدينة أخرى.' },
      ]),
      tip('English has no dual. Two brothers, two hands, two days — the plural covers it.'),
    ],
    exercises: [
      mcq('This is my ___ car.', ['father’s', 'father', 'fathers', 'of father'], 0),
      mcq('I have three ___.', ['children', 'childs', 'childrens', 'child'], 0, 'Child → children.'),
      fill('That bag is ___ (I).', ['mine'], 'A possessive pronoun stands alone.'),
      fill('My sister ___ two sons.', ['has'], 'he / she / it → has'),
      match('Match the singular and the plural.', [['man', 'men'], ['woman', 'women'], ['foot', 'feet'], ['person', 'people']]),
      order('Put the words in order.', 'My brother is married .'),
      translate('عائلتي كبيرة.', ['My family is big.', 'My family is large.']),
      speak('My mother is a teacher and my father works in a hospital.'),
    ],
  }),

  lesson({
    id: 'a1-03',
    level: 'a1',
    order: 3,
    title: 'Home: what is where',
    titleAr: 'البيت وما فيه',
    goal: 'Say what there is in a place and where things are.',
    minutes: 14,
    blocks: [
      text(
        'Saying that something exists',
        'To say that something is present somewhere, English starts the sentence with there: There is a bank near here. The word there is not pointing at a place — it is holding the subject position, the way هناك does.',
      ),
      grammarBlock('there-is'),
      grammarBlock('prepositions-place'),
      wordsBlock('Around the house', ['house', 'flat', 'room', 'kitchen', 'bathroom', 'bedroom', 'door', 'window', 'table', 'chair', 'bed', 'key', 'garden', 'floor', 'wall', 'light']),
      examples('Where things are', [
        { en: 'The keys are on the table.', ar: 'المفاتيح على الطاولة.' },
        { en: 'There is a small garden behind the house.' },
        { en: 'My phone is in my bag.' },
        { en: 'We live on the third floor.', note: 'Floors take on.' },
      ]),
      tip('At home, in bed, at work, on the bus — learn the preposition together with the noun, as one piece.'),
    ],
    exercises: [
      mcq('___ three rooms in the flat.', ['There are', 'There is', 'It has', 'They are'], 0),
      mcq('Your book is ___ the table.', ['on', 'in', 'at', 'to'], 0),
      fill('I am ___ home this evening.', ['at'], 'Home takes one particular preposition.'),
      fill('___ there any milk in the fridge?', ['Is'], 'Milk is uncountable.'),
      order('Put the words in order.', 'There is a bank near the station .'),
      translate('يوجد نافذتان في الغرفة.', ['There are two windows in the room.']),
      listen('There is a key on the table next to the door.'),
      speak('There is a small kitchen and two bedrooms in my flat.'),
    ],
  }),

  lesson({
    id: 'a1-04',
    level: 'a1',
    order: 4,
    title: 'Every day: routines and times',
    titleAr: 'الروتين اليومي والوقت',
    goal: 'Describe your daily routine and say at what time things happen.',
    minutes: 16,
    blocks: [
      text(
        'The tense you will use most',
        'The present simple is for what is generally true: habits, routines, timetables, facts. It is the tense of "I work", "the shop opens at nine", "water boils at 100 degrees".',
        'Its one difficulty is a single letter. After he, she or it, the verb takes -s. Miss it and the sentence still carries meaning, but every native speaker hears the mistake.',
      ),
      grammarBlock('present-simple'),
      grammarBlock('prepositions-time'),
      wordsBlock('Times and days', ['time', 'day', 'week', 'month', 'year', 'today', 'tomorrow', 'yesterday', 'morning', 'afternoon', 'evening', 'night', 'hour', 'minute', 'early', 'late', 'weekend', 'o-clock', 'always', 'sometimes', 'never']),
      examples('A day', [
        { en: 'I get up at half past six.', note: '6:30. Also: six thirty.' },
        { en: 'She starts work at eight in the morning.' },
        { en: 'We never eat late at night.' },
        { en: 'The shops close at nine on Sundays.' },
      ]),
      tip('Frequency words go before the main verb but after be: I always walk. I am always late.'),
    ],
    exercises: [
      mcq('He ___ to work by bus.', ['goes', 'go', 'going', 'does go'], 0),
      mcq('___ she live near here?', ['Does', 'Do', 'Is', 'Are'], 0),
      fill('They ___ not work on Fridays.', ['do'], 'they → do'),
      fill('The train leaves ___ ten o’clock.', ['at'], 'Clock times take one preposition.'),
      fill('I always ___ breakfast at seven.', ['have', 'eat'], 'The usual verb with breakfast.'),
      order('Put the words in order.', 'She usually starts work at nine .'),
      translate('أنا لا أشرب القهوة في المساء.', ['I do not drink coffee in the evening.', "I don't drink coffee in the evening."]),
      speak('I get up at seven, I have breakfast, and I go to work at eight.'),
    ],
  }),

  lesson({
    id: 'a1-05',
    level: 'a1',
    order: 5,
    title: 'Food, shopping and ordering',
    titleAr: 'الطعام والتسوق والطلب',
    goal: 'Order food, ask a price, and ask politely for what you want.',
    minutes: 15,
    blocks: [
      text(
        'Some, any, and how much it costs',
        'Use some in positive sentences and any in questions and negatives: I need some water. Do you have any bread? There is not any sugar left.',
        'Some also appears in offers and requests, where it sounds warmer than any: Would you like some tea?',
      ),
      wordsBlock('Food and drink', ['water', 'bread', 'rice', 'milk', 'tea', 'coffee', 'sugar', 'salt', 'meat', 'chicken', 'fish', 'egg', 'apple', 'vegetable', 'fruit', 'cheese', 'breakfast', 'lunch', 'dinner', 'restaurant', 'menu', 'hungry', 'thirsty', 'delicious']),
      grammarBlock('imperatives'),
      dialogue('In a café', [
        { who: 'Waiter', en: 'Good afternoon. What would you like?', ar: 'مساء الخير. ماذا تحب أن تطلب؟' },
        { who: 'Omar', en: 'Could I have a tea, please?', ar: 'هل يمكنني الحصول على شاي من فضلك؟' },
        { who: 'Waiter', en: 'Of course. Anything to eat?', ar: 'بالتأكيد. أي شيء للأكل؟' },
        { who: 'Omar', en: 'Yes, a cheese sandwich. How much is that?', ar: 'نعم، ساندويتش جبن. كم الحساب؟' },
        { who: 'Waiter', en: 'That is eighty lira altogether.', ar: 'المجموع ثمانون ليرة.' },
        { who: 'Omar', en: 'Here you are. Thank you.', ar: 'تفضل. شكرًا.' },
      ]),
      tip('"Could I have…?" and "Would you like…?" are the polite pair that get you through every café, shop and ticket office in English.'),
    ],
    exercises: [
      mcq('Do you have ___ bread?', ['any', 'some', 'a', 'the'], 0, 'Questions normally take any.'),
      mcq('___ I have the menu, please?', ['Could', 'Do', 'Am', 'Will'], 0),
      fill('I would like ___ water, please.', ['some'], 'An offer or request, not a plain question.'),
      fill('How ___ is this coffee?', ['much'], 'Coffee here is uncountable.'),
      match('Match the question and the answer.', [['How much is it?', 'Eighty lira.'], ['Anything to drink?', 'A tea, please.'], ['Are you ready to order?', 'Yes, in a moment.']]),
      order('Put the words in order.', 'Could I have a cheese sandwich please ?'),
      translate('أنا جائع جدًا.', ['I am very hungry.', "I'm very hungry."]),
      speak('Could I have a coffee and a glass of water, please?'),
    ],
  }),

  lesson({
    id: 'a1-06',
    level: 'a1',
    order: 6,
    title: 'Right now: getting around the city',
    titleAr: 'الآن: التنقل في المدينة',
    goal: 'Say what is happening now, ask for directions, and say what you can do.',
    minutes: 16,
    blocks: [
      text(
        'Two presents, two jobs',
        'I work in a bank tells someone about your life. I am working late tonight tells them about this moment. English keeps those apart with two different tenses, and swapping them changes the meaning rather than just the style.',
      ),
      grammarBlock('present-continuous'),
      grammarBlock('can-ability'),
      wordsBlock('In the city', ['city', 'street', 'road', 'shop', 'market', 'bank', 'hospital', 'school', 'park', 'station', 'bus', 'train', 'taxi', 'ticket', 'left', 'right', 'near', 'far', 'corner', 'map']),
      dialogue('Asking the way', [
        { who: 'Omar', en: 'Excuse me, is there a bank near here?', ar: 'عذرًا، هل يوجد مصرف قريب؟' },
        { who: 'Woman', en: 'Yes. Go straight on and turn left at the lights.', ar: 'نعم. امشِ مباشرة واتجه يسارًا عند الإشارة.' },
        { who: 'Omar', en: 'Is it far?', ar: 'هل هو بعيد؟' },
        { who: 'Woman', en: 'No, it is about five minutes on foot. It is on the corner, next to the post office.', ar: 'لا، حوالي خمس دقائق سيرًا. هو على الزاوية، بجانب مكتب البريد.' },
        { who: 'Omar', en: 'Thank you very much.', ar: 'شكرًا جزيلًا.' },
      ]),
      tip('On foot, by bus, by train, by car — but in a taxi. English is not consistent here, so learn the phrase whole.'),
    ],
    exercises: [
      mcq('Look — it ___ outside.', ['is raining', 'rains', 'rain', 'raining'], 0, 'Happening at this moment.'),
      mcq('I ___ Turkish, but I can speak a little Kurdish.', ['cannot speak', 'can speak not', 'do not can speak', 'am not can speak'], 0),
      fill('They ___ waiting for the bus.', ['are'], 'be + -ing'),
      fill('Turn ___ at the corner — the bank is there.', ['left', 'right']),
      order('Put the words in order.', 'Excuse me where is the station ?'),
      translate('هي تتحدث مع مديرها الآن.', ['She is speaking to her manager now.', "She's speaking to her manager now.", 'She is talking to her manager now.']),
      listen('Go straight on and turn left at the lights.'),
      speak('Excuse me, can you tell me where the station is?'),
    ],
  }),
];
