import type { VocabItem } from '@/TurkishPath/types/content';
import { b, needsReview, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 01 — clothes, how people look, and the wider family.
 *
 * Two gaps a learner hits in the first month. Describing a person: the
 * curriculum had `uzun` and `kısa` but not `uzun boylu`, and nothing for hair,
 * beards or build. And the family past the parents: Turkish names both
 * grandmothers separately (`anneanne`, `babaanne`) and every in-law, which is
 * exactly the precision an Arabic or Kurdish speaker already expects.
 */
const KU_CHECK = needsReview('Descriptive Sorani term; a native reader should confirm the common word.');

const CLOTHES: VocabItem[] = [
  ...pack('clothing', 'a1', 'noun', [
    w('tişört', 'ti-ŞÖRT', 'قميص قطني (تي شيرت)', 'تیشێرت',
      ['Bugün beyaz bir tişört giydim.', 'bu-GÜN be-YAZ BİR ti-ŞÖRT giy-DİM', 'لبست اليوم قميصاً قطنياً أبيض.', 'ئەمڕۆ تیشێرتێکی سپیم لەبەر کرد.']),
  ]),
  ...pack('clothing', 'a2', 'noun', [
    w('hırka', 'hır-KA', 'سترة صوفية مفتوحة', 'جاکێتی خوری',
      ['Hava serin, hırkanı al.', 'ha-VA se-RİN hır-ka-NI AL', 'الجو بارد قليلاً، خذ سترتك الصوفية.', 'هەوا فێنکە، جاکێتە خورییەکەت هەڵگرە.']),
    {
      ...w('yelek', 'ye-LEK', 'صدرية، سترة بلا أكمام', 'جلیقە',
        ['Gömleğin üstüne yelek giydi.', 'göm-le-ĞİN üs-tü-NE ye-LEK giy-Dİ', 'لبس صدرية فوق القميص.', 'جلیقەیەکی لەسەر کراسەکەی لەبەر کرد.']),
      review: KU_CHECK,
    },
    w('takım elbise', 'ta-KIM el-bi-se', 'بدلة رسمية', 'قاتی جل',
      ['Düğünde takım elbise giydi.', 'dü-ğün-DE ta-KIM el-bi-SE giy-Dİ', 'لبس بدلة رسمية في العرس.', 'لە زەماوەندەکەدا قاتێکی لەبەر کرد.']),
    w('şort', 'ŞORT', 'شورت', 'شۆرت',
      ['Yazın hep şort giyerim.', 'ya-ZIN HEP ŞORT gi-ye-RİM', 'ألبس الشورت دائماً في الصيف.', 'هاوین هەمیشە شۆرت لەبەر دەکەم.']),
    w('eşofman', 'e-şof-MAN', 'بدلة رياضية', 'جلی وەرزشی',
      ['Spor salonuna eşofmanla gittim.', 'SPOR sa-lo-nu-NA e-şof-man-LA git-TİM', 'ذهبت إلى النادي الرياضي ببدلة رياضية.', 'بە جلی وەرزشییەوە چووم بۆ هۆڵی وەرزش.']),
    w('pijama', 'pi-ja-MA', 'بيجامة', 'پیژامە',
      ['Çocuklar pijamalarını giydi.', 'ço-cuk-LAR pi-ja-ma-la-rı-NI giy-Dİ', 'لبس الأطفال بيجاماتهم.', 'منداڵەکان پیژامەکانیان لەبەر کرد.']),
    w('iç çamaşırı', 'İÇ ça-ma-şı-rı', 'ملابس داخلية', 'جلی ژێرەوە',
      ['Temiz iç çamaşırı çekmecede.', 'te-MİZ İÇ ça-ma-şı-RI çek-me-ce-DE', 'الملابس الداخلية النظيفة في الدرج.', 'جلی ژێرەوەی پاک لە چەکمەجەکەدایە.']),
    w('çizme', 'çiz-ME', 'جزمة طويلة', 'چەکمە',
      ['Karda çizme giymek lazım.', 'kar-DA çiz-ME giy-MEK la-ZIM', 'يلزم لبس الجزمة في الثلج.', 'لە بەفردا پێویستە چەکمە لەپێ بکرێت.']),
    w('sandalet', 'san-da-LET', 'صندل', 'سەندەڵ',
      ['Plajda sandalet giyiyorum.', 'plaj-DA san-da-LET gi-yi-YO-rum', 'ألبس الصندل على الشاطئ.', 'لە کەنار دەریا سەندەڵ لەپێ دەکەم.']),
    w('bere', 'be-RE', 'قبّعة صوفية', 'کڵاوی خوری',
      ['Soğukta berenizi takın.', 'so-ğuk-TA be-re-ni-Zİ ta-KIN', 'ضعوا قبّعاتكم الصوفية في البرد.', 'لە سەرمادا کڵاوە خورییەکانتان لەسەر بکەن.']),
    w('güneş gözlüğü', 'gü-NEŞ göz-lü-ğü', 'نظّارة شمسية', 'چاویلکەی خۆر',
      ['Güneş gözlüğümü arabada unuttum.', 'gü-NEŞ göz-lü-ğü-MÜ a-ra-ba-DA u-nut-TUM', 'نسيت نظّارتي الشمسية في السيارة.', 'چاویلکەی خۆرەکەم لە ئۆتۆمبێلەکەدا لەبیر کرد.']),
    w('bilezik', 'bi-le-ZİK', 'سوار', 'بازن',
      ['Anneme altın bir bilezik aldım.', 'an-ne-ME al-TIN BİR bi-le-ZİK al-DIM', 'اشتريت لأمي سواراً ذهبياً.', 'بازنێکی ئاڵتوونم بۆ دایکم کڕی.']),
    w('düğme', 'düğ-ME', 'زرّ', 'دوگمە',
      ['Gömleğimin bir düğmesi düştü.', 'göm-le-ği-MİN BİR düğ-me-Sİ düş-TÜ', 'سقط زرّ من قميصي.', 'دوگمەیەکی کراسەکەم کەوت.']),
    w('fermuar', 'fer-mu-AR', 'سحّاب', 'زیپ',
      ['Çantanın fermuarı bozuldu.', 'çan-ta-NIN fer-mu-a-RI bo-zul-DU', 'تعطّل سحّاب الحقيبة.', 'زیپی جانتاکە تێکچوو.']),
  ]),
  ...pack('clothing', 'b1', 'adjective', [
    w('yırtık', 'yır-TIK', 'ممزّق', 'دڕاو',
      ['Pantolonun dizi yırtık.', 'pan-to-lo-NUN di-Zİ yır-TIK', 'ركبة البنطال ممزّقة.', 'ئەژنۆی پانتۆڵەکە دڕاوە.']),
  ]),
  ...pack('clothing', 'b1', 'verb', [
    {
      ...w('yakışmak', 'ya-kış-MAK', 'يليق بـ', 'لێهاتن',
        ['Bu renk sana çok yakışmış.', 'BU RENK sa-NA ÇOK ya-kış-MIŞ', 'هذا اللون يليق بك كثيراً.', 'ئەم ڕەنگە زۆر لێت دێت.']),
      note: b(
        'يأخذ الشخص بحالة «-e / -a»: «sana yakışıyor» يليق بك. الخطأ الشائع: «seni yakışıyor».',
        'کەسەکە بە «-e / -a» دێت: «sana yakışıyor». هەڵەی باو: «seni yakışıyor».',
      ),
    },
  ]),
  ...pack('adjectives', 'a2', 'adjective', [
    {
      ...w('bol', 'BOL', 'واسع، فضفاض؛ وفير', 'فراوان؛ زۆر',
        ['Bu pantolon bana bol geldi.', 'BU pan-to-LON ba-NA BOL gel-Dİ', 'هذا البنطال واسع عليّ.', 'ئەم پانتۆڵە بۆم فراوانە.']),
      collocations: ['bol şans', 'bol bol'],
      note: b('معنى ثانٍ شائع: «وفير» — «bol şans» حظاً وفيراً.', 'واتای دووەم: زۆر — «bol şans».'),
    },
  ]),
];

const LOOKS: VocabItem[] = [
  ...pack('people', 'a2', 'noun', [
    w('yetişkin', 'ye-tiş-KİN', 'بالغ، راشد', 'گەورەساڵ',
      ['Bilet yetişkinler için yirmi lira.', 'bi-LET ye-tiş-kin-LER i-ÇİN yir-Mİ li-RA', 'التذكرة للبالغين بعشرين ليرة.', 'بلیت بۆ گەورەسالان بیست لیرەیە.']),
    {
      ...w('sakal', 'sa-KAL', 'لحية', 'ڕیش',
        ['Abim sakal bıraktı.', 'a-BİM sa-KAL bı-rak-TI', 'أطلق أخي لحيته.', 'براکەم ڕیشی هێشتەوە.']),
      collocations: ['sakal bırakmak', 'sakalını kesmek'],
    },
    w('bıyık', 'bı-YIK', 'شارب', 'سمێڵ',
      ['Dedemin beyaz bıyığı var.', 'de-de-MİN be-YAZ bı-yı-ĞI VAR', 'لجدّي شارب أبيض.', 'باپیرم سمێڵی سپی هەیە.']),
  ]),
  ...pack('people', 'a1', 'adjective', [
    {
      ...w('zayıf', 'za-YIF', 'نحيف؛ ضعيف', 'لاواز',
        ['O çok zayıf, hiç yemek yemiyor.', 'O ÇOK za-YIF HİÇ ye-MEK YE-mi-yor', 'إنه نحيف جداً، لا يأكل أبداً.', 'ئەو زۆر لاوازە، هیچ خواردن ناخوات.']),
      note: b('معنى ثانٍ: «ضعيف» — «zayıf not» علامة ضعيفة.', 'واتای دووەم: بێهێز — «zayıf not».'),
    },
  ]),
  ...pack('people', 'a2', 'adjective', [
    w('uzun boylu', 'u-ZUN boy-lu', 'طويل القامة', 'باڵابەرز',
      ['Kardeşim çok uzun boylu.', 'kar-de-ŞİM ÇOK u-ZUN boy-LU', 'أخي طويل القامة جداً.', 'براکەم زۆر باڵابەرزە.']),
    w('kısa boylu', 'kı-SA boy-lu', 'قصير القامة', 'باڵاکورت',
      ['Kısa boylu olduğu için ön sırada oturuyor.', 'kı-SA boy-LU ol-du-ĞU i-ÇİN ÖN sı-ra-DA o-tu-ru-YOR', 'يجلس في الصف الأمامي لأنه قصير القامة.', 'لەبەر ئەوەی باڵاکورتە لە ڕیزی پێشەوە دادەنیشێت.']),
    {
      ...w('şişman', 'şiş-MAN', 'سمين', 'قەڵەو',
        ['Kedimiz biraz şişman.', 'ke-di-MİZ bi-RAZ şiş-MAN', 'قطّتنا سمينة قليلاً.', 'پشیلەکەمان کەمێک قەڵەوە.']),
      note: b('قد تجرح إن قيلت عن إنسان؛ الأكثر تهذيباً «kilolu».', 'بۆ مرۆڤ ڕەنگە دڵشکێن بێت؛ «kilolu» ڕێزدارترە.'),
    },
    w('yakışıklı', 'ya-kı-şık-LI', 'وسيم', 'قۆز',
      ['Damat çok yakışıklıydı.', 'da-MAT ÇOK ya-kı-şık-LIY-dı', 'كان العريس وسيماً جداً.', 'زاواکە زۆر قۆز بوو.']),
    w('çirkin', 'çir-KİN', 'قبيح', 'ناشیرین',
      ['Bu bina çok çirkin.', 'BU bi-NA ÇOK çir-KİN', 'هذا المبنى قبيح جداً.', 'ئەم بینایە زۆر ناشیرینە.']),
    w('sarışın', 'sa-rı-ŞIN', 'أشقر', 'قژزەرد',
      ['Sarışın kız benim kuzenim.', 'sa-rı-ŞIN KIZ be-NİM ku-ze-NİM', 'الفتاة الشقراء قريبتي.', 'کچە قژزەردەکە ئامۆزامە.']),
    w('esmer', 'es-MER', 'أسمر', 'گەنمڕەنگ',
      ['Babam esmer, annem sarışın.', 'ba-BAM es-MER an-NEM sa-rı-ŞIN', 'أبي أسمر وأمي شقراء.', 'باوکم گەنمڕەنگە و دایکم قژزەردە.']),
  ]),
  ...pack('people', 'b1', 'adjective', [
    w('kilolu', 'ki-lo-LU', 'ذو وزن زائد', 'کێشزیاد',
      ['Doktor biraz kilolu olduğumu söyledi.', 'dok-TOR bi-RAZ ki-lo-LU ol-du-ğu-MU söy-le-Dİ', 'قال الطبيب إن وزني زائد قليلاً.', 'دکتۆرەکە گوتی کەمێک کێشم زیادە.']),
    {
      ...w('kumral', 'kum-RAL', 'كستنائي الشعر', 'قژقاوەیی',
        ['Kız kardeşimin saçları kumral.', 'KIZ kar-de-şi-MİN saç-la-RI kum-RAL', 'شعر أختي كستنائي.', 'قژی خوشکەکەم قاوەییە.']),
      review: KU_CHECK,
    },
    w('kel', 'KEL', 'أصلع', 'کەچەڵ',
      ['Dedem tamamen kel.', 'de-DEM ta-ma-MEN KEL', 'جدّي أصلع تماماً.', 'باپیرم تەواو کەچەڵە.']),
    w('kıvırcık', 'kı-vır-CIK', 'مجعّد', 'لوول',
      ['Bebeğin saçları kıvırcık.', 'be-be-ĞİN saç-la-RI kı-vır-CIK', 'شعر الطفل مجعّد.', 'قژی منداڵە ساواکە لوولە.']),
    w('sakallı', 'sa-kal-LI', 'ملتحٍ', 'ڕیشدار',
      ['Sakallı adam kapıda bekliyor.', 'sa-kal-LI a-DAM ka-pı-DA bek-li-YOR', 'الرجل الملتحي ينتظر عند الباب.', 'پیاوە ڕیشدارەکە لەبەر دەرگاکە چاوەڕێ دەکات.']),
  ]),
];

const FAMILY: VocabItem[] = [
  ...pack('family', 'a1', 'noun', [
    {
      ...w('anneanne', 'an-NE-an-ne', 'جدّة (أم الأم)', 'داپیرە (دایکی دایک)',
        ['Anneannem köyde yaşıyor.', 'an-NE-an-nem köy-DE ya-şı-YOR', 'جدّتي لأمي تعيش في القرية.', 'داپیرەم لە گوند دەژی.']),
      note: b(
        'التركية تسمّي الجدّتين باسمين: «anneanne» أم الأم، و«babaanne» أم الأب. أما «nine» فكلمة عامة لأيّهما.',
        'تورکی دوو ناوی جیای هەیە: anneanne دایکی دایک، babaanne دایکی باوک.',
      ),
    },
    w('babaanne', 'ba-BA-an-ne', 'جدّة (أم الأب)', 'داپیرە (دایکی باوک)',
      ['Babaannem bize yemek yaptı.', 'ba-BA-an-nem bi-ZE ye-MEK yap-TI', 'طبخت لنا جدّتي لأبي.', 'داپیرەم خواردنی بۆ دروست کردین.']),
  ]),
  ...pack('family', 'a2', 'noun', [
    {
      ...w('kuzen', 'ku-ZEN', 'ابن العم أو الخال (أو ابنتهما)', 'ئامۆزا، پوورزا',
        ['Kuzenim İstanbul’da okuyor.', 'ku-ze-NİM is-tan-BUL-da o-ku-YOR', 'قريبي يدرس في إسطنبول.', 'ئامۆزاکەم لە ئیستانبوڵ دەخوێنێت.']),
      note: b(
        'على خلاف amca وdayı، كلمة «kuzen» عامة: تشمل أبناء العم والخال والعمة والخالة دون تمييز.',
        'بە پێچەوانەی amca و dayı، «kuzen» گشتییە و هەموو ئامۆزا و خاڵۆزاکان دەگرێتەوە.',
      ),
    },
    {
      ...w('damat', 'da-MAT', 'عريس؛ صهر', 'زاوا',
        ['Damat ve gelin salona girdi.', 'da-MAT VE ge-LİN sa-lo-NA gir-Dİ', 'دخل العريس والعروس القاعة.', 'زاوا و بووک چوونە ناو هۆڵەکە.']),
      note: b('يوم العرس تعني «العريس»، وبعده «زوج الابنة».', 'ڕۆژی زەماوەند زاوایە، دواتر مێردی کچ.'),
    },
    {
      ...w('gelin', 'ge-LİN', 'عروس؛ كنّة', 'بووک',
        ['Gelinimiz çok kibar.', 'ge-li-ni-MİZ ÇOK ki-BAR', 'كنّتنا لطيفة جداً.', 'بووکەکەمان زۆر ڕێزدارە.']),
      note: b('يوم العرس «العروس»، وبعده «زوجة الابن».', 'ڕۆژی زەماوەند بووکە، دواتر ژنی کوڕ.'),
    },
    w('enişte', 'e-niş-TE', 'زوج الأخت أو العمة أو الخالة', 'مێردی خوشک یان پوور',
      ['Eniştem bizi havalimanından aldı.', 'e-niş-TEM bi-Zİ ha-va-li-ma-nın-DAN al-DI', 'أخذنا زوج أختي من المطار.', 'مێردی خوشکەکەم لە فڕۆکەخانە هێناینی.']),
    w('yenge', 'yen-GE', 'زوجة الأخ أو العم أو الخال', 'ژنی برا یان مام',
      ['Yengem harika börek yapar.', 'yen-GEM ha-ri-KA bö-REK ya-PAR', 'زوجة أخي تصنع بوريك رائعاً.', 'ژنبراکەم بورەکی نایاب دروست دەکات.']),
    w('ikiz', 'i-KİZ', 'توأم', 'دووانە',
      ['Onlar ikiz kardeşler.', 'on-LAR i-KİZ kar-deş-LER', 'إنهما أخوان توأمان.', 'ئەوان دووانەن.']),
    w('nişanlı', 'ni-şan-LI', 'خطيب، خطيبة', 'دەستگیران',
      ['Nişanlım İzmir’de çalışıyor.', 'ni-şan-LIM iz-MİR-de ça-lı-şı-YOR', 'خطيبي يعمل في إزمير.', 'دەستگیرانەکەم لە ئیزمیر کار دەکات.']),
  ]),
  ...pack('family', 'b1', 'noun', [
    w('kayınvalide', 'ka-yın-va-li-DE', 'الحماة (أم الزوج أو الزوجة)', 'خەسوو',
      ['Kayınvalidem bizi yemeğe davet etti.', 'ka-yın-va-li-DEM bi-Zİ ye-me-ĞE da-VET et-Tİ', 'دعتنا حماتي إلى الطعام.', 'خەسووم بانگهێشتی نانخواردنی کردین.']),
    w('kayınpeder', 'ka-yın-pe-DER', 'الحمو (أبو الزوج أو الزوجة)', 'خەزوور',
      ['Kayınpederim emekli bir öğretmen.', 'ka-yın-pe-de-RİM e-mek-Lİ BİR öğ-ret-MEN', 'حموي معلّم متقاعد.', 'خەزوورم مامۆستایەکی خانەنشینە.']),
  ]),
  ...pack('family', 'a1', 'adjective', [
    w('evli', 'ev-Lİ', 'متزوّج', 'خێزاندار',
      ['Ablam evli, iki çocuğu var.', 'ab-LAM ev-Lİ i-Kİ ço-cu-ĞU VAR', 'أختي الكبرى متزوّجة ولها طفلان.', 'خوشکە گەورەکەم خێزاندارە و دوو منداڵی هەیە.']),
  ]),
  ...pack('family', 'a2', 'adjective', [
    w('bekâr', 'be-KÂR', 'أعزب', 'سەڵت',
      ['Kardeşim hâlâ bekâr.', 'kar-de-ŞİM hâ-LÂ be-KÂR', 'أخي ما زال أعزب.', 'براکەم هێشتا سەڵتە.']),
  ]),
  ...pack('family', 'b1', 'adjective', [
    w('boşanmış', 'bo-şan-MIŞ', 'مطلّق', 'تەڵاقدراو',
      ['Anne babası boşanmış.', 'an-NE ba-ba-SI bo-şan-MIŞ', 'والداه مطلّقان.', 'دایک و باوکی لێکجیابوونەتەوە.']),
  ]),
];

export const LEX_B01_PEOPLE: VocabItem[] = [...CLOTHES, ...LOOKS, ...FAMILY];
