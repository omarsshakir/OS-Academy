import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 28 — how Turkish says a sum out loud (`çarpı`, `bölü`,
 * `çarpım`, `kalan`, `üs`, `kare kök`), the words on a map and a graph
 * (`ölçek`, `simetri`, `katsayı`, `sabit`) and the two school streams
 * every Turkish student names themselves by: `sayısal` and `sözel`.
 */

const SPOKEN_SUMS: VocabItem[] = [
  ...pack('math', 'a2', 'noun', [
    {
      ...w('çarpı', 'çar-PI', 'علامة الضرب ×', 'هێمای لێکدان',
        ['Üç çarpı dört on iki eder.', 'ÜÇ çar-PI DÖRT ON i-Kİ e-DER', 'ثلاثة في أربعة يساوي اثني عشر.', 'سێ لێکدانی چوار دەکاتە دوازدە.']),
      note: b('هكذا تُقرأ العملية بصوت عالٍ؛ والفعل «çarpmak» يضرب.', 'بەم شێوەیە بە دەنگی بەرز دەخوێنرێتەوە.'),
    },
    {
      ...w('bölü', 'bö-LÜ', 'علامة القسمة ÷', 'هێمای دابەشکردن',
        ['On bölü iki beştir.', 'ON bö-LÜ i-Kİ beş-TİR', 'عشرة على اثنين يساوي خمسة.', 'دە دابەشی دوو دەکاتە پێنج.']),
      note: b('وتُستعمل في الكسور والتواريخ المقروءة: «üç bölü dört».', 'لە کەسردا: «üç bölü dört».'),
    },
  ]),
  ...pack('math', 'b1', 'noun', [
    {
      ...w('çarpım', 'çar-PIM', 'حاصل الضرب', 'ئەنجامی لێکدان',
        ['İki sayının çarpımı kırk.', 'i-Kİ sa-yı-NIN çar-pı-MI KIRK', 'حاصل ضرب العددين أربعون.', 'ئەنجامی لێکدانی دوو ژمارەکە چلە.']),
      note: b('ومنها «çarpım tablosu» جدول الضرب.', '«çarpım tablosu» = خشتەی لێکدان.'),
    },
    {
      ...w('kalan', 'ka-LAN', 'الباقي في القسمة', 'ماوە',
        ['Bölme işleminde kalan sıfır.', 'böl-ME iş-le-min-DE ka-LAN sı-FIR', 'الباقي في عملية القسمة صفر.', 'ماوەی کردارەکەی دابەشکردن سفرە.']),
      note: b('ومعناها العام «ما تبقّى»: «kalan zaman» الوقت المتبقّي.', 'واتای گشتی: ئەوەی ماوەتەوە.'),
    },
  ]),
  ...pack('math', 'b2', 'noun', [
    {
      ...w('üs', 'ÜS', 'الأُسّ', 'توان',
        ['Sayının üssünü hesapladı.', 'sa-yı-NIN üs-sü-NÜ he-sap-la-DI', 'حسب أُسّ العدد.', 'توانی ژمارەکەی ژماردەوە.']),
      note: b('ولها معنى آخر بعيد: القاعدة العسكرية «askerî üs».', 'واتای دیکە: بنکەی سەربازی.'),
    },
    w('kare kök', 'ka-RE kök', 'الجذر التربيعي', 'ڕەگی دووجا',
      ['Dokuzun kare kökü üçtür.', 'do-ku-ZUN ka-RE kö-KÜ üç-TÜR', 'الجذر التربيعي للتسعة ثلاثة.', 'ڕەگی دووجای نۆ سێیە.']),
  ]),
];

const SCALES: VocabItem[] = [
  ...pack('math', 'b2', 'noun', [
    {
      ...w('ölçek', 'öl-ÇEK', 'مقياس الرسم', 'پێوانە',
        ['Haritanın ölçeği bire yüz bin.', 'ha-ri-ta-NIN öl-çe-Ğİ bi-RE YÜZ BİN', 'مقياس الخريطة واحد إلى مئة ألف.', 'پێوانەی نەخشەکە یەک بۆ سەد هەزارە.']),
      note: b('ومجازياً للحجم: «büyük ölçekte» على نطاق واسع.', 'مەجازی: «büyük ölçekte».'),
    },
    w('simetri', 'si-met-Rİ', 'تناظر، تماثل', 'هاوسەنگیی شێوە',
      ['Desende kusursuz bir simetri var.', 'de-sen-DE ku-sur-SUZ BİR si-met-Rİ VAR', 'في النقش تناظر لا عيب فيه.', 'لە نەخشەکەدا هاوسەنگییەکی بێ کەموکووڕی هەیە.']),
  ]),
  ...pack('math', 'b2', 'adjective', [
    {
      ...w('sabit', 'sa-BİT', 'ثابت', 'جێگیر',
        ['Fiyatlar bir yıldır sabit.', 'fi-yat-LAR BİR yıl-DIR sa-BİT', 'الأسعار ثابتة منذ سنة.', 'نرخەکان ساڵێکە جێگیرن.']),
      note: b('ومنها «sabit disk» القرص الصلب، و«sabit fikir» الفكرة المتزمّتة.', '«sabit disk»، «sabit fikir».'),
    },
  ]),
  ...reviewKurdish([
    ...pack('math', 'c1', 'noun', [
      {
        ...w('katsayı', 'KAT-sa-yı', 'معامل', 'هاوکۆڵکە',
          ['Bu denklemde katsayı iki.', 'BU denk-lem-DE KAT-sa-yı i-Kİ', 'المعامل في هذه المعادلة اثنان.', 'لەم هاوکێشەیەدا هاوکۆڵکەکە دووە.']),
        note: b('وتُستعمل في امتحانات الجامعة التركية: معامل الدرجة.', 'لە تاقیکردنەوەی زانکۆشدا بەکاردێت.'),
      },
    ]),
    ...pack('school', 'c1', 'noun', [
      w('açıölçer', 'a-ÇI-öl-çer', 'منقلة', 'گۆشەپێو',
        ['Açıölçerle açıyı ölçtük.', 'a-ÇI-öl-çer-LE a-çı-YI ölç-TÜK', 'قسنا الزاوية بالمنقلة.', 'گۆشەکەمان بە گۆشەپێو پێوا.']),
    ]),
  ], 'Sorani mathematical vocabulary differs between curricula'),
];

const STREAMS: VocabItem[] = [
  ...pack('university', 'b2', 'adjective', [
    {
      ...w('sayısal', 'sa-yı-SAL', 'رقمي؛ الفرع العلمي في الثانوية', 'ژمارەیی',
        ['Lisede sayısal bölümü seçti.', 'li-se-DE sa-yı-SAL bö-lü-MÜ seç-Tİ', 'اختار الفرع العلمي في الثانوية.', 'لە ئامادەییدا بەشی ژمارەیی هەڵبژارد.']),
      opposite: ['sözel'],
      note: b('فروع الثانوية التركية: sayısal (علمي)، sözel (أدبي)، eşit ağırlık (مشترك).', 'بەشەکانی ئامادەیی: sayısal، sözel، eşit ağırlık.'),
    },
    {
      ...w('sözel', 'sö-ZEL', 'لفظي؛ الفرع الأدبي', 'وتاری',
        ['Sözel derslerde daha başarılı.', 'sö-ZEL ders-ler-DE da-HA ba-şa-rı-LI', 'هو أنجح في المواد الأدبية.', 'لە وانە وتارییەکاندا سەرکەوتووترە.']),
      opposite: ['sayısal'],
    },
  ]),
];

export const LEX_B28_MEASURE: VocabItem[] = [...SPOKEN_SUMS, ...SCALES, ...STREAMS];
