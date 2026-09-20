import { words } from '../helpers';
import type { Word } from '../types';

/**
 * The second pass of vocabulary.
 *
 * These words were chosen to carry the new grammar: the A1 set gives "have got"
 * something to own and the demonstratives something to point at, the A2 and B1
 * sets cover money, health and work — the three subjects an adult actually has
 * to handle in a second language — and the upper levels supply the abstract
 * nouns that formal writing is built from.
 */

const A1_HOME = words('a1', 'home', [
  ['shelf', 'ʃelf', 'n', 'رفّ', 'The books are on the top shelf.', undefined, 'plural: shelves'],
  ['drawer', 'drɔː', 'n', 'درج', 'The spoons are in the second drawer.', 'Said like "draw", not "draw-er".'],
  ['blanket', 'ˈblæŋ.kɪt', 'n', 'بطانية', 'It is cold — take another blanket.'],
  ['towel', 'ˈtaʊ.əl', 'n', 'منشفة', 'There is a clean towel in the bathroom.'],
  ['spoon', 'spuːn', 'n', 'ملعقة', 'I need a spoon for the soup.'],
  ['plate', 'pleɪt', 'n', 'صحن', 'Put the bread on a plate.'],
  ['curtain', 'ˈkɜː.tən', 'n', 'ستارة', 'Please close the curtains.'],
  ['balcony', 'ˈbæl.kə.ni', 'n', 'شرفة', 'We have tea on the balcony in summer.'],
]);

const A1_PEOPLE = words('a1', 'people', [
  ['cousin', 'ˈkʌz.ən', 'n', 'ابن/ابنة العم أو الخال', 'My cousin lives in Duhok.', 'One word for all four Arabic relations.'],
  ['neighbours', 'ˈneɪ.bəz', 'n', 'الجيران', 'Our neighbours are very kind.', 'Spelled neighbors in American English.'],
  ['tall', 'tɔːl', 'adj', 'طويل القامة', 'He is tall, like his father.', 'For people and buildings; for objects use "long".'],
  ['curly', 'ˈkɜː.li', 'adj', 'مجعّد', 'She has curly hair.'],
  ['glasses', 'ˈɡlɑː.sɪz', 'n', 'نظّارة', 'I wear glasses for reading.', 'Always plural, like trousers.'],
  ['beard', 'bɪəd', 'n', 'لحية', 'My uncle has a grey beard.'],
]);

const A2_MONEY = words('a2', 'money', [
  ['invoice', 'ˈɪn.vɔɪs', 'n', 'فاتورة', 'The invoice is due at the end of the month.'],
  ['refund', 'ˈriː.fʌnd', 'n', 'استرداد المبلغ', 'They gave me a refund for the broken lamp.', 'As a verb the stress moves: reˈfund.'],
  ['deposit', 'dɪˈpɒz.ɪt', 'n', 'عربون / وديعة', 'We paid a deposit of two months rent.'],
  ['savings', 'ˈseɪ.vɪŋz', 'n', 'مدّخرات', 'She used her savings to buy a car.', 'Always plural in this meaning.'],
  ['loan', 'ləʊn', 'n', 'قرض', 'They took a loan to open the shop.'],
  ['insurance', 'ɪnˈʃɔː.rəns', 'n', 'تأمين', 'Does the price include insurance?'],
  ['afford to', 'əˈfɔːd', 'phr', 'يستطيع تحمّل تكلفة', 'We cannot afford to move this year.'],
]);

const A2_HEALTH = words('a2', 'health', [
  ['prescription', 'prɪˈskrɪp.ʃən', 'n', 'وصفة طبية', 'The doctor gave me a prescription.'],
  ['painkiller', 'ˈpeɪnˌkɪl.ər', 'n', 'مسكّن ألم', 'Take a painkiller and rest.'],
  ['symptom', 'ˈsɪmp.təm', 'n', 'عَرَض', 'A fever is the first symptom.'],
  ['ambulance', 'ˈæm.bjə.ləns', 'n', 'سيارة إسعاف', 'Someone called an ambulance.'],
]);

const B1_WORK = words('b1', 'work', [
  ['arrange', 'əˈreɪndʒ', 'v', 'يرتّب / ينسّق', 'I have arranged a meeting for Thursday.', 'arrange to do something, arrange for someone to do it.'],
  ['postpone', 'pəʊstˈpəʊn', 'v', 'يؤجّل', 'They postponed the launch until March.', 'postpone + gerund: postpone deciding.'],
  ['confirm', 'kənˈfɜːm', 'v', 'يؤكّد', 'Please confirm the booking by email.'],
  ['deliver', 'dɪˈlɪv.ər', 'v', 'يسلّم / يوصل', 'The parts will be delivered on Monday.'],
  ['supplier', 'səˈplaɪ.ər', 'n', 'مورّد', 'We changed supplier after the delay.'],
  ['overtime', 'ˈəʊ.və.taɪm', 'n', 'عمل إضافي', 'She does a lot of overtime in December.'],
  ['rely on', 'rɪˈlaɪ', 'phr', 'يعتمد على', 'We rely on him to open the office.'],
  ['in charge', 'ɪn ˈtʃɑːdʒ', 'phr', 'مسؤول عن', 'Who is in charge while the manager is away?'],
]);

const B1_LIVING = words('b1', 'city', [
  ['tenant', 'ˈten.ənt', 'n', 'مستأجر', 'The tenant pays the electricity.'],
  ['maintenance', 'ˈmeɪn.tən.əns', 'n', 'صيانة', 'Maintenance is included in the rent.'],
  ['convenient', 'kənˈviː.ni.ənt', 'adj', 'مريح / مناسب', 'The flat is convenient for the hospital.', 'For a time or place that suits you.'],
  ['renovate', 'ˈren.ə.veɪt', 'v', 'يجدّد / يرمّم', 'They are renovating the old market.'],
]);

const B2_ABSTRACT = words('b2', 'business', [
  ['constraint', 'kənˈstreɪnt', 'n', 'قيد / محدّد', 'Time was the main constraint on the project.'],
  ['trade-off', 'ˈtreɪd.ɒf', 'n', 'مفاضلة', 'There is a trade-off between speed and quality.'],
  ['stakeholder', 'ˈsteɪkˌhəʊl.dər', 'n', 'صاحب مصلحة', 'Every stakeholder was consulted.'],
  ['undertake', 'ˌʌn.dəˈteɪk', 'v', 'يضطلع بـ / يتعهّد', 'The firm undertook a full review.', 'Irregular: undertook, undertaken.'],
  ['implementation', 'ˌɪm.plɪ.menˈteɪ.ʃən', 'n', 'تنفيذ', 'Implementation will take six months.'],
  ['feasible', 'ˈfiː.zə.bəl', 'adj', 'قابل للتنفيذ', 'The plan is technically feasible.'],
  ['substantial', 'səbˈstæn.ʃəl', 'adj', 'كبير / جوهري', 'There has been a substantial increase in costs.'],
  ['outsource', 'ˈaʊt.sɔːs', 'v', 'يُسند إلى جهة خارجية', 'They outsourced the support desk.'],
  ['retention', 'rɪˈten.ʃən', 'n', 'الاحتفاظ بالموظفين/العملاء', 'Staff retention improved after the change.'],
]);

const C1_ACADEMIC = words('c1', 'academic', [
  ['discrepancy', 'dɪˈskrep.ən.si', 'n', 'تباين / اختلاف', 'There is a discrepancy between the two reports.'],
  ['corroborate', 'kəˈrɒb.ər.eɪt', 'v', 'يعزّز / يؤكّد بدليل', 'A second study corroborated the finding.'],
  ['attribute to', 'əˈtrɪb.juːt', 'phr', 'يعزو إلى', 'The rise was attributed to seasonal demand.', 'The noun is ˈattribute, with the stress at the front.'],
  ['underpin', 'ˌʌn.dəˈpɪn', 'v', 'يرتكز عليه / يدعم', 'Three assumptions underpin the model.'],
]);

const C1PLUS_STYLE = words('c1plus', 'communication', [
  ['understate', 'ˌʌn.dəˈsteɪt', 'v', 'يقلّل من شأن', 'The report understates the cost of delay.'],
  ['overstate', 'ˌəʊ.vəˈsteɪt', 'v', 'يبالغ في', 'It would be easy to overstate the effect.'],
  ['qualify', 'ˈkwɒl.ɪ.faɪ', 'v', 'يقيّد الادّعاء', 'I would qualify that claim slightly.', 'A second meaning: to be eligible for something.'],
  ['succinct', 'səkˈsɪŋkt', 'adj', 'موجز ومحكم', 'Her summary was succinct and complete.'],
  ['verbose', 'vɜːˈbəʊs', 'adj', 'مطوّل ومسهب', 'The introduction is verbose and could lose half its words.'],
  ['tone down', 'təʊn ˈdaʊn', 'phr', 'يخفّف حدّة الصياغة', 'We toned down the wording before sending it.'],
  ['on balance', 'ɒn ˈbæl.əns', 'phr', 'في المحصّلة', 'On balance, the evidence supports the change.'],
]);

export const EXTRA_WORDS: Word[] = [
  ...A1_HOME, ...A1_PEOPLE,
  ...A2_MONEY, ...A2_HEALTH,
  ...B1_WORK, ...B1_LIVING,
  ...B2_ABSTRACT,
  ...C1_ACADEMIC,
  ...C1PLUS_STYLE,
];
