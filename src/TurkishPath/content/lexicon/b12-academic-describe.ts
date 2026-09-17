import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 12 — the verbs, adjectives and connectors of academic and
 * analytical Turkish: how research is done (`gözlemlemek`, `çözümlemek`,
 * `saptamak`, `ortaya koymak`), how it is described (`niteliksel` /
 * `niceliksel`, `birincil` / `ikincil`, `soyut` / `somut`), and how a
 * paragraph turns (`gerçi`, `madem`, `bunun yanı sıra`, `görünüşe göre`).
 */

const VERBS: VocabItem[] = [
  ...pack('academic', 'b1', 'verb', [
    w('hesaplamak', 'he-sap-la-MAK', 'يحسب', 'هەژمارکردن',
      ['Tatilin toplam masrafını hesapladım.', 'ta-ti-LİN top-LAM mas-ra-fı-NI he-sap-la-DIM', 'حسبت التكلفة الإجمالية للعطلة.', 'تێچووی گشتیی پشووەکەم هەژمار کرد.']),
  ]),
  ...pack('academic', 'b2', 'verb', [
    w('gözlemlemek', 'göz-lem-le-MEK', 'يراقب، يلاحظ', 'چاودێریکردن',
      ['Öğrenciler bir hafta boyunca kuşları gözlemledi.', 'öğ-ren-ci-LER BİR haf-TA bo-yun-CA kuş-la-RI göz-lem-le-Dİ', 'راقب الطلاب الطيور مدة أسبوع.', 'قوتابییەکان بۆ ماوەی هەفتەیەک چاودێری باڵندەکانیان کرد.']),
    {
      ...w('uyarlamak', 'u-yar-la-MAK', 'يقتبس؛ يكيّف', 'گونجاندن',
        ['Yönetmen romanı sinemaya uyarladı.', 'yö-net-MEN ro-ma-NI si-ne-ma-YA u-yar-la-DI', 'اقتبس المخرج الرواية للسينما.', 'دەرهێنەرەکە ڕۆمانەکەی بۆ سینەما گونجاند.']),
      note: b('معنى آخر: «يكيّف» — «programı öğrencilere uyarlamak» يكيّف البرنامج مع الطلاب.', 'واتای تر: گونجاندن لەگەڵ کەسێک.'),
    },
  ]),
  ...pack('academic', 'c1', 'verb', [
    {
      ...w('çözümlemek', 'çö-züm-le-MEK', 'يحلّل', 'شیکردنەوە',
        ['Araştırmacılar verileri istatistiksel olarak çözümledi.', 'a-raş-tır-ma-cı-LAR ve-ri-le-Rİ is-ta-tis-tik-SEL o-la-RAK çö-züm-le-Dİ', 'حلّل الباحثون البيانات إحصائياً.', 'توێژەران داتاکانیان بە شێوەی ئاماری شیکردەوە.']),
      note: b('مرادف «analiz etmek» وأكثر أكاديمية.', 'هاوواتای «analiz etmek»ە.'),
    },
    {
      ...w('ortaya koymak', 'or-ta-YA koy-mak', 'يُبرز، يكشف', 'دەرخستن',
        ['Rapor, sorunun nedenlerini açıkça ortaya koyuyor.', 'ra-POR so-ru-NUN ne-den-le-ri-Nİ a-ÇIK-ça or-ta-YA ko-yu-YOR', 'يكشف التقرير أسباب المشكلة بوضوح.', 'ڕاپۆرتەکە بە ڕوونی هۆکارەکانی کێشەکە دەردەخات.']),
      note: b('متعدٍّ، ولازمه «ortaya çıkmak» يظهر.', 'تێپەڕی «ortaya çıkmak»ە.'),
    },
    {
      ...w('saptamak', 'sap-ta-MAK', 'يحدّد، يرصد', 'دەستنیشانکردن',
        ['Uzmanlar sızıntının kaynağını saptadı.', 'uz-man-LAR sı-zın-tı-NIN kay-na-ğı-NI sap-ta-DI', 'حدّد الخبراء مصدر التسرّب.', 'پسپۆڕان سەرچاوەی دزەکردنەکەیان دەستنیشان کرد.']),
      note: b('مرادف «tespit etmek».', 'هاوواتای «tespit etmek».'),
    },
    w('pekiştirmek', 'pe-kiş-tir-MEK', 'يعزّز، يرسّخ', 'چەسپاندن',
      ['Bu alıştırmalar öğrendiklerinizi pekiştirecek.', 'BU a-lış-tır-ma-LAR öğ-ren-dik-le-ri-ni-Zİ pe-kiş-ti-re-CEK', 'ستعزّز هذه التمارين ما تعلّمتموه.', 'ئەم ڕاهێنانانە ئەوەی فێربوون دەچەسپێنن.']),
  ]),
  ...pack('verbs', 'b2', 'verb', [
    w('dönüştürmek', 'dö-nüş-tür-MEK', 'يحوّل', 'گۆڕین',
      ['Eski fabrikayı bir sanat merkezine dönüştürdüler.', 'es-Kİ fab-ri-ka-YI BİR sa-NAT mer-ke-zi-NE dö-nüş-tür-dü-LER', 'حوّلوا المصنع القديم إلى مركز فنّي.', 'کارگە کۆنەکەیان کرد بە سەنتەرێکی هونەری.']),
  ]),
  ...pack('formal', 'c1', 'verb', [
    w('sağlamlaştırmak', 'sağ-lam-laş-tır-MAK', 'يمتّن، يوطّد', 'پتەوکردن',
      ['İki ülke dostluk bağlarını sağlamlaştırmak istiyor.', 'i-Kİ ül-KE dost-LUK bağ-la-rı-NI sağ-lam-laş-tır-MAK is-ti-YOR', 'يريد البلدان توطيد روابط الصداقة.', 'هەردوو وڵات دەیانەوێت پەیوەندییەکانی دۆستایەتی پتەو بکەن.']),
  ]),
];

const DESCRIBE: VocabItem[] = [
  ...pack('science', 'b1', 'adjective', [
    w('bilimsel', 'bi-lim-SEL', 'علمي', 'زانستی',
      ['Bu iddianın bilimsel bir dayanağı yok.', 'BU id-di-a-NIN bi-lim-SEL BİR da-ya-na-ĞI YOK', 'لا يوجد أساس علمي لهذا الادّعاء.', 'ئەم بانگەشەیە هیچ بنەمایەکی زانستیی نییە.']),
  ]),
  ...pack('science', 'c1', 'adjective', [
    w('deneysel', 'de-ney-SEL', 'تجريبي', 'ئەزموونی',
      ['Yeni ilaç henüz deneysel aşamada.', 'ye-Nİ i-LAÇ he-NÜZ de-ney-SEL a-şa-ma-DA', 'لا يزال الدواء الجديد في المرحلة التجريبية.', 'دەرمانە نوێیەکە هێشتا لە قۆناغی ئەزموونیدایە.']),
  ]),
  ...pack('academic', 'c1', 'adjective', [
    w('sistematik', 'sis-te-ma-TİK', 'منهجي', 'سیستەماتیک',
      ['Sistematik çalışmadan başarı gelmez.', 'sis-te-ma-TİK ça-lış-ma-DAN ba-şa-RI GEL-mez', 'لا يأتي النجاح دون عمل منهجي.', 'بەبێ کاری سیستەماتیک سەرکەوتن نایەت.']),
    {
      ...w('niteliksel', 'ni-te-lik-SEL', 'نوعي', 'چۆنایەتی',
        ['Araştırmada niteliksel yöntemler kullanıldı.', 'a-raş-tır-ma-DA ni-te-lik-SEL yön-tem-LER kul-la-nıl-DI', 'استُخدمت مناهج نوعية في البحث.', 'لە توێژینەوەکەدا ڕێگای چۆنایەتی بەکارهات.']),
      opposite: ['niceliksel'],
    },
    {
      ...w('niceliksel', 'ni-ce-lik-SEL', 'كمّي', 'چەندایەتی',
        ['Anket sonuçları niceliksel verilere dönüştürüldü.', 'an-KET so-nuç-la-RI ni-ce-lik-SEL ve-ri-le-RE dö-nüş-tü-rül-DÜ', 'حُوّلت نتائج الاستبيان إلى بيانات كمّية.', 'ئەنجامەکانی ڕاپرسییەکە کران بە داتای چەندایەتی.']),
      opposite: ['niteliksel'],
    },
    w('istatistiksel', 'is-ta-tis-tik-SEL', 'إحصائي', 'ئاماری',
      ['Aradaki fark istatistiksel olarak anlamlı değil.', 'a-ra-da-Kİ FARK is-ta-tis-tik-SEL o-la-RAK an-lam-LI de-ĞİL', 'الفرق بينهما ليس ذا دلالة إحصائية.', 'جیاوازییەکە لە ڕووی ئامارییەوە واتادار نییە.']),
    {
      ...w('ikincil', 'i-kin-CİL', 'ثانوي', 'لاوەکی',
        ['Bu konu şimdilik ikincil önemde.', 'BU ko-NU şim-di-LİK i-kin-CİL ö-nem-DE', 'هذه المسألة ذات أهمية ثانوية حالياً.', 'ئەم بابەتە بۆ ئێستا گرنگییەکی لاوەکیی هەیە.']),
      opposite: ['birincil'],
      note: b('«ikincil kaynak» مصدر ثانوي في البحث.', '«ikincil kaynak» = سەرچاوەی لاوەکی.'),
    },
    {
      ...w('birincil', 'bi-rin-CİL', 'أوّلي، أساسي', 'سەرەتایی',
        ['Tarihçiler birincil kaynaklara dayanır.', 'ta-rih-çi-LER bi-rin-CİL kay-nak-la-RA da-ya-NIR', 'يعتمد المؤرّخون على المصادر الأوّلية.', 'مێژوونووسان پشت بە سەرچاوە سەرەتاییەکان دەبەستن.']),
      opposite: ['ikincil'],
    },
  ]),
  ...pack('academic', 'c1', 'adverb', [
    {
      ...w('derinlemesine', 'de-rin-le-me-si-NE', 'بعمق، بتعمّق', 'بە قووڵی',
        ['Bu konuyu derinlemesine incelememiz gerekiyor.', 'BU ko-nu-YU de-rin-le-me-si-NE in-ce-le-me-MİZ ge-re-ki-YOR', 'يجب أن ندرس هذا الموضوع بعمق.', 'پێویستە بە قووڵی لەم بابەتە بکۆڵینەوە.']),
      note: b('يأتي صفةً أيضاً: «derinlemesine bir analiz» تحليل معمّق.', 'وەک ئاوەڵناویش: «derinlemesine bir analiz».'),
    },
  ]),
  ...pack('philosophy', 'b2', 'adjective', [
    {
      ...w('soyut', 'so-YUT', 'مجرّد', 'مەعنەوی',
        ['Özgürlük soyut bir kavramdır.', 'öz-gür-LÜK so-YUT BİR kav-RAM-dır', 'الحرية مفهوم مجرّد.', 'ئازادی چەمکێکی مەعنەوییە.']),
      opposite: ['somut'],
      note: b('في القواعد: «soyut isim» اسم معنى.', '«soyut isim» = ناوی واتایی.'),
    },
    {
      ...w('somut', 'so-MUT', 'ملموس', 'بەرجەستە',
        ['Bize somut bir örnek verebilir misiniz?', 'bi-ZE so-MUT BİR ör-NEK ve-re-bi-LİR mi-si-niz', 'هل يمكنكم أن تعطونا مثالاً ملموساً؟', 'دەتوانن نموونەیەکی بەرجەستەمان پێ بدەن؟']),
      opposite: ['soyut'],
      note: b('«somut adım» خطوة ملموسة.', '«somut adım» = هەنگاوی بەرجەستە.'),
    },
    w('evrensel', 'ev-ren-SEL', 'عالمي، كوني', 'گەردوونی',
      ['Müzik evrensel bir dildir.', 'mü-ZİK ev-ren-SEL BİR DİL-dir', 'الموسيقى لغة عالمية.', 'مۆسیقا زمانێکی گەردوونییە.']),
  ]),
  ...pack('adjectives', 'b2', 'adjective', [
    {
      ...w('sınırlı', 'sı-nır-LI', 'محدود', 'سنووردار',
        ['Zamanımız sınırlı, hızlı karar vermeliyiz.', 'za-ma-nı-MIZ sı-nır-LI hız-LI ka-RAR ver-me-Lİ-yiz', 'وقتنا محدود، يجب أن نقرّر بسرعة.', 'کاتمان سنووردارە، دەبێت خێرا بڕیار بدەین.']),
      opposite: ['sınırsız'],
    },
    {
      ...w('sınırsız', 'sı-nır-SIZ', 'غير محدود', 'بێسنوور',
        ['Bu tarifede internet sınırsız.', 'BU ta-ri-fe-DE in-ter-NET sı-nır-SIZ', 'الإنترنت غير محدود في هذه الباقة.', 'لەم پاکێجەدا ئینتەرنێت بێسنوورە.']),
      opposite: ['sınırlı'],
    },
    {
      ...w('doğrudan', 'doğ-ru-DAN', 'مباشر', 'ڕاستەوخۆ',
        ['Müdürle doğrudan konuşmak istiyorum.', 'mü-dür-LE doğ-ru-DAN ko-nuş-MAK is-ti-YO-rum', 'أريد أن أتكلّم مع المدير مباشرةً.', 'دەمەوێت ڕاستەوخۆ لەگەڵ بەڕێوەبەرەکە قسە بکەم.']),
      note: b('صفةً وظرفاً: «doğrudan uçuş» رحلة مباشرة؛ ومرادفها «dolaysız».', 'ئاوەڵناو و ئاوەڵکار: «doğrudan uçuş».'),
    },
  ]),
  ...pack('adjectives', 'c1', 'adjective', [
    {
      ...w('kısmi', 'kıs-Mİ', 'جزئي', 'بەشەکی',
        ['Bölgede kısmi elektrik kesintisi yaşanıyor.', 'böl-ge-DE kıs-Mİ e-lek-TRİK ke-sin-ti-si ya-şa-nı-YOR', 'تشهد المنطقة انقطاعاً جزئياً للكهرباء.', 'ناوچەکە بڕانی بەشەکیی کارەبا بەخۆیەوە دەبینێت.']),
      note: b('صورة الصفة من «kısmen» جزئياً.', 'شێوەی ئاوەڵناوی «kısmen»ە.'),
    },
  ]),
  ...pack('society', 'b2', 'adjective', [
    w('bölgesel', 'böl-ge-SEL', 'إقليمي', 'هەرێمی',
      ['Bölgesel mutfaklar Türkiye’de çok çeşitlidir.', 'böl-ge-SEL mut-fak-LAR TÜR-ki-ye-de ÇOK çe-şit-Lİ-dir', 'المطابخ الإقليمية متنوّعة جداً في تركيا.', 'چێشتخانە هەرێمییەکان لە تورکیا زۆر جۆراوجۆرن.']),
  ]),
];

const CONNECTORS: VocabItem[] = [
  ...pack('function', 'b1', 'conjunction', [
    {
      ...w('sanki', 'SAN-ki', 'كأنّ', 'وەک ئەوەی',
        ['Sanki beni hiç tanımıyormuş gibi davrandı.', 'SAN-ki be-Nİ HİÇ ta-NI-mı-yor-muş gi-Bİ dav-ran-DI', 'تصرّف كأنّه لا يعرفني أبداً.', 'وا ڕەفتاری کرد وەک ئەوەی هەرگیز نەمناسێت.']),
      note: b('يأتي كثيراً مع «gibi» في آخر الجملة: «sanki... gibi».', 'زۆرجار لەگەڵ «gibi» لە کۆتایی ڕستەدا دێت.'),
    },
  ]),
  ...pack('function', 'b2', 'conjunction', [
    {
      ...w('gerçi', 'GER-çi', 'صحيح أنّ... (لكن)', 'هەرچەندە',
        ['Film güzeldi, gerçi biraz uzundu.', 'FİLM gü-zel-Dİ GER-çi bi-RAZ u-zun-DU', 'كان الفيلم جميلاً، صحيح أنه طويل بعض الشيء.', 'فیلمەکە جوان بوو، هەرچەندە کەمێک درێژ بوو.']),
      note: b('يُقرّ بشيء ثم يستدرك: «gerçi pahalı ama kaliteli» صحيح أنه غالٍ لكنه جيّد.', 'دانپێدانانە و دواتر «بەڵام» دێت.'),
    },
    {
      ...w('madem', 'MA-dem', 'ما دام', 'مادامەکی',
        ['Madem bu kadar istiyorsun, git.', 'MA-dem BU ka-DAR is-ti-YOR-sun GİT', 'ما دمت تريد ذلك إلى هذا الحدّ، فاذهب.', 'مادامەکی ئەوەندە دەتەوێت، بڕۆ.']),
      note: b('من العربية «ما دام»، ويأتي أيضاً «madem ki».', 'هەروەها «madem ki».'),
    },
  ]),
  ...pack('function', 'c1', 'conjunction', [
    w('bunun yanı sıra', 'BU-nun ya-NI sı-ra', 'إضافةً إلى ذلك', 'جگە لەمەش',
      ['Şirket maaş veriyor; bunun yanı sıra ulaşım da sağlıyor.', 'şir-KET ma-AŞ ve-ri-YOR BU-nun ya-NI sı-ra u-la-ŞIM DA sağ-lı-YOR', 'تعطي الشركة راتباً، وإضافةً إلى ذلك توفّر المواصلات.', 'کۆمپانیاکە مووچە دەدات؛ جگە لەمەش گواستنەوەش دابین دەکات.']),
  ]),
  ...pack('function', 'b2', 'adverb', [
    w('büyük ölçüde', 'bü-YÜK öl-çü-de', 'إلى حدّ كبير', 'تا ڕادەیەکی زۆر',
      ['Proje büyük ölçüde tamamlandı.', 'pro-JE bü-YÜK öl-çü-de ta-mam-lan-DI', 'اكتمل المشروع إلى حدّ كبير.', 'پرۆژەکە تا ڕادەیەکی زۆر تەواو بوو.']),
    w('açıkça', 'a-ÇIK-ça', 'بوضوح، صراحةً', 'بە ئاشکرا',
      ['Ne düşündüğünü açıkça söyle.', 'NE dü-şün-dü-ğü-NÜ a-ÇIK-ça SÖY-le', 'قل ما تفكّر فيه بصراحة.', 'بە ئاشکرا بڵێ چی بیر دەکەیتەوە.']),
    w('görünüşe göre', 'gö-rü-nü-ŞE gö-re', 'على ما يبدو', 'وا دیارە',
      ['Görünüşe göre bugün yağmur yağacak.', 'gö-rü-nü-ŞE gö-re bu-GÜN yağ-MUR ya-ğa-CAK', 'على ما يبدو ستمطر اليوم.', 'وا دیارە ئەمڕۆ باران دەبارێت.']),
  ]),
  ...pack('function', 'c1', 'adverb', [
    w('adeta', 'A-de-ta', 'كأنّه، يكاد', 'هەر وەک',
      ['Salon adeta bir düğün yerine dönmüştü.', 'sa-LON A-de-ta BİR dü-ĞÜN ye-ri-NE dön-MÜŞ-tü', 'تحوّلت القاعة كأنها صالة أفراح.', 'هۆڵەکە هەر وەک شوێنی ئاهەنگی لێهاتبوو.']),
    {
      ...w('esasen', 'e-SA-sen', 'في الأساس، أصلاً', 'لە بنەڕەتدا',
        ['Esasen bu fikri ben önermiştim.', 'e-SA-sen BU fik-Rİ BEN ö-ner-MİŞ-tim', 'في الأساس، أنا من اقترح هذه الفكرة.', 'لە بنەڕەتدا من ئەم بیرۆکەیەم پێشنیار کردبوو.']),
      note: b('مرادف «aslında» وأرسمى منه.', 'هاوواتای «aslında»یە و فەرمیترە.'),
    },
  ]),
];

export const LEX_B12_ACADEMIC_DESCRIBE: VocabItem[] = [...VERBS, ...DESCRIBE, ...CONNECTORS];
