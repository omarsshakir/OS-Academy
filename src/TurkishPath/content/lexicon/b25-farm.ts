import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 25 — working the land and keeping animals: the garden jobs
 * (`sulama`, `budama`, `aşılamak`, `fide`, `yabani ot`), the old hand
 * tools still sold in village markets (`orak`, `tırpan`), and the trades
 * a Turkish village lives on — `arıcılık`, `bağcılık`, `seracılık`,
 * `mandıra`.
 */

const GARDEN_WORK: VocabItem[] = [
  ...pack('nature', 'b1', 'noun', [
    {
      ...w('fide', 'fi-DE', 'شتلة خضار', 'نەمام',
        ['Domates fidelerini bahçeye diktik.', 'do-ma-TES fi-de-le-ri-Nİ bah-çe-YE dik-TİK', 'زرعنا شتلات الطماطم في الحديقة.', 'نەمامەکانی تەماتەمان لە باخچەکە چاند.']),
      note: b('في مقابل «fidan» وهي شتلة الشجرة.', 'جیاوازە لە «fidan».'),
    },
    w('sulama', 'su-la-MA', 'ريّ', 'ئاودان',
      ['Tarlanın sulaması sabah yapılıyor.', 'tar-la-NIN su-la-ma-SI sa-BAH ya-pı-lı-YOR', 'يجري ريّ الحقل في الصباح.', 'ئاودانی کێڵگەکە بەیانییان دەکرێت.']),
    w('yabani ot', 'ya-ba-Nİ ot', 'أعشاب ضارّة', 'گیای هەرزە',
      ['Bahçedeki yabani otları temizledik.', 'bah-çe-de-Kİ ya-ba-Nİ ot-la-RI te-miz-le-DİK', 'نظّفنا الأعشاب الضارّة من الحديقة.', 'گیا هەرزەکانی باخچەکەمان پاک کردەوە.']),
    w('çalı', 'ça-LI', 'شجيرة، دغل', 'دەوەن',
      ['Tavşan çalıların arasına kaçtı.', 'tav-ŞAN ça-lı-la-RIN a-ra-sı-NA kaç-TI', 'هرب الأرنب بين الشجيرات.', 'کەروێشکەکە بۆ نێو دەوەنەکان هەڵات.']),
  ]),
  ...pack('nature', 'b2', 'noun', [
    w('budama', 'bu-da-MA', 'تقليم الأشجار', 'قڕکردنی دار',
      ['Ağaçların budaması kış sonunda yapılır.', 'a-ğaç-la-RIN bu-da-ma-SI KIŞ so-nun-DA ya-pı-LIR', 'يُجرى تقليم الأشجار في آخر الشتاء.', 'قڕکردنی دارەکان لە کۆتایی زستاندا دەکرێت.']),
    w('zeytinlik', 'zey-tin-LİK', 'بستان زيتون', 'باخی زەیتوون',
      ['Ailenin sahilde bir zeytinliği var.', 'a-i-le-NİN sa-hil-DE BİR zey-tin-li-Ği VAR', 'للعائلة بستان زيتون على الساحل.', 'بنەماڵەکە باخێکی زەیتوونیان لە کەنار دەریا هەیە.']),
  ]),
  ...pack('nature', 'c1', 'verb', [
    {
      ...w('aşılamak', 'a-şı-la-MAK', 'يطعّم الشجرة؛ يلقّح', 'پێوەدان',
        ['Bahçıvan armut ağacını aşıladı.', 'bah-çı-VAN ar-MUT a-ğa-cı-NI a-şı-la-DI', 'طعّم البستاني شجرة الإجّاص.', 'باخەوانەکە دارە هەرمێیەکەی پێوەدا.']),
      note: b('وتُقال للتطعيم الطبّي أيضاً، ومجازياً: «sevgi aşılamak» يغرس المحبّة.', 'بۆ کوتانی پزیشکیش؛ مەجازی: «sevgi aşılamak».'),
    },
  ]),
  ...reviewKurdish(pack('nature', 'c1', 'noun', [
    {
      ...w('bostan', 'bos-TAN', 'بستان خضار، مبطخة', 'بێستان',
        ['Nehir kenarındaki bostandan karpuz aldık.', 'ne-HİR ke-na-rın-da-Kİ bos-tan-DAN kar-PUZ al-DIK', 'اشترينا بطّيخاً من البستان قرب النهر.', 'لە بێستانی کەناری ڕووبارەکە شووتیمان کڕی.']),
      note: b('تُقال خاصّةً لمزارع البطّيخ والشمّام.', 'زۆرتر بۆ کێڵگەی شووتی.'),
    },
  ]), 'the Sorani word covers a slightly different kind of plot'),
];

const ANIMALS_AND_TRADES: VocabItem[] = [
  ...pack('animals', 'b1', 'noun', [
    {
      ...w('yem', 'YEM', 'علف؛ طُعم', 'ئالیک',
        ['Tavuklara yem verdik.', 'ta-vuk-la-RA YEM ver-DİK', 'أعطينا الدجاج علفاً.', 'ئالیکمان بە مریشکەکان دا.']),
      note: b('وهي طُعم الصيد أيضاً: «balık yemi»؛ ومجازياً «yem olmak» يقع فريسةً.', '«balık yemi»؛ مەجازی: «yem olmak».'),
    },
    {
      ...w('sürü', 'sü-RÜ', 'قطيع', 'مێگەل',
        ['Çoban sürüyü dağa çıkardı.', 'ço-BAN sü-rü-YÜ da-ĞA çı-kar-DI', 'أصعد الراعي القطيع إلى الجبل.', 'شوانەکە مێگەلەکەی بردە سەر چیا.']),
      note: b('وعامّيةً بمعنى «كثير»: «sürüyle insan» ناس بالجملة.', 'بە خۆماڵی: «sürüyle insan».'),
    },
    w('arı kovanı', 'a-RI ko-va-nı', 'خلية نحل', 'هەنگدان',
      ['Dedem bahçeye iki arı kovanı koydu.', 'de-DEM bah-çe-YE i-Kİ a-RI ko-va-nı koy-DU', 'وضع جدّي خليّتَي نحل في الحديقة.', 'باپیرم دوو هەنگدانی خستە باخچەکەوە.']),
  ]),
  ...pack('nature', 'b2', 'verb', [
    w('sağmak', 'sağ-MAK', 'يحلب', 'دۆشین',
      ['Her sabah inekleri sağıyor.', 'HER sa-BAH i-nek-le-Rİ sa-ğı-YOR', 'يحلب الأبقار كلّ صباح.', 'هەموو بەیانییەک مانگاکان دەدۆشێت.']),
  ]),
  ...pack('work', 'b2', 'noun', [
    w('arıcılık', 'a-rı-cı-LIK', 'تربية النحل', 'هەنگەوانی',
      ['Köyde arıcılık yaygın.', 'köy-DE a-rı-cı-LIK yay-GIN', 'تربية النحل منتشرة في القرية.', 'هەنگەوانی لە گوندەکەدا باوە.']),
    w('bağcılık', 'bağ-cı-LIK', 'زراعة الكروم', 'ڕەزەوانی',
      ['Bölgede bağcılık önemli bir geçim kaynağı.', 'böl-ge-DE bağ-cı-LIK ö-NEM-li BİR ge-ÇİM kay-na-ĞI', 'زراعة الكروم مورد رزق مهمّ في المنطقة.', 'ڕەزەوانی لە ناوچەکەدا سەرچاوەیەکی گرنگی بژێوییە.']),
  ]),
  ...reviewKurdish([
    ...pack('work', 'b2', 'noun', [
      w('mandıra', 'man-dı-RA', 'مزرعة ألبان', 'شیرەخانە',
        ['Peyniri köydeki mandıradan alıyoruz.', 'pey-ni-Rİ köy-de-Kİ man-dı-ra-DAN a-lı-YO-ruz', 'نشتري الجبن من مزرعة الألبان في القرية.', 'پەنیرەکە لە شیرەخانەی گوندەکە دەکڕین.']),
    ]),
    ...pack('work', 'c1', 'noun', [
      w('seracılık', 'se-ra-cı-LIK', 'الزراعة في البيوت البلاستيكية', 'کشتوکاڵی سێرا',
        ['Bu bölgede seracılık çok gelişmiş.', 'BU böl-ge-DE se-ra-cı-LIK ÇOK ge-liş-MİŞ', 'تطوّرت الزراعة المحمية كثيراً في هذه المنطقة.', 'لەم ناوچەیەدا کشتوکاڵی سێرا زۆر پەرەی سەندووە.']),
    ]),
    ...pack('nature', 'c1', 'noun', [
      w('mera', 'me-RA', 'مرعى', 'لەوەڕگا',
        ['Hayvanlar yazın merada otluyor.', 'hay-van-LAR ya-ZIN me-ra-DA ot-lu-YOR', 'ترعى الحيوانات في المرعى صيفاً.', 'ئاژەڵەکان لە هاویندا لە لەوەڕگادا دەلەوەڕێن.']),
    ]),
    ...pack('animals', 'c1', 'noun', [
      w('ipek böceği', 'i-PEK bö-ce-ği', 'دودة القزّ', 'کرمی ئاوریشم',
        ['İpek böceği dut yaprağıyla beslenir.', 'i-PEK bö-ce-Ği DUT yap-ra-ğıy-LA bes-le-NİR', 'تتغذّى دودة القزّ على ورق التوت.', 'کرمی ئاوریشم بە گەڵای دار تووت دەژی.']),
    ]),
    ...pack('tools', 'c1', 'noun', [
      {
        ...w('orak', 'o-RAK', 'منجل', 'داس',
          ['Eskiden ekinler orakla biçilirdi.', 'es-ki-DEN e-kin-LER o-rak-LA bi-çi-lir-Dİ', 'كان الزرع يُحصد بالمنجل قديماً.', 'پێشتر دانەوێڵە بە داس دەدرایەوە.']),
        note: b('ومنه اسم شهر تمّوز القديم: «Orak Ayı».', '«Orak Ayı» = ناوی کۆنی تەمووز.'),
      },
      w('tırpan', 'tır-PAN', 'منجل طويل المقبض', 'داسی دەستەدرێژ',
        ['Otları tırpanla kesti.', 'ot-la-RI tır-pan-LA kes-Tİ', 'قصّ الأعشاب بالمنجل الطويل.', 'گیاکانی بە داسی دەستەدرێژ بڕییەوە.']),
      w('bal mumu', 'BAL mu-mu', 'شمع العسل', 'مۆمی هەنگوین',
        ['Mumları bal mumundan yapıyor.', 'mum-la-RI BAL mu-mun-DAN ya-pı-YOR', 'يصنع الشموع من شمع العسل.', 'مۆمەکان لە مۆمی هەنگوین دروست دەکات.']),
    ]),
  ], 'Sorani rural vocabulary varies by region'),
];

export const LEX_B25_FARM: VocabItem[] = [...GARDEN_WORK, ...ANIMALS_AND_TRADES];
