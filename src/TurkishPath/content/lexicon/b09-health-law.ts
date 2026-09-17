import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 09 — a hospital visit beyond "I am ill" (`kan tahlili`,
 * `yan etki`, `yoğun bakım`, `pansuman`), and the vocabulary of the courts
 * and family law that residents meet in practice: a lease, a title deed,
 * inheritance, divorce, custody, and reporting a crime.
 *
 * Legal terms fall in a technical category, so their Sorani is flagged for
 * review automatically.
 */

const HEALTH: VocabItem[] = [
  ...pack('health', 'a2', 'noun', [
    {
      ...w('doğum', 'do-ĞUM', 'ولادة', 'لەدایکبوون',
        ['Kız kardeşim dün gece doğum yaptı.', 'KIZ kar-de-ŞİM DÜN ge-CE do-ĞUM yap-TI', 'أنجبت أختي ليلة أمس.', 'خوشکەکەم دوێنێ شەو منداڵی بوو.']),
      opposite: ['ölüm'],
      note: b('«doğum yapmak» تلد؛ و«doğum tarihi» تاريخ الميلاد.', '«doğum yapmak» = منداڵبوون؛ «doğum tarihi» = ڕێکەوتی لەدایکبوون.'),
    },
    {
      ...w('ölüm', 'ö-LÜM', 'موت، وفاة', 'مردن',
        ['Dedesinin ölümü onu çok sarstı.', 'de-de-si-NİN ö-lü-MÜ o-NU ÇOK sars-TI', 'هزّته وفاة جدّه كثيراً.', 'مردنی باپیری زۆر هەژاندی.']),
      opposite: ['doğum'],
    },
  ]),
  ...pack('health', 'b1', 'noun', [
    w('kan tahlili', 'KAN tah-li-li', 'تحليل دم', 'پشکنینی خوێن',
      ['Sabah aç karnına kan tahlili yaptırdım.', 'sa-BAH AÇ kar-nı-NA KAN tah-li-li yap-tır-DIM', 'أجريت تحليل دم على الريق صباحاً.', 'بەیانی بە سکی بەتاڵ پشکنینی خوێنم کرد.']),
    w('yan etki', 'YAN et-ki', 'أثر جانبي', 'کاریگەریی لاوەکی',
      ['Bu ilacın yan etkisi baş dönmesi olabilir.', 'BU i-la-CIN YAN et-ki-si BAŞ dön-me-Sİ o-la-bi-LİR', 'قد يكون الدوار أثراً جانبياً لهذا الدواء.', 'لەوانەیە سەرسوڕان کاریگەریی لاوەکیی ئەم دەرمانە بێت.']),
    w('migren', 'mig-REN', 'شقيقة، صداع نصفي', 'ژانەسەری نیوەیی',
      ['Migren krizim geldiğinde ışıktan rahatsız oluyorum.', 'mig-REN kri-ZİM gel-di-ğin-DE ı-şık-TAN ra-hat-SIZ o-lu-YO-rum', 'حين تأتيني نوبة الشقيقة يزعجني الضوء.', 'کاتی ژانەسەری نیوەییم دێت، ڕووناکی بێزارم دەکات.']),
    w('astım', 'as-TIM', 'ربو', 'تەنگەنەفەسی',
      ['Astımı olduğu için yanında hep sprey taşır.', 'as-tı-MI ol-du-ğu i-ÇİN ya-nın-DA HEP SPREY ta-ŞIR', 'يحمل البخّاخ معه دائماً لأنه مصاب بالربو.', 'چونکە تەنگەنەفەسیی هەیە هەمیشە سپرێ لەگەڵ خۆی هەڵدەگرێت.']),
    w('hamilelik', 'ha-mi-le-LİK', 'حمل', 'دووگیانی',
      ['Hamilelik boyunca düzenli kontrole gitti.', 'ha-mi-le-LİK bo-yun-CA dü-zen-Lİ kont-ro-LE git-Tİ', 'راجعت الطبيب بانتظام طوال فترة الحمل.', 'بە درێژایی دووگیانی بە ڕێکوپێکی چووە پشکنین.']),
    w('yoğun bakım', 'yo-ĞUN ba-kım', 'العناية المركّزة', 'بەشی چاودێریی چڕ',
      ['Hasta iki gün yoğun bakımda kaldı.', 'has-TA i-Kİ GÜN yo-ĞUN ba-kım-DA kal-DI', 'بقي المريض يومين في العناية المركّزة.', 'نەخۆشەکە دوو ڕۆژ لە بەشی چاودێریی چڕدا مایەوە.']),
  ]),
  ...pack('health', 'b2', 'noun', [
    w('ultrason', 'ult-ra-SON', 'فحص بالموجات فوق الصوتية، سونار', 'سۆنار',
      ['Ultrasonda bebeğin kalp atışını duyduk.', 'ult-ra-son-DA be-be-ĞİN KALP a-tı-şı-NI duy-DUK', 'سمعنا نبض قلب الجنين في السونار.', 'لە سۆنارەکەدا گوێمان لە لێدانی دڵی کۆرپەلەکە بوو.']),
    {
      ...w('narkoz', 'nar-KOZ', 'تخدير', 'بەنج',
        ['Ameliyattan önce hastaya narkoz verildi.', 'a-me-li-yat-TAN ÖN-ce has-ta-YA nar-KOZ ve-ril-Dİ', 'خُدّر المريض قبل العملية.', 'پێش نەشتەرگەرییەکە بەنج درا بە نەخۆشەکە.']),
      note: b('للتخدير الكامل؛ والموضعي «lokal anestezi».', '«lokal anestezi» = بەنجی ناوچەیی.'),
    },
    w('pansuman', 'pan-su-MAN', 'تضميد الجرح', 'پێچانەوەی برین',
      ['Hemşire her sabah yaranın pansumanını yapıyor.', 'hem-şi-RE HER sa-BAH ya-ra-NIN pan-su-ma-nı-NI ya-pı-YOR', 'تضمّد الممرّضة الجرح كل صباح.', 'پەرستارەکە هەموو بەیانییەک برینەکە دەپێچێتەوە.']),
    {
      ...w('felç', 'FELÇ', 'شلل؛ سكتة دماغية', 'ئیفلیجی؛ جەڵدە',
        ['Dedesi felç geçirdikten sonra konuşmakta zorlanıyor.', 'de-de-Sİ FELÇ ge-çir-dik-TEN SON-ra ko-nuş-mak-TA zor-la-nı-YOR', 'يجد جدّه صعوبة في الكلام بعد إصابته بجلطة دماغية.', 'باپیری دوای جەڵدەکە بە زەحمەت قسە دەکات.']),
      note: b('«felç geçirmek» يُصاب بسكتة دماغية؛ ومجازياً: «trafik felç oldu» شُلّت حركة المرور.', '«felç geçirmek» = جەڵدە لێدان؛ مەجازی: «trafik felç oldu».'),
    },
    w('hemşirelik', 'hem-şi-re-LİK', 'التمريض', 'پەرستاری',
      ['Üniversitede hemşirelik okuyor.', 'ü-ni-ver-si-te-DE hem-şi-re-LİK o-ku-YOR', 'تدرس التمريض في الجامعة.', 'لە زانکۆ پەرستاری دەخوێنێت.']),
  ]),
  ...pack('society', 'b1', 'adjective', [
    {
      ...w('engelli', 'en-gel-Lİ', 'ذو إعاقة', 'کەمئەندام',
        ['Binada engelliler için rampa var.', 'bi-na-DA en-gel-li-LER i-ÇİN RAM-pa VAR', 'في المبنى منحدر لذوي الإعاقة.', 'لە باڵەخانەکەدا ڕێگای لێژ بۆ کەمئەندامان هەیە.']),
      note: b('يأتي اسماً وصفةً: «engelli bireyler» الأشخاص ذوو الإعاقة.', '«engelli bireyler» = کەسانی کەمئەندام.'),
    },
  ]),
  ...reviewKurdish([
    ...pack('health', 'b1', 'noun', [
      w('tekerlekli sandalye', 'te-ker-lek-Lİ san-dal-ye', 'كرسي متحرّك', 'کورسیی تایەدار',
        ['Kazadan sonra bir süre tekerlekli sandalye kullandı.', 'ka-za-DAN SON-ra BİR sü-RE te-ker-lek-Lİ san-dal-ye kul-lan-DI', 'استعمل كرسياً متحرّكاً فترةً بعد الحادث.', 'دوای ڕووداوەکە ماوەیەک کورسیی تایەداری بەکارهێنا.']),
    ]),
    ...pack('health', 'b2', 'noun', [
      w('sedye', 'sed-YE', 'نقّالة', 'سەدیە',
        ['Yaralıyı sedyeyle ambulansa taşıdılar.', 'ya-ra-lı-YI sed-yey-LE am-bu-lan-SA ta-şı-dı-LAR', 'نقلوا الجريح على نقّالة إلى سيارة الإسعاف.', 'بریندارەکەیان بە سەدیە گواستەوە بۆ ئەمبوڵانسەکە.']),
    ]),
  ], 'Sorani terms for wheelchair and stretcher vary by region'),
];

const LAW: VocabItem[] = [
  ...pack('law', 'b1', 'noun', [
    w('kira sözleşmesi', 'ki-RA söz-leş-me-si', 'عقد إيجار', 'گرێبەستی کرێ',
      ['Kira sözleşmesini imzalamadan önce iyice oku.', 'ki-RA söz-leş-me-si-Nİ im-za-la-ma-DAN ÖN-ce i-Yİ-ce o-KU', 'اقرأ عقد الإيجار جيداً قبل توقيعه.', 'پێش واژۆکردنی گرێبەستی کرێکە بە باشی بیخوێنەوە.']),
    w('hırsızlık', 'hır-sız-LIK', 'سرقة', 'دزی',
      ['Mahallede son zamanlarda hırsızlık olayları arttı.', 'ma-hal-le-DE SON za-man-lar-DA hır-sız-LIK o-lay-la-RI art-TI', 'ازدادت حوادث السرقة في الحيّ مؤخّراً.', 'لەم دواییانەدا ڕووداوەکانی دزی لە گەڕەکەکەدا زیادیان کرد.']),
  ]),
  ...pack('law', 'b2', 'noun', [
    {
      ...w('davacı', 'da-va-CI', 'المدّعي', 'داواکار',
        ['Davacı tarafın avukatı yeni bir delil sundu.', 'da-va-CI ta-ra-FIN a-vu-ka-TI ye-Nİ BİR de-LİL sun-DU', 'قدّم محامي الطرف المدّعي دليلاً جديداً.', 'وەکیلی لایەنی داواکار بەڵگەیەکی نوێی پێشکەش کرد.']),
      opposite: ['davalı'],
      note: b('والمدّعى عليه «davalı».', 'بەرامبەرەکەی «davalı».'),
    },
    {
      ...w('davalı', 'da-va-LI', 'المدّعى عليه', 'داوالێکراو',
        ['Davalı taraf mahkemeye gelmedi.', 'da-va-LI ta-RAF mah-ke-me-YE GEL-me-di', 'لم يحضر الطرف المدّعى عليه إلى المحكمة.', 'لایەنی داوالێکراو نەهاتە دادگا.']),
      opposite: ['davacı'],
    },
    {
      ...w('gözaltı', 'GÖZ-al-tı', 'احتجاز، توقيف للتحقيق', 'دەستبەسەری',
        ['Şüpheli gözaltına alındı.', 'şüp-he-Lİ GÖZ-al-tı-na a-lın-DI', 'احتُجز المشتبه به.', 'گومانلێکراوەکە دەستبەسەر کرا.']),
      note: b('«gözaltına almak» يحتجز للتحقيق، ويسبق «tutuklama» التوقيف بقرار قاضٍ.', '«gözaltına almak» پێش «tutuklama» دێت.'),
    },
    {
      ...w('miras', 'mi-RAS', 'ميراث', 'میرات',
        ['Babasından kalan mirası kardeşleriyle paylaştı.', 'ba-ba-sın-DAN ka-LAN mi-ra-SI kar-deş-le-riy-LE pay-laş-TI', 'تقاسم الميراث الذي تركه أبوه مع إخوته.', 'ئەو میراتەی لە باوکییەوە مابووەوە لەگەڵ خوشک و براکانی دابەش کرد.']),
      note: b('ومجازياً: «kültürel miras» التراث الثقافي.', '«kültürel miras» = میراتی کولتووری.'),
    },
    w('tapu', 'ta-PU', 'سند الملكية (الطابو)', 'تاپۆ',
      ['Evin tapusu annemin üzerine.', 'e-VİN ta-pu-SU an-ne-MİN ü-ze-ri-NE', 'سند ملكية البيت باسم أمي.', 'تاپۆی ماڵەکە بە ناوی دایکمەوەیە.']),
    w('dolandırıcılık', 'do-lan-dı-rı-cı-LIK', 'احتيال', 'فێڵبازی',
      ['Telefonla dolandırıcılığa karşı dikkatli olun.', 'te-le-fon-LA do-lan-dı-rı-cı-lı-ĞA kar-ŞI dik-kat-Lİ O-lun', 'كونوا حذرين من الاحتيال عبر الهاتف.', 'ئاگاداری فێڵبازی بە تەلەفۆن بن.']),
    w('cinayet', 'ci-na-YET', 'جريمة قتل', 'تاوانی کوشتن',
      ['Polis cinayeti üç günde çözdü.', 'po-LİS ci-na-ye-Tİ ÜÇ gün-DE çöz-DÜ', 'حلّت الشرطة لغز جريمة القتل في ثلاثة أيام.', 'پۆلیس لە سێ ڕۆژدا تاوانی کوشتنەکەی ئاشکرا کرد.']),
  ]),
  ...pack('law', 'c1', 'noun', [
    w('kefalet', 'ke-fa-LET', 'كفالة', 'کەفالەت',
      ['Sanık kefaletle serbest bırakıldı.', 'sa-NIK ke-fa-let-LE ser-BEST bı-ra-kıl-DI', 'أُطلق سراح المتّهم بكفالة.', 'تۆمەتبارەکە بە کەفالەت ئازاد کرا.']),
    w('nafaka', 'na-fa-KA', 'نفقة', 'نەفەقە',
      ['Boşandıktan sonra çocuklar için nafaka ödüyor.', 'bo-şan-dık-TAN SON-ra ço-cuk-LAR i-ÇİN na-fa-KA ö-dü-YOR', 'يدفع النفقة للأطفال بعد الطلاق.', 'دوای جیابوونەوە نەفەقەی منداڵەکان دەدات.']),
    w('velayet', 've-la-YET', 'حضانة الأطفال', 'سەرپەرشتیی منداڵ',
      ['Mahkeme çocuğun velayetini anneye verdi.', 'mah-ke-ME ço-cu-ĞUN ve-la-ye-ti-Nİ an-ne-YE ver-Dİ', 'منحت المحكمة حضانة الطفل للأم.', 'دادگا سەرپەرشتیی منداڵەکەی دا بە دایکەکە.']),
    w('vasiyet', 'va-si-YET', 'وصيّة', 'وەسیەت',
      ['Dedem vasiyetinde evi torunlarına bıraktı.', 'de-DEM va-si-ye-tin-DE e-Vİ to-run-la-rı-NA bı-rak-TI', 'ترك جدّي البيت لأحفاده في وصيّته.', 'باپیرم لە وەسیەتەکەیدا ماڵەکەی بۆ نەوەکانی جێهێشت.']),
    {
      ...w('suç duyurusu', 'SUÇ du-yu-ru-su', 'بلاغ جنائي', 'سکاڵای تاوان',
        ['Mağdur polise suç duyurusunda bulundu.', 'mağ-DUR po-li-SE SUÇ du-yu-ru-sun-DA bu-lun-DU', 'تقدّم الضحية ببلاغ جنائي إلى الشرطة.', 'زیانلێکەوتووەکە سکاڵای تاوانی لای پۆلیس تۆمار کرد.']),
      note: b('يأتي غالباً مع «bulunmak»: «suç duyurusunda bulunmak» يتقدّم ببلاغ.', '«suç duyurusunda bulunmak» = سکاڵا تۆمارکردن.'),
    },
  ]),
];

export const LEX_B09_HEALTH_LAW: VocabItem[] = [...HEALTH, ...LAW];
