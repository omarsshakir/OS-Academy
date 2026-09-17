import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 18 — how people spend free time: collecting, puzzles and
 * crafts (`koleksiyon`, `bulmaca`, `yapboz`, `örgü`, `nakış`, `çömlek`), and
 * the games of a Turkish kahvehane and family evening (`tavla`, `okey`,
 * `iskambil`, `zar`).
 */

const HOBBIES: VocabItem[] = [
  ...pack('sports', 'a2', 'noun', [
    w('hobi', 'ho-Bİ', 'هواية', 'خولیا',
      ['Boş zamanlarında hangi hobilerle ilgileniyorsun?', 'BOŞ za-man-la-rın-DA HAN-gi ho-bi-ler-LE il-gi-le-ni-YOR-sun', 'بأيّ هوايات تهتمّ في أوقات فراغك؟', 'لە کاتی بەتاڵیدا خولیات بە چییەوەیە؟']),
    {
      ...w('bulmaca', 'bul-ma-CA', 'لغز؛ الكلمات المتقاطعة', 'خاچەوشە',
        ['Dedem her sabah gazetedeki bulmacayı çözer.', 'de-DEM HER sa-BAH ga-ze-te-de-Kİ bul-ma-ca-YI çö-ZER', 'يحلّ جدّي كل صباح الكلمات المتقاطعة في الجريدة.', 'باپیرم هەموو بەیانییەک خاچەوشەی ناو ڕۆژنامەکە چارەسەر دەکات.']),
      note: b('«kare bulmaca» الكلمات المتقاطعة.', '«kare bulmaca» = خاچەوشە.'),
    },
    w('yapboz', 'YAP-boz', 'أحجية التركيب (بزل)', 'پەزڵ',
      ['Bin parçalık yapbozu bir haftada bitirdik.', 'BİN par-ça-LIK yap-bo-ZU BİR haf-ta-DA bi-tir-DİK', 'أنهينا أحجية الألف قطعة في أسبوع.', 'پەزڵی هەزار پارچەییمان لە هەفتەیەکدا تەواو کرد.']),
  ]),
  ...pack('sports', 'b1', 'noun', [
    {
      ...w('iskambil', 'is-kam-BİL', 'ورق اللعب', 'پاسوور',
        ['Akşamları ailecek iskambil oynarız.', 'ak-ŞAM-la-rı a-i-le-CEK is-kam-BİL oy-na-RIZ', 'نلعب الورق مع العائلة في المساء.', 'ئێواران لەگەڵ خێزان پاسوور یاری دەکەین.']),
      note: b('ويُقال «iskambil kâğıdı» ورقة اللعب.', '«iskambil kâğıdı» = کارتی پاسوور.'),
    },
    {
      ...w('zar', 'ZAR', 'نرد، زهر', 'زار',
        ['Sıra sende, zarı at.', 'sı-RA sen-DE za-RI AT', 'دورك، ارمِ النرد.', 'نۆرەی تۆیە، زارەکە فڕێ بدە.']),
      note: b('معنى آخر: «غشاء رقيق» — «kulak zarı» طبلة الأذن.', 'واتای تر: پەردە — «kulak zarı».'),
    },
  ]),
  ...pack('sports', 'b2', 'noun', [
    w('avcılık', 'av-cı-LIK', 'الصيد (هوايةً)', 'ڕاوکردن',
      ['Bu bölgede avcılık yasaklandı.', 'BU böl-ge-DE av-cı-LIK ya-sak-lan-DI', 'مُنع الصيد في هذه المنطقة.', 'ڕاوکردن لەم ناوچەیەدا قەدەغە کرا.']),
  ]),
  ...pack('arts', 'b1', 'noun', [
    {
      ...w('koleksiyon', 'ko-lek-si-YON', 'مجموعة مقتنيات', 'کۆکراوە',
        ['Babamın eski para koleksiyonu var.', 'ba-ba-MIN es-Kİ pa-RA ko-lek-si-yo-NU VAR', 'لدى أبي مجموعة من العملات القديمة.', 'باوکم کۆکراوەیەکی پارەی کۆنی هەیە.']),
      note: b('معنى آخر: «تشكيلة أزياء» — «yaz koleksiyonu» تشكيلة الصيف.', 'واتای تر: کۆمەڵەی جلوبەرگی وەرزێک.'),
    },
    {
      ...w('pul', 'PUL', 'طابع بريدي؛ حرشفة', 'پوول',
        ['Çocukken pul biriktirirdim.', 'ço-cuk-KEN PUL bi-rik-ti-rir-DİM', 'كنت أجمع الطوابع في طفولتي.', 'لە منداڵیدا پوولم کۆدەکردەوە.']),
      note: b('معنى آخر: «حرشفة السمك»؛ ومنه «pul biber» الفلفل المجروش.', 'واتای تر: پوولەکەی ماسی؛ «pul biber».'),
    },
    {
      ...w('örgü', 'ör-GÜ', 'حياكة؛ ضفيرة', 'چنین؛ کەزی',
        ['Anneannem kışın örgü örer.', 'an-ne-an-NEM KI-şın ör-GÜ ö-RER', 'تحيك جدّتي في الشتاء.', 'داپیرەم لە زستاندا چنین دەکات.']),
      note: b('معنى آخر: «ضفيرة الشعر» — «saç örgüsü».', 'واتای تر: کەزی — «saç örgüsü».'),
    },
    {
      ...w('seramik', 'se-ra-MİK', 'خزف، سيراميك', 'سیرامیک',
        ['Mutfağın zeminine seramik döşedik.', 'mut-fa-ĞIN ze-mi-ni-NE se-ra-MİK dö-şe-DİK', 'بلّطنا أرضية المطبخ بالسيراميك.', 'سیرامیکمان بۆ زەوی چێشتخانەکە ڕاخست.']),
      note: b('فنّاً وهواية أيضاً: «seramik kursu» دورة خزف.', '«seramik kursu» = خولی سیرامیک.'),
    },
    w('fotoğrafçılık', 'fo-toğ-raf-çı-LIK', 'التصوير الفوتوغرافي', 'وێنەگری',
      ['Emekli olunca fotoğrafçılığa başladı.', 'e-mek-Lİ o-lun-CA fo-toğ-raf-çı-lı-ĞA baş-la-DI', 'بدأ التصوير الفوتوغرافي حين تقاعد.', 'کاتی خانەنشین بوو دەستی بە وێنەگری کرد.']),
    w('el sanatları', 'EL sa-nat-la-rı', 'الحِرف اليدوية', 'پیشەسازیی دەستی',
      ['Kadınlar el sanatları kursunda halı dokumayı öğreniyor.', 'ka-dın-LAR EL sa-nat-la-RI kur-sun-DA ha-LI do-ku-ma-YI öğ-re-ni-YOR', 'تتعلّم النساء نسج السجّاد في دورة الحِرف اليدوية.', 'ئافرەتان لە خولی پیشەسازیی دەستیدا ڕایەخ چنین فێر دەبن.']),
  ]),
  ...pack('arts', 'b2', 'noun', [
    w('nakış', 'na-KIŞ', 'تطريز', 'نەخش',
      ['Masa örtüsündeki nakışları annem işledi.', 'ma-SA ör-tü-sün-de-Kİ na-kış-la-RI an-NEM iş-le-Dİ', 'طرّزت أمي النقوش على مفرش الطاولة.', 'دایکم نەخشەکانی سەر ڕووپۆشی مێزەکەی چنی.']),
    {
      ...w('çömlek', 'çöm-LEK', 'جرّة فخّارية', 'گۆزەی گڵ',
        ['Avanos, çömlekleriyle ünlü bir kasabadır.', 'A-va-nos çöm-lek-le-riy-LE ün-LÜ BİR ka-sa-BA-dır', 'أفانوس بلدة مشهورة بجرارها الفخّارية.', 'ئاڤانۆس شارۆچکەیەکە بە گۆزە گڵینەکانی ناودارە.']),
      note: b('ومنه «çömlekçi» الفخّاري؛ و«çömlek kebabı» كباب الفخّار.', '«çömlekçi» = گۆزەکەر.'),
    },
  ]),
  ...pack('nature', 'b2', 'noun', [
    w('bahçecilik', 'bah-çe-ci-LİK', 'البستنة', 'باخەوانی',
      ['Balkonda domates yetiştirerek bahçeciliğe başladım.', 'bal-kon-DA do-ma-TES ye-tiş-ti-re-REK bah-çe-ci-li-ĞE baş-la-DIM', 'بدأت البستنة بزراعة الطماطم على الشرفة.', 'بە ڕواندنی تەماتە لە بالکۆنەکەدا دەستم بە باخەوانی کرد.']),
  ]),
  ...pack('finance', 'b1', 'noun', [
    {
      ...w('piyango', 'pi-YAN-go', 'يانصيب', 'لۆتەری',
        ['Yılbaşında piyango bileti aldım.', 'yıl-ba-şın-DA pi-YAN-go bi-le-Tİ al-DIM', 'اشتريت ورقة يانصيب في رأس السنة.', 'لە سەری ساڵدا بلیتی لۆتەریم کڕی.']),
      note: b('«piyango vurmak» يربح اليانصيب؛ ومجازياً: يُصادفه حظّ كبير.', '«piyango vurmak» = براوەی لۆتەری بوون.'),
    },
  ]),
];

const TURKISH_GAMES: VocabItem[] = [
  ...pack('culture', 'a2', 'noun', [
    {
      ...w('tavla', 'TAV-la', 'طاولة الزهر', 'تەختەنەرد',
        ['Kahvehanede yaşlılar tavla oynuyordu.', 'kah-ve-ha-ne-DE yaş-lı-LAR TAV-la oy-nu-YOR-du', 'كان كبار السن يلعبون طاولة الزهر في المقهى.', 'بەساڵاچووان لە قاوەخانەکەدا تەختەنەردیان دەکرد.']),
      note: b('لعبة شعبية جداً في تركيا، تُلعب في المقاهي والبيوت.', 'یارییەکی زۆر باوە لە تورکیا.'),
    },
  ]),
  ...reviewKurdish(pack('culture', 'b1', 'noun', [
    {
      ...w('okey', 'O-key', 'أوكي (لعبة أحجار شعبية)', 'ئۆکەی',
        ['Hafta sonu arkadaşlarla okey oynadık.', 'haf-TA so-NU ar-ka-daş-lar-LA O-key oy-na-DIK', 'لعبنا الأوكي مع الأصدقاء في عطلة نهاية الأسبوع.', 'کۆتایی هەفتە لەگەڵ هاوڕێکان ئۆکەیمان یاری کرد.']),
      note: b('لعبة تركية بأحجار مرقّمة يلعبها أربعة أشخاص، قريبة من «الرومي».', 'یارییەکی تورکییە بە بەردی ژمارەدار کە چوار کەس یاری دەکەن.'),
    },
  ]), 'name of a Turkish game with no Sorani equivalent; transliterated'),
];

export const LEX_B18_HOBBIES_GAMES: VocabItem[] = [...HOBBIES, ...TURKISH_GAMES];
