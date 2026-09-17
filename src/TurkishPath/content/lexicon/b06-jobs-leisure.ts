import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 06 — occupations beyond the doctor-teacher-engineer core,
 * the sports a Turkish learner hears about (including `yağlı güreş`), the
 * vocabulary of a result (`galibiyet`, `beraberlik`, `yenilgi`), and music
 * from the classroom flute to the `ud` and the Mevlevi `ney`.
 */

const JOBS: VocabItem[] = [
  ...pack('work', 'a2', 'noun', [
    {
      ...w('mimar', 'mi-MAR', 'مهندس معماري', 'تەلارساز',
        ['Bu köprüyü ünlü bir mimar tasarladı.', 'BU köp-rü-YÜ ün-LÜ BİR mi-MAR ta-sar-la-DI', 'صمّم هذا الجسر معماريّ مشهور.', 'تەلارسازێکی ناودار ئەم پردەی دیزاین کرد.']),
      note: b('«Mimar Sinan» أشهر معماريّي الدولة العثمانية.', '«Mimar Sinan» ناودارترین تەلارسازی عوسمانییە.'),
    },
    w('veteriner', 've-te-ri-NER', 'طبيب بيطري', 'دکتۆری ئاژەڵان',
      ['Köpeğimi aşı için veterinere götürdüm.', 'kö-pe-ği-Mİ a-ŞI i-ÇİN ve-te-ri-ne-RE gö-tür-DÜM', 'أخذت كلبي إلى الطبيب البيطري للتطعيم.', 'سەگەکەم بۆ کوتان برد بۆ لای دکتۆری ئاژەڵان.']),
    w('itfaiyeci', 'it-fa-i-ye-Cİ', 'رجل إطفاء', 'ئاگرکوژێنەرەوە',
      ['İtfaiyeciler yangını kısa sürede söndürdü.', 'it-fa-i-ye-ci-LER yan-gı-NI kı-SA sü-re-DE sön-dür-DÜ', 'أطفأ رجال الإطفاء الحريق في وقت قصير.', 'ئاگرکوژێنەرەوەکان لە ماوەیەکی کەمدا ئاگرەکەیان کوژاندەوە.']),
    w('postacı', 'pos-ta-CI', 'ساعي البريد', 'پۆستەچی',
      ['Postacı bugün bir paket getirdi.', 'pos-ta-CI bu-GÜN BİR pa-KET ge-tir-Dİ', 'أحضر ساعي البريد اليوم طرداً.', 'پۆستەچییەکە ئەمڕۆ پاکەتێکی هێنا.']),
    w('fotoğrafçı', 'fo-toğ-raf-ÇI', 'مصوّر', 'وێنەگر',
      ['Düğünde bir fotoğrafçı tuttuk.', 'dü-ğün-DE BİR fo-toğ-raf-ÇI tut-TUK', 'استأجرنا مصوّراً للعرس.', 'وێنەگرێکمان بۆ ئاهەنگی هاوسەرگیرییەکە گرت.']),
  ]),
  ...pack('work', 'b1', 'noun', [
    {
      ...w('çoban', 'ço-BAN', 'راعٍ', 'شوان',
        ['Çoban koyunları dağa çıkardı.', 'ço-BAN ko-yun-la-RI da-ĞA çı-kar-DI', 'أخرج الراعي الأغنام إلى الجبل.', 'شوانەکە مەڕەکانی بردە سەر شاخ.']),
      note: b('«çoban salatası» سلطة الراعي: طماطم وخيار وبصل وفلفل.', '«çoban salatası» = زەڵاتەی شوان.'),
    },
    w('madenci', 'ma-den-Cİ', 'عامل مناجم', 'کانکار',
      ['Madenciler yerin yüzlerce metre altında çalışıyor.', 'ma-den-ci-LER ye-RİN yüz-ler-CE MET-re al-tın-DA ça-lı-şı-YOR', 'يعمل عمّال المناجم على عمق مئات الأمتار تحت الأرض.', 'کانکارەکان سەدان مەتر لە ژێر زەوییەوە کار دەکەن.']),
    w('kurye', 'kur-YE', 'مندوب توصيل', 'گەیەنەر',
      ['Siparişi kuryeyle gönderdiler.', 'si-pa-ri-Şİ kur-yey-LE gön-der-di-LER', 'أرسلوا الطلبية مع مندوب التوصيل.', 'داواکارییەکەیان لەگەڵ گەیەنەرێک نارد.']),
    w('muhasebeci', 'mu-ha-se-be-Cİ', 'محاسب', 'ژمێریار',
      ['Vergi beyannamemi muhasebeci hazırlıyor.', 'ver-Gİ be-yan-na-me-Mİ mu-ha-se-be-Cİ ha-zır-lı-YOR', 'يُعدّ المحاسب إقراري الضريبي.', 'ژمێریارەکە ڕاگەیاندنامەی باجەکەم ئامادە دەکات.']),
    {
      ...w('çevirmen', 'çe-vir-MEN', 'مترجم', 'وەرگێڕ',
        ['Romanı Türkçeye usta bir çevirmen çevirdi.', 'ro-ma-NI TÜRK-çe-ye us-TA BİR çe-vir-MEN çe-vir-Dİ', 'ترجم الرواية إلى التركية مترجم بارع.', 'وەرگێڕێکی شارەزا ڕۆمانەکەی وەرگێڕایە سەر تورکی.']),
      note: b('«çevirmen» لترجمة النصوص غالباً، و«tercüman» للترجمة الشفهية.', '«çevirmen» بۆ دەق، «tercüman» بۆ قسە.'),
    },
    w('kütüphaneci', 'kü-tüp-ha-ne-Cİ', 'أمين مكتبة', 'کتێبخانەوان',
      ['Kütüphaneci aradığım kitabı buldu.', 'kü-tüp-ha-ne-Cİ a-ra-dı-ğım ki-ta-BI bul-DU', 'وجدت أمينة المكتبة الكتاب الذي كنت أبحث عنه.', 'کتێبخانەوانەکە ئەو کتێبەی دۆزییەوە کە بەدوایدا دەگەڕام.']),
    w('araştırmacı', 'a-raş-tır-ma-CI', 'باحث', 'توێژەر',
      ['Araştırmacılar yeni bir aşı geliştirdi.', 'a-raş-tır-ma-cı-LAR ye-Nİ BİR a-ŞI ge-liş-tir-Dİ', 'طوّر الباحثون لقاحاً جديداً.', 'توێژەران کوتانێکی نوێیان پەرەپێدا.']),
    w('bebek bakıcısı', 'be-BEK ba-kı-cı-sı', 'جليسة أطفال', 'دایەن',
      ['Akşam için bir bebek bakıcısı bulmamız lazım.', 'ak-ŞAM i-ÇİN BİR be-BEK ba-kı-cı-sı bul-ma-MIZ la-ZIM', 'نحتاج إلى جليسة أطفال لهذا المساء.', 'پێویستە دایەنێک بۆ ئەم ئێوارەیە بدۆزینەوە.']),
  ]),
  ...pack('arts', 'a2', 'noun', [
    w('müzisyen', 'mü-zis-YEN', 'موسيقي', 'مۆسیقاژەن',
      ['Sokakta keman çalan bir müzisyen vardı.', 'so-kak-TA ke-MAN ça-LAN BİR mü-zis-YEN var-DI', 'كان في الشارع موسيقيّ يعزف على الكمان.', 'مۆسیقاژەنێک لە شەقامەکەدا کەمانی دەژەند.']),
  ]),
  ...pack('arts', 'b1', 'noun', [
    w('besteci', 'bes-te-Cİ', 'ملحّن', 'ئاوازدانەر',
      ['Bu şarkının bestecisi kim?', 'BU şar-kı-NIN bes-te-ci-Sİ KİM', 'مَن ملحّن هذه الأغنية؟', 'ئاوازدانەری ئەم گۆرانییە کێیە؟']),
  ]),
  ...pack('arts', 'b2', 'noun', [
    w('heykeltıraş', 'hey-kel-tı-RAŞ', 'نحّات', 'پەیکەرتاش',
      ['Heykeltıraş mermerden bir büst yaptı.', 'hey-kel-tı-RAŞ mer-mer-DEN BİR BÜST yap-TI', 'نحت النحّات تمثالاً نصفياً من الرخام.', 'پەیکەرتاشەکە پەیکەرێکی نیوەی لە مەڕمەڕ دروست کرد.']),
  ]),
];

const SPORT: VocabItem[] = [
  ...pack('sports', 'a2', 'noun', [
    w('boks', 'BOKS', 'ملاكمة', 'بۆکس',
      ['Kardeşim iki yıldır boks yapıyor.', 'kar-de-ŞİM i-Kİ yıl-DIR BOKS ya-pı-YOR', 'يمارس أخي الملاكمة منذ سنتين.', 'دوو ساڵە براکەم بۆکس دەکات.']),
    w('satranç', 'sat-RANÇ', 'شطرنج', 'شەترەنج',
      ['Dedemle akşamları satranç oynarız.', 'de-dem-LE ak-şam-la-RI sat-RANÇ oy-na-RIZ', 'نلعب الشطرنج مع جدّي في المساء.', 'ئێواران لەگەڵ باپیرم شەترەنج دەکەین.']),
    {
      ...w('kayak', 'ka-YAK', 'تزلّج على الثلج؛ زلّاجة', 'سکی',
        ['Kışın Uludağ’a kayak yapmaya gidiyoruz.', 'KI-şın u-LU-da-ğa ka-YAK yap-ma-YA gi-di-YO-ruz', 'نذهب في الشتاء إلى أولوداغ للتزلّج.', 'زستانان دەچینە ئولوداغ بۆ سکی.']),
      note: b('«kayak yapmak» يتزلّج؛ والزلّاجات نفسها «kayak» أيضاً.', '«kayak yapmak» = سکی کردن.'),
    },
  ]),
  ...pack('sports', 'b1', 'noun', [
    {
      ...w('güreş', 'gü-REŞ', 'مصارعة', 'زۆرانبازی',
        ['Yağlı güreş Türkiye’nin en eski sporlarından biridir.', 'yağ-LI gü-REŞ TÜR-ki-ye-nin EN es-Kİ spor-la-rın-DAN bi-Rİ-dir', 'المصارعة الزيتية من أقدم الرياضات في تركيا.', 'زۆرانبازیی ڕۆن یەکێکە لە کۆنترین وەرزشەکانی تورکیا.']),
      note: b('«yağlı güreş» مصارعة يُدهن فيها المصارعون بالزيت، وأشهر مهرجاناتها «Kırkpınar».', '«yağlı güreş» و فێستیڤاڵی «Kırkpınar».'),
    },
    w('dağcılık', 'dağ-cı-LIK', 'تسلّق الجبال', 'شاخەوانی',
      ['Dağcılık hem cesaret hem dayanıklılık ister.', 'dağ-cı-LIK HEM ce-sa-RET HEM da-ya-nık-lı-LIK is-TER', 'يتطلّب تسلّق الجبال الشجاعة والتحمّل معاً.', 'شاخەوانی هەم ئازایەتی و هەم خۆڕاگری دەوێت.']),
    {
      ...w('beraberlik', 'be-ra-ber-LİK', 'تعادل', 'یەکسانبوون',
        ['Maç bir bir beraberlikle bitti.', 'MAÇ BİR BİR be-ra-ber-lik-LE bit-Tİ', 'انتهت المباراة بالتعادل واحد لواحد.', 'یارییەکە بە یەکسانی یەک بە یەک کۆتایی هات.']),
      note: b('معنى آخر: «الوحدة والتضامن» — «birlik ve beraberlik».', 'واتای تر: یەکگرتوویی — «birlik ve beraberlik».'),
    },
    {
      ...w('galibiyet', 'ga-li-bi-YET', 'فوز', 'بردنەوە',
        ['Takım üst üste üçüncü galibiyetini aldı.', 'ta-KIM ÜST üs-te ü-çün-CÜ ga-li-bi-ye-ti-Nİ al-DI', 'حقّق الفريق فوزه الثالث على التوالي.', 'تیپەکە بۆ سێیەم جار لە سەر یەک بردیەوە.']),
      opposite: ['yenilgi'],
    },
    {
      ...w('yenilgi', 'ye-nil-Gİ', 'هزيمة', 'دۆڕان',
        ['Bu yenilgiden ders çıkarmalıyız.', 'BU ye-nil-gi-DEN DERS çı-kar-ma-LI-yız', 'يجب أن نستخلص درساً من هذه الهزيمة.', 'دەبێت وانە لەم دۆڕانە وەربگرین.']),
      opposite: ['galibiyet', 'zafer'],
    },
    {
      ...w('forma', 'FOR-ma', 'قميص الفريق', 'جلی یاریزان',
        ['Oyuncular yeni formalarını giydi.', 'o-yun-cu-LAR ye-Nİ for-ma-la-rı-NI giy-Dİ', 'ارتدى اللاعبون قمصانهم الجديدة.', 'یاریزانەکان جلە نوێکانی تیپیان لەبەر کرد.']),
      note: b('يعني أيضاً زيّ المدرسة أو العمل: «okul forması».', 'جلی قوتابخانە یان کاریش: «okul forması».'),
    },
  ]),
];

const MUSIC: VocabItem[] = [
  ...pack('arts', 'a2', 'noun', [
    w('şarkı sözü', 'şar-KI sö-zü', 'كلمات الأغنية', 'وشەی گۆرانی',
      ['Şarkı sözü yazmak benim hobim.', 'şar-KI sö-zü yaz-MAK be-NİM ho-BİM', 'كتابة كلمات الأغاني هوايتي.', 'نووسینی وشەی گۆرانی خولیای منە.']),
    w('orkestra', 'or-KES-tra', 'أوركسترا', 'ئۆرکێسترا',
      ['Orkestra konserin sonunda ayakta alkışlandı.', 'or-KES-tra kon-se-RİN so-nun-DA a-yak-TA al-kış-lan-DI', 'صُفّق للأوركسترا وقوفاً في نهاية الحفل.', 'لە کۆتایی کۆنسێرتەکەدا بە پێوە چەپڵەیان بۆ ئۆرکێستراکە لێدا.']),
  ]),
  ...pack('arts', 'b1', 'noun', [
    w('ud', 'UD', 'عود', 'عوود',
      ['Dedem ud çalarken hepimiz dinlerdik.', 'de-DEM UD ça-lar-KEN he-pi-MİZ din-ler-DİK', 'كنّا جميعاً نستمع حين كان جدّي يعزف على العود.', 'کاتی باپیرم عوودی دەژەند هەموومان گوێمان دەگرت.']),
    {
      ...w('nota', 'NO-ta', 'نوتة موسيقية', 'نۆتە',
        ['Nota okumayı bilmiyorum.', 'NO-ta o-ku-ma-YI BİL-mi-yo-rum', 'لا أعرف قراءة النوتة الموسيقية.', 'نازانم نۆتە بخوێنمەوە.']),
      note: b('معنى آخر: «مذكّرة دبلوماسية» — «protesto notası».', 'واتای تر: یادداشتی دیپلۆماسی.'),
    },
    w('beste', 'bes-TE', 'لحن، مقطوعة موسيقية', 'ئاواز',
      ['Bu beste yüz yıl önce yapıldı.', 'BU bes-TE YÜZ YIL ÖN-ce ya-pıl-DI', 'أُلّف هذا اللحن قبل مئة عام.', 'ئەم ئاوازە سەد ساڵ لەمەوبەر دانرا.']),
    w('koro', 'KO-ro', 'جوقة، كورال', 'کۆرس',
      ['Okul korosunda şarkı söylüyorum.', 'o-KUL ko-ro-sun-DA şar-KI söy-lü-YO-rum', 'أغنّي في جوقة المدرسة.', 'لە کۆرسی قوتابخانەدا گۆرانی دەڵێم.']),
    w('alkış', 'al-KIŞ', 'تصفيق', 'چەپڵە',
      ['Konuşmasının sonunda büyük bir alkış koptu.', 'ko-nuş-ma-sı-NIN so-nun-DA bü-YÜK BİR al-KIŞ kop-TU', 'انفجر تصفيق حارّ في نهاية كلمته.', 'لە کۆتایی قسەکانیدا چەپڵەیەکی گەورە لێدرا.']),
  ]),
  ...pack('arts', 'b2', 'noun', [
    {
      ...w('ney', 'NEY', 'ناي', 'نەی',
        ['Neyin sesi insana hüzün verir.', 'ne-YİN se-Sİ in-sa-NA hü-ZÜN ve-RİR', 'صوت الناي يبعث الحزن في النفس.', 'دەنگی نەی خەم دەخاتە دڵی مرۆڤەوە.']),
      note: b('ناي القصب في الموسيقى الصوفية والمولوية.', 'نەیی قامیش لە مۆسیقای سۆفیگەری و مەولەوییدا.'),
    },
  ]),
  ...reviewKurdish(pack('arts', 'a2', 'noun', [
    w('flüt', 'FLÜT', 'فلوت', 'شمشاڵ',
      ['Okulda flüt çalmayı öğrendim.', 'o-kul-DA FLÜT çal-ma-YI öğ-ren-DİM', 'تعلّمت العزف على الفلوت في المدرسة.', 'لە قوتابخانە فێری ژەنینی شمشاڵ بووم.']),
  ]), 'Sorani شمشاڵ is the shepherd\'s pipe; the Western flute may be named فلووت'),
];

export const LEX_B06_JOBS_LEISURE: VocabItem[] = [...JOBS, ...SPORT, ...MUSIC];
