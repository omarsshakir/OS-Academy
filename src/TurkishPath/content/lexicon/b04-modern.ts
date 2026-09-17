import type { VocabItem } from '@/TurkishPath/types/content';
import { b, needsReview, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 04 — the modern world: science and computing, the environment,
 * mental health, and the media that reports on all three.
 *
 * Many of these are compounds Turkish built deliberately to avoid English
 * loans (`çevrimiçi` for "online", `bilgisayar korsanı` for "hacker"), and the
 * notes say which form a student will actually hear. Sorani terminology in
 * computing and psychology is recent and unsettled, so the uncertain terms are
 * flagged rather than presented as standard.
 */
const KU_TECH = needsReview('Recent Sorani technical term; usage not settled — needs a native reader.');

const SCIENCE: VocabItem[] = [
  ...pack('science', 'b1', 'noun', [
    w('bilim', 'bi-LİM', 'علم', 'زانست',
      ['Bilim hayatımızı kolaylaştırıyor.', 'bi-LİM ha-ya-tı-mı-ZI ko-lay-laş-tı-rı-YOR', 'العلم يسهّل حياتنا.', 'زانست ژیانمان ئاسان دەکات.']),
  ]),
  ...pack('science', 'b2', 'noun', [
    w('bilim insanı', 'bi-LİM in-sa-nı', 'عالِم', 'زانا',
      ['Bilim insanları yeni bir tür keşfetti.', 'bi-LİM in-san-la-RI ye-Nİ BİR TÜR keş-fet-Tİ', 'اكتشف العلماء نوعاً جديداً.', 'زانایان جۆرێکی نوێیان دۆزییەوە.']),
  ]),
  ...pack('technology', 'b1', 'noun', [
    w('robot', 'ro-BOT', 'روبوت', 'ڕۆبۆت',
      ['Fabrikada robotlar çalışıyor.', 'fab-ri-ka-DA ro-bot-LAR ça-lı-şı-YOR', 'تعمل الروبوتات في المصنع.', 'ڕۆبۆتەکان لە کارگەکەدا کار دەکەن.']),
  ]),
  ...pack('technology', 'b2', 'noun', [
    {
      ...w('donanım', 'do-na-NIM', 'عتاد الحاسوب', 'ڕەقەکاڵا',
        ['Bilgisayarın donanımı eski ama yazılımı güncel.', 'bil-gi-sa-ya-RIN do-na-nı-MI es-Kİ A-ma ya-zı-lı-MI gün-CEL', 'عتاد الحاسوب قديم لكن برمجياته حديثة.', 'ڕەقەکاڵای کۆمپیوتەرەکە کۆنە بەڵام نەرمەکاڵاکەی نوێیە.']),
      review: KU_TECH,
    },
  ]),
  ...pack('internet', 'b2', 'noun', [
    {
      ...w('siber güvenlik', 'si-BER gü-ven-lik', 'الأمن السيبراني', 'ئاسایشی ئەلیکترۆنی',
        ['Şirketler siber güvenliğe çok para harcıyor.', 'şir-ket-LER si-BER gü-ven-li-ĞE ÇOK pa-RA har-cı-YOR', 'تنفق الشركات أموالاً كثيرة على الأمن السيبراني.', 'کۆمپانیاکان پارەیەکی زۆر بۆ ئاسایشی ئەلیکترۆنی خەرج دەکەن.']),
      review: KU_TECH,
    },
    {
      ...w('bilgisayar korsanı', 'bil-gi-sa-YAR kor-sa-nı', 'مخترق، قرصان حاسوب', 'هاکەر',
        ['Bilgisayar korsanları bankanın sistemine girdi.', 'bil-gi-sa-YAR kor-san-la-RI ban-ka-NIN sis-te-mi-NE gir-Dİ', 'اخترق القراصنة نظام البنك.', 'هاکەرەکان چوونە ناو سیستەمی بانکەکە.']),
      note: b('حرفياً «قرصان الحاسوب»؛ وفي الكلام اليومي يُقال «hacker».', 'لە قسەی ڕۆژانەدا «hacker».'),
    },
  ]),
  ...pack('internet', 'b2', 'adjective', [
    {
      ...w('çevrimiçi', 'çev-rim-i-Çİ', 'متّصل بالإنترنت', 'ئۆنلاین',
        ['Toplantıya çevrimiçi katılacağım.', 'top-lan-tı-YA çev-rim-i-Çİ ka-tı-la-ca-ĞIM', 'سأشارك في الاجتماع عبر الإنترنت.', 'بە ئۆنلاین بەشداری کۆبوونەوەکە دەکەم.']),
      opposite: ['çevrimdışı'],
      note: b('الكلمة التركية المقترحة بدل «online»، والكلمة الإنجليزية شائعة أيضاً.', 'بەرامبەری تورکی «online»ە.'),
    },
    {
      ...w('çevrimdışı', 'çev-rim-dı-ŞI', 'غير متّصل', 'ئۆفلاین',
        ['Uygulama çevrimdışı da çalışıyor.', 'uy-gu-la-MA çev-rim-dı-ŞI DA ça-lı-şı-YOR', 'يعمل التطبيق دون اتّصال أيضاً.', 'بەرنامەکە بە ئۆفلاینیش کار دەکات.']),
      opposite: ['çevrimiçi'],
    },
    w('dijital', 'di-ji-TAL', 'رقمي', 'دیجیتاڵ',
      ['Fotoğrafları dijital ortamda saklıyorum.', 'fo-toğ-raf-la-RI di-ji-TAL or-tam-DA sak-lı-YO-rum', 'أحفظ الصور في شكل رقمي.', 'وێنەکان بە شێوەی دیجیتاڵ هەڵدەگرم.']),
    {
      ...w('sanal', 'sa-NAL', 'افتراضي', 'مەجازی',
        ['Sanal ortamda tanıştılar.', 'sa-NAL or-tam-DA ta-nış-tı-LAR', 'تعارفوا في العالم الافتراضي.', 'لە جیهانی مەجازیدا یەکتریان ناسی.']),
      collocations: ['sanal gerçeklik', 'sanal ortam'],
    },
  ]),
];

const ENVIRONMENT: VocabItem[] = [
  ...pack('environment', 'b2', 'noun', [
    w('çevre kirliliği', 'çev-RE kir-li-li-ği', 'تلوّث البيئة', 'پیسبوونی ژینگە',
      ['Çevre kirliliği hepimizin sorunu.', 'çev-RE kir-li-li-Ğİ he-pi-mi-ZİN so-ru-NU', 'تلوّث البيئة مشكلتنا جميعاً.', 'پیسبوونی ژینگە کێشەی هەمووانە.']),
    w('hava kirliliği', 'ha-VA kir-li-li-ği', 'تلوّث الهواء', 'پیسبوونی هەوا',
      ['Kışın şehirde hava kirliliği artıyor.', 'kı-ŞIN şe-hir-DE ha-VA kir-li-li-Ğİ ar-tı-YOR', 'يزداد تلوّث الهواء في المدينة شتاءً.', 'زستان پیسبوونی هەوا لە شارەکەدا زیاد دەکات.']),
    {
      ...w('sera gazı', 'se-RA ga-zı', 'غاز الدفيئة', 'گازی گەرمخانەیی',
        ['Fabrikalar çok sera gazı salıyor.', 'fab-ri-ka-LAR ÇOK se-RA ga-ZI sa-lı-YOR', 'تُطلق المصانع كثيراً من غازات الدفيئة.', 'کارگەکان گازی گەرمخانەیی زۆر بڵاو دەکەنەوە.']),
      review: KU_TECH,
    },
    w('yenilenebilir enerji', 'ye-ni-le-ne-bi-LİR e-ner-ji', 'طاقة متجدّدة', 'وزەی نوێبووەوە',
      ['Ülke yenilenebilir enerjiye yatırım yapıyor.', 'ül-KE ye-ni-le-ne-bi-LİR e-ner-ji-YE ya-tı-RIM ya-pı-YOR', 'يستثمر البلد في الطاقة المتجدّدة.', 'وڵاتەکە لە وزەی نوێبووەوەدا وەبەرهێنان دەکات.']),
    w('doğal afet', 'do-ĞAL a-fet', 'كارثة طبيعية', 'کارەساتی سروشتی',
      ['Deprem en tehlikeli doğal afettir.', 'dep-REM EN teh-li-ke-Lİ do-ĞAL a-fet-TİR', 'الزلزال أخطر الكوارث الطبيعية.', 'بوومەلەرزە مەترسیدارترین کارەساتی سروشتییە.']),
  ]),
  ...pack('environment', 'c1', 'noun', [
    w('fosil yakıt', 'fo-SİL ya-kıt', 'وقود أحفوري', 'سووتەمەنی فۆسیلی',
      ['Fosil yakıtlar iklimi değiştiriyor.', 'fo-SİL ya-kıt-LAR ik-li-Mİ de-ğiş-ti-ri-YOR', 'الوقود الأحفوري يغيّر المناخ.', 'سووتەمەنی فۆسیلی کەشوهەوا دەگۆڕێت.']),
  ]),
  ...pack('environment', 'b2', 'verb', [
    w('geri dönüştürmek', 'ge-Rİ dö-nüş-tür-mek', 'يعيد التدوير', 'دووبارە بەکارهێنانەوە',
      ['Plastik şişeleri geri dönüştürüyoruz.', 'plas-TİK şi-şe-le-Rİ ge-Rİ dö-nüş-tü-rü-YO-ruz', 'نعيد تدوير القوارير البلاستيكية.', 'بوتڵە پلاستیکییەکان دووبارە بەکاردەهێنینەوە.']),
  ]),
  ...pack('environment', 'c1', 'verb', [
    {
      ...w('nesli tükenmek', 'nes-Lİ tü-ken-mek', 'ينقرض', 'لەناوچوون (ڕەچەڵەک)',
        ['Bu kuş türünün nesli tükenmek üzere.', 'BU KUŞ tü-rü-NÜN nes-Lİ tü-ken-MEK ü-ze-RE', 'هذا النوع من الطيور على وشك الانقراض.', 'ئەم جۆرە باڵندەیە لە مەترسی لەناوچووندایە.']),
      note: b('حرفياً «نفد نسله»؛ و«nesli tükenmiş hayvanlar» الحيوانات المنقرضة.', '«nesli tükenmiş» = لەناوچوو.'),
    },
  ]),
];

const MIND: VocabItem[] = [
  ...pack('health', 'b2', 'noun', [
    w('ruh sağlığı', 'RUH sağ-lı-ğı', 'الصحّة النفسية', 'تەندروستی دەروونی',
      ['Spor ruh sağlığı için de faydalı.', 'SPOR RUH sağ-lı-ğı i-ÇİN DE fay-da-LI', 'الرياضة مفيدة للصحّة النفسية أيضاً.', 'وەرزش بۆ تەندروستی دەروونیش بەسوودە.']),
    w('psikolog', 'psi-ko-LOG', 'أخصائي نفسي', 'دەروونناس',
      ['Bir psikologla konuşmak ona iyi geldi.', 'BİR psi-ko-log-LA ko-nuş-MAK o-NA i-Yİ gel-Dİ', 'أفاده الحديث مع أخصائي نفسي.', 'قسەکردن لەگەڵ دەروونناسێک سوودی پێ گەیاند.']),
  ]),
  ...pack('health', 'c1', 'noun', [
    {
      ...w('tükenmişlik', 'tü-ken-miş-LİK', 'الإنهاك النفسي', 'ماندووبوونی تەواوی دەروونی',
        ['Aşırı çalışmak tükenmişliğe yol açar.', 'a-şı-RI ça-lış-MAK tü-ken-miş-li-ĞE YOL a-ÇAR', 'العمل المفرط يؤدّي إلى الإنهاك.', 'کارکردنی زۆر دەبێتە هۆی ماندووبوونی تەواو.']),
      review: KU_TECH,
    },
    w('travma', 'trav-MA', 'صدمة نفسية', 'ترۆما',
      ['Savaş çocuklarda derin travmalar bıraktı.', 'sa-VAŞ ço-cuk-lar-DA de-RİN trav-ma-LAR bı-rak-TI', 'تركت الحرب صدمات عميقة لدى الأطفال.', 'جەنگ ترۆمای قووڵی لە منداڵاندا جێهێشت.']),
  ]),
  ...pack('personality', 'b2', 'noun', [
    w('özgüven', 'ÖZ-gü-ven', 'الثقة بالنفس', 'متمانە بەخۆبوون',
      ['Sınavdan sonra özgüveni arttı.', 'sı-nav-DAN son-RA ÖZ-gü-ve-ni art-TI', 'ازدادت ثقته بنفسه بعد الامتحان.', 'دوای تاقیکردنەوەکە متمانەی بەخۆی زیادی کرد.']),
    {
      ...w('empati', 'em-pa-Tİ', 'التعاطف', 'هاوسۆزی',
        ['Başkalarıyla empati kurmayı öğrenmeliyiz.', 'baş-ka-la-rıy-LA em-pa-Tİ kur-ma-YI öğ-ren-me-Lİ-yiz', 'يجب أن نتعلّم التعاطف مع الآخرين.', 'دەبێت فێری هاوسۆزی لەگەڵ کەسانی تر ببین.']),
      collocations: ['empati kurmak'],
    },
  ]),
  ...pack('nouns', 'b2', 'noun', [
    w('davranış', 'dav-ra-NIŞ', 'سلوك', 'ڕەفتار',
      ['Çocuğun davranışları değişti.', 'ço-cu-ĞUN dav-ra-nış-la-RI de-ğiş-Tİ', 'تغيّر سلوك الطفل.', 'ڕەفتارەکانی منداڵەکە گۆڕان.']),
  ]),
];

const MEDIA: VocabItem[] = [
  ...pack('media', 'b2', 'noun', [
    w('medya', 'MED-ya', 'وسائل الإعلام', 'میدیا',
      ['Medya bu olayı çok abarttı.', 'MED-ya BU o-la-YI ÇOK a-bart-TI', 'بالغت وسائل الإعلام كثيراً في هذه الحادثة.', 'میدیا ئەم ڕووداوەی زۆر گەورە کرد.']),
    w('haber ajansı', 'ha-BER a-jan-sı', 'وكالة أنباء', 'ئاژانسی هەواڵ',
      ['Haber ajansları olayı hemen duyurdu.', 'ha-BER a-jans-la-RI o-la-YI he-MEN du-yur-DU', 'أعلنت وكالات الأنباء الحادثة فوراً.', 'ئاژانسەکانی هەواڵ یەکسەر ڕووداوەکەیان بڵاو کردەوە.']),
    w('köşe yazarı', 'kö-ŞE ya-za-rı', 'كاتب عمود صحفي', 'ستوننووس',
      ['Köşe yazarı hükümeti eleştirdi.', 'kö-ŞE ya-za-RI hü-kü-me-Tİ e-leş-tir-Dİ', 'انتقد كاتب العمود الحكومة.', 'ستوننووسەکە ڕەخنەی لە حکوومەت گرت.']),
    w('editör', 'e-di-TÖR', 'محرّر', 'ئێدیتۆر',
      ['Editör yazımda birkaç düzeltme yaptı.', 'e-di-TÖR ya-zım-DA bir-KAÇ dü-zelt-ME yap-TI', 'أجرى المحرّر بعض التصحيحات في مقالي.', 'ئێدیتۆرەکە چەند ڕاستکردنەوەیەکی لە نووسینەکەمدا کرد.']),
    w('yalan haber', 'ya-LAN ha-ber', 'خبر كاذب', 'هەواڵی درۆ',
      ['Sosyal medyada çok yalan haber yayılıyor.', 'sos-YAL med-ya-DA ÇOK ya-LAN ha-BER ya-yı-lı-YOR', 'تنتشر أخبار كاذبة كثيرة على وسائل التواصل.', 'هەواڵی درۆی زۆر لە سۆشیال میدیادا بڵاو دەبێتەوە.']),
    w('reyting', 'rey-TİNG', 'نسبة المشاهدة', 'ڕێژەی بینەر',
      ['Dizinin reytingleri çok yüksek.', 'di-zi-NİN rey-ting-le-Rİ ÇOK yük-SEK', 'نسب مشاهدة المسلسل مرتفعة جداً.', 'ڕێژەی بینەرانی زنجیرەکە زۆر بەرزە.']),
  ]),
  ...pack('media', 'b2', 'verb', [
    w('yayınlamak', 'ya-yın-la-MAK', 'ينشر', 'بڵاوکردنەوە',
      ['Dergi makalemi yayınladı.', 'der-Gİ ma-ka-le-Mİ ya-yın-la-DI', 'نشرت المجلّة مقالي.', 'گۆڤارەکە وتارەکەمی بڵاو کردەوە.']),
  ]),
];

export const LEX_B04_MODERN: VocabItem[] = [...SCIENCE, ...ENVIRONMENT, ...MIND, ...MEDIA];
