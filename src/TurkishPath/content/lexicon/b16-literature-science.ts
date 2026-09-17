import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 16 — the vocabulary of talking about books and about the
 * natural world at B1–C1: how a story is built (`karakter`, `olay örgüsü`,
 * `tema`, `metafor`), the forms of Turkish literature (`nazım` / `nesir`,
 * `destan`, `atasözü`, `dörtlük`), and school science from the atom to the
 * solar system.
 *
 * Literary and science terms sit in technical categories, so their Sorani is
 * flagged for review automatically.
 */

const LITERATURE: VocabItem[] = [
  ...pack('literary', 'b1', 'noun', [
    {
      ...w('karakter', 'ka-rak-TER', 'شخصية؛ طبع', 'کارەکتەر',
        ['Romanın ana karakteri genç bir öğretmen.', 'ro-ma-NIN a-NA ka-rak-te-Rİ GENÇ BİR öğ-ret-MEN', 'الشخصية الرئيسية في الرواية معلّم شاب.', 'کارەکتەری سەرەکیی ڕۆمانەکە مامۆستایەکی گەنجە.']),
      note: b('معنى آخر: «طبع، خُلق» — «güçlü bir karakteri var» شخصيته قوية؛ وفي الحاسوب «حرف».', 'واتای تر: خوو و ڕەوشت؛ لە کۆمپیوتەردا: پیت.'),
    },
    {
      ...w('atasözü', 'a-TA-sö-zü', 'مثل شعبي', 'پەندی پێشینان',
        ['Damlaya damlaya göl olur, bildiğim en güzel atasözü.', 'dam-la-YA dam-la-YA GÖL o-LUR BİL-di-ğim EN gü-ZEL a-TA-sö-zü', '«قطرة بعد قطرة تصنع بحيرة» أجمل مثل أعرفه.', '«دڵۆپ دڵۆپ دەبێتە گۆل» جوانترین پەندی پێشینانە کە دەیزانم.']),
      note: b('يُكتب كلمة واحدة، وجمعه «atasözleri».', 'بە یەک وشە دەنووسرێت؛ کۆکەی «atasözleri».'),
    },
    {
      ...w('efsane', 'ef-sa-NE', 'أسطورة', 'ئەفسانە',
        ['Bu kale hakkında ilginç bir efsane anlatılır.', 'BU ka-LE hak-kın-DA il-GİNÇ BİR ef-sa-NE an-la-tı-LIR', 'تُروى أسطورة مثيرة عن هذه القلعة.', 'ئەفسانەیەکی سەرنجڕاکێش دەربارەی ئەم قەڵایە دەگێڕدرێتەوە.']),
      note: b('في العامية: «efsane bir maç» مباراة أسطورية.', 'لە قسەی ڕۆژانەدا: «efsane bir maç».'),
    },
    {
      ...w('kahraman', 'kah-ra-MAN', 'بطل', 'پاڵەوان',
        ['Kitaptaki kahraman sonunda köyüne döner.', 'ki-tap-ta-Kİ kah-ra-MAN so-nun-DA kö-yü-NE dö-NER', 'يعود البطل في الكتاب إلى قريته في النهاية.', 'پاڵەوانی کتێبەکە لە کۆتاییدا دەگەڕێتەوە گوندەکەی.']),
      note: b('للبطولة في الواقع والأدب معاً: «romanın kahramanı» بطل الرواية.', 'هەم بۆ ژیان و هەم بۆ ئەدەب.'),
    },
    {
      ...w('biyografi', 'bi-yog-ra-Fİ', 'سيرة شخص', 'ژیاننامە',
        ['Atatürk’ün biyografisini okudum.', 'a-ta-TÜR-kün bi-yog-ra-fi-si-Nİ o-ku-DUM', 'قرأت سيرة أتاتورك.', 'ژیاننامەی ئەتاتورکم خوێندەوە.']),
      note: b('غير «özgeçmiş» السيرة الذاتية المقدَّمة للوظيفة.', 'جیاوازە لە «özgeçmiş» (سی ڤی).'),
    },
  ]),
  ...pack('literary', 'b2', 'noun', [
    w('tema', 'TE-ma', 'موضوع رئيسي، ثيمة', 'تەوەر',
      ['Şairin şiirlerinde ölüm teması sık görülür.', 'şa-i-RİN şi-ir-le-rin-DE ö-LÜM te-ma-SI SIK gö-rü-LÜR', 'يتكرّر موضوع الموت كثيراً في قصائد الشاعر.', 'تەوەری مردن زۆرجار لە شیعرەکانی شاعیرەکەدا دەبینرێت.']),
    {
      ...w('mizah', 'mi-ZAH', 'فكاهة، أدب ساخر', 'تەنز',
        ['Aziz Nesin mizahıyla tanınan bir yazardır.', 'a-ZİZ ne-SİN mi-za-hıy-LA ta-nı-NAN BİR ya-ZAR-dır', 'عزيز نسين كاتب معروف بأدبه الساخر.', 'عەزیز نەسین نووسەرێکە بە تەنزەکەی ناسراوە.']),
      note: b('«mizah anlayışı» حسّ الفكاهة.', '«mizah anlayışı» = هەستی گاڵتەوگەپ.'),
    },
    {
      ...w('destan', 'des-TAN', 'ملحمة', 'داستان',
        ['Köroğlu destanını dedemden dinledim.', 'KÖR-oğ-lu des-ta-nı-NI de-dem-DEN din-le-DİM', 'سمعت ملحمة كوراوغلو من جدّي.', 'داستانی کوڕئۆغڵووم لە باپیرمەوە بیست.']),
      note: b('مجازياً: «bir kahramanlık destanı yazdılar» سطّروا ملحمة بطولية.', 'مەجازی: «kahramanlık destanı».'),
    },
    w('dörtlük', 'dört-LÜK', 'رباعية (مقطع شعري)', 'چوارینە',
      ['Şiirin ilk dörtlüğünü ezberledim.', 'şi-i-RİN İLK dört-lü-ğü-NÜ ez-ber-le-DİM', 'حفظت الرباعية الأولى من القصيدة.', 'یەکەم چوارینەی شیعرەکەم لەبەر کرد.']),
  ]),
  ...pack('school', 'b2', 'adjective', [
    {
      ...w('okuryazar', 'o-KUR-ya-zar', 'يقرأ ويكتب، متعلّم', 'خوێندەوار',
        ['Köyün yaşlılarının çoğu okuryazar değildi.', 'kö-YÜN yaş-lı-la-rı-NIN ço-ĞU o-KUR-ya-zar de-ĞİL-di', 'لم يكن معظم كبار السن في القرية يقرؤون ويكتبون.', 'زۆربەی بەساڵاچووانی گوندەکە خوێندەوار نەبوون.']),
      note: b('مجازياً: «bilgisayar okuryazarı» ملمّ بالحاسوب؛ و«okuryazarlık» محو الأمية.', '«okuryazarlık» = خوێندەواری.'),
    },
  ]),
  ...pack('literary', 'c1', 'noun', [
    w('olay örgüsü', 'o-LAY ör-gü-sü', 'الحبكة', 'پلۆتی چیرۆک',
      ['Filmin olay örgüsü çok karışıktı.', 'fil-MİN o-LAY ör-gü-SÜ ÇOK ka-rı-ŞIK-tı', 'كانت حبكة الفيلم معقّدة جداً.', 'پلۆتی فیلمەکە زۆر ئاڵۆز بوو.']),
    {
      ...w('metafor', 'me-ta-FOR', 'استعارة', 'مێتافۆر',
        ['Şair hayatı bir yolculuk metaforuyla anlatıyor.', 'şa-İR ha-ya-TI BİR yol-cu-LUK me-ta-fo-ruy-LA an-la-tı-YOR', 'يصف الشاعر الحياة باستعارة الرحلة.', 'شاعیرەکە ژیان بە مێتافۆری گەشتێک دەگێڕێتەوە.']),
      note: b('مرادفه الأقدم «istiare»؛ و«benzetme» التشبيه.', 'هاوواتای «istiare».'),
    },
    {
      ...w('nazım', 'na-ZIM', 'النظم، الشعر الموزون', 'هۆنراوە',
        ['Divan edebiyatında nazım, nesirden daha çok önemsenirdi.', 'di-VAN e-de-bi-ya-tın-DA na-ZIM ne-sir-DEN da-HA ÇOK ö-nem-se-nir-Dİ', 'كان النظم يحظى في الأدب الديواني باهتمام أكبر من النثر.', 'لە ئەدەبی دیواندا هۆنراوە زیاتر لە پەخشان گرنگی پێدەدرا.']),
      opposite: ['nesir'],
      note: b('يسقط حرف العلّة مع اللواحق: «nazmı».', 'پیتی بزوێن دەکەوێت: «nazmı».'),
    },
    {
      ...w('nesir', 'ne-SİR', 'النثر', 'پەخشان',
        ['Yazar hem şiir hem nesir türünde eserler verdi.', 'ya-ZAR HEM şi-İR HEM ne-SİR tü-rün-DE e-ser-LER ver-Dİ', 'قدّم الكاتب أعمالاً في الشعر والنثر معاً.', 'نووسەرەکە بەرهەمی هەم لە شیعر و هەم لە پەخشاندا پێشکەش کرد.']),
      opposite: ['nazım'],
      note: b('يسقط حرف العلّة: «nesri»؛ ومرادفه الحديث «düzyazı».', 'پیتی بزوێن دەکەوێت: «nesri»؛ هاوواتای «düzyazı».'),
    },
    {
      ...w('başyapıt', 'BAŞ-ya-pıt', 'تحفة فنّية', 'شاکار',
        ['Bu roman yazarın başyapıtı sayılır.', 'BU ro-MAN ya-za-RIN BAŞ-ya-pı-tı sa-yı-LIR', 'تُعدّ هذه الرواية تحفة الكاتب.', 'ئەم ڕۆمانە بە شاکاری نووسەرەکە دادەنرێت.']),
      note: b('مرادف «şaheser».', 'هاوواتای «şaheser».'),
    },
  ]),
];

const SCIENCE: VocabItem[] = [
  ...pack('science', 'a2', 'noun', [
    {
      ...w('gaz', 'GAZ', 'غاز', 'گاز',
        ['Mutfakta gaz kokusu var, pencereyi aç.', 'mut-fak-TA GAZ ko-ku-SU VAR pen-ce-re-Yİ AÇ', 'هناك رائحة غاز في المطبخ، افتح النافذة.', 'بۆنی گاز لە چێشتخانەکەدا هەیە، پەنجەرەکە بکەرەوە.']),
      note: b('معنى آخر: «دوّاسة البنزين» — «gaza basmak»؛ ومجازياً «gaz vermek» يحمّس.', 'واتای تر: «gaza basmak» = پێ نان بە گازدا.'),
    },
    w('gezegen', 'ge-ze-GEN', 'كوكب', 'هەسارە',
      ['Mars, Güneş’e en yakın dördüncü gezegendir.', 'MARS gü-ne-ŞE EN ya-KIN dör-dün-CÜ ge-ze-GEN-dir', 'المريخ رابع كوكب من حيث القرب من الشمس.', 'مەریخ چوارەم هەسارەی نزیکە لە خۆر.']),
    w('uzay', 'u-ZAY', 'الفضاء', 'بۆشایی ئاسمان',
      ['Çocukken uzaya gitmeyi hayal ederdim.', 'ço-cuk-KEN u-za-YA git-me-Yİ ha-YAL e-der-DİM', 'كنت أحلم في طفولتي بالسفر إلى الفضاء.', 'لە منداڵیدا خەونم بە چوون بۆ بۆشایی ئاسمان دەبینی.']),
    w('astronot', 'ast-ro-NOT', 'رائد فضاء', 'ئاسماننەورد',
      ['Astronotlar altı ay uzay istasyonunda kaldı.', 'ast-ro-not-LAR al-TI AY u-ZAY is-tas-yo-nun-DA kal-DI', 'بقي روّاد الفضاء ستة أشهر في المحطة الفضائية.', 'ئاسماننەوردەکان شەش مانگ لە وێستگەی بۆشایی ئاسماندا مانەوە.']),
  ]),
  ...pack('science', 'b1', 'noun', [
    w('atom', 'a-TOM', 'ذرّة', 'گەردیلە',
      ['Su molekülü üç atomdan oluşur.', 'SU mo-le-kü-LÜ ÜÇ a-tom-DAN o-lu-ŞUR', 'يتكوّن جزيء الماء من ثلاث ذرّات.', 'گەردی ئاو لە سێ گەردیلە پێکدێت.']),
    w('mikroskop', 'mik-ros-KOP', 'مجهر', 'مایکرۆسکۆپ',
      ['Hücreleri mikroskopla inceledik.', 'hüc-re-le-Rİ mik-ros-kop-LA in-ce-le-DİK', 'فحصنا الخلايا بالمجهر.', 'خانەکانمان بە مایکرۆسکۆپ پشکنی.']),
    w('teleskop', 'te-les-KOP', 'مقراب، تلسكوب', 'تەلەسکۆپ',
      ['Teleskopla Satürn’ün halkalarını gördük.', 'te-les-kop-LA sa-TÜRN-ün hal-ka-la-rı-NI gör-DÜK', 'رأينا حلقات زحل بالتلسكوب.', 'بە تەلەسکۆپ ئەڵقەکانی زوحەلمان بینی.']),
    {
      ...w('uydu', 'uy-DU', 'قمر صناعي؛ تابع', 'مانگی دەستکرد',
        ['Hava tahminleri uydu görüntülerine dayanıyor.', 'ha-VA tah-min-le-Rİ uy-DU gö-rün-tü-le-ri-NE da-ya-nı-YOR', 'تعتمد توقّعات الطقس على صور الأقمار الصناعية.', 'پێشبینییەکانی کەشوهەوا پشت بە وێنەکانی مانگی دەستکرد دەبەستن.']),
      note: b('معنى آخر: «تابع» — القمر «Dünya’nın uydusu» تابع الأرض.', 'واتای تر: تابیعی هەسارەیەک، وەک مانگ بۆ زەوی.'),
    },
    w('güneş sistemi', 'gü-NEŞ sis-te-mi', 'المجموعة الشمسية', 'کۆمەڵەی خۆر',
      ['Güneş sisteminin en büyük gezegeni Jüpiter’dir.', 'gü-NEŞ sis-te-mi-NİN EN bü-YÜK ge-ze-ge-Nİ jü-pi-TER-dir', 'المشتري أكبر كوكب في المجموعة الشمسية.', 'موشتەری گەورەترین هەسارەی کۆمەڵەی خۆرە.']),
  ]),
  ...pack('science', 'b1', 'adjective', [
    {
      ...w('sıvı', 'sı-VI', 'سائل', 'شل',
        ['Uçakta sıvı ürünler için sınırlama var.', 'u-çak-TA sı-VI ü-rün-LER i-ÇİN sı-nır-la-MA VAR', 'هناك قيود على المنتجات السائلة في الطائرة.', 'لە فڕۆکەدا سنوور بۆ بەرهەمە شلەکان هەیە.']),
      opposite: ['katı'],
      note: b('يأتي اسماً أيضاً: «bol sıvı tüketin» أكثروا من شرب السوائل.', 'وەک ناو: شلە — «bol sıvı tüketin».'),
    },
  ]),
  ...pack('science', 'b2', 'verb', [
    w('buharlaşmak', 'bu-har-laş-MAK', 'يتبخّر', 'هەڵمبوون',
      ['Sıcakta su çabuk buharlaşır.', 'sı-cak-TA SU ça-BUK bu-har-la-ŞIR', 'يتبخّر الماء بسرعة في الحرّ.', 'لە گەرمادا ئاو زوو هەڵم دەبێت.']),
  ]),
  ...pack('science', 'b2', 'noun', [
    {
      ...w('donma noktası', 'don-MA nok-ta-sı', 'نقطة التجمّد', 'خاڵی بەستن',
        ['Suyun donma noktası sıfır derecedir.', 'su-YUN don-MA nok-ta-SI sı-FIR de-re-CE-dir', 'نقطة تجمّد الماء صفر درجة.', 'خاڵی بەستنی ئاو سفر پلەیە.']),
      note: b('وعكسها «kaynama noktası» نقطة الغليان.', 'پێچەوانەکەی «kaynama noktası».'),
    },
  ]),
  ...pack('science', 'c1', 'noun', [
    w('ekoloji', 'e-ko-lo-Jİ', 'علم البيئة', 'ئیکۆلۆژی',
      ['Barajın bölgenin ekolojisine zarar vereceği söyleniyor.', 'ba-ra-JIN böl-ge-NİN e-ko-lo-ji-si-NE za-RAR ve-re-ce-Ğİ söy-le-ni-YOR', 'يُقال إن السدّ سيضرّ ببيئة المنطقة.', 'دەگوترێت بەنداوەکە زیان بە ژینگەی ناوچەکە دەگەیەنێت.']),
  ]),
  ...reviewKurdish(pack('environment', 'c1', 'noun', [
    w('karbon ayak izi', 'kar-BON a-yak i-zi', 'البصمة الكربونية', 'شوێنپێی کاربۆن',
      ['Toplu taşıma kullanarak karbon ayak izimizi azaltabiliriz.', 'top-LU ta-şı-MA kul-la-na-RAK kar-BON a-YAK i-zi-mi-Zİ a-zal-ta-bi-li-RİZ', 'يمكننا تقليل بصمتنا الكربونية باستعمال النقل العام.', 'بە بەکارهێنانی گواستنەوەی گشتی دەتوانین شوێنپێی کاربۆنمان کەم بکەینەوە.']),
  ]), 'environmental term calqued into Sorani; wording not settled'),
];

export const LEX_B16_LITERATURE_SCIENCE: VocabItem[] = [...LITERATURE, ...SCIENCE];
