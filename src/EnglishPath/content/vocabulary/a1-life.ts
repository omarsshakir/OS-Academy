import { words } from '../helpers';

/**
 * A1 vocabulary for getting through a day: the street, the shop, the doctor,
 * the weather, and the small grammar words that hold sentences together.
 *
 * The function words at the end are the ones an Arabic speaker most often
 * drops or doubles — articles, prepositions of place, and the question words —
 * so each carries the rule that goes with it.
 */

export const A1_TRAVEL = words('a1', 'travel', [
  ['ticket', 'ˈtɪk.ɪt', 'n', 'تذكرة', 'A return ticket to Ankara, please.'],
  ['train', 'treɪn', 'n', 'قطار', 'The train leaves at half past six.'],
  ['bus', 'bʌs', 'n', 'حافلة', 'I take the bus to work.', 'by bus, on the bus.'],
  ['car', 'kɑː', 'n', 'سيارة', 'They came by car.'],
  ['plane', 'pleɪn', 'n', 'طائرة', 'The plane lands at noon.'],
  ['airport', 'ˈeə.pɔːt', 'n', 'مطار', 'We arrived at the airport early.'],
  ['station', 'ˈsteɪ.ʃən', 'n', 'محطة', 'The station is five minutes from here.'],
  ['taxi', 'ˈtæk.si', 'n', 'سيارة أجرة', 'Let us take a taxi.'],
  ['hotel', 'həʊˈtel', 'n', 'فندق', 'Our hotel is near the beach.', 'Stress on the second syllable.'],
  ['map', 'mæp', 'n', 'خريطة', 'Can you show me on the map?'],
  ['luggage', 'ˈlʌɡ.ɪdʒ', 'n', 'أمتعة', 'My luggage is still at the airport.', 'Uncountable: a piece of luggage.'],
  ['passport', 'ˈpɑːs.pɔːt', 'n', 'جواز سفر', 'Please show me your passport.'],
  ['holiday', 'ˈhɒl.ɪ.deɪ', 'n', 'عطلة', 'We are on holiday next week.', 'American English: vacation.'],
  ['trip', 'trɪp', 'n', 'رحلة', 'How was your trip?'],
  ['arrive', 'əˈraɪv', 'v', 'يصل', 'We arrived at nine.', 'arrive in a city, arrive at a place.'],
  ['leave', 'liːv', 'v', 'يغادر', 'The bus leaves in ten minutes.', 'left, left'],
]);

export const A1_CITY = words('a1', 'city', [
  ['city', 'ˈsɪt.i', 'n', 'مدينة', 'Istanbul is a very big city.'],
  ['street', 'striːt', 'n', 'شارع', 'They live on a quiet street.'],
  ['road', 'rəʊd', 'n', 'طريق', 'The road to the village is narrow.'],
  ['shop', 'ʃɒp', 'n', 'متجر', 'The shop closes at nine.', 'American English: store.'],
  ['market', 'ˈmɑː.kɪt', 'n', 'سوق', 'I buy vegetables at the market.'],
  ['bank', 'bæŋk', 'n', 'مصرف', 'Is there a bank near here?'],
  ['hospital', 'ˈhɒs.pɪ.təl', 'n', 'مستشفى', 'She works at the hospital.'],
  ['school', 'skuːl', 'n', 'مدرسة', 'The children walk to school.', 'go to school (no "the") for study.'],
  ['park', 'pɑːk', 'n', 'حديقة عامة', 'We walk in the park on Sundays.'],
  ['museum', 'mjuːˈziː.əm', 'n', 'متحف', 'The museum is free on Mondays.'],
  ['mosque', 'mɒsk', 'n', 'مسجد', 'The mosque is at the end of the street.'],
  ['church', 'tʃɜːtʃ', 'n', 'كنيسة', 'There is an old church in the square.'],
  ['left', 'left', 'n', 'يسار', 'Turn left at the lights.'],
  ['right', 'raɪt', 'n', 'يمين', 'The bank is on the right.'],
  ['near', 'nɪə', 'prep', 'قريب من', 'I live near the station.'],
  ['far', 'fɑː', 'adj', 'بعيد', 'Is it far from here?'],
  ['corner', 'ˈkɔː.nə', 'n', 'زاوية', 'The café is on the corner.'],
  ['address', 'əˈdres', 'n', 'عنوان', 'What is your address?'],
]);

export const A1_WORK_STUDY = words('a1', 'work', [
  ['job', 'dʒɒb', 'n', 'وظيفة', 'She has a new job.'],
  ['office', 'ˈɒf.ɪs', 'n', 'مكتب', 'I am at the office until five.'],
  ['company', 'ˈkʌm.pə.ni', 'n', 'شركة', 'He works for a small company.'],
  ['money', 'ˈmʌn.i', 'n', 'مال', 'I do not have much money this month.', 'Uncountable: much money, not "many moneys".'],
  ['price', 'praɪs', 'n', 'سعر', 'The price is on the label.'],
  ['cheap', 'tʃiːp', 'adj', 'رخيص', 'This phone is cheap.'],
  ['expensive', 'ɪkˈspen.sɪv', 'adj', 'غالي', 'That restaurant is expensive.'],
  ['book', 'bʊk', 'n', 'كتاب', 'I am reading a good book.'],
  ['pen', 'pen', 'n', 'قلم', 'Can I borrow a pen?'],
  ['paper', 'ˈpeɪ.pə', 'n', 'ورق', 'Write it on this paper.'],
  ['class', 'klɑːs', 'n', 'صف / حصة', 'Our class starts at nine.'],
  ['lesson', 'ˈles.ən', 'n', 'درس', 'Today we have an English lesson.'],
  ['homework', 'ˈhəʊm.wɜːk', 'n', 'واجب منزلي', 'Have you done your homework?', 'Uncountable: no "homeworks".'],
  ['exam', 'ɪɡˈzæm', 'n', 'امتحان', 'The exam is on Thursday.'],
  ['question', 'ˈkwes.tʃən', 'n', 'سؤال', 'I have a question.'],
  ['word', 'wɜːd', 'n', 'كلمة', 'What does this word mean?'],
  ['easy', 'ˈiː.zi', 'adj', 'سهل', 'The test was easy.'],
  ['difficult', 'ˈdɪf.ɪ.kəlt', 'adj', 'صعب', 'English spelling is difficult.'],
]);

export const A1_FEELINGS = words('a1', 'feelings', [
  ['happy', 'ˈhæp.i', 'adj', 'سعيد', 'I am very happy with the result.'],
  ['sad', 'sæd', 'adj', 'حزين', 'She looked sad this morning.'],
  ['tired', 'ˈtaɪəd', 'adj', 'متعب', 'I am tired — it was a long day.'],
  ['angry', 'ˈæŋ.ɡri', 'adj', 'غاضب', 'He was angry about the delay.', 'angry with a person, angry about a thing.'],
  ['afraid', 'əˈfreɪd', 'adj', 'خائف', 'She is afraid of dogs.', 'afraid of something.'],
  ['sorry', 'ˈsɒr.i', 'adj', 'آسف', 'I am sorry I am late.'],
  ['fine', 'faɪn', 'adj', 'بخير', 'I am fine, thank you.'],
  ['nice', 'naɪs', 'adj', 'لطيف', 'That is a nice idea.'],
  ['good', 'ɡʊd', 'adj', 'جيد', 'The food was very good.', 'better, best'],
  ['bad', 'bæd', 'adj', 'سيئ', 'The weather was bad all week.', 'worse, worst'],
  ['beautiful', 'ˈbjuː.tɪ.fəl', 'adj', 'جميل', 'What a beautiful morning!'],
  ['interesting', 'ˈɪn.trəs.tɪŋ', 'adj', 'مثير للاهتمام', 'The lesson was interesting.'],
]);

export const A1_WEATHER = words('a1', 'weather', [
  ['weather', 'ˈweð.ə', 'n', 'طقس', 'The weather is good today.', 'Uncountable: no "a weather".'],
  ['hot', 'hɒt', 'adj', 'حار', 'It is hot in summer.'],
  ['cold', 'kəʊld', 'adj', 'بارد', 'It is very cold outside.'],
  ['warm', 'wɔːm', 'adj', 'دافئ', 'The room is warm.'],
  ['rain', 'reɪn', 'n', 'مطر', 'The rain stopped an hour ago.', 'Also a verb: it is raining.'],
  ['snow', 'snəʊ', 'n', 'ثلج', 'There is snow on the mountains.'],
  ['wind', 'wɪnd', 'n', 'ريح', 'The wind is strong today.'],
  ['sun', 'sʌn', 'n', 'شمس', 'The sun is very bright.'],
  ['cloud', 'klaʊd', 'n', 'سحابة', 'There are a few clouds in the sky.'],
  ['sky', 'skaɪ', 'n', 'سماء', 'The sky is clear tonight.'],
]);

export const A1_CLOTHES_HEALTH = words('a1', 'health', [
  ['clothes', 'kləʊðz', 'n', 'ملابس', 'I need warm clothes for the winter.', 'Always plural.'],
  ['shirt', 'ʃɜːt', 'n', 'قميص', 'He is wearing a blue shirt.'],
  ['shoes', 'ʃuːz', 'n', 'حذاء', 'These shoes are too small.'],
  ['coat', 'kəʊt', 'n', 'معطف', 'Take your coat — it is cold.'],
  ['wear', 'weə', 'v', 'يرتدي', 'She wears glasses.', 'wore, worn'],
  ['ill', 'ɪl', 'adj', 'مريض', 'He is ill and cannot come.', 'American English: sick.'],
  ['pain', 'peɪn', 'n', 'ألم', 'I have a pain in my back.'],
  ['medicine', 'ˈmed.sən', 'n', 'دواء', 'Take this medicine twice a day.'],
  ['head', 'hed', 'n', 'رأس', 'My head hurts.'],
  ['hand', 'hænd', 'n', 'يد', 'Wash your hands before dinner.'],
  ['eye', 'aɪ', 'n', 'عين', 'She has green eyes.'],
  ['foot', 'fʊt', 'n', 'قدم', 'My foot hurts after the walk.', undefined, 'plural: feet /fiːt/'],
]);

export const A1_FUNCTION = words('a1', 'function', [
  ['a', 'ə', 'det', 'أداة تنكير', 'She has a brother and an older sister.', 'Use a before a consonant sound, an before a vowel sound.'],
  ['the', 'ðə', 'det', 'أداة تعريف', 'Close the door, please.', 'The when both people know which one.'],
  ['this', 'ðɪs', 'det', 'هذا', 'This is my brother.', 'this / these for near, that / those for far.'],
  ['that', 'ðæt', 'det', 'ذلك', 'That car is new.'],
  ['some', 'sʌm', 'det', 'بعض', 'I need some water.', 'some in statements, any in questions and negatives.'],
  ['any', 'ˈen.i', 'det', 'أي', 'Do you have any questions?'],
  ['and', 'ænd', 'conj', 'و', 'Tea and coffee are both fine.'],
  ['but', 'bʌt', 'conj', 'لكن', 'It is small but comfortable.'],
  ['because', 'bɪˈkɒz', 'conj', 'لأن', 'I stayed at home because it was raining.'],
  ['or', 'ɔː', 'conj', 'أو', 'Tea or coffee?'],
  ['in', 'ɪn', 'prep', 'في', 'The keys are in my bag.', 'in a country, city or closed space.'],
  ['on', 'ɒn', 'prep', 'على', 'Your phone is on the table.', 'on a surface, on Monday, on the bus.'],
  ['at', 'æt', 'prep', 'عند', 'I am at the station.', 'at a point: at home, at six o’clock.'],
  ['with', 'wɪð', 'prep', 'مع', 'Come with me.'],
  ['from', 'frɒm', 'prep', 'من', 'I am from Erbil.'],
  ['to', 'tuː', 'prep', 'إلى', 'We are going to the market.', 'No "to" before home: go home.'],
  ['for', 'fɔː', 'prep', 'لـ', 'This letter is for you.'],
  ['very', 'ˈver.i', 'adv', 'جدًا', 'The exam was very difficult.'],
  ['too', 'tuː', 'adv', 'أيضًا / أكثر من اللازم', 'This coat is too big for me.'],
  ['also', 'ˈɔːl.səʊ', 'adv', 'أيضًا', 'She also speaks Turkish.'],
  ['always', 'ˈɔːl.weɪz', 'adv', 'دائمًا', 'He always arrives on time.', 'Before the main verb, after be.'],
  ['sometimes', 'ˈsʌm.taɪmz', 'adv', 'أحيانًا', 'Sometimes I walk to work.'],
  ['never', 'ˈnev.ə', 'adv', 'أبدًا', 'I never drink coffee at night.', 'Never is already negative: not "I do not never".'],
  ['what', 'wɒt', 'pron', 'ماذا', 'What time does the shop open?'],
  ['where', 'weə', 'adv', 'أين', 'Where do you live?'],
  ['when', 'wen', 'adv', 'متى', 'When does the shop open?'],
  ['who', 'huː', 'pron', 'من', 'Who is that woman?'],
  ['why', 'waɪ', 'adv', 'لماذا', 'Why are you late?'],
  ['how', 'haʊ', 'adv', 'كيف', 'How do you say this in English?'],
  ['yes', 'jes', 'excl', 'نعم', 'Yes, please.'],
  ['no', 'nəʊ', 'excl', 'لا', 'No, thank you.'],
  ['please', 'pliːz', 'adv', 'من فضلك', 'Two tickets, please.'],
  ['thank you', 'ˈθæŋk juː', 'phr', 'شكرًا', 'Thank you for your help.'],
  ['hello', 'heˈləʊ', 'excl', 'مرحبًا', 'Hello, my name is Omar.'],
  ['goodbye', 'ɡʊdˈbaɪ', 'excl', 'مع السلامة', 'Goodbye, see you tomorrow.'],
  ['excuse me', 'ɪkˈskjuːz miː', 'phr', 'عذرًا', 'Excuse me, where is the station?', 'To get attention; sorry is to apologise.'],
]);

export const A1_LIFE_WORDS = [
  ...A1_TRAVEL, ...A1_CITY, ...A1_WORK_STUDY, ...A1_FEELINGS,
  ...A1_WEATHER, ...A1_CLOTHES_HEALTH, ...A1_FUNCTION,
];
