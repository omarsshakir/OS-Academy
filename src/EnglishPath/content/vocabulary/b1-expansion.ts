import { words } from '../helpers';
import type { Word } from '../types';

/**
 * B1, third pass: university, the workplace and the computer on the desk.
 *
 * B1 is where English stops being for shops and starts being for study and
 * work, so this set is weighted towards the words of a registration office, a
 * team email and a settings menu. The idioms are the ones a B1 learner hears
 * every week from colleagues — not decorative ones from a phrasebook.
 */

const UNIVERSITY = words('b1', 'study', [
  ['lecture', 'ˈlek.tʃə', 'n', 'محاضرة', 'The first lecture starts at nine.', 'A lecture is a talk to many students; a lesson is a class at school.'],
  ['lecturer', 'ˈlek.tʃər.ə', 'n', 'محاضر', 'Our lecturer puts the slides online after class.'],
  ['professor', 'prəˈfes.ə', 'n', 'أستاذ جامعي (بروفيسور)', 'Professor Karim supervises my research.', 'In Britain only the most senior academics are professors; in the US the word covers most university teachers.'],
  ['enrol', 'ɪnˈrəʊl', 'v', 'يسجّل (في جامعة أو دورة)', 'You can enrol online until 30 September.', 'American spelling: enroll.', 'enrolled, enrolling'],
  ['graduate', 'ˈɡrædʒ.u.eɪt', 'v', 'يتخرّج', 'She graduated in engineering last year.', 'The noun sounds different: a graduate (ˈɡrædʒ.u.ət).'],
  ['scholarship', 'ˈskɒl.ə.ʃɪp', 'n', 'منحة دراسية', 'He won a scholarship to study in Germany.'],
  ['tuition fees', 'tjuˈɪʃ.ən ˌfiːz', 'n', 'الرسوم الدراسية', 'Tuition fees have gone up again.'],
  ['campus', 'ˈkæm.pəs', 'n', 'الحرم الجامعي', "There's a café in the middle of the campus."],
  ['seminar', 'ˈsem.ɪ.nɑː', 'n', 'حلقة نقاش (سمينار)', 'We discuss the readings in the Thursday seminar.'],
  ['tutor', 'ˈtjuː.tə', 'n', 'مرشد أكاديمي / مدرّس خصوصي', 'My tutor helped me plan my essay.'],
  ['dissertation', 'ˌdɪs.əˈteɪ.ʃən', 'n', 'رسالة تخرّج / أطروحة', 'My dissertation is about water use in farming.', 'In Britain a dissertation is usually for a bachelor\'s or master\'s degree; a PhD has a thesis.'],
  ['plagiarism', 'ˈpleɪ.dʒər.ɪ.zəm', 'n', 'الانتحال (السرقة العلمية)', 'Copying from a website without a reference is plagiarism.'],
  ['attendance', 'əˈten.dəns', 'n', 'الحضور (المواظبة)', 'Attendance at seminars is checked every week.'],
  ['compulsory', 'kəmˈpʌl.sər.i', 'adj', 'إلزامي', 'English is compulsory in the first year.'],
  ['optional', 'ˈɒp.ʃən.əl', 'adj', 'اختياري', 'The extra reading is optional.'],
  ["bachelor's degree", 'ˈbætʃ.əl.əz dɪˌɡriː', 'n', 'شهادة البكالوريوس', "He has a bachelor's degree in law."],
  ["master's degree", 'ˈmɑː.stəz dɪˌɡriː', 'n', 'شهادة الماجستير', "She's doing a master's degree in public health."],
]);

const WORKPLACE = words('b1', 'business', [
  ['agenda', 'əˈdʒen.də', 'n', 'جدول الأعمال', "What's on the agenda for today's meeting?", 'False friend: an agenda is the list of topics for a meeting, not a diary.'],
  ['feedback', 'ˈfiːd.bæk', 'n', 'ملاحظات / تقييم', 'Thanks for the feedback on my report.', 'Uncountable: some feedback, a piece of feedback — never "feedbacks".'],
  ['schedule', 'ˈʃedʒ.uːl', 'n', 'جدول زمني', 'The project is behind schedule.', 'British ˈʃedʒ.uːl; American ˈskedʒ.uːl.'],
  ['presentation', 'ˌprez.ənˈteɪ.ʃən', 'n', 'عرض تقديمي', 'I have to give a presentation on Monday.', 'You GIVE or DO a presentation, not "make" one.'],
  ['report', 'rɪˈpɔːt', 'n', 'تقرير', 'Please send me the report by Friday.'],
  ['CV', 'ˌsiː ˈviː', 'n', 'سيرة ذاتية', 'Send your CV and a cover letter.', 'American English: résumé.'],
  ['cover letter', 'ˈkʌv.ə ˌlet.ə', 'n', 'رسالة تعريفية (مرافقة للسيرة الذاتية)', 'Keep your cover letter to one page.', 'British English also says "covering letter".'],
  ['attach', 'əˈtætʃ', 'v', 'يُرفق', "I've attached the file to this email."],
  ['forward', 'ˈfɔː.wəd', 'v', 'يعيد إرسال (رسالة)', 'Could you forward me the invitation?'],
  ['reply', 'rɪˈplaɪ', 'v', 'يردّ', "Sorry I didn't reply sooner.", 'reply TO an email — or answer an email, with no preposition.'],
  ['remind', 'rɪˈmaɪnd', 'v', 'يذكّر', 'Can you remind me about the meeting?', 'remind someone ABOUT something, or remind someone TO do something.'],
  ['follow up', 'ˌfɒl.əʊ ˈʌp', 'v', 'يتابع', "I'll follow up with the client tomorrow.", 'As a noun: a follow-up email.'],
  ['employer', 'ɪmˈplɔɪ.ə', 'n', 'صاحب العمل', 'My employer pays for the training.'],
  ['employee', 'ɪmˈplɔɪ.iː', 'n', 'موظّف', 'The company has two hundred employees.'],
  ['part-time', 'ˌpɑːtˈtaɪm', 'adj', 'بدوام جزئي', 'She has a part-time job at the weekend.'],
  ['full-time', 'ˌfʊlˈtaɪm', 'adj', 'بدوام كامل', 'He works full-time in a bank.'],
  ['sick leave', 'ˈsɪk ˌliːv', 'n', 'إجازة مرضية', "She's on sick leave this week."],
  ['annual leave', 'ˌæn.ju.əl ˈliːv', 'n', 'إجازة سنوية', "I've got ten days of annual leave left."],
]);

const COMPUTERS = words('b1', 'technology', [
  ['software', 'ˈsɒft.weə', 'n', 'برمجيات', 'The office uses new accounting software.', 'Uncountable: a piece of software, never "softwares".'],
  ['hardware', 'ˈhɑːd.weə', 'n', 'العتاد (المكوّنات المادية)', 'The software is fine; the problem is the hardware.'],
  ['device', 'dɪˈvaɪs', 'n', 'جهاز', 'You can use the app on any device.'],
  ['settings', 'ˈset.ɪŋz', 'n', 'الإعدادات', 'Change the language in the settings.'],
  ['storage', 'ˈstɔː.rɪdʒ', 'n', 'مساحة التخزين', 'My phone has run out of storage.'],
  ['cloud storage', 'ˌklaʊd ˈstɔː.rɪdʒ', 'n', 'التخزين السحابي', 'I keep all my photos in cloud storage.'],
  ['back up', 'ˌbæk ˈʌp', 'v', 'ينسخ احتياطيًا', 'Back up your files before you update the system.', 'The noun is one word: a backup.'],
  ['crash', 'kræʃ', 'v', 'يتعطّل فجأة', 'My laptop crashed and I lost my work.', 'Also a road accident: a car crash.'],
  ['attachment', 'əˈtætʃ.mənt', 'n', 'مرفق', 'The attachment is too big to send.'],
  ['browser', 'ˈbraʊ.zə', 'n', 'متصفّح', 'Open the link in a different browser.'],
  ['search engine', 'ˈsɜːtʃ ˌen.dʒɪn', 'n', 'محرّك بحث', 'Type the question into a search engine.'],
  ['username', 'ˈjuː.zə.neɪm', 'n', 'اسم المستخدم', 'Your username is your email address.'],
  ['screenshot', 'ˈskriːn.ʃɒt', 'n', 'لقطة شاشة', 'Send me a screenshot of the error.'],
]);

const CULTURE = words('b1', 'culture', [
  ['custom', 'ˈkʌs.təm', 'n', 'عادة / عُرف', "It's a custom to take your shoes off at the door.", 'The plural "customs" is also the border check at an airport.'],
  ['heritage', 'ˈher.ɪ.tɪdʒ', 'n', 'تراث', 'The citadel is part of our heritage.'],
  ['generation', 'ˌdʒen.əˈreɪ.ʃən', 'n', 'جيل', 'Three generations live in the same house.'],
  ['religion', 'rɪˈlɪdʒ.ən', 'n', 'دين', 'People of every religion live in the old city.'],
  ['identity', 'aɪˈden.tə.ti', 'n', 'هوية', 'Language is a big part of our identity.', 'Also the card: an identity card (ID card).'],
  ['values', 'ˈvæl.juːz', 'n', 'القيم', 'My parents taught me strong values.'],
  ['hospitality', 'ˌhɒs.pɪˈtæl.ə.ti', 'n', 'كرم الضيافة', 'Kurdish hospitality is famous.'],
  ['respect', 'rɪˈspekt', 'n', 'احترام', 'Show respect to older people.', 'Also a verb: I respect your decision.'],
  ['folk music', 'ˈfəʊk ˌmjuː.zɪk', 'n', 'الموسيقى الشعبية', 'My grandfather loved folk music.'],
]);

const ENVIRONMENT = words('b1', 'environment', [
  ['global warming', 'ˌɡləʊ.bəl ˈwɔː.mɪŋ', 'n', 'الاحتباس الحراري', 'Global warming is making summers hotter.'],
  ['renewable', 'rɪˈnjuː.ə.bəl', 'adj', 'متجدّد', 'Solar power is a renewable source of energy.'],
  ['solar panel', 'ˌsəʊ.lə ˈpæn.əl', 'n', 'لوح شمسي', 'We put solar panels on the roof.'],
  ['emissions', 'iˈmɪʃ.ənz', 'n', 'الانبعاثات', 'Cars are a major source of emissions.'],
  ['wildlife', 'ˈwaɪld.laɪf', 'n', 'الحياة البرية', 'The new dam has affected local wildlife.'],
  ['plastic', 'ˈplæs.tɪk', 'n', 'بلاستيك', 'Try to use less plastic.'],
  ['dust storm', 'ˈdʌst ˌstɔːm', 'n', 'عاصفة ترابية', 'The dust storm closed the airport for a day.'],
]);

const MATHS = words('b1', 'numbers', [
  ['average', 'ˈæv.ər.ɪdʒ', 'n', 'المتوسّط / المعدّل', 'The average age of the students is twenty-two.'],
  ['percentage', 'pəˈsen.tɪdʒ', 'n', 'نسبة مئوية', 'A large percentage of the population is under thirty.'],
  ['fraction', 'ˈfræk.ʃən', 'n', 'كسر (في الرياضيات)', 'A half and a quarter are both fractions.'],
  ['decimal', 'ˈdes.ɪ.məl', 'n', 'عدد عشري', 'Write the answer as a decimal.', 'English uses a point, not a comma: 2.5 is "two point five".'],
  ['even number', 'ˌiː.vən ˈnʌm.bə', 'n', 'عدد زوجي', 'Four is an even number.'],
  ['odd number', 'ˌɒd ˈnʌm.bə', 'n', 'عدد فردي', 'Seven is an odd number.', '"Odd" on its own usually means strange.'],
  ['length', 'leŋθ', 'n', 'الطول', 'The length of the room is five metres.'],
  ['width', 'wɪtθ', 'n', 'العرض', 'Measure the width of the window.'],
  ['weight', 'weɪt', 'n', 'الوزن', "What's the weight limit for luggage?"],
]);

const IDIOMS = words('b1', 'idioms', [
  ['break the ice', 'ˌbreɪk ði ˈaɪs', 'phr', 'يكسر الجمود', 'I told a joke to break the ice.'],
  ['a piece of cake', 'ə ˌpiːs əv ˈkeɪk', 'phr', 'أمر سهل جدًا', 'The test was a piece of cake.', 'Informal.'],
  ['under the weather', 'ˌʌn.də ðə ˈweð.ə', 'phr', 'متوعّك قليلًا', "I'm feeling a bit under the weather today."],
  ['once in a blue moon', 'ˌwʌns ɪn ə ˌbluː ˈmuːn', 'phr', 'نادرًا جدًا', 'We only see each other once in a blue moon.'],
  ['call it a day', 'ˌkɔːl ɪt ə ˈdeɪ', 'phr', 'يكتفي بهذا القدر لليوم', "It's seven o'clock — let's call it a day."],
  ['get the hang of', 'ˌɡet ðə ˈhæŋ əv', 'phr', 'يتقن الشيء بعد التمرّن', "Driving is hard at first, but you'll get the hang of it."],
  ['keep an eye on', 'ˌkiːp ən ˈaɪ ɒn', 'phr', 'يراقب / ينتبه إلى', 'Can you keep an eye on my bag for a minute?'],
  ['cost an arm and a leg', 'ˌkɒst ən ˌɑːm ən ə ˈleɡ', 'phr', 'يكلّف مبلغًا باهظًا', 'That phone cost an arm and a leg.'],
  ['on the same page', 'ˌɒn ðə ˌseɪm ˈpeɪdʒ', 'phr', 'على فهم مشترك', "Before we start, let's make sure we're all on the same page."],
  ['the ball is in your court', 'ðə ˌbɔːl ɪz ɪn jɔː ˈkɔːt', 'phr', 'القرار الآن بيدك', "I've made my offer — the ball is in your court."],
  ['sit on the fence', 'ˌsɪt ɒn ðə ˈfens', 'phr', 'يتجنّب اتخاذ موقف', "You can't sit on the fence for ever — choose one."],
  ['back to square one', 'ˌbæk tə ˌskweə ˈwʌn', 'phr', 'العودة إلى نقطة البداية', "The plan failed, so we're back to square one."],
  ['hit the books', 'ˌhɪt ðə ˈbʊks', 'phr', 'يجتهد في المذاكرة', 'Exams start next week — time to hit the books.', 'Informal, and more American than British.'],
]);

export const B1_EXPANSION_WORDS: Word[] = [
  ...UNIVERSITY, ...WORKPLACE, ...COMPUTERS, ...CULTURE, ...ENVIRONMENT, ...MATHS, ...IDIOMS,
];
