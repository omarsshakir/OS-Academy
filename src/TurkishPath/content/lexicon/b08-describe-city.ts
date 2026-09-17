import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 08 — adjectives for weighing things up (`zorunlu` /
 * `isteğe bağlı`, `değerli` / `değersiz`, `bireysel`, `toplumsal`) and the
 * places and institutions of a Turkish town: the `muhtar`, the `adliye`, the
 * `vergi dairesi`, the `sanayi sitesi` where cars are repaired.
 */

const EVALUATION: VocabItem[] = [
  ...pack('adjectives', 'b1', 'adjective', [
    {
      ...w('gizli', 'giz-Lİ', 'سرّي، خفي', 'نهێنی',
        ['Bu bilgiyi gizli tutmamız gerekiyor.', 'BU bil-gi-Yİ giz-Lİ tut-ma-MIZ ge-re-ki-YOR', 'يجب أن نبقي هذه المعلومة سرّية.', 'پێویستە ئەم زانیارییە بە نهێنی بهێڵینەوە.']),
      note: b('«gizli gizli» خُفيةً.', '«gizli gizli» = بە دزییەوە.'),
    },
    {
      ...w('kişisel', 'ki-şi-SEL', 'شخصي', 'کەسی',
        ['Kişisel bilgilerinizi kimseyle paylaşmayın.', 'ki-şi-SEL bil-gi-le-ri-ni-Zİ kim-sey-LE pay-LAŞ-ma-yın', 'لا تشاركوا معلوماتكم الشخصية مع أحد.', 'زانیارییە کەسییەکانتان لەگەڵ کەس بەش مەکەن.']),
      note: b('«kişisel gelişim» التنمية الذاتية.', '«kişisel gelişim» = گەشەپێدانی کەسی.'),
    },
    {
      ...w('karşılıklı', 'kar-şı-lık-LI', 'متبادل؛ متقابل', 'دوولایەنە',
        ['Aramızda karşılıklı bir güven var.', 'a-ra-mız-DA kar-şı-lık-LI BİR gü-VEN VAR', 'بيننا ثقة متبادلة.', 'متمانەیەکی دوولایەنە لە نێوانماندا هەیە.']),
      note: b('ظرفاً: «karşılıklı oturduk» جلسنا متقابلين.', 'وەک ئاوەڵکار: «karşılıklı oturduk» = بەرامبەر یەک دانیشتین.'),
    },
    {
      ...w('zorunlu', 'zo-run-LU', 'إلزامي', 'ناچاری',
        ['Bu derse devam zorunlu.', 'BU der-SE de-VAM zo-run-LU', 'الحضور في هذه المادة إلزامي.', 'ئامادەبوون لەم وانەیەدا ناچارییە.']),
      opposite: ['isteğe bağlı'],
    },
    {
      ...w('ücretli', 'üc-ret-Lİ', 'مدفوع؛ بأجر', 'بە پارە',
        ['Otoparkın bu bölümü ücretli.', 'o-to-par-KIN BU bö-lü-MÜ üc-ret-Lİ', 'هذا الجزء من الموقف مدفوع.', 'ئەم بەشەی پارکینگەکە بە پارەیە.']),
      opposite: ['ücretsiz'],
      note: b('يعني أيضاً «بأجر»: «ücretli çalışan» عامل بأجر.', '«ücretli çalışan» = کرێکاری بە مووچە.'),
    },
    {
      ...w('değerli', 'de-ğer-Lİ', 'ثمين، قيّم', 'بەنرخ',
        ['Zaman en değerli şeydir.', 'za-MAN EN de-ğer-Lİ ŞEY-dir', 'الوقت أثمن شيء.', 'کات بەنرخترین شتە.']),
      opposite: ['değersiz'],
      note: b('«değerli taş» حجر كريم.', '«değerli taş» = بەردی بەنرخ.'),
    },
    {
      ...w('önemsiz', 'ö-nem-SİZ', 'غير مهم، تافه', 'بێبایەخ',
        ['Önemsiz ayrıntılara takılma.', 'ö-nem-SİZ ay-rın-tı-la-RA ta-KIL-ma', 'لا تتوقّف عند التفاصيل غير المهمّة.', 'خۆت بە وردەکارییە بێبایەخەکانەوە خەریک مەکە.']),
      opposite: ['önemli'],
    },
  ]),
  ...pack('adjectives', 'b2', 'adjective', [
    w('küresel', 'kü-re-SEL', 'عالمي', 'جیهانی',
      ['Küresel ısınma bütün dünyayı etkiliyor.', 'kü-re-SEL ı-sın-MA bü-TÜN dün-ya-YI et-ki-li-YOR', 'يؤثّر الاحتباس الحراري في العالم كله.', 'گەرمبوونی جیهانی کاریگەری لەسەر هەموو جیهان هەیە.']),
    w('bireysel', 'bi-rey-SEL', 'فردي', 'تاکەکەسی',
      ['Bu sporu bireysel olarak da yapabilirsiniz.', 'BU spo-RU bi-rey-SEL o-la-RAK DA ya-pa-bi-lir-si-NİZ', 'يمكنكم ممارسة هذه الرياضة بشكل فردي أيضاً.', 'دەتوانن ئەم وەرزشە بە شێوەی تاکەکەسیش بکەن.']),
    w('toplumsal', 'top-lum-SAL', 'اجتماعي', 'کۆمەڵایەتی',
      ['Göç önemli toplumsal değişimlere yol açtı.', 'GÖÇ ö-nem-Lİ top-lum-SAL de-ği-şim-le-RE YOL aç-TI', 'أدّت الهجرة إلى تغيّرات اجتماعية مهمّة.', 'کۆچ بووە هۆی گۆڕانکاریی کۆمەڵایەتیی گرنگ.']),
    {
      ...w('isteğe bağlı', 'is-te-ĞE bağ-lı', 'اختياري', 'ئارەزوومەندانە',
        ['Kahvaltı isteğe bağlı olarak fiyata eklenebilir.', 'kah-val-TI is-te-ĞE bağ-LI o-la-RAK fi-ya-TA ek-le-ne-bi-LİR', 'يمكن إضافة الفطور إلى السعر اختيارياً.', 'نانی بەیانی دەکرێت بە ئارەزوو بخرێتە سەر نرخەکە.']),
      opposite: ['zorunlu'],
    },
    {
      ...w('değersiz', 'de-ğer-SİZ', 'عديم القيمة', 'بێنرخ',
        ['Eski paralar artık değersiz.', 'es-Kİ pa-ra-LAR AR-tık de-ğer-SİZ', 'صارت العملات القديمة بلا قيمة.', 'پارە کۆنەکان ئێستا بێنرخن.']),
      opposite: ['değerli'],
      note: b('عن الإنسان: «kendini değersiz hissetmek» يشعر بأنه بلا قيمة.', 'بۆ مرۆڤ: «kendini değersiz hissetmek».'),
    },
  ]),
];

const TOWN: VocabItem[] = [
  ...pack('places', 'a2', 'noun', [
    w('posta kutusu', 'pos-TA ku-tu-su', 'صندوق البريد', 'سندووقی پۆستە',
      ['Faturalar posta kutusuna bırakılmış.', 'fa-tu-ra-LAR pos-TA ku-tu-su-NA bı-ra-kıl-MIŞ', 'تُركت الفواتير في صندوق البريد.', 'پسوولەکان لە سندووقی پۆستەدا دانراون.']),
    {
      ...w('çeşme', 'çeş-ME', 'سبيل ماء، نافورة', 'کانی',
        ['Köyün çeşmesinden buz gibi su akıyor.', 'kö-YÜN çeş-me-sin-DEN BUZ gi-Bİ SU a-kı-YOR', 'يجري من سبيل القرية ماء بارد كالثلج.', 'لە کانییەکەی گوندەکەوە ئاوی ساردی وەک سەهۆڵ دەڕوات.']),
      note: b('يُقال في بعض المناطق للصنبور أيضاً، والأشيع له «musluk».', '«musluk» = شیرە ئاو.'),
    },
  ]),
  ...pack('places', 'b1', 'noun', [
    {
      ...w('semt', 'SEMT', 'حيّ، منطقة في المدينة', 'ناوچە (لە شار)',
        ['Hangi semtte oturuyorsun?', 'HAN-gi semt-TE o-tu-ru-YOR-sun', 'في أيّ حيّ تسكن؟', 'لە کام ناوچە دادەنیشیت؟']),
      note: b('«semt» أوسع من «mahalle» الحارة، مثل Kadıköy أو Beşiktaş.', '«semt» گەورەترە لە «mahalle».'),
    },
    {
      ...w('bank', 'BANK', 'مقعد (في حديقة)', 'کورسیی پارک',
        ['Parkta bir banka oturup kitap okudum.', 'park-TA BİR ban-KA o-tu-RUP ki-TAP o-ku-DUM', 'جلست على مقعد في الحديقة وقرأت كتاباً.', 'لە پارکەکەدا لەسەر کورسییەک دانیشتم و کتێبم خوێندەوە.']),
      note: b('انتبه: «banka» تعني المصرف، أما «banka oturmak» فهي «bank» + «-a»: على المقعد.', 'ئاگاداربە: «banka» = بانک؛ «banka oturmak» = لەسەر کورسی دانیشتن.'),
    },
    w('anıt', 'a-NIT', 'نصب تذكاري', 'مۆنۆمێنت',
      ['Meydanın ortasında büyük bir anıt var.', 'mey-da-NIN or-ta-sın-DA bü-YÜK BİR a-NIT VAR', 'في وسط الساحة نصب تذكاري كبير.', 'لە ناوەڕاستی گۆڕەپانەکەدا مۆنۆمێنتێکی گەورە هەیە.']),
  ]),
  ...pack('places', 'b2', 'noun', [
    w('vergi dairesi', 'ver-Gİ da-i-re-si', 'مكتب الضرائب', 'فەرمانگەی باج',
      ['Şirketi kurmak için vergi dairesine kayıt yaptırdık.', 'şir-ke-Tİ kur-MAK i-ÇİN ver-Gİ da-i-re-si-NE ka-YIT yap-tır-DIK', 'سجّلنا في مكتب الضرائب لتأسيس الشركة.', 'بۆ دامەزراندنی کۆمپانیاکە لە فەرمانگەی باج خۆمان تۆمار کرد.']),
    {
      ...w('sanayi sitesi', 'sa-na-Yİ si-te-si', 'المنطقة الصناعية (ورش التصليح)', 'ناوچەی پیشەسازی',
        ['Arabamı tamir için sanayi sitesine götürdüm.', 'a-ra-ba-MI ta-MİR i-ÇİN sa-na-Yİ si-te-si-NE gö-tür-DÜM', 'أخذت سيارتي إلى المنطقة الصناعية لإصلاحها.', 'ئۆتۆمبێلەکەم برد بۆ ناوچەی پیشەسازی بۆ چاککردنەوە.']),
      note: b('تجمّع ورش تصليح السيارات والحِرف في المدن التركية، ويُقال له «sanayi» اختصاراً.', 'بە کورتی «sanayi» دەگوترێت.'),
    },
  ]),
  ...reviewKurdish(pack('places', 'b1', 'noun', [
    w('alt geçit', 'ALT ge-çit', 'نفق، ممرّ سفلي', 'ژێرڕەو',
      ['Yağmur yağınca alt geçidi su bastı.', 'yağ-MUR ya-ğın-CA ALT ge-çi-Dİ SU bas-TI', 'غمرت المياه النفق حين أمطرت.', 'کاتی باران باری ئاو ژێرڕەوەکەی گرتەوە.']),
    w('üst geçit', 'ÜST ge-çit', 'جسر علوي للعبور', 'پردی پەڕینەوە',
      ['Otoyolu üst geçitten geçtik.', 'o-to-yo-LU ÜST ge-çit-TEN geç-TİK', 'عبرنا الطريق السريع من الجسر العلوي.', 'بە پردی پەڕینەوەکەدا لە ڕێگا خێراکە پەڕینەوە.']),
  ]), 'Sorani terms for underpass and overpass are not settled'),
  ...pack('transportation', 'b1', 'noun', [
    w('trafik sıkışıklığı', 'tra-FİK sı-kı-şık-lı-ğı', 'ازدحام مروري', 'قەرەباڵغیی هاتوچۆ',
      ['Sabahları köprüde trafik sıkışıklığı oluyor.', 'sa-BAH-la-rı köp-rü-DE tra-FİK sı-kı-şık-lı-ğı o-lu-YOR', 'يحدث ازدحام مروري على الجسر صباحاً.', 'بەیانیان لەسەر پردەکە قەرەباڵغیی هاتوچۆ دروست دەبێت.']),
    w('toplu taşıma', 'top-LU ta-şı-ma', 'النقل العام', 'گواستنەوەی گشتی',
      ['Toplu taşımayı kullanmak hem ucuz hem çevreci.', 'top-LU ta-şı-ma-YI kul-lan-MAK HEM u-CUZ HEM çev-re-Cİ', 'استعمال النقل العام رخيص وصديق للبيئة معاً.', 'بەکارهێنانی گواستنەوەی گشتی هەم هەرزانە هەم دۆستی ژینگەیە.']),
  ]),
  ...pack('society', 'b2', 'noun', [
    {
      ...w('muhtar', 'muh-TAR', 'مختار الحيّ أو القرية', 'موختار',
        ['Adres belgesini muhtardan aldım.', 'ad-RES bel-ge-si-Nİ muh-tar-DAN al-DIM', 'حصلت على وثيقة العنوان من المختار.', 'بەڵگەی ناونیشانەکەم لە موختار وەرگرت.']),
      note: b('المختار في تركيا منتخب لكل حيّ أو قرية، ويُصدر وثائق مثل إثبات السكن.', 'موختار لە تورکیا بۆ هەر گەڕەک و گوندێک هەڵدەبژێردرێت.'),
    },
  ]),
  ...pack('law', 'b2', 'noun', [
    w('adliye', 'ad-li-YE', 'قصر العدل، مبنى المحاكم', 'بینای دادگاکان',
      ['Duruşma için sabah adliyeye gitti.', 'du-ruş-MA i-ÇİN sa-BAH ad-li-ye-YE git-Tİ', 'ذهب صباحاً إلى قصر العدل من أجل الجلسة.', 'بەیانی بۆ دانیشتنی دادگاکە چووە بینای دادگاکان.']),
  ]),
];

export const LEX_B08_DESCRIBE_CITY: VocabItem[] = [...EVALUATION, ...TOWN];
