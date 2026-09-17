import type { VocabItem } from '@/TurkishPath/types/content';
import { b, needsReview, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 02 — what things are made of, the tools that make them, and
 * the arithmetic and shapes of a first maths lesson.
 *
 * Materials matter more than they look: Turkish forms "made of" with the
 * ablative (`demirden`, `pamuktan`) and a material adjective by simple
 * juxtaposition (`deri ceket`, `ipek eşarp`), so a handful of material nouns
 * unlocks a large amount of descriptive Turkish.
 *
 * The maths terms are the ones a parent needs to help with homework — the four
 * operations, the signs read aloud, the common shapes and measurements — which
 * is why they sit at A2 rather than in an academic register.
 */

const TOOLS: VocabItem[] = [
  ...pack('tools', 'a2', 'noun', [
    w('ip', 'İP', 'حبل', 'پەت',
      ['Çamaşırları ipe astım.', 'ça-ma-şır-la-RI i-PE as-TIM', 'نشرت الغسيل على الحبل.', 'جلەکانم بە پەتەکەدا هەڵواسی.']),
    w('demir', 'de-MİR', 'حديد', 'ئاسن',
      ['Kapı demirden yapılmış.', 'ka-PI de-mir-DEN ya-pıl-MIŞ', 'الباب مصنوع من الحديد.', 'دەرگاکە لە ئاسن دروستکراوە.']),
    w('plastik', 'plas-TİK', 'بلاستيك', 'پلاستیک',
      ['Plastik şişeleri geri dönüşüme at.', 'plas-TİK şi-şe-le-Rİ ge-Rİ dö-nü-şü-ME AT', 'ارمِ القوارير البلاستيكية في حاوية إعادة التدوير.', 'بوتڵە پلاستیکییەکان فڕێ بدە بۆ دووبارە بەکارهێنانەوە.']),
    {
      ...w('deri', 'de-Rİ', 'جلد', 'پێست؛ چەرم',
        ['Deri ceketim çok eski.', 'de-Rİ ce-ke-TİM ÇOK es-Kİ', 'سترتي الجلدية قديمة جداً.', 'چاکەتە چەرمییەکەم زۆر کۆنە.']),
      note: b('تعني جلد الإنسان والحيوان، والجلد المدبوغ كمادّة صناعية.', 'پێستی مرۆڤ و ئاژەڵ، و چەرم وەک کەرەستە.'),
    },
    w('pamuk', 'pa-MUK', 'قطن', 'لۆکە',
      ['Bu gömlek yüzde yüz pamuk.', 'BU göm-LEK yüz-DE YÜZ pa-MUK', 'هذا القميص قطن بنسبة مئة بالمئة.', 'ئەم کراسە سەدا سەد لۆکەیە.']),
    w('gümüş', 'gü-MÜŞ', 'فضّة', 'زیو',
      ['Gümüş bir yüzük aldım.', 'gü-MÜŞ BİR yü-ZÜK al-DIM', 'اشتريت خاتماً فضّياً.', 'ئەنگوستیلەیەکی زیوم کڕی.']),
  ]),
  ...pack('tools', 'b1', 'noun', [
    {
      ...w('alet', 'a-LET', 'أداة، آلة', 'ئامراز',
        ['Tamirci alet çantasını getirdi.', 'ta-mir-Cİ a-LET çan-ta-sı-NI ge-tir-Dİ', 'أحضر المصلّح حقيبة الأدوات.', 'وەستاکە جانتای ئامرازەکانی هێنا.']),
      collocations: ['alet çantası', 'müzik aleti'],
    },
    w('çekiç', 'çe-KİÇ', 'مطرقة', 'چەکوچ',
      ['Çiviyi çekiçle çaktım.', 'çi-vi-Yİ çe-kiç-LE çak-TIM', 'دققت المسمار بالمطرقة.', 'بزمارەکەم بە چەکوچ کوتا.']),
    w('çivi', 'çi-Vİ', 'مسمار', 'بزمار',
      ['Duvara bir çivi çak.', 'du-va-RA BİR çi-Vİ ÇAK', 'اُدقّ مسماراً في الجدار.', 'بزمارێک لە دیوارەکە بکوتە.']),
    w('tornavida', 'tor-na-vi-DA', 'مفكّ براغي', 'درنەفیس',
      ['Vidayı gevşetmek için tornavida lazım.', 'vi-da-YI gev-şet-MEK i-ÇİN tor-na-vi-DA la-ZIM', 'نحتاج مفكّاً لإرخاء البرغي.', 'بۆ شلکردنەوەی بورغووەکە درنەفیس پێویستە.']),
    w('vida', 'vi-DA', 'برغي', 'بورغوو',
      ['Masanın bir vidası düşmüş.', 'ma-sa-NIN BİR vi-da-SI düş-MÜŞ', 'سقط برغي من الطاولة.', 'بورغوویەکی مێزەکە کەوتووە.']),
    {
      ...w('pense', 'pen-SE', 'كمّاشة', 'پەنسە',
        ['Teli pense ile kestim.', 'te-Lİ pen-SE i-LE kes-TİM', 'قطعت السلك بالكمّاشة.', 'وایەرەکەم بە پەنسە بڕی.']),
      review: needsReview('Sorani word for pliers unconfirmed — needs a native reader.'),
    },
    w('testere', 'tes-te-RE', 'منشار', 'مشار',
      ['Tahtayı testereyle kesti.', 'tah-ta-YI tes-te-rey-LE kes-Tİ', 'قطع الخشب بالمنشار.', 'تەختەکەی بە مشار بڕی.']),
    w('matkap', 'mat-KAP', 'مثقاب', 'دریل',
      ['Duvarı delmek için matkap kullandık.', 'du-va-RI del-MEK i-ÇİN mat-KAP kul-lan-DIK', 'استخدمنا المثقاب لثقب الجدار.', 'بۆ کونکردنی دیوارەکە دریلمان بەکارهێنا.']),
    {
      ...w('tel', 'TEL', 'سلك', 'تێل',
        ['Çiçekleri ince bir telle bağladım.', 'çi-çek-le-Rİ in-CE BİR tel-LE bağ-la-DIM', 'ربطت الأزهار بسلك رفيع.', 'گوڵەکانم بە تێلێکی باریک بەست.']),
      note: b('معانٍ أخرى: وتر الآلة («gitar teli»)، وشعرة واحدة («saç teli»).', 'واتای تر: ژێ («gitar teli») و تاڵێک قژ («saç teli»).'),
    },
    w('halat', 'ha-LAT', 'حبل غليظ', 'گوریسی ئەستوور',
      ['Tekneyi halatla iskeleye bağladılar.', 'tek-ne-Yİ ha-lat-LA is-ke-le-YE bağ-la-dı-LAR', 'ربطوا القارب بالرصيف بحبل غليظ.', 'بەلەمەکەیان بە گوریسێکی ئەستوور بە بەندەرەکەوە بەست.']),
    {
      ...w('zincir', 'zin-CİR', 'سلسلة', 'زنجیر',
        ['Köpeği zincirle bağlamışlar.', 'kö-pe-Ğİ zin-cir-LE bağ-la-mış-LAR', 'ربطوا الكلب بسلسلة.', 'سەگەکەیان بە زنجیر بەستووە.']),
      note: b('مجازاً: «zincir market» سلسلة متاجر.', 'بە مەجاز: «zincir market» زنجیرە فرۆشگا.'),
    },
    w('çelik', 'çe-LİK', 'فولاذ', 'پۆڵا',
      ['Bu bıçak paslanmaz çelikten.', 'BU bı-ÇAK pas-lan-MAZ çe-lik-TEN', 'هذه السكين من الفولاذ المقاوم للصدأ.', 'ئەم چەقۆیە لە پۆڵای ژەنگنەگرتووە.']),
    {
      ...w('ahşap', 'ah-ŞAP', 'خشب (كمادّة)', 'دار (وەک کەرەستە)',
        ['Ahşap mobilyaları çok severim.', 'ah-ŞAP mo-bil-ya-la-RI ÇOK se-ve-RİM', 'أحبّ الأثاث الخشبي كثيراً.', 'کەلوپەلی داری زۆرم خۆش دەوێت.']),
      note: b('«ahşap» للمادّة المصنوع منها الشيء، و«tahta» للّوح الخشبي نفسه.', 'ahşap بۆ کەرەستەی دروستکراو؛ tahta بۆ تەختەکە خۆی.'),
    },
    w('karton', 'kar-TON', 'كرتون', 'کارتۆن',
      ['Eşyaları karton kutulara koyduk.', 'eş-ya-la-RI kar-TON ku-tu-la-RA koy-DUK', 'وضعنا الأغراض في صناديق كرتونية.', 'کەلوپەلەکانمان خستە ناو سندووقی کارتۆنییەوە.']),
    w('yün', 'YÜN', 'صوف', 'خوری',
      ['Kışın yün çorap giyerim.', 'kı-ŞIN YÜN ço-RAP gi-ye-RİM', 'ألبس جوارب صوفية في الشتاء.', 'زستان گۆرەوی خوری لەپێ دەکەم.']),
    w('ipek', 'i-PEK', 'حرير', 'ئاوریشم',
      ['Annemin ipek bir eşarbı var.', 'an-ne-MİN i-PEK BİR e-şar-BI VAR', 'لأمي وشاح من الحرير.', 'دایکم لەچکێکی ئاوریشمی هەیە.']),
    w('bakır', 'ba-KIR', 'نحاس', 'مس',
      ['Eski bakır tencereler çok değerli.', 'es-Kİ ba-KIR ten-ce-re-LER ÇOK de-ğer-Lİ', 'القدور النحاسية القديمة ثمينة جداً.', 'مەنجەڵە مسینە کۆنەکان زۆر بەنرخن.']),
    w('beton', 'be-TON', 'خرسانة', 'کۆنکرێت',
      ['Bahçenin yarısını betonla kapladılar.', 'bah-çe-NİN ya-rı-sı-NI be-ton-LA kap-la-dı-LAR', 'غطّوا نصف الحديقة بالخرسانة.', 'نیوەی باخچەکەیان بە کۆنکرێت داپۆشی.']),
    w('tuğla', 'tuğ-LA', 'طوب، آجُرّ', 'خشت',
      ['Ev kırmızı tuğladan yapılmış.', 'EV kır-mı-ZI tuğ-la-DAN ya-pıl-MIŞ', 'البيت مبنيّ من الطوب الأحمر.', 'ماڵەکە لە خشتی سوور دروستکراوە.']),
  ]),
];

const MATHS: VocabItem[] = [
  ...pack('math', 'a2', 'noun', [
    w('toplama', 'top-la-MA', 'الجمع (عملية حسابية)', 'کۆکردنەوە',
      ['Çocuk toplama ve çıkarma öğreniyor.', 'ço-CUK top-la-MA VE çı-kar-MA öğ-re-ni-YOR', 'يتعلّم الطفل الجمع والطرح.', 'منداڵەکە کۆکردنەوە و لێدەرکردن فێر دەبێت.']),
    w('çıkarma', 'çı-kar-MA', 'الطرح', 'لێدەرکردن',
      ['Çıkarma işleminde hata yaptın.', 'çı-kar-MA iş-le-min-DE ha-TA yap-TIN', 'أخطأت في عملية الطرح.', 'لە کرداری لێدەرکردندا هەڵەت کرد.']),
    w('çarpma', 'çarp-MA', 'الضرب', 'لێکدان',
      ['Çarpma tablosunu ezberledim.', 'çarp-MA tab-lo-su-NU ez-ber-le-DİM', 'حفظت جدول الضرب.', 'خشتەی لێکدانم لەبەر کرد.']),
    w('bölme', 'böl-ME', 'القسمة', 'دابەشکردن',
      ['Bölme işlemi biraz zor.', 'böl-ME iş-le-Mİ bi-RAZ ZOR', 'عملية القسمة صعبة قليلاً.', 'کرداری دابەشکردن کەمێک قورسە.']),
    w('eşittir', 'e-ŞİT-tir', 'يساوي (=)', 'یەکسانە',
      ['İki artı iki eşittir dört.', 'i-Kİ ar-TI i-Kİ e-ŞİT-tir DÖRT', 'اثنان زائد اثنين يساوي أربعة.', 'دوو کۆ دوو یەکسانە بە چوار.']),
    {
      ...w('artı', 'ar-TI', 'زائد (+)', 'کۆ',
        ['Beş artı üç kaç eder?', 'BEŞ ar-TI ÜÇ KAÇ e-DER', 'خمسة زائد ثلاثة كم يساوي؟', 'پێنج کۆ سێ دەکاتە چەند؟']),
      opposite: ['eksi'],
      note: b('مجازاً: «artıları ve eksileri» = إيجابياته وسلبياته.', 'بە مەجاز: «artıları ve eksileri» = باشی و ناباشییەکانی.'),
    },
    {
      ...w('eksi', 'ek-Sİ', 'ناقص (−)؛ تحت الصفر', 'کەم؛ لە ژێر سفر',
        ['Hava eksi beş derece.', 'ha-VA ek-Sİ BEŞ de-re-CE', 'الحرارة خمس درجات تحت الصفر.', 'پلەی گەرما پێنج پلە لە ژێر سفرە.']),
      opposite: ['artı'],
    },
    {
      ...w('kare', 'ka-RE', 'مربّع', 'چوارگۆشە',
        ['Masa örtüsü kare şeklinde.', 'ma-SA ör-tü-SÜ ka-RE şek-lin-DE', 'غطاء الطاولة على شكل مربّع.', 'سفرەکە چوارگۆشەیە.']),
      note: b('ويعني الأُسّ الثاني: «üçün karesi dokuz» مربّع الثلاثة تسعة.', 'هەروەها توانی دوو: «üçün karesi dokuz».'),
    },
    w('üçgen', 'üç-GEN', 'مثلّث', 'سێگۆشە',
      ['Üçgenin üç kenarı vardır.', 'üç-ge-NİN ÜÇ ke-na-RI VAR-dır', 'للمثلّث ثلاثة أضلاع.', 'سێگۆشە سێ لای هەیە.']),
    {
      ...w('çizgi', 'çiz-Gİ', 'خطّ', 'هێڵ',
        ['Kâğıda düz bir çizgi çiz.', 'kâ-ğı-DA DÜZ BİR çiz-Gİ ÇİZ', 'ارسم خطّاً مستقيماً على الورقة.', 'هێڵێکی ڕاست لەسەر کاغەزەکە بکێشە.']),
      collocations: ['çizgi film'],
      note: b('«çizgi film» = رسوم متحرّكة.', '«çizgi film» = فیلمی کارتۆن.'),
    },
  ]),
  ...pack('math', 'b1', 'noun', [
    w('dikdörtgen', 'dik-dört-GEN', 'مستطيل', 'لاکێشە',
      ['Odamız dikdörtgen şeklinde.', 'o-da-MIZ dik-dört-GEN şek-lin-DE', 'غرفتنا مستطيلة الشكل.', 'ژوورەکەمان شێوەی لاکێشەیی هەیە.']),
    w('uzunluk', 'u-zun-LUK', 'طول', 'درێژی',
      ['Masanın uzunluğu iki metre.', 'ma-sa-NIN u-zun-lu-ĞU i-Kİ met-RE', 'طول الطاولة متران.', 'درێژی مێزەکە دوو مەترە.']),
    w('genişlik', 'ge-niş-LİK', 'عرض', 'پانی',
      ['Yolun genişliği on metre.', 'yo-LUN ge-niş-li-Ğİ ON met-RE', 'عرض الطريق عشرة أمتار.', 'پانی ڕێگاکە دە مەترە.']),
    w('yükseklik', 'yük-sek-LİK', 'ارتفاع', 'بەرزی',
      ['Binanın yüksekliği kaç metre?', 'bi-na-NIN yük-sek-li-Ğİ KAÇ met-RE', 'كم ارتفاع المبنى بالمتر؟', 'بەرزی بیناکە چەند مەترە؟']),
    w('ağırlık', 'a-ğır-LIK', 'وزن؛ ثِقَل', 'کێش',
      ['Bavulun ağırlığı yirmi kiloyu geçmemeli.', 'ba-vu-LUN a-ğır-lı-ĞI yir-Mİ ki-lo-YU geç-me-me-Lİ', 'يجب ألّا يتجاوز وزن الحقيبة عشرين كيلو.', 'کێشی جانتاکە نابێت لە بیست کیلۆ زیاتر بێت.']),
    {
      ...w('alan', 'a-LAN', 'مساحة؛ مجال؛ ساحة', 'ڕووبەر؛ بوار؛ گۆڕەپان',
        ['Dairenin alanı yüz metrekare.', 'da-i-re-NİN a-la-NI YÜZ met-re-ka-RE', 'مساحة الشقة مئة متر مربّع.', 'ڕووبەری شوقەکە سەد مەتری چوارگۆشەیە.']),
      note: b('معانٍ أخرى شائعة: «مجال» («uzmanlık alanı» مجال التخصّص)، و«ساحة» («oyun alanı» ساحة لعب).', 'واتای تر: بوار («uzmanlık alanı»)، گۆڕەپان («oyun alanı»).'),
    },
    {
      ...w('çap', 'ÇAP', 'قُطر', 'تیرە',
        ['Borunun çapı beş santim.', 'bo-ru-NUN ça-PI BEŞ san-TİM', 'قُطر الأنبوب خمسة سنتيمترات.', 'تیرەی بۆرییەکە پێنج سانتیمە.']),
      note: b('مجازاً: «geniş çaplı» واسع النطاق.', 'بە مەجاز: «geniş çaplı» بەرفراوان.'),
    },
  ]),
];

export const LEX_B02_THINGS: VocabItem[] = [...TOOLS, ...MATHS];
