import { words } from '../helpers';
import type { Word } from '../types';

/**
 * A1, third pass: the everyday words the first two passes assumed.
 *
 * A learner could already say "the bus is late" but not "the red bus", "on
 * Monday" or "my uncle is an engineer". These are the words every beginner's
 * first week needs — greetings, numbers, days and months, colours, the body,
 * the classroom and the jobs people actually have — each in a sentence a
 * learner in Erbil, Baghdad or Duhok might say on the day they learn it.
 */

const GREETINGS = words('a1', 'greetings', [
  ['good morning', 'ˌɡʊd ˈmɔː.nɪŋ', 'phr', 'صباح الخير', "Good morning, everyone — let's start.", 'Until about midday. After that, "good afternoon".'],
  ['good afternoon', 'ˌɡʊd ˌɑːf.təˈnuːn', 'phr', 'مساء الخير (بعد الظهر)', 'Good afternoon. How can I help you?', 'Common at a reception desk or on the phone; friends just say "hi".'],
  ['good evening', 'ˌɡʊd ˈiːv.nɪŋ', 'phr', 'مساء الخير', 'Good evening, and welcome to the news.', 'A greeting, not a goodbye. To leave at night, say "good night".'],
  ['good night', 'ˌɡʊd ˈnaɪt', 'phr', 'تصبح على خير', 'Good night — see you tomorrow.', 'Only for leaving or going to bed, never to say hello.'],
  ['nice to meet you', 'ˌnaɪs tə ˈmiːt juː', 'phr', 'سررت بلقائك', "Hi, I'm Lana. — Nice to meet you, Lana.", 'Said the first time you meet someone. The reply is "Nice to meet you too."'],
  ['how are you?', 'ˌhaʊ ˈɑː juː', 'phr', 'كيف حالك؟', 'Hi Omar, how are you? — Fine, thanks. And you?', 'More a greeting than a question: the expected answer is short.'],
  ['see you later', 'ˌsiː juː ˈleɪ.tə', 'phr', 'أراك لاحقًا', "I'm going now. See you later!"],
  ['welcome', 'ˈwel.kəm', 'excl', 'أهلًا وسهلًا', 'Welcome to Erbil! Is this your first visit?', '"You\'re welcome" is something else: the reply to "thank you".'],
  ['first name', 'ˈfɜːst ˌneɪm', 'n', 'الاسم الأول', "What's your first name? — Karwan.", 'On forms you may also see "forename" or "given name".'],
  ['surname', 'ˈsɜː.neɪm', 'n', 'اسم العائلة', 'Please write your surname in capital letters.', 'Also "last name", especially in American English.'],
  ['introduce', 'ˌɪn.trəˈdjuːs', 'v', 'يُعرّف (شخصًا بآخر)', 'Let me introduce my colleague, Sara.', 'introduce someone TO someone: I introduced him to my sister.'],
  ['age', 'eɪdʒ', 'n', 'العمر', 'Please write your name and age on the form.', 'To ask, say "How old are you?" — "What is your age?" sounds like a form.'],
  ['country', 'ˈkʌn.tri', 'n', 'بلد', 'Which country are you from?'],
  ['language', 'ˈlæŋ.ɡwɪdʒ', 'n', 'لغة', 'I speak two languages: Arabic and Kurdish.'],
  ['Mr', 'ˈmɪs.tə', 'n', 'السيد (لقب)', 'Good morning, Mr Ahmed.', 'Mr, Mrs, Ms and Dr go before the family name, never before the first name alone.'],
]);

const FAMILY = words('a1', 'family', [
  ['uncle', 'ˈʌŋ.kəl', 'n', 'عمّ / خال', 'My uncle has a shop in the old market.', "One English word for both: your father's or your mother's brother."],
  ['aunt', 'ɑːnt', 'n', 'عمّة / خالة', 'My aunt lives with us.', 'In American English it usually sounds like "ant".'],
  ['grandchildren', 'ˈɡræn.tʃɪl.drən', 'n', 'الأحفاد', 'My grandparents have twelve grandchildren.', undefined, 'singular: grandchild'],
  ['twins', 'twɪnz', 'n', 'توأمان', "My sisters are twins, but they don't look alike."],
  ['relatives', 'ˈrel.ə.tɪvz', 'n', 'الأقارب', 'We visit our relatives at Eid.', 'More formal than "family"; also "relations".'],
  ['single', 'ˈsɪŋ.ɡəl', 'adj', 'أعزب', 'Is your brother married or single?', 'Also "one only": a single ticket, a single bed.'],
  ['only child', 'ˌəʊn.li ˈtʃaɪld', 'n', 'الطفل الوحيد (بلا إخوة)', "I'm an only child — I haven't got any brothers or sisters."],
]);

const NUMBERS = words('a1', 'numbers', [
  ['number', 'ˈnʌm.bə', 'n', 'رقم / عدد', "What's your phone number?"],
  ['zero', 'ˈzɪə.rəʊ', 'num', 'صفر', 'The temperature was zero this morning.', 'In phone numbers British speakers often say "oh": 0750 is "oh seven five oh".'],
  ['hundred', 'ˈhʌn.drəd', 'num', 'مئة', 'There are a hundred students in the hall.', 'No -s after a number: two hundred, not two hundreds.'],
  ['thousand', 'ˈθaʊ.zənd', 'num', 'ألف', 'The ticket costs ten thousand dinars.', 'The same rule: five thousand people.'],
  ['million', 'ˈmɪl.jən', 'num', 'مليون', 'The city has nearly two million people.'],
  ['first', 'fɜːst', 'num', 'الأول', 'This is my first visit to London.', 'Ordinals: first, second, third, then -th: fourth, fifth (not "fiveth").'],
  ['second', 'ˈsek.ənd', 'num', 'الثاني', 'Our flat is on the second floor.', 'Also a unit of time: wait a second.'],
  ['third', 'θɜːd', 'num', 'الثالث', 'She came third in the race.'],
  ['half', 'hɑːf', 'n', 'نصف', 'Half the class was absent today.', undefined, 'plural: halves'],
  ['plus', 'plʌs', 'prep', 'زائد', 'Two plus three is five.'],
  ['minus', 'ˈmaɪ.nəs', 'prep', 'ناقص', 'Ten minus four is six.'],
  ['equal', 'ˈiː.kwəl', 'v', 'يساوي', 'Five times four equals twenty.', 'In speech people usually say "is": five times four is twenty.'],
  ['count', 'kaʊnt', 'v', 'يعدّ', 'Can you count to ten in English?'],
  ['add', 'æd', 'v', 'يضيف / يجمع', 'Add the two numbers together.'],
  ['dozen', 'ˈdʌz.ən', 'n', 'دزينة (اثنا عشر)', 'I bought a dozen eggs.', '"Dozens of" means a lot: dozens of people.'],
]);

const DAYS = words('a1', 'time', [
  ['Monday', 'ˈmʌn.deɪ', 'n', 'الاثنين', 'The shop is closed on Monday.', 'Days always have a capital letter and take "on": on Monday.'],
  ['Tuesday', 'ˈtjuːz.deɪ', 'n', 'الثلاثاء', 'I have an English class every Tuesday.'],
  ['Wednesday', 'ˈwenz.deɪ', 'n', 'الأربعاء', 'The meeting is on Wednesday afternoon.', 'The first d is silent: WENZ-day.'],
  ['Thursday', 'ˈθɜːz.deɪ', 'n', 'الخميس', 'We usually visit my grandmother on Thursday evening.'],
  ['Friday', 'ˈfraɪ.deɪ', 'n', 'الجمعة', 'On Friday we have lunch with the whole family.'],
  ['Saturday', 'ˈsæt.ə.deɪ', 'n', 'السبت', 'The market is very busy on Saturday.'],
  ['Sunday', 'ˈsʌn.deɪ', 'n', 'الأحد', 'In Britain many shops close early on Sunday.'],
]);

const MONTHS = words('a1', 'time', [
  ['January', 'ˈdʒæn.ju.ər.i', 'n', 'يناير / كانون الثاني', 'The new term starts in January.', 'Months take "in": in January. Dates take "on": on 3 January.'],
  ['February', 'ˈfeb.ru.ər.i', 'n', 'فبراير / شباط', 'February is the shortest month.', 'Many speakers drop the first r: FEB-yoo-ry.'],
  ['March', 'mɑːtʃ', 'n', 'مارس / آذار', 'My birthday is in March.'],
  ['April', 'ˈeɪ.prəl', 'n', 'أبريل / نيسان', 'It often rains in April.'],
  ['May', 'meɪ', 'n', 'مايو / أيار', 'Our exams are in May.', 'Same spelling as the modal verb "may" — a different word.'],
  ['June', 'dʒuːn', 'n', 'يونيو / حزيران', 'The school year ends in June.'],
  ['July', 'dʒuˈlaɪ', 'n', 'يوليو / تموز', 'We usually travel in July.', 'Stress on the second syllable: ju-LY.'],
  ['August', 'ˈɔː.ɡəst', 'n', 'أغسطس / آب', 'August is usually the hottest month in Baghdad.'],
  ['September', 'sepˈtem.bə', 'n', 'سبتمبر / أيلول', 'Schools open again in September.'],
  ['October', 'ɒkˈtəʊ.bə', 'n', 'أكتوبر / تشرين الأول', 'The conference is in October.'],
  ['November', 'nəʊˈvem.bə', 'n', 'نوفمبر / تشرين الثاني', 'The days get short in November.'],
  ['December', 'dɪˈsem.bə', 'n', 'ديسمبر / كانون الأول', 'The office is closed for a week in December.'],
]);

const COLOURS = words('a1', 'colours', [
  ['colour', 'ˈkʌl.ə', 'n', 'لون', 'What colour is your car?', 'American spelling: color.'],
  ['red', 'red', 'adj', 'أحمر', "She's wearing a red dress."],
  ['blue', 'bluː', 'adj', 'أزرق', 'The sky is very blue today.'],
  ['green', 'ɡriːn', 'adj', 'أخضر', 'The hills are green in spring.'],
  ['yellow', 'ˈjel.əʊ', 'adj', 'أصفر', 'The lemons are yellow and ready to pick.'],
  ['black', 'blæk', 'adj', 'أسود', 'I take my coffee black.', '"Black coffee" and "black tea" mean without milk.'],
  ['white', 'waɪt', 'adj', 'أبيض', 'The walls of the room are white.'],
  ['grey', 'ɡreɪ', 'adj', 'رمادي', 'My grandfather has grey hair.', 'American spelling: gray.'],
  ['brown', 'braʊn', 'adj', 'بنّي', 'He has brown eyes.'],
  ['orange', 'ˈɒr.ɪndʒ', 'n', 'برتقال / برتقالي', 'I bought a kilo of oranges at the market.', 'Both the fruit and the colour: an orange, an orange shirt.'],
  ['pink', 'pɪŋk', 'adj', 'وردي', 'She painted her room pink.'],
  ['purple', 'ˈpɜː.pəl', 'adj', 'بنفسجي', 'The flowers in the garden are purple.'],
  ['dark', 'dɑːk', 'adj', 'داكن / مظلم', "He's wearing a dark blue suit.", "Also for rooms and time: it's dark at six in winter."],
  ['pale', 'peɪl', 'adj', 'فاتح / شاحب', 'She chose a pale green scarf.', '"Light" also works before a colour: light blue.'],
]);

const DESCRIPTIONS = words('a1', 'colours', [
  ['big', 'bɪɡ', 'adj', 'كبير', 'They live in a big house near the river.'],
  ['small', 'smɔːl', 'adj', 'صغير', "It's a small room, but it's comfortable."],
  ['new', 'njuː', 'adj', 'جديد', 'Is that a new phone?'],
  ['old', 'əʊld', 'adj', 'قديم / كبير في السن', 'This is a very old mosque.', 'For people "old" can sound rude; "older" or "elderly" is kinder.'],
  ['young', 'jʌŋ', 'adj', 'شابّ / صغير السن', 'My new teacher is quite young.'],
  ['long', 'lɒŋ', 'adj', 'طويل', "It's a long way to the airport.", 'For things and time; for people use "tall".'],
  ['short', 'ʃɔːt', 'adj', 'قصير', "It's a short walk from here."],
  ['fast', 'fɑːst', 'adj', 'سريع', 'The train is faster than the bus.', 'Also an adverb with no -ly: he drives fast. And a verb: to fast in Ramadan.'],
  ['slow', 'sləʊ', 'adj', 'بطيء', 'The internet is very slow today.'],
  ['full', 'fʊl', 'adj', 'ممتلئ', 'The bus was full, so I walked.'],
  ['empty', 'ˈemp.ti', 'adj', 'فارغ', "The fridge is empty — let's go shopping."],
  ['heavy', 'ˈhev.i', 'adj', 'ثقيل', 'This bag is too heavy for me.'],
  ['soft', 'sɒft', 'adj', 'ناعم / طري', 'The bread is still soft and warm.'],
  ['hard', 'hɑːd', 'adj', 'صلب / صعب', 'The bed in the hotel is too hard.', 'Also means difficult: a hard question.'],
  ['round', 'raʊnd', 'adj', 'مستدير', 'We have a round table in the kitchen.'],
  ['square', 'skweə', 'adj', 'مربّع', 'The room is square, four metres by four.', 'Also a noun: the main square of a town.'],
]);

const BODY = words('a1', 'health', [
  ['body', 'ˈbɒd.i', 'n', 'جسم', 'Exercise is good for your body and your mind.'],
  ['face', 'feɪs', 'n', 'وجه', 'Wash your face with cold water.'],
  ['ear', 'ɪə', 'n', 'أذن', "I've got a pain in my ear."],
  ['nose', 'nəʊz', 'n', 'أنف', "My nose is running — I think I'm getting a cold."],
  ['mouth', 'maʊθ', 'n', 'فم', "Don't talk with your mouth full."],
  ['tooth', 'tuːθ', 'n', 'سنّ', "I've got a bad tooth.", undefined, 'plural: teeth'],
  ['hair', 'heə', 'n', 'شعر', 'She has long black hair.', 'Uncountable for the hair on your head: her hair is long, not "her hairs are long".'],
  ['arm', 'ɑːm', 'n', 'ذراع', 'He broke his arm playing football.'],
  ['leg', 'leɡ', 'n', 'ساق', 'My legs hurt after the long walk.'],
  ['back', 'bæk', 'n', 'ظهر', 'Lift with your legs, not your back.'],
  ['stomach', 'ˈstʌm.ək', 'n', 'معدة / بطن', "I've got a stomach ache.", 'Said STUM-uk: the ch is a k sound.'],
  ['heart', 'hɑːt', 'n', 'قلب', 'Your heart beats faster when you run.'],
  ['finger', 'ˈfɪŋ.ɡə', 'n', 'إصبع', 'She cut her finger on a knife.'],
  ['neck', 'nek', 'n', 'رقبة', 'I slept badly and now my neck hurts.'],
]);

const FOOD = words('a1', 'food', [
  ['soup', 'suːp', 'n', 'حساء / شوربة', 'We always have lentil soup in winter.'],
  ['salad', 'ˈsæl.əd', 'n', 'سلطة', "I'll have a salad, please."],
  ['potato', 'pəˈteɪ.təʊ', 'n', 'بطاطا', 'Do you want rice or potatoes?', undefined, 'plural: potatoes'],
  ['tomato', 'təˈmɑː.təʊ', 'n', 'طماطم', 'Cut the tomatoes into small pieces.', 'Americans say tuh-MAY-toe.', 'plural: tomatoes'],
  ['onion', 'ˈʌn.jən', 'n', 'بصل', 'Fry the onions in a little oil.'],
  ['lemon', 'ˈlem.ən', 'n', 'ليمون', 'Tea with lemon, please.'],
  ['grape', 'ɡreɪp', 'n', 'عنب (حبة)', 'These grapes are very sweet.', 'Countable: a grape, a bunch of grapes.'],
  ['juice', 'dʒuːs', 'n', 'عصير', 'A glass of orange juice, please.'],
  ['yoghurt', 'ˈjɒɡ.ət', 'n', 'لبن (زبادي)', 'We eat yoghurt with almost every meal.', 'Also spelled yogurt, the usual American spelling.'],
  ['cake', 'keɪk', 'n', 'كعكة', 'She made a chocolate cake for my birthday.'],
  ['glass', 'ɡlɑːs', 'n', 'كأس / زجاج', 'She broke a glass while she was washing up.'],
  ['cup', 'kʌp', 'n', 'فنجان / كوب', 'Would you like a cup of tea?'],
  ['knife', 'naɪf', 'n', 'سكين', 'Can I have a knife and fork, please?', 'The k is silent.', 'plural: knives'],
  ['fork', 'fɔːk', 'n', 'شوكة', 'Some people eat rice with a fork, some with a spoon.'],
  ['sweet', 'swiːt', 'adj', 'حلو', 'This tea is too sweet for me.', 'In British English "sweets" are what Americans call candy.'],
  ['spicy', 'ˈspaɪ.si', 'adj', 'حارّ (بالتوابل)', 'Is this dish spicy?', '"Hot" can also mean spicy, which can confuse: hot temperature or hot spice.'],
  ['waiter', 'ˈweɪ.tə', 'n', 'نادل', 'The waiter brought us the menu.', '"Server" is a neutral word for any gender, common in the US.'],
]);

const HOME = words('a1', 'home', [
  ['stairs', 'steəz', 'n', 'درج / سلالم', "Take the stairs — the lift isn't working."],
  ['lift', 'lɪft', 'n', 'مصعد', 'The lift is next to reception.', 'American English: elevator. Also a verb: to lift a box.'],
  ['roof', 'ruːf', 'n', 'سطح', 'In summer many families sleep on the roof.'],
  ['sink', 'sɪŋk', 'n', 'مغسلة / حوض', 'Put the dirty plates in the sink.'],
  ['mirror', 'ˈmɪr.ə', 'n', 'مرآة', 'There is a big mirror in the hall.'],
  ['lamp', 'læmp', 'n', 'مصباح', "Turn on the lamp — it's getting dark."],
  ['carpet', 'ˈkɑː.pɪt', 'n', 'سجادة', 'We have a beautiful old carpet in the living room.'],
  ['pillow', 'ˈpɪl.əʊ', 'n', 'وسادة', 'Could I have another pillow, please?'],
  ['living room', 'ˈlɪv.ɪŋ ˌruːm', 'n', 'غرفة الجلوس', 'We watch television in the living room.', 'Also "sitting room" or "lounge" in Britain.'],
  ['rubbish', 'ˈrʌb.ɪʃ', 'n', 'نفايات', 'Can you take the rubbish out?', 'American English: trash or garbage. Informally it also means nonsense.'],
]);

const CLASSROOM = words('a1', 'study', [
  ['notebook', 'ˈnəʊt.bʊk', 'n', 'دفتر', 'Write the new words in your notebook.'],
  ['pencil', 'ˈpen.səl', 'n', 'قلم رصاص', 'Can I borrow a pencil?'],
  ['board', 'bɔːd', 'n', 'سبّورة', 'The teacher wrote the date on the board.', 'Also "whiteboard"; older classrooms had a "blackboard".'],
  ['desk', 'desk', 'n', 'مكتب / طاولة دراسة', 'Put your bags under your desk.'],
  ['spell', 'spel', 'v', 'يتهجّى', 'How do you spell your surname?'],
  ['repeat', 'rɪˈpiːt', 'v', 'يكرّر', 'Could you repeat that, please?'],
  ['mean', 'miːn', 'v', 'يعني', 'What does this sign mean?', 'Ask "What does X mean?" — not "What means X?".'],
  ['dictionary', 'ˈdɪk.ʃən.ər.i', 'n', 'قاموس', 'Look the word up in a dictionary.'],
  ['page', 'peɪdʒ', 'n', 'صفحة', 'Open your books at page twenty.', 'British "at page 20"; American "to page 20".'],
  ['example', 'ɪɡˈzɑːm.pəl', 'n', 'مثال', 'Can you give me an example?'],
  ['correct', 'kəˈrekt', 'adj', 'صحيح', "That's the correct answer.", 'Also a verb: the teacher corrected my mistakes.'],
  ['wrong', 'rɒŋ', 'adj', 'خطأ / خاطئ', 'Sorry, I took the wrong bus.'],
]);

const JOBS = words('a1', 'jobs', [
  ['engineer', 'ˌen.dʒɪˈnɪə', 'n', 'مهندس', 'My brother is an engineer at an oil company.', 'Stress on the last syllable: en-gi-NEER.'],
  ['nurse', 'nɜːs', 'n', 'ممرّض / ممرّضة', "She works as a nurse in a children's hospital.", 'Used for men and women.'],
  ['driver', 'ˈdraɪ.və', 'n', 'سائق', 'The bus driver was very friendly.'],
  ['farmer', 'ˈfɑː.mə', 'n', 'مزارع', 'My grandfather was a farmer near Kirkuk.'],
  ['police officer', 'pəˈliːs ˌɒf.ɪ.sə', 'n', 'شرطي', 'Ask a police officer for directions.', '"Policeman" and "policewoman" are still heard; "police officer" is the neutral word.'],
  ['shop assistant', 'ˈʃɒp əˌsɪs.tənt', 'n', 'موظف مبيعات (في متجر)', 'The shop assistant helped me find my size.', 'American English: sales clerk.'],
  ['chef', 'ʃef', 'n', 'طاهٍ (طبّاخ محترف)', 'The chef here makes the best kebab in town.', 'Said with "sh". A "cook" can be anyone who cooks; a chef is a professional.'],
  ['lawyer', 'ˈlɔɪ.ə', 'n', 'محامٍ', 'You should talk to a lawyer before you sign.'],
  ['dentist', 'ˈden.tɪst', 'n', 'طبيب أسنان', "I'm going to the dentist this afternoon.", 'You go "to the dentist" — meaning the clinic.'],
  ['pilot', 'ˈpaɪ.lət', 'n', 'طيّار', 'The pilot welcomed us on board.'],
  ['builder', 'ˈbɪl.də', 'n', 'عامل بناء', 'The builders are working on our roof.'],
  ['cleaner', 'ˈkliː.nə', 'n', 'عامل نظافة', 'The cleaner comes to the office every evening.'],
]);

const NATURE = words('a1', 'nature', [
  ['animal', 'ˈæn.ɪ.məl', 'n', 'حيوان', "What's your favourite animal?"],
  ['dog', 'dɒɡ', 'n', 'كلب', 'Our neighbours have a big dog.'],
  ['cat', 'kæt', 'n', 'قطّة', 'There are a lot of cats in our street.'],
  ['bird', 'bɜːd', 'n', 'طائر', 'The birds sing early in the morning.'],
  ['horse', 'hɔːs', 'n', 'حصان', 'Can you ride a horse?'],
  ['cow', 'kaʊ', 'n', 'بقرة', 'The farmer has three cows.'],
  ['sheep', 'ʃiːp', 'n', 'خروف / غنم', 'There are hundreds of sheep on the hills.', undefined, 'plural: sheep (no -s)'],
  ['tree', 'triː', 'n', 'شجرة', "There's an old tree in front of our house."],
  ['flower', 'ˈflaʊ.ə', 'n', 'زهرة', 'She brought flowers for my mother.'],
  ['river', 'ˈrɪv.ə', 'n', 'نهر', 'The Tigris is a long river.', 'Rivers take "the": the Tigris, the Nile.'],
  ['mountain', 'ˈmaʊn.tɪn', 'n', 'جبل', 'We went to the mountains for the weekend.'],
  ['sea', 'siː', 'n', 'بحر', 'Have you ever swum in the sea?'],
  ['lake', 'leɪk', 'n', 'بحيرة', 'Dukan Lake is beautiful in spring.'],
]);

export const A1_EXPANSION_WORDS: Word[] = [
  ...GREETINGS, ...FAMILY, ...NUMBERS, ...DAYS, ...MONTHS, ...COLOURS, ...DESCRIPTIONS,
  ...BODY, ...FOOD, ...HOME, ...CLASSROOM, ...JOBS, ...NATURE,
];
