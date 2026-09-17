import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 01 — everyday verbs, part 1.
 *
 * The verbs of the body and the day: being born and dying, dressing and
 * washing, meeting, hugging, biting, yawning. Most are A2/B1 and most are the
 * kind a learner needs to UNDERSTAND long before they need to produce them.
 *
 * The notes carry the verb information a translation cannot:
 *
 *   - case government, where Turkish and Arabic disagree (`beğenmek` turns the
 *     Arabic sentence inside out; `sarılmak` and `tırmanmak` take the dative);
 *   - the transitive / intransitive split (`ısınmak` / `ısıtmak`,
 *     `giyinmek` / `giymek`, `kokmak` / `koklamak`);
 *   - the second meaning that would otherwise ambush a reader (`çalmak` steals,
 *     plays and rings; `yenmek` is also the passive of `yemek`).
 */

const EVERYDAY: VocabItem[] = [
  ...pack('verbs', 'a1', 'verb', [
    {
      ...w('beğenmek', 'be-ğen-MEK', 'يُعجَب بـ', 'پێ جوان بوون',
        ['Bu elbiseyi çok beğendim.', 'BU el-bi-se-Yİ ÇOK be-ğen-DİM', 'أعجبني هذا الفستان كثيراً.', 'ئەم کراسەم زۆر پێ جوان بوو.']),
      note: b(
        '⚠️ البنية معكوسة عن العربية. في العربية الشيء هو الفاعل: «أعجبني الفستان». في التركية أنت الفاعل والشيء مفعول به بحالة «-i»: «elbiseyi beğendim» — حرفياً «استحسنتُ الفستانَ».',
        '⚠️ ڕێزمانەکە پێچەوانەی عەرەبییە: تۆ بکەریت و شتەکە بەرکارە بە «-i»: «elbiseyi beğendim».',
      ),
    },
    w('kahvaltı etmek', 'kah-val-TI et-mek', 'يتناول الفطور', 'نانی بەیانی خواردن',
      ['Saat yedide kahvaltı ederiz.', 'sa-AT ye-di-DE kah-val-TI e-de-RİZ', 'نتناول الفطور في الساعة السابعة.', 'کاتژمێر حەوت نانی بەیانی دەخۆین.']),
  ]),
  ...pack('verbs', 'a2', 'verb', [
    {
      ...w('çalmak', 'çal-MAK', 'يسرق؛ يعزف؛ يرنّ', 'دزین؛ ژەنین؛ زەنگ لێدان',
        ['Hırsız telefonumu çaldı.', 'hır-SIZ te-le-fo-nu-MU çal-DI', 'سرق اللص هاتفي.', 'دزەکە تەلەفۆنەکەمی دزی.']),
      note: b(
        'ثلاثة معانٍ شائعة يحدّدها السياق: يسرق («telefonumu çaldı»)، يعزف («gitar çalıyor»)، يرنّ («telefon çalıyor»، «kapı çaldı»).',
        'سێ واتا بەپێی دۆخ: دزین («telefonumu çaldı»)، ژەنین («gitar çalıyor»)، زەنگ لێدان («telefon çalıyor»).',
      ),
    },
    w('dans etmek', 'DANS et-mek', 'يرقص', 'سەما کردن',
      ['Düğünde bütün gece dans ettik.', 'dü-ğün-DE bü-TÜN ge-CE DANS et-TİK', 'رقصنا طوال الليل في العرس.', 'لە زەماوەندەکەدا هەموو شەو سەمامان کرد.']),
    {
      ...w('ölmek', 'öl-MEK', 'يموت', 'مردن',
        ['Dedem geçen yıl öldü.', 'de-DEM ge-ÇEN YIL öl-DÜ', 'توفّي جدّي العام الماضي.', 'باپیرم پار مرد.']),
      opposite: ['doğmak'],
      note: b('عند الحديث عن الناس بتهذيب يُقال «vefat etmek» أو «hayatını kaybetmek».', 'بە ڕێزەوە بۆ مرۆڤ: «vefat etmek».'),
    },
    {
      ...w('doğmak', 'doğ-MAK', 'يُولَد؛ تشرق الشمس', 'لەدایکبوون؛ هەڵهاتن',
        ['Ben Erbil’de doğdum.', 'BEN er-BİL-de doğ-DUM', 'وُلدت في أربيل.', 'من لە هەولێر لەدایک بووم.']),
      opposite: ['ölmek'],
      note: b('معنى ثانٍ: شروق الشمس — «güneş doğdu».', 'واتای دووەم: هەڵهاتنی خۆر — «güneş doğdu».'),
    },
    w('büyümek', 'bü-yü-MEK', 'يكبر، ينمو', 'گەورەبوون',
      ['Çocuklar ne kadar büyümüş!', 'ço-cuk-LAR NE ka-DAR bü-yü-MÜŞ', 'كم كبر الأطفال!', 'منداڵەکان چەند گەورە بوون!']),
    {
      ...w('özür dilemek', 'ö-ZÜR di-le-mek', 'يعتذر', 'داوای لێبوردن کردن',
        ['Geç kaldığım için özür dilerim.', 'GEÇ kal-dı-ğım i-ÇİN ö-ZÜR di-le-RİM', 'أعتذر عن تأخّري.', 'داوای لێبوردن دەکەم بۆ دواکەوتنم.']),
      note: b('الشخص المُعتذَر منه بحالة «-den / -dan»: «senden özür dilerim» أعتذر منك.', 'کەسەکە بە «-den / -dan»: «senden özür dilerim».'),
    },
    w('gülümsemek', 'gü-lüm-se-MEK', 'يبتسم', 'زەردەخەنە کردن',
      ['Fotoğrafta herkes gülümsüyor.', 'fo-toğ-raf-TA her-KES gü-lüm-sü-YOR', 'الجميع يبتسمون في الصورة.', 'لە وێنەکەدا هەمووان زەردەخەنە دەکەن.']),
    {
      ...w('giyinmek', 'gi-yin-MEK', 'يرتدي ملابسه', 'جل لەبەرکردن',
        ['Çabuk giyin, geç kalıyoruz!', 'ça-BUK gi-YİN GEÇ ka-lı-YO-ruz', 'ارتدِ ملابسك بسرعة، سنتأخّر!', 'خێرا جلەکانت لەبەر بکە، دوادەکەوین!']),
      note: b(
        'فعل انعكاسي بلا مفعول: «giyindim» ارتديت ملابسي. أما «giymek» فيحتاج مفعولاً: «ceketi giydim».',
        'بێ بەرکار: «giyindim». بەڵام «giymek» بەرکاری دەوێت: «ceketi giydim».',
      ),
    },
    w('yıkanmak', 'yı-kan-MAK', 'يغتسل', 'خۆشۆردن',
      ['Sıcak suyla yıkandım.', 'sı-CAK suy-LA yı-kan-DIM', 'اغتسلت بماء ساخن.', 'بە ئاوی گەرم خۆم شۆرد.']),
    {
      ...w('buluşmak', 'bu-luş-MAK', 'يلتقي على موعد', 'بەیەکگەیشتن',
        ['Arkadaşımla kafede buluştum.', 'ar-ka-da-şım-LA ka-fe-DE bu-luş-TUM', 'التقيت بصديقي في المقهى.', 'لەگەڵ هاوڕێکەم لە کافێیەک بەیەک گەیشتین.']),
      note: b(
        'يأتي مع «-le / -la»: «arkadaşımla buluştum». وهو لقاء مُتّفق عليه؛ اللقاء بالصدفة «karşılaşmak».',
        'لەگەڵ «-le / -la» دێت. buluşmak بە ژوانە؛ بە ڕێکەوت «karşılaşmak».',
      ),
    },
    {
      ...w('seyretmek', 'sey-ret-MEK', 'يشاهد، يتفرّج', 'سەیرکردن',
        ['Balkondan denizi seyrettik.', 'bal-kon-DAN de-ni-Zİ sey-ret-TİK', 'تفرّجنا على البحر من الشرفة.', 'لە بەلکۆنەکەوە سەیری دەریاکەمان کرد.']),
      note: b('مرادف لـ «izlemek»، مع ميل إلى التأمّل والاستمتاع بالمنظر.', 'هاوواتای «izlemek»ە بە چێژوەرگرتن لە دیمەن.'),
    },
    w('boyamak', 'bo-ya-MAK', 'يطلي، يلوّن', 'بۆیاخکردن',
      ['Odayı maviye boyadık.', 'o-da-YI ma-vi-YE bo-ya-DIK', 'طلينا الغرفة باللون الأزرق.', 'ژوورەکەمان شین بۆیاخ کرد.']),
    {
      ...w('toplamak', 'top-la-MAK', 'يجمع؛ يرتّب', 'کۆکردنەوە؛ ڕێکخستن',
        ['Odanı topla, çok dağınık!', 'o-da-NI top-LA ÇOK da-ğı-NIK', 'رتّب غرفتك، إنها فوضوية جداً!', 'ژوورەکەت ڕێک بخە، زۆر تێکچووە!']),
      collocations: ['para toplamak', 'odayı toplamak'],
      note: b(
        'ثلاثة استعمالات: يجمع أشياء («para toplamak»)، يرتّب مكاناً («odayı toplamak»)، يجمع الأعداد («iki ile üçü toplamak»).',
        'سێ بەکارهێنان: کۆکردنەوەی شت، ڕێکخستنی شوێن، کۆکردنەوەی ژمارە.',
      ),
    },
    w('öpmek', 'öp-MEK', 'يقبّل', 'ماچکردن',
      ['Anne bebeğini öptü.', 'an-NE be-be-ği-Nİ öp-TÜ', 'قبّلت الأم طفلها.', 'دایکەکە منداڵە ساواکەی ماچ کرد.']),
  ]),
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('sanmak', 'san-MAK', 'يظنّ', 'وا زانین',
        ['Seni öğretmen sandım.', 'se-Nİ öğ-ret-MEN san-DIM', 'ظننتك المعلّم.', 'وامزانی تۆ مامۆستایت.']),
      note: b('يُستعمل غالباً لظنّ تبيّن خطؤه: «sandım» = ظننت (وكنت مخطئاً).', 'زۆرجار بۆ گومانێکی هەڵە: «sandım».'),
    },
    w('tıraş olmak', 'tı-RAŞ ol-mak', 'يحلق ذقنه', 'ڕیش تاشین',
      ['Babam her sabah tıraş olur.', 'ba-BAM HER sa-BAH tı-RAŞ o-LUR', 'يحلق أبي كل صباح.', 'باوکم هەموو بەیانییەک ڕیشی دەتاشێت.']),
    w('örmek', 'ör-MEK', 'يحيك بالصنّارة', 'چنین',
      ['Anneannem bana kazak ördü.', 'an-NE-an-nem ba-NA ka-ZAK ör-DÜ', 'حاكت لي جدّتي كنزة.', 'داپیرەم بلوزێکی بۆ چنیم.']),
    w('yapıştırmak', 'ya-pış-tır-MAK', 'يلصق', 'لکاندن',
      ['Pulu zarfa yapıştır.', 'pu-LU zar-FA ya-pış-TIR', 'الصق الطابع على الظرف.', 'پوولەکە بە زەرفەکەوە بلکێنە.']),
    {
      ...w('bağlamak', 'bağ-la-MAK', 'يربط؛ يوصل', 'بەستن',
        ['Köpeği ağaca bağladı.', 'kö-pe-Ğİ a-ğa-CA bağ-la-DI', 'ربط الكلب بالشجرة.', 'سەگەکەی بە دارەکەوە بەست.']),
      note: b('معنى شائع آخر: يوصل هاتفياً — «sizi müdüre bağlıyorum» أحوّلك إلى المدير.', 'واتای تر: پەیوەندی پێوەکردن — «sizi müdüre bağlıyorum».'),
    },
    {
      ...w('sarmak', 'sar-MAK', 'يلفّ', 'پێچانەوە',
        ['Hediyeyi renkli kâğıda sardım.', 'he-di-ye-Yİ renk-Lİ kâ-ğı-DA sar-DIM', 'لففت الهدية بورق ملوّن.', 'دیارییەکەم لە کاغەزی ڕەنگاوڕەنگ پێچایەوە.']),
      note: b('مجازاً: «bu dizi beni sardı» = شدّني هذا المسلسل.', 'بە مەجاز: «bu dizi beni sardı» = ئەم زنجیرەیە سەرنجی ڕاکێشام.'),
    },
    w('tartmak', 'tart-MAK', 'يزن', 'کێشان',
      ['Manav domatesleri tarttı.', 'ma-NAV do-ma-tes-le-Rİ tart-TI', 'وزن البائع الطماطم.', 'سەوزەفرۆشەکە تەماتەکانی کێشا.']),
    {
      ...w('ödünç almak', 'ö-DÜNÇ al-mak', 'يستعير', 'بە قەرز وەرگرتن',
        ['Kütüphaneden iki kitap ödünç aldım.', 'kü-tüp-ha-ne-DEN i-Kİ ki-TAP ö-DÜNÇ al-DIM', 'استعرت كتابين من المكتبة.', 'دوو کتێبم لە کتێبخانەکە بە قەرز وەرگرت.']),
      note: b('العكس: «ödünç vermek» = يُعير.', 'پێچەوانە: «ödünç vermek» = بە قەرز دان.'),
    },
    {
      ...w('yenmek', 'yen-MEK', 'يهزم، يتغلّب على', 'بردنەوە بەسەر',
        ['Takımımız rakibi üç sıfır yendi.', 'ta-kı-mı-MIZ ra-ki-Bİ ÜÇ sı-FIR yen-Dİ', 'هزم فريقنا الخصم ثلاثة مقابل صفر.', 'تیمەکەمان ڕکابەرەکەی سێ بە سفر بردەوە.']),
      note: b(
        'الخصم مفعول مباشر («rakibi yendi»). ولا تخلطه بـ «yenmek» = يُؤكَل (المبني للمجهول من yemek): «bu yemek sıcak yenir».',
        'ڕکابەر بەرکارە. تێکەڵی «yenmek» = دەخورێت مەکە: «bu yemek sıcak yenir».',
      ),
    },
    w('zıplamak', 'zıp-la-MAK', 'يقفز', 'بازدان',
      ['Çocuklar yatağın üstünde zıplıyor.', 'ço-cuk-LAR ya-ta-ĞIN üs-tün-DE zıp-lı-YOR', 'يقفز الأطفال على السرير.', 'منداڵەکان لەسەر جێگاکە باز دەدەن.']),
    {
      ...w('tırmanmak', 'tır-man-MAK', 'يتسلّق', 'هەڵگەڕان',
        ['Hafta sonu dağa tırmandık.', 'haf-TA so-NU da-ĞA tır-man-DIK', 'تسلّقنا الجبل في عطلة نهاية الأسبوع.', 'کۆتایی هەفتە بە شاخەکەدا هەڵگەڕاین.']),
      note: b('الشيء المتسلَّق بحالة «-e / -a»: «dağa tırmanmak»، لا «dağı».', 'بە «-e / -a»: «dağa tırmanmak».'),
    },
    {
      ...w('sallamak', 'sal-la-MAK', 'يهزّ؛ يلوّح', 'ڕاوەشاندن',
        ['Bize el salladı.', 'bi-ZE EL sal-la-DI', 'لوّح لنا بيده.', 'دەستی بۆمان ڕاوەشاند.']),
      collocations: ['el sallamak', 'başını sallamak'],
    },
    {
      ...w('sarılmak', 'sa-rıl-MAK', 'يعانق', 'باوەشکردن',
        ['Havalimanında birbirimize sarıldık.', 'ha-va-li-ma-nın-DA bir-bi-ri-mi-ZE sa-rıl-DIK', 'تعانقنا في المطار.', 'لە فڕۆکەخانە باوەشمان بە یەکتردا کرد.']),
      note: b('الشخص المعانَق بحالة «-e / -a»: «anneme sarıldım».', 'کەسەکە بە «-e / -a»: «anneme sarıldım».'),
    },
    {
      ...w('kokmak', 'kok-MAK', 'تفوح منه رائحة', 'بۆن لێهاتن',
        ['Mutfak çok güzel kokuyor.', 'mut-FAK ÇOK gü-ZEL ko-ku-YOR', 'تفوح من المطبخ رائحة جميلة جداً.', 'بۆنێکی زۆر خۆش لە چێشتخانەکە دێت.']),
      note: b(
        'لا تخلطه بـ «koklamak»: في «kokmak» الشيء نفسه يُصدر الرائحة، وفي «koklamak» أنت تشمّ الشيء.',
        'تێکەڵی koklamak مەکە: لە kokmak شتەکە بۆن دەدات، لە koklamak تۆ بۆنی دەکەیت.',
      ),
    },
    w('koklamak', 'kok-la-MAK', 'يشمّ', 'بۆنکردن',
      ['Çiçeği kokladı ve gülümsedi.', 'çi-çe-Ğİ kok-la-DI VE gü-lüm-se-Dİ', 'شمّ الزهرة وابتسم.', 'بۆنی گوڵەکەی کرد و زەردەخەنەی کرد.']),
    w('ısırmak', 'ı-sır-MAK', 'يعضّ', 'گەستن',
      ['Köpek çocuğun elini ısırdı.', 'kö-PEK ço-cu-ĞUN e-li-Nİ ı-sır-DI', 'عضّ الكلب يد الطفل.', 'سەگەکە دەستی منداڵەکەی گەست.']),
    {
      ...w('çiğnemek', 'çiğ-ne-MEK', 'يمضغ؛ يدوس', 'جوین؛ پێشێلکردن',
        ['Yemeğini iyice çiğne.', 'ye-me-ği-Nİ i-yi-CE çiğ-NE', 'امضغ طعامك جيداً.', 'خواردنەکەت باش بجوو.']),
      note: b('معنى آخر: يدوس أو يخالف — «kuralları çiğnemek» يدوس على القواعد.', 'واتای تر: پێشێلکردن — «kuralları çiğnemek».'),
    },
    w('yutmak', 'yut-MAK', 'يبتلع', 'قووتدان',
      ['Hapı suyla yuttu.', 'ha-PI suy-LA yut-TU', 'ابتلع الحبّة بالماء.', 'حەبەکەی بە ئاو قووت دا.']),
    w('esnemek', 'es-ne-MEK', 'يتثاءب', 'باوێشک دان',
      ['Derste herkes esniyordu.', 'ders-TE her-KES es-ni-YOR-du', 'كان الجميع يتثاءبون في الدرس.', 'لە وانەکەدا هەمووان باوێشکیان دەدا.']),
    {
      ...w('ısınmak', 'ı-sın-MAK', 'يسخن، يدفأ', 'گەرمبوون',
        ['Soba yandı, oda ısındı.', 'so-BA yan-DI o-DA ı-sın-DI', 'اشتعلت المدفأة ودفئت الغرفة.', 'سۆبەکە داگیرسا و ژوورەکە گەرم بوو.']),
      opposite: ['soğumak'],
      note: b('فعل لازم؛ متعدّيه «ısıtmak»: «oda ısındı» لكن «odayı ısıttım».', 'تێنەپەڕە؛ تێپەڕەکەی «ısıtmak»ە: «odayı ısıttım».'),
    },
    {
      ...w('soğumak', 'so-ğu-MAK', 'يبرد', 'سارد بوونەوە',
        ['Çayın soğudu, yenisini koyayım.', 'ça-YIN so-ğu-DU ye-ni-si-Nİ ko-ya-YIM', 'برد شايك، دعني أصبّ لك غيره.', 'چاکەت سارد بووەوە، با یەکی نوێت بۆ تێبکەم.']),
      opposite: ['ısınmak'],
      note: b('فعل لازم؛ متعدّيه «soğutmak»: «çay soğudu» لكن «çayı soğuttum».', 'تێنەپەڕە؛ تێپەڕەکەی «soğutmak»ە.'),
    },
  ]),
];

const SHOPPING: VocabItem[] = [
  ...pack('shopping', 'a2', 'verb', [
    {
      ...w('satın almak', 'sa-TIN al-mak', 'يشتري', 'کڕین',
        ['Yeni bir telefon satın aldım.', 'ye-Nİ BİR te-le-FON sa-TIN al-DIM', 'اشتريت هاتفاً جديداً.', 'تەلەفۆنێکی نوێم کڕی.']),
      note: b('«satın almak» أرسم من «almak» وحده؛ في الحديث اليومي يكفي «aldım».', '«satın almak» فەرمیترە؛ لە قسەی ڕۆژانەدا «aldım» بەسە.'),
    },
  ]),
  ...pack('shopping', 'b1', 'verb', [
    {
      ...w('harcamak', 'har-ca-MAK', 'يُنفق', 'خەرجکردن',
        ['Bu ay çok para harcadım.', 'BU AY ÇOK pa-RA har-ca-DIM', 'أنفقت مالاً كثيراً هذا الشهر.', 'ئەم مانگە پارەیەکی زۆرم خەرج کرد.']),
      collocations: ['para harcamak', 'zaman harcamak'],
    },
  ]),
];

const BODY: VocabItem[] = pack('health', 'b1', 'verb', [
  w('hapşırmak', 'hap-şır-MAK', 'يعطس', 'پژمین',
    ['Tozdan dolayı sürekli hapşırıyorum.', 'toz-DAN do-la-YI sü-rek-Lİ hap-şı-rı-YO-rum', 'أعطس باستمرار بسبب الغبار.', 'بەهۆی تۆزەوە بەردەوام دەپژمم.']),
]);

export const LEX_B01_VERBS_1: VocabItem[] = [...EVERYDAY, ...SHOPPING, ...BODY];
