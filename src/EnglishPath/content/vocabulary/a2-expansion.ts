import { words } from '../helpers';
import type { Word } from '../types';

/**
 * A2, third pass: the words of the places an A2 learner first has to cope on
 * their own — an airport, a hotel desk, a pharmacy, a restaurant, a computer
 * that will not log in. Where British and American English use a different
 * word for the same thing, the note says so: an A2 learner meets both.
 */

const TRAVEL = words('a2', 'travel', [
  ['check in', 'ˌtʃek ˈɪn', 'v', 'يسجّل الوصول / يسجّل للرحلة', 'We need to check in two hours before the flight.', 'As a noun or adjective it takes a hyphen: the check-in desk.'],
  ['boarding pass', 'ˈbɔː.dɪŋ ˌpɑːs', 'n', 'بطاقة الصعود إلى الطائرة', 'Please show your boarding pass at the gate.'],
  ['gate', 'ɡeɪt', 'n', 'بوابة', 'The flight to Istanbul leaves from gate 12.'],
  ['departure', 'dɪˈpɑː.tʃə', 'n', 'مغادرة / إقلاع', 'Check the departures board for your gate.'],
  ['arrival', 'əˈraɪ.vəl', 'n', 'وصول', 'Our arrival time is 6.30 in the morning.', 'British English writes times with a full stop (6.30), American with a colon (6:30).'],
  ['customs', 'ˈkʌs.təmz', 'n', 'الجمارك', 'We waited an hour at customs.'],
  ['seat', 'siːt', 'n', 'مقعد', 'Would you like a window seat or an aisle seat?'],
  ['passenger', 'ˈpæs.ɪn.dʒə', 'n', 'راكب', 'All passengers must show their passports.'],
  ['suitcase', 'ˈsuːt.keɪs', 'n', 'حقيبة سفر', 'My suitcase is too heavy to carry.'],
  ['return ticket', 'rɪˌtɜːn ˈtɪk.ɪt', 'n', 'تذكرة ذهاب وعودة', 'A return ticket to Mosul, please.', 'American English: round-trip ticket. A one-way ticket is a "single" in Britain.'],
  ['timetable', 'ˈtaɪmˌteɪ.bəl', 'n', 'جدول المواعيد', 'Check the bus timetable before you leave.', 'Also a school timetable. American English often says "schedule".'],
  ['underground', 'ˈʌn.də.ɡraʊnd', 'n', 'قطار الأنفاق', 'The underground is the fastest way across London.', 'American English: subway. Londoners call it "the Tube".'],
  ['petrol', 'ˈpet.rəl', 'n', 'بنزين', 'We need to stop for petrol.', 'American English: gas or gasoline.'],
  ['traffic lights', 'ˈtræf.ɪk ˌlaɪts', 'n', 'إشارة المرور', 'Turn left at the traffic lights.'],
  ['reception', 'rɪˈsep.ʃən', 'n', 'الاستقبال', 'Leave your key at reception.', 'No article in "at reception" in British English.'],
  ['single room', 'ˌsɪŋ.ɡəl ˈruːm', 'n', 'غرفة لشخص واحد', "I'd like a single room for two nights."],
  ['double room', 'ˌdʌb.əl ˈruːm', 'n', 'غرفة لشخصين', 'Is breakfast included with the double room?'],
  ['reservation', 'ˌrez.əˈveɪ.ʃən', 'n', 'حجز', 'I have a reservation under the name Hassan.', '"Booking" is just as common in British English.'],
  ['view', 'vjuː', 'n', 'إطلالة / منظر', 'The room has a lovely view of the citadel.'],
]);

const MONEY = words('a2', 'money', [
  ['coin', 'kɔɪn', 'n', 'قطعة نقدية', 'Have you got a coin for the machine?'],
  ['cash machine', 'ˈkæʃ məˌʃiːn', 'n', 'صرّاف آلي', 'Is there a cash machine near here?', 'Also ATM, the usual American word.'],
  ['wallet', 'ˈwɒl.ɪt', 'n', 'محفظة', "I've left my wallet at home."],
  ['checkout', 'ˈtʃek.aʊt', 'n', 'صندوق الدفع', 'There was a long queue at the checkout.'],
  ['bargain', 'ˈbɑː.ɡɪn', 'n', 'صفقة رابحة', "Only five thousand? That's a bargain!", 'Also a verb: to bargain in the market.'],
  ['shopping centre', 'ˈʃɒp.ɪŋ ˌsen.tə', 'n', 'مركز تسوّق', 'The new shopping centre opens on Friday.', 'American English: mall.'],
  ['exchange rate', 'ɪksˈtʃeɪndʒ ˌreɪt', 'n', 'سعر الصرف', "What's the exchange rate for dollars today?"],
]);

const HEALTH = words('a2', 'health', [
  ['pharmacy', 'ˈfɑː.mə.si', 'n', 'صيدلية', 'The pharmacy on the corner is open all night.', 'In Britain "the chemist\'s" means the same.'],
  ['allergy', 'ˈæl.ə.dʒi', 'n', 'حساسية', 'I have an allergy to nuts.', "The adjective is allergic: I'm allergic to nuts."],
  ['temperature', 'ˈtem.prə.tʃə', 'n', 'درجة الحرارة', 'The nurse took my temperature.', '"I\'ve got a temperature" means a fever.'],
  ['sore throat', 'ˌsɔː ˈθrəʊt', 'n', 'التهاب الحلق', "I've got a sore throat and a cough."],
  ['flu', 'fluː', 'n', 'إنفلونزا', 'Half the office is off with flu.'],
  ['x-ray', 'ˈeks.reɪ', 'n', 'صورة أشعة', 'The doctor sent me for an X-ray.'],
  ['blood', 'blʌd', 'n', 'دم', 'They took a blood sample this morning.'],
  ['sick', 'sɪk', 'adj', 'مريض / يشعر بالغثيان', 'I feel sick — I think it was the fish.', 'In British English "sick" often means about to vomit; "ill" is the general word.'],
  ['tablet', 'ˈtæb.lət', 'n', 'قرص دواء / جهاز لوحي', 'Take one tablet three times a day.', 'Also a small computer with a touch screen.'],
  ['emergency', 'ɪˈmɜː.dʒən.si', 'n', 'حالة طوارئ', 'This is an emergency — please hurry!'],
  ['check-up', 'ˈtʃek.ʌp', 'n', 'فحص طبي دوري', 'I go to the dentist for a check-up twice a year.'],
]);

const STUDY = words('a2', 'study', [
  ['university', 'ˌjuː.nɪˈvɜː.sə.ti', 'n', 'جامعة', 'My sister is at university in Sulaymaniyah.', 'British "at university"; American "in college".'],
  ['course', 'kɔːs', 'n', 'دورة / مقرّر', "I'm doing an English course in the evenings."],
  ['term', 'tɜːm', 'n', 'فصل دراسي', 'The summer term ends in June.', '"Semester" is the usual word in the US and in many universities.'],
  ['library', 'ˈlaɪ.brər.i', 'n', 'مكتبة (للإعارة)', 'I study in the library after class.', 'False friend: a shop that sells books is a bookshop, not a library.'],
  ['mark', 'mɑːk', 'n', 'علامة / درجة', 'I got good marks in maths.', 'American English: grade.'],
  ['pass', 'pɑːs', 'v', 'ينجح (في امتحان)', 'Did you pass your driving test?', 'To pass is to succeed. To "take" or "sit" an exam is just to do it.'],
  ['break', 'breɪk', 'n', 'استراحة', 'We have a twenty-minute break at eleven.'],
  ['uniform', 'ˈjuː.nɪ.fɔːm', 'n', 'زيّ موحّد', 'The children wear a blue uniform.'],
]);

const TECHNOLOGY = words('a2', 'technology', [
  ['computer', 'kəmˈpjuː.tə', 'n', 'حاسوب', 'I use the computer at work all day.'],
  ['laptop', 'ˈlæp.tɒp', 'n', 'حاسوب محمول', 'My laptop battery lasts five hours.'],
  ['printer', 'ˈprɪn.tə', 'n', 'طابعة', 'The printer has run out of paper.'],
  ['mouse', 'maʊs', 'n', 'فأرة (الحاسوب)', 'Click the left button on the mouse.', 'Also the animal. For computers the plural can be mice or mouses.'],
  ['email', 'ˈiː.meɪl', 'n', 'بريد إلكتروني', "I'll send you an email with the details.", "Also a verb: I'll email you."],
  ['internet', 'ˈɪn.tə.net', 'n', 'الإنترنت', 'The internet is down again.', 'Usually with "the": on the internet.'],
  ['wifi', 'ˈwaɪ.faɪ', 'n', 'شبكة لاسلكية (واي فاي)', "What's the wifi password?", 'Also written Wi-Fi.'],
  ['search', 'sɜːtʃ', 'v', 'يبحث', "Search for the hotel's name online.", 'search FOR the thing you want: search for a job.'],
  ['click', 'klɪk', 'v', 'ينقر', 'Click on the link to open the page.'],
  ['install', 'ɪnˈstɔːl', 'v', 'يثبّت (برنامجًا)', 'You need to install the app first.'],
  ['log in', 'ˌlɒɡ ˈɪn', 'v', 'يسجّل الدخول', "I can't log in — I've forgotten my password.", 'As a noun or adjective it is one word: your login details.'],
  ['account', 'əˈkaʊnt', 'n', 'حساب', 'Create an account with your email address.', 'Also a bank account.'],
  ['photo', 'ˈfəʊ.təʊ', 'n', 'صورة', 'Can you send me the photos from the wedding?'],
  ['mobile phone', 'ˌməʊ.baɪl ˈfəʊn', 'n', 'هاتف جوّال', 'Please switch off your mobile phone.', 'American English: cell phone. Often just "mobile" or "phone".'],
]);

const NATURE = words('a2', 'nature', [
  ['forest', 'ˈfɒr.ɪst', 'n', 'غابة', 'The forest is full of oak trees.'],
  ['desert', 'ˈdez.ət', 'n', 'صحراء', 'It gets very cold in the desert at night.', 'Stress on the first syllable. DESSERT, the sweet course, is stressed on the second.'],
  ['field', 'fiːld', 'n', 'حقل', 'The fields are green after the rain.'],
  ['island', 'ˈaɪ.lənd', 'n', 'جزيرة', 'We took a boat to the island.', 'The s is silent.'],
  ['season', 'ˈsiː.zən', 'n', 'فصل (من فصول السنة)', 'Spring is my favourite season.'],
  ['spring', 'sprɪŋ', 'n', 'الربيع', 'The hills are covered in flowers in spring.'],
  ['summer', 'ˈsʌm.ə', 'n', 'الصيف', 'Summer in Basra is extremely hot.'],
  ['autumn', 'ˈɔː.təm', 'n', 'الخريف', 'The leaves turn yellow in autumn.', 'American English: fall. The n is silent.'],
  ['winter', 'ˈwɪn.tə', 'n', 'الشتاء', 'It snows in the mountains in winter.'],
]);

const FOOD = words('a2', 'food', [
  ['tip', 'tɪp', 'n', 'بقشيش', 'We left a tip for the waiter.', 'Also a piece of advice: a useful tip.'],
  ['takeaway', 'ˈteɪk.ə.weɪ', 'n', 'وجبة جاهزة للأخذ', "Let's get a takeaway tonight.", 'American English: takeout.'],
  ['portion', 'ˈpɔː.ʃən', 'n', 'حصّة / طبق', 'The portions in this restaurant are huge.'],
  ['bitter', 'ˈbɪt.ə', 'adj', 'مُرّ', 'This coffee is very bitter.'],
  ['sour', 'ˈsaʊ.ə', 'adj', 'حامض', 'Green apples are a little sour.'],
  ['salty', 'ˈsɔːl.ti', 'adj', 'مالح', 'The soup is too salty.'],
  ['fresh', 'freʃ', 'adj', 'طازج', 'The fish is fresh from the market.'],
  ['napkin', 'ˈnæp.kɪn', 'n', 'منديل المائدة', 'Could we have some napkins, please?'],
  ['slice', 'slaɪs', 'n', 'شريحة', 'Can I have a slice of cake?'],
]);

const JOBS = words('a2', 'jobs', [
  ['accountant', 'əˈkaʊn.tənt', 'n', 'محاسب', 'Our accountant checks the bills every month.'],
  ['pharmacist', 'ˈfɑː.mə.sɪst', 'n', 'صيدلاني', 'Ask the pharmacist which tablets to take.'],
  ['mechanic', 'məˈkæn.ɪk', 'n', 'ميكانيكي', 'The mechanic fixed my car in an hour.'],
  ['electrician', 'ˌel.ɪkˈtrɪʃ.ən', 'n', 'كهربائي', 'We need an electrician — the lights keep going off.'],
  ['plumber', 'ˈplʌm.ə', 'n', 'سبّاك', 'Call a plumber; the kitchen sink is leaking.', 'The b is silent.'],
  ['journalist', 'ˈdʒɜː.nə.lɪst', 'n', 'صحفي', 'She works as a journalist for a local TV channel.'],
  ['architect', 'ˈɑː.kɪ.tekt', 'n', 'مهندس معماري', 'The architect designed the new library.', 'The ch is a k sound.'],
  ['receptionist', 'rɪˈsep.ʃən.ɪst', 'n', 'موظف استقبال', 'The receptionist gave us our room keys.'],
  ['translator', 'trænzˈleɪ.tə', 'n', 'مترجم', 'He works as a translator from Arabic into English.', 'A translator works on written text; an interpreter translates speech.'],
  ['unemployed', 'ˌʌn.ɪmˈplɔɪd', 'adj', 'عاطل عن العمل', 'He has been unemployed since March.'],
]);

const GREETINGS = words('a2', 'greetings', [
  ['congratulations', 'kənˌɡrætʃ.əˈleɪ.ʃənz', 'excl', 'تهانينا', 'Congratulations on your new job!', 'Always plural, and followed by "on".'],
  ['good luck', 'ˌɡʊd ˈlʌk', 'excl', 'حظًا موفقًا', 'Good luck with your exam tomorrow!'],
  ['take care', 'ˌteɪk ˈkeə', 'phr', 'اعتنِ بنفسك', 'Bye, Sara — take care!', 'A warm way to say goodbye to someone you know.'],
  ['never mind', 'ˌnev.ə ˈmaɪnd', 'phr', 'لا بأس / لا يهمّ', 'I forgot the book. — Never mind, bring it tomorrow.'],
  ['pardon', 'ˈpɑː.dən', 'excl', 'عفوًا؟ (لم أسمع)', 'Pardon? Could you say that again?', 'A polite way to ask someone to repeat. "Sorry?" works too; "What?" can sound rude.'],
]);

const CULTURE = words('a2', 'culture', [
  ['festival', 'ˈfes.tɪ.vəl', 'n', 'مهرجان', 'The city holds a music festival every summer.'],
  ['wedding', 'ˈwed.ɪŋ', 'n', 'حفل زفاف', "My cousin's wedding is next month."],
  ['tradition', 'trəˈdɪʃ.ən', 'n', 'تقليد', "It's a family tradition to eat together on Friday."],
  ['celebrate', 'ˈsel.ə.breɪt', 'v', 'يحتفل', 'We celebrate Newroz on 21 March.'],
  ['invite', 'ɪnˈvaɪt', 'v', 'يدعو', 'They invited us to dinner on Saturday.', 'The noun is "invitation"; "an invite" is informal.'],
  ['gift', 'ɡɪft', 'n', 'هدية', 'We brought a small gift for the host.', '"Present" means the same and is more usual in speech.'],
]);

const NUMBERS = words('a2', 'numbers', [
  ['percent', 'pəˈsent', 'n', 'بالمئة', 'Ninety percent of the students passed.', 'British English often writes "per cent" as two words.'],
  ['quarter', 'ˈkwɔː.tə', 'n', 'ربع', 'A quarter of the class is from Erbil.', 'In telling the time: quarter past three (3.15).'],
  ['double', 'ˈdʌb.əl', 'adj', 'مضاعف', 'The price is double what it was last year.'],
  ['total', 'ˈtəʊ.təl', 'n', 'المجموع', 'The total comes to forty thousand dinars.'],
  ['subtract', 'səbˈtrækt', 'v', 'يطرح', 'Subtract the discount from the price.'],
  ['multiply', 'ˈmʌl.tɪ.plaɪ', 'v', 'يضرب (في الحساب)', 'Multiply the width by the length.'],
  ['divide', 'dɪˈvaɪd', 'v', 'يقسم', 'Divide the bill between the four of us.'],
  ['times', 'taɪmz', 'prep', 'مضروبًا في', 'Three times four is twelve.'],
  ['calculate', 'ˈkæl.kjə.leɪt', 'v', 'يحسب', 'Can you calculate the cost of the trip?'],
]);

export const A2_EXPANSION_WORDS: Word[] = [
  ...TRAVEL, ...MONEY, ...HEALTH, ...STUDY, ...TECHNOLOGY, ...NATURE, ...FOOD,
  ...JOBS, ...GREETINGS, ...CULTURE, ...NUMBERS,
];
