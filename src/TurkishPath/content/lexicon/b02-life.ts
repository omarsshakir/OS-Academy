import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 02 — the social calendar: verbs of everyday life, the events
 * people mark, and the traditions and religious practice that shape the year.
 *
 * For this audience the religious vocabulary is the most familiar Turkish
 * there is: `zekât`, `sadaka`, `hac`, `iftar`, `sahur`, `Ramazan` are the Arabic
 * words, respelled. What a student does NOT know is the verb each one takes —
 * `oruç tutmak`, `namaz kılmak`, `zekât vermek` — and a couple of dangerous
 * near-twins (`zekât` / `zekâ`, `sadaka` / `sadakat`). The notes are about those.
 *
 * `Nevruz` is here because for Kurdish students it is the year's main festival,
 * and a curriculum written for them that omitted it would be strange.
 */

const LIFE_VERBS: VocabItem[] = [
  ...pack('verbs', 'a2', 'verb', [
    {
      ...w('kutlamak', 'kut-la-MAK', 'يحتفل؛ يهنّئ', 'ئاهەنگگێڕان؛ پیرۆزبایی کردن',
        ['Doğum gününü kutlarım!', 'do-ĞUM gü-nü-NÜ kut-la-RIM', 'أهنّئك بعيد ميلادك!', 'ڕۆژی لەدایکبوونت پیرۆز بێت!']),
      note: b('معنيان: يحتفل بمناسبة («bayramı kutlamak»)، ويهنّئ شخصاً («seni kutlarım» أهنّئك).', 'دوو واتا: ئاهەنگگێڕان و پیرۆزبایی کردن.'),
    },
    {
      ...w('devam etmek', 'de-VAM et-mek', 'يستمرّ؛ يواصل', 'بەردەوام بوون',
        ['Lütfen okumaya devam et.', 'lüt-FEN o-ku-ma-YA de-VAM ET', 'من فضلك تابع القراءة.', 'تکایە بەردەوام بە لە خوێندنەوە.']),
      note: b('ما يُستمرّ فيه بحالة «-e / -a»: «okumaya devam et» تابع القراءة، لا «okumayı».', 'بە «-e / -a»: «okumaya devam et».'),
    },
    {
      ...w('çevirmek', 'çe-vir-MEK', 'يترجم؛ يقلب؛ يدير', 'وەرگێڕان؛ هەڵدانەوە؛ سووڕاندن',
        ['Bu metni Arapçaya çevirebilir misin?', 'BU met-Nİ a-RAP-ça-ya çe-vi-re-bi-LİR mi-SİN', 'هل تستطيع ترجمة هذا النص إلى العربية؟', 'دەتوانیت ئەم دەقە بکەیت بە عەرەبی؟']),
      note: b('معانٍ: يترجم («Türkçeye çevirmek»)، يقلب الصفحة («sayfayı çevir»)، يدير المفتاح («anahtarı çevir»).', 'واتا: وەرگێڕان، هەڵدانەوەی لاپەڕە، سووڕاندنی کلیل.'),
    },
  ]),
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('tarif etmek', 'ta-RİF et-mek', 'يصف الطريق؛ يشرح', 'ڕێنمایی کردن؛ ڕوونکردنەوە',
        ['Bana otelin yolunu tarif eder misiniz?', 'ba-NA o-te-LİN yo-lu-NU ta-RİF e-DER mi-si-NİZ', 'هل تصفون لي طريق الفندق؟', 'دەتوانن ڕێگای ئوتێلەکەم پێ بڵێن؟']),
      note: b('ومن الكلمة نفسها «yemek tarifi» = وصفة طبخ.', 'هەروەها «yemek tarifi» = ڕەچەتەی خواردن.'),
    },
    {
      ...w('tanıtmak', 'ta-nıt-MAK', 'يعرّف بـ؛ يروّج', 'ناساندن',
        ['Kendinizi kısaca tanıtır mısınız?', 'ken-di-ni-Zİ kı-sa-CA ta-nı-TIR mı-sı-NIZ', 'هل تعرّفون بأنفسكم باختصار؟', 'دەتوانن بە کورتی خۆتان بناسێنن؟']),
      note: b('ثلاثة أفعال من أصل واحد: «tanımak» يعرف شخصاً، «tanışmak» يتعارفان، «tanıtmak» يعرّف أحداً بغيره.', 'سێ کردار: tanımak ناسین، tanışmak یەکترناسین، tanıtmak ناساندن.'),
    },
    w('şaka yapmak', 'şa-KA yap-mak', 'يمزح', 'گاڵتە کردن',
      ['Kızma, sadece şaka yaptım.', 'KIZ-ma sa-de-CE şa-KA yap-TIM', 'لا تغضب، كنت أمزح فقط.', 'توڕە مەبە، تەنها گاڵتەم کرد.']),
    {
      ...w('şüphelenmek', 'şüp-he-len-MEK', 'يشكّ في', 'گومان کردن',
        ['Polis komşudan şüphelendi.', 'po-LİS kom-şu-DAN şüp-he-len-Dİ', 'اشتبهت الشرطة في الجار.', 'پۆلیس گومانی لە دراوسێکە کرد.']),
      note: b('المشكوك فيه بحالة «-den / -dan»: «ondan şüpheleniyorum».', 'بە «-den / -dan»: «ondan şüpheleniyorum».'),
    },
    w('tamamlamak', 'ta-mam-la-MAK', 'يُكمل، يُنهي', 'تەواوکردن',
      ['Projeyi zamanında tamamladık.', 'pro-je-Yİ za-ma-nın-DA ta-mam-la-DIK', 'أنهينا المشروع في موعده.', 'پرۆژەکەمان لە کاتی خۆیدا تەواو کرد.']),
    {
      ...w('atlamak', 'at-la-MAK', 'يقفز؛ يتخطّى', 'بازدان؛ پەڕاندن',
        ['Bu soruyu atlayalım, sonra döneriz.', 'BU so-ru-YU at-la-ya-LIM son-RA dö-ne-RİZ', 'لنتخطَّ هذا السؤال ونعود إليه لاحقاً.', 'با ئەم پرسیارە بپەڕێنین، دواتر دەگەڕێینەوە.']),
      note: b('معنيان: يقفز («duvardan atladı»)، ويتخطّى شيئاً («bir satırı atladım» تخطّيت سطراً).', 'دوو واتا: بازدان، و پەڕاندن («bir satırı atladım»).'),
    },
    w('uzanmak', 'u-zan-MAK', 'يستلقي؛ يمدّ يده', 'ڕاکشان',
      ['Biraz kanepeye uzanacağım.', 'bi-RAZ ka-ne-pe-YE u-za-na-ca-ĞIM', 'سأستلقي قليلاً على الأريكة.', 'کەمێک لەسەر قەنەفەکە ڕادەکشێم.']),
    w('eğilmek', 'e-ğil-MEK', 'ينحني', 'چەمانەوە',
      ['Kalemi almak için eğildi.', 'ka-le-Mİ al-MAK i-ÇİN e-ğil-Dİ', 'انحنى ليلتقط القلم.', 'چەمایەوە بۆ ئەوەی قەڵەمەکە هەڵبگرێت.']),
    w('kilitlemek', 'ki-lit-le-MEK', 'يقفل', 'قوفڵدان',
      ['Çıkarken kapıyı kilitlemeyi unutma.', 'çı-kar-KEN ka-pı-YI ki-lit-le-me-Yİ u-NUT-ma', 'لا تنسَ قفل الباب عند الخروج.', 'کاتی دەرچوون قوفڵدانی دەرگاکە لەبیر مەکە.']),
    w('beslemek', 'bes-le-MEK', 'يُطعم؛ يربّي', 'خۆراکدان',
      ['Kediyi günde iki kez besliyorum.', 'ke-di-Yİ gün-DE i-Kİ KEZ bes-li-YO-rum', 'أُطعم القطة مرتين يومياً.', 'ڕۆژانە دوو جار خواردن دەدەمە پشیلەکە.']),
    {
      ...w('yetiştirmek', 'ye-tiş-tir-MEK', 'يربّي؛ يزرع', 'پەروەردەکردن؛ چاندن',
        ['Babam bahçede domates yetiştiriyor.', 'ba-BAM bah-çe-DE do-ma-TES ye-tiş-ti-ri-YOR', 'يزرع أبي الطماطم في الحديقة.', 'باوکم لە باخچەکەدا تەماتە دەچێنێت.']),
      note: b('يُستعمل للنبات والحيوان والإنسان: «çocuk yetiştirmek» تربية الأطفال.', 'بۆ ڕووەک و ئاژەڵ و مرۆڤ: «çocuk yetiştirmek».'),
    },
  ]),
  ...pack('emotions', 'b1', 'verb', [
    {
      ...w('sinirlenmek', 'si-nir-len-MEK', 'يغضب، يتوتّر', 'تووڕە بوون',
        ['Trafikte çok sinirleniyorum.', 'tra-fik-TE ÇOK si-nir-le-ni-YO-rum', 'أغضب كثيراً في زحمة السير.', 'لە هاتوچۆدا زۆر تووڕە دەبم.']),
      note: b('من يُغضب منه بحالة «-e / -a»: «bana sinirlendi» غضب منّي.', 'بە «-e / -a»: «bana sinirlendi».'),
    },
    {
      ...w('endişelenmek', 'en-di-şe-len-MEK', 'يقلق', 'نیگەران بوون',
        ['Merak etme, endişelenecek bir şey yok.', 'me-RAK et-ME en-di-şe-le-ne-CEK BİR ŞEY YOK', 'لا تقلق، لا يوجد ما يدعو للقلق.', 'نیگەران مەبە، هیچ شتێک نییە بۆ نیگەرانی.']),
      note: b('يُقال مع «için»: «senin için endişeleniyorum» أنا قلق عليك.', '«senin için endişeleniyorum» = نیگەرانی تۆم.'),
    },
  ]),
  ...pack('house', 'a2', 'verb', [
    w('sulamak', 'su-la-MAK', 'يسقي', 'ئاودان',
      ['Akşamları bahçeyi sularım.', 'ak-şam-la-RI bah-çe-Yİ su-la-RIM', 'أسقي الحديقة في المساء.', 'ئێواران ئاو دەدەمە باخچەکە.']),
  ]),
  ...pack('safety', 'b1', 'verb', [
    w('kurtarmak', 'kur-tar-MAK', 'يُنقذ', 'ڕزگارکردن',
      ['İtfaiye çocuğu yangından kurtardı.', 'it-fa-i-YE ço-cu-ĞU yan-gın-DAN kur-tar-DI', 'أنقذ رجال الإطفاء الطفل من الحريق.', 'ئاگرکوژێنەوە منداڵەکەی لە ئاگرەکە ڕزگار کرد.']),
    w('yaralanmak', 'ya-ra-lan-MAK', 'يُصاب بجرح', 'بریندار بوون',
      ['Kazada iki kişi yaralandı.', 'ka-za-DA i-Kİ ki-Şİ ya-ra-lan-DI', 'أُصيب شخصان في الحادث.', 'لە ڕووداوەکەدا دوو کەس بریندار بوون.']),
  ]),
];

const EVENTS: VocabItem[] = [
  ...pack('time', 'a2', 'noun', [
    w('takvim', 'tak-VİM', 'تقويم، روزنامة', 'ڕۆژژمێر',
      ['Toplantıyı takvime yazdım.', 'top-lan-tı-YI tak-vi-ME yaz-DIM', 'كتبت الاجتماع في التقويم.', 'کۆبوونەوەکەم لە ڕۆژژمێرەکەدا نووسی.']),
  ]),
  ...pack('nouns', 'a2', 'noun', [
    {
      ...w('plan', 'PLAN', 'خطّة', 'پلان',
        ['Hafta sonu için bir planın var mı?', 'haf-TA so-NU i-ÇİN BİR pla-NIN VAR mı', 'هل لديك خطّة لعطلة نهاية الأسبوع؟', 'پلانێکت هەیە بۆ کۆتایی هەفتە؟']),
      collocations: ['plan yapmak'],
    },
  ]),
  ...pack('culture', 'a1', 'noun', [
    {
      ...w('doğum günü', 'do-ĞUM gü-nü', 'عيد الميلاد', 'ڕۆژی لەدایکبوون',
        ['Doğum günün ne zaman?', 'do-ĞUM gü-NÜN NE za-MAN', 'متى عيد ميلادك؟', 'ڕۆژی لەدایکبوونت کەیە؟']),
      note: b('التهنئة: «Doğum günün kutlu olsun!» عيد ميلاد سعيد.', 'پیرۆزبایی: «Doğum günün kutlu olsun!»'),
    },
  ]),
  ...pack('culture', 'a2', 'noun', [
    {
      ...w('sürpriz', 'sür-PRİZ', 'مفاجأة', 'سوپرایز',
        ['Arkadaşlarım bana sürpriz yaptı.', 'ar-ka-daş-la-RIM ba-NA sür-PRİZ yap-TI', 'فاجأني أصدقائي.', 'هاوڕێکانم سوپرایزیان بۆ کردم.']),
      collocations: ['sürpriz yapmak', 'sürpriz parti'],
    },
    {
      ...w('Ramazan', 'ra-ma-ZAN', 'شهر رمضان', 'ڕەمەزان',
        ['Ramazanda oruç tutuyoruz.', 'ra-ma-zan-DA o-RUÇ tu-tu-YO-ruz', 'نصوم في رمضان.', 'لە ڕەمەزاندا بەڕۆژوو دەبین.']),
      note: b('هو «رمضان» العربي نفسه. ولعيد الفطر اسمان: «Ramazan Bayramı» و«Şeker Bayramı».', 'هەمان «رمضان»ی عەرەبییە. جەژنی ڕەمەزان: «Ramazan Bayramı» یان «Şeker Bayramı».'),
    },
    {
      ...w('oruç', 'o-RUÇ', 'صوم، صيام', 'ڕۆژوو',
        ['Babam bu yıl otuz gün oruç tuttu.', 'ba-BAM BU YIL o-TUZ GÜN o-RUÇ tut-TU', 'صام أبي ثلاثين يوماً هذا العام.', 'باوکم ئەمساڵ سی ڕۆژ بەڕۆژوو بوو.']),
      collocations: ['oruç tutmak', 'orucu açmak'],
      note: b('الفعل هو «tutmak»: «oruç tutmak» = يصوم. والإفطار: «orucu açmak».', 'کردارەکە «tutmak»ە: «oruç tutmak». بەربانگ: «orucu açmak».'),
    },
    w('iftar', 'if-TAR', 'الإفطار (في رمضان)', 'بەربانگ',
      ['İftara yarım saat kaldı.', 'if-ta-RA ya-RIM sa-AT kal-DI', 'بقي نصف ساعة على الإفطار.', 'نیو کاتژمێر ماوە بۆ بەربانگ.']),
    {
      ...w('namaz', 'na-MAZ', 'صلاة', 'نوێژ',
        ['Dedem her gün beş vakit namaz kılar.', 'de-DEM HER GÜN BEŞ va-KİT na-MAZ kı-LAR', 'يصلّي جدّي خمس صلوات كل يوم.', 'باپیرم ڕۆژانە پێنج نوێژ دەکات.']),
      collocations: ['namaz kılmak'],
      note: b('الفعل هو «kılmak»: «namaz kılmak» = يصلّي. أما «dua» فالدعاء.', 'کردارەکە «kılmak»ە: «namaz kılmak». «dua» = دوعا.'),
    },
    {
      ...w('Nevruz', 'nev-RUZ', 'عيد النوروز', 'نەورۆز',
        ['Nevruz’da ateşin üstünden atlıyorlar.', 'nev-RUZ-da a-te-ŞİN üs-tün-DEN at-lı-YOR-lar', 'يقفزون فوق النار في النوروز.', 'لە نەورۆزدا بەسەر ئاگردا باز دەدەن.']),
      note: b('يُحتفل به في ٢١ آذار مع بداية الربيع، وهو العيد الرئيسي عند الكرد.', 'لە ٢١ی ئادار، سەرەتای بەهار، جەژنی سەرەکی کوردانە.'),
    },
    w('yılbaşı', 'YIL-ba-şı', 'رأس السنة', 'سەری ساڵ',
      ['Yılbaşında arkadaşlarla buluşacağız.', 'YIL-ba-şın-da ar-ka-daş-lar-LA bu-lu-şa-ca-ĞIZ', 'سنلتقي مع الأصدقاء في رأس السنة.', 'لە سەری ساڵدا لەگەڵ هاوڕێکان یەکتر دەبینین.']),
  ]),
  ...pack('culture', 'b1', 'noun', [
    w('yıldönümü', 'YIL-dö-nü-mü', 'ذكرى سنوية', 'ساڵیاد',
      ['Evlilik yıldönümümüzü kutladık.', 'ev-li-LİK YIL-dö-nü-mü-mü-zü kut-la-DIK', 'احتفلنا بذكرى زواجنا.', 'ساڵیادی هاوسەرگیریمان پیرۆز کرد.']),
    w('Kurban Bayramı', 'kur-BAN bay-ra-mı', 'عيد الأضحى', 'جەژنی قوربان',
      ['Kurban Bayramı’nda akrabaları ziyaret ederiz.', 'kur-BAN bay-ra-MI-na ak-ra-ba-la-RI zi-ya-RET e-de-RİZ', 'نزور الأقارب في عيد الأضحى.', 'لە جەژنی قورباندا سەردانی خزمەکان دەکەین.']),
    w('sahur', 'sa-HUR', 'السحور', 'پارشێو',
      ['Sahura saat üçte kalkıyoruz.', 'sa-hu-RA sa-AT üç-TE kal-kı-YO-ruz', 'نستيقظ للسحور في الساعة الثالثة.', 'کاتژمێر سێ بۆ پارشێو هەڵدەستین.']),
    {
      ...w('gelenek', 'ge-le-NEK', 'تقليد، عادة موروثة', 'نەریت',
        ['Bu bizim ailemizde eski bir gelenek.', 'BU bi-ZİM a-i-le-miz-DE es-Kİ BİR ge-le-NEK', 'هذا تقليد قديم في عائلتنا.', 'ئەمە نەریتێکی کۆنە لە خێزانەکەماندا.']),
      collocations: ['gelenek ve görenek'],
    },
    w('kına gecesi', 'kı-NA ge-ce-si', 'ليلة الحنّاء', 'شەوی خەنەبەندان',
      ['Düğünden bir gece önce kına gecesi yapılır.', 'dü-ğün-DEN BİR ge-CE ön-CE kı-NA ge-ce-Sİ ya-pı-LIR', 'تُقام ليلة الحنّاء قبل العرس بليلة.', 'شەوێک پێش زەماوەند شەوی خەنەبەندان دەکرێت.']),
    {
      ...w('hac', 'HAC', 'الحجّ', 'حەج',
        ['Dedem geçen yıl hacca gitti.', 'de-DEM ge-ÇEN YIL hac-CA git-Tİ', 'ذهب جدّي إلى الحجّ العام الماضي.', 'باپیرم پار چوو بۆ حەج.']),
      note: b('تتضاعف الجيم مع اللاحقة: «hac» ← «hacca»، «haccı». ومن أدّاه «hacı».', 'ج دووبارە دەبێتەوە لەگەڵ پاشگر: hacca. کەسەکە «hacı»یە.'),
    },
    {
      ...w('zekât', 'ze-KÂT', 'الزكاة', 'زەکات',
        ['Zenginler zekât verir.', 'zen-gin-LER ze-KÂT ve-RİR', 'يؤدّي الأغنياء الزكاة.', 'دەوڵەمەندەکان زەکات دەدەن.']),
      note: b('⚠️ لا تخلطها بـ «zekâ» = الذكاء؛ الفرق حرف واحد.', '⚠️ تێکەڵی «zekâ» = زیرەکی مەکە.'),
    },
    {
      ...w('sadaka', 'sa-da-KA', 'صدقة', 'خێر',
        ['Kapıdaki adama sadaka verdi.', 'ka-pı-da-Kİ a-da-MA sa-da-KA ver-Dİ', 'أعطى الرجل الذي عند الباب صدقة.', 'خێرێکی دا بە پیاوەکەی بەر دەرگا.']),
      note: b('⚠️ لا تخلطها بـ «sadakat» = الوفاء والإخلاص.', '⚠️ تێکەڵی «sadakat» = دڵسۆزی مەکە.'),
    },
  ]),
];

export const LEX_B02_LIFE: VocabItem[] = [...LIFE_VERBS, ...EVENTS];
