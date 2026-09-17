import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 31 — the phone in your hand: the missed `çağrı`, the
 * `doğrulama kodu` that arrives by SMS, the `yedekleme` you keep
 * forgetting, `spam`, `etiket`, `emoji`, and the verbs a Turkish
 * interface uses — `taramak`, `yazdırmak`, `kaydırmak`,
 * `yakınlaştırmak`, `çökmek`.
 */

const ON_THE_PHONE: VocabItem[] = [
  ...pack('technology', 'a2', 'noun', [
    w('mikrofon', 'mik-ro-FON', 'ميكروفون', 'مایکرۆفۆن',
      ['Mikrofonun sesi kısık.', 'mik-ro-fo-NUN se-Sİ kı-SIK', 'صوت الميكروفون منخفض.', 'دەنگی مایکرۆفۆنەکە نزمە.']),
  ]),
  ...pack('technology', 'b1', 'noun', [
    {
      ...w('çağrı', 'çağ-RI', 'مكالمة؛ نداء', 'پەیوەندی',
        ['Cevapsız çağrı bıraktı.', 'ce-vap-SIZ çağ-RI bı-rak-TI', 'ترك مكالمة فائتة.', 'پەیوەندییەکی بێ وەڵامی جێهێشت.']),
      note: b('ولها معنى «الدعوة العامّة»: «yardım çağrısı» نداء استغاثة.', 'واتای دیکە: بانگەواز.'),
    },
  ]),
  ...pack('internet', 'a2', 'noun', [
    w('emoji', 'e-MO-ji', 'إيموجي', 'ئیمۆجی',
      ['Mesajın sonuna gülen bir emoji koydu.', 'me-sa-JIN so-nu-NA gü-LEN BİR e-MO-ji koy-DU', 'وضع إيموجي ضاحكاً في آخر الرسالة.', 'لە کۆتایی نامەکەدا ئیمۆجییەکی پێکەنیناوی دانا.']),
  ]),
  ...pack('internet', 'b1', 'noun', [
    w('doğrulama kodu', 'doğ-ru-la-MA ko-du', 'رمز التحقّق', 'کۆدی پشتڕاستکردنەوە',
      ['Doğrulama kodu telefona geldi.', 'doğ-ru-la-MA ko-du te-le-fo-NA gel-Dİ', 'وصل رمز التحقّق إلى الهاتف.', 'کۆدی پشتڕاستکردنەوە بۆ تەلەفۆنەکە هات.']),
    {
      ...w('etiket', 'e-ti-KET', 'وسم؛ لصاقة', 'تاگ',
        ['Gönderiye üç etiket ekledi.', 'gön-de-ri-YE ÜÇ e-ti-KET ek-le-Dİ', 'أضاف ثلاثة وسوم إلى المنشور.', 'سێ تاگی خستە سەر پۆستەکە.']),
      note: b('وهي لصاقة السعر أيضاً: «fiyat etiketi».', '«fiyat etiketi» = ئەتیکێتی نرخ.'),
    },
    w('spam', 'SPAM', 'رسائل مزعجة', 'سپام',
      ['E-postalar spam klasörüne düşmüş.', 'e-pos-ta-LAR SPAM kla-sö-rü-NE düş-MÜŞ', 'وقعت الرسائل في مجلّد المزعجات.', 'ئیمەیڵەکان کەوتوونەتە فۆڵدەری سپامەوە.']),
  ]),
  ...pack('technology', 'b1', 'adjective', [
    {
      ...w('çevrim dışı', 'çev-RİM dı-şı', 'غير متّصل بالإنترنت', 'دەرهێڵ',
        ['Uygulama çevrim dışı da çalışıyor.', 'uy-gu-la-MA çev-RİM dı-şı DA ça-lı-şı-YOR', 'التطبيق يعمل بلا اتّصال أيضاً.', 'ئەپەکە بە دەرهێڵیش کار دەکات.']),
      opposite: ['çevrim içi'],
      note: b('الصيغة التركية لـ offline؛ ويُقال «offline» أيضاً في الكلام.', 'شێوەی تورکیی offline.'),
    },
  ]),
  ...reviewKurdish([
    ...pack('technology', 'b2', 'noun', [
      w('yedekleme', 'ye-dek-le-ME', 'نسخ احتياطي', 'پاشەکەوتکردن',
        ['Telefonun yedeklemesini yaptım.', 'te-le-fo-NUN ye-dek-le-me-si-Nİ yap-TIM', 'أخذت نسخة احتياطية للهاتف.', 'پاشەکەوتکردنی تەلەفۆنەکەم کرد.']),
    ]),
    ...pack('internet', 'b2', 'noun', [
      {
        ...w('akış', 'a-KIŞ', 'خلاصة المنشورات؛ تدفّق', 'ڕەوت',
          ['Akışta sürekli aynı videolar çıkıyor.', 'a-kış-TA sü-REK-li ay-NI vi-de-o-LAR çı-kı-YOR', 'تظهر الفيديوهات نفسها باستمرار في الخلاصة.', 'لە ڕەوتەکەدا بەردەوام هەمان ڤیدیۆ دەردەکەوێت.']),
        note: b('ومعناها الأصلي الجريان: «nehrin akışı»، «canlı akış» بثّ مباشر.', 'واتای بنەڕەتی: ڕۆیشتنی ئاو.'),
      },
    ]),
  ], 'Sorani technology vocabulary is unsettled'),
];

const INTERFACE_VERBS: VocabItem[] = [
  ...pack('technology', 'b1', 'verb', [
    w('yazdırmak', 'yaz-dır-MAK', 'يطبع على ورق', 'چاپکردن',
      ['Bileti yazdırmam gerekiyor mu?', 'bi-le-Tİ yaz-dır-MAM ge-re-ki-YOR mu', 'هل يلزم أن أطبع التذكرة؟', 'پێویستە بلیتەکە چاپ بکەم؟']),
    {
      ...w('kaydırmak', 'kay-dır-MAK', 'يمرّر الشاشة', 'خلیسکاندن',
        ['Sayfayı aşağı kaydır.', 'say-fa-YI a-şa-ĞI kay-DIR', 'مرّر الصفحة إلى الأسفل.', 'لاپەڕەکە بۆ خوارەوە بخلیسکێنە.']),
      note: b('من «kaymak» ينزلق؛ وتُستعمل للأشياء أيضاً: «masayı kaydırmak».', 'لە «kaymak»ەوە.'),
    },
  ]),
  ...pack('technology', 'b2', 'verb', [
    {
      ...w('taramak', 'ta-ra-MAK', 'يمسح ضوئياً؛ يمشّط', 'سکانکردن',
        ['Belgeyi tarayıp e-posta ile gönderdi.', 'bel-ge-Yİ ta-ra-YIP e-pos-TA i-LE gön-der-Dİ', 'مسح الوثيقة ضوئياً وأرسلها بالبريد.', 'بەڵگەنامەکەی سکان کرد و بە ئیمەیڵ ناردی.']),
      note: b('ومعناها الأصلي: يمشّط الشعر؛ ومنها «bölgeyi taramak» يمشّط منطقة.', 'واتای بنەڕەتی: شانەکردنی قژ.'),
    },
    w('yakınlaştırmak', 'ya-kın-laş-tır-MAK', 'يكبّر الصورة، يقرّب', 'نزیککردنەوە',
      ['Haritayı biraz yakınlaştır.', 'ha-ri-ta-YI bi-RAZ ya-kın-laş-TIR', 'قرّب الخريطة قليلاً.', 'نەخشەکە کەمێک نزیک بکەرەوە.']),
    {
      ...w('çökmek', 'çök-MEK', 'ينهار؛ يتعطّل النظام', 'ڕووخان',
        ['Sistem sabaha karşı çöktü.', 'sis-TEM sa-ba-HA kar-ŞI çök-TÜ', 'انهار النظام قبيل الفجر.', 'سیستەمەکە بەرەبەیان ڕووخا.']),
      note: b('ومعانيها الأخرى: «diz çökmek» يجثو، و«bina çöktü» انهار المبنى.', '«diz çökmek»، «bina çöktü».'),
    },
  ]),
];

export const LEX_B31_ONLINE: VocabItem[] = [...ON_THE_PHONE, ...INTERFACE_VERBS];
