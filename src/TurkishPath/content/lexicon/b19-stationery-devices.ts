import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 19 — the pencil case and the desk drawer (`tükenmez kalem`,
 * `fosforlu kalem`, `ataş`, `zımba`, `pergel`, `ajanda`) and the small
 * devices of a home office (`yazıcı`, `modem`, `pil`, `uzatma kablosu`,
 * `hafıza kartı`).
 */

const STATIONERY: VocabItem[] = [
  ...pack('school', 'a2', 'noun', [
    w('hesap makinesi', 'he-SAP ma-ki-ne-si', 'آلة حاسبة', 'ژمێرەر',
      ['Sınavda hesap makinesi kullanmak yasak.', 'sı-nav-DA he-SAP ma-ki-ne-Sİ kul-lan-MAK ya-SAK', 'استعمال الآلة الحاسبة ممنوع في الامتحان.', 'بەکارهێنانی ژمێرەر لە تاقیکردنەوەدا قەدەغەیە.']),
    w('not defteri', 'NOT def-te-ri', 'دفتر ملاحظات', 'دەفتەری تێبینی',
      ['Yeni kelimeleri not defterime yazıyorum.', 'ye-Nİ ke-li-me-le-Rİ NOT def-te-ri-ME ya-zı-YO-rum', 'أكتب الكلمات الجديدة في دفتر ملاحظاتي.', 'وشە نوێیەکان لە دەفتەری تێبینییەکەمدا دەنووسم.']),
    w('tebeşir', 'te-be-ŞİR', 'طبشور', 'تەباشیر',
      ['Öğretmen tahtaya tebeşirle bir harita çizdi.', 'öğ-ret-MEN tah-ta-YA te-be-şir-LE BİR ha-ri-TA çiz-Dİ', 'رسم المعلّم خريطة على السبورة بالطبشور.', 'مامۆستاکە بە تەباشیر نەخشەیەکی لەسەر تەختەکە کێشا.']),
    w('keçeli kalem', 'ke-çe-Lİ ka-lem', 'قلم لبّاد (فلوماستر)', 'پێنووسی فلۆماستەر',
      ['Çocuklar keçeli kalemlerle resim yaptı.', 'ço-cuk-LAR ke-çe-Lİ ka-lem-ler-LE re-SİM yap-TI', 'رسم الأطفال بأقلام اللبّاد.', 'منداڵەکان بە پێنووسی فلۆماستەر وێنەیان کێشا.']),
    {
      ...w('tükenmez kalem', 'tü-ken-MEZ ka-lem', 'قلم حبر جاف', 'پێنووسی جاف',
        ['Tükenmez kalemim bitti, bir tane verir misin?', 'tü-ken-MEZ ka-le-MİM bit-Tİ BİR TA-ne ve-RİR mi-sin', 'نفد حبر قلمي، هل تعطيني واحداً؟', 'پێنووسە جافەکەم تەواو بوو، یەکێکم دەدەیتێ؟']),
      note: b('حرفياً «القلم الذي لا ينفد»؛ ويُختصر في الكلام إلى «tükenmez».', 'بە واتای «پێنووسی تەواونەبوو».'),
    },
  ]),
  ...pack('work', 'a2', 'noun', [
    {
      ...w('zarf', 'ZARF', 'ظرف', 'زەرف',
        ['Mektubu zarfa koyup postaladım.', 'mek-tu-BU zar-FA ko-YUP pos-ta-la-DIM', 'وضعت الرسالة في الظرف وأرسلتها بالبريد.', 'نامەکەم خستە ناو زەرفەکە و ناردم.']),
      note: b('في القواعد: «zarf» الظرف (adverb)، كما في العربية.', 'لە ڕێزماندا: ئاوەڵکار.'),
    },
  ]),
  ...pack('school', 'b1', 'noun', [
    w('ataş', 'a-TAŞ', 'مشبك ورق', 'گیرەی کاغەز',
      ['Faturaları bir ataşla tutturdum.', 'fa-tu-ra-la-RI BİR a-taş-LA tut-tur-DUM', 'ثبّتُّ الفواتير بمشبك ورق.', 'پسوولەکانم بە گیرەیەکی کاغەز پێکەوە بەست.']),
    w('pergel', 'per-GEL', 'فرجار', 'پەرگار',
      ['Geometri dersinde pergelle daire çizdik.', 'ge-o-met-Rİ der-sin-DE per-gel-LE da-i-RE çiz-DİK', 'رسمنا دائرة بالفرجار في درس الهندسة.', 'لە وانەی ئەندازەدا بە پەرگار بازنەمان کێشا.']),
    w('fosforlu kalem', 'fos-for-LU ka-lem', 'قلم تحديد فوسفوري', 'پێنووسی دیاریکەر',
      ['Önemli cümlelerin altını fosforlu kalemle çizdim.', 'ö-nem-Lİ cüm-le-le-RİN al-tı-NI fos-for-LU ka-lem-LE çiz-DİM', 'حدّدت الجمل المهمّة بقلم التحديد.', 'ڕستە گرنگەکانم بە پێنووسی دیاریکەر هێڵ بەژێرداکرد.']),
    {
      ...w('dolma kalem', 'dol-MA ka-lem', 'قلم حبر سائل', 'پێنووسی مەرەکەب',
        ['Dedem mektuplarını dolma kalemle yazardı.', 'de-DEM mek-tup-la-rı-NI dol-MA ka-lem-LE ya-zar-DI', 'كان جدّي يكتب رسائله بقلم الحبر.', 'باپیرم نامەکانی بە پێنووسی مەرەکەب دەنووسی.']),
      note: b('لا علاقة له بـ«dolma» المحشي، بل من «dolmak» يمتلئ، لأنه يُملأ بالحبر.', 'پەیوەندی بە «dolma»ی خواردنەوە نییە.'),
    },
  ]),
  ...pack('work', 'b1', 'noun', [
    w('ajanda', 'a-JAN-da', 'مفكّرة مواعيد', 'دەفتەری ژوان',
      ['Toplantı tarihini ajandama not ettim.', 'top-lan-TI ta-ri-hi-Nİ a-JAN-da-ma NOT et-TİM', 'دوّنت موعد الاجتماع في مفكّرتي.', 'ڕێکەوتی کۆبوونەوەکەم لە دەفتەری ژوانەکەمدا نووسی.']),
  ]),
  ...reviewKurdish(pack('school', 'b1', 'noun', [
    w('zımba', 'zım-BA', 'دبّاسة', 'دەرزیلێدەر',
      ['Sayfaları zımbayla birleştirdim.', 'say-fa-la-RI zım-bay-LA bir-leş-tir-DİM', 'ثبّتُّ الصفحات معاً بالدبّاسة.', 'لاپەڕەکانم بە دەرزیلێدەر پێکەوە لکاند.']),
  ]), 'Sorani word for "stapler" varies by region'),
];

const DEVICES: VocabItem[] = [
  ...pack('technology', 'a2', 'noun', [
    w('yazıcı', 'ya-zı-CI', 'طابعة', 'پرینتەر',
      ['Yazıcıda kâğıt sıkıştı.', 'ya-zı-cı-DA kâ-ĞIT sı-kış-TI', 'علقت الورقة في الطابعة.', 'کاغەزەکە لە پرینتەرەکەدا گیرا.']),
    {
      ...w('pil', 'PİL', 'بطارية صغيرة', 'پاتری',
        ['Kumandanın pili bitmiş.', 'ku-man-da-NIN pi-Lİ bit-MİŞ', 'نفدت بطارية جهاز التحكّم.', 'پاترییەکەی ڕیمۆتەکە تەواو بووە.']),
      note: b('للهاتف يُقال «şarj» أو «batarya»: «telefonumun şarjı bitti».', 'بۆ مۆبایل: «şarj».'),
    },
    {
      ...w('uzaktan kumanda', 'u-zak-TAN ku-man-da', 'جهاز التحكّم عن بُعد', 'ڕیمۆت',
        ['Uzaktan kumanda yine kanepenin altına düşmüş.', 'u-zak-TAN ku-man-DA yi-NE ka-ne-pe-NİN al-tı-NA düş-MÜŞ', 'سقط جهاز التحكّم مرة أخرى تحت الكنبة.', 'ڕیمۆتەکە دیسان کەوتووەتە ژێر قەنەفەکە.']),
      note: b('يُختصر في الكلام إلى «kumanda».', 'بە کورتی: «kumanda».'),
    },
    w('akıllı saat', 'a-kıl-LI sa-at', 'ساعة ذكية', 'کاتژمێری زیرەک',
      ['Akıllı saatim her gün kaç adım attığımı sayıyor.', 'a-kıl-LI sa-a-TİM HER GÜN KAÇ a-DIM at-tı-ğı-MI sa-yı-YOR', 'تحسب ساعتي الذكية عدد الخطوات التي أمشيها يومياً.', 'کاتژمێرە زیرەکەکەم ڕۆژانە هەنگاوەکانم دەژمێرێت.']),
  ]),
  ...pack('technology', 'b1', 'noun', [
    w('modem', 'mo-DEM', 'مودم', 'مۆدێم',
      ['İnternet gidince modemi yeniden başlattım.', 'in-ter-NET gi-din-CE mo-de-Mİ ye-ni-DEN baş-lat-TIM', 'أعدت تشغيل المودم حين انقطع الإنترنت.', 'کاتی ئینتەرنێت بڕا مۆدێمەکەم دووبارە هەڵکردەوە.']),
    w('uzatma kablosu', 'u-zat-MA kab-lo-su', 'سلك تمديد', 'وایەری درێژکەرەوە',
      ['Priz uzakta, uzatma kablosu lazım.', 'PRİZ u-zak-TA u-zat-MA kab-lo-SU la-ZIM', 'المقبس بعيد، نحتاج سلك تمديد.', 'پریزەکە دوورە، وایەری درێژکەرەوە پێویستە.']),
    w('adaptör', 'a-dap-TÖR', 'محوّل كهربائي', 'ئەداپتەر',
      ['Avrupa’ya giderken priz adaptörü almayı unutma.', 'av-RU-pa-ya gi-der-KEN PRİZ a-dap-tö-RÜ al-ma-YI u-NUT-ma', 'لا تنسَ أخذ محوّل المقابس حين تسافر إلى أوروبا.', 'کاتی دەچیتە ئەوروپا بیرت نەچێت ئەداپتەری پریز بەرێت.']),
    w('hafıza kartı', 'ha-fı-ZA kar-tı', 'بطاقة ذاكرة', 'کارتی بیرگە',
      ['Fotoğrafları hafıza kartına kaydettim.', 'fo-toğ-raf-la-RI ha-fı-ZA kar-tı-NA kay-det-TİM', 'حفظت الصور على بطاقة الذاكرة.', 'وێنەکانم لەسەر کارتی بیرگەکە پاشەکەوت کرد.']),
  ]),
];

export const LEX_B19_STATIONERY_DEVICES: VocabItem[] = [...STATIONERY, ...DEVICES];
