import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 07 — the paperwork of a life in Turkey: renting a flat
 * (`depozito`, `aidat`, `kombi`), university admin (`transkript`,
 * `bütünleme`, `not ortalaması`), payroll and leave, the airport and the
 * travel agent, the everyday digital vocabulary a phone or laptop uses, and
 * a few words of civic life (`azınlık`, `çoğunluk`, `rüşvet`).
 *
 * The compounds here are fixed terms with a single-word equivalent in Arabic
 * or English (boarding pass, screenshot, sleeping bag), not free phrases.
 */

const HOME: VocabItem[] = [
  ...pack('house', 'b1', 'noun', [
    w('doğalgaz', 'do-ĞAL-gaz', 'غاز طبيعي', 'گازی سروشتی',
      ['Evimiz doğalgazla ısınıyor.', 'e-vi-MİZ do-ĞAL-gaz-la ı-sı-nı-YOR', 'بيتنا يُدفَّأ بالغاز الطبيعي.', 'ماڵەکەمان بە گازی سروشتی گەرم دەکرێتەوە.']),
    w('arıza', 'a-rı-ZA', 'عطل', 'تێکچوون',
      ['Asansörde bir arıza var, merdivenleri kullanın.', 'a-san-sör-DE BİR a-rı-ZA VAR mer-di-ven-le-Rİ kul-LA-nın', 'في المصعد عطل، استعملوا الدرج.', 'ئاسانسۆرەکە تێکچووە، پلیکانەکان بەکاربهێنن.']),
    w('elektrik kesintisi', 'e-lek-TRİK ke-sin-ti-si', 'انقطاع الكهرباء', 'بڕانی کارەبا',
      ['Dün akşam iki saat elektrik kesintisi oldu.', 'DÜN ak-ŞAM i-Kİ sa-AT e-lek-TRİK ke-sin-ti-si ol-DU', 'انقطعت الكهرباء ساعتين مساء أمس.', 'دوێنێ ئێوارە دوو کاتژمێر کارەبا بڕا.']),
    w('sayaç', 'sa-YAÇ', 'عدّاد', 'عەداد',
      ['Görevli su sayacını okumaya geldi.', 'gö-rev-Lİ SU sa-ya-cı-NI o-ku-ma-YA gel-Dİ', 'جاء الموظّف لقراءة عدّاد الماء.', 'فەرمانبەرەکە هات بۆ خوێندنەوەی عەدادی ئاو.']),
    {
      ...w('beyaz eşya', 'be-YAZ eş-ya', 'الأجهزة المنزلية الكبيرة', 'کەلوپەلی کارەبایی ماڵ',
        ['Yeni eve beyaz eşya almamız gerekiyor.', 'ye-Nİ e-VE be-YAZ eş-ya al-ma-MIZ ge-re-ki-YOR', 'نحتاج إلى شراء الأجهزة المنزلية للبيت الجديد.', 'پێویستە کەلوپەلی کارەبایی ماڵ بۆ ماڵە نوێکە بکڕین.']),
      note: b('الثلاجة والغسالة والفرن وما شابهها، لا الأجهزة الصغيرة.', 'سەلاجە، جلشۆر، فڕن و هاوشێوەکانیان.'),
    },
  ]),
  ...pack('house', 'b2', 'noun', [
    w('nakliye', 'nak-li-YE', 'نقل الأثاث والبضائع', 'گواستنەوە',
      ['Taşınmak için bir nakliye firmasıyla anlaştık.', 'ta-şın-MAK i-ÇİN BİR nak-li-YE fir-ma-sıy-LA an-laş-TIK', 'اتّفقنا مع شركة نقل أثاث من أجل الانتقال.', 'بۆ گواستنەوەی ماڵ لەگەڵ کۆمپانیایەکی گواستنەوە ڕێککەوتین.']),
  ]),
  ...reviewKurdish([
    ...pack('house', 'b1', 'noun', [
      {
        ...w('depozito', 'de-po-zi-TO', 'تأمين، مبلغ ضمان', 'بارمتە',
          ['Ev sahibi iki kira tutarında depozito istedi.', 'EV sa-hi-bi i-Kİ ki-RA tu-ta-rın-DA de-po-zi-TO is-te-Dİ', 'طلب صاحب البيت تأميناً بقيمة إيجارين.', 'خاوەن ماڵەکە بارمتەیەکی بە بڕی دوو کرێ داوا کرد.']),
        note: b('يُستردّ عند إخلاء البيت إن لم يكن فيه ضرر.', 'کاتی چۆڵکردنی ماڵ دەگەڕێنرێتەوە.'),
      },
      {
        ...w('kombi', 'KOM-bi', 'سخّان التدفئة والماء (كومبي)', 'بۆیلەر',
          ['Kombi bozuldu, sıcak su yok.', 'KOM-bi bo-zul-DU sı-CAK SU YOK', 'تعطّل السخّان، لا يوجد ماء ساخن.', 'بۆیلەرەکە تێکچوو، ئاوی گەرم نییە.']),
        note: b('جهاز يسخّن ماء التدفئة والاستعمال معاً، شائع في البيوت التركية.', 'ئامێرێک کە ئاوی گەرمکردنەوە و بەکارهێنان پێکەوە گەرم دەکات.'),
      },
    ]),
    ...pack('house', 'b2', 'noun', [
      {
        ...w('aidat', 'a-i-DAT', 'رسوم الصيانة الشهرية؛ اشتراك', 'پارەی مانگانەی خزمەتگوزاری',
          ['Apartman aidatını bu ay ödemeyi unuttum.', 'a-part-MAN a-i-da-tı-NI BU AY ö-de-me-Yİ u-nut-TUM', 'نسيت دفع رسوم البناية هذا الشهر.', 'ئەم مانگە بیرم چوو پارەی خزمەتگوزاری باڵەخانەکە بدەم.']),
        note: b('يُقال أيضاً لاشتراك النادي أو الجمعية.', 'بەشداریی یانە یان کۆمەڵەش.'),
      },
    ]),
  ], 'rental and building-management terms have no settled Sorani equivalent'),
];

const STUDY_WORK: VocabItem[] = [
  ...pack('school', 'a2', 'noun', [
    {
      ...w('mezun', 'me-ZUN', 'متخرّج، خرّيج', 'دەرچوو',
        ['Geçen yıl üniversiteden mezun oldum.', 'ge-ÇEN YIL ü-ni-ver-si-te-DEN me-ZUN ol-DUM', 'تخرّجت من الجامعة العام الماضي.', 'ساڵی ڕابردوو لە زانکۆ دەرچووم.']),
      note: b('«mezun olmak» يتخرّج، والمتخرَّج منه بحالة «-den».', '«mezun olmak» = دەرچوون، بە «-den».'),
    },
    w('sınıf arkadaşı', 'sı-NIF ar-ka-da-şı', 'زميل الصف', 'هاوپۆل',
      ['Eski sınıf arkadaşlarımla buluştum.', 'es-Kİ sı-NIF ar-ka-daş-la-rım-LA bu-luş-TUM', 'التقيت بزملاء صفّي القدامى.', 'لەگەڵ هاوپۆلە کۆنەکانم کۆبوومەوە.']),
  ]),
  ...pack('university', 'b1', 'noun', [
    w('not ortalaması', 'NOT or-ta-la-ma-sı', 'المعدّل الدراسي', 'تێکڕای نمرە',
      ['Burs için not ortalaman en az üç olmalı.', 'BURS i-ÇİN NOT or-ta-la-man EN AZ ÜÇ ol-ma-LI', 'يجب ألّا يقلّ معدّلك عن ثلاثة للحصول على المنحة.', 'بۆ بەدەستهێنانی بورس دەبێت تێکڕای نمرەکانت لانیکەم سێ بێت.']),
  ]),
  ...pack('university', 'b2', 'noun', [
    w('transkript', 'trans-KRİPT', 'كشف الدرجات', 'لیستی نمرەکان',
      ['Başvuru için transkriptimi yükledim.', 'baş-vu-RU i-ÇİN trans-krip-ti-Mİ yük-le-DİM', 'رفعت كشف درجاتي من أجل التقديم.', 'بۆ پێشکەشکردنی داواکاری لیستی نمرەکانم بارکرد.']),
    w('kontenjan', 'kon-ten-JAN', 'عدد المقاعد المحدّد', 'کۆتا',
      ['Bu bölümün kontenjanı sadece otuz kişi.', 'BU bö-lü-MÜN kon-ten-ja-NI SA-de-ce o-TUZ ki-Şİ', 'عدد المقاعد في هذا القسم ثلاثون شخصاً فقط.', 'ژمارەی کورسییەکانی ئەم بەشە تەنها سی کەسە.']),
    w('bütünleme', 'bü-tün-le-ME', 'امتحان الإكمال (الدور الثاني)', 'تاقیکردنەوەی خولی دووەم',
      ['Finalden kaldım, bütünlemeye gireceğim.', 'fi-nal-DEN kal-DIM bü-tün-le-me-YE gi-re-ce-ĞİM', 'رسبت في الامتحان النهائي، وسأدخل امتحان الإكمال.', 'لە تاقیکردنەوەی کۆتایی دەرنەچووم، دەچمە خولی دووەم.']),
  ]),
  ...pack('academic', 'b2', 'noun', [
    w('kaynakça', 'kay-nak-ÇA', 'قائمة المراجع', 'لیستی سەرچاوەکان',
      ['Tezin sonuna kaynakçayı eklemeyi unutma.', 'te-ZİN so-nu-NA kay-nak-ça-YI ek-le-me-Yİ u-NUT-ma', 'لا تنسَ إضافة قائمة المراجع في آخر الرسالة.', 'بیرت نەچێت لیستی سەرچاوەکان لە کۆتایی تێزەکەدا زیاد بکەیت.']),
  ]),
  ...pack('work', 'b1', 'noun', [
    {
      ...w('yıllık izin', 'yıl-LIK i-zin', 'إجازة سنوية', 'مۆڵەتی ساڵانە',
        ['Yıllık iznimi yazın kullanacağım.', 'yıl-LIK iz-ni-Mİ YA-zın kul-la-na-ca-ĞIM', 'سأستعمل إجازتي السنوية في الصيف.', 'مۆڵەتی ساڵانەم لە هاویندا بەکاردێنم.']),
      note: b('يسقط حرف العلّة مع اللواحق: «iznim» إجازتي.', 'پیتی بزوێن دەکەوێت: «iznim».'),
    },
  ]),
  ...pack('work', 'b2', 'noun', [
    w('bordro', 'BORD-ro', 'كشف الراتب', 'لیستی مووچە',
      ['Maaş bordronu muhasebeden alabilirsin.', 'ma-AŞ bord-ro-NU mu-ha-se-be-DEN a-la-bi-lir-SİN', 'يمكنك أخذ كشف راتبك من قسم المحاسبة.', 'دەتوانیت لیستی مووچەکەت لە بەشی ژمێریاری وەربگریت.']),
  ]),
  ...reviewKurdish(pack('work', 'b1', 'noun', [
    w('stajyer', 'staj-YER', 'متدرّب', 'کارئامۆز',
      ['Şirkette yaz boyunca stajyer olarak çalıştım.', 'şir-ket-TE YAZ bo-yun-CA staj-YER o-la-RAK ça-lış-TIM', 'عملت متدرّباً في الشركة طوال الصيف.', 'بە درێژایی هاوین وەک کارئامۆز لە کۆمپانیاکەدا کارم کرد.']),
  ]), 'Sorani term for "intern" is not settled'),
];

const TRAVEL: VocabItem[] = [
  ...pack('travel', 'a2', 'noun', [
    w('biniş kartı', 'bi-NİŞ kar-tı', 'بطاقة الصعود إلى الطائرة', 'پسوولەی سواربوون',
      ['Biniş kartınızı ve pasaportunuzu hazırlayın.', 'bi-NİŞ kar-tı-nı-zı VE pa-sa-por-tu-nu-ZU ha-ZIR-la-yın', 'جهّزوا بطاقة الصعود وجواز السفر.', 'پسوولەی سواربوون و پاسپۆرتەکانتان ئامادە بکەن.']),
    {
      ...w('gidiş dönüş', 'gi-DİŞ dö-nüş', 'ذهاب وإياب', 'چوون و هاتنەوە',
        ['Ankara’ya gidiş dönüş bir bilet lütfen.', 'AN-ka-ra-ya gi-DİŞ dö-nüş BİR bi-LET LÜT-fen', 'تذكرة ذهاب وإياب إلى أنقرة من فضلك.', 'بلیتێکی چوون و هاتنەوە بۆ ئەنقەرە، تکایە.']),
      note: b('وللذهاب فقط: «tek yön».', 'تەنها چوون: «tek yön».'),
    },
  ]),
  ...pack('travel', 'b1', 'noun', [
    w('uyku tulumu', 'uy-KU tu-lu-mu', 'كيس النوم', 'کیسەی خەو',
      ['Çadırda uyku tulumunun içinde uyuduk.', 'ça-dır-DA uy-KU tu-lu-mu-nun i-çin-DE u-yu-DUK', 'نمنا داخل أكياس النوم في الخيمة.', 'لە ناو خێوەتەکەدا لە ناو کیسەی خەودا نووستین.']),
    w('seyahat acentesi', 'se-ya-HAT a-cen-te-si', 'وكالة سفر', 'نووسینگەی گەشتوگوزار',
      ['Biletleri bir seyahat acentesinden aldık.', 'bi-let-le-Rİ BİR se-ya-HAT a-cen-te-sin-DEN al-DIK', 'اشترينا التذاكر من وكالة سفر.', 'بلیتەکانمان لە نووسینگەیەکی گەشتوگوزار کڕی.']),
    {
      ...w('iniş', 'i-NİŞ', 'هبوط؛ نزول', 'نیشتنەوە',
        ['Uçak iniş için alçalmaya başladı.', 'u-ÇAK i-NİŞ i-ÇİN al-çal-ma-YA baş-la-DI', 'بدأت الطائرة بالانخفاض استعداداً للهبوط.', 'فڕۆکەکە دەستی کرد بە نزم بوونەوە بۆ نیشتنەوە.']),
      opposite: ['kalkış'],
      note: b('يعني أيضاً «المنحدر» على الطريق.', 'واتای تر: لێژی ڕێگا.'),
    },
  ]),
];

const DIGITAL: VocabItem[] = [
  ...pack('internet', 'a2', 'noun', [
    w('kullanıcı adı', 'kul-la-nı-CI a-dı', 'اسم المستخدم', 'ناوی بەکارهێنەر',
      ['Kullanıcı adınızı ve şifrenizi girin.', 'kul-la-nı-CI a-dı-nı-zı VE şif-re-ni-Zİ Gİ-rin', 'أدخلوا اسم المستخدم وكلمة المرور.', 'ناوی بەکارهێنەر و وشەی نهێنییەکەتان بنووسن.']),
  ]),
  ...pack('internet', 'b1', 'noun', [
    w('ekran görüntüsü', 'ek-RAN gö-rün-tü-sü', 'لقطة شاشة', 'وێنەی شاشە',
      ['Hatanın ekran görüntüsünü bana gönder.', 'ha-ta-NIN ek-RAN gö-rün-tü-sü-NÜ ba-NA gön-DER', 'أرسل لي لقطة شاشة للخطأ.', 'وێنەی شاشەی هەڵەکە بۆم بنێرە.']),
    w('arama motoru', 'a-ra-MA mo-to-ru', 'محرّك بحث', 'بزوێنەری گەڕان',
      ['Bilmediğim kelimeleri arama motorunda arıyorum.', 'BİL-me-di-ğim ke-li-me-le-Rİ a-ra-MA mo-to-run-DA a-rı-YO-rum', 'أبحث عن الكلمات التي لا أعرفها في محرّك البحث.', 'ئەو وشانەی نایانزانم لە بزوێنەری گەڕاندا دەگەڕێم.']),
  ]),
  ...pack('internet', 'b1', 'verb', [
    {
      ...w('giriş yapmak', 'gi-RİŞ yap-mak', 'يسجّل الدخول', 'چوونەژوورەوە (بۆ هەژمار)',
        ['Telefondan hesabıma giriş yapamıyorum.', 'te-le-fon-DAN he-sa-bı-MA gi-RİŞ ya-PA-mı-yo-rum', 'لا أستطيع تسجيل الدخول إلى حسابي من الهاتف.', 'ناتوانم لە مۆبایلەوە بچمە ناو هەژمارەکەمەوە.']),
      note: b('وتسجيل الخروج «çıkış yapmak».', 'دەرچوون: «çıkış yapmak».'),
    },
  ]),
  ...pack('technology', 'a2', 'noun', [
    w('şarj aleti', 'ŞARJ a-le-ti', 'شاحن', 'شەحنکەر',
      ['Şarj aletimi otelde unuttum.', 'ŞARJ a-le-ti-mi o-tel-DE u-nut-TUM', 'نسيت شاحني في الفندق.', 'شەحنکەرەکەم لە هۆتێلەکەدا بیر چوو.']),
    w('kulaklık', 'ku-lak-LIK', 'سمّاعة أذن', 'گوێگر',
      ['Otobüste kulaklıkla müzik dinliyorum.', 'o-to-büs-TE ku-lak-lık-LA mü-ZİK din-li-YO-rum', 'أستمع إلى الموسيقى بالسمّاعات في الحافلة.', 'لە پاسدا بە گوێگر گوێ لە مۆسیقا دەگرم.']),
  ]),
  ...pack('technology', 'b1', 'noun', [
    w('hoparlör', 'ho-par-LÖR', 'مكبّر صوت', 'بڵندگۆ',
      ['Hoparlörün sesini biraz kıs.', 'ho-par-lö-RÜN se-si-Nİ bi-RAZ KIS', 'اخفض صوت مكبّر الصوت قليلاً.', 'دەنگی بڵندگۆکە کەمێک نزم بکەرەوە.']),
    {
      ...w('klasör', 'kla-SÖR', 'مجلّد؛ حافظة ملفّات', 'فۆڵدەر',
        ['Belgeleri ayrı bir klasöre kaydettim.', 'bel-ge-le-Rİ ay-RI BİR kla-sö-RE kay-det-TİM', 'حفظت المستندات في مجلّد منفصل.', 'بەڵگەنامەکانم لە فۆڵدەرێکی جیادا پاشەکەوت کرد.']),
      note: b('يُقال للحافظة الورقية ذات الحلقات أيضاً.', 'بۆ فایلی کاغەزیش.'),
    },
  ]),
];

const CIVIC: VocabItem[] = [
  ...pack('society', 'b1', 'noun', [
    {
      ...w('çoğunluk', 'ço-ğun-LUK', 'أغلبية', 'زۆرینە',
        ['Öğrencilerin çoğunluğu yeni sistemden memnun.', 'öğ-ren-ci-le-RİN ço-ğun-lu-ĞU ye-Nİ sis-tem-DEN mem-NUN', 'أغلبية الطلاب راضون عن النظام الجديد.', 'زۆرینەی قوتابییان لە سیستەمە نوێکە ڕازین.']),
      opposite: ['azınlık'],
      note: b('«oy çokluğuyla» بأغلبية الأصوات.', '«oy çokluğuyla» = بە زۆرینەی دەنگ.'),
    },
  ]),
  ...pack('society', 'b2', 'noun', [
    w('çeşitlilik', 'çe-şit-li-LİK', 'تنوّع', 'فرەچەشنی',
      ['Bu şehrin en güzel yanı kültürel çeşitliliği.', 'BU şeh-RİN EN gü-ZEL ya-NI kül-tü-REL çe-şit-li-li-Ğİ', 'أجمل ما في هذه المدينة تنوّعها الثقافي.', 'جوانترین لایەنی ئەم شارە فرەچەشنیی کولتوورییەتی.']),
    {
      ...w('azınlık', 'a-zın-LIK', 'أقلية', 'کەمینە',
        ['Anayasa azınlıkların haklarını korur.', 'a-na-ya-SA a-zın-lık-la-RIN hak-la-rı-NI ko-RUR', 'يحمي الدستور حقوق الأقليات.', 'دەستوور مافەکانی کەمینەکان دەپارێزێت.']),
      opposite: ['çoğunluk'],
    },
    w('rüşvet', 'rüş-VET', 'رشوة', 'بەرتیل',
      ['Memur rüşvet aldığı için görevden alındı.', 'me-MUR rüş-VET al-dı-ğı i-ÇİN gö-rev-DEN a-lın-DI', 'أُعفي الموظّف من منصبه لأنه تلقّى رشوة.', 'فەرمانبەرەکە لەسەر کار لابرا چونکە بەرتیلی وەرگرتبوو.']),
  ]),
];

export const LEX_B07_ADMIN_DIGITAL: VocabItem[] = [...HOME, ...STUDY_WORK, ...TRAVEL, ...DIGITAL, ...CIVIC];
