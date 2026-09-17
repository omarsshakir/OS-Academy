import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 13 — common Turkish idioms (deyimler) at B1–C1. Each is a
 * dictionary headword whose meaning cannot be worked out from its parts:
 * `çam devirmek` is not about pine trees, `küplere binmek` is not about
 * jars. The Arabic gives the idiomatic equivalent where one exists; the
 * notes give the literal image where it helps memory.
 *
 * The Sorani renderings are meaning glosses, not claimed native idioms, and
 * are all flagged for review.
 */

const IDIOMS: VocabItem[] = reviewKurdish([
  ...pack('idioms', 'b1', 'phrase', [
    {
      ...w('canı sıkılmak', 'ca-NI sı-kıl-mak', 'يضجر، يتضايق', 'بێزار بوون',
        ['Evde tek başıma canım sıkıldı.', 'ev-DE TEK ba-şı-MA ca-NIM sı-kıl-DI', 'ضجرت في البيت وحدي.', 'بە تەنها لە ماڵەوە بێزار بووم.']),
      note: b('يتغيّر مع الضمير: «canım sıkılıyor» أشعر بالملل؛ و«canını sıkmak» يزعج أحداً.', '«canım sıkılıyor» = بێزارم.'),
    },
    w('sözünü tutmak', 'sö-zü-NÜ tut-mak', 'يفي بوعده', 'بەڵێنی خۆی بردنەسەر',
      ['Babam sözünü tuttu ve bizi denize götürdü.', 'ba-BAM sö-zü-NÜ tut-TU VE bi-Zİ de-ni-ZE gö-tür-DÜ', 'وفى أبي بوعده وأخذنا إلى البحر.', 'باوکم بەڵێنەکەی بردە سەر و بردینی بۆ دەریا.']),
  ]),
  ...pack('idioms', 'b2', 'phrase', [
    {
      ...w('kafayı yemek', 'ka-fa-YI ye-mek', 'يُجنّ (عامية)', 'شێت بوون',
        ['Bu gürültüyle kafayı yiyeceğim!', 'BU gü-rül-tüy-LE ka-fa-YI yi-ye-ce-ĞİM', 'سأُجنّ من هذا الضجيج!', 'بەم ژاوەژاوە شێت دەبم!']),
      note: b('عامية؛ و«kafayı takmak» ينشغل بأمر ولا يتركه.', 'قسەی ڕۆژانەیە.'),
    },
    {
      ...w('burnu havada', 'bur-NU ha-va-da', 'متكبّر', 'لووتبەرز',
        ['Yeni müdür biraz burnu havada biri.', 'ye-Nİ mü-DÜR bi-RAZ bur-NU ha-va-DA bi-Rİ', 'المدير الجديد متكبّر بعض الشيء.', 'بەڕێوەبەرە نوێیەکە کەمێک لووتبەرزە.']),
      note: b('حرفياً «أنفه في الهواء».', 'بە واتای «لووتی لە هەوادایە».'),
    },
    {
      ...w('eli sıkı', 'e-Lİ sı-kı', 'بخيل', 'دەستقووچاو',
        ['Patronumuz çok eli sıkı, zam vermiyor.', 'pat-ro-nu-MUZ ÇOK e-Lİ sı-KI ZAM ver-mi-YOR', 'مديرنا بخيل جداً، لا يزيد الرواتب.', 'خاوەنکارەکەمان زۆر دەستقووچاوە، زیادە نادات.']),
      note: b('عكسه «eli açık» كريم.', 'پێچەوانەکەی «eli açık»ە.'),
    },
    w('göz kulak olmak', 'GÖZ ku-lak ol-mak', 'يرعى، يسهر على', 'ئاگالێبوون',
      ['Ben yokken kardeşine göz kulak ol.', 'BEN yok-KEN kar-de-şi-NE GÖZ ku-LAK OL', 'اعتنِ بأخيك في غيابي.', 'کاتی من لێرە نیم ئاگات لە براکەت بێت.']),
    w('başı derde girmek', 'ba-ŞI der-de gir-mek', 'يقع في ورطة', 'تووشی کێشە بوون',
      ['Yalan söylersen başın derde girer.', 'ya-LAN söy-ler-SEN ba-ŞIN der-DE gi-RER', 'إن كذبت ستقع في ورطة.', 'ئەگەر درۆ بکەیت تووشی کێشە دەبیت.']),
    w('dört gözle beklemek', 'DÖRT göz-le bek-le-mek', 'ينتظر على أحرّ من الجمر', 'بە پەرۆشەوە چاوەڕێکردن',
      ['Çocuklar yaz tatilini dört gözle bekliyor.', 'ço-cuk-LAR YAZ ta-ti-li-Nİ DÖRT göz-LE bek-li-YOR', 'ينتظر الأطفال العطلة الصيفية على أحرّ من الجمر.', 'منداڵەکان بە پەرۆشەوە چاوەڕێی پشووی هاوینن.']),
    w('yüzü kızarmak', 'yü-ZÜ kı-zar-mak', 'يحمرّ وجهه خجلاً', 'ڕووی سوور هەڵگەڕان',
      ['Öğretmen onu övünce yüzü kızardı.', 'öğ-ret-MEN o-NU ö-vün-CE yü-ZÜ kı-zar-DI', 'احمرّ وجهه خجلاً حين مدحه المعلّم.', 'کاتی مامۆستاکە ستایشی کرد ڕووی سوور هەڵگەڕا.']),
    w('aklı başında', 'ak-LI ba-şın-da', 'عاقل، رزين', 'ژیر',
      ['Aklı başında biri böyle bir şey yapmaz.', 'ak-LI ba-şın-DA bi-Rİ böy-LE BİR ŞEY YAP-maz', 'الشخص العاقل لا يفعل شيئاً كهذا.', 'کەسێکی ژیر شتی وا ناکات.']),
    w('aklına esmek', 'ak-lı-NA es-mek', 'يخطر له فجأة', 'بە خەیاڵیدا هاتن',
      ['Aklına estiği gibi davranıyor.', 'ak-lı-NA es-ti-Ğİ gi-Bİ dav-ra-nı-YOR', 'يتصرّف كما يخطر له.', 'چۆن بە خەیاڵیدا بێت وا هەڵسوکەوت دەکات.']),
    w('baş başa', 'BAŞ ba-şa', 'على انفراد، وجهاً لوجه', 'بە تەنها پێکەوە',
      ['Akşam yemeğini baş başa yedik.', 'ak-ŞAM ye-me-ği-Nİ BAŞ ba-ŞA ye-DİK', 'تناولنا العشاء على انفراد.', 'نانی ئێوارەمان بە تەنها پێکەوە خوارد.']),
    {
      ...w('dilinin ucunda olmak', 'di-li-NİN u-cun-da ol-mak', 'يكون على طرف لسانه', 'لەسەر نووکی زمان بوون',
        ['Filmin adı dilinin ucunda ama hatırlayamıyor.', 'fil-MİN a-DI di-li-NİN u-cun-DA A-ma ha-tır-la-YA-mı-yor', 'اسم الفيلم على طرف لسانه لكنه لا يتذكّره.', 'ناوی فیلمەکە لەسەر نووکی زمانییەتی بەڵام بیری ناکەوێتەوە.']),
      note: b('مطابق تقريباً للتعبير العربي «على طرف لساني».', 'هاوشێوەی دەربڕینی عەرەبییە.'),
    },
    w('gözünü dört açmak', 'gö-zü-NÜ DÖRT aç-mak', 'يكون شديد الحذر', 'زۆر ئاگادار بوون',
      ['Kalabalıkta gözünü dört aç, cüzdanını kaptırma.', 'ka-la-ba-lık-TA gö-zü-NÜ DÖRT AÇ cüz-da-nı-NI kap-TIR-ma', 'افتح عينيك جيداً في الزحام ولا تدع محفظتك تُسرق.', 'لە قەرەباڵغیدا چاوت بکەرەوە، با جزدانەکەت نەبرن.']),
    {
      ...w('gözü tutmak', 'gö-ZÜ tut-mak', 'يعجبه، يروق له', 'بە دڵ بوون',
        ['Bu evin hiçbir yeri gözümü tutmadı.', 'BU e-VİN HİÇ-bir ye-Rİ gö-zü-MÜ TUT-ma-dı', 'لم يعجبني شيء في هذا البيت.', 'هیچ شوێنێکی ئەم ماڵە بە دڵم نەبوو.']),
      note: b('غالباً في النفي: «gözümü tutmadı» لم يعجبني.', 'زۆرجار بە نەرێنی دێت.'),
    },
    w('aklını başına almak', 'ak-lı-NI ba-şı-na al-mak', 'يعود إلى رشده', 'هۆشی هاتنەوە سەرخۆ',
      ['Artık aklını başına al ve derslerine çalış.', 'AR-tık ak-lı-NI ba-şı-NA AL VE ders-le-ri-NE ça-LIŞ', 'عُد إلى رشدك الآن وادرس دروسك.', 'ئیتر هۆشت بێتەوە سەرخۆت و وانەکانت بخوێنە.']),
    w('ağzı açık kalmak', 'ağ-ZI a-çık kal-mak', 'يبقى فاغراً فاه من الدهشة', 'دەم کراوە مانەوە',
      ['Gösteriyi izleyince herkesin ağzı açık kaldı.', 'gös-te-ri-Yİ iz-le-yin-CE her-ke-SİN ağ-ZI a-ÇIK kal-DI', 'بقي الجميع فاغري الأفواه حين شاهدوا العرض.', 'کاتی سەیری نمایشەکەیان کرد، دەمی هەمووان کراوە مایەوە.']),
    w('yerinde saymak', 'ye-rin-DE say-mak', 'يراوح مكانه', 'لە جێی خۆی مانەوە',
      ['Görüşmeler aylardır yerinde sayıyor.', 'gö-rüş-me-LER ay-lar-DIR ye-rin-DE sa-yı-YOR', 'تراوح المفاوضات مكانها منذ أشهر.', 'دانوستانەکان چەند مانگێکە لە جێی خۆیان ماونەتەوە.']),
    w('zaman öldürmek', 'za-MAN öl-dür-mek', 'يقتل الوقت', 'کات بەسەربردن',
      ['Havalimanında telefonla oynayarak zaman öldürdüm.', 'ha-va-li-ma-nın-DA te-le-fon-LA oy-na-ya-RAK za-MAN öl-dür-DÜM', 'قتلت الوقت في المطار باللعب على الهاتف.', 'لە فڕۆکەخانە بە یاریکردن بە مۆبایل کاتم بەسەر برد.']),
  ]),
  ...pack('idioms', 'c1', 'phrase', [
    w('gözü kara', 'gö-ZÜ ka-ra', 'جريء لا يهاب شيئاً', 'بێباک',
      ['Gözü kara bir gazeteci gerçeği ortaya çıkardı.', 'gö-ZÜ ka-RA BİR ga-ze-te-Cİ ger-çe-Ğİ or-ta-YA çı-kar-DI', 'كشف صحفي جريء الحقيقة.', 'ڕۆژنامەنووسێکی بێباک ڕاستییەکەی ئاشکرا کرد.']),
    w('dili uzun', 'di-Lİ u-zun', 'سليط اللسان', 'زمان درێژ',
      ['Çok dili uzun, herkese laf yetiştiriyor.', 'ÇOK di-Lİ u-ZUN her-ke-SE LAF ye-tiş-ti-ri-YOR', 'إنه سليط اللسان جداً، يردّ على الجميع.', 'زۆر زمان درێژە، وەڵامی هەمووان دەداتەوە.']),
    w('işi başından aşkın', 'i-Şİ ba-şın-dan aş-kın', 'غارق في العمل', 'زۆر سەرقاڵ',
      ['Bu ay işim başımdan aşkın, sonra görüşelim.', 'BU AY i-ŞİM ba-şım-DAN aş-KIN SON-ra gö-rü-şe-LİM', 'أنا غارق في العمل هذا الشهر، لنلتقِ لاحقاً.', 'ئەم مانگە زۆر سەرقاڵم، دواتر یەکتر ببینین.']),
    w('ayağını denk almak', 'a-ya-ğı-NI DENK al-mak', 'يحترس، يحسب خطواته', 'ئاگای لە هەنگاوەکانی بوون',
      ['Bundan sonra ayağını denk al, seni izliyorlar.', 'bun-DAN SON-ra a-ya-ğı-NI DENK AL se-Nİ iz-li-YOR-lar', 'احترس من الآن فصاعداً، إنهم يراقبونك.', 'لەمەودوا ئاگات لە هەنگاوەکانت بێت، چاودێریت دەکەن.']),
    w('bir çırpıda', 'BİR çır-pı-da', 'دفعة واحدة، في لمح البصر', 'بە یەک جار',
      ['Uzun şiiri bir çırpıda ezberledi.', 'u-ZUN şi-i-Rİ BİR çır-pı-DA ez-ber-le-Dİ', 'حفظ القصيدة الطويلة دفعة واحدة.', 'شیعرە درێژەکەی بە یەک جار لەبەر کرد.']),
    w('çam devirmek', 'ÇAM de-vir-mek', 'يرتكب هفوة محرجة', 'هەڵەیەکی شەرمهێن کردن',
      ['Toplantıda yanlış kişiye soru sorarak çam devirdim.', 'top-lan-tı-DA yan-LIŞ ki-şi-YE so-RU so-ra-RAK ÇAM de-vir-DİM', 'ارتكبت هفوة محرجة في الاجتماع حين سألت الشخص الخطأ.', 'لە کۆبوونەوەکەدا بە پرسیارکردن لە کەسی هەڵە شەرمەزار بووم.']),
    w('havada kalmak', 'ha-va-DA kal-mak', 'يبقى معلّقاً دون حسم', 'بە هەڵواسراوی مانەوە',
      ['Proje bütçe olmadığı için havada kaldı.', 'pro-JE büt-ÇE ol-ma-dı-ğı i-ÇİN ha-va-DA kal-DI', 'بقي المشروع معلّقاً لعدم وجود ميزانية.', 'پرۆژەکە لەبەر نەبوونی بودجە بە هەڵواسراوی مایەوە.']),
    w('içi içine sığmamak', 'i-Çİ i-çi-ne sığ-ma-mak', 'لا يستطيع كتمان فرحه أو لهفته', 'لە خۆشیدا جێی نەبوونەوە',
      ['Tatile çıkacağımız için içim içime sığmıyor.', 'ta-ti-LE çı-ka-ca-ğı-mız i-ÇİN i-ÇİM i-çi-ME SIĞ-mı-yor', 'لا أستطيع كتمان فرحتي لأننا سنسافر في إجازة.', 'لەبەر ئەوەی دەچینە پشوو لە خۆشیدا جێم نابێتەوە.']),
    w('kulağına küpe olmak', 'ku-la-ğı-NA kü-pe ol-mak', 'يصير له درساً لا ينساه', 'بوون بە وانەیەک',
      ['Bu olay onun kulağına küpe oldu.', 'BU o-LAY o-NUN ku-la-ğı-NA kü-PE ol-DU', 'صارت هذه الحادثة درساً له لا ينساه.', 'ئەم ڕووداوە بوو بە وانەیەک بۆ ئەو.']),
    {
      ...w('nabzına göre şerbet vermek', 'nab-zı-NA gö-re şer-bet ver-mek', 'يقول للناس ما يرضيهم', 'بە دڵی خەڵک قسەکردن',
        ['Politikacılar seçmenlerin nabzına göre şerbet veriyor.', 'po-li-ti-ka-cı-LAR seç-men-le-RİN nab-zı-NA gö-RE şer-BET ve-ri-YOR', 'يقول السياسيون للناخبين ما يرضيهم.', 'سیاسەتمەداران بە دڵی دەنگدەران قسە دەکەن.']),
      note: b('حرفياً «يقدّم الشراب حسب النبض».', 'بە واتای «شەربەت بەپێی لێدانی دڵ دان».'),
    },
    w('tuzu kuru', 'tu-ZU ku-ru', 'مرتاح البال لا تمسّه المشكلة', 'بێخەم',
      ['Onun tuzu kuru, zamlardan hiç etkilenmiyor.', 'o-NUN tu-ZU ku-RU zam-lar-DAN HİÇ et-ki-LEN-mi-yor', 'هو مرتاح البال، لا تؤثّر فيه زيادات الأسعار أبداً.', 'ئەو بێخەمە، هەرگیز گرانبوونی نرخ کاری تێ ناکات.']),
    w('yüreği ağzına gelmek', 'yü-re-Ğİ ağ-zı-na gel-mek', 'كاد قلبه يقفز من صدره خوفاً', 'دڵ گەیشتنە گەروو',
      ['Araba birden önümüze çıkınca yüreğim ağzıma geldi.', 'a-ra-BA bir-DEN ö-nü-mü-ZE çı-kın-CA yü-re-ĞİM ağ-zı-MA gel-Dİ', 'كاد قلبي يقفز من صدري حين ظهرت السيارة أمامنا فجأة.', 'کاتی ئۆتۆمبێلەکە لەناکاو هاتە پێشمان دڵم گەیشتە گەرووم.']),
    w('eli kolu bağlı kalmak', 'e-Lİ ko-lu bağ-lı kal-mak', 'يقف مكتوف اليدين', 'دەست بەستراو مانەوە',
      ['Yangın karşısında eli kolu bağlı kaldık.', 'yan-GIN kar-şı-sın-DA e-Lİ ko-LU bağ-LI kal-DIK', 'وقفنا مكتوفي الأيدي أمام الحريق.', 'بەرامبەر ئاگرەکە دەست بەستراو ماینەوە.']),
    w('iki ayağını bir pabuca sokmak', 'i-Kİ a-ya-ğı-nı bir pa-bu-ca sok-mak', 'يستعجل أحداً ويضيّق عليه', 'پەلەپێکردن',
      ['Müşteri iki ayağımı bir pabuca soktu, hemen bitirmemi istiyor.', 'müş-te-Rİ i-Kİ a-ya-ğı-MI BİR pa-bu-CA sok-TU he-MEN bi-tir-me-Mİ is-ti-YOR', 'استعجلني الزبون وضيّق عليّ، يريد أن أنهي فوراً.', 'کڕیارەکە پەلەی پێکردم، دەیەوێت دەستبەجێ تەواوی بکەم.']),
    w('kafasına koymak', 'ka-fa-sı-NA koy-mak', 'يعقد العزم على', 'بڕیاری لێدان',
      ['Bir kere kafasına koydu mu, mutlaka yapar.', 'BİR ke-RE ka-fa-sı-NA koy-DU mu mut-LA-ka ya-PAR', 'إذا عقد العزم على شيء فسيفعله حتماً.', 'ئەگەر جارێک بڕیاری دا، هەر دەیکات.']),
    w('küplere binmek', 'küp-le-RE bin-mek', 'يستشيط غضباً', 'زۆر تووڕە بوون',
      ['Gecikmeyi duyunca küplere bindi.', 'ge-cik-me-Yİ du-yun-CA küp-le-RE bin-Dİ', 'استشاط غضباً حين سمع بالتأخير.', 'کاتی هەواڵی دواکەوتنەکەی بیست زۆر تووڕە بوو.']),
    {
      ...w('pire için yorgan yakmak', 'pi-RE i-çin yor-gan yak-mak', 'يضحّي بالكثير من أجل أمر تافه', 'بۆ شتێکی بچووک زیانی گەورە دان',
        ['Küçük bir hata için şirketi kapatmak, pire için yorgan yakmaktır.', 'kü-ÇÜK BİR ha-TA i-ÇİN şir-ke-Tİ ka-pat-MAK pi-RE i-ÇİN yor-GAN yak-MAK-tır', 'إغلاق الشركة بسبب خطأ صغير تضحية بالكثير من أجل أمر تافه.', 'داخستنی کۆمپانیاکە بەهۆی هەڵەیەکی بچووک زیانێکی گەورەیە بۆ شتێکی بچووک.']),
      note: b('حرفياً «يحرق اللحاف من أجل برغوث».', 'بە واتای «سووتاندنی لێفە بۆ کێچێک».'),
    },
  ]),
], 'idiom glossed by meaning; the idiomatic Sorani counterpart may differ');

export const LEX_B13_IDIOMS: VocabItem[] = IDIOMS;
