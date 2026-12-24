import { words } from '../helpers';
import type { Word } from '../types';

/**
 * C1 and C1+, third pass: the language of a methods section, an office
 * that runs on email, and the idioms educated speakers use without noticing.
 *
 * Office jargon is included because learners meet it, and each such entry
 * says so — "leverage" and "going forward" are worth recognising and worth
 * replacing with plainer words in your own writing.
 */

const C1_RESEARCH = words('c1', 'academic', [
  ['empirical', 'ɪmˈpɪr.ɪ.kəl', 'adj', 'تجريبي (قائم على الملاحظة)', 'There is little empirical evidence for the claim.'],
  ['robust', 'rəʊˈbʌst', 'adj', 'متين / ثابت', 'The findings are robust across different samples.'],
  ['rigorous', 'ˈrɪɡ.ər.əs', 'adj', 'صارم / دقيق', 'The study followed a rigorous method.'],
  ['validity', 'vəˈlɪd.ə.ti', 'n', 'الصلاحية (صدق القياس)', 'Critics questioned the validity of the survey.'],
  ['reliability', 'rɪˌlaɪ.əˈbɪl.ə.ti', 'n', 'الموثوقية', 'The reliability of the data is uncertain.'],
  ['peer review', 'ˌpɪə rɪˈvjuː', 'n', 'مراجعة الأقران (التحكيم العلمي)', 'The paper is still under peer review.'],
  ['correlation', 'ˌkɒr.əˈleɪ.ʃən', 'n', 'ارتباط (إحصائي)', 'A correlation between two things does not prove that one causes the other.'],
  ['causation', 'kɔːˈzeɪ.ʃən', 'n', 'السببية', 'Correlation is not causation.'],
  ['qualitative', 'ˈkwɒl.ɪ.tə.tɪv', 'adj', 'نوعي', 'We collected qualitative data through interviews.'],
  ['quantitative', 'ˈkwɒn.tɪ.tə.tɪv', 'adj', 'كمّي', 'The survey produced quantitative data.'],
  ['generalise', 'ˈdʒen.ər.əl.aɪz', 'v', 'يعمّم', 'We cannot generalise from such a small sample.', 'American spelling: generalize.'],
  ['critique', 'krɪˈtiːk', 'n', 'نقد تحليلي', 'Her critique of the theory was widely read.', 'A critique is a careful analysis, not simply an attack.'],
  ['in contrast', 'ɪn ˈkɒn.trɑːst', 'phr', 'في المقابل', 'In contrast, the second group improved quickly.'],
  ['with regard to', 'wɪð rɪˈɡɑːd tə', 'phr', 'فيما يتعلّق بـ', 'With regard to the budget, nothing has been decided.', 'Formal. Note: regard, not "regards" — "with regards to" is a common error.'],
]);

const C1_PROFESSIONAL = words('c1', 'business', [
  ['deliverable', 'dɪˈlɪv.ər.ə.bəl', 'n', 'مُخرَج (مطلوب تسليمه)', 'The first deliverable is due at the end of March.'],
  ['benchmark', 'ˈbentʃ.mɑːk', 'n', 'معيار مرجعي', "Last year's results are our benchmark."],
  ['leverage', 'ˈliː.vər.ɪdʒ', 'v', 'يستفيد من / يوظّف', 'We can leverage our network in the region.', 'Business jargon; "use" is often clearer. British ˈliː.vər.ɪdʒ, American ˈlev.ər.ɪdʒ.'],
  ['streamline', 'ˈstriːm.laɪn', 'v', 'يبسّط (لرفع الكفاءة)', 'We streamlined the approval process.'],
  ['escalate', 'ˈes.kə.leɪt', 'v', 'يصعّد (إلى مستوى أعلى)', "If the client isn't happy, escalate it to the manager.", 'Also of a conflict: to get worse.'],
  ['liaise', 'liˈeɪz', 'v', 'ينسّق مع', 'She liaises with suppliers in three countries.', 'Mainly British; liaise WITH someone.'],
  ['prioritise', 'praɪˈɒr.ɪ.taɪz', 'v', 'يرتّب حسب الأولوية', 'Prioritise the tasks that affect customers.', 'American spelling: prioritize.'],
  ['delegate', 'ˈdel.ɪ.ɡeɪt', 'v', 'يفوّض', 'A good manager knows how to delegate.', 'The noun (a delegate, a representative) is pronounced ˈdel.ɪ.ɡət.'],
  ['accountable', 'əˈkaʊn.tə.bəl', 'adj', 'مسؤول (يُحاسَب على النتائج)', "Managers are accountable for their team's results."],
  ['proactive', 'ˌprəʊˈæk.tɪv', 'adj', 'استباقي', 'We need a proactive approach to safety.'],
  ['touch base', 'ˌtʌtʃ ˈbeɪs', 'phr', 'يتواصل للاطمئنان على سير الأمور', "Let's touch base after the meeting.", 'Informal office English.'],
  ['going forward', 'ˌɡəʊ.ɪŋ ˈfɔː.wəd', 'phr', 'من الآن فصاعدًا', 'Going forward, all invoices go through the finance team.', 'Office jargon; "from now on" is plainer.'],
  ['out of office', 'ˌaʊt əv ˈɒf.ɪs', 'phr', 'خارج المكتب (ردّ آلي)', "I'm out of office until Monday, with limited access to email."],
]);

const C1_IDIOMS = words('c1', 'idioms', [
  ['the elephant in the room', 'ði ˌel.ɪ.fənt ɪn ðə ˈruːm', 'phr', 'المشكلة الواضحة التي يتجاهلها الجميع', 'The budget cut was the elephant in the room.'],
  ['a double-edged sword', 'ə ˌdʌb.əl.edʒd ˈsɔːd', 'phr', 'سلاح ذو حدّين', 'Social media is a double-edged sword.', 'Arabic uses the same image: سلاح ذو حدين.'],
  ['read between the lines', 'ˌriːd bɪˌtwiːn ðə ˈlaɪnz', 'phr', 'يقرأ ما بين السطور', 'If you read between the lines, the report admits the project failed.', 'The Arabic expression is identical: يقرأ ما بين السطور.'],
  ['jump on the bandwagon', 'ˌdʒʌmp ɒn ðə ˈbænd.wæɡ.ən', 'phr', 'يركب الموجة', 'Every company has jumped on the bandwagon.'],
  ['a level playing field', 'ə ˌlev.əl ˈpleɪ.ɪŋ ˌfiːld', 'phr', 'ظروف منافسة متكافئة', 'Small firms want a level playing field.'],
  ['get to grips with', 'ˌɡet tə ˈɡrɪps wɪð', 'phr', 'يبدأ التعامل الجادّ مع', 'The new minister is still getting to grips with the job.'],
  ['think outside the box', 'ˌθɪŋk ˌaʊt.saɪd ðə ˈbɒks', 'phr', 'يفكّر بطريقة غير تقليدية', 'We need to think outside the box.', 'Heavily overused in business; use it sparingly.'],
  ['in the pipeline', 'ɪn ðə ˈpaɪp.laɪn', 'phr', 'قيد الإعداد', 'Several new projects are in the pipeline.'],
  ['up in the air', 'ˌʌp ɪn ði ˈeə', 'phr', 'غير محسوم بعد', 'Our travel plans are still up in the air.'],
  ['by the book', 'ˌbaɪ ðə ˈbʊk', 'phr', 'وفق القواعد بحذافيرها', 'The inspector does everything by the book.'],
]);

const C1PLUS_FORMAL = words('c1plus', 'communication', [
  ['notwithstanding', 'ˌnɒt.wɪθˈstæn.dɪŋ', 'prep', 'على الرغم من', 'Notwithstanding these difficulties, the project was completed on time.', 'Very formal; "despite" is the everyday word.'],
  ['henceforth', 'ˌhensˈfɔːθ', 'adv', 'من الآن فصاعدًا', 'Henceforth, all requests must be made in writing.', 'Legal and formal writing only.'],
  ['aforementioned', 'əˈfɔːˌmen.ʃənd', 'adj', 'المذكور آنفًا', 'The aforementioned report was never published.', 'Legal and bureaucratic; avoid it in ordinary writing.'],
  ['paradoxically', 'ˌpær.əˈdɒk.sɪ.kli', 'adv', 'على نحو متناقض', 'Paradoxically, the cheaper option turned out to be the most expensive.'],
  ['conversely', 'ˈkɒn.vɜːs.li', 'adv', 'وعلى العكس من ذلك', 'Conversely, a fall in prices can hurt farmers.'],
  ['moreover', 'mɔːrˈəʊ.və', 'adv', 'علاوة على ذلك', 'The plan is expensive; moreover, it is unlikely to work.', 'Formal; in speech people say "and what\'s more".'],
  ['thereby', 'ˌðeəˈbaɪ', 'adv', 'وبذلك', 'Prices rose, thereby reducing demand.'],
  ['salient', 'ˈseɪ.li.ənt', 'adj', 'بارز / جوهري', 'Let me summarise the salient points.'],
  ['cogent', 'ˈkəʊ.dʒənt', 'adj', 'مقنع ومتماسك', 'She made a cogent case for reform.'],
  ['ubiquitous', 'juːˈbɪk.wɪ.təs', 'adj', 'منتشر في كل مكان', 'Smartphones are now ubiquitous.'],
  ['obfuscate', 'ˈɒb.fʌs.keɪt', 'v', 'يُبهِم (يتعمّد الغموض)', 'The report obfuscates the real cost.'],
  ['elucidate', 'iˈluː.sɪ.deɪt', 'v', 'يوضّح', 'Could you elucidate that point?', 'Very formal; "explain" or "clarify" is usually better.'],
  ['juxtapose', 'ˌdʒʌk.stəˈpəʊz', 'v', 'يضع جنبًا إلى جنب للمقارنة', 'The exhibition juxtaposes old and new photographs of the city.'],
  ['conjecture', 'kənˈdʒek.tʃə', 'n', 'تخمين / حَدْس', 'The figures are pure conjecture.'],
  ['ramification', 'ˌræm.ɪ.fɪˈkeɪ.ʃən', 'n', 'تبعة / تداعٍ', 'We have not considered the legal ramifications.', 'Almost always plural.'],
]);

const C1PLUS_IDIOMS = words('c1plus', 'idioms', [
  ['the devil is in the detail', 'ðə ˌdev.əl ɪz ɪn ðə ˈdiː.teɪl', 'phr', 'الشيطان يكمن في التفاصيل', 'The plan sounds good, but the devil is in the detail.', 'American English usually says "details".'],
  ['a moot point', 'ə ˌmuːt ˈpɔɪnt', 'phr', 'مسألة لا طائل من نقاشها / محلّ خلاف', 'Whether we could have won is now a moot point.', 'British use: still open to debate. American use: no longer relevant. Context decides.'],
  ['with all due respect', 'wɪð ˌɔːl ˌdjuː rɪˈspekt', 'phr', 'مع كامل الاحترام', "With all due respect, I think you're mistaken.", 'It almost always introduces a disagreement — a signal that criticism is coming.'],
  ['to put it mildly', 'tə ˌpʊt ɪt ˈmaɪld.li', 'phr', 'وهذا أقلّ ما يُقال', 'The meeting was tense, to put it mildly.'],
  ['for all intents and purposes', 'fər ˌɔːl ˌɪn.tents ən ˈpɜː.pə.sɪz', 'phr', 'من الناحية العملية', 'The project is, for all intents and purposes, finished.', 'British English also says "to all intents and purposes".'],
  ['a foregone conclusion', 'ə ˌfɔː.ɡɒn kənˈkluː.ʒən', 'phr', 'نتيجة محسومة سلفًا', 'The result of the vote was a foregone conclusion.'],
  ['lip service', 'ˈlɪp ˌsɜː.vɪs', 'n', 'كلام بلا فعل', 'They pay lip service to equality but change nothing.'],
  ['the jury is still out', 'ðə ˌdʒʊə.ri ɪz stɪl ˈaʊt', 'phr', 'لم يُحسم الأمر بعد', 'The jury is still out on whether the policy works.'],
  ['a case in point', 'ə ˌkeɪs ɪn ˈpɔɪnt', 'phr', 'مثال واضح على ذلك', 'Many towns have lost their shops — ours is a case in point.'],
]);

export const C1_EXPANSION_WORDS: Word[] = [
  ...C1_RESEARCH, ...C1_PROFESSIONAL, ...C1_IDIOMS, ...C1PLUS_FORMAL, ...C1PLUS_IDIOMS,
];
