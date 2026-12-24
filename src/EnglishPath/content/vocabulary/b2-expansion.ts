import { words } from '../helpers';
import type { Word } from '../types';

/**
 * B2, third pass: programming, cybersecurity, business and research.
 *
 * Many learners of this academy study programming in English, so the
 * computing set is written for them: the words a code review, an error
 * message or a security warning uses, each with the everyday meaning it is
 * borrowed from where that meaning is different. The research words are the
 * ones a first academic paper needs.
 */

const PROGRAMMING = words('b2', 'computing', [
  ['programming', 'ˈprəʊ.ɡræm.ɪŋ', 'n', 'البرمجة', 'She learned programming at university.', 'British English spells TV shows "programme" but computer software "program" — as American English does.'],
  ['programmer', 'ˈprəʊ.ɡræm.ə', 'n', 'مبرمج', 'The company is hiring two programmers.'],
  ['developer', 'dɪˈvel.ə.pə', 'n', 'مطوّر', 'Two developers worked through the night on the release.'],
  ['code', 'kəʊd', 'n', 'شيفرة برمجية (كود)', 'The code is easy to read.', 'Uncountable in this sense: some code, a line of code.'],
  ['source code', 'ˌsɔːs ˈkəʊd', 'n', 'الشيفرة المصدرية', 'The source code is available online.'],
  ['bug', 'bʌɡ', 'n', 'خلل برمجي', "There's a bug in the login page.", 'Also an insect, and informally a mild illness: a stomach bug.'],
  ['debug', 'ˌdiːˈbʌɡ', 'v', 'يتتبّع الأخطاء البرمجية ويصلحها', 'It took me two hours to debug the script.'],
  ['variable', 'ˈveə.ri.ə.bəl', 'n', 'متغيّر', "Store the user's name in a variable.", 'Also an adjective: variable weather (changeable).'],
  ['function', 'ˈfʌŋk.ʃən', 'n', 'دالّة (وظيفة برمجية)', 'This function returns the total price.', 'In everyday English, the function of something is its purpose.'],
  ['loop', 'luːp', 'n', 'حلقة تكرار', 'The loop runs once for every item in the list.'],
  ['condition', 'kənˈdɪʃ.ən', 'n', 'شرط', 'If the condition is true, the program prints a message.'],
  ['algorithm', 'ˈæl.ɡə.rɪ.ðəm', 'n', 'خوارزمية', 'The algorithm sorts the list in seconds.', 'From the name of the mathematician al-Khwarizmi, who wrote in Arabic in ninth-century Baghdad.'],
  ['database', 'ˈdeɪ.tə.beɪs', 'n', 'قاعدة بيانات', 'All customer orders are stored in a database.'],
  ['server', 'ˈsɜː.və', 'n', 'خادم', 'The website is down because the server crashed.'],
  ['syntax', 'ˈsɪn.tæks', 'n', 'قواعد الكتابة (في لغة برمجة)', 'A missing bracket is a syntax error.'],
  ['deploy', 'dɪˈplɔɪ', 'v', 'ينشر (تطبيقًا على الخادم)', 'We deploy a new version every Friday.', 'In everyday English it means to send soldiers or resources somewhere.'],
  ['version', 'ˈvɜː.ʃən', 'n', 'إصدار / نسخة', 'Update to the latest version of the app.'],
  ['open source', 'ˌəʊ.pən ˈsɔːs', 'adj', 'مفتوح المصدر', 'Python is an open source programming language.', 'Often hyphenated before a noun: open-source software.'],
  ['framework', 'ˈfreɪm.wɜːk', 'n', 'إطار عمل', 'Django is a popular framework for building websites in Python.', 'In academic writing: a theoretical framework.'],
  ['repository', 'rɪˈpɒz.ɪ.tər.i', 'n', 'مستودع (الشيفرة)', 'Push your changes to the shared repository.', 'Developers often shorten it to "repo".'],
  ['test', 'test', 'v', 'يختبر', 'Test the code before you release it.', 'Also a noun: a driving test, a blood test.'],
]);

const SECURITY = words('b2', 'computing', [
  ['cybersecurity', 'ˌsaɪ.bə.sɪˈkjʊə.rə.ti', 'n', 'الأمن السيبراني', 'The bank spends millions on cybersecurity.', 'Also written cyber security.'],
  ['hacker', 'ˈhæk.ə', 'n', 'مخترق (هاكر)', 'Hackers stole thousands of passwords.', 'Not always a criminal: an "ethical hacker" is paid to find weaknesses.'],
  ['malware', 'ˈmæl.weə', 'n', 'برمجية خبيثة', 'The email attachment contained malware.'],
  ['virus', 'ˈvaɪ.rəs', 'n', 'فيروس', 'The computer was infected with a virus.', 'Also the illness.'],
  ['phishing', 'ˈfɪʃ.ɪŋ', 'n', 'التصيّد الاحتيالي', 'That email asking for your bank details is a phishing attack.', 'Pronounced exactly like "fishing" — the spelling is a play on it.'],
  ['firewall', 'ˈfaɪə.wɔːl', 'n', 'جدار الحماية', 'The firewall blocks traffic from unknown sources.'],
  ['encryption', 'ɪnˈkrɪp.ʃən', 'n', 'التشفير', 'Encryption keeps your messages private.'],
  ['vulnerability', 'ˌvʌl.nər.əˈbɪl.ə.ti', 'n', 'ثغرة أمنية', 'The update fixes a serious vulnerability.'],
  ['patch', 'pætʃ', 'n', 'تحديث تصحيحي', 'Install the security patch as soon as possible.', 'Also a piece of cloth sewn over a hole.'],
  ['breach', 'briːtʃ', 'n', 'اختراق / خرق', 'The data breach affected two million customers.', 'Also used in law: a breach of contract.'],
  ['two-factor authentication', 'ˌtuː ˌfæk.tər ɔːˌθen.tɪˈkeɪ.ʃən', 'n', 'المصادقة الثنائية', 'Turn on two-factor authentication for your email.', 'Often shortened to 2FA.'],
  ['ransomware', 'ˈræn.səm.weə', 'n', 'برمجيات الفدية', "The hospital's computers were locked by ransomware."],
  ['scam', 'skæm', 'n', 'عملية احتيال', "Don't click the link — it's a scam."],
  ['privacy', 'ˈprɪv.ə.si', 'n', 'الخصوصية', 'Read the privacy policy before you sign up.', 'British ˈprɪv.ə.si; American ˈpraɪ.və.si.'],
  ['access', 'ˈæk.ses', 'n', 'صلاحية الوصول', 'Only managers have access to this folder.', 'As a verb it takes no preposition: access a file.'],
]);

const BUSINESS = words('b2', 'business', [
  ['turnover', 'ˈtɜːnˌəʊ.və', 'n', 'حجم المبيعات / معدّل ترك الموظفين', 'The company has an annual turnover of five million dollars.', 'Also the rate at which staff leave: high staff turnover.'],
  ['merger', 'ˈmɜː.dʒə', 'n', 'اندماج (شركتين)', "The merger created the country's biggest bank."],
  ['market share', 'ˌmɑː.kɪt ˈʃeə', 'n', 'حصّة سوقية', 'They lost market share to cheaper rivals.'],
  ['target', 'ˈtɑː.ɡɪt', 'n', 'هدف (رقمي)', 'We hit our sales target in March.'],
  ['forecast', 'ˈfɔː.kɑːst', 'n', 'توقّع / تنبّؤ', 'The sales forecast for next year looks good.', 'Also the weather forecast.'],
  ['proposal', 'prəˈpəʊ.zəl', 'n', 'مقترح / عرض', 'Send us a proposal with your prices.'],
  ['minutes', 'ˈmɪn.ɪts', 'n', 'محضر الاجتماع', "Who's taking the minutes today?", 'Always plural in this sense.'],
  ['action point', 'ˈæk.ʃən ˌpɔɪnt', 'n', 'بند إجرائي (مهمة متّفق عليها)', "Let's go through the action points before we finish."],
  ['workload', 'ˈwɜːk.ləʊd', 'n', 'عبء العمل', 'My workload doubled after Sara left.'],
  ['appraisal', 'əˈpreɪ.zəl', 'n', 'تقييم الأداء', 'I have my annual appraisal next week.', 'Also "performance review".'],
  ['remotely', 'rɪˈməʊt.li', 'adv', 'عن بُعد', 'Half the team works remotely.'],
]);

const RESEARCH = words('b2', 'academic', [
  ['hypothesis', 'haɪˈpɒθ.ə.sɪs', 'n', 'فرضية', 'The results support our hypothesis.', undefined, 'plural: hypotheses'],
  ['methodology', 'ˌmeθ.əˈdɒl.ə.dʒi', 'n', 'منهجية', 'Describe your methodology in chapter three.'],
  ['findings', 'ˈfaɪn.dɪŋz', 'n', 'النتائج (نتائج البحث)', 'The findings were published in a medical journal.'],
  ['literature review', 'ˈlɪt.rə.tʃə rɪˌvjuː', 'n', 'مراجعة الأدبيات (الدراسات السابقة)', 'The literature review summarises earlier studies.'],
  ['abstract', 'ˈæb.strækt', 'n', 'ملخّص (بحث)', 'Read the abstract first to see if the paper is relevant.', 'Also an adjective: abstract ideas.'],
  ['cite', 'saɪt', 'v', 'يستشهد بمصدر (مع الإحالة)', 'Always cite your sources.', 'Sounds exactly like "sight" and "site".'],
  ['paraphrase', 'ˈpær.ə.freɪz', 'v', 'يعيد الصياغة', 'Paraphrase the quotation in your own words.'],
  ['summarise', 'ˈsʌm.ə.raɪz', 'v', 'يلخّص', 'Summarise the article in a hundred words.', 'American spelling: summarize.'],
  ['evaluate', 'ɪˈvæl.ju.eɪt', 'v', 'يقيّم', 'Evaluate the strengths and weaknesses of each method.'],
  ['interpret', 'ɪnˈtɜː.prɪt', 'v', 'يفسّر', 'How do you interpret these results?', 'Also: to translate speech aloud.'],
  ['limitation', 'ˌlɪm.ɪˈteɪ.ʃən', 'n', 'قيد / حدّ', 'One limitation of the study is the small sample.'],
  ['objective', 'əbˈdʒek.tɪv', 'n', 'هدف', 'The main objective of the project is to cut costs.', 'Also an adjective: objective means not influenced by feelings.'],
]);

const IDIOMS = words('b2', 'idioms', [
  ['beat around the bush', 'ˌbiːt ə.raʊnd ðə ˈbʊʃ', 'phr', 'يراوغ / يلفّ ويدور', 'Stop beating around the bush and tell me what happened.', 'British speakers also say "beat about the bush".'],
  ['cut to the chase', 'ˌkʌt tə ðə ˈtʃeɪs', 'phr', 'يدخل في صلب الموضوع', "Let's cut to the chase: how much will it cost?"],
  ['hit the nail on the head', 'ˌhɪt ðə ˌneɪl ɒn ðə ˈhed', 'phr', 'يصيب كبد الحقيقة', "You've hit the nail on the head — that's exactly the problem."],
  ['spill the beans', 'ˌspɪl ðə ˈbiːnz', 'phr', 'يُفشي السرّ', 'Who spilled the beans about the surprise party?'],
  ['a drop in the ocean', 'ə ˌdrɒp ɪn ði ˈəʊ.ʃən', 'phr', 'قطرة في بحر', "The donation is welcome, but it's a drop in the ocean.", 'Arabic has the same image: قطرة في بحر.'],
  ['learn the ropes', 'ˌlɜːn ðə ˈrəʊps', 'phr', 'يتعلّم أصول العمل', 'It takes a few weeks to learn the ropes in a new job.'],
  ['pull your weight', 'ˌpʊl jə ˈweɪt', 'phr', 'يقوم بنصيبه من العمل', 'Everyone in the team has to pull their weight.', 'The pronoun changes with the person: pull their weight, pull my weight.'],
  ['the last straw', 'ðə ˌlɑːst ˈstrɔː', 'phr', 'القشّة التي قصمت ظهر البعير', 'Being late again was the last straw.', 'The Arabic proverb uses the same straw: القشة التي قصمت ظهر البعير.'],
  ['go the extra mile', 'ˌɡəʊ ði ˌek.strə ˈmaɪl', 'phr', 'يبذل جهدًا إضافيًا', 'She always goes the extra mile for her customers.'],
]);

export const B2_EXPANSION_WORDS: Word[] = [
  ...PROGRAMMING, ...SECURITY, ...BUSINESS, ...RESEARCH, ...IDIOMS,
];
