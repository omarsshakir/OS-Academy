import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 17 — the C1/C1+ vocabulary of politics and the state as
 * serious Turkish journalism and textbooks use it: systems and ideologies
 * (`kapitalizm`, `sosyalizm`, `milliyetçilik`, `laiklik`), processes of
 * change (`küreselleşme`, `sanayileşme`, `demokratikleşme`), the rule of law
 * (`hukuk devleti`, `kuvvetler ayrılığı`), and the public sphere (`kamu`,
 * `kamusal`, `özel sektör` / `kamu sektörü`).
 */

const SYSTEMS: VocabItem[] = [
  ...pack('society', 'c1', 'noun', [
    {
      ...w('kapitalizm', 'ka-pi-ta-LİZM', 'الرأسمالية', 'سەرمایەداری',
        ['Kapitalizm serbest piyasaya dayanır.', 'ka-pi-ta-LİZM ser-BEST pi-ya-sa-YA da-ya-NIR', 'تقوم الرأسمالية على السوق الحرّة.', 'سەرمایەداری پشت بە بازاڕی ئازاد دەبەستێت.']),
    },
    w('sosyalizm', 'sos-ya-LİZM', 'الاشتراكية', 'سۆسیالیزم',
      ['Sosyalizm, üretim araçlarının toplumsal mülkiyetini savunur.', 'sos-ya-LİZM ü-re-TİM a-raç-la-rı-NIN top-lum-SAL mül-ki-ye-ti-Nİ sa-vu-NUR', 'تدعو الاشتراكية إلى الملكية الاجتماعية لوسائل الإنتاج.', 'سۆسیالیزم داکۆکی لە خاوەندارێتیی کۆمەڵایەتیی ئامرازەکانی بەرهەمهێنان دەکات.']),
    w('milliyetçilik', 'mil-li-yet-çi-LİK', 'القومية', 'نەتەوەپەرستی',
      ['Milliyetçilik on dokuzuncu yüzyılda güçlendi.', 'mil-li-yet-çi-LİK ON do-ku-zun-CU yüz-yıl-DA güç-len-Dİ', 'قويت القومية في القرن التاسع عشر.', 'نەتەوەپەرستی لە سەدەی نۆزدەهەمدا بەهێز بوو.']),
    w('referandum', 're-fe-RAN-dum', 'استفتاء', 'ڕاپرسیی گشتی',
      ['Anayasa değişikliği referanduma götürüldü.', 'a-na-ya-SA de-ği-şik-li-Ğİ re-fe-ran-du-MA gö-tü-rül-DÜ', 'طُرح التعديل الدستوري للاستفتاء.', 'گۆڕانکارییە دەستوورییەکە خرایە ڕاپرسیی گشتییەوە.']),
    {
      ...w('darbe', 'dar-BE', 'انقلاب؛ ضربة', 'کودەتا؛ زەبر',
        ['Ülke geçmişte birkaç askeri darbe yaşadı.', 'ül-KE geç-miş-TE bir-KAÇ as-ke-Rİ dar-BE ya-şa-DI', 'شهدت البلاد عدّة انقلابات عسكرية في الماضي.', 'وڵاتەکە لە ڕابردوودا چەند کودەتایەکی سەربازیی بەخۆیەوە بینی.']),
      note: b('معنى آخر: «ضربة» — «ağır bir darbe aldı» تلقّى ضربة قاسية.', 'واتای تر: زەبر — «ağır bir darbe aldı».'),
    },
    {
      ...w('diktatörlük', 'dik-ta-tör-LÜK', 'ديكتاتورية', 'دیکتاتۆری',
        ['Halk yıllarca diktatörlük altında yaşadı.', 'HALK yıl-lar-CA dik-ta-tör-LÜK al-tın-DA ya-şa-DI', 'عاش الشعب سنوات تحت الديكتاتورية.', 'گەل ساڵانێکی زۆر لە ژێر دیکتاتۆریدا ژیا.']),
      opposite: ['demokrasi'],
    },
  ]),
  ...pack('media', 'c1', 'verb', [
    w('sansürlemek', 'san-sür-le-MEK', 'يُخضع للرقابة', 'سانسۆرکردن',
      ['Yönetim haberin bir kısmını sansürledi.', 'yö-ne-TİM ha-be-RİN BİR kıs-mı-NI san-sür-le-Dİ', 'حجبت الإدارة جزءاً من الخبر.', 'بەڕێوەبەرایەتی بەشێکی هەواڵەکەی سانسۆر کرد.']),
  ]),
  ...pack('society', 'c1plus', 'noun', [
    w('sömürgecilik', 'sö-mür-ge-ci-LİK', 'الاستعمار', 'کۆلۆنیالیزم',
      ['Afrika ülkeleri uzun yıllar sömürgecilikten zarar gördü.', 'AF-ri-ka ül-ke-le-Rİ u-ZUN yıl-LAR sö-mür-ge-ci-lik-TEN za-RAR gör-DÜ', 'تضرّرت البلدان الأفريقية من الاستعمار سنوات طويلة.', 'وڵاتانی ئەفریقا بۆ ماوەی ساڵانێکی زۆر زیانیان لە کۆلۆنیالیزم بینی.']),
  ]),
];

const THE_STATE: VocabItem[] = [
  ...pack('law', 'c1plus', 'noun', [
    w('hukuk devleti', 'hu-KUK dev-le-ti', 'دولة القانون', 'دەوڵەتی یاسا',
      ['Hukuk devletinde kimse yasaların üstünde değildir.', 'hu-KUK dev-le-tin-DE KİM-se ya-sa-la-RIN üs-tün-DE de-ĞİL-dir', 'لا أحد فوق القانون في دولة القانون.', 'لە دەوڵەتی یاسادا کەس لە سەرووی یاساوە نییە.']),
    w('kuvvetler ayrılığı', 'kuv-vet-LER ay-rı-lı-ğı', 'الفصل بين السلطات', 'جیاکردنەوەی دەسەڵاتەکان',
      ['Kuvvetler ayrılığı yasama, yürütme ve yargının bağımsızlığı demektir.', 'kuv-vet-LER ay-rı-lı-ğı ya-sa-MA yü-rüt-ME VE yar-gı-NIN ba-ğım-sız-lı-ĞI de-MEK-tir', 'الفصل بين السلطات يعني استقلال التشريع والتنفيذ والقضاء.', 'جیاکردنەوەی دەسەڵاتەکان واتە سەربەخۆیی یاسادانان و جێبەجێکردن و دادوەری.']),
  ]),
  ...pack('society', 'b2', 'noun', [
    {
      ...w('kamu', 'ka-MU', 'العموم؛ القطاع العام', 'گشتی',
        ['Kamu binalarında sigara içmek yasaktır.', 'ka-MU bi-na-la-rın-DA si-ga-RA iç-MEK ya-SAK-tır', 'التدخين ممنوع في المباني العامة.', 'جگەرەکێشان لە باڵەخانە گشتییەکاندا قەدەغەیە.']),
      note: b('يأتي غالباً في تركيب: «kamu hizmeti» خدمة عامة، و«kamuoyu» الرأي العام.', '«kamu hizmeti» = خزمەتگوزاریی گشتی.'),
    },
  ]),
  ...pack('society', 'c1', 'adjective', [
    w('kamusal', 'ka-mu-SAL', 'عامّ (يخصّ العموم)', 'گشتی',
      ['Parklar herkesin kullanabildiği kamusal alanlardır.', 'park-LAR her-ke-SİN kul-la-na-bil-di-ği ka-mu-SAL a-lan-LAR-dır', 'الحدائق فضاءات عامة يستعملها الجميع.', 'پارکەکان ناوچەی گشتین کە هەمووان دەتوانن بەکاریان بهێنن.']),
  ]),
  ...pack('work', 'b2', 'noun', [
    {
      ...w('özel sektör', 'ö-ZEL sek-tör', 'القطاع الخاص', 'کەرتی تایبەت',
        ['Mezun olunca özel sektörde çalışmak istiyorum.', 'me-ZUN o-lun-CA ö-ZEL sek-tör-DE ça-lış-MAK is-ti-YO-rum', 'أريد العمل في القطاع الخاص بعد التخرّج.', 'دوای دەرچوون دەمەوێت لە کەرتی تایبەتدا کار بکەم.']),
      opposite: ['kamu sektörü'],
    },
  ]),
  ...pack('work', 'c1', 'noun', [
    {
      ...w('kamu sektörü', 'ka-MU sek-tö-rü', 'القطاع العام', 'کەرتی گشتی',
        ['Kamu sektöründe maaşlar daha düzenli ödeniyor.', 'ka-MU sek-tö-rün-DE ma-aş-LAR da-HA dü-zen-Lİ ö-de-ni-YOR', 'تُدفع الرواتب بانتظام أكبر في القطاع العام.', 'لە کەرتی گشتیدا مووچەکان بە ڕێکوپێکی زیاتر دەدرێن.']),
      opposite: ['özel sektör'],
    },
  ]),
];

const CHANGE_AND_RIGHTS: VocabItem[] = reviewKurdish([
  ...pack('society', 'c1', 'noun', [
    {
      ...w('laiklik', 'la-ik-LİK', 'العلمانية', 'عەلمانییەت',
        ['Laiklik, Türkiye Anayasası’nın temel ilkelerinden biridir.', 'la-ik-LİK TÜR-ki-ye a-na-ya-sa-sı-NIN te-MEL il-ke-le-rin-DEN bi-Rİ-dir', 'العلمانية أحد المبادئ الأساسية في دستور تركيا.', 'عەلمانییەت یەکێکە لە بنەما سەرەکییەکانی دەستووری تورکیا.']),
      note: b('من الفرنسية «laïcité»: فصل الدين عن شؤون الدولة.', 'لە فەڕەنسییەوە: جیاکردنەوەی ئایین لە کاروباری دەوڵەت.'),
    },
    w('küreselleşme', 'kü-re-sel-leş-ME', 'العولمة', 'بەجیهانیبوون',
      ['Küreselleşme yerel kültürleri de etkiliyor.', 'kü-re-sel-leş-ME ye-REL kül-tür-le-Rİ DE et-ki-li-YOR', 'تؤثّر العولمة في الثقافات المحلّية أيضاً.', 'بەجیهانیبوون کاریش لە کولتوورە ناوخۆییەکان دەکات.']),
    w('sanayileşme', 'sa-na-yi-leş-ME', 'التصنيع', 'بەپیشەسازیبوون',
      ['Hızlı sanayileşme şehirlere göçü artırdı.', 'hız-LI sa-na-yi-leş-ME şe-hir-le-RE gö-ÇÜ ar-tır-DI', 'زاد التصنيع السريع الهجرة إلى المدن.', 'بەپیشەسازیبوونی خێرا کۆچی بۆ شارەکان زیاد کرد.']),
    w('modernleşme', 'mo-dern-leş-ME', 'التحديث', 'نوێبوونەوە',
      ['Cumhuriyetin ilk yıllarında hızlı bir modernleşme yaşandı.', 'cum-hu-ri-ye-TİN İLK yıl-la-rın-DA hız-LI BİR mo-dern-leş-ME ya-şan-DI', 'شهدت السنوات الأولى من الجمهورية تحديثاً سريعاً.', 'لە ساڵانی یەکەمی کۆماردا نوێبوونەوەیەکی خێرا ڕوویدا.']),
  ]),
  ...pack('society', 'c1plus', 'noun', [
    w('çoğulculuk', 'ço-ğul-cu-LUK', 'التعدّدية', 'فرەیی',
      ['Demokrasi çoğulculuk olmadan işlemez.', 'de-mok-ra-Sİ ço-ğul-cu-LUK OL-ma-dan iş-le-MEZ', 'لا تعمل الديمقراطية دون تعدّدية.', 'دیموکراسی بەبێ فرەیی کار ناکات.']),
    w('demokratikleşme', 'de-mok-ra-tik-leş-ME', 'التحوّل الديمقراطي', 'دیموکراتیزەبوون',
      ['Yeni yasa demokratikleşme yolunda önemli bir adım.', 'ye-Nİ ya-SA de-mok-ra-tik-leş-ME yo-lun-DA ö-nem-Lİ BİR a-DIM', 'القانون الجديد خطوة مهمّة على طريق التحوّل الديمقراطي.', 'یاسا نوێکە هەنگاوێکی گرنگە لە ڕێگای دیموکراتیزەبووندا.']),
    w('sivil itaatsizlik', 'si-VİL i-ta-at-siz-lik', 'العصيان المدني', 'سەرپێچیی مەدەنی',
      ['Gandhi sivil itaatsizliğin en bilinen örneklerinden biridir.', 'GAN-di si-VİL i-ta-at-siz-li-ğin EN bi-li-NEN ör-nek-le-rin-DEN bi-Rİ-dir', 'غاندي من أشهر أمثلة العصيان المدني.', 'گاندی یەکێکە لە ناودارترین نموونەکانی سەرپێچیی مەدەنی.']),
    w('vicdan özgürlüğü', 'vic-DAN öz-gür-lü-ğü', 'حرية الضمير', 'ئازادیی ویژدان',
      ['Anayasa vicdan özgürlüğünü güvence altına alır.', 'a-na-ya-SA vic-DAN öz-gür-lü-ğü-NÜ gü-ven-CE al-tı-NA a-LIR', 'يكفل الدستور حرية الضمير.', 'دەستوور ئازادیی ویژدان مسۆگەر دەکات.']),
  ]),
], 'political and legal abstractions calqued into Sorani; wording flagged for review');

export const LEX_B17_POLITICS: VocabItem[] = [...SYSTEMS, ...THE_STATE, ...CHANGE_AND_RIGHTS];
