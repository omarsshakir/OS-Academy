import type { VocabItem } from '@/TurkishPath/types/content';
import { b, needsReview, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 01 — the classroom, the trades, the weather and the outdoors.
 *
 * Jobs are the domain where Turkish morphology does the most free work: nine of
 * the fifteen trade words below are a noun plus `-cı / -ci / -çı / -çi`
 * (`balık → balıkçı`, `tamir → tamirci`, `temizlik → temizlikçi`). The suffix
 * follows vowel harmony and turns voiceless after a voiceless consonant, which
 * is why the same ending is spelled four ways — a student who sees the pattern
 * across the list can build trade names nobody taught them.
 *
 * Weather adjectives work the same way with `-lı / -li / -lu / -lü`
 * (`bulut → bulutlu`, `kar → karlı`, `rüzgâr → rüzgârlı`).
 */

const SCHOOL: VocabItem[] = [
  ...pack('school', 'a1', 'noun', [
    w('kurşun kalem', 'kur-ŞUN ka-lem', 'قلم رصاص', 'قەڵەمی ڕەساس',
      ['Sınavda kurşun kalem kullanın.', 'sı-nav-DA kur-ŞUN ka-LEM kul-la-NIN', 'استخدموا قلم الرصاص في الامتحان.', 'لە تاقیکردنەوەدا قەڵەمی ڕەساس بەکاربهێنن.']),
  ]),
  ...pack('school', 'a2', 'noun', [
    w('kalemtıraş', 'ka-lem-tı-RAŞ', 'برّاية', 'قەڵەمتاش',
      ['Kalemtıraşını ödünç alabilir miyim?', 'ka-lem-tı-ra-şı-NI ö-DÜNÇ a-la-bi-LİR mi-yim', 'هل يمكنني استعارة برّايتك؟', 'دەتوانم قەڵەمتاشەکەت بە قەرز وەربگرم؟']),
    w('cetvel', 'cet-VEL', 'مسطرة', 'ڕاستەر',
      ['Çizgiyi cetvelle çiz.', 'çiz-gi-Yİ cet-vel-LE ÇİZ', 'ارسم الخطّ بالمسطرة.', 'هێڵەکە بە ڕاستەر بکێشە.']),
    w('kantin', 'kan-TİN', 'مقصف المدرسة', 'کانتین',
      ['Teneffüste kantinden tost aldım.', 'te-nef-füs-TE kan-tin-DEN TOST al-DIM', 'اشتريت شطيرة محمّصة من المقصف في الاستراحة.', 'لە پشووەکەدا تۆستم لە کانتینەکە کڕی.']),
  ]),
  ...pack('school', 'b1', 'noun', [
    w('karne', 'kar-NE', 'دفتر العلامات المدرسية', 'کارنامە',
      ['Karneler cuma günü veriliyor.', 'kar-ne-LER cu-MA gü-NÜ ve-ri-li-YOR', 'تُوزَّع دفاتر العلامات يوم الجمعة.', 'کارنامەکان ڕۆژی هەینی دابەش دەکرێن.']),
  ]),
  ...pack('school', 'a1', 'verb', [
    {
      ...w('saymak', 'say-MAK', 'يعدّ؛ يحترم', 'ژماردن؛ ڕێزگرتن',
        ['Çocuk ona kadar saydı.', 'ço-CUK o-NA ka-DAR say-DI', 'عدّ الطفل حتى العشرة.', 'منداڵەکە تا دە ژماردی.']),
      note: b(
        'معنى ثانٍ مهمّ: «يحترم» — «büyüklerini sayar» يحترم الكبار. ومنه «saygı» الاحترام.',
        'واتای دووەم: ڕێزگرتن — «büyüklerini sayar». «saygı» = ڕێز لێرەوە هاتووە.',
      ),
    },
  ]),
  ...pack('school', 'a2', 'verb', [
    {
      ...w('çizmek', 'çiz-MEK', 'يرسم خطّاً؛ يشطب', 'کێشان؛ سڕینەوە',
        ['Çocuk bir ev resmi çizdi.', 'ço-CUK BİR EV res-Mİ çiz-Dİ', 'رسم الطفل صورة بيت.', 'منداڵەکە وێنەی ماڵێکی کێشا.']),
      note: b('معنى آخر: يشطب — «adını listeden çizdiler» شطبوا اسمه من القائمة.', 'واتای تر: سڕینەوە — «adını listeden çizdiler».'),
    },
  ]),
  ...pack('school', 'b1', 'verb', [
    w('ezberlemek', 'ez-ber-le-MEK', 'يحفظ عن ظهر قلب', 'لەبەرکردن',
      ['Şiiri bir günde ezberledi.', 'şi-i-Rİ BİR gün-DE ez-ber-le-Dİ', 'حفظ القصيدة في يوم واحد.', 'لە یەک ڕۆژدا شیعرەکەی لەبەر کرد.']),
  ]),
];

const JOBS: VocabItem[] = [
  ...pack('work', 'a2', 'noun', [
    w('işçi', 'iş-Çİ', 'عامل', 'کرێکار',
      ['Fabrikada yüz işçi çalışıyor.', 'fab-ri-ka-DA YÜZ iş-Çİ ça-lı-şı-YOR', 'يعمل مئة عامل في المصنع.', 'سەد کرێکار لە کارگەکەدا کار دەکەن.']),
    w('mühendis', 'mü-hen-DİS', 'مهندس', 'ئەندازیار',
      ['Ablam inşaat mühendisi.', 'ab-LAM in-şa-AT mü-hen-di-Sİ', 'أختي مهندسة مدنية.', 'خوشکەکەم ئەندازیاری بیناسازییە.']),
    w('aşçı', 'aş-ÇI', 'طبّاخ', 'چێشتلێنەر',
      ['Bu lokantanın aşçısı çok usta.', 'BU lo-kan-ta-NIN aş-çı-SI ÇOK us-TA', 'طبّاخ هذا المطعم ماهر جداً.', 'چێشتلێنەری ئەم چێشتخانەیە زۆر شارەزایە.']),
    w('satıcı', 'sa-tı-CI', 'بائع', 'فرۆشیار',
      ['Satıcı bize indirim yaptı.', 'sa-tı-CI bi-ZE in-di-RİM yap-TI', 'أعطانا البائع خصماً.', 'فرۆشیارەکە داشکاندنی بۆ کردین.']),
    w('kasiyer', 'ka-si-YER', 'أمين الصندوق', 'کاشێر',
      ['Kasiyer fişi uzattı.', 'ka-si-YER fi-Şİ u-zat-TI', 'مدّ أمين الصندوق الإيصال.', 'کاشێرەکە وەسڵەکەی درێژ کرد.']),
    w('çiftçi', 'çift-Çİ', 'مزارع', 'جووتیار',
      ['Çiftçiler buğdayı topluyor.', 'çift-çi-LER buğ-da-YI top-lu-YOR', 'يحصد المزارعون القمح.', 'جووتیارەکان گەنمەکە کۆدەکەنەوە.']),
    w('balıkçı', 'ba-lık-ÇI', 'صيّاد سمك؛ بائع سمك', 'ماسیگر',
      ['Balıkçılar sabah erkenden denize açıldı.', 'ba-lık-çı-LAR sa-BAH er-ken-DEN de-ni-ZE a-çıl-DI', 'أبحر الصيّادون في الصباح الباكر.', 'ماسیگرەکان بەیانی زوو چوونە ناو دەریا.']),
    w('sekreter', 'sek-re-TER', 'سكرتير', 'سکرتێر',
      ['Sekreter randevumu değiştirdi.', 'sek-re-TER ran-de-vu-MU de-ğiş-tir-Dİ', 'غيّرت السكرتيرة موعدي.', 'سکرتێرەکە کاتی چاوپێکەوتنەکەمی گۆڕی.']),
    {
      ...w('patron', 'pat-RON', 'صاحب العمل، المدير', 'خاوەنکار',
        ['Patron bugün çok sinirli.', 'pat-RON bu-GÜN ÇOK si-nir-Lİ', 'المدير عصبي جداً اليوم.', 'خاوەنکارەکە ئەمڕۆ زۆر تووڕەیە.']),
      note: b('كلمة يومية لصاحب العمل؛ في اللغة الرسمية «işveren».', 'وشەیەکی ڕۆژانەیە؛ بە فەرمی «işveren».'),
    },
    w('fabrika', 'fab-ri-KA', 'مصنع', 'کارگە',
      ['Babam bir tekstil fabrikasında çalışıyor.', 'ba-BAM BİR teks-TİL fab-ri-ka-sın-DA ça-lı-şı-YOR', 'يعمل أبي في مصنع نسيج.', 'باوکم لە کارگەیەکی چنیندا کار دەکات.']),
  ]),
  ...pack('work', 'b1', 'noun', [
    w('tamirci', 'ta-mir-Cİ', 'مصلّح، ميكانيكي', 'وەستای چاککردنەوە',
      ['Arabayı tamirciye götürdüm.', 'a-ra-ba-YI ta-mir-ci-YE gö-tür-DÜM', 'أخذت السيارة إلى المصلّح.', 'ئۆتۆمبێلەکەم برد بۆ لای وەستای چاککردنەوە.']),
    w('elektrikçi', 'e-lek-trik-Çİ', 'كهربائي', 'کارەباچی',
      ['Elektrikçi prizi değiştirdi.', 'e-lek-trik-Çİ pri-Zİ de-ğiş-tir-Dİ', 'غيّر الكهربائي المقبس.', 'کارەباچییەکە پلاکەکەی گۆڕی.']),
    {
      ...w('tesisatçı', 'te-si-sat-ÇI', 'سبّاك', 'بۆریچی',
        ['Musluk akıyor, tesisatçı çağıralım.', 'mus-LUK a-kı-YOR te-si-sat-ÇI ça-ğı-ra-LIM', 'الحنفية تسرّب، لنستدعِ السبّاك.', 'شێری ئاوەکە دەتکێت، با بۆریچییەک بانگ بکەین.']),
      review: needsReview('Sorani trade name for a plumber varies by region — needs a native reader.'),
    },
    w('marangoz', 'ma-ran-GOZ', 'نجّار', 'دارتاش',
      ['Marangoz yeni bir masa yaptı.', 'ma-ran-GOZ ye-Nİ BİR ma-SA yap-TI', 'صنع النجّار طاولة جديدة.', 'دارتاشەکە مێزێکی نوێی دروست کرد.']),
    w('temizlikçi', 'te-miz-lik-Çİ', 'عامل تنظيف', 'پاککەرەوە',
      ['Temizlikçi haftada bir geliyor.', 'te-miz-lik-Çİ haf-ta-DA BİR ge-li-YOR', 'يأتي عامل التنظيف مرة في الأسبوع.', 'پاککەرەوەکە هەفتەی جارێک دێت.']),
  ]),
];

const WEATHER: VocabItem[] = [
  ...pack('weather', 'b1', 'noun', [
    w('gök gürültüsü', 'GÖK gü-rül-tü-sü', 'رعد', 'هەورەگرمە',
      ['Gece gök gürültüsünden uyandım.', 'ge-CE GÖK gü-rül-tü-sün-DEN u-yan-DIM', 'استيقظت ليلاً من صوت الرعد.', 'شەو بە دەنگی هەورەگرمە بەئاگا هاتم.']),
  ]),
  ...pack('weather', 'a2', 'adjective', [
    w('ılık', 'ı-LIK', 'فاتر، معتدل الحرارة', 'شیلەتێن',
      ['Bebeği ılık suyla yıkayın.', 'be-be-Ğİ ı-LIK suy-LA yı-ka-YIN', 'اغسلوا الطفل بماء فاتر.', 'منداڵە ساواکە بە ئاوی شیلەتێن بشۆن.']),
    w('bulutlu', 'bu-lut-LU', 'غائم', 'هەوراوی',
      ['Yarın hava bulutlu olacak.', 'ya-RIN ha-VA bu-lut-LU o-la-CAK', 'سيكون الجو غائماً غداً.', 'سبەینێ هەوا هەوراوی دەبێت.']),
    w('karlı', 'kar-LI', 'مثلج، مغطّى بالثلج', 'بەفراوی',
      ['Karlı yollarda yavaş sür.', 'kar-LI yol-lar-DA ya-VAŞ SÜR', 'قُد ببطء على الطرق المثلجة.', 'لە ڕێگا بەفراوییەکاندا هێواش لێبخوڕە.']),
    w('rüzgârlı', 'rüz-gâr-LI', 'عاصف، كثير الرياح', 'بایی',
      ['Bugün hava çok rüzgârlı.', 'bu-GÜN ha-VA ÇOK rüz-gâr-LI', 'الجو عاصف جداً اليوم.', 'ئەمڕۆ هەوا زۆر بایە.']),
  ]),
  ...pack('weather', 'b1', 'adjective', [
    w('nemli', 'nem-Lİ', 'رطب', 'شێدار',
      ['İstanbul yazın çok nemli olur.', 'is-TAN-bul ya-ZIN ÇOK nem-Lİ o-LUR', 'تكون إسطنبول رطبة جداً في الصيف.', 'ئیستانبوڵ هاوینان زۆر شێدار دەبێت.']),
    w('yağışlı', 'ya-ğış-LI', 'ماطر', 'باراناوی',
      ['Önümüzdeki hafta yağışlı geçecek.', 'ö-nü-müz-de-Kİ haf-TA ya-ğış-LI ge-çe-CEK', 'سيكون الأسبوع القادم ماطراً.', 'هەفتەی داهاتوو باراناوی دەبێت.']),
  ]),
];

const NATURE: VocabItem[] = [
  ...pack('nature', 'a1', 'noun', [
    w('yıldız', 'yıl-DIZ', 'نجمة', 'ئەستێرە',
      ['Köyde gece çok yıldız görünüyor.', 'köy-DE ge-CE ÇOK yıl-DIZ gö-rü-nü-YOR', 'تظهر نجوم كثيرة ليلاً في القرية.', 'شەو لە گوند ئەستێرەیەکی زۆر دیارە.']),
  ]),
  ...pack('nature', 'a2', 'noun', [
    {
      ...w('tepe', 'te-PE', 'تلّة', 'گرد',
        ['Tepeden bütün şehir görünüyor.', 'te-pe-DEN bü-TÜN şe-HİR gö-rü-nü-YOR', 'تظهر المدينة كلها من التلّة.', 'لە گردەکەوە هەموو شارەکە دیارە.']),
      note: b('معنى ثانٍ: «قمّة الشيء» — «ağacın tepesi» قمّة الشجرة.', 'واتای دووەم: لووتکە — «ağacın tepesi».'),
    },
    w('yaprak', 'yap-RAK', 'ورقة نبات', 'گەڵا',
      ['Sonbaharda yapraklar sararır.', 'son-ba-har-DA yap-rak-LAR sa-ra-RIR', 'تصفرّ الأوراق في الخريف.', 'لە پاییزدا گەڵاکان زەرد دەبن.']),
    w('dal', 'DAL', 'غصن', 'لق',
      ['Kuş bir dala kondu.', 'KUŞ BİR da-LA kon-DU', 'حطّ الطائر على غصن.', 'باڵندەکە لەسەر لقێک نیشتەوە.']),
    w('çim', 'ÇİM', 'عشب المرجة', 'چیمەن',
      ['Çimlere basmayın.', 'çim-le-RE BAS-ma-yın', 'لا تطؤوا العشب.', 'پێ مەنێنە سەر چیمەنەکە.']),
    w('ot', 'OT', 'عشب، حشائش', 'گیا',
      ['Bahçede çok ot bitmiş.', 'bah-çe-DE ÇOK OT bit-MİŞ', 'نبت عشب كثير في الحديقة.', 'گیایەکی زۆر لە باخچەکەدا ڕواوە.']),
    w('taş', 'TAŞ', 'حجر', 'بەرد',
      ['Çocuklar göle taş atıyor.', 'ço-cuk-LAR gö-LE TAŞ a-tı-YOR', 'يرمي الأطفال الحجارة في البحيرة.', 'منداڵەکان بەرد فڕێ دەدەنە ناو دەریاچەکە.']),
    w('kum', 'KUM', 'رمل', 'لم',
      ['Plajdaki kum çok sıcak.', 'plaj-da-Kİ KUM ÇOK sı-CAK', 'الرمل على الشاطئ ساخن جداً.', 'لمی کەنار دەریاکە زۆر گەرمە.']),
    w('ada', 'a-DA', 'جزيرة', 'دوورگە',
      ['Hafta sonu adaya gidiyoruz.', 'haf-TA so-NU a-da-YA gi-di-YO-ruz', 'نذهب إلى الجزيرة في عطلة نهاية الأسبوع.', 'کۆتایی هەفتە دەچینە دوورگەکە.']),
  ]),
  ...pack('nature', 'b1', 'noun', [
    {
      ...w('kök', 'KÖK', 'جذر', 'ڕەگ',
        ['Ağacın kökleri çok derin.', 'a-ğa-CIN kök-le-Rİ ÇOK de-RİN', 'جذور الشجرة عميقة جداً.', 'ڕەگەکانی دارەکە زۆر قووڵن.']),
      collocations: ['kök salmak', 'sorunun kökü'],
      note: b('يُستعمل مجازاً: «sorunun kökü» جذر المشكلة، و«kelime kökü» جذر الكلمة.', 'بە مەجازیش بەکاردێت: «sorunun kökü» ڕەگی کێشەکە.'),
    },
    w('çamur', 'ça-MUR', 'طين، وحل', 'قوڕ',
      ['Yağmurdan sonra her yer çamur oldu.', 'yağ-mur-DAN son-RA HER YER ça-MUR ol-DU', 'صار كل مكان موحلاً بعد المطر.', 'دوای باران هەموو شوێنێک بوو بە قوڕ.']),
    {
      ...w('dalga', 'dal-GA', 'موجة', 'شەپۆل',
        ['Dalgalar kayalara çarpıyor.', 'dal-ga-LAR ka-ya-la-RA çar-pı-YOR', 'تتكسّر الأمواج على الصخور.', 'شەپۆلەکان بەر بەردەکان دەکەون.']),
      collocations: ['dalga geçmek'],
      note: b('مجازاً: «dalga geçmek» = يسخر من أحد.', 'بە مەجاز: «dalga geçmek» = گاڵتەپێکردن.'),
    },
  ]),
];

export const LEX_B01_WORK_NATURE: VocabItem[] = [...SCHOOL, ...JOBS, ...WEATHER, ...NATURE];
