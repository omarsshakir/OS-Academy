import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 04 — the news: politics, the economy, the courts.
 *
 * Also the eight genuine words that existing entries had been naming as their
 * opposites without anything on the other end: `tuzsuz`, `haram`, `çift`,
 * `uygunsuz`, `zorlaştırmak`, `katılık`, `çelişmek`, `gayrimeşru`. Each clears a
 * dangling-antonym warning and completes a pair in the opposites section.
 *
 * Law and economy words sit in the `law` and `finance` categories, which the
 * Kurdish policy flags for native review automatically — Sorani legal and
 * economic terminology is exactly where a non-native author is least reliable.
 * Two Arabic-origin words carry a warning because their Turkish meaning has
 * narrowed (`masum` is only "innocent", not معصوم).
 */

const PAIRS: VocabItem[] = [
  ...pack('math', 'a2', 'adjective', [
    {
      ...w('çift', 'ÇİFT', 'زوجي؛ زوج', 'جووت',
        ['İki, dört ve altı çift sayılardır.', 'i-Kİ DÖRT VE al-TI ÇİFT sa-yı-LAR-dır', 'اثنان وأربعة وستة أعداد زوجية.', 'دوو، چوار و شەش ژمارەی جووتن.']),
      opposite: ['tek'],
      note: b('يُستعمل اسماً أيضاً: «bir çift ayakkabı» زوج أحذية، و«genç bir çift» زوجان شابّان.', 'وەک ناو: «bir çift ayakkabı» جووتێک پێڵاو.'),
    },
  ]),
  ...pack('food', 'b1', 'adjective', [
    {
      ...w('tuzsuz', 'tuz-SUZ', 'بلا ملح', 'بێخوێ',
        ['Doktor tuzsuz yemek yememi söyledi.', 'dok-TOR tuz-SUZ ye-MEK ye-me-Mİ söy-le-Dİ', 'قال الطبيب إن عليّ أكل طعام بلا ملح.', 'دکتۆرەکە گوتی خواردنی بێخوێ بخۆم.']),
      opposite: ['tuzlu'],
      note: b('ومنه التعبير «tatsız tuzsuz» = باهت، بلا طعم ولا روح.', 'دەستەواژە: «tatsız tuzsuz» = بێتام و بێچێژ.'),
    },
  ]),
  ...pack('culture', 'b1', 'adjective', [
    {
      ...w('haram', 'ha-RAM', 'حرام', 'حەرام',
        ['Domuz eti Müslümanlar için haramdır.', 'do-MUZ e-Tİ müs-lü-man-LAR i-ÇİN ha-RAM-dır', 'لحم الخنزير حرام على المسلمين.', 'گۆشتی بەراز بۆ موسڵمانان حەرامە.']),
      opposite: ['helal'],
      note: b('يُستعمل مجازاً في الكلام اليومي: «uykum haram oldu» حُرمتُ النوم.', 'بە مەجاز: «uykum haram oldu» = خەوم لێ حەرام بوو.'),
    },
  ]),
  ...pack('adjectives', 'b2', 'adjective', [
    {
      ...w('uygunsuz', 'uy-gun-SUZ', 'غير لائق، غير مناسب', 'نەگونجاو',
        ['Bu davranış iş yerinde uygunsuz.', 'BU dav-ra-NIŞ İŞ ye-rin-DE uy-gun-SUZ', 'هذا التصرّف غير لائق في مكان العمل.', 'ئەم ڕەفتارە لە شوێنی کاردا نەگونجاوە.']),
      opposite: ['uygun'],
    },
  ]),
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('zorlaştırmak', 'zor-laş-tır-MAK', 'يُصعّب', 'قورسکردن',
        ['Yeni kurallar başvuruyu zorlaştırdı.', 'ye-Nİ ku-ral-LAR baş-vu-ru-YU zor-laş-tır-DI', 'صعّبت القواعد الجديدة التقديم.', 'یاسا نوێیەکان پێشکەشکردنی داواکارییان قورس کرد.']),
      opposite: ['kolaylaştırmak'],
    },
    {
      ...w('çelişmek', 'çe-liş-MEK', 'يتناقض', 'دژ بوون',
        ['İfadesi önceki sözleriyle çelişiyor.', 'i-fa-de-Sİ ön-ce-Kİ söz-le-riy-LE çe-li-şi-YOR', 'إفادته تتناقض مع كلامه السابق.', 'لێدوانەکەی لەگەڵ قسەکانی پێشووی دژە.']),
      opposite: ['bağdaşmak'],
      note: b('الطرف الآخر مع «-le / -la»: «bununla çelişiyor» يتناقض مع هذا.', 'بە «-le / -la»: «bununla çelişiyor».'),
    },
  ]),
  ...pack('nouns', 'c1', 'noun', [
    {
      ...w('katılık', 'ka-tı-LIK', 'صلابة، تشدّد', 'ڕەقی',
        ['Kuralların katılığı öğrencileri zorluyor.', 'ku-ral-la-RIN ka-tı-lı-ĞI öğ-ren-ci-le-Rİ zor-lu-YOR', 'تشدّد القواعد يُرهق الطلاب.', 'ڕەقی یاساکان قوتابیان ماندوو دەکات.']),
      opposite: ['esneklik'],
    },
  ]),
  ...pack('society', 'c1', 'adjective', [
    {
      ...w('gayrimeşru', 'gay-ri-meş-RU', 'غير مشروع', 'نایاسایی',
        ['Gayrimeşru yollarla para kazanmış.', 'gay-ri-meş-RU yol-lar-LA pa-RA ka-zan-MIŞ', 'يبدو أنه جنى المال بطرق غير مشروعة.', 'وا دیارە بە ڕێگای نایاسایی پارەی پەیدا کردووە.']),
      opposite: ['meşru'],
      note: b('السابقة «gayri» هي «غير» العربية: gayrimeşru، gayriresmî.', 'پێشگری «gayri» واتە «نا»: gayrimeşru، gayriresmî.'),
    },
  ]),
];

const ECONOMY: VocabItem[] = [
  ...pack('society', 'b1', 'adjective', [
    {
      ...w('ekonomik', 'e-ko-no-MİK', 'اقتصادي؛ موفّر', 'ئابووری؛ هەرزان',
        ['Ülke ciddi bir ekonomik kriz yaşıyor.', 'ül-KE cid-Dİ BİR e-ko-no-MİK KRİZ ya-şı-YOR', 'يمرّ البلد بأزمة اقتصادية خطيرة.', 'وڵاتەکە قەیرانێکی ئابووری مەترسیدار دەژی.']),
      note: b('معنى يومي آخر: «موفّر، رخيص» — «ekonomik bir araba» سيارة موفّرة.', 'واتای ڕۆژانە: هەرزان — «ekonomik bir araba».'),
    },
  ]),
  ...pack('society', 'b2', 'noun', [
    w('büyüme', 'bü-yü-ME', 'نموّ', 'گەشە',
      ['Bu yıl ekonomik büyüme yavaşladı.', 'BU YIL e-ko-no-MİK bü-yü-ME ya-vaş-la-DI', 'تباطأ النموّ الاقتصادي هذا العام.', 'ئەمساڵ گەشەی ئابووری خاو بووەوە.']),
    w('refah', 're-FAH', 'رفاه', 'خۆشگوزەرانی',
      ['Halkın refahı artmalı.', 'hal-KIN re-fa-HI art-ma-LI', 'يجب أن يزداد رفاه الشعب.', 'پێویستە خۆشگوزەرانی خەڵک زیاد بکات.']),
  ]),
  ...pack('work', 'b2', 'noun', [
    w('asgari ücret', 'as-ga-Rİ üc-ret', 'الحدّ الأدنى للأجور', 'کەمترین مووچە',
      ['Asgari ücretle geçinmek zor.', 'as-ga-Rİ üc-ret-LE ge-çin-MEK ZOR', 'العيش بالحدّ الأدنى للأجور صعب.', 'ژیان بە کەمترین مووچە قورسە.']),
    w('girişimci', 'gi-ri-şim-Cİ', 'رائد أعمال', 'کارئافرێن',
      ['Genç bir girişimci kendi şirketini kurdu.', 'GENÇ BİR gi-ri-şim-Cİ ken-Dİ şir-ke-ti-Nİ kur-DU', 'أسّس رائد أعمال شاب شركته الخاصة.', 'کارئافرێنێکی گەنج کۆمپانیای خۆی دامەزراند.']),
  ]),
  ...pack('finance', 'b2', 'noun', [
    {
      ...w('iflas', 'if-LAS', 'إفلاس', 'مایەپووچی',
        ['Şirket geçen yıl iflas etti.', 'şir-KET ge-ÇEN YIL if-LAS et-Tİ', 'أفلست الشركة العام الماضي.', 'کۆمپانیاکە پار مایەپووچ بوو.']),
      collocations: ['iflas etmek'],
    },
  ]),
  ...pack('finance', 'c1', 'noun', [
    {
      ...w('arz', 'ARZ', 'العرض (في الاقتصاد)', 'خستنەڕوو',
        ['Arz talebi karşılamıyor.', 'ARZ ta-le-Bİ kar-şı-la-MI-yor', 'العرض لا يلبّي الطلب.', 'خستنەڕوو داواکاری پڕ ناکاتەوە.']),
      collocations: ['arz ve talep'],
    },
  ]),
];

const POLITICS: VocabItem[] = [
  ...pack('society', 'b1', 'noun', [
    w('bakan', 'ba-KAN', 'وزير', 'وەزیر',
      ['Sağlık Bakanı açıklama yaptı.', 'sağ-LIK ba-ka-NI a-çık-la-MA yap-TI', 'أدلى وزير الصحّة بتصريح.', 'وەزیری تەندروستی ڕاگەیاندنێکی دا.']),
    w('cumhurbaşkanı', 'cum-HUR-baş-ka-nı', 'رئيس الجمهورية', 'سەرۆک کۆمار',
      ['Cumhurbaşkanı törene katıldı.', 'cum-HUR-baş-ka-nı tö-re-NE ka-tıl-DI', 'شارك رئيس الجمهورية في الحفل.', 'سەرۆک کۆمار بەشداری ئاهەنگەکەی کرد.']),
    {
      ...w('savaş', 'sa-VAŞ', 'حرب', 'جەنگ',
        ['Savaş binlerce insanın evini yıktı.', 'sa-VAŞ bin-ler-CE in-sa-NIN e-vi-Nİ yık-TI', 'هدمت الحرب بيوت آلاف الناس.', 'جەنگ ماڵی هەزاران کەسی وێران کرد.']),
      opposite: ['barış'],
      note: b('ومنه الفعل «savaşmak» = يحارب، يكافح.', '«savaşmak» = شەڕکردن، خەبات کردن.'),
    },
  ]),
  ...pack('society', 'b2', 'noun', [
    w('milletvekili', 'mil-LET-ve-ki-li', 'نائب في البرلمان', 'پەرلەمانتار',
      ['Milletvekilleri yeni yasayı tartıştı.', 'mil-LET-ve-kil-le-ri ye-Nİ ya-sa-YI tar-tış-TI', 'ناقش النوّاب القانون الجديد.', 'پەرلەمانتاران یاسا نوێیەکەیان گفتوگۆ کرد.']),
    w('bakanlık', 'ba-kan-LIK', 'وزارة', 'وەزارەت',
      ['Dilekçemi bakanlığa gönderdim.', 'di-lek-çe-Mİ ba-kan-lı-ĞA gön-der-DİM', 'أرسلت عريضتي إلى الوزارة.', 'داواکارییەکەم بۆ وەزارەت نارد.']),
    w('aday', 'a-DAY', 'مرشّح', 'کاندید',
      ['Seçimde üç aday yarışıyor.', 'se-çim-DE ÜÇ a-DAY ya-rı-şı-YOR', 'يتنافس ثلاثة مرشّحين في الانتخابات.', 'سێ کاندید لە هەڵبژاردنەکەدا ڕکابەری دەکەن.']),
    {
      ...w('anket', 'an-KET', 'استطلاع رأي، استبيان', 'ڕاپرسی',
        ['Anketi doldurmanız beş dakika sürer.', 'an-ke-Tİ dol-dur-ma-NIZ BEŞ da-ki-KA sü-RER', 'يستغرق ملء الاستبيان خمس دقائق.', 'پڕکردنەوەی ڕاپرسییەکە پێنج خولەک دەخایەنێت.']),
      collocations: ['anket yapmak'],
    },
    w('politikacı', 'po-li-ti-ka-CI', 'سياسي', 'سیاسەتمەدار',
      ['Politikacılar sözlerini tutmalı.', 'po-li-ti-ka-cı-LAR söz-le-ri-Nİ tut-ma-LI', 'يجب أن يفي السياسيون بوعودهم.', 'سیاسەتمەداران دەبێت بەڵێنەکانیان بەجێ بهێنن.']),
    w('büyükelçi', 'bü-YÜK-el-çi', 'سفير', 'باڵیۆز',
      ['Büyükelçi cumhurbaşkanıyla görüştü.', 'bü-YÜK-el-çi cum-HUR-baş-ka-nıy-la gö-rüş-TÜ', 'التقى السفير برئيس الجمهورية.', 'باڵیۆزەکە لەگەڵ سەرۆک کۆمار کۆبووەوە.']),
    w('büyükelçilik', 'bü-YÜK-el-çi-lik', 'سفارة', 'باڵیۆزخانە',
      ['Vize için büyükelçiliğe başvurdum.', 'vi-ZE i-ÇİN bü-YÜK-el-çi-li-ğe baş-vur-DUM', 'تقدّمت إلى السفارة للحصول على التأشيرة.', 'بۆ ڤیزا داوام لە باڵیۆزخانە کرد.']),
    w('konsolosluk', 'kon-so-los-LUK', 'قنصلية', 'کونسوڵخانە',
      ['Pasaportumu konsolosluktan aldım.', 'pa-sa-por-tu-MU kon-so-los-luk-TAN al-DIM', 'استلمت جواز سفري من القنصلية.', 'پاسپۆرتەکەم لە کونسوڵخانە وەرگرت.']),
    w('insan hakları', 'in-SAN hak-la-rı', 'حقوق الإنسان', 'مافەکانی مرۆڤ',
      ['İnsan hakları herkes için geçerlidir.', 'in-SAN hak-la-RI her-KES i-ÇİN ge-çer-Lİ-dir', 'حقوق الإنسان تسري على الجميع.', 'مافەکانی مرۆڤ بۆ هەمووان جێبەجێ دەبن.']),
  ]),
  ...pack('society', 'c1', 'noun', [
    w('diplomasi', 'dip-lo-ma-Sİ', 'دبلوماسية', 'دیپلۆماسی',
      ['Sorun diplomasiyle çözüldü.', 'so-RUN dip-lo-ma-siy-LE çö-zül-DÜ', 'حُلّت المشكلة بالدبلوماسية.', 'کێشەکە بە دیپلۆماسی چارەسەر کرا.']),
    {
      ...w('antlaşma', 'ant-laş-MA', 'معاهدة', 'پەیماننامە',
        ['İki ülke barış antlaşması imzaladı.', 'i-Kİ ül-KE ba-RIŞ ant-laş-ma-SI im-za-la-DI', 'وقّع البلدان معاهدة سلام.', 'هەردوو وڵات پەیمانی ئاشتییان واژۆ کرد.']),
      note: b('في العلاقات الدولية «antlaşma»؛ أما الاتفاق العادي فهو «anlaşma».', 'لە پەیوەندی نێودەوڵەتیدا «antlaşma»، ڕێککەوتنی ئاسایی «anlaşma».'),
    },
    w('ateşkes', 'a-teş-KES', 'وقف إطلاق النار', 'ئاگربەست',
      ['Taraflar ateşkes ilan etti.', 'ta-raf-LAR a-teş-KES i-LAN et-Tİ', 'أعلنت الأطراف وقف إطلاق النار.', 'لایەنەکان ئاگربەستیان ڕاگەیاند.']),
  ]),
  ...pack('media', 'b2', 'noun', [
    w('basın özgürlüğü', 'ba-SIN öz-gür-lü-ğü', 'حرية الصحافة', 'ئازادی ڕۆژنامەگەری',
      ['Basın özgürlüğü demokrasinin temelidir.', 'ba-SIN öz-gür-lü-ĞÜ de-mok-ra-si-NİN te-me-Lİ-dir', 'حرية الصحافة أساس الديمقراطية.', 'ئازادی ڕۆژنامەگەری بناغەی دیموکراسییە.']),
  ]),
];

const LAW: VocabItem[] = [
  ...pack('law', 'b2', 'verb', [
    {
      ...w('yargılamak', 'yar-gı-la-MAK', 'يحاكم؛ يحكم على', 'دادگاییکردن',
        ['Sanık yarın yargılanacak.', 'sa-NIK ya-RIN yar-gı-la-na-CAK', 'سيُحاكم المتّهم غداً.', 'تۆمەتبارەکە سبەینێ دادگایی دەکرێت.']),
      note: b('مجازاً: «insanları görünüşüne göre yargılama» لا تحكم على الناس من مظهرهم.', 'بە مەجاز: «insanları görünüşüne göre yargılama».'),
    },
  ]),
  ...pack('law', 'b2', 'noun', [
    w('para cezası', 'pa-RA ce-za-sı', 'غرامة مالية', 'غەرامەی دارایی',
      ['Hızlı gittiği için para cezası ödedi.', 'hız-LI git-ti-Ğİ i-ÇİN pa-RA ce-za-SI ö-de-Dİ', 'دفع غرامة مالية لأنه قاد بسرعة.', 'لەبەر خێرا لێخوڕین غەرامەی دارایی دا.']),
  ]),
  ...pack('law', 'b2', 'adjective', [
    {
      ...w('suçlu', 'suç-LU', 'مذنب', 'تاوانبار',
        ['Mahkeme onu suçlu buldu.', 'mah-ke-ME o-NU suç-LU bul-DU', 'وجدته المحكمة مذنباً.', 'دادگا بە تاوانباری ناساند.']),
      opposite: ['masum', 'suçsuz'],
    },
    {
      ...w('masum', 'ma-SUM', 'بريء', 'بێتاوان',
        ['Masum olduğunu kanıtladı.', 'ma-SUM ol-du-ğu-NU ka-nıt-la-DI', 'أثبت براءته.', 'بێتاوانی خۆی سەلماند.']),
      opposite: ['suçlu'],
      note: b('⚠️ معناها في التركية «بريء» فقط، لا «معصوم من الخطأ».', '⚠️ واتای «بێتاوان»ە، نەک «مەعسووم».'),
    },
    {
      ...w('yasal', 'ya-SAL', 'قانوني', 'یاسایی',
        ['Bu işlem tamamen yasal.', 'BU iş-LEM ta-ma-MEN ya-SAL', 'هذا الإجراء قانوني تماماً.', 'ئەم کردارە بە تەواوی یاساییە.']),
      opposite: ['yasadışı'],
    },
    {
      ...w('yasadışı', 'ya-SA-dı-şı', 'غير قانوني', 'نایاسایی',
        ['Yasadışı yollarla ülkeye girdiler.', 'ya-SA-dı-şı yol-lar-LA ül-ke-YE gir-di-LER', 'دخلوا البلد بطرق غير قانونية.', 'بە ڕێگای نایاسایی چوونە ناو وڵاتەکە.']),
      opposite: ['yasal'],
    },
  ]),
];

export const LEX_B04_CIVIC: VocabItem[] = [...PAIRS, ...ECONOMY, ...POLITICS, ...LAW];
