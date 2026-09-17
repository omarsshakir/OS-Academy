import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 08 — the stronger feelings (`coşku`, `dehşet`, `hasret`) and
 * the transitive and reflexive verbs that pair with batch 07's verbs of
 * change: `genişlemek` / `daralmak` happen by themselves, `uzatmak` /
 * `kısaltmak` are done to something, `soyunmak` / `taranmak` are done to
 * oneself. Antonym pairs are linked in both directions.
 */

const FEELINGS: VocabItem[] = [
  ...pack('emotions', 'b1', 'noun', [
    {
      ...w('neşe', 'ne-ŞE', 'بهجة، مرح', 'دڵخۆشی',
        ['Çocukların neşesi bütün eve yayıldı.', 'ço-cuk-la-RIN ne-şe-Sİ bü-TÜN e-VE ya-yıl-DI', 'انتشر مرح الأطفال في البيت كله.', 'دڵخۆشیی منداڵەکان هەموو ماڵەکەی گرتەوە.']),
      opposite: ['hüzün'],
    },
  ]),
  ...pack('emotions', 'b2', 'noun', [
    w('coşku', 'coş-KU', 'حماس، اندفاع', 'گوڕوتین',
      ['Taraftarlar maçı büyük bir coşkuyla izledi.', 'ta-raf-tar-LAR ma-ÇI bü-YÜK BİR coş-kuy-LA iz-le-Dİ', 'تابع المشجّعون المباراة بحماس كبير.', 'هاندەرەکان بە گوڕوتینێکی زۆرەوە سەیری یارییەکەیان کرد.']),
    {
      ...w('huzursuzluk', 'hu-zur-suz-LUK', 'قلق، عدم ارتياح', 'نائارامی',
        ['Kararı beklerken içimde bir huzursuzluk vardı.', 'ka-ra-RI bek-ler-KEN i-çim-DE BİR hu-zur-suz-LUK var-DI', 'كان في داخلي قلق وأنا أنتظر القرار.', 'کاتی چاوەڕێی بڕیارەکە بووم نائارامییەک لە دڵمدا هەبوو.']),
      note: b('يُقال للاضطراب العام أيضاً: «toplumsal huzursuzluk» اضطراب اجتماعي.', '«toplumsal huzursuzluk» = نائارامیی کۆمەڵایەتی.'),
    },
    {
      ...w('minnet', 'min-NET', 'امتنان', 'سپاسگوزاری',
        ['Yardımınız için size minnet borçluyum.', 'yar-dı-mı-nız i-ÇİN si-ZE min-NET borç-LU-yum', 'أنا مدين لكم بالامتنان على مساعدتكم.', 'بۆ یارمەتییەکەتان قەرزاری سپاسگوزاریتانم.']),
      note: b('«minnet borçlu olmak» يدين بالفضل؛ والصفة «minnettar» ممتنّ.', '«minnettar» = سپاسگوزار.'),
    },
    w('tiksinti', 'tik-sin-Tİ', 'اشمئزاز', 'قێزلێبوونەوە',
      ['Çöpün kokusu içimde tiksinti uyandırdı.', 'çö-PÜN ko-ku-SU i-çim-DE tik-sin-Tİ u-yan-dır-DI', 'أثارت رائحة القمامة في نفسي اشمئزازاً.', 'بۆنی زبڵەکە قێزی لێ هەستاندم.']),
    {
      ...w('dehşet', 'deh-ŞET', 'رعب، هول', 'تۆقین',
        ['Depremin görüntüleri herkesi dehşete düşürdü.', 'dep-re-MİN gö-rün-tü-le-Rİ her-ke-Sİ deh-şe-TE dü-şür-DÜ', 'أصابت صور الزلزال الجميع بالهلع.', 'وێنەکانی بوومەلەرزەکە هەمووانی تۆقاند.']),
      note: b('في العامية تعني أيضاً «مذهل»: «dehşet bir film» فيلم مذهل.', 'لە زمانی ڕۆژانەدا: «زۆر نایاب» — «dehşet bir film».'),
    },
    {
      ...w('umutsuzluk', 'u-mut-suz-LUK', 'يأس', 'نائومێدی',
        ['Umutsuzluğa kapılma, bir yolunu buluruz.', 'u-mut-suz-lu-ĞA ka-PIL-ma BİR yo-lu-NU bu-lu-RUZ', 'لا تستسلم لليأس، سنجد حلاً.', 'تووشی نائومێدی مەبە، ڕێگایەک دەدۆزینەوە.']),
      opposite: ['umut'],
    },
    {
      ...w('hasret', 'has-RET', 'حنين، شوق', 'تامەزرۆیی',
        ['Yıllarca memleketine hasret kaldı.', 'yıl-lar-CA mem-le-ke-ti-NE has-RET kal-DI', 'ظلّ سنوات مشتاقاً إلى بلده.', 'بە ساڵان تامەزرۆی نیشتمانەکەی مایەوە.']),
      note: b('«hasret kalmak» يُحرم من شيء ويشتاق إليه، وهو أقوى من «özlem».', '«hasret kalmak»؛ بەهێزترە لە «özlem».'),
    },
  ]),
];

const VERBS: VocabItem[] = [
  ...pack('verbs', 'a2', 'verb', [
    {
      ...w('soyunmak', 'so-yun-MAK', 'يخلع ملابسه', 'جل داکەندن',
        ['Denize girmek için soyundular.', 'de-ni-ZE gir-MEK i-ÇİN so-yun-du-LAR', 'خلعوا ملابسهم ليسبحوا في البحر.', 'بۆ مەلەکردن لە دەریا جلەکانیان داکەند.']),
      opposite: ['giyinmek'],
    },
  ]),
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('birleştirmek', 'bir-leş-tir-MEK', 'يوحّد، يدمج', 'یەکخستن',
        ['İki küçük masayı birleştirip büyük bir masa yaptık.', 'i-Kİ kü-ÇÜK ma-sa-YI bir-leş-ti-RİP bü-YÜK BİR ma-SA yap-TIK', 'ضممنا طاولتين صغيرتين وصنعنا طاولة كبيرة.', 'دوو مێزی بچووکمان پێکەوە لکاند و مێزێکی گەورەمان دروست کرد.']),
      opposite: ['ayırmak'],
      note: b('مجازياً: «güçleri birleştirmek» يوحّد الجهود.', 'مەجازی: «güçleri birleştirmek».'),
    },
    {
      ...w('ayırmak', 'a-yır-MAK', 'يفصل؛ يخصّص', 'جیاکردنەوە؛ تەرخانکردن',
        ['Beyaz çamaşırları renklilerden ayır.', 'be-YAZ ça-ma-şır-la-RI renk-li-ler-DEN a-YIR', 'افصل الغسيل الأبيض عن الملوّن.', 'جلە سپییەکان لە ڕەنگاوڕەنگەکان جیا بکەرەوە.']),
      opposite: ['birleştirmek'],
      note: b('معنى آخر: «يخصّص» — «bana biraz vakit ayır» خصّص لي بعض الوقت.', 'واتای تر: تەرخانکردن — «bana biraz vakit ayır».'),
    },
    {
      ...w('genişlemek', 'ge-niş-le-MEK', 'يتّسع', 'فراوان بوون',
        ['Şehir son yıllarda çok genişledi.', 'şe-HİR SON yıl-lar-DA ÇOK ge-niş-le-Dİ', 'اتّسعت المدينة كثيراً في السنوات الأخيرة.', 'شارەکە لەم ساڵانەی دواییدا زۆر فراوان بوو.']),
      opposite: ['daralmak'],
    },
    {
      ...w('yükseltmek', 'yük-selt-MEK', 'يرفع', 'بەرزکردنەوە',
        ['Lütfen sesinizi yükseltmeyin.', 'LÜT-fen se-si-ni-Zİ yük-SELT-me-yin', 'من فضلكم لا ترفعوا أصواتكم.', 'تکایە دەنگتان بەرز مەکەنەوە.']),
      opposite: ['alçaltmak'],
      note: b('يُقال للأسعار والمستوى أيضاً: «fiyatları yükseltmek» يرفع الأسعار.', 'بۆ نرخیش: «fiyatları yükseltmek».'),
    },
    {
      ...w('uzatmak', 'u-zat-MAK', 'يطيل، يمدّد؛ يناول', 'درێژکردنەوە',
        ['Vizemi üç ay uzattım.', 'vi-ze-Mİ ÜÇ AY u-zat-TIM', 'مدّدت تأشيرتي ثلاثة أشهر.', 'ڤیزاکەم سێ مانگ درێژ کردەوە.']),
      opposite: ['kısaltmak'],
      note: b('معنى آخر: «يناول» — «bana tuzu uzatır mısın?» هل تناولني الملح؟', 'واتای تر: دان بە دەست — «bana tuzu uzatır mısın?».'),
    },
    {
      ...w('kısaltmak', 'kı-salt-MAK', 'يقصّر؛ يختصر', 'کورتکردنەوە',
        ['Terzi pantolonumu kısalttı.', 'ter-Zİ pan-to-lo-nu-MU kı-salt-TI', 'قصّر الخيّاط بنطالي.', 'بەرگدروومەکە پانتۆڵەکەمی کورت کردەوە.']),
      opposite: ['uzatmak'],
      note: b('معنى آخر: «يختصر» — «konuşmanı kısalt» اختصر كلامك.', 'واتای تر: پوختکردنەوە — «konuşmanı kısalt».'),
    },
    {
      ...w('küçültmek', 'kü-çült-MEK', 'يصغّر', 'بچووککردنەوە',
        ['Fotoğrafı göndermeden önce küçült.', 'fo-toğ-ra-FI gön-der-me-DEN ÖN-ce kü-ÇÜLT', 'صغّر الصورة قبل إرسالها.', 'پێش ناردن وێنەکە بچووک بکەرەوە.']),
      opposite: ['büyütmek'],
    },
    {
      ...w('büyütmek', 'bü-yüt-MEK', 'يكبّر؛ يربّي', 'گەورەکردن؛ پەروەردەکردن',
        ['Annem bizi tek başına büyüttü.', 'an-NEM bi-Zİ TEK ba-şı-NA bü-yüt-TÜ', 'ربّتنا أمي وحدها.', 'دایکم بە تەنها پەروەردەی کردین.']),
      opposite: ['küçültmek'],
      note: b('المعنى الأصلي «يكبّر»: «fotoğrafı büyütmek»؛ ومجازياً «يهوّل»: «olayı büyütme» لا تهوّل الأمر.', 'گەورەکردن؛ «olayı büyütme» = زل مەکە.'),
    },
    w('rahatlatmak', 'ra-hat-lat-MAK', 'يريح، يطمئن', 'ئاسوودەکردن',
      ['Doktorun sözleri beni rahatlattı.', 'dok-to-RUN söz-le-Rİ be-Nİ ra-hat-lat-TI', 'طمأنتني كلمات الطبيب.', 'قسەکانی دکتۆرەکە ئاسوودەیان کردم.']),
    w('eğlendirmek', 'eğ-len-dir-MEK', 'يسلّي', 'کەیفخۆشکردن',
      ['Palyaço çocukları çok eğlendirdi.', 'pal-ya-ÇO ço-cuk-la-RI ÇOK eğ-len-dir-Dİ', 'سلّى المهرّج الأطفال كثيراً.', 'گاڵتەچییەکە منداڵەکانی زۆر کەیفخۆش کرد.']),
    {
      ...w('yormak', 'yor-MAK', 'يُتعب', 'ماندووکردن',
        ['Bu uzun yolculuk beni çok yordu.', 'BU u-ZUN yol-cu-LUK be-Nİ ÇOK yor-DU', 'أتعبتني هذه الرحلة الطويلة كثيراً.', 'ئەم گەشتە درێژە زۆر ماندووی کردم.']),
      opposite: ['dinlendirmek'],
      note: b('«kafa yormak» يُجهد ذهنه في التفكير.', '«kafa yormak» = مێشک ماندووکردن.'),
    },
    {
      ...w('uyutmak', 'u-yut-MAK', 'يُنيم', 'خەواندن',
        ['Bebeği uyutmak bir saat sürdü.', 'be-be-Ğİ u-yut-MAK BİR sa-AT sür-DÜ', 'استغرق إنامة الطفل ساعة.', 'خەواندنی منداڵەکە کاتژمێرێکی خایاند.']),
      opposite: ['uyandırmak'],
    },
    {
      ...w('taranmak', 'ta-ran-MAK', 'يمشّط شعره', 'قژی خۆ شانەکردن',
        ['Sabah yıkanıp tarandıktan sonra kahvaltı ederim.', 'sa-BAH yı-ka-NIP ta-ran-dık-TAN SON-ra kah-val-TI e-de-RİM', 'صباحاً أغتسل وأمشّط شعري ثم أتناول الفطور.', 'بەیانیان خۆم دەشۆم و قژم شانە دەکەم، پاشان نانی بەیانی دەخۆم.']),
      note: b('فعل انعكاسي: يمشّط المرء شعره بنفسه؛ و«saçını taramak» أشيع في الكلام.', 'کاری گەڕاوەیە؛ «saçını taramak» باوترە.'),
    },
  ]),
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('daralmak', 'da-ral-MAK', 'يضيق', 'تەسک بوونەوە',
        ['Yıkayınca kazağım daraldı.', 'yı-ka-yın-CA ka-za-ĞIM da-ral-DI', 'ضاقت كنزتي بعد غسلها.', 'دوای شوشتن بلوزەکەم تەسک بووەوە.']),
      opposite: ['genişlemek'],
      note: b('مجازياً: «içim daraldı» ضاق صدري.', 'مەجازی: «içim daraldı» = دڵم تەنگ بوو.'),
    },
    {
      ...w('alçalmak', 'al-çal-MAK', 'ينخفض؛ يتدنّى', 'نزم بوونەوە',
        ['Uçurtma yavaş yavaş alçaldı.', 'u-çurt-MA ya-VAŞ ya-vaş al-çal-DI', 'انخفضت الطائرة الورقية شيئاً فشيئاً.', 'بادبادەکەکە وردە وردە نزم بووەوە.']),
      opposite: ['yükselmek'],
      note: b('مجازياً: «يتدنّى أخلاقياً، يفقد كرامته».', 'مەجازی: سووک بوون.'),
    },
    {
      ...w('alçaltmak', 'al-çalt-MAK', 'يخفض؛ يُذلّ', 'نزمکردنەوە',
        ['Sandalyenin yüksekliğini biraz alçalt.', 'san-dal-ye-NİN yük-sek-li-ği-Nİ bi-RAZ al-ÇALT', 'اخفض ارتفاع الكرسي قليلاً.', 'بەرزیی کورسییەکە کەمێک نزم بکەرەوە.']),
      opposite: ['yükseltmek'],
      note: b('مجازياً: «يُهين» — «kimseyi alçaltma» لا تُهن أحداً.', 'مەجازی: سووککردن.'),
    },
    {
      ...w('güçlendirmek', 'güç-len-dir-MEK', 'يقوّي، يعزّز', 'بەهێزکردن',
        ['Bu antlaşma iki ülkenin ilişkilerini güçlendirecek.', 'BU ant-laş-MA i-Kİ ül-ke-NİN i-liş-ki-le-ri-Nİ güç-len-di-re-CEK', 'ستعزّز هذه الاتفاقية العلاقات بين البلدين.', 'ئەم ڕێککەوتنە پەیوەندییەکانی هەردوو وڵات بەهێز دەکات.']),
      opposite: ['zayıflatmak'],
    },
    {
      ...w('zayıflatmak', 'za-yıf-lat-MAK', 'يُضعف', 'لاوازکردن',
        ['Stres bağışıklık sistemini zayıflatır.', 'STRES ba-ğı-şık-LIK sis-te-mi-Nİ za-yıf-la-TIR', 'يُضعف التوتّر جهاز المناعة.', 'فشاری دەروونی سیستەمی بەرگری لاواز دەکات.']),
      opposite: ['güçlendirmek'],
    },
    w('sakinleştirmek', 'sa-kin-leş-tir-MEK', 'يهدّئ', 'ئارامکردنەوە',
      ['Ağlayan bebeği sakinleştirmeye çalıştı.', 'ağ-la-YAN be-be-Ğİ sa-kin-leş-tir-me-YE ça-lış-TI', 'حاولت تهدئة الطفل الباكي.', 'هەوڵی دا منداڵە گریاوەکە ئارام بکاتەوە.']),
    w('utandırmak', 'u-tan-dır-MAK', 'يُخجل، يُحرج', 'شەرمەزارکردن',
      ['Herkesin önünde beni utandırma.', 'her-ke-SİN ö-nün-DE be-Nİ u-tan-DIR-ma', 'لا تُحرجني أمام الجميع.', 'لەبەردەم هەمووان شەرمەزارم مەکە.']),
    {
      ...w('dinlendirmek', 'din-len-dir-MEK', 'يُريح', 'پشوو پێدان',
        ['Ekrana çok baktın, gözlerini biraz dinlendir.', 'ek-ra-NA ÇOK bak-TIN göz-le-ri-Nİ bi-RAZ din-len-DİR', 'نظرت إلى الشاشة كثيراً، أرِح عينيك قليلاً.', 'زۆر سەیری شاشەکەت کرد، کەمێک پشوو بە چاوەکانت بدە.']),
      opposite: ['yormak'],
    },
    {
      ...w('karartmak', 'ka-rart-MAK', 'يُعتم؛ يسوّد', 'تاریککردن',
        ['Film için salonun ışıklarını kararttılar.', 'FİLM i-ÇİN sa-lo-NUN ı-şık-la-rı-NI ka-rart-tı-LAR', 'أعتموا القاعة من أجل الفيلم.', 'بۆ فیلمەکە گڵۆپەکانی هۆڵەکەیان تاریک کرد.']),
      opposite: ['aydınlatmak'],
      note: b('مجازياً: «moralimi kararttı» عكّر مزاجي.', 'مەجازی: «moralimi kararttı».'),
    },
    {
      ...w('aydınlatmak', 'ay-dın-lat-MAK', 'يُنير؛ يوضّح', 'ڕووناککردنەوە',
        ['Sokak lambaları yolu aydınlatıyor.', 'so-KAK lam-ba-la-RI yo-LU ay-dın-la-tı-YOR', 'تُنير مصابيح الشارع الطريق.', 'چراکانی شەقام ڕێگاکە ڕووناک دەکەنەوە.']),
      opposite: ['karartmak'],
      note: b('مجازياً: «يكشف» — «olayı aydınlatmak» يكشف ملابسات الحادثة.', 'مەجازی: ئاشکراکردن.'),
    },
  ]),
];

export const LEX_B08_FEELINGS_VERBS: VocabItem[] = [...FEELINGS, ...VERBS];
