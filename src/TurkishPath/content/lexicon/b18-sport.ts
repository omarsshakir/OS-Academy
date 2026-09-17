import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 18 — sport as it is done and watched: athletes and
 * disciplines (`koşucu`, `yüzücü`, `halter`, `okçuluk`, `binicilik`,
 * `dalış`), the exercises of a home workout (`şınav`, `mekik`, `barfiks`),
 * and the football vocabulary of every Turkish match report (`kaleci`,
 * `forvet`, `defans`, `ofsayt`, `korner`, `devre arası`, `tribün`).
 */

const ATHLETES: VocabItem[] = [
  ...pack('sports', 'a2', 'noun', [
    w('koşucu', 'ko-şu-CU', 'عدّاء', 'ڕاکەر',
      ['Kenyalı koşucu yarışı rekor süreyle kazandı.', 'KEN-ya-lı ko-şu-CU ya-rı-ŞI re-KOR sü-rey-LE ka-zan-DI', 'فاز العدّاء الكيني بالسباق بزمن قياسي.', 'ڕاکەرە کینیاییەکە بە کاتێکی پێوانەیی پێشبڕکێکەی بردەوە.']),
    w('yüzücü', 'yü-zü-CÜ', 'سبّاح', 'مەلەوان',
      ['Milli yüzücü olimpiyatlarda madalya aldı.', 'mil-Lİ yü-zü-CÜ o-lim-pi-yat-lar-DA ma-dal-YA al-DI', 'فاز السبّاح الوطني بميدالية في الأولمبياد.', 'مەلەوانی نیشتمانی لە ئۆڵۆمپیاددا مەدالیای بردەوە.']),
    w('jimnastik', 'jim-nas-TİK', 'الجمباز؛ تمارين رياضية', 'جیمناستیک',
      ['Her sabah on dakika jimnastik yapıyorum.', 'HER sa-BAH ON da-ki-KA jim-nas-TİK ya-pı-YO-rum', 'أمارس التمارين الرياضية عشر دقائق كل صباح.', 'هەموو بەیانییەک دە خولەک جیمناستیک دەکەم.']),
    w('sörf', 'SÖRF', 'ركوب الأمواج', 'سێرف',
      ['Yazın Alaçatı’da sörf yapmayı öğrendim.', 'YA-zın a-LA-ça-tı-da SÖRF yap-ma-YI öğ-ren-DİM', 'تعلّمت ركوب الأمواج في ألاتشاتي في الصيف.', 'هاوین لە ئەلاچاتی فێری سێرف بووم.']),
    w('paten', 'pa-TEN', 'زلّاجات (باتيناج)', 'پاتین',
      ['Buz pateni kışın en sevdiğim spor.', 'BUZ pa-te-Nİ KI-şın EN sev-di-ĞİM SPOR', 'التزلّج على الجليد أحبّ رياضة إليّ في الشتاء.', 'پاتینی سەر سەهۆڵ خۆشەویستترین وەرزشی منە لە زستاندا.']),
  ]),
  ...pack('sports', 'b1', 'noun', [
    {
      ...w('maraton', 'ma-ra-TON', 'ماراثون', 'ماراسۆن',
        ['İstanbul Maratonu iki kıtada koşulur.', 'is-TAN-bul ma-ra-to-NU i-Kİ kı-ta-DA ko-şu-LUR', 'يُركض ماراثون إسطنبول في قارّتين.', 'ماراسۆنی ئەستەنبوڵ لە دوو کیشوەردا ڕادەکرێت.']),
      note: b('مجازياً: «maraton gibi bir gün» يوم طويل مرهق.', 'مەجازی: ڕۆژێکی درێژ و ماندووکەر.'),
    },
    {
      ...w('yelken', 'yel-KEN', 'قلع؛ الإبحار الشراعي', 'بادبان',
        ['Kaptan yelkenleri açmamızı söyledi.', 'kap-TAN yel-ken-le-Rİ aç-ma-mı-ZI söy-le-Dİ', 'طلب منا القبطان أن نفتح الأشرعة.', 'کاپتنەکە پێی گوتین بادبانەکان بکەینەوە.']),
      note: b('مجازياً: «yelkenleri suya indirmek» يستسلم.', 'مەجازی: «yelkenleri suya indirmek» = خۆبەدەستەوەدان.'),
    },
    {
      ...w('tırmanış', 'tır-ma-NIŞ', 'تسلّق', 'سەرکەوتن بۆ شاخ',
        ['Zirveye tırmanış altı saat sürdü.', 'zir-ve-YE tır-ma-NIŞ al-TI sa-AT sür-DÜ', 'استغرق التسلّق إلى القمّة ست ساعات.', 'سەرکەوتن بۆ لووتکەکە شەش کاتژمێری خایاند.']),
      note: b('مجازياً: «fiyatlardaki tırmanış» صعود الأسعار.', 'مەجازی: بەرزبوونەوەی نرخ.'),
    },
  ]),
  ...pack('sports', 'b2', 'noun', [
    w('halter', 'hal-TER', 'رفع الأثقال', 'قورسایی هەڵگرتن',
      ['Naim Süleymanoğlu halterde tarih yazdı.', 'na-İM sü-ley-ma-NOĞ-lu hal-ter-DE ta-RİH yaz-DI', 'صنع نعيم سليمان أوغلو التاريخ في رفع الأثقال.', 'نەعیم سولەیمان ئۆغڵو لە قورسایی هەڵگرتندا مێژووی نووسی.']),
    w('okçuluk', 'ok-çu-LUK', 'الرماية بالقوس', 'تیرئەندازی',
      ['Okçuluk Osmanlı döneminde çok yaygındı.', 'ok-çu-LUK OS-man-lı dö-ne-min-DE ÇOK yay-GIN-dı', 'كانت الرماية بالقوس منتشرة جداً في العهد العثماني.', 'تیرئەندازی لە سەردەمی عوسمانیدا زۆر باو بوو.']),
    w('binicilik', 'bi-ni-ci-LİK', 'ركوب الخيل (رياضة)', 'ئەسپسواری',
      ['Kızım binicilik dersleri alıyor.', 'kı-ZIM bi-ni-ci-LİK ders-le-Rİ a-lı-YOR', 'تأخذ ابنتي دروساً في ركوب الخيل.', 'کچەکەم وانەی ئەسپسواری وەردەگرێت.']),
  ]),
];

const FOOTBALL: VocabItem[] = [
  ...pack('sports', 'a2', 'noun', [
    w('kaleci', 'ka-le-Cİ', 'حارس المرمى', 'گۆڵپارێز',
      ['Kaleci penaltıyı kurtardı.', 'ka-le-Cİ pe-nal-tı-YI kur-tar-DI', 'صدّ الحارس ضربة الجزاء.', 'گۆڵپارێزەکە پەناڵتییەکەی ڕزگار کرد.']),
  ]),
  ...pack('sports', 'b1', 'noun', [
    w('devre arası', 'dev-RE a-ra-sı', 'الاستراحة بين الشوطين', 'پشووی نێوان دوو نیوە',
      ['Devre arasında skor bir bir berabere.', 'dev-RE a-ra-sın-DA SKOR BİR BİR be-ra-be-RE', 'النتيجة التعادل واحد لواحد في الاستراحة بين الشوطين.', 'لە پشووی نێوان دوو نیوەدا ئەنجامەکە یەک بە یەک یەکسانە.']),
  ]),
  ...pack('sports', 'b2', 'noun', [
    w('tribün', 'tri-BÜN', 'مدرّج', 'جێگای بینەران',
      ['Tribünler maç başlamadan doldu.', 'tri-bün-LER MAÇ baş-la-ma-DAN dol-DU', 'امتلأت المدرّجات قبل بدء المباراة.', 'جێگای بینەران پێش دەستپێکردنی یارییەکە پڕ بوو.']),
    w('ofsayt', 'of-SAYT', 'تسلّل', 'ئۆفسایت',
      ['Hakem golü ofsayt gerekçesiyle iptal etti.', 'ha-KEM gö-LÜ of-SAYT ge-rek-çe-siy-LE ip-TAL et-Tİ', 'ألغى الحكم الهدف بداعي التسلّل.', 'دادوەرەکە گۆڵەکەی بە بیانووی ئۆفسایت هەڵوەشاندەوە.']),
    w('korner', 'KOR-ner', 'ركلة ركنية', 'کۆرنەر',
      ['Takım kornerden gol attı.', 'ta-KIM kor-ner-DEN GOL at-TI', 'سجّل الفريق هدفاً من ركلة ركنية.', 'تیپەکە لە کۆرنەرەوە گۆڵێکی تۆمار کرد.']),
    w('forvet', 'for-VET', 'مهاجم (في كرة القدم)', 'هێرشبەر',
      ['Takımın yeni forveti ilk maçında iki gol attı.', 'ta-kı-MIN ye-Nİ for-ve-Tİ İLK ma-çın-DA i-Kİ GOL at-TI', 'سجّل مهاجم الفريق الجديد هدفين في أول مباراة له.', 'هێرشبەرە نوێیەکەی تیپەکە لە یەکەم یاریدا دوو گۆڵی تۆمار کرد.']),
    {
      ...w('defans', 'de-FANS', 'دفاع (في الرياضة)', 'بەرگری',
        ['Takımın defansı bu sezon çok zayıf.', 'ta-kı-MIN de-fan-SI BU se-ZON ÇOK za-YIF', 'دفاع الفريق ضعيف جداً هذا الموسم.', 'بەرگریی تیپەکە ئەم وەرزە زۆر لاوازە.']),
      note: b('مرادفه التركي «savunma».', 'هاوواتای تورکی «savunma».'),
    },
  ]),
];

const WORKOUT: VocabItem[] = reviewKurdish([
  ...pack('sports', 'a2', 'noun', [
    w('kaykay', 'kay-KAY', 'لوح التزلّج', 'تەختەی خلیسکێنە',
      ['Parkta gençler kaykay yapıyor.', 'park-TA genç-LER kay-KAY ya-pı-YOR', 'يمارس الشباب التزلّج على اللوح في الحديقة.', 'گەنجەکان لە پارکەکەدا تەختەی خلیسکێنە دەکەن.']),
  ]),
  ...pack('sports', 'b1', 'noun', [
    w('dalış', 'da-LIŞ', 'الغوص', 'ژێرئاوکەوتن',
      ['Kaş’ta dalış yapıp mercanları gördük.', 'KAŞ-ta da-LIŞ ya-PIP mer-can-la-RI gör-DÜK', 'غصنا في كاش ورأينا المرجان.', 'لە کاش ژێرئاوکەوتنمان کرد و مەرجانەکانمان بینی.']),
    {
      ...w('şınav', 'şı-NAV', 'تمرين الضغط', 'پووشئەپ',
        ['Her gün yirmi şınav çekiyorum.', 'HER GÜN yir-Mİ şı-NAV çe-ki-YO-rum', 'أؤدّي عشرين تمرين ضغط كل يوم.', 'هەموو ڕۆژێک بیست پووشئەپ دەکەم.']),
      note: b('يأتي مع «çekmek»: «şınav çekmek».', 'لەگەڵ «çekmek» دێت.'),
    },
    {
      ...w('mekik', 'me-KİK', 'تمرين البطن؛ مكّوك', 'ڕاهێنانی سک',
        ['Karın kasları için mekik çekmek faydalı.', 'ka-RIN kas-la-RI i-ÇİN me-KİK çek-MEK fay-da-LI', 'تمارين البطن مفيدة لعضلات البطن.', 'ڕاهێنانی سک بۆ ماسولکەکانی سک بەسوودە.']),
      note: b('معنى آخر: «مكّوك النسيج»؛ ومنه «mekik dokumak» يروح ويجيء كثيراً.', 'واتای تر: ماکووی چنین.'),
    },
  ]),
  ...pack('sports', 'b2', 'noun', [
    w('barfiks', 'bar-FİKS', 'تمرين العقلة', 'ڕاهێنانی هەڵکێشان',
      ['Parktaki demir çubukta barfiks çekiyor.', 'park-ta-Kİ de-MİR çu-buk-TA bar-FİKS çe-ki-YOR', 'يؤدّي تمرين العقلة على القضيب الحديدي في الحديقة.', 'لەسەر شیشە ئاسنەکەی پارکەکە ڕاهێنانی هەڵکێشان دەکات.']),
  ]),
], 'Sorani for fitness and board-sport terms is not settled; loanwords or descriptions used');

export const LEX_B18_SPORT: VocabItem[] = [...ATHLETES, ...FOOTBALL, ...WORKOUT];
