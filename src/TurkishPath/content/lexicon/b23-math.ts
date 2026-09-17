import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 23 — the shapes and quantities of school mathematics,
 * chosen for the ones that also live outside the classroom: `küp` is a
 * sugar cube, `silindir` an engine cylinder, `grafik` the chart in a news
 * report, `dik` a steep hill, `paralel` a parallel universe.
 */

const SOLIDS: VocabItem[] = [
  ...pack('math', 'b1', 'noun', [
    {
      ...w('küre', 'kü-RE', 'كرة (مجسّم)', 'گۆی',
        ['Dünya tam bir küre değil.', 'dün-YA TAM BİR kü-RE de-ĞİL', 'الأرض ليست كرة تامّة.', 'زەوی بە تەواوی گۆی نییە.']),
      note: b('ومنها «yerküre» الكرة الأرضية و«yarım küre» نصف الكرة.', '«yerküre»، «yarım küre».'),
    },
    {
      ...w('küp', 'KÜP', 'مكعّب', 'کیوب',
        ['Zarın şekli küptür.', 'za-RIN şek-Lİ küp-TÜR', 'شكل حجر النرد مكعّب.', 'شێوەی تاشەبەردی یارییەکە کیوبە.']),
      note: b('ومنها «küp şeker» مكعّب السكر؛ وفي الحساب: القوّة الثالثة.', '«küp şeker» = پارووی شەکر.'),
    },
    w('yarıçap', 'ya-rı-ÇAP', 'نصف القطر', 'نیوەتیرە',
      ['Dairenin yarıçapı beş santimetre.', 'da-i-re-NİN ya-rı-ça-PI BEŞ san-ti-met-RE', 'نصف قطر الدائرة خمسة سنتيمترات.', 'نیوەتیرەی بازنەکە پێنج سەنتیمەترە.']),
    {
      ...w('hacim', 'ha-CİM', 'حجم', 'قەبارە',
        ['Kutunun hacmini hesapladık.', 'ku-tu-NUN hac-mi-Nİ he-sap-la-DIK', 'حسبنا حجم الصندوق.', 'قەبارەی سندوقەکەمان ژماردەوە.']),
      note: b('تسقط الحركة عند الإضافة: «hacmi»؛ ومنها «iş hacmi» حجم العمل.', 'لە زیادکردندا: «hacmi».'),
    },
  ]),
  ...pack('math', 'b2', 'noun', [
    w('koni', 'ko-Nİ', 'مخروط', 'مەخرووت',
      ['Dondurma külahı koni biçiminde.', 'don-dur-MA kü-la-HI ko-Nİ bi-çi-min-DE', 'قمع البوظة على شكل مخروط.', 'قوونی بەستەنییەکە بە شێوەی مەخرووتە.']),
    {
      ...w('silindir', 'si-lin-DİR', 'أسطوانة', 'ئوستوانە',
        ['Konserve kutusu silindir şeklinde.', 'kon-ser-VE ku-tu-SU si-lin-DİR şek-lin-DE', 'علبة المعلّبات على شكل أسطوانة.', 'قوتووی کۆنسێرڤەکە بە شێوەی ئوستوانەیە.']),
      note: b('وهي أسطوانة المحرّك أيضاً: «dört silindirli motor».', 'ئوستوانەی بزوێنەریش: «dört silindirli motor».'),
    },
  ]),
  ...pack('math', 'c1', 'noun', [
    w('prizma', 'priz-MA', 'موشور', 'پریزما',
      ['Işık prizmadan geçince renklere ayrılır.', 'I-ŞIK priz-ma-DAN ge-çin-CE renk-le-RE ay-rı-LIR', 'ينقسم الضوء إلى ألوان حين يمرّ بالموشور.', 'ڕووناکی کاتێک بە پریزمادا تێدەپەڕێت بۆ ڕەنگەکان دابەش دەبێت.']),
  ]),
];

const QUANTITIES: VocabItem[] = [
  ...pack('science', 'b1', 'noun', [
    {
      ...w('formül', 'for-MÜL', 'صيغة، قانون رياضي', 'فۆرموول',
        ['Alanı bulmak için formülü kullandık.', 'a-la-NI bul-MAK i-ÇİN for-mü-LÜ kul-lan-DIK', 'استعملنا القانون لإيجاد المساحة.', 'بۆ دۆزینەوەی ڕووبەرەکە فۆرموولەکەمان بەکارهێنا.']),
      note: b('ومجازياً: «mutluluğun formülü» وصفة السعادة.', 'مەجازی: «mutluluğun formülü».'),
    },
    w('yüzey', 'yü-ZEY', 'سطح', 'ڕوو',
      ['Suyun yüzeyinde yapraklar yüzüyor.', 'su-YUN yü-ze-yin-DE yap-rak-LAR yü-zü-YOR', 'تطفو الأوراق على سطح الماء.', 'گەڵاکان لەسەر ڕووی ئاوەکە مەلە دەکەن.']),
  ]),
  ...pack('math', 'a2', 'noun', [
    {
      ...w('kenar', 'ke-NAR', 'ضلع؛ حافّة', 'کەنار',
        ['Bu şeklin kaç kenarı var?', 'BU şek-LİN KAÇ ke-na-RI VAR', 'كم ضلعاً لهذا الشكل؟', 'ئەم شێوەیە چەند کەنارێکی هەیە؟']),
      note: b('ومعناها اليومي «الحافّة، الجانب»: «masanın kenarı»، «kenara çekilmek».', 'واتای ڕۆژانە: لاکە، «kenara çekilmek».'),
    },
  ]),
  ...pack('math', 'b1', 'noun', [
    {
      ...w('grafik', 'gra-FİK', 'رسم بياني', 'گراف',
        ['Satışlar grafikte yükseliyor.', 'sa-tış-LAR gra-fik-TE yük-se-li-YOR', 'المبيعات صاعدة في الرسم البياني.', 'فرۆشتنەکان لە گرافەکەدا بەرز دەبنەوە.']),
      note: b('وتُقال للتصميم البصري أيضاً: «grafik tasarım».', '«grafik tasarım» = دیزاینی گرافیک.'),
    },
  ]),
  ...pack('math', 'b2', 'noun', [
    {
      ...w('kesir', 'ke-SİR', 'كسر عددي', 'کەسر',
        ['Öğrenciler kesirleri toplamayı öğrendi.', 'öğ-ren-ci-LER ke-sir-le-Rİ top-la-ma-YI öğ-ren-Dİ', 'تعلّم الطلاب جمع الكسور.', 'قوتابییەکان فێری کۆکردنەوەی کەسر بوون.']),
      note: b('تسقط الحركة عند الإضافة: «kesri».', 'لە زیادکردندا: «kesri».'),
    },
    w('ondalık', 'on-da-LIK', 'عدد عشري', 'ژمارەی دەیی',
      ['Sonucu ondalık sayı olarak yazdı.', 'so-nu-CU on-da-LIK sa-YI o-la-RAK yaz-DI', 'كتب النتيجة عدداً عشرياً.', 'ئەنجامەکەی وەک ژمارەیەکی دەیی نووسی.']),
    w('denklem', 'denk-LEM', 'معادلة', 'هاوکێشە',
      ['Bu denklemi çözebilir misin?', 'BU denk-le-Mİ çö-ze-bi-LİR mi-sin', 'هل تستطيع حلّ هذه المعادلة؟', 'دەتوانیت ئەم هاوکێشەیە شی بکەیتەوە؟']),
  ]),
  ...reviewKurdish([
    ...pack('math', 'b2', 'noun', [
      w('orantı', 'o-ran-TI', 'تناسب', 'هاوسەنگیی ڕێژە',
        ['İki sayı arasındaki orantıyı hesapladı.', 'i-Kİ sa-YI a-ra-sın-da-Kİ o-ran-tı-YI he-sap-la-DI', 'حسب التناسب بين العددين.', 'هاوسەنگیی ڕێژە لە نێوان دوو ژمارەکەدا ژماردەوە.']),
    ]),
    ...pack('math', 'c1', 'noun', [
      w('asal sayı', 'a-SAL sa-yı', 'عدد أوّلي', 'ژمارەی سەرەتایی',
        ['Yedi bir asal sayıdır.', 'ye-Dİ BİR a-SAL sa-yı-DIR', 'السبعة عدد أوّلي.', 'حەوت ژمارەیەکی سەرەتاییە.']),
    ]),
  ], 'Sorani mathematical terms differ between curricula'),
];

const DIRECTIONS: VocabItem[] = [
  ...pack('math', 'b1', 'adjective', [
    {
      ...w('dik', 'DİK', 'عمودي، قائم', 'ڕێک ستوونی',
        ['Duvar zemine dik olmalı.', 'du-VAR ze-mi-NE DİK ol-ma-LI', 'يجب أن يكون الجدار عمودياً على الأرض.', 'دیوارەکە دەبێت ڕێک ستوونی بێت لەسەر زەوییەکە.']),
      note: b('ومعانيها اليومية: «dik yokuş» منحدر شديد، «dik dik bakmak» يحدّق بتحدٍّ.', 'واتای ڕۆژانە: «dik yokuş»، «dik dik bakmak».'),
    },
  ]),
  ...pack('math', 'b2', 'adjective', [
    {
      ...w('paralel', 'pa-ra-LEL', 'موازٍ', 'هاوتەریب',
        ['İki çizgi birbirine paralel.', 'i-Kİ çiz-Gİ bir-bi-ri-NE pa-ra-LEL', 'الخطّان متوازيان.', 'دوو هێڵەکە هاوتەریبی یەکن.']),
      note: b('ومجازياً: «buna paralel olarak» بالتوازي مع ذلك.', 'مەجازی: «buna paralel olarak».'),
    },
    {
      ...w('yatay', 'ya-TAY', 'أفقي', 'ئاسۆیی',
        ['Tabloyu yatay çizgilerle böldü.', 'tab-lo-YU ya-TAY çiz-gi-ler-LE böl-DÜ', 'قسّم الجدول بخطوط أفقية.', 'خشتەکەی بە هێڵی ئاسۆیی دابەش کرد.']),
      opposite: ['dikey'],
    },
    {
      ...w('dikey', 'di-KEY', 'رأسي', 'ئەستوونی',
        ['Grafikte dikey eksen fiyatı gösteriyor.', 'gra-fik-TE di-KEY ek-SEN fi-ya-TI gös-te-ri-YOR', 'المحور الرأسي في الرسم يبيّن السعر.', 'لە گرافەکەدا تەوەرەی ئەستوونی نرخ نیشان دەدات.']),
      opposite: ['yatay'],
    },
  ]),
];

export const LEX_B23_MATH: VocabItem[] = [...SOLIDS, ...QUANTITIES, ...DIRECTIONS];
