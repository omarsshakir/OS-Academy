import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 24 — the Ottoman past that Turkish streets, museums and
 * television series are full of: who ruled (`padişah`, `sultan`, `vezir`,
 * `hanedan`), what they ruled from (`taht`, `saray`, `ferman`, `harem`),
 * what defended it (`sur`, `kılıç`, `kalkan`, `zırh`, `yeniçeri`) and what
 * crossed it (`kervan`, `kervansaray`).
 *
 * Sorani renders several of these with the same borrowed words; where the
 * institution has no Sorani equivalent the entry is flagged for review.
 */

const RULERS: VocabItem[] = [
  ...pack('society', 'b1', 'noun', [
    {
      ...w('sultan', 'sul-TAN', 'سلطان', 'سوڵتان',
        ['Bu cami bir sultan için yapılmış.', 'BU ca-Mİ BİR sul-TAN i-ÇİN ya-pıl-MIŞ', 'بُني هذا الجامع لأجل سلطان.', 'ئەم مزگەوتە بۆ سوڵتانێک دروستکراوە.']),
      note: b('ويأتي لقباً للنساء أيضاً: «Hürrem Sultan».', 'بۆ ژنانیش وەک نازناو: «Hürrem Sultan».'),
    },
    w('imparatorluk', 'im-pa-ra-tor-LUK', 'إمبراطورية', 'ئیمپراتۆریەت',
      ['Osmanlı İmparatorluğu altı yüzyıl sürdü.', 'os-man-LI im-pa-ra-tor-lu-ĞU al-TI yüz-YIL sür-DÜ', 'دامت الإمبراطورية العثمانية ستّة قرون.', 'ئیمپراتۆریەتی عوسمانی شەش سەدە خایاند.']),
    {
      ...w('taç', 'TAÇ', 'تاج', 'تاجی پاشایەتی',
        ['Kraliçenin başında altın bir taç vardı.', 'kra-li-çe-NİN ba-şın-DA al-TIN BİR TAÇ var-DI', 'كان على رأس الملكة تاج ذهبي.', 'تاجێکی زێڕین لەسەر سەری شاژنەکە بوو.']),
      note: b('ومنها «taç yaprağı» بتلة الزهرة، و«taç giymek» يُتوَّج.', '«taç giymek» = تاج لەسەرنان.'),
    },
  ]),
  ...pack('society', 'b2', 'noun', [
    {
      ...w('taht', 'TAHT', 'عرش', 'تەخت',
        ['Yeni sultan tahta çıktı.', 'ye-Nİ sul-TAN tah-TA çık-TI', 'اعتلى السلطان الجديد العرش.', 'سوڵتانە نوێیەکە سەرکەوتە سەر تەخت.']),
      note: b('«tahta çıkmak» يعتلي العرش، «tahttan inmek» يتنازل عنه.', '«tahta çıkmak»، «tahttan inmek».'),
    },
    {
      ...w('fetih', 'fe-TİH', 'فتح، استيلاء', 'فەتح',
        ['Fetih yıl dönümü her yıl kutlanır.', 'fe-TİH YIL dö-nü-MÜ HER YIL kut-la-NIR', 'يُحتفل بذكرى الفتح كلّ عام.', 'ساڵیادی فەتحەکە هەموو ساڵێک ئاهەنگی بۆ دەگێڕدرێت.']),
      note: b('تسقط الحركة عند الإضافة: «fethi»؛ ومنه اسم «Fatih».', 'لە زیادکردندا: «fethi».'),
    },
  ]),
  ...reviewKurdish([
    ...pack('society', 'b1', 'noun', [
      w('padişah', 'pa-di-ŞAH', 'السلطان العثماني', 'پادشا',
        ['Padişah sarayda yaşardı.', 'pa-di-ŞAH sa-ray-DA ya-şar-DI', 'كان السلطان يعيش في القصر.', 'پادشا لە کۆشکەکەدا دەژیا.']),
    ]),
    ...pack('society', 'b2', 'noun', [
      w('vezir', 've-ZİR', 'وزير في الدولة العثمانية', 'وەزیر',
        ['Vezir padişaha danışmanlık yapardı.', 've-ZİR pa-di-şa-HA da-nış-man-LIK ya-par-DI', 'كان الوزير يقدّم المشورة للسلطان.', 'وەزیر ڕاوێژکاریی بۆ پادشا دەکرد.']),
    ]),
    ...pack('society', 'c1', 'noun', [
      w('hanedan', 'ha-ne-DAN', 'أسرة حاكمة، سلالة', 'بنەماڵەی پاشایەتی',
        ['Hanedan üyeleri sarayın bahçesinde toplandı.', 'ha-ne-DAN ü-ye-le-Rİ sa-ra-YIN bah-çe-sin-DE top-lan-DI', 'اجتمع أفراد الأسرة الحاكمة في حديقة القصر.', 'ئەندامانی بنەماڵەی پاشایەتی لە باخچەی کۆشکەکەدا کۆبوونەوە.']),
      {
        ...w('ferman', 'fer-MAN', 'فرمان، مرسوم سلطاني', 'فەرمان',
          ['Ferman halka duyuruldu.', 'fer-MAN hal-KA du-yu-rul-DU', 'أُعلن الفرمان على الناس.', 'فەرمانەکە بە خەڵک ڕاگەیەنرا.']),
        note: b('ومجازياً لمن يأمر بلا نقاش: «ferman senin mi?».', 'مەجازی: «ferman senin mi?».'),
      },
      w('yeniçeri', 'ye-ni-çe-Rİ', 'الإنكشاري', 'یەنیچەری',
        ['Yeniçeriler Osmanlı ordusunun seçkin askerleriydi.', 'ye-ni-çe-ri-LER os-man-LI or-du-su-NUN seç-KİN as-ker-le-riy-Dİ', 'كان الإنكشاريون نخبة الجيش العثماني.', 'یەنیچەرییەکان سەربازە هەڵبژاردەکانی سوپای عوسمانی بوون.']),
    ]),
    ...pack('culture', 'c1', 'noun', [
      w('harem', 'ha-REM', 'الحرم، قسم النساء في القصر', 'حەرەم',
        ['Sarayın harem bölümü müze olarak açıldı.', 'sa-ra-YIN ha-REM bö-lü-MÜ mü-ZE o-la-RAK a-çıl-DI', 'فُتح قسم الحرم في القصر متحفاً.', 'بەشی حەرەمی کۆشکەکە وەک مۆزەخانە کرایەوە.']),
    ]),
  ], 'Ottoman institutions have no Sorani equivalent; borrowed forms are given'),
];

const ARMS_AND_WALLS: VocabItem[] = [
  ...pack('tools', 'a2', 'noun', [
    {
      ...w('ok', 'OK', 'سهم', 'تیر',
        ['Ok hedefin tam ortasına saplandı.', 'OK he-de-FİN TAM or-ta-sı-NA sap-lan-DI', 'انغرس السهم في منتصف الهدف تماماً.', 'تیرەکە ڕێک لە ناوەڕاستی ئامانجەکە چەقی.']),
      note: b('وهي علامة السهم في اللافتات: «ok işareti».', '«ok işareti» = هێمای تیر.'),
    },
  ]),
  ...pack('tools', 'b1', 'noun', [
    w('kılıç', 'kı-LIÇ', 'سيف', 'شمشێر',
      ['Müzede eski bir kılıç var.', 'mü-ze-DE es-Kİ BİR kı-LIÇ VAR', 'في المتحف سيف قديم.', 'لە مۆزەخانەکەدا شمشێرێکی کۆن هەیە.']),
    {
      ...w('yay', 'YAY', 'قوس الرماية', 'کەوان',
        ['Yayı gerip oku fırlattı.', 'ya-YI ge-RİP o-KU fır-lat-TI', 'شدّ القوس وأطلق السهم.', 'کەوانەکەی ڕاکێشا و تیرەکەی هاویشت.']),
      note: b('ولها معانٍ أخرى: الزنبرك، وبرج القوس في الأبراج.', 'واتای دیکە: سپرینگ، بورجی کەوان.'),
    },
  ]),
  ...pack('tools', 'b2', 'noun', [
    {
      ...w('kalkan', 'kal-KAN', 'درع، ترس', 'قەڵغان',
        ['Askerler kalkanlarıyla korundu.', 'as-ker-LER kal-kan-la-rıy-LA ko-run-DU', 'احتمى الجنود بدروعهم.', 'سەربازەکان بە قەڵغانەکانیان خۆیان پاراست.']),
      note: b('وهو اسم سمكة معروفة أيضاً: «kalkan balığı».', 'ناوی جۆرە ماسییەکیشە: «kalkan balığı».'),
    },
  ]),
  ...reviewKurdish([
    ...pack('places', 'b2', 'noun', [
      w('sur', 'SUR', 'سور المدينة', 'شوورا',
        ['Şehri çevreleyen surlar hâlâ ayakta.', 'şeh-Rİ çev-re-le-YEN sur-LAR hâ-LÂ a-yak-TA', 'أسوار المدينة ما زالت قائمة.', 'شوورای دەوری شارەکە هێشتا ماوە.']),
      w('kervansaray', 'ker-van-sa-RAY', 'خان القوافل', 'کاروانسەرا',
        ['Kervansaray şimdi otel olarak kullanılıyor.', 'ker-van-sa-RAY şim-Dİ o-TEL o-la-RAK kul-la-nı-lı-YOR', 'يُستعمل خان القوافل الآن فندقاً.', 'کاروانسەراکە ئێستا وەک هۆتێل بەکاردێت.']),
    ]),
    ...pack('travel', 'b2', 'noun', [
      w('kervan', 'ker-VAN', 'قافلة', 'کاروان',
        ['Kervanlar çölü develerle geçerdi.', 'ker-van-LAR çö-LÜ de-ve-ler-LE ge-çer-Dİ', 'كانت القوافل تعبر الصحراء بالجمال.', 'کاروانەکان بە وشتر بیابانیان دەبڕی.']),
    ]),
    ...pack('tools', 'b2', 'noun', [
      w('zırh', 'ZIRH', 'درع الجسد', 'زرێ',
        ['Şövalyenin zırhı çok ağırmış.', 'şö-val-ye-NİN zır-HI ÇOK a-ğır-MIŞ', 'يُقال إن درع الفارس كان ثقيلاً جداً.', 'دەڵێن زرێی ئەسپسوارەکە زۆر قورس بووە.']),
    ]),
    ...pack('tools', 'c1', 'noun', [
      w('mızrak', 'mız-RAK', 'رمح', 'ڕم',
        ['Duvarda eski bir mızrak asılı.', 'du-var-DA es-Kİ BİR mız-RAK a-sı-LI', 'على الجدار رمح قديم معلّق.', 'لەسەر دیوارەکە ڕمێکی کۆن هەڵواسراوە.']),
    ]),
    ...pack('places', 'c1', 'noun', [
      {
        ...w('medrese', 'med-re-SE', 'مدرسة دينية تقليدية', 'مەدرەسە',
          ['Cami avlusundaki medrese restore edildi.', 'ca-Mİ av-lu-sun-da-Kİ med-re-SE res-to-RE e-dil-Dİ', 'رُمّمت المدرسة الدينية في صحن الجامع.', 'مەدرەسەی حەوشەی مزگەوتەکە نۆژەن کرایەوە.']),
        note: b('مؤسّسة التعليم قبل المدارس الحديثة؛ وكثير منها متاحف اليوم.', 'دامەزراوەی خوێندن پێش قوتابخانەی نوێ.'),
      },
    ]),
  ], 'Sorani historical and military terms are borrowed and regionally variable'),
];

export const LEX_B24_OTTOMAN: VocabItem[] = [...RULERS, ...ARMS_AND_WALLS];
