import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 33 — programming and cybersecurity.
 *
 * The curriculum already teaches the everyday computer words (`yazılım`,
 * `şifre`, `sunucu`, `veri tabanı`, `algoritma`, `yedeklemek`, `siber
 * güvenlik`, `bilgisayar korsanı`). This batch adds the vocabulary a learner
 * needs to work in Turkish as a developer or to follow a security warning:
 * `kaynak kodu`, `hata ayıklamak`, `döngü`, `sürüm`, `oltalama`, `güvenlik
 * açığı`, `iki adımlı doğrulama`.
 *
 * Several of these words already exist in another sense and are taught there
 * (`dizi` the TV series, `depo` the warehouse, `bulut` the cloud in the sky);
 * they are deliberately not re-entered here, because one headword with two
 * entries in the same part of speech cannot be told apart by the app.
 *
 * Sorani computing terminology is not standardised: the same English term has
 * a Kurdish coinage, a borrowed form and an Arabic-derived form in circulation.
 * Every Kurdish gloss below is therefore flagged for a native reader.
 */

const PROGRAMMING: VocabItem[] = reviewKurdish([
  ...pack('technology', 'b1', 'noun', [
    w('programlama', 'pro-gram-la-MA', 'البرمجة', 'پرۆگرامسازی',
      ['Programlama öğrenmek sabır ister.', 'pro-gram-la-MA öğ-ren-MEK sa-BIR is-TER', 'تعلّم البرمجة يحتاج إلى صبر.', 'فێربوونی پرۆگرامسازی پشوودرێژی دەوێت.']),
    w('programcı', 'pro-gram-CI', 'مبرمج', 'پرۆگرامساز',
      ['Ağabeyim bir bankada programcı olarak çalışıyor.', 'a-ğa-be-YİM bir ban-ka-DA pro-gram-CI o-la-RAK ça-lı-şı-YOR', 'يعمل أخي الأكبر مبرمجاً في أحد البنوك.', 'برا گەورەکەم وەک پرۆگرامساز لە بانکێک کار دەکات.']),
    {
      ...w('yazılımcı', 'ya-zı-lım-CI', 'مطوّر برمجيات', 'پەرەپێدەری نەرمەکاڵا',
        ['Şirket iki yeni yazılımcı arıyor.', 'şir-KET i-Kİ ye-Nİ ya-zı-lım-CI a-rı-YOR', 'تبحث الشركة عن مطوّرَي برمجيات جديدين.', 'کۆمپانیاکە بەدوای دوو پەرەپێدەری نەرمەکاڵای نوێدا دەگەڕێت.']),
      note: b('الكلمة الشائعة في سوق العمل التركي؛ و«programcı» قريبة منها في المعنى.', 'وشەی باو لە بازاڕی کاری تورکیادا؛ «programcı» نزیکە لێیەوە.'),
    },
    w('geliştirici', 'ge-liş-ti-ri-Cİ', 'مطوّر', 'پەرەپێدەر',
      ['Uygulamanın geliştiricisi hatayı hemen düzeltti.', 'uy-gu-la-ma-NIN ge-liş-ti-ri-ci-Sİ ha-ta-YI he-MEN dü-zelt-Tİ', 'أصلح مطوّر التطبيق الخطأ فوراً.', 'پەرەپێدەری ئەپەکە یەکسەر هەڵەکەی چاک کردەوە.']),
    {
      ...w('kod', 'KOD', 'شيفرة برمجية؛ رمز', 'کۆد',
        ['Bu kodu kim yazdı?', 'BU ko-DU KİM yaz-DI', 'من كتب هذه الشيفرة؟', 'کێ ئەم کۆدەی نووسیوە؟']),
      note: b('وتعني أيضاً الرمز السرّي: «kapı kodu» رمز الباب.', 'هەروەها بە واتای ڕەمزی نهێنی: «kapı kodu».'),
    },
    w('kaynak kodu', 'kay-NAK ko-du', 'الشيفرة المصدرية', 'کۆدی سەرچاوە',
      ['Projenin kaynak kodu herkese açık.', 'pro-je-NİN kay-NAK ko-du her-ke-SE a-ÇIK', 'الشيفرة المصدرية للمشروع متاحة للجميع.', 'کۆدی سەرچاوەی پڕۆژەکە بۆ هەمووان کراوەیە.']),
    {
      ...w('fonksiyon', 'fonk-si-YON', 'دالّة برمجية', 'فەنکشن',
        ['Bu fonksiyon iki sayıyı topluyor.', 'BU fonk-si-YON i-Kİ sa-yı-YI top-lu-YOR', 'هذه الدالّة تجمع عددين.', 'ئەم فەنکشنە دوو ژمارە کۆ دەکاتەوە.']),
      note: b('وتعني «الوظيفة» بشكل عام أيضاً؛ ومرادفها التركي الأصيل «işlev».', 'بە گشتی واتای «ئەرک»یش دەدات؛ هاوواتا تورکییەکەی «işlev»ە.'),
    },
    w('döngü', 'dön-GÜ', 'حلقة تكرار', 'لووپ (خولانەوە)',
      ['Döngü hiç bitmiyor, bir yerde hata var.', 'dön-GÜ HİÇ bit-Mİ-yor bir yer-DE ha-TA VAR', 'الحلقة لا تنتهي أبداً، هناك خطأ في مكان ما.', 'لووپەکە هەرگیز کۆتایی نایەت، لە شوێنێکدا هەڵە هەیە.']),
    w('sürüm', 'sü-RÜM', 'إصدار', 'وەشان',
      ['Uygulamanın yeni sürümü dün çıktı.', 'uy-gu-la-ma-NIN ye-Nİ sü-rü-MÜ DÜN çık-TI', 'صدر الإصدار الجديد من التطبيق أمس.', 'وەشانی نوێی ئەپەکە دوێنێ دەرچوو.']),
    w('kullanıcı arayüzü', 'kul-la-nı-CI a-ra-yü-zü', 'واجهة المستخدم', 'ڕووکاری بەکارهێنەر',
      ['Yeni kullanıcı arayüzü çok daha sade.', 'ye-Nİ kul-la-nı-CI a-ra-yü-zü ÇOK da-HA sa-DE', 'واجهة المستخدم الجديدة أبسط بكثير.', 'ڕووکاری نوێی بەکارهێنەر زۆر سادەترە.']),
    w('bulut depolama', 'bu-LUT de-po-la-ma', 'التخزين السحابي', 'هەڵگرتنی هەوری',
      ['Fotoğraflarımı bulut depolamada saklıyorum.', 'fo-toğ-raf-la-rı-MI bu-LUT de-po-la-ma-DA sak-lı-YO-rum', 'أحتفظ بصوري في التخزين السحابي.', 'وێنەکانم لە هەڵگرتنی هەوریدا دەپارێزم.']),
    w('işletim sistemi', 'iş-le-TİM sis-te-mi', 'نظام التشغيل', 'سیستەمی کارپێکردن',
      ['Bilgisayarın işletim sistemini güncelle.', 'bil-gi-sa-ya-RIN iş-le-TİM sis-te-mi-Nİ gün-cel-LE', 'حدّث نظام تشغيل الحاسوب.', 'سیستەمی کارپێکردنی کۆمپیوتەرەکە نوێ بکەرەوە.']),
    {
      ...w('sistem', 'sis-TEM', 'نظام', 'سیستەم',
        ['Sistem her gece otomatik olarak yedekleniyor.', 'sis-TEM HER ge-CE o-to-ma-TİK o-la-RAK ye-dek-le-ni-YOR', 'يُنسخ النظام احتياطياً كل ليلة بشكل تلقائي.', 'سیستەمەکە هەموو شەوێک بە شێوەی خۆکار پاشەکەوت دەکرێت.']),
      note: b('كلمة عامة أيضاً: «eğitim sistemi» نظام التعليم.', 'وشەیەکی گشتییە: «eğitim sistemi» سیستەمی پەروەردە.'),
    },
    w('kurulum', 'ku-ru-LUM', 'التثبيت؛ الإعداد', 'دامەزراندن',
      ['Kurulum yaklaşık on dakika sürüyor.', 'ku-ru-LUM yak-la-ŞIK ON da-ki-KA sü-rü-YOR', 'يستغرق التثبيت نحو عشر دقائق.', 'دامەزراندنەکە نزیکەی دە خولەک دەخایەنێت.']),
    {
      ...w('ayar', 'a-YAR', 'ضبط؛ إعداد', 'ڕێکخستن',
        ['Telefonun ayarlarından dili değiştirebilirsin.', 'te-le-fo-NUN a-yar-la-rın-DAN di-Lİ de-ğiş-ti-re-bi-lir-SİN', 'يمكنك تغيير اللغة من إعدادات الهاتف.', 'دەتوانیت لە ڕێکخستنەکانی تەلەفۆنەکەوە زمانەکە بگۆڕیت.']),
      note: b('بصيغة الجمع «ayarlar» هي قائمة «الإعدادات» في الأجهزة.', 'بە کۆ «ayarlar» لیستی ڕێکخستنەکانی ئامێرە.'),
    },
    w('kodlama', 'kod-la-MA', 'البرمجة؛ كتابة الشيفرة', 'کۆدنووسین',
      ['Çocuklar okulda kodlama dersi alıyor.', 'ço-cuk-LAR o-kul-DA kod-la-MA der-Sİ a-lı-YOR', 'يأخذ الأطفال درساً في البرمجة في المدرسة.', 'منداڵان لە قوتابخانە وانەی کۆدنووسین دەخوێنن.']),
    w('komut', 'ko-MUT', 'أمر برمجي', 'فەرمان',
      ['Bu komutu terminale yazman gerekiyor.', 'BU ko-mu-TU ter-mi-na-LE yaz-MAN ge-re-ki-YOR', 'عليك أن تكتب هذا الأمر في الطرفية.', 'پێویستە ئەم فەرمانە لە تێرمیناڵدا بنووسیت.']),
  ]),
  ...pack('technology', 'b1', 'verb', [
    w('test etmek', 'TEST et-mek', 'يختبر', 'تاقی کردنەوە',
      ['Yayına almadan önce her şeyi test ettik.', 'ya-yı-NA al-ma-DAN ÖN-ce HER şe-Yİ TEST et-TİK', 'اختبرنا كل شيء قبل النشر.', 'پێش بڵاوکردنەوە هەموو شتێکمان تاقی کردەوە.']),
    {
      ...w('çalıştırmak', 'ça-lış-tır-MAK', 'يشغّل', 'کارپێکردن',
        ['Programı çalıştırınca ekran karardı.', 'prog-ra-MI ça-lış-tı-rın-CA ek-RAN ka-rar-DI', 'عندما شغّلتُ البرنامج أظلمت الشاشة.', 'کاتێک پرۆگرامەکەم کارپێکرد، شاشەکە ڕەش بوو.']),
      note: b('وتعني أيضاً «يوظّف أو يُشغّل الناس»: «Fabrika yüz kişi çalıştırıyor».', 'هەروەها واتای «کار پێکردنی خەڵک»: «Fabrika yüz kişi çalıştırıyor».'),
    },
    w('kopyalamak', 'kop-ya-la-MAK', 'ينسخ', 'کۆپی کردن',
      ['Metni kopyalayıp e-postaya yapıştırdım.', 'met-Nİ kop-ya-la-YIP e-pos-ta-YA ya-pış-tır-DIM', 'نسختُ النص ولصقته في الرسالة الإلكترونية.', 'دەقەکەم کۆپی کرد و لە ئیمەیڵەکەدا دامنا.']),
  ]),
  ...pack('technology', 'b2', 'noun', [
    w('derleyici', 'der-le-yi-Cİ', 'المصرّف البرمجي', 'کۆمپایلەر',
      ['Derleyici bu satırda bir uyarı veriyor.', 'der-le-yi-Cİ BU sa-tır-DA bir u-ya-RI ve-ri-YOR', 'يعطي المصرّف تحذيراً في هذا السطر.', 'کۆمپایلەرەکە لەم دێڕەدا ئاگادارکردنەوەیەک دەدات.']),
    {
      ...w('sözdizimi', 'söz-di-zi-Mİ', 'قواعد الصياغة البرمجية', 'سینتاکس (ڕستەسازی)',
        ['Kodda küçük bir sözdizimi hatası vardı.', 'kod-DA kü-ÇÜK bir söz-di-zi-Mİ ha-ta-SI var-DI', 'كان في الشيفرة خطأ صغير في الصياغة.', 'لە کۆدەکەدا هەڵەیەکی بچووکی سینتاکس هەبوو.']),
      note: b('وهي في اللسانيات «علم النحو / التركيب».', 'لە زمانەوانیدا واتای «ڕستەسازی» دەدات.'),
    },
    w('istemci', 'is-tem-Cİ', 'العميل (في الشبكات)', 'کلاینت (ڕاژەخواز)',
      ['İstemci sunucuya bir istek gönderir.', 'is-tem-Cİ su-nu-cu-YA bir is-TEK gön-de-RİR', 'يرسل العميل طلباً إلى الخادم.', 'کلاینتەکە داواکارییەک بۆ ڕاژەکار دەنێرێت.']),
    {
      ...w('sorgu', 'sor-GU', 'استعلام', 'کوێری (داواکاریی داتا)',
        ['Bu sorgu veri tabanını çok yavaşlatıyor.', 'BU sor-GU ve-Rİ ta-ba-nı-NI ÇOK ya-vaş-la-tı-YOR', 'هذا الاستعلام يبطئ قاعدة البيانات كثيراً.', 'ئەم کوێرییە بنکەدراوەکە زۆر خاو دەکاتەوە.']),
      note: b('وتعني أيضاً «الاستجواب» لدى الشرطة.', 'هەروەها واتای «لێپرسینەوە»ی پۆلیس دەدات.'),
    },
    w('önbellek', 'ön-bel-LEK', 'ذاكرة التخزين المؤقت', 'بیرگەی کاتی',
      ['Sayfa açılmazsa önbelleği temizle.', 'say-FA a-çıl-MAZ-sa ön-bel-le-Ğİ te-miz-LE', 'إن لم تفتح الصفحة فامسح ذاكرة التخزين المؤقت.', 'ئەگەر لاپەڕەکە نەکرایەوە، بیرگەی کاتی پاک بکەرەوە.']),
    w('yazılım mühendisi', 'ya-zı-LIM mü-hen-di-si', 'مهندس برمجيات', 'ئەندازیاری نەرمەکاڵا',
      ['Kız kardeşim yazılım mühendisi olmak istiyor.', 'KIZ kar-de-ŞİM ya-zı-LIM mü-hen-di-Sİ ol-MAK is-ti-YOR', 'تريد أختي أن تصبح مهندسة برمجيات.', 'خوشکەکەم دەیەوێت ببێتە ئەندازیاری نەرمەکاڵا.']),
    w('sürüm kontrolü', 'sü-RÜM kont-ro-lü', 'التحكّم في الإصدارات', 'کۆنترۆڵی وەشان',
      ['Sürüm kontrolü sayesinde eski kodu geri getirdik.', 'sü-RÜM kont-ro-lü sa-ye-sin-DE es-Kİ ko-DU ge-Rİ ge-tir-DİK', 'بفضل التحكّم في الإصدارات استعدنا الشيفرة القديمة.', 'بەهۆی کۆنترۆڵی وەشانەوە کۆدە کۆنەکەمان گەڕاندەوە.']),
    w('veri bilimi', 've-Rİ bi-li-mi', 'علم البيانات', 'زانستی داتا',
      ['Üniversitede veri bilimi okuyor.', 'ü-ni-ver-si-te-DE ve-Rİ bi-li-Mİ o-ku-YOR', 'يدرس علم البيانات في الجامعة.', 'لە زانکۆ زانستی داتا دەخوێنێت.']),
    w('makine öğrenmesi', 'ma-Kİ-ne öğ-ren-me-si', 'تعلّم الآلة', 'فێربوونی ئامێر',
      ['Makine öğrenmesi büyük miktarda veri gerektirir.', 'ma-Kİ-ne öğ-ren-me-Sİ bü-YÜK mik-tar-DA ve-Rİ ge-rek-ti-RİR', 'يتطلّب تعلّم الآلة كميات كبيرة من البيانات.', 'فێربوونی ئامێر بڕێکی زۆر داتای پێویستە.']),
  ]),
  ...pack('technology', 'b2', 'verb', [
    w('hata ayıklamak', 'ha-TA a-yık-la-MAK', 'يصحّح الأخطاء البرمجية', 'چاککردنەوەی هەڵەکانی کۆد',
      ['Bütün gün hata ayıkladık.', 'bü-TÜN GÜN ha-TA a-yık-la-DIK', 'قضينا اليوم كلّه في تصحيح الأخطاء البرمجية.', 'هەموو ڕۆژەکە هەڵەکانی کۆدمان چاک کردەوە.']),
    {
      ...w('derlemek', 'der-le-MEK', 'يصرّف الشيفرة البرمجية', 'کۆمپایل کردن',
        ['Programı derlemeden önce kaydet.', 'prog-ra-MI der-le-me-DEN ÖN-ce kay-DET', 'احفظ البرنامج قبل أن تصرّفه.', 'پێش کۆمپایلکردن پرۆگرامەکە پاشەکەوت بکە.']),
      note: b('ومعناها العام: «يجمع ويرتّب»، مثل «haberleri derlemek» جمع الأخبار.', 'واتای گشتی: «کۆکردنەوە و ڕێکخستن».'),
    },
  ]),
  ...pack('technology', 'b2', 'adjective', [
    w('açık kaynak', 'a-ÇIK kay-nak', 'مفتوح المصدر', 'سەرچاوەکراوە',
      ['Bu yazılım açık kaynak, ücretsiz kullanabilirsin.', 'BU ya-zı-LIM a-ÇIK kay-nak üc-ret-SİZ kul-la-na-bi-lir-SİN', 'هذا البرنامج مفتوح المصدر، يمكنك استخدامه مجاناً.', 'ئەم نەرمەکاڵایە سەرچاوەکراوەیە، دەتوانیت بەخۆڕایی بەکاری بهێنیت.']),
  ]),
], 'Sorani computing terminology is not standardised — no native reader has checked these terms.');

const SECURITY: VocabItem[] = reviewKurdish([
  ...pack('internet', 'b1', 'noun', [
    {
      ...w('parola', 'pa-RO-la', 'كلمة المرور', 'وشەی نهێنی',
        ['Parolan en az on iki karakter olmalı.', 'pa-ro-LAN EN AZ ON i-Kİ ka-rak-TER ol-ma-LI', 'يجب أن تتكوّن كلمة مرورك من اثني عشر حرفاً على الأقل.', 'وشەی نهێنییەکەت دەبێت لانیکەم دوانزە پیت بێت.']),
      note: b('مرادف «şifre»، وتُفضّلها الأنظمة والمواقع الرسمية.', 'هاوواتای «şifre»یە و ماڵپەڕە فەرمییەکان زیاتر بەکاری دەهێنن.'),
    },
    w('kablosuz ağ', 'kab-lo-SUZ AĞ', 'شبكة لاسلكية', 'تۆڕی بێتەل',
      ['Kafedeki kablosuz ağ şifresiz, dikkatli ol.', 'ka-fe-de-Kİ kab-lo-SUZ AĞ şif-re-SİZ dik-kat-Lİ OL', 'الشبكة اللاسلكية في المقهى بلا كلمة مرور، فكن حذراً.', 'تۆڕی بێتەلی کافێکە وشەی نهێنی نییە، ئاگادار بە.']),
    w('web sitesi', 'WEB si-te-si', 'موقع إلكتروني', 'ماڵپەڕ',
      ['Okulun web sitesinde sınav tarihleri var.', 'o-ku-LUN WEB si-te-sin-DE sı-NAV ta-rih-le-Rİ VAR', 'مواعيد الامتحانات موجودة على موقع المدرسة الإلكتروني.', 'بەرواری تاقیکردنەوەکان لە ماڵپەڕی قوتابخانەکەدا هەیە.']),
    w('dolandırıcı', 'do-lan-dı-rı-CI', 'محتال', 'فێڵباز',
      ['Dolandırıcı kendini banka görevlisi olarak tanıttı.', 'do-lan-dı-rı-CI ken-di-Nİ ban-KA gö-rev-li-Sİ o-la-RAK ta-nıt-TI', 'عرّف المحتال نفسه على أنه موظف في البنك.', 'فێڵبازەکە خۆی وەک کارمەندی بانک ناساند.']),
    w('antivirüs', 'an-ti-vi-RÜS', 'برنامج مكافحة الفيروسات', 'دژەڤایرۆس',
      ['Antivirüs programı şüpheli dosyayı karantinaya aldı.', 'an-ti-vi-RÜS prog-ra-MI şüp-he-Lİ dos-ya-YI ka-ran-ti-na-YA al-DI', 'وضع برنامج مكافحة الفيروسات الملف المشبوه في الحجر.', 'پرۆگرامی دژەڤایرۆس فایلە گوماناوییەکەی خستە کەرەنتینەوە.']),
  ]),
  ...pack('internet', 'b1', 'adjective', [
    w('şüpheli', 'şüp-he-Lİ', 'مشبوه', 'گوماناوی',
      ['Şüpheli bir bağlantıya asla tıklama.', 'şüp-he-Lİ bir bağ-lan-tı-YA AS-la TIK-la-ma', 'لا تنقر أبداً على رابط مشبوه.', 'هەرگیز کرتە لە بەستەرێکی گوماناوی مەکە.']),
  ]),
  ...pack('internet', 'b1', 'verb', [
    w('doğrulamak', 'doğ-ru-la-MAK', 'يتحقّق من', 'پشتڕاست کردنەوە',
      ['Haberi paylaşmadan önce kaynağını doğrula.', 'ha-be-Rİ pay-laş-ma-DAN ÖN-ce kay-na-ğı-NI doğ-ru-LA', 'تحقّق من مصدر الخبر قبل أن تشاركه.', 'پێش هاوبەشکردنی هەواڵەکە، سەرچاوەکەی پشتڕاست بکەرەوە.']),
  ]),
  ...pack('internet', 'b2', 'noun', [
    w('siber saldırı', 'si-BER sal-dı-rı', 'هجوم سيبراني', 'هێرشی سایبەری',
      ['Hastane geçen ay bir siber saldırıya uğradı.', 'has-ta-NE ge-ÇEN AY bir si-BER sal-dı-rı-YA uğ-ra-DI', 'تعرّض المستشفى لهجوم سيبراني الشهر الماضي.', 'نەخۆشخانەکە مانگی ڕابردوو تووشی هێرشێکی سایبەری بوو.']),
    w('kötü amaçlı yazılım', 'kö-TÜ a-maç-lı ya-zı-lım', 'برمجية خبيثة', 'نەرمەکاڵای زیانبەخش',
      ['Bilinmeyen dosyalar kötü amaçlı yazılım içerebilir.', 'bi-lin-me-YEN dos-ya-LAR kö-TÜ a-maç-LI ya-zı-LIM i-çe-re-bi-LİR', 'قد تحتوي الملفات المجهولة على برمجيات خبيثة.', 'لەوانەیە فایلە نەناسراوەکان نەرمەکاڵای زیانبەخشیان تێدابێت.']),
    w('fidye yazılımı', 'fid-YE ya-zı-lı-mı', 'برمجية الفدية', 'نەرمەکاڵای داوای فیدیە',
      ['Fidye yazılımı bütün dosyaları kilitledi.', 'fid-YE ya-zı-lı-MI bü-TÜN dos-ya-la-RI ki-lit-le-Dİ', 'أقفلت برمجية الفدية جميع الملفات.', 'نەرمەکاڵای داوای فیدیە هەموو فایلەکانی قوفڵ کرد.']),
    w('casus yazılım', 'ca-SUS ya-zı-lım', 'برمجية تجسّس', 'نەرمەکاڵای سیخوڕی',
      ['Casus yazılım kullanıcının mesajlarını gizlice okuyordu.', 'ca-SUS ya-zı-LIM kul-la-nı-cı-NIN me-saj-la-rı-NI giz-li-CE o-ku-yor-DU', 'كانت برمجية التجسّس تقرأ رسائل المستخدم سرّاً.', 'نەرمەکاڵای سیخوڕییەکە بە نهێنی نامەکانی بەکارهێنەرەکەی دەخوێندەوە.']),
    {
      ...w('oltalama', 'ol-ta-la-MA', 'التصيّد الاحتيالي', 'فیشینگ (ڕاوکردنی زانیاری)',
        ['Bu e-posta bir oltalama girişimi.', 'BU e-pos-TA bir ol-ta-la-MA gi-ri-şi-Mİ', 'هذه الرسالة محاولة تصيّد احتيالي.', 'ئەم ئیمەیڵە هەوڵێکی فیشینگە.']),
      note: b('من «olta» أي صنّارة الصيد؛ ويُقال أيضاً «kimlik avı».', 'لە «olta» واتە قولاپی ماسیگرتن؛ «kimlik avı»ش دەوترێت.'),
    },
    w('güvenlik duvarı', 'gü-ven-LİK du-va-rı', 'جدار الحماية', 'دیواری ئاگرین',
      ['Güvenlik duvarı tanımadığı bağlantıyı engelledi.', 'gü-ven-LİK du-va-RI ta-nı-ma-dı-ğı bağ-lan-tı-YI en-gel-le-Dİ', 'حجب جدار الحماية الاتصال الذي لم يتعرّف عليه.', 'دیواری ئاگرین ئەو پەیوەندییەی ڕاگرت کە نەیدەناسی.']),
    w('güvenlik açığı', 'gü-ven-LİK a-çı-ğı', 'ثغرة أمنية', 'کەلێنی ئەمنی',
      ['Araştırmacılar tarayıcıda bir güvenlik açığı buldu.', 'a-raş-tır-ma-cı-LAR ta-ra-yı-cı-DA bir gü-ven-LİK a-çı-ĞI bul-DU', 'وجد الباحثون ثغرة أمنية في المتصفّح.', 'توێژەران کەلێنێکی ئەمنییان لە وێبگەڕەکەدا دۆزییەوە.']),
    w('güvenlik yaması', 'gü-ven-LİK ya-ma-sı', 'تحديث أمني (رقعة أمنية)', 'پینەی ئەمنی',
      ['Şirket açığı kapatmak için bir güvenlik yaması yayımladı.', 'şir-KET a-çı-ğı ka-pat-MAK i-ÇİN bir gü-ven-LİK ya-ma-SI ya-yım-la-DI', 'أصدرت الشركة تحديثاً أمنياً لسدّ الثغرة.', 'کۆمپانیاکە پینەیەکی ئەمنی بڵاو کردەوە بۆ داخستنی کەلێنەکە.']),
    w('veri ihlali', 've-Rİ ih-la-li', 'اختراق البيانات', 'دزەپێکردنی داتا',
      ['Veri ihlalinden sonra herkes şifresini değiştirdi.', 've-Rİ ih-la-lin-DEN son-RA her-KES şif-re-si-Nİ de-ğiş-tir-Dİ', 'بعد اختراق البيانات غيّر الجميع كلمات مرورهم.', 'دوای دزەپێکردنی داتاکە، هەموو کەس وشەی نهێنییەکەی خۆی گۆڕی.']),
    w('iki adımlı doğrulama', 'i-Kİ a-dım-lı doğ-ru-la-ma', 'التحقّق بخطوتين', 'پشتڕاستکردنەوەی دوو هەنگاوی',
      ['Hesabını korumak için iki adımlı doğrulamayı aç.', 'he-sa-bı-NI ko-ru-MAK i-ÇİN i-Kİ a-dım-LI doğ-ru-la-ma-YI AÇ', 'فعّل التحقّق بخطوتين لحماية حسابك.', 'بۆ پاراستنی هەژمارەکەت، پشتڕاستکردنەوەی دوو هەنگاوی چالاک بکە.']),
    w('kimlik doğrulama', 'kim-LİK doğ-ru-la-ma', 'التحقّق من الهوية', 'پشتڕاستکردنەوەی ناسنامە',
      ['Bankanın uygulaması yüz tanıma ile kimlik doğrulama yapıyor.', 'ban-ka-NIN uy-gu-la-ma-SI YÜZ ta-nı-MA i-le kim-LİK doğ-ru-la-MA ya-pı-YOR', 'يتحقّق تطبيق البنك من الهوية عن طريق التعرّف على الوجه.', 'ئەپی بانکەکە بە ناسینەوەی ڕوخسار ناسنامە پشتڕاست دەکاتەوە.']),
    w('parola yöneticisi', 'pa-RO-la yö-ne-ti-ci-si', 'مدير كلمات المرور', 'بەڕێوەبەری وشەی نهێنی',
      ['Bir parola yöneticisi kullanırsan hepsini hatırlamak zorunda kalmazsın.', 'bir pa-RO-la yö-ne-ti-ci-Sİ kul-la-nır-SAN hep-si-Nİ ha-tır-la-MAK zo-run-DA kal-MAZ-sın', 'إن استخدمت مدير كلمات مرور فلن تضطر إلى تذكّرها جميعاً.', 'ئەگەر بەڕێوەبەری وشەی نهێنی بەکار بهێنیت، ناچار نابیت هەموویان لەبیر بێت.']),
    w('kişisel veri', 'ki-şi-SEL ve-ri', 'البيانات الشخصية', 'داتای کەسی',
      ['Uygulama kişisel verilerini izinsiz paylaşmamalı.', 'uy-gu-la-MA ki-şi-SEL ve-ri-le-ri-Nİ i-zin-SİZ pay-laş-ma-ma-LI', 'لا ينبغي للتطبيق أن يشارك بياناتك الشخصية دون إذنك.', 'ئەپەکە نابێت بێ مۆڵەت داتا کەسییەکانت هاوبەش بکات.']),
    w('sızma testi', 'sız-MA tes-ti', 'اختبار الاختراق', 'تاقیکردنەوەی دزەکردن',
      ['Banka her yıl bağımsız bir şirkete sızma testi yaptırıyor.', 'ban-KA HER YIL ba-ğım-SIZ bir şir-ke-TE sız-MA tes-Tİ yap-tı-rı-YOR', 'يكلّف البنك كل عام شركة مستقلة بإجراء اختبار اختراق.', 'بانکەکە هەموو ساڵێک کۆمپانیایەکی سەربەخۆ ڕادەسپێرێت تاقیکردنەوەی دزەکردن ئەنجام بدات.']),
    {
      ...w('saldırgan', 'sal-dır-GAN', 'المهاجم', 'هێرشبەر',
        ['Saldırgan sisteme eski bir şifreyle girdi.', 'sal-dır-GAN sis-te-ME es-Kİ bir şif-rey-LE gir-Dİ', 'دخل المهاجم إلى النظام بكلمة مرور قديمة.', 'هێرشبەرەکە بە وشەیەکی نهێنی کۆن چووە ناو سیستەمەکە.']),
      note: b('وهي صفة أيضاً بمعنى «عدواني»: «saldırgan bir köpek».', 'وەک ئاوەڵناویش بە واتای «شەڕانی» دێت.'),
    },
    w('tehdit', 'teh-DİT', 'تهديد', 'هەڕەشە',
      ['Güncellenmeyen yazılımlar ciddi bir tehdit oluşturuyor.', 'gün-cel-len-me-YEN ya-zı-lım-LAR cid-Dİ bir teh-DİT o-luş-tu-ru-YOR', 'تشكّل البرمجيات غير المحدّثة تهديداً جدياً.', 'ئەو نەرمەکاڵایانەی نوێ ناکرێنەوە هەڕەشەیەکی جددی دروست دەکەن.']),
  ]),
  ...pack('internet', 'b2', 'adjective', [
    w('yetkisiz', 'yet-ki-SİZ', 'غير مصرّح به', 'بێ ڕێپێدان',
      ['Sistemde yetkisiz bir giriş tespit edildi.', 'sis-tem-DE yet-ki-SİZ bir gi-RİŞ tes-PİT e-dil-Dİ', 'رُصد دخول غير مصرّح به إلى النظام.', 'چوونەژوورەوەیەکی بێ ڕێپێدان لە سیستەمەکەدا دەستنیشان کرا.']),
  ]),
], 'Sorani security terminology is not standardised — no native reader has checked these terms.');

export const LEX_B33_PROGRAMMING: VocabItem[] = PROGRAMMING;
export const LEX_B33_SECURITY: VocabItem[] = SECURITY;
