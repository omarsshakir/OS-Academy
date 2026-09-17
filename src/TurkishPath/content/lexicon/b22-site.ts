import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 22 — the building site and the renovation a tenant lives
 * through: what a house is built of (`çimento`, `kereste`, `kiremit`,
 * `kolon`, `kiriş`), what is done to its surfaces (`sıva`, `fayans`,
 * `badana`, `parke`, `yalıtım`) and the tools that do it (`kazma`,
 * `kürek`, `mala`, `keski`, `zımpara`).
 */

const STRUCTURE: VocabItem[] = [
  ...pack('tools', 'b1', 'noun', [
    w('çimento', 'çi-men-TO', 'إسمنت', 'چیمەنتۆ',
      ['Çimento torbalarını inşaata taşıdılar.', 'çi-men-TO tor-ba-la-rı-NI in-şa-a-TA ta-şı-dı-LAR', 'نقلوا أكياس الإسمنت إلى ورشة البناء.', 'کیسەکانی چیمەنتۆیان بۆ شوێنی بیناکە گواستەوە.']),
  ]),
  ...pack('tools', 'b2', 'noun', [
    w('granit', 'gra-NİT', 'غرانيت', 'گرانیت',
      ['Mutfak tezgâhı granitten yapılmış.', 'mut-FAK tez-gâ-HI gra-nit-TEN ya-pıl-MIŞ', 'صُنع سطح المطبخ من الغرانيت.', 'تەختەی چێشتخانەکە لە گرانیت دروستکراوە.']),
  ]),
  ...reviewKurdish([
    ...pack('tools', 'b2', 'noun', [
      w('kereste', 'ke-res-TE', 'أخشاب البناء', 'تەختەی دار',
        ['Çatı için kereste ısmarladık.', 'ça-TI i-ÇİN ke-res-TE ıs-mar-la-DIK', 'طلبنا أخشاباً للسقف.', 'بۆ سەربانەکە تەختەی دارمان داوا کرد.']),
    ]),
    ...pack('house', 'b2', 'noun', [
      w('kiremit', 'ki-re-MİT', 'قرميد', 'کەرپووچی سەربان',
        ['Fırtınada birkaç kiremit uçtu.', 'fır-tı-na-DA bir-KAÇ ki-re-MİT uç-TU', 'طارت بضع قرميدات في العاصفة.', 'لە ڕەشەبادا چەند کەرپووچێکی سەربان فڕین.']),
      {
        ...w('kolon', 'ko-LON', 'عمود خرساني حامل', 'ستوونی کۆنکریتی',
          ['Depremde binanın kolonları zarar görmüş.', 'dep-rem-DE bi-na-NIN ko-lon-la-RI za-RAR gör-MÜŞ', 'تضرّرت أعمدة البناية في الزلزال.', 'لە بوومەلەرزەکەدا ستوونەکانی باڵەخانەکە زیانیان بەرکەوتووە.']),
        note: b('«taşıyıcı kolon» العمود الحامل الذي لا يجوز هدمه.', '«taşıyıcı kolon» = ستوونی هەڵگر.'),
      },
    ]),
    ...pack('house', 'c1', 'noun', [
      w('kiriş', 'ki-RİŞ', 'جائز، عارضة سقف', 'کاریتە',
        ['Tavandaki ahşap kirişler eve sıcaklık katıyor.', 'ta-van-da-Kİ ah-ŞAP ki-riş-LER e-VE sı-cak-LIK ka-tı-YOR', 'تضفي عوارض السقف الخشبية دفئاً على البيت.', 'کاریتە دارینەکانی بنمیچەکە گەرمی دەدەنە ماڵەکە.']),
    ]),
  ], 'Sorani building terms vary by region; the common rendering is given'),
];

const SURFACES: VocabItem[] = [
  ...pack('house', 'b2', 'noun', [
    w('parke', 'par-KE', 'باركيه', 'پارکێت',
      ['Salona parke döşettik.', 'sa-lo-NA par-KE dö-şet-TİK', 'فرشنا باركيه في الصالة.', 'لە هۆڵەکەدا پارکێتمان ڕاخست.']),
    {
      ...w('tadilat', 'ta-di-LAT', 'أعمال ترميم وتعديل', 'چاکسازی',
        ['Dükkân tadilat yüzünden bir hafta kapalı.', 'dük-KÂN ta-di-LAT yü-zün-DEN BİR haf-TA ka-pa-LI', 'المحلّ مغلق أسبوعاً بسبب أعمال الترميم.', 'دوکانەکە بەهۆی چاکسازییەوە هەفتەیەک داخراوە.']),
      note: b('يُعلَّق على الأبواب: «tadilat nedeniyle kapalıyız».', 'لەسەر دەرگاکان: «tadilat nedeniyle kapalıyız».'),
    },
  ]),
  ...pack('nouns', 'b2', 'noun', [
    w('onarım', 'o-na-RIM', 'إصلاح، ترميم', 'چاککردنەوە',
      ['Köprü onarım için trafiğe kapatıldı.', 'köp-RÜ o-na-RIM i-ÇİN tra-fi-ĞE ka-pa-tıl-DI', 'أُغلق الجسر أمام المرور لأجل الترميم.', 'پردەکە بۆ چاککردنەوە لەبەردەم هاتوچۆ داخرا.']),
  ]),
  ...reviewKurdish([
    ...pack('house', 'b2', 'noun', [
      w('sıva', 'sı-VA', 'قصارة، لياسة الجدار', 'سواخ',
        ['Duvarın sıvası nemden dökülmüş.', 'du-va-RIN sı-va-SI nem-DEN dö-kül-MÜŞ', 'تساقطت قصارة الجدار من الرطوبة.', 'سواخی دیوارەکە بەهۆی شێداریەوە کەوتووە.']),
      w('fayans', 'fa-YANS', 'بلاط سيراميك', 'کاشی',
        ['Banyonun fayansları kırılmış.', 'ban-yo-NUN fa-yans-la-RI kı-rıl-MIŞ', 'تكسّر بلاط الحمّام.', 'کاشییەکانی حەمامەکە شکاون.']),
      w('badana', 'ba-da-NA', 'تبييض الجدران', 'سپیکردنەوەی دیوار',
        ['Bayramdan önce evi badana yaptırdık.', 'bay-ram-DAN ÖN-ce e-Vİ ba-da-NA yap-tır-DIK', 'بيّضنا جدران البيت قبل العيد.', 'پێش جەژن دیوارەکانی ماڵمان سپی کردەوە.']),
      {
        ...w('yalıtım', 'ya-lı-TIM', 'عزل حراري أو صوتي', 'ئیزۆلە',
          ['Isı yalıtımı sayesinde fatura düştü.', 'I-sı ya-lı-tı-MI sa-ye-sin-DE fa-tu-RA düş-TÜ', 'انخفضت الفاتورة بفضل العزل الحراري.', 'بەهۆی ئیزۆلەی گەرمییەوە پسوولەکە کەمی کرد.']),
        note: b('الكلمة التركية في مقابل الدخيل «izolasyon».', 'وشەی تورکییە لە بری «izolasyon».'),
      },
    ]),
    ...pack('verbs', 'c1', 'verb', [
      {
        ...w('sıvamak', 'sı-va-MAK', 'يُقصّر الجدار؛ يشمّر', 'سواخکردن',
          ['Usta duvarı yeniden sıvadı.', 'us-TA du-va-RI ye-ni-DEN sı-va-DI', 'قصّر المعلّم الجدار من جديد.', 'وەستاکە دیوارەکەی دووبارە سواخ کرد.']),
        note: b('ومنه «kolları sıvamak» يشمّر عن ساعديه، أي يشرع في العمل بجدّ.', '«kolları sıvamak» = دەستبەکاربوون.'),
      },
    ]),
  ], 'Sorani terms for plastering and insulation are regional'),
];

const SITE_TOOLS: VocabItem[] = [
  ...pack('tools', 'b1', 'noun', [
    {
      ...w('kazma', 'kaz-MA', 'معول', 'قازمە',
        ['Sert toprağı kazmayla gevşetti.', 'SERT top-ra-ĞI kaz-may-LA gev-şet-Tİ', 'فكّك التربة الصلبة بالمعول.', 'خاکە ڕەقەکەی بە قازمە نەرم کرد.']),
      note: b('ويُقال ذمّاً لمن لا يفهم: «kazma gibi».', 'بە سووکایەتی: «kazma gibi».'),
    },
    {
      ...w('kürek', 'kü-REK', 'مجرفة؛ مجداف', 'خاکبەڕێژ',
        ['Karları kürekle temizledik.', 'kar-la-RI kü-rek-LE te-miz-le-DİK', 'أزلنا الثلج بالمجرفة.', 'بەفرەکانمان بە خاکبەڕێژ پاک کردەوە.']),
      note: b('وهو المجداف أيضاً: «kürek çekmek» يجدّف؛ و«kürek kemiği» عظم الكتف.', '«kürek çekmek» = سەوڵ لێدان.'),
    },
  ]),
  ...pack('tools', 'b2', 'noun', [
    w('vinç', 'VİNÇ', 'رافعة، ونش', 'کرێن',
      ['Vinç ağır blokları yukarı kaldırdı.', 'VİNÇ a-ĞIR blok-la-RI yu-ka-RI kal-dır-DI', 'رفعت الرافعة الكتل الثقيلة إلى الأعلى.', 'کرێنەکە بلۆکە قورسەکانی بەرزکردەوە.']),
  ]),
  ...reviewKurdish([
    ...pack('tools', 'b2', 'noun', [
      w('zımpara', 'zım-pa-RA', 'ورق الصنفرة', 'سەمبادە',
        ['Tahtayı boyamadan önce zımparaladık.', 'tah-ta-YI bo-ya-ma-DAN ÖN-ce zım-pa-ra-la-DIK', 'صنفرنا الخشب قبل طلائه.', 'پێش بۆیەکردن تەختەکەمان سەمبادە کرد.']),
    ]),
    ...pack('tools', 'c1', 'noun', [
      w('mala', 'ma-LA', 'مالج', 'ماڵە',
        ['Duvarı malayla düzeltti.', 'du-va-RI ma-lay-LA dü-zelt-Tİ', 'سوّى الجدار بالمالج.', 'دیوارەکەی بە ماڵە ڕێک کردەوە.']),
      w('keski', 'kes-Kİ', 'إزميل', 'قەڵەمی ئاسنین',
        ['Taşı keskiyle yontuyor.', 'ta-ŞI kes-kiy-LE yon-tu-YOR', 'ينحت الحجر بالإزميل.', 'بەردەکە بە قەڵەمی ئاسنین دەتاشێت.']),
    ]),
  ], 'Sorani names for builders’ hand tools are regional'),
];

export const LEX_B22_SITE: VocabItem[] = [...STRUCTURE, ...SURFACES, ...SITE_TOOLS];
