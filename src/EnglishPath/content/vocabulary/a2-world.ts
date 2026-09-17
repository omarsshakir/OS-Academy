import { words } from '../helpers';

/**
 * A2 vocabulary, part two: work, travel, technology, free time and the
 * adjectives and linking words that let a learner describe and compare
 * instead of only naming.
 */

export const A2_WORK = words('a2', 'work', [
  ['colleague', 'ˈkɒl.iːɡ', 'n', 'زميل عمل', 'My colleagues are easy to work with.'],
  ['manager', 'ˈmæn.ɪ.dʒə', 'n', 'مدير', 'Ask the manager about the shift.'],
  ['meeting', 'ˈmiː.tɪŋ', 'n', 'اجتماع', 'The meeting starts at ten.'],
  ['salary', 'ˈsæl.ər.i', 'n', 'راتب', 'The salary is paid monthly.'],
  ['experience', 'ɪkˈspɪə.ri.əns', 'n', 'خبرة', 'She has five years of experience.', 'Uncountable for work history.'],
  ['interview', 'ˈɪn.tə.vjuː', 'n', 'مقابلة', 'The interview lasted an hour.'],
  ['application', 'ˌæp.lɪˈkeɪ.ʃən', 'n', 'طلب توظيف', 'I sent the application yesterday.'],
  ['deadline', 'ˈded.laɪn', 'n', 'موعد نهائي', 'The deadline is Friday.'],
  ['task', 'tɑːsk', 'n', 'مهمة', 'I finished the last task this morning.'],
  ['shift', 'ʃɪft', 'n', 'مناوبة', 'He works the night shift.'],
  ['employ', 'ɪmˈplɔɪ', 'v', 'يوظّف', 'The company employs forty people.'],
  ['apply', 'əˈplaɪ', 'v', 'يتقدّم بطلب', 'I applied for a job at the hospital.', 'apply for a job, apply to a company.'],
  ['earn', 'ɜːn', 'v', 'يكسب', 'She earns more than she did last year.'],
  ['retire', 'rɪˈtaɪə', 'v', 'يتقاعد', 'He retired at sixty.'],
  ['busy', 'ˈbɪz.i', 'adj', 'مشغول', 'I am busy until four.'],
  ['available', 'əˈveɪ.lə.bəl', 'adj', 'متاح', 'Are you available on Thursday?'],
]);

export const A2_TRAVEL = words('a2', 'travel', [
  ['journey', 'ˈdʒɜː.ni', 'n', 'رحلة (تنقل)', 'The journey takes four hours.', 'Journey = the travelling; trip = the whole outing.'],
  ['flight', 'flaɪt', 'n', 'رحلة جوية', 'Our flight was delayed.'],
  ['delay', 'dɪˈleɪ', 'n', 'تأخير', 'There was a long delay at the border.'],
  ['platform', 'ˈplæt.fɔːm', 'n', 'رصيف القطار', 'The train leaves from platform four.'],
  ['abroad', 'əˈbrɔːd', 'adv', 'في الخارج', 'They live abroad now.', 'No preposition: go abroad, not "go to abroad".'],
  ['border', 'ˈbɔː.də', 'n', 'حدود', 'We crossed the border at noon.'],
  ['visa', 'ˈviː.zə', 'n', 'تأشيرة', 'My visa expires in March.'],
  ['booking', 'ˈbʊk.ɪŋ', 'n', 'حجز', 'I have a booking for two nights.'],
  ['guest', 'ɡest', 'n', 'ضيف', 'The hotel was full of guests.'],
  ['currency', 'ˈkʌr.ən.si', 'n', 'عملة', 'Where can I change currency?'],
  ['sightseeing', 'ˈsaɪtˌsiː.ɪŋ', 'n', 'جولة سياحية', 'We did some sightseeing in the old city.'],
  ['souvenir', 'ˌsuː.vənˈɪə', 'n', 'تذكار', 'I bought a small souvenir.'],
  ['pack', 'pæk', 'v', 'يحزم', 'I packed the night before.'],
  ['land', 'lænd', 'v', 'يهبط', 'The plane lands at six.'],
  ['miss', 'mɪs', 'v', 'يفوّت', 'We missed the last bus.'],
  ['crowded', 'ˈkraʊ.dɪd', 'adj', 'مزدحم', 'The station was crowded.'],
]);

export const A2_TECHNOLOGY = words('a2', 'technology', [
  ['screen', 'skriːn', 'n', 'شاشة', 'The screen is cracked.'],
  ['keyboard', 'ˈkiː.bɔːd', 'n', 'لوحة مفاتيح', 'My keyboard stopped working.'],
  ['password', 'ˈpɑːs.wɜːd', 'n', 'كلمة مرور', 'I forgot my password again.'],
  ['message', 'ˈmes.ɪdʒ', 'n', 'رسالة', 'Send me a message when you arrive.'],
  ['file', 'faɪl', 'n', 'ملف', 'The file is too large to send.'],
  ['website', 'ˈweb.saɪt', 'n', 'موقع إلكتروني', 'Their website is very slow.'],
  ['app', 'æp', 'n', 'تطبيق', 'There is an app for the bus times.'],
  ['charger', 'ˈtʃɑː.dʒə', 'n', 'شاحن', 'Has anyone seen my charger?'],
  ['battery', 'ˈbæt.ər.i', 'n', 'بطارية', 'My battery is at five per cent.'],
  ['download', 'ˌdaʊnˈləʊd', 'v', 'ينزّل', 'Download the form from the website.'],
  ['upload', 'ˌʌpˈləʊd', 'v', 'يرفع', 'Upload your photo here.'],
  ['connect', 'kəˈnekt', 'v', 'يتصل', 'I cannot connect to the wifi.'],
  ['update', 'ˌʌpˈdeɪt', 'v', 'يحدّث', 'Update the app and try again.', 'Noun: an UPdate. Verb: to upDATE.'],
  ['delete', 'dɪˈliːt', 'v', 'يحذف', 'I deleted the message by mistake.'],
  ['online', 'ˌɒnˈlaɪn', 'adj', 'عبر الإنترنت', 'I bought the tickets online.'],
]);

export const A2_FREE_TIME = words('a2', 'sport', [
  ['hobby', 'ˈhɒb.i', 'n', 'هواية', 'Photography is her main hobby.'],
  ['team', 'tiːm', 'n', 'فريق', 'Which team do you support?'],
  ['match', 'mætʃ', 'n', 'مباراة', 'The match starts at nine.'],
  ['gym', 'dʒɪm', 'n', 'صالة رياضية', 'I go to the gym twice a week.'],
  ['swimming', 'ˈswɪm.ɪŋ', 'n', 'سباحة', 'Swimming is good for your back.'],
  ['cycling', 'ˈsaɪ.klɪŋ', 'n', 'ركوب الدراجة', 'Cycling to work takes twenty minutes.'],
  ['concert', 'ˈkɒn.sət', 'n', 'حفل موسيقي', 'We went to a concert on Saturday.'],
  ['film', 'fɪlm', 'n', 'فيلم', 'The film was three hours long.', 'American English: movie.'],
  ['series', 'ˈsɪə.riːz', 'n', 'مسلسل', 'I am watching a series about doctors.', 'Same in singular and plural.'],
  ['novel', 'ˈnɒv.əl', 'n', 'رواية', 'She is reading a novel in English.'],
  ['join', 'dʒɔɪn', 'v', 'ينضم', 'He joined a running club.'],
  ['practise', 'ˈpræk.tɪs', 'v', 'يتمرن', 'I practise speaking every evening.', 'UK: practise (verb), practice (noun). US: practice for both.'],
  ['win', 'wɪn', 'v', 'يفوز', 'They won three to one.'],
  ['lose', 'luːz', 'v', 'يخسر', 'We lost the first game.'],
  ['enjoy', 'ɪnˈdʒɔɪ', 'v', 'يستمتع', 'I enjoy walking in the evening.', 'enjoy + -ing, never "enjoy to".'],
]);

export const A2_DESCRIBING = words('a2', 'feelings', [
  ['friendly', 'ˈfrend.li', 'adj', 'ودود', 'The staff were very friendly.'],
  ['polite', 'pəˈlaɪt', 'adj', 'مهذب', 'He is always polite to customers.'],
  ['patient', 'ˈpeɪ.ʃənt', 'adj', 'صبور', 'A good teacher is patient.', 'Also a noun: a hospital patient.'],
  ['honest', 'ˈɒn.ɪst', 'adj', 'صادق', 'She gave an honest answer.', 'Silent h: an honest man.'],
  ['confident', 'ˈkɒn.fɪ.dənt', 'adj', 'واثق', 'He is confident about the exam.'],
  ['nervous', 'ˈnɜː.vəs', 'adj', 'متوتر', 'I was nervous before the interview.'],
  ['bored', 'bɔːd', 'adj', 'ملول', 'The children were bored.', 'Bored = how you feel; boring = what caused it.'],
  ['boring', 'ˈbɔː.rɪŋ', 'adj', 'ممل', 'It was a boring film.'],
  ['excited', 'ɪkˈsaɪ.tɪd', 'adj', 'متحمس', 'She is excited about the trip.'],
  ['surprised', 'səˈpraɪzd', 'adj', 'متفاجئ', 'I was surprised to see him there.'],
  ['quiet', 'ˈkwaɪ.ət', 'adj', 'هادئ', 'It is a quiet street.', 'Not the same as quite /kwaɪt/.'],
  ['noisy', 'ˈnɔɪ.zi', 'adj', 'صاخب', 'The café was too noisy to talk.'],
  ['similar', 'ˈsɪm.ɪ.lə', 'adj', 'مشابه', 'The two cities are similar.', 'similar to something.'],
  ['different', 'ˈdɪf.ər.ənt', 'adj', 'مختلف', 'Life here is different from home.', 'different from (UK) / different than (US).'],
]);

export const A2_LINKING = words('a2', 'function', [
  ['so', 'səʊ', 'conj', 'لذلك', 'It was raining, so we stayed in.'],
  ['although', 'ɔːlˈðəʊ', 'conj', 'رغم أن', 'Although it was late, we walked home.'],
  ['however', 'haʊˈev.ə', 'adv', 'لكن', 'The flat is small. However, it is cheap.', 'Starts a new sentence, with a comma after it.'],
  ['then', 'ðen', 'adv', 'ثم', 'We had dinner and then watched a film.'],
  ['suddenly', 'ˈsʌd.ən.li', 'adv', 'فجأة', 'Suddenly the lights went out.'],
  ['after', 'ˈɑːf.tə', 'prep', 'بعد', 'After the meeting, I called you.'],
  ['before', 'bɪˈfɔː', 'prep', 'قبل', 'Call me before you leave.'],
  ['while', 'waɪl', 'conj', 'بينما', 'The phone rang while I was cooking.'],
  ['until', 'ənˈtɪl', 'prep', 'حتى', 'Wait until the light turns green.'],
  ['during', 'ˈdjʊə.rɪŋ', 'prep', 'خلال', 'It rained during the night.', 'During + noun; while + clause.'],
  ['both', 'bəʊθ', 'det', 'كلاهما', 'Both brothers work here.'],
  ['neither', 'ˈnaɪ.ðə', 'det', 'لا أحد منهما', 'Neither answer was correct.'],
  ['enough', 'ɪˈnʌf', 'adv', 'كافٍ', 'This is big enough.', 'After an adjective: big enough. Before a noun: enough time.'],
  ['almost', 'ˈɔːl.məʊst', 'adv', 'تقريبًا', 'We are almost there.'],
  ['already', 'ɔːlˈred.i', 'adv', 'بالفعل', 'They have already eaten.'],
  ['still', 'stɪl', 'adv', 'ما زال', 'He is still waiting.'],
  ['yet', 'jet', 'adv', 'بعد (في الأسئلة والنفي)', 'Have you finished yet?'],
  ['probably', 'ˈprɒb.ə.bli', 'adv', 'على الأرجح', 'It will probably rain.'],
  ['maybe', 'ˈmeɪ.bi', 'adv', 'ربما', 'Maybe we should leave now.'],
]);

export const A2_WORLD_WORDS = [
  ...A2_WORK, ...A2_TRAVEL, ...A2_TECHNOLOGY, ...A2_FREE_TIME, ...A2_DESCRIBING, ...A2_LINKING,
];
