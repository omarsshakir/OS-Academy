import { words } from '../helpers';

/**
 * B2 vocabulary: the register shift. These are the words of newspapers,
 * meetings and reports — where a learner stops translating their own speech
 * and starts recognising the English other people write.
 */

export const B2_MEDIA = words('b2', 'communication', [
  ['coverage', 'ˈkʌv.ər.ɪdʒ', 'n', 'تغطية إعلامية', 'The coverage was heavily one-sided.'],
  ['headline', 'ˈhed.laɪn', 'n', 'عنوان رئيسي', 'The headline was more dramatic than the article.'],
  ['source', 'sɔːs', 'n', 'مصدر', 'The report cites three independent sources.'],
  ['evidence', 'ˈev.ɪ.dəns', 'n', 'دليل', 'There is little evidence for that claim.', 'Uncountable: a piece of evidence.'],
  ['claim', 'kleɪm', 'n', 'ادعاء', 'The claim was never checked.', 'Also a verb: they claim that…'],
  ['bias', 'ˈbaɪ.əs', 'n', 'تحيّز', 'Every source has some bias.'],
  ['audience', 'ˈɔː.di.əns', 'n', 'جمهور', 'The programme reaches a huge audience.'],
  ['broadcast', 'ˈbrɔːd.kɑːst', 'v', 'يبث', 'The match was broadcast live.', 'broadcast, broadcast — no -ed.'],
  ['publish', 'ˈpʌb.lɪʃ', 'v', 'ينشر', 'The results will be published in June.'],
  ['announce', 'əˈnaʊns', 'v', 'يعلن', 'They announced the decision on Friday.'],
  ['deny', 'dɪˈnaɪ', 'v', 'ينفي', 'The company denied any responsibility.'],
  ['reveal', 'rɪˈviːl', 'v', 'يكشف', 'The documents reveal a second contract.'],
  ['exaggerate', 'ɪɡˈzædʒ.ə.reɪt', 'v', 'يبالغ', 'The figures were exaggerated.'],
  ['misleading', 'mɪˈsliː.dɪŋ', 'adj', 'مضلّل', 'The graph is misleading.'],
  ['controversial', 'ˌkɒn.trəˈvɜː.ʃəl', 'adj', 'مثير للجدل', 'It was a controversial appointment.'],
]);

export const B2_BUSINESS = words('b2', 'business', [
  ['negotiate', 'nəˈɡəʊ.ʃi.eɪt', 'v', 'يتفاوض', 'They negotiated a longer deadline.'],
  ['invest', 'ɪnˈvest', 'v', 'يستثمر', 'The company invested heavily in training.'],
  ['expand', 'ɪkˈspænd', 'v', 'يتوسع', 'They expanded into three new markets.'],
  ['launch', 'lɔːntʃ', 'v', 'يطلق', 'The product was launched in April.'],
  ['recruit', 'rɪˈkruːt', 'v', 'يوظّف', 'We are recruiting two more engineers.'],
  ['supply', 'səˈplaɪ', 'n', 'إمداد', 'The supply chain broke down in March.'],
  ['demand', 'dɪˈmɑːnd', 'n', 'طلب', 'Demand fell in the second quarter.'],
  ['revenue', 'ˈrev.ən.juː', 'n', 'إيرادات', 'Revenue rose by eight per cent.'],
  ['shareholder', 'ˈʃeəˌhəʊl.də', 'n', 'مساهم', 'Shareholders approved the merger.'],
  ['competitor', 'kəmˈpet.ɪ.tə', 'n', 'منافس', 'Their main competitor cut prices.'],
  ['strategy', 'ˈstræt.ə.dʒi', 'n', 'استراتيجية', 'The strategy has not changed in years.'],
  ['efficiency', 'ɪˈfɪʃ.ən.si', 'n', 'كفاءة', 'The change improved efficiency by a fifth.'],
  ['sustainable', 'səˈsteɪ.nə.bəl', 'adj', 'مستدام', 'The growth is not sustainable.'],
  ['reluctant', 'rɪˈlʌk.tənt', 'adj', 'متردد', 'The board was reluctant to approve it.', 'reluctant to do something.'],
]);

export const B2_SCIENCE = words('b2', 'science', [
  ['carry out research', 'ˈkær.i aʊt rɪˈsɜːtʃ', 'phr', 'يجري بحثًا', 'The team carried out research over two winters.'],
  ['experiment', 'ɪkˈsper.ɪ.mənt', 'n', 'تجربة', 'The experiment produced an unexpected result.'],
  ['theory', 'ˈθɪə.ri', 'n', 'نظرية', 'The theory explains most of the data.'],
  ['method', 'ˈmeθ.əd', 'n', 'منهج', 'The method is simple and repeatable.'],
  ['data', 'ˈdeɪ.tə', 'n', 'بيانات', 'The data suggest a small improvement.', 'Treated as plural in formal writing.'],
  ['sample', 'ˈsɑːm.pəl', 'n', 'عيّنة', 'The sample was too small to draw conclusions.'],
  ['analysis', 'əˈnæl.ə.sɪs', 'n', 'تحليل', 'The analysis took three weeks.', 'plural: analyses /əˈnæl.ə.siːz/.'],
  ['conclusion', 'kənˈkluː.ʒən', 'n', 'استنتاج', 'The conclusion follows from the figures.'],
  ['approach', 'əˈprəʊtʃ', 'n', 'نهج', 'They took a different approach.'],
  ['assume', 'əˈsjuːm', 'v', 'يفترض', 'We assumed the numbers were correct.'],
  ['estimate', 'ˈes.tɪ.meɪt', 'v', 'يقدّر', 'They estimate the cost at two million.', 'Verb: -mate. Noun: ˈes.tɪ.mət.'],
  ['measure', 'ˈmeʒ.ə', 'v', 'يقيس', 'We measured the effect over six months.'],
  ['prove', 'pruːv', 'v', 'يثبت', 'This does not prove the theory.'],
  ['accurate', 'ˈæk.jə.rət', 'adj', 'دقيق', 'The forecast was surprisingly accurate.'],
  ['significant', 'sɪɡˈnɪf.ɪ.kənt', 'adj', 'ذو دلالة', 'There was a significant difference between the groups.'],
]);

export const B2_ABSTRACT = words('b2', 'academic', [
  ['consequence', 'ˈkɒn.sɪ.kwəns', 'n', 'نتيجة', 'The consequences were felt for years.'],
  ['impact', 'ˈɪm.pækt', 'n', 'أثر', 'The impact on small businesses was severe.'],
  ['factor', 'ˈfæk.tə', 'n', 'عامل', 'Cost was the deciding factor.'],
  ['aspect', 'ˈæs.pekt', 'n', 'جانب', 'Every aspect of the plan was questioned.'],
  ['trend', 'trend', 'n', 'اتجاه', 'The trend has continued since 2018.'],
  ['benefit', 'ˈben.ɪ.fɪt', 'n', 'فائدة', 'The benefits outweigh the costs.'],
  ['drawback', 'ˈdrɔː.bæk', 'n', 'عيب', 'The main drawback is the price.'],
  ['priority', 'praɪˈɒr.ə.ti', 'n', 'أولوية', 'Safety is the first priority.'],
  ['assumption', 'əˈsʌmp.ʃən', 'n', 'افتراض', 'The whole plan rests on one assumption.'],
  ['tendency', 'ˈten.dən.si', 'n', 'ميل', 'There is a tendency to overestimate.'],
  ['distinction', 'dɪˈstɪŋk.ʃən', 'n', 'تمييز', 'He draws a distinction between the two.'],
  ['extent', 'ɪkˈstent', 'n', 'مدى', 'To what extent do you agree?', 'to some extent, to a large extent.'],
  ['whereas', 'weərˈæz', 'conj', 'في حين أن', 'The first plan was cheap, whereas the second was fast.'],
  ['despite', 'dɪˈspaɪt', 'prep', 'رغم', 'Despite the delay, we finished on time.', 'despite + noun or -ing, never "despite of".'],
  ['nevertheless', 'ˌnev.ə.ðəˈles', 'adv', 'ومع ذلك', 'It rained. Nevertheless, the match went ahead.'],
  ['therefore', 'ˈðeə.fɔː', 'adv', 'لذلك', 'The data were incomplete; therefore the result is provisional.'],
  ['regarding', 'rɪˈɡɑː.dɪŋ', 'prep', 'بخصوص', 'I am writing regarding your application.'],
  ['in terms of', 'ɪn tɜːmz əv', 'phr', 'من حيث', 'In terms of cost, the second option wins.'],
]);

export const B2_LAW_LIFE = words('b2', 'law', [
  ['agreement', 'əˈɡriː.mənt', 'n', 'اتفاقية', 'Both sides signed the agreement.'],
  ['permission', 'pəˈmɪʃ.ən', 'n', 'إذن', 'You need written permission.'],
  ['penalty', 'ˈpen.əl.ti', 'n', 'عقوبة', 'The penalty for late payment is severe.'],
  ['court', 'kɔːt', 'n', 'محكمة', 'The case went to court.'],
  ['witness', 'ˈwɪt.nəs', 'n', 'شاهد', 'Two witnesses gave evidence.'],
  ['liability', 'ˌlaɪ.əˈbɪl.ə.ti', 'n', 'مسؤولية قانونية', 'The contract limits their liability.'],
  ['enforce', 'ɪnˈfɔːs', 'v', 'ينفّذ (قانونًا)', 'The rule is rarely enforced.'],
  ['ban', 'bæn', 'v', 'يحظر', 'The city banned cars from the old centre.'],
  ['permit', 'pəˈmɪt', 'v', 'يسمح', 'The licence permits two vehicles.', 'Verb: perMIT. Noun: PERmit.'],
  ['accuse', 'əˈkjuːz', 'v', 'يتهم', 'He was accused of copying the design.', 'accuse someone of something.'],
  ['appeal', 'əˈpiːl', 'v', 'يستأنف', 'They appealed against the decision.'],
  ['entitled', 'ɪnˈtaɪ.təld', 'adj', 'مستحق', 'Staff are entitled to thirty days of leave.'],
]);

export const B2_WORDS = [...B2_MEDIA, ...B2_BUSINESS, ...B2_SCIENCE, ...B2_ABSTRACT, ...B2_LAW_LIFE];
