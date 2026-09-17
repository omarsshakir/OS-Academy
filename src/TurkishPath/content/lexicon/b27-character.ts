import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 27 — more ways to describe a person, chosen where the
 * lexicon was thin: how they handle time (`aceleci`, `dakik`), company
 * (`geveze`, `hoşsohbet`, `sıcakkanlı`, `mesafeli`), pressure
 * (`soğukkanlı`, `tedirgin`) and other people (`hoşgörülü`, `umursamaz`,
 * `laubali`, `terbiyeli`).
 */

const TIME_AND_TALK: VocabItem[] = [
  ...pack('personality', 'b1', 'adjective', [
    w('aceleci', 'a-ce-le-Cİ', 'عجول', 'پەلەکەر',
      ['Aceleci davranıp yanlış karar verdi.', 'a-ce-le-Cİ dav-ra-NIP yan-LIŞ ka-RAR ver-Dİ', 'تصرّف بعجلة فاتّخذ قراراً خاطئاً.', 'بە پەلە هەڵسوکەوتی کرد و بڕیارێکی هەڵەی دا.']),
    {
      ...w('geveze', 'ge-ve-ZE', 'ثرثار', 'قسەکەر',
        ['Geveze komşumuz saatlerce konuştu.', 'ge-ve-ZE kom-şu-MUZ sa-at-ler-CE ko-nuş-TU', 'تكلّم جارنا الثرثار ساعات.', 'دراوسێ قسەکەرەکەمان بە کاتژمێر قسەی کرد.']),
      note: b('وتُقال لمن لا يحفظ سرّاً أيضاً.', 'بۆ ئەو کەسەش کە نهێنی ناپارێزێت.'),
    },
    w('esprili', 'es-pri-Lİ', 'ظريف، خفيف الظلّ', 'گاڵتەجاڕ',
      ['Esprili anlatımıyla herkesi güldürdü.', 'es-pri-Lİ an-la-tı-mıy-LA her-ke-Sİ gül-dür-DÜ', 'أضحك الجميع بأسلوبه الظريف.', 'بە شێوازی گاڵتەجاڕانەی هەموانی پێکەنی.']),
    {
      ...w('terbiyeli', 'ter-bi-ye-Lİ', 'مهذّب، حسن التربية', 'بەڕەوشت',
        ['Çok terbiyeli çocuklar yetiştirmiş.', 'ÇOK ter-bi-ye-Lİ ço-cuk-LAR ye-tiş-tir-MİŞ', 'ربّى أطفالاً مهذّبين جداً.', 'منداڵی زۆر بەڕەوشتی پەروەردە کردووە.']),
      note: b('ولها معنى في المطبخ: «terbiyeli çorba» شوربة بصلصة البيض والليمون.', 'لە چێشتلێناندا: «terbiyeli çorba».'),
    },
  ]),
  ...pack('personality', 'b2', 'adjective', [
    {
      ...w('dakik', 'da-KİK', 'دقيق في المواعيد', 'وردی کات',
        ['Çok dakik biri, hiç geç kalmaz.', 'ÇOK da-KİK bi-Rİ HİÇ GEÇ kal-MAZ', 'شخص دقيق جداً، لا يتأخّر أبداً.', 'کەسێکی زۆر وردی کاتە، هەرگیز درەنگ نایەت.']),
      note: b('للمواعيد خاصّةً؛ وللدقّة عامّةً يُقال «titiz» أو «dikkatli».', 'زۆرتر بۆ کات.'),
    },
    w('hoşgörülü', 'hoş-gö-rü-LÜ', 'متسامح', 'لێبوردە',
      ['Hatalara karşı hoşgörülü bir öğretmendi.', 'ha-ta-la-RA kar-ŞI hoş-gö-rü-LÜ BİR öğ-ret-men-Dİ', 'كان معلّماً متسامحاً مع الأخطاء.', 'مامۆستایەکی لێبوردە بوو بەرامبەر هەڵەکان.']),
    w('sıcakkanlı', 'sı-cak-kan-LI', 'ودود، سريع الألفة', 'گەرمووگوڕ',
      ['Sıcakkanlı olduğu için hemen arkadaş edindi.', 'sı-cak-kan-LI ol-du-ĞU i-ÇİN he-MEN ar-ka-DAŞ e-din-Dİ', 'كوّن أصدقاء بسرعة لأنه ودود.', 'چونکە گەرمووگوڕە خێرا هاوڕێی پەیدا کرد.']),
    {
      ...w('mesafeli', 'me-sa-fe-Lİ', 'متحفّظ، يبقي مسافة', 'دووربەخۆ',
        ['Yeni tanıştığı insanlara karşı mesafeli.', 'ye-Nİ ta-nış-tı-ĞI in-san-la-RA kar-ŞI me-sa-fe-Lİ', 'متحفّظ مع من يتعرّف إليهم حديثاً.', 'بەرامبەر ئەو کەسانەی تازە ئاشنایان دەبێت دووربەخۆیە.']),
      note: b('من «mesafe» المسافة؛ ولا تعني البرود بالضرورة.', 'لە «mesafe»ەوە.'),
    },
  ]),
  ...reviewKurdish(pack('personality', 'c1', 'adjective', [
    w('hoşsohbet', 'hoş-soh-BET', 'طيّب الحديث، ممتع الصحبة', 'خۆشقسە',
      ['Hoşsohbet bir adam, herkes onu dinler.', 'hoş-soh-BET BİR a-DAM her-KES o-NU din-LER', 'رجل ممتع الحديث، يسمعه الجميع.', 'پیاوێکی خۆشقسەیە، هەمووان گوێی لێ دەگرن.']),
    {
      ...w('laubali', 'la-u-ba-Lİ', 'متجاوز في الكلفة، قليل الاحترام', 'بێڕێز',
        ['Müdürüyle laubali konuşması tepki çekti.', 'mü-dü-rüy-LE la-u-ba-Lİ ko-nuş-ma-SI tep-Kİ çek-Tİ', 'أثار حديثه المتجاوز مع مديره استياءً.', 'قسەکردنی بێڕێزانەی لەگەڵ بەڕێوەبەرەکەی ڕەخنەی بەدواوە بوو.']),
      note: b('تجاوز حدود الكلفة مع من يستحقّ الاحترام، لا مجرّد الودّ.', 'تێپەڕاندنی سنووری ڕێز.'),
    },
  ]), 'Sorani has no single adjective for these; the nearest form is given'),
];

const TEMPER: VocabItem[] = [
  ...pack('adjectives', 'b1', 'adjective', [
    w('yaratıcı', 'ya-ra-tı-CI', 'مبدع، خلّاق', 'داهێنەر',
      ['Yaratıcı bir çözüm buldu.', 'ya-ra-tı-CI BİR çö-ZÜM bul-DU', 'وجد حلّاً مبدعاً.', 'چارەسەرێکی داهێنەرانەی دۆزییەوە.']),
  ]),
  ...pack('personality', 'b1', 'adjective', [
    {
      ...w('huysuz', 'huy-SUZ', 'سيّئ الطباع، نكد', 'خوو خراپ',
        ['Sabahları biraz huysuz oluyor.', 'sa-bah-la-RI bi-RAZ huy-SUZ o-lu-YOR', 'يكون سيّئ المزاج قليلاً في الصباح.', 'بەیانییان کەمێک خوو خراپ دەبێت.']),
      note: b('من «huy» الطبع؛ وتُقال للأطفال والكبار على السواء.', 'لە «huy»ەوە.'),
    },
  ]),
  ...pack('personality', 'b2', 'adjective', [
    {
      ...w('uysal', 'uy-SAL', 'وديع، سهل القياد', 'نەرم',
        ['Köpekleri çok uysal.', 'kö-pek-le-Rİ ÇOK uy-SAL', 'كلابهم وديعة جداً.', 'سەگەکانیان زۆر نەرمن.']),
      opposite: ['hırçın'],
    },
    {
      ...w('hırçın', 'hır-ÇIN', 'شرس، حادّ الطبع', 'توڕە',
        ['Hasta olunca hırçın bir çocuğa dönüşüyor.', 'has-TA o-lun-CA hır-ÇIN BİR ço-cu-ĞA dö-nü-şü-YOR', 'يتحوّل إلى طفل شرس حين يمرض.', 'کاتێک نەخۆش دەکەوێت دەبێتە منداڵێکی توڕە.']),
      opposite: ['uysal'],
      note: b('وتُقال للبحر الهائج أيضاً: «hırçın dalgalar».', 'بۆ دەریای هەڵچووش: «hırçın dalgalar».'),
    },
    w('kaprisli', 'kap-ris-Lİ', 'متقلّب المزاج', 'دڵگۆڕ',
      ['Kaprisli davranınca kimse yanında kalmadı.', 'kap-ris-Lİ dav-ra-nın-CA kim-SE ya-nın-DA kal-ma-DI', 'حين تصرّف بتقلّب لم يبقَ أحد بجانبه.', 'کاتێک بە دڵگۆڕی هەڵسوکەوتی کرد کەس لەلای نەمایەوە.']),
    w('umursamaz', 'u-mur-sa-MAZ', 'لا يبالي', 'بێخەم',
      ['Uyarılara umursamaz bir tavırla baktı.', 'u-ya-rı-la-RA u-mur-sa-MAZ BİR ta-vır-LA bak-TI', 'نظر إلى التحذيرات بلامبالاة.', 'بە ڕەفتارێکی بێخەمانە سەیری ئاگادارکردنەوەکانی کرد.']),
    {
      ...w('soğukkanlı', 'so-ğuk-kan-LI', 'رابط الجأش', 'ئارامگر',
        ['Yangında soğukkanlı davrandı.', 'yan-gın-DA so-ğuk-kan-LI dav-ran-DI', 'تصرّف برباطة جأش في الحريق.', 'لە ئاگرکەوتنەکەدا بە ئارامی هەڵسوکەوتی کرد.']),
      note: b('ليست ضدّ «sıcakkanlı»: هذه للهدوء في الأزمات، وتلك للودّ.', 'پێچەوانەی «sıcakkanlı» نییە.'),
    },
    w('vicdanlı', 'vic-dan-LI', 'ذو ضمير', 'ویژدانی',
      ['Vicdanlı bir insan, kimseyi mağdur etmez.', 'vic-dan-LI BİR in-SAN kim-se-Yİ mağ-DUR et-MEZ', 'إنسان ذو ضمير، لا يظلم أحداً.', 'مرۆڤێکی ویژدانییە، ستەم لە کەس ناکات.']),
  ]),
  ...pack('emotions', 'b2', 'adjective', [
    {
      ...w('tedirgin', 'te-dir-GİN', 'قلق، غير مرتاح', 'نائارام',
        ['Haberi duyunca tedirgin oldu.', 'ha-be-Rİ du-yun-CA te-dir-GİN ol-DU', 'قلق حين سمع الخبر.', 'کاتێک هەواڵەکەی بیست نائارام بوو.']),
      note: b('أخفّ من «korkmuş» وأقرب إلى عدم الارتياح.', 'سووکترە لە «korkmuş».'),
    },
  ]),
  ...reviewKurdish(pack('personality', 'c1', 'adjective', [
    w('ağırbaşlı', 'a-ĞIR-baş-lı', 'رزين، وقور', 'سەنگین',
      ['Genç yaşına rağmen çok ağırbaşlı.', 'GENÇ ya-şı-NA rağ-MEN ÇOK a-ĞIR-baş-lı', 'وقور جداً رغم صغر سنّه.', 'سەرەڕای گەنجیی زۆر سەنگینە.']),
    w('ölçülü', 'öl-çü-LÜ', 'معتدل، متوازن في القول والفعل', 'ئەندازەدار',
      ['Tartışmada ölçülü konuştu.', 'tar-tış-ma-DA öl-çü-LÜ ko-nuş-TU', 'تكلّم باعتدال في النقاش.', 'لە مشتومڕەکەدا بە ئەندازە قسەی کرد.']),
  ]), 'the Sorani renderings are approximations'),
];

export const LEX_B27_CHARACTER: VocabItem[] = [...TIME_AND_TALK, ...TEMPER];
