import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 16 — the economy as the news reports it (`kur`, `alım
 * gücü`, `hisse senedi`, `gümrük vergisi`, `tekel`, `asgari` / `azami`) and
 * the language of the mind (`kişilik`, `bellek`, `bilinçaltı`, `özsaygı`,
 * `içe dönük` / `dışa dönük`).
 */

const ECONOMY: VocabItem[] = [
  ...pack('finance', 'a2', 'noun', [
    {
      ...w('ödeme', 'ö-de-ME', 'دفع، سداد', 'پارەدان',
        ['Ödemeyi kredi kartıyla yapabilir miyim?', 'ö-de-me-Yİ kre-Dİ kar-tıy-LA ya-pa-bi-LİR mi-yim', 'هل يمكنني الدفع ببطاقة الائتمان؟', 'دەتوانم بە کارتی بانکی پارە بدەم؟']),
      note: b('«ödeme yapmak» يدفع؛ و«kapıda ödeme» الدفع عند الاستلام.', '«kapıda ödeme» = پارەدان لە کاتی گەیاندن.'),
    },
  ]),
  ...pack('finance', 'b1', 'noun', [
    {
      ...w('tüketici', 'tü-ke-ti-Cİ', 'مستهلك', 'بەکاربەر',
        ['Tüketiciler fiyatların yükselmesinden rahatsız.', 'tü-ke-ti-ci-LER fi-yat-la-RIN yük-sel-me-sin-DEN ra-hat-SIZ', 'المستهلكون منزعجون من ارتفاع الأسعار.', 'بەکاربەران لە بەرزبوونەوەی نرخەکان ناڕەحەتن.']),
      opposite: ['üretici'],
    },
    {
      ...w('üretici', 'ü-re-ti-Cİ', 'منتِج', 'بەرهەمهێنەر',
        ['Meyveyi doğrudan üreticiden alıyoruz.', 'mey-ve-Yİ doğ-ru-DAN ü-re-ti-ci-DEN a-lı-YO-ruz', 'نشتري الفاكهة مباشرة من المنتِج.', 'میوەکە ڕاستەوخۆ لە بەرهەمهێنەرەکە دەکڕین.']),
      opposite: ['tüketici'],
    },
    {
      ...w('kayıp', 'ka-YIP', 'خسارة؛ مفقود', 'زیان؛ ون',
        ['Şirket bu yıl büyük bir kayıp yaşadı.', 'şir-KET BU YIL bü-YÜK BİR ka-YIP ya-şa-DI', 'تكبّدت الشركة خسارة كبيرة هذا العام.', 'کۆمپانیاکە ئەمساڵ زیانێکی گەورەی بینی.']),
      opposite: ['kazanç'],
      note: b('يسقط حرف العلّة: «kaybı»؛ ويأتي صفةً بمعنى «مفقود»: «kayıp çocuk».', 'پیتی بزوێن دەکەوێت: «kaybı»؛ «kayıp çocuk» = منداڵی ون.'),
    },
  ]),
  ...pack('finance', 'b2', 'noun', [
    {
      ...w('kur', 'KUR', 'سعر الصرف', 'نرخی ئاڵوگۆڕ',
        ['Dolar kuru bugün yine yükseldi.', 'do-LAR ku-RU bu-GÜN yi-NE yük-sel-Dİ', 'ارتفع سعر صرف الدولار مجدداً اليوم.', 'نرخی ئاڵوگۆڕی دۆلار ئەمڕۆ دیسان بەرز بووەوە.']),
      note: b('معنى آخر: «kur yapmak» يتودّد ويغازل.', 'واتای تر: «kur yapmak» = دڵداری کردن.'),
    },
  ]),
  ...pack('society', 'b2', 'noun', [
    w('orta sınıf', 'or-TA sı-nıf', 'الطبقة الوسطى', 'چینی ناوەند',
      ['Ekonomik kriz en çok orta sınıfı etkiledi.', 'e-ko-no-MİK KRİZ EN ÇOK or-TA sı-nı-FI et-ki-le-Dİ', 'أثّرت الأزمة الاقتصادية في الطبقة الوسطى أكثر من غيرها.', 'قەیرانی ئابووری زیاتر لە هەموو کاری کردە سەر چینی ناوەند.']),
  ]),
  ...pack('finance', 'c1', 'noun', [
    {
      ...w('deflasyon', 'def-las-YON', 'انكماش الأسعار', 'دیفلەیشن',
        ['Deflasyon dönemlerinde fiyatlar genel olarak düşer.', 'def-las-YON dö-nem-le-rin-DE fi-yat-LAR ge-NEL o-la-RAK dü-ŞER', 'تنخفض الأسعار عموماً في فترات الانكماش.', 'لە ماوەکانی دیفلەیشندا نرخەکان بە گشتی دادەبەزن.']),
      opposite: ['enflasyon'],
    },
    {
      ...w('hisse senedi', 'his-SE se-ne-di', 'سهم', 'پشک',
        ['Babam birkaç şirketin hisse senedini aldı.', 'ba-BAM bir-KAÇ şir-ke-TİN his-SE se-ne-di-Nİ al-DI', 'اشترى أبي أسهماً في عدّة شركات.', 'باوکم پشکی چەند کۆمپانیایەکی کڕی.']),
      note: b('يُختصر في الكلام إلى «hisse».', 'بە کورتی: «hisse».'),
    },
    w('dış ticaret', 'DIŞ ti-ca-ret', 'التجارة الخارجية', 'بازرگانیی دەرەکی',
      ['Ülkenin dış ticaret açığı büyüyor.', 'ül-ke-NİN DIŞ ti-ca-RET a-çı-ĞI bü-yü-YOR', 'يتّسع عجز التجارة الخارجية للبلاد.', 'کورتهێنانی بازرگانیی دەرەکیی وڵات گەورە دەبێت.']),
    w('gümrük vergisi', 'güm-RÜK ver-gi-si', 'رسوم جمركية', 'باجی گومرگ',
      ['İthal arabalara yüksek gümrük vergisi uygulanıyor.', 'it-HAL a-ra-ba-la-RA yük-SEK güm-RÜK ver-gi-Sİ uy-gu-la-nı-YOR', 'تُفرض رسوم جمركية عالية على السيارات المستوردة.', 'باجی گومرگی بەرز لەسەر ئۆتۆمبێلی هاوردە دادەنرێت.']),
    {
      ...w('tekel', 'te-KEL', 'احتكار', 'قۆرخکاری',
        ['Şirket bu pazarda tekel oluşturdu.', 'şir-KET BU pa-zar-DA te-KEL o-luş-tur-DU', 'أنشأت الشركة احتكاراً في هذه السوق.', 'کۆمپانیاکە قۆرخکارییەکی لەم بازاڕەدا دروست کرد.']),
      note: b('كان اسم مؤسسة الدولة لاحتكار التبغ والكحول، ولا يزال يُطلق على دكاكينها: «tekel bayisi».', '«tekel bayisi» = دوکانی جگەرە.'),
    },
    w('alım gücü', 'a-LIM gü-cü', 'القدرة الشرائية', 'توانای کڕین',
      ['Enflasyon yüzünden halkın alım gücü düştü.', 'en-flas-YON yü-zün-DEN hal-KIN a-LIM gü-CÜ düş-TÜ', 'انخفضت القدرة الشرائية للناس بسبب التضخّم.', 'بەهۆی هەڵئاوسانەوە توانای کڕینی خەڵک کەم بووەوە.']),
  ]),
  ...pack('finance', 'c1', 'adjective', [
    {
      ...w('asgari', 'as-ga-Rİ', 'الحدّ الأدنى', 'کەمترین',
        ['Başvuru için asgari şartları karşılamanız gerekiyor.', 'baş-vu-RU i-ÇİN as-ga-Rİ şart-la-RI kar-şı-la-ma-NIZ ge-re-ki-YOR', 'يجب أن تستوفوا الشروط الدنيا للتقديم.', 'بۆ پێشکەشکردن دەبێت کەمترین مەرجەکان پڕبکەنەوە.']),
      opposite: ['azami'],
      note: b('يأتي قبل الاسم غالباً: «asgari ücret» الحدّ الأدنى للأجور.', '«asgari ücret» = کەمترین مووچە.'),
    },
  ]),
  ...pack('formal', 'c1', 'adjective', [
    {
      ...w('azami', 'a-za-Mİ', 'الحدّ الأقصى', 'زۆرترین',
        ['Bu yolda azami hız doksan kilometre.', 'BU yol-DA a-za-Mİ HIZ dok-SAN ki-lo-MET-re', 'السرعة القصوى على هذا الطريق تسعون كيلومتراً.', 'زۆرترین خێرایی لەم ڕێگایەدا نەوەد کیلۆمەترە.']),
      opposite: ['asgari'],
      note: b('يأتي قبل الاسم غالباً: «azami hız» السرعة القصوى.', '«azami hız» = زۆرترین خێرایی.'),
    },
  ]),
];

const MIND: VocabItem[] = [
  ...pack('personality', 'b1', 'noun', [
    {
      ...w('kişilik', 'ki-şi-LİK', 'شخصية', 'کەسایەتی',
        ['Kardeşimle kişiliklerimiz çok farklı.', 'kar-de-şim-LE ki-şi-lik-le-ri-MİZ ÇOK fark-LI', 'شخصيتي وشخصية أخي مختلفتان جداً.', 'کەسایەتیی من و براکەم زۆر جیاوازە.']),
      note: b('«kişilik testi» اختبار الشخصية؛ غير «karakter» بمعنى شخصية الرواية.', '«kişilik testi» = تاقیکردنەوەی کەسایەتی.'),
    },
  ]),
  ...pack('emotions', 'b1', 'adjective', [
    {
      ...w('duygusal', 'duy-gu-SAL', 'عاطفي', 'سۆزداری',
        ['Film çok duygusaldı, herkes ağladı.', 'FİLM ÇOK duy-gu-SAL-dı her-KES ağ-la-DI', 'كان الفيلم عاطفياً جداً، بكى الجميع.', 'فیلمەکە زۆر سۆزداری بوو، هەمووان گریان.']),
      note: b('للشخص: «çok duygusal biri» شخص سريع التأثّر.', 'بۆ مرۆڤ: کەسی هەستیار.'),
    },
  ]),
  ...pack('health', 'b2', 'noun', [
    {
      ...w('bellek', 'bel-LEK', 'ذاكرة', 'بیرگە',
        ['Yaşlandıkça bellek zayıflayabilir.', 'yaş-lan-dık-ÇA bel-LEK za-yıf-la-ya-bi-LİR', 'قد تضعف الذاكرة مع التقدّم في السن.', 'بە پیربوون لەوانەیە بیرگە لاواز ببێت.']),
      note: b('مرادف «hafıza»؛ ويُقال لذاكرة الحاسوب أيضاً.', 'هاوواتای «hafıza»؛ بیرگەی کۆمپیوتەریش.'),
    },
  ]),
  ...pack('health', 'b2', 'adjective', [
    w('psikolojik', 'psi-ko-lo-JİK', 'نفسي', 'دەروونی',
      ['Kazadan sonra psikolojik destek aldı.', 'ka-za-DAN SON-ra psi-ko-lo-JİK des-TEK al-DI', 'تلقّى دعماً نفسياً بعد الحادث.', 'دوای ڕووداوەکە پاڵپشتیی دەروونی وەرگرت.']),
  ]),
  ...pack('academic', 'b2', 'adjective', [
    {
      ...w('mantıksal', 'man-tık-SAL', 'منطقي (متعلّق بالمنطق)', 'لۆژیکی',
        ['Bu sonuca mantıksal bir yolla ulaştık.', 'BU so-nu-CA man-tık-SAL BİR yol-LA u-laş-TIK', 'وصلنا إلى هذه النتيجة بطريقة منطقية.', 'بە ڕێگایەکی لۆژیکی گەیشتینە ئەم ئەنجامە.']),
      note: b('«mantıksal» متعلّق بالمنطق والاستدلال، أما «mantıklı» فبمعنى «معقول».', '«mantıksal» پەیوەندی بە لۆژیکەوە هەیە؛ «mantıklı» = ژیرانە.'),
    },
  ]),
  ...reviewKurdish([
    ...pack('health', 'c1', 'noun', [
      w('bilinçaltı', 'bi-LİNÇ-al-tı', 'العقل الباطن', 'نەست',
        ['Rüyalar bilinçaltının dili olarak görülür.', 'rü-ya-LAR bi-LİNÇ-al-tı-nın di-Lİ o-la-RAK gö-rü-LÜR', 'تُعدّ الأحلام لغة العقل الباطن.', 'خەونەکان وەک زمانی نەست سەیر دەکرێن.']),
      {
        ...w('özsaygı', 'ÖZ-say-gı', 'احترام الذات', 'ڕێزگرتن لە خۆ',
          ['Sürekli eleştirilen çocukların özsaygısı düşük olabilir.', 'sü-rek-Lİ e-leş-ti-ri-LEN ço-cuk-la-RIN ÖZ-say-gı-sı dü-ŞÜK o-la-bi-LİR', 'قد يكون احترام الذات منخفضاً لدى الأطفال الذين يُنتقدون باستمرار.', 'منداڵانێک کە بەردەوام ڕەخنەیان لێدەگیرێت لەوانەیە ڕێزیان بۆ خۆیان کەم بێت.']),
        note: b('قريب من «özgüven» الثقة بالنفس، لكنه يخصّ تقدير المرء لقيمته.', 'نزیکە لە «özgüven».'),
      },
      w('kaygı bozukluğu', 'kay-GI bo-zuk-lu-ğu', 'اضطراب القلق', 'نەخۆشیی دڵەڕاوکێ',
        ['Kaygı bozukluğu terapiyle tedavi edilebilir.', 'kay-GI bo-zuk-lu-ğu te-ra-piy-LE te-da-Vİ e-di-le-bi-LİR', 'يمكن علاج اضطراب القلق بالعلاج النفسي.', 'نەخۆشیی دڵەڕاوکێ بە چارەسەری دەروونی چارەسەر دەکرێت.']),
      w('dikkat dağınıklığı', 'dik-KAT da-ğı-nık-lı-ğı', 'تشتّت الانتباه', 'پەرتبوونی سەرنج',
        ['Telefon, çocuklarda dikkat dağınıklığına yol açabiliyor.', 'te-le-FON ço-cuk-lar-DA dik-KAT da-ğı-nık-lı-ğı-NA YOL a-ça-bi-li-YOR', 'قد يسبّب الهاتف تشتّت الانتباه لدى الأطفال.', 'مۆبایل لەوانەیە ببێتە هۆی پەرتبوونی سەرنج لە منداڵاندا.']),
    ]),
    ...pack('personality', 'c1', 'adjective', [
      {
        ...w('içe dönük', 'i-ÇE dö-nük', 'انطوائي', 'ناوگەرا',
          ['İçe dönük biri olduğu için kalabalıkta rahat edemiyor.', 'i-ÇE dö-nük bi-Rİ ol-du-ğu i-ÇİN ka-la-ba-lık-TA ra-HAT e-DE-mi-yor', 'لا يرتاح في الزحام لأنه شخص انطوائي.', 'چونکە کەسێکی ناوگەرایە لە قەرەباڵغیدا ئاسوودە نییە.']),
        opposite: ['dışa dönük'],
      },
      {
        ...w('dışa dönük', 'dı-ŞA dö-nük', 'منبسط، منفتح اجتماعياً', 'دەرگەرا',
          ['Dışa dönük insanlar yeni ortamlara kolay uyum sağlar.', 'dı-ŞA dö-nük in-san-LAR ye-Nİ or-tam-la-RA ko-LAY u-YUM sağ-LAR', 'يتأقلم المنبسطون بسهولة مع البيئات الجديدة.', 'کەسانی دەرگەرا بە ئاسانی لەگەڵ ژینگەی نوێ دەگونجێن.']),
        opposite: ['içe dönük'],
      },
    ]),
  ], 'clinical and psychological terms rendered descriptively in Sorani; flagged for review'),
];

export const LEX_B16_ECONOMY_PSYCHOLOGY: VocabItem[] = [...ECONOMY, ...MIND];
