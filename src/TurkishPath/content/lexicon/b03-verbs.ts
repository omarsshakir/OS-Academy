import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 03 — B1 verbs of persuasion, feeling, change and discovery.
 *
 * Three families dominate, and the notes are written around them:
 *
 *   - verbs that take a person AND a thing in different cases
 *     (`hatırlatmak`: `bana toplantıyı`; `suçlamak`: `beni hırsızlıkla`);
 *   - transitive / intransitive pairs whose other half a learner already has
 *     (`artmak` / `artırmak`, and `artırmak` finally gives the existing
 *     `azaltmak` the partner it has been naming);
 *   - antonym pairs authored together so the opposites section grows with the
 *     vocabulary (`üretmek` / `tüketmek`, `inşa etmek` / `yıkmak`).
 */

const PEOPLE: VocabItem[] = pack('verbs', 'b1', 'verb', [
  {
    ...w('kavga etmek', 'kav-GA et-mek', 'يتشاجر', 'شەڕکردن',
      ['Komşularla kavga etmek istemiyorum.', 'kom-şu-lar-LA kav-GA et-MEK is-TE-mi-yo-rum', 'لا أريد أن أتشاجر مع الجيران.', 'نامەوێت لەگەڵ دراوسێکان شەڕ بکەم.']),
    note: b('الطرف الآخر مع «-le / -la»: «kardeşiyle kavga etti» تشاجر مع أخيه.', 'لایەنی تر بە «-le / -la»: «kardeşiyle kavga etti».'),
  },
  {
    ...w('ikna etmek', 'ik-NA et-mek', 'يُقنع', 'قایلکردن',
      ['Babamı sonunda ikna ettim.', 'ba-ba-MI so-nun-DA ik-NA et-TİM', 'أقنعت أبي أخيراً.', 'لە کۆتاییدا باوکمم قایل کرد.']),
    note: b('ما يُقنَع به بحالة «-e / -a»: «onu gelmeye ikna ettim» أقنعته بالمجيء.', 'بە «-e / -a»: «onu gelmeye ikna ettim».'),
  },
  w('uyarmak', 'u-yar-MAK', 'يحذّر، ينبّه', 'ئاگادارکردنەوە',
    ['Doktor beni sigara konusunda uyardı.', 'dok-TOR be-Nİ si-ga-RA ko-nu-sun-DA u-yar-DI', 'حذّرني الطبيب بشأن التدخين.', 'دکتۆرەکە سەبارەت بە جگەرە ئاگاداری کردمەوە.']),
  {
    ...w('suçlamak', 'suç-la-MAK', 'يتّهم؛ يلوم', 'تۆمەتبارکردن',
      ['Beni haksız yere suçladı.', 'be-Nİ hak-SIZ ye-RE suç-la-DI', 'اتّهمني ظلماً.', 'بە ناهەق تۆمەتباری کردم.']),
    note: b('التهمة مع «-le / -la»: «hırsızlıkla suçlandı» اتُّهم بالسرقة.', 'تۆمەتەکە بە «-le / -la»: «hırsızlıkla suçlandı».'),
  },
  {
    ...w('affetmek', 'af-fet-MEK', 'يسامح، يعفو', 'لێبووردن',
      ['Lütfen beni affet.', 'lüt-FEN be-Nİ af-FET', 'أرجوك سامحني.', 'تکایە لێم ببوورە.']),
    note: b('ومنه عبارة المجاملة «affedersiniz» = عفواً، المعذرة.', 'لێرەوە: «affedersiniz» = ببوورە.'),
  },
  {
    ...w('hatırlatmak', 'ha-tır-lat-MAK', 'يُذكّر', 'بیرخستنەوە',
      ['Bana toplantıyı hatırlatır mısın?', 'ba-NA top-lan-tı-YI ha-tır-la-TIR mı-SIN', 'هل تذكّرني بالاجتماع؟', 'کۆبوونەوەکەم بیر دەخەیتەوە؟']),
    note: b('الشخص بحالة «-e / -a» والشيء مفعول مباشر: «bana toplantıyı hatırlat».', 'کەسەکە بە «-e / -a»، شتەکە بەرکار: «bana toplantıyı hatırlat».'),
  },
  w('şaşırtmak', 'şa-şırt-MAK', 'يُدهش، يفاجئ', 'سەرسامکردن',
    ['Sınav sonucu herkesi şaşırttı.', 'sı-NAV so-nu-CU her-ke-Sİ şa-şırt-TI', 'فاجأت نتيجة الامتحان الجميع.', 'ئەنجامی تاقیکردنەوەکە هەمووانی سەرسام کرد.']),
]);

const MIND: VocabItem[] = pack('verbs', 'b1', 'verb', [
  w('hayal etmek', 'ha-YAL et-mek', 'يتخيّل', 'خەیاڵکردن',
    ['Yeni evimizi hayal ediyorum.', 'ye-Nİ e-vi-mi-Zİ ha-YAL e-di-YO-rum', 'أتخيّل بيتنا الجديد.', 'خەیاڵی ماڵە نوێیەکەمان دەکەم.']),
  {
    ...w('emin olmak', 'e-MİN ol-mak', 'يتأكّد، يكون متأكّداً', 'دڵنیابوون',
      ['Kapıyı kilitlediğinden emin misin?', 'ka-pı-YI ki-lit-le-di-ğin-DEN e-MİN mi-SİN', 'هل أنت متأكّد من أنك أقفلت الباب؟', 'دڵنیایت کە دەرگاکەت قوفڵ داوە؟']),
    note: b('ما يُتأكّد منه بحالة «-den / -dan»: «bundan eminim» أنا متأكّد من هذا.', 'بە «-den / -dan»: «bundan eminim».'),
  },
  w('rahatlamak', 'ra-hat-la-MAK', 'يرتاح', 'ئاسوودە بوون',
    ['Sınav bitince rahatladım.', 'sı-NAV bi-tin-CE ra-hat-la-DIM', 'ارتحت عندما انتهى الامتحان.', 'کاتێک تاقیکردنەوەکە تەواو بوو ئاسوودە بووم.']),
  w('sakinleşmek', 'sa-kin-leş-MEK', 'يهدأ', 'ئارام بوونەوە',
    ['Önce sakinleş, sonra konuşalım.', 'ön-CE sa-kin-LEŞ son-RA ko-nu-şa-LIM', 'اهدأ أولاً ثم لنتحدّث.', 'سەرەتا ئارام بەرەوە، پاشان قسە دەکەین.']),
  {
    ...w('takip etmek', 'ta-KİP et-mek', 'يتابع؛ يلاحق', 'بەدواداچوون',
      ['Haberleri internetten takip ediyorum.', 'ha-ber-le-Rİ in-ter-net-TEN ta-KİP e-di-YO-rum', 'أتابع الأخبار عبر الإنترنت.', 'لە ئینتەرنێتەوە بەدوای هەواڵەکاندا دەچم.']),
    note: b('معنيان: يتابع («haberleri takip etmek»)، ويلاحق شخصاً («bizi bir araba takip ediyor» سيارة تلاحقنا).', 'دوو واتا: بەدواداچوون و شوێنکەوتن.'),
  },
  w('araştırmak', 'a-raş-tır-MAK', 'يبحث، يستقصي', 'لێکۆڵینەوە',
    ['Tatil için otelleri araştırıyorum.', 'ta-TİL i-ÇİN o-tel-le-Rİ a-raş-tı-rı-YO-rum', 'أبحث عن الفنادق من أجل العطلة.', 'بۆ پشووەکە لە ئوتێلەکان دەکۆڵمەوە.']),
  w('incelemek', 'in-ce-le-MEK', 'يفحص بتمعّن', 'بە وردی پشکنین',
    ['Doktor tahlil sonuçlarını inceledi.', 'dok-TOR tah-LİL so-nuç-la-rı-NI in-ce-le-Dİ', 'فحص الطبيب نتائج التحاليل.', 'دکتۆرەکە ئەنجامی پشکنینەکانی بە وردی سەیر کرد.']),
  w('keşfetmek', 'keş-fet-MEK', 'يكتشف', 'دۆزینەوە',
    ['Şehirde güzel bir kafe keşfettim.', 'şe-hir-DE gü-ZEL BİR ka-FE keş-fet-TİM', 'اكتشفت مقهى جميلاً في المدينة.', 'کافێیەکی جوانم لە شارەکەدا دۆزییەوە.']),
  w('icat etmek', 'i-CAT et-mek', 'يخترع', 'داهێنان',
    ['Telefonu kim icat etti?', 'te-le-fo-NU KİM i-CAT et-Tİ', 'من اخترع الهاتف؟', 'کێ تەلەفۆنی داهێنا؟']),
]);

const CHANGE: VocabItem[] = pack('verbs', 'b1', 'verb', [
  {
    ...w('artırmak', 'ar-tır-MAK', 'يزيد، يرفع', 'زیادکردن',
      ['Şirket maaşları yüzde on artırdı.', 'şir-KET ma-aş-la-RI yüz-DE ON ar-tır-DI', 'رفعت الشركة الرواتب عشرة بالمئة.', 'کۆمپانیاکە مووچەکانی دە لە سەد زیاد کرد.']),
    opposite: ['azaltmak'],
    note: b('فعل متعدٍّ؛ اللازم «artmak»: «fiyatlar arttı» لكن «fiyatları artırdılar».', 'تێپەڕە؛ تێنەپەڕەکەی «artmak»ە: «fiyatlar arttı».'),
  },
  w('çoğalmak', 'ço-ğal-MAK', 'يكثر، يتكاثر', 'زۆربوون',
    ['Bahar gelince kuşlar çoğalıyor.', 'ba-HAR ge-lin-CE kuş-LAR ço-ğa-lı-YOR', 'يكثر عدد الطيور حين يأتي الربيع.', 'کاتی بەهار باڵندەکان زۆر دەبن.']),
  {
    ...w('küçülmek', 'kü-çül-MEK', 'يصغر، ينكمش', 'بچووکبوونەوە',
      ['Kazağım yıkanınca küçüldü.', 'ka-za-ĞIM yı-ka-nın-CA kü-çül-DÜ', 'انكمشت كنزتي بعد الغسل.', 'بلوزەکەم دوای شۆردن بچووک بووەوە.']),
    opposite: ['büyümek'],
  },
  w('yükselmek', 'yük-sel-MEK', 'يرتفع', 'بەرزبوونەوە',
    ['Fiyatlar her ay yükseliyor.', 'fi-yat-LAR HER AY yük-se-li-YOR', 'ترتفع الأسعار كل شهر.', 'نرخەکان هەموو مانگێک بەرز دەبنەوە.']),
  {
    ...w('yıkmak', 'yık-MAK', 'يهدم', 'ڕووخاندن',
      ['Eski binayı yıktılar.', 'es-Kİ bi-na-YI yık-tı-LAR', 'هدموا المبنى القديم.', 'بینا کۆنەکەیان ڕووخاند.']),
    opposite: ['inşa etmek'],
  },
  {
    ...w('inşa etmek', 'in-ŞA et-mek', 'يبني، يشيّد', 'بیناکردن',
      ['Buraya yeni bir hastane inşa edilecek.', 'bu-ra-YA ye-Nİ BİR has-ta-NE in-ŞA e-di-le-CEK', 'سيُبنى مستشفى جديد هنا.', 'نەخۆشخانەیەکی نوێ لێرە دروست دەکرێت.']),
    opposite: ['yıkmak'],
  },
  {
    ...w('üretmek', 'ü-ret-MEK', 'يُنتج', 'بەرهەمهێنان',
      ['Bu fabrika araba parçası üretiyor.', 'BU fab-ri-KA a-ra-BA par-ça-SI ü-re-ti-YOR', 'ينتج هذا المصنع قطع غيار السيارات.', 'ئەم کارگەیە پارچەی ئۆتۆمبێل بەرهەم دەهێنێت.']),
    opposite: ['tüketmek'],
  },
  {
    ...w('tüketmek', 'tü-ket-MEK', 'يستهلك', 'بەکاربردن',
      ['Bu araba çok benzin tüketiyor.', 'BU a-ra-BA ÇOK ben-ZİN tü-ke-ti-YOR', 'هذه السيارة تستهلك بنزيناً كثيراً.', 'ئەم ئۆتۆمبێلە بەنزینێکی زۆر دەخوات.']),
    opposite: ['üretmek'],
  },
]);

const PURSUIT: VocabItem[] = [
  ...pack('verbs', 'a2', 'verb', [
    {
      ...w('kaçmak', 'kaç-MAK', 'يهرب', 'هەڵاتن',
        ['Hırsız polisi görünce kaçtı.', 'hır-SIZ po-li-Sİ gö-rün-CE kaç-TI', 'هرب اللص عندما رأى الشرطة.', 'دزەکە کاتێک پۆلیسی بینی هەڵات.']),
      note: b('ما يُهرَب منه بحالة «-den / -dan»: «evden kaçtı» هرب من البيت.', 'بە «-den / -dan»: «evden kaçtı».'),
    },
  ]),
  ...pack('verbs', 'b1', 'verb', [
    w('saklanmak', 'sak-lan-MAK', 'يختبئ', 'خۆشاردنەوە',
      ['Çocuk yatağın altına saklandı.', 'ço-CUK ya-ta-ĞIN al-tı-NA sak-lan-DI', 'اختبأ الطفل تحت السرير.', 'منداڵەکە لە ژێر جێگاکە خۆی شاردەوە.']),
    w('yakalamak', 'ya-ka-la-MAK', 'يمسك، يقبض على', 'گرتن',
      ['Polis hırsızı yakaladı.', 'po-LİS hır-sı-ZI ya-ka-la-DI', 'قبضت الشرطة على اللص.', 'پۆلیس دزەکەی گرت.']),
    w('kovalamak', 'ko-va-la-MAK', 'يطارد', 'ڕاونان',
      ['Köpek kediyi kovaladı.', 'kö-PEK ke-di-Yİ ko-va-la-DI', 'طارد الكلب القطة.', 'سەگەکە پشیلەکەی ڕاونا.']),
  ]),
];

export const LEX_B03_VERBS: VocabItem[] = [...PEOPLE, ...MIND, ...CHANGE, ...PURSUIT];
