import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 24 — army words a reader of Turkish news or a listener to
 * family talk needs: `askerlik`, the compulsory service every Turkish man
 * has an opinion about, the ranks and places (`subay`, `komutan`, `rütbe`,
 * `kışla`, `tabur`), and the vocabulary of conflict — `savunma` /
 * `saldırı`, `cephe`, `siper`, `kuşatma`, `zafer`, `esir`.
 *
 * Several of these are commoner outside the barracks than inside: savunma
 * is a football defence and a lawyer's case, cephe is a building façade.
 */

const SERVICE: VocabItem[] = [
  ...pack('clothing', 'a2', 'noun', [
    w('üniforma', 'ü-ni-for-MA', 'زيّ رسمي', 'یونیفۆرم',
      ['Okulda üniforma zorunlu mu?', 'o-kul-DA ü-ni-for-MA zo-run-LU mu', 'هل الزيّ الرسمي إلزامي في المدرسة؟', 'لە قوتابخانەدا یونیفۆرم پێویستە؟']),
  ]),
  ...pack('society', 'b1', 'noun', [
    {
      ...w('askerlik', 'as-ker-LİK', 'الخدمة العسكرية', 'خزمەتی سەربازی',
        ['Askerliğini iki yıl önce yaptı.', 'as-ker-li-ği-Nİ i-Kİ YIL ÖN-ce yap-TI', 'أدّى خدمته العسكرية قبل عامين.', 'خزمەتی سەربازییەکەی دوو ساڵ لەمەوبەر تەواو کرد.']),
      note: b('إلزامية للرجال في تركيا؛ ويقال «askerlik yapmak» يؤدّي الخدمة.', 'لە تورکیا بۆ پیاوان پێویستە.'),
    },
  ]),
  ...pack('society', 'b2', 'noun', [
    w('subay', 'su-BAY', 'ضابط', 'ئەفسەر',
      ['Babası emekli bir subay.', 'ba-ba-SI e-mek-Lİ BİR su-BAY', 'أبوه ضابط متقاعد.', 'باوکی ئەفسەرێکی خانەنشینە.']),
    w('komutan', 'ko-mu-TAN', 'قائد عسكري', 'فەرماندە',
      ['Komutan askerleri sabah erkenden topladı.', 'ko-mu-TAN as-ker-le-Rİ sa-BAH er-ken-DEN top-la-DI', 'جمع القائد الجنود باكراً في الصباح.', 'فەرماندەکە بەیانی زوو سەربازەکانی کۆکردەوە.']),
    {
      ...w('rütbe', 'rüt-BE', 'رتبة عسكرية', 'پلەی سەربازی',
        ['Yıllar içinde rütbesi yükseldi.', 'yıl-LAR i-çin-DE rüt-be-Sİ yük-sel-Dİ', 'ارتفعت رتبته مع السنين.', 'بە تێپەڕبوونی ساڵان پلەکەی بەرزبووەوە.']),
      note: b('وتُقال للمكانة عامّةً: «rütbe atlamak» يقفز درجةً.', 'بۆ پلەی گشتیش: «rütbe atlamak».'),
    },
  ]),
];

const CONFLICT: VocabItem[] = [
  ...pack('society', 'b1', 'noun', [
    {
      ...w('savunma', 'sa-vun-MA', 'دفاع', 'بەرگری',
        ['Takımın savunması çok güçlü.', 'ta-kı-MIN sa-vun-ma-SI ÇOK güç-LÜ', 'دفاع الفريق قوي جداً.', 'بەرگریی تیپەکە زۆر بەهێزە.']),
      opposite: ['saldırı'],
      note: b('تشمل الدفاع في المحكمة والرياضة: «savunma avukatı»، «savunma hattı».', 'لە دادگا و وەرزشیشدا.'),
    },
    {
      ...w('saldırı', 'sal-dı-RI', 'هجوم', 'هێرش',
        ['Saldırıdan sonra bölgede güvenlik artırıldı.', 'sal-dı-rı-DAN SON-ra böl-ge-DE gü-ven-LİK ar-tı-rıl-DI', 'زيدت الإجراءات الأمنية في المنطقة بعد الهجوم.', 'دوای هێرشەکە ئاسایش لە ناوچەکەدا زیاد کرا.']),
      opposite: ['savunma'],
    },
    {
      ...w('zafer', 'za-FER', 'نصر، انتصار', 'سەرکەوتن',
        ['Halk zaferi sokaklarda kutladı.', 'HALK za-fe-Rİ so-kak-lar-DA kut-la-DI', 'احتفل الناس بالنصر في الشوارع.', 'خەڵکی لە شەقامەکاندا ئاهەنگی سەرکەوتنیان گێڕا.']),
      opposite: ['yenilgi'],
      note: b('ومنه «Zafer Bayramı» عيد النصر في 30 آب/أغسطس.', '«Zafer Bayramı» = جەژنی سەرکەوتن.'),
    },
  ]),
  ...pack('society', 'b2', 'noun', [
    {
      ...w('esir', 'e-SİR', 'أسير', 'دیل',
        ['Savaşta esir düşen askerler geri döndü.', 'sa-vaş-TA e-SİR dü-ŞEN as-ker-LER ge-Rİ dön-DÜ', 'عاد الجنود الذين وقعوا في الأسر.', 'ئەو سەربازانەی لە جەنگدا دیل کەوتبوون گەڕانەوە.']),
      note: b('«esir almak» يأسر، «esir düşmek» يقع أسيراً.', '«esir almak»، «esir düşmek».'),
    },
  ]),
  ...pack('tools', 'b2', 'noun', [
    w('tüfek', 'tü-FEK', 'بندقية', 'تفەنگ',
      ['Avcı tüfeğini omzuna astı.', 'av-CI tü-fe-ği-Nİ om-zu-NA as-TI', 'علّق الصيّاد بندقيته على كتفه.', 'ڕاوچییەکە تفەنگەکەی لە شانی هەڵواسی.']),
    w('mermi', 'mer-Mİ', 'رصاصة، قذيفة', 'فیشەک',
      ['Mermiler duvara saplanmış.', 'mer-mi-LER du-va-RA sap-lan-MIŞ', 'انغرست الرصاصات في الجدار.', 'فیشەکەکان لە دیوارەکەدا چەقیون.']),
  ]),
];

const POSITIONS: VocabItem[] = reviewKurdish([
  ...pack('places', 'b2', 'noun', [
    w('kışla', 'kış-LA', 'ثكنة عسكرية', 'بارەگای سەربازی',
      ['Askerler kışlaya döndü.', 'as-ker-LER kış-la-YA dön-DÜ', 'عاد الجنود إلى الثكنة.', 'سەربازەکان گەڕانەوە بارەگاکە.']),
  ]),
  ...pack('society', 'b2', 'noun', [
    {
      ...w('cephe', 'cep-HE', 'جبهة القتال؛ واجهة', 'بەرەی جەنگ',
        ['Askerler cepheye gönderildi.', 'as-ker-LER cep-he-YE gön-de-ril-Dİ', 'أُرسل الجنود إلى الجبهة.', 'سەربازەکان نێردران بۆ بەرەی جەنگ.']),
      note: b('ومعنى آخر شائع: واجهة المبنى «bina cephesi».', 'واتای دیکە: ڕووی بینا.'),
    },
    {
      ...w('general', 'ge-ne-RAL', 'جنرال', 'جێنەراڵ',
        ['Tören sırasında generaller ön sıradaydı.', 'tö-REN sı-ra-sın-DA ge-ne-ral-LER ÖN sı-ra-day-DI', 'كان الجنرالات في الصفّ الأول أثناء المراسم.', 'لە کاتی ڕێوڕەسمەکەدا جێنەراڵەکان لە ڕیزی پێشەوە بوون.']),
      note: b('لا علاقة لها بـ«genel» العامّ رغم التشابه.', 'پەیوەندی بە «genel»ەوە نییە.'),
    },
  ]),
  ...pack('society', 'c1', 'noun', [
    w('tabur', 'ta-BUR', 'كتيبة', 'تابوور',
      ['Bir tabur asker sınıra sevk edildi.', 'BİR ta-BUR as-KER sı-nı-RA SEVK e-dil-Dİ', 'أُرسلت كتيبة من الجنود إلى الحدود.', 'تابوورێک سەرباز بۆ سنوورەکە نێردران.']),
    {
      ...w('siper', 'si-PER', 'خندق، ساتر', 'سەنگەر',
        ['Askerler siperde bekliyordu.', 'as-ker-LER si-per-DE bek-li-YOR-du', 'كان الجنود ينتظرون في الخندق.', 'سەربازەکان لە سەنگەرەکەدا چاوەڕێ بوون.']),
      note: b('«siper almak» يحتمي، يتّخذ ساتراً.', '«siper almak» = پەناگرتن.'),
    },
    w('kuşatma', 'ku-şat-MA', 'حصار', 'گەمارۆ',
      ['Kuşatma aylarca sürdü.', 'ku-şat-MA ay-lar-CA sür-DÜ', 'استمرّ الحصار شهوراً.', 'گەمارۆکە بە مانگان درێژەی کێشا.']),
    w('terhis', 'ter-HİS', 'تسريح من الخدمة العسكرية', 'دەرچوون لە خزمەتی سەربازی',
      ['Terhis olduktan sonra işe başladı.', 'ter-HİS ol-duk-TAN SON-ra i-ŞE baş-la-DI', 'بدأ العمل بعد تسريحه من الخدمة.', 'دوای دەرچوونی لە خزمەتی سەربازی دەستی بە کار کرد.']),
  ]),
], 'Sorani military terminology varies between dialects and sources');

export const LEX_B24_ARMY: VocabItem[] = [...SERVICE, ...CONFLICT, ...POSITIONS];
