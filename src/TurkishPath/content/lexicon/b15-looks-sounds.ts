import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 15 — describing how someone looks (`orta boylu`,
 * `gözlüklü`, `bıyıklı`, `bakımlı`), the sounds animals make (`havlamak`,
 * `miyavlamak`, `kişnemek`, `cıvıldamak`), and the everyday noises Turkish
 * names with its sound-words (`gıcırtı`, `tıkırtı`, `şırıltı`).
 */

const LOOKS: VocabItem[] = [
  ...pack('people', 'a2', 'adjective', [
    {
      ...w('orta boylu', 'or-TA boy-lu', 'متوسّط القامة', 'بەژن مامناوەند',
        ['Hırsız orta boylu, esmer bir adamdı.', 'hır-SIZ or-TA boy-LU es-MER BİR a-DAM-dı', 'كان اللصّ رجلاً أسمر متوسّط القامة.', 'دزەکە پیاوێکی گەنمڕەنگی بەژن مامناوەند بوو.']),
      note: b('بين «uzun boylu» طويل القامة و«kısa boylu» قصير القامة.', 'لە نێوان «uzun boylu» و «kısa boylu».'),
    },
    w('gözlüklü', 'göz-lük-LÜ', 'يلبس نظّارة', 'چاویلکەدار',
      ['Arkadaki gözlüklü çocuk benim kardeşim.', 'ar-ka-da-Kİ göz-lük-LÜ ço-CUK be-NİM kar-de-ŞİM', 'الولد صاحب النظّارة في الخلف هو أخي.', 'ئەو کوڕە چاویلکەدارەی لە دواوە براکەمە.']),
    {
      ...w('şirin', 'şi-RİN', 'لطيف، ظريف', 'جوانکیلە',
        ['Deniz kenarında şirin bir kasaba bulduk.', 'de-NİZ ke-na-rın-DA şi-RİN BİR ka-sa-BA bul-DUK', 'وجدنا بلدة لطيفة على شاطئ البحر.', 'شارۆچکەیەکی جوانکیلەمان لە کەناری دەریا دۆزییەوە.']),
      note: b('للأماكن الصغيرة والأطفال والحيوانات؛ أصلها الفارسي «شيرين» حلو.', 'بۆ شوێنی بچووک و منداڵ و ئاژەڵ.'),
    },
  ]),
  ...pack('people', 'b1', 'adjective', [
    w('bıyıklı', 'bı-yık-LI', 'ذو شارب', 'سمێڵدار',
      ['Bıyıklı adam bize yolu tarif etti.', 'bı-yık-LI a-DAM bi-ZE yo-LU ta-RİF et-Tİ', 'وصف لنا الرجل صاحب الشارب الطريق.', 'پیاوە سمێڵدارەکە ڕێگاکەی پێ نیشان داین.']),
    {
      ...w('çekici', 'çe-ki-Cİ', 'جذّاب', 'سەرنجڕاکێش',
        ['Bu teklif kulağa çok çekici geliyor.', 'BU tek-LİF ku-la-ĞA ÇOK çe-ki-Cİ ge-li-YOR', 'يبدو هذا العرض جذّاباً جداً.', 'ئەم پێشنیارە زۆر سەرنجڕاکێش دێتە بەرچاو.']),
      note: b('للأشخاص والأفكار معاً؛ ويأتي اسماً بمعنى «شاحنة سحب السيارات».', 'وەک ناو: ئۆتۆمبێلی ڕاکێشان.'),
    },
    {
      ...w('zevkli', 'zevk-Lİ', 'ذو ذوق؛ ممتع', 'بە سەلیقە؛ خۆش',
        ['Evini çok zevkli döşemiş.', 'e-vi-Nİ ÇOK zevk-Lİ dö-şe-MİŞ', 'أثّث بيته بذوق رفيع.', 'ماڵەکەی بە سەلیقەیەکی زۆرەوە ڕازاندووەتەوە.']),
      note: b('معنى آخر: «ممتع» — «zevkli bir iş» عمل ممتع.', 'واتای تر: خۆش — «zevkli bir iş».'),
    },
    w('kaslı', 'kas-LI', 'مفتول العضلات', 'ماسولکەدار',
      ['Spor salonundaki kaslı adam antrenörmüş.', 'SPOR sa-lo-nun-da-Kİ kas-LI a-DAM ant-re-NÖR-müş', 'تبيّن أن الرجل المفتول العضلات في النادي مدرّب.', 'دەرکەوت ئەو پیاوە ماسولکەدارەی هۆڵی وەرزش ڕاهێنەرە.']),
    {
      ...w('iri', 'i-Rİ', 'ضخم، كبير الحجم', 'زل',
        ['Bu yıl domatesler çok iri oldu.', 'BU YIL do-ma-tes-LER ÇOK i-Rİ ol-DU', 'جاءت حبّات الطماطم كبيرة جداً هذا العام.', 'ئەمساڵ تەماتەکان زۆر زل بوون.']),
      note: b('للجسم: «iri yarı bir adam» رجل ضخم الجثّة.', '«iri yarı» = زەبەلاح.'),
    },
  ]),
  ...pack('people', 'b2', 'adjective', [
    {
      ...w('bakımlı', 'ba-kım-LI', 'مُعتنى به، أنيق', 'ئاگالێکراو',
        ['Bahçeleri her zaman çok bakımlı.', 'bah-çe-le-Rİ HER za-MAN ÇOK ba-kım-LI', 'حديقتهم معتنى بها دائماً.', 'باخچەکەیان هەمیشە زۆر ئاگالێکراوە.']),
      note: b('للأشخاص والأماكن؛ وعكسه «bakımsız» مهمل.', 'پێچەوانەکەی «bakımsız»ە.'),
    },
  ]),
];

const ANIMAL_SOUNDS: VocabItem[] = [
  ...pack('animals', 'a2', 'verb', [
    w('havlamak', 'hav-la-MAK', 'ينبح', 'وەڕین',
      ['Kapı çalınınca köpek havlamaya başladı.', 'ka-PI ça-lı-nın-CA kö-PEK hav-la-ma-YA baş-la-DI', 'بدأ الكلب ينبح حين طُرق الباب.', 'کاتی لە دەرگا درا سەگەکە دەستی بە وەڕین کرد.']),
    w('miyavlamak', 'mi-yav-la-MAK', 'يموء', 'میاوکردن',
      ['Kedi acıktığı için miyavlıyor.', 'ke-Dİ a-cık-tı-ğı i-ÇİN mi-yav-lı-YOR', 'تموء القطة لأنها جائعة.', 'پشیلەکە میاو دەکات چونکە برسییەتی.']),
  ]),
  ...pack('animals', 'b1', 'verb', [
    {
      ...w('kükremek', 'kük-re-MEK', 'يزأر', 'نەڕاندن',
        ['Aslan kükreyince bütün hayvanlar kaçtı.', 'as-LAN kük-re-yin-CE bü-TÜN hay-van-LAR kaç-TI', 'حين زأر الأسد هربت كل الحيوانات.', 'کاتی شێرەکە نەڕاندی هەموو ئاژەڵەکان هەڵاتن.']),
      note: b('مجازياً للإنسان الغاضب: «patron kükredi».', 'مەجازی: بۆ مرۆڤی تووڕە.'),
    },
    {
      ...w('ötmek', 'öt-MEK', 'يغرّد؛ يصيح (الديك)', 'خوێندن (باڵندە)',
        ['Sabah horozlar ötmeye başladı.', 'sa-BAH ho-roz-LAR öt-me-YE baş-la-DI', 'بدأت الديكة تصيح في الصباح.', 'بەیانی کەڵەشێرەکان دەستیان بە خوێندن کرد.']),
      note: b('للطيور والديك؛ ويُقال أحياناً للصفّارة والهاتف.', 'بۆ باڵندە و کەڵەشێر.'),
    },
  ]),
  ...pack('animals', 'b2', 'verb', [
    w('vızıldamak', 'vı-zıl-da-MAK', 'يطنّ', 'وزەوز کردن',
      ['Kulağımın dibinde bir sivrisinek vızıldıyor.', 'ku-la-ğı-MIN di-bin-DE BİR siv-ri-si-NEK vı-zıl-dı-YOR', 'تطنّ بعوضة قرب أذني.', 'مێشوولەیەک لە نزیک گوێمەوە وزەوز دەکات.']),
    w('cıvıldamak', 'cı-vıl-da-MAK', 'يزقزق', 'جریوەکردن',
      ['Pencerenin önünde serçeler cıvıldıyor.', 'pen-ce-re-NİN ö-nün-DE ser-çe-LER cı-vıl-dı-YOR', 'تزقزق العصافير أمام النافذة.', 'چۆلەکەکان لەبەردەم پەنجەرەکە جریوە دەکەن.']),
    w('kişnemek', 'kiş-ne-MEK', 'يصهل', 'حیلاندن',
      ['At sahibini görünce kişnedi.', 'AT sa-hi-bi-Nİ gö-rün-CE kiş-ne-Dİ', 'صهل الحصان حين رأى صاحبه.', 'ئەسپەکە کاتی خاوەنەکەی بینی حیلاندی.']),
    w('melemek', 'me-le-MEK', 'يثغو', 'باعەکردن',
      ['Kuzular annelerini arayıp meliyordu.', 'ku-zu-LAR an-ne-le-ri-Nİ a-ra-YIP me-li-YOR-du', 'كانت الحملان تبحث عن أمهاتها وتثغو.', 'بەرخەکان بەدوای دایکەکانیاندا دەگەڕان و باعەیان دەکرد.']),
  ]),
];

const NOISES: VocabItem[] = [
  ...pack('technology', 'a2', 'noun', [
    w('zil sesi', 'ZİL se-si', 'نغمة الرنين', 'دەنگی زەنگ',
      ['Telefonumun zil sesini değiştirdim.', 'te-le-fo-nu-MUN ZİL se-si-Nİ de-ğiş-tir-DİM', 'غيّرت نغمة رنين هاتفي.', 'دەنگی زەنگی مۆبایلەکەم گۆڕی.']),
  ]),
  ...pack('nouns', 'b1', 'noun', [
    {
      ...w('çığlık', 'çığ-LIK', 'صرخة', 'قیژە',
        ['Karanlıkta bir çığlık duyduk.', 'ka-ran-lık-TA BİR çığ-LIK duy-DUK', 'سمعنا صرخة في الظلام.', 'لە تاریکیدا قیژەیەکمان بیست.']),
      note: b('«çığlık atmak» يصرخ.', '«çığlık atmak» = قیژاندن.'),
    },
    w('fısıltı', 'fı-sıl-TI', 'همسة', 'چرپە',
      ['Salonda fısıltılar başladı.', 'sa-lon-DA fı-sıl-tı-LAR baş-la-DI', 'بدأت الهمسات في القاعة.', 'چرپەچرپ لە هۆڵەکەدا دەستی پێکرد.']),
  ]),
  ...pack('nouns', 'b2', 'noun', [
    w('tıkırtı', 'tı-kır-TI', 'طقطقة', 'تەقەتەق',
      ['Gece mutfaktan bir tıkırtı geldi.', 'ge-CE mut-fak-TAN BİR tı-kır-TI gel-Dİ', 'جاءت طقطقة من المطبخ ليلاً.', 'شەو تەقەتەقێک لە چێشتخانەکەوە هات.']),
    {
      ...w('patırtı', 'pa-tır-TI', 'جلبة، وقع أقدام', 'تەپەتەپ',
        ['Üst kattan patırtı sesleri geliyor.', 'ÜST kat-TAN pa-tır-TI ses-le-Rİ ge-li-YOR', 'تصل أصوات جلبة من الطابق العلوي.', 'دەنگی تەپەتەپ لە نهۆمی سەرەوە دێت.']),
      note: b('ومنه «patırtı çıkarmak» يُحدث ضجّة.', '«patırtı çıkarmak» = هەرا نانەوە.'),
    },
  ]),
  ...pack('nouns', 'c1', 'noun', [
    w('şırıltı', 'şı-rıl-TI', 'خرير', 'خوڕە',
      ['Derenin şırıltısını dinleyerek uyudum.', 'de-re-NİN şı-rıl-tı-sı-NI din-le-ye-REK u-yu-DUM', 'نمت وأنا أستمع إلى خرير الجدول.', 'بە گوێگرتن لە خوڕەی چەمەکە نووستم.']),
  ]),
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('çınlamak', 'çın-la-MAK', 'يرنّ، يطنّ', 'زرنگانەوە',
        ['Patlamadan sonra kulaklarım çınladı.', 'pat-la-ma-DAN SON-ra ku-lak-la-RIM çın-la-DI', 'طنّت أذناي بعد الانفجار.', 'دوای تەقینەوەکە گوێیەکانم زرنگانەوە.']),
      note: b('مثل: «kulağım çınladı» أي أن أحداً يذكرني الآن.', 'پەند: «kulağım çınladı» = کەسێک باسی کردم.'),
    },
  ]),
];

const REVIEW: VocabItem[] = reviewKurdish([
  ...pack('people', 'b2', 'adjective', [
    w('çilli', 'çil-Lİ', 'منمّش الوجه', 'پەڵەدار (ڕوو)',
      ['Kızıl saçlı, çilli bir çocuktu.', 'kı-ZIL saç-LI çil-Lİ BİR ço-CUK-tu', 'كان طفلاً أحمر الشعر منمّش الوجه.', 'منداڵێکی قژسوور و ڕوو پەڵەدار بوو.']),
    {
      ...w('ufak tefek', 'u-FAK te-fek', 'ضئيل الجسم؛ أشياء صغيرة', 'بچکۆلانە؛ ورد و درشت',
        ['Ufak tefek bir kadın ama çok güçlü.', 'u-FAK te-FEK BİR ka-DIN A-ma ÇOK güç-LÜ', 'امرأة ضئيلة الجسم لكنها قوية جداً.', 'ئافرەتێکی بچکۆلانەیە بەڵام زۆر بەهێزە.']),
      note: b('معنى آخر: «أشياء صغيرة متفرّقة» — «ufak tefek işler» أعمال صغيرة.', 'واتای تر: کاری ورد و درشت.'),
    },
  ]),
  ...pack('animals', 'c1', 'verb', [
    {
      ...w('böğürmek', 'bö-ğür-MEK', 'يخور', 'بۆڕاندن',
        ['Ahırdaki inekler aç oldukları için böğürüyordu.', 'a-hır-da-Kİ i-nek-LER AÇ ol-duk-la-rı i-ÇİN bö-ğü-rü-YOR-du', 'كانت الأبقار في الإسطبل تخور لأنها جائعة.', 'مانگاکانی تەویلەکە دەیانبۆڕاند چونکە برسی بوون.']),
      note: b('للبقر؛ ويُقال للإنسان الذي يصرخ من الألم.', 'بۆ مانگا؛ هەروەها بۆ هاواری ئازار.'),
    },
    w('gıdaklamak', 'gı-dak-la-MAK', 'تقوقئ', 'قتقتکردن',
      ['Tavuk yumurtladıktan sonra gıdaklıyor.', 'ta-VUK yu-murt-la-dık-TAN SON-ra gı-dak-lı-YOR', 'تقوقئ الدجاجة بعد أن تبيض.', 'مریشکەکە دوای هێلکەکردن قتقت دەکات.']),
  ]),
  ...pack('nouns', 'b2', 'noun', [
    w('uğultu', 'u-ğul-TU', 'دويّ، هدير خافت', 'گڤە',
      ['Uzaktan otoyolun uğultusu geliyor.', 'u-zak-TAN o-to-yo-LUN u-ğul-tu-SU ge-li-YOR', 'يصل من بعيد هدير الطريق السريع.', 'لە دوورەوە گڤەی ڕێگا خێراکە دێت.']),
    w('gıcırtı', 'gı-cır-TI', 'صرير', 'قیڕە',
      ['Kapının gıcırtısı herkesi uyandırdı.', 'ka-pı-NIN gı-cır-tı-SI her-ke-Sİ u-yan-dır-DI', 'أيقظ صرير الباب الجميع.', 'قیڕەی دەرگاکە هەمووانی بەئاگا هێنا.']),
  ]),
  ...pack('verbs', 'b2', 'verb', [
    w('gıcırdamak', 'gı-cır-da-MAK', 'يصرّ', 'قیڕاندن',
      ['Eski merdivenler her adımda gıcırdıyor.', 'es-Kİ mer-di-ven-LER HER a-dım-DA gı-cır-dı-YOR', 'يصرّ الدرج القديم مع كل خطوة.', 'پلیکانە کۆنەکان بە هەر هەنگاوێک دەقیڕێنن.']),
  ]),
], 'sound-words and appearance terms are glossed; the idiomatic Sorani word may differ');

export const LEX_B15_LOOKS_SOUNDS: VocabItem[] = [...LOOKS, ...ANIMAL_SOUNDS, ...NOISES, ...REVIEW];
