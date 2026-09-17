import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 21 — making and hearing music. The Turkish forms a learner
 * actually needs: the `türkü` sung at a wedding, the `saz` a grandfather
 * teaches, the `davul zurna` pair that opens a `halay`, and the studio
 * words — `prova`, `akort`, `nakarat`, `güfte` — that come up whenever
 * anyone talks about a song.
 */

const PERFORMANCE: VocabItem[] = [
  ...pack('arts', 'a2', 'noun', [
    {
      ...w('türkü', 'tür-KÜ', 'أغنية شعبية تركية', 'گۆرانیی گەلی',
        ['Düğünde herkes birlikte türkü söyledi.', 'dü-ğün-DE her-KES bir-LİK-te tür-KÜ söy-le-Dİ', 'غنّى الجميع معاً أغنية شعبية في العرس.', 'لە ئاهەنگەکەدا هەموان پێکەوە گۆرانیی گەلییان گوت.']),
      note: b('الأغنية الشعبية المجهولة المؤلّف غالباً، في مقابل «şarkı» الأغنية عامةً.', 'جیاوازە لە «şarkı» کە گۆرانیی گشتییە.'),
    },
    w('konser', 'kon-SER', 'حفلة موسيقية', 'کۆنسێرت',
      ['Cumartesi akşamı açık havada konser var.', 'cu-mar-te-Sİ ak-şa-MI a-ÇIK ha-va-DA kon-SER VAR', 'هناك حفلة موسيقية في الهواء الطلق مساء السبت.', 'شەوی شەممە کۆنسێرتێک لە هەوای کراوەدا هەیە.']),
    {
      ...w('albüm', 'al-BÜM', 'ألبوم', 'ئەلبوم',
        ['Grubun yeni albümü bu ay çıkıyor.', 'gru-BUN ye-Nİ al-bü-MÜ BU AY çı-kı-YOR', 'يصدر ألبوم الفرقة الجديد هذا الشهر.', 'ئەلبومی نوێی گرووپەکە ئەم مانگە دەردەچێت.']),
      note: b('ويُقال لألبوم الصور أيضاً: «fotoğraf albümü».', '«fotoğraf albümü» = ئەلبومی وێنە.'),
    },
  ]),
  ...pack('arts', 'b1', 'noun', [
    {
      ...w('saz', 'SAZ', 'آلة السّاز الوترية', 'ساز',
        ['Dedesi ona saz çalmayı öğretti.', 'de-de-Sİ o-NA SAZ çal-ma-YI öğ-ret-Tİ', 'علّمه جدّه العزف على السّاز.', 'باپیری فێری ساز ژەنینی کرد.']),
      note: b('الآلة الشعبية الأشهر في تركيا، وتُسمّى «bağlama» أيضاً.', 'هەروەها پێی دەگوترێت «bağlama».'),
    },
    w('melodi', 'me-lo-Dİ', 'لحن', 'مێلۆدی',
      ['Şarkının melodisi kulağıma takıldı.', 'şar-kı-NIN me-lo-di-Sİ ku-la-ğı-MA ta-kıl-DI', 'علق لحن الأغنية في أذني.', 'مێلۆدیی گۆرانییەکە لە گوێمدا مایەوە.']),
    {
      ...w('ritim', 'ri-TİM', 'إيقاع', 'ڕیتم',
        ['Davulun ritmine uyarak alkışladık.', 'da-vu-LUN rit-mi-NE u-ya-RAK al-kış-la-DIK', 'صفّقنا على إيقاع الطبل.', 'بەپێی ڕیتمی دەهۆڵەکە چەپڵەمان لێدا.']),
      note: b('تسقط الحركة عند الإضافة: «ritmi» لا «ritimi».', 'لە زیادکردندا دەبێتە «ritmi».'),
    },
    {
      ...w('şef', 'ŞEF', 'قائد الأوركسترا؛ رئيس', 'سەرۆکی ئۆرکێسترا',
        ['Orkestra şefi sahneye çıkınca salon alkışladı.', 'or-kes-TRA şe-Fİ sah-ne-YE çı-kın-CA sa-LON al-kış-la-DI', 'صفّقت القاعة حين صعد قائد الأوركسترا إلى المسرح.', 'کاتێک سەرۆکی ئۆرکێسترا سەرکەوتە سەر شانۆ، هۆڵەکە چەپڵەی لێدا.']),
      note: b('تُستعمل في العمل أيضاً: رئيس القسم، وكبير الطبّاخين.', 'لە کاردا: بەڕێوەبەر یان سەرچێشتلێنەر.'),
    },
  ]),
  ...pack('arts', 'b2', 'noun', [
    {
      ...w('çalgı', 'çal-GI', 'آلة موسيقية', 'ئامێری مۆسیقا',
        ['Bu müzikte hangi çalgılar kullanılmış?', 'BU mü-zik-TE han-Gİ çal-gı-LAR kul-la-nıl-MIŞ', 'أيّ آلات استُعملت في هذه الموسيقى؟', 'لەم مۆسیقایەدا چ ئامێرێک بەکارهاتووە؟']),
      note: b('الكلمة التركية الأصل في مقابل الدخيل «enstrüman».', 'وشەی تورکییە لە بری «enstrüman».'),
    },
    w('prova', 'PRO-va', 'بروفة، تمرين قبل العرض', 'ڕاهێنان',
      ['Koro yarınki konser için prova yaptı.', 'ko-RO ya-rın-Kİ kon-SER i-ÇİN PRO-va yap-TI', 'أجرت الجوقة بروفة لحفلة الغد.', 'کۆڕەکە بۆ کۆنسێرتی سبەینێ ڕاهێنانی کرد.']),
    {
      ...w('tempo', 'TEM-po', 'سرعة الإيقاع', 'تێمپۆ',
        ['Parçanın temposu gittikçe hızlandı.', 'par-ça-NIN tem-po-SU git-tik-ÇE hız-lan-DI', 'تسارع إيقاع المقطوعة شيئاً فشيئاً.', 'تێمپۆی پارچەکە وردە وردە خێراتر بوو.']),
      note: b('ويُقال لسرعة العمل: «iş temposu».', '«iş temposu» = خێرایی کار.'),
    },
    w('klarnet', 'klar-NET', 'كلارينيت', 'کلارنێت',
      ['Klarnet sesi düğüne başka bir hava katıyor.', 'klar-NET se-Sİ dü-ğü-NE baş-KA BİR ha-VA ka-tı-YOR', 'يضفي صوت الكلارينيت على العرس جوّاً آخر.', 'دەنگی کلارنێت کەشێکی جیاواز دەداتە ئاهەنگەکە.']),
    {
      ...w('zurna', 'zur-NA', 'مزمار الزُّرنا', 'زوڕنا',
        ['Davul zurna eşliğinde halay çektiler.', 'da-VUL zur-NA eş-li-ğin-DE ha-LAY çek-ti-LER', 'رقصوا الحلاي على أنغام الطبل والزُّرنا.', 'بە دەهۆڵ و زوڕنا هەڵپەڕکێیان کرد.']),
      note: b('«davul zurna» اقتران ثابت للعرس والاحتفال.', '«davul zurna» بۆ ئاهەنگ.'),
    },
    w('ilahi', 'i-la-Hİ', 'نشيد ديني', 'ئیلاهی',
      ['Camide topluca ilahi okundu.', 'ca-mi-DE top-lu-CA i-la-Hİ o-kun-DU', 'أُنشد نشيد ديني جماعةً في الجامع.', 'لە مزگەوتەکەدا بە کۆمەڵ ئیلاهی خوێندرایەوە.']),
    w('konservatuvar', 'kon-ser-va-tu-VAR', 'معهد الموسيقى', 'کۆنسێرڤاتوار',
      ['Kızı konservatuvarda keman okuyor.', 'kı-ZI kon-ser-va-tu-var-DA ke-MAN o-ku-YOR', 'تدرس ابنته الكمان في معهد الموسيقى.', 'کچەکەی لە کۆنسێرڤاتوار کەمانچە دەخوێنێت.']),
  ]),
  ...pack('arts', 'c1', 'noun', [
    {
      ...w('ezgi', 'ez-Gİ', 'نغمة، لحن', 'ئاواز',
        ['Türkünün ezgisi hüzünlü.', 'tür-kü-NÜN ez-gi-Sİ hü-zün-LÜ', 'لحن الأغنية الشعبية حزين.', 'ئاوازی گۆرانییە گەلییەکە خەمگینە.']),
      note: b('الكلمة التركية الأصل في مقابل «melodi».', 'وشەی تورکییە لە بری «melodi».'),
    },
  ]),
];

const STUDIO: VocabItem[] = reviewKurdish([
  ...pack('arts', 'b2', 'noun', [
    {
      ...w('nakarat', 'na-ka-RAT', 'اللازمة، المقطع المتكرّر', 'نەقەرات',
        ['Şarkının nakaratını herkes ezbere biliyor.', 'şar-kı-NIN na-ka-ra-tı-NI her-KES ez-be-RE bi-li-YOR', 'يحفظ الجميع لازمة الأغنية عن ظهر قلب.', 'هەمووان نەقەراتی گۆرانییەکە لەبەرە.']),
      note: b('ومجازياً لما يُكرَّر بلا طائل: «hep aynı nakarat».', 'مەجازی: «hep aynı nakarat».'),
    },
    w('solist', 'so-LİST', 'مؤدٍّ منفرد', 'گۆرانیبێژی تاک',
      ['Konserde solist iki şarkı söyledi.', 'kon-ser-DE so-LİST i-Kİ şar-KI söy-le-Dİ', 'أدّى المنفرد أغنيتين في الحفلة.', 'لە کۆنسێرتەکەدا گۆرانیبێژی تاک دوو گۆرانیی گوت.']),
    {
      ...w('akort', 'a-KORT', 'ضبط نغمة الآلة (دوزان)', 'ڕێکخستنی دەنگی ئامێر',
        ['Gitarın akordu bozulmuş.', 'gi-ta-RIN a-kor-DU bo-zul-MUŞ', 'اختلّ ضبط نغمة الغيتار.', 'ڕێکخستنی دەنگی گیتارەکە تێکچووە.']),
      note: b('«akort etmek» يضبط نغمة الآلة.', '«akort etmek» = ڕێکخستنی دەنگ.'),
    },
  ]),
  ...pack('arts', 'c1', 'noun', [
    {
      ...w('güfte', 'güf-TE', 'كلمات الأغنية', 'دەقی گۆرانی',
        ['Şarkının güftesi eski bir şiirden alınmış.', 'şar-kı-NIN güf-te-Sİ es-Kİ BİR şi-ir-DEN a-lın-MIŞ', 'أُخذت كلمات الأغنية من قصيدة قديمة.', 'دەقی گۆرانییەکە لە شیعرێکی کۆنەوە وەرگیراوە.']),
      note: b('في مقابل «beste» اللحن: يقال «güftesi ve bestesi».', 'بەرامبەر «beste» کە ئاوازە.'),
    },
  ]),
], 'Sorani music terminology is unsettled; descriptive renderings used');

export const LEX_B21_MUSIC: VocabItem[] = [...PERFORMANCE, ...STUDIO];
