import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 32 — how Turkish speakers address each other and react out
 * loud: the titles that follow a first name (`Ahmet Bey`, `Ayşe Hanım`)
 * and their formal forms, plus the reactions and formulas a learner hears
 * on day one — `tamam`, `bravo`, `of`, `yahu`, `çok yaşa`.
 */

const TITLES: VocabItem[] = [
  ...pack('people', 'a2', 'noun', [
    {
      ...w('bey', 'BEY', 'لقب تشريف للرجل بعد الاسم الأول', 'بەگ',
        ['Ahmet Bey toplantıda.', 'ah-MET BEY top-lan-tı-DA', 'السيد أحمد في الاجتماع.', 'ئەحمەد بەگ لە کۆبوونەوەدایە.']),
      note: b('تأتي بعد الاسم الأول لا بعد اسم العائلة: «Ahmet Bey» لا «Yılmaz Bey».', 'دوای ناوی یەکەم دێت.'),
    },
    {
      ...w('hanım', 'ha-NIM', 'لقب تشريف للمرأة بعد الاسم الأول', 'خانم',
        ['Ayşe Hanım sizi bekliyor.', 'ay-ŞE ha-NIM si-Zİ bek-li-YOR', 'السيدة عائشة تنتظرك.', 'عەیشە خانم چاوەڕێت دەکات.']),
      note: b('ومنها «ev hanımı» ربّة البيت.', '«ev hanımı» = خانمی ماڵ.'),
    },
  ]),
  ...pack('people', 'b1', 'noun', [
    {
      ...w('beyefendi', 'be-ye-fen-Dİ', 'سيّدي (مخاطبة مهذّبة)', 'بەڕێز',
        ['Beyefendi, sıra sizde.', 'be-ye-fen-Dİ sı-RA siz-DE', 'تفضّل يا سيّدي، الدور لك.', 'بەڕێز، نۆرەی تۆیە.']),
      note: b('تُستعمل وحدها لمخاطبة رجل لا تعرف اسمه.', 'بۆ بانگکردنی پیاوێکی نەناسراو.'),
    },
    w('hanımefendi', 'ha-nı-me-fen-Dİ', 'سيّدتي', 'خاتوو',
      ['Hanımefendi, kartınızı unuttunuz.', 'ha-nı-me-fen-Dİ kar-tı-nı-ZI u-nut-tu-NUZ', 'سيّدتي، نسيت بطاقتك.', 'خاتوو، کارتەکەت لەبیر چوو.']),
  ]),
  ...pack('people', 'b2', 'noun', [
    {
      ...w('efendi', 'e-fen-Dİ', 'سيّد؛ لقب قديم', 'ئەفەندی',
        ['Eski romanlarda efendi sözü çok geçer.', 'es-Kİ ro-man-lar-DA e-fen-Dİ sö-ZÜ ÇOK ge-ÇER', 'ترد كلمة «أفندي» كثيراً في الروايات القديمة.', 'لە ڕۆمانە کۆنەکاندا وشەی ئەفەندی زۆر دێت.']),
      note: b('ومنها «efendim?» وهي جواب النداء ومعناها أيضاً «عفواً؟».', '«efendim?» وەڵامی بانگکردنە.'),
    },
  ]),
];

const OUT_LOUD: VocabItem[] = [
  ...pack('expressions', 'a1', 'interjection', [
    {
      ...w('tamam', 'ta-MAM', 'تمام، حسناً', 'باشە',
        ['Tamam, yarın görüşürüz.', 'ta-MAM ya-RIN gö-rü-şü-RÜZ', 'حسناً، نلتقي غداً.', 'باشە، سبەینێ یەکتر دەبینینەوە.']),
      note: b('وتأتي صفةً بمعنى «كامل»: «tamam mı?» هل تمّ؟', 'وەک ئاوەڵناو: تەواو.'),
    },
  ]),
  ...pack('expressions', 'a2', 'interjection', [
    w('bravo', 'BRA-vo', 'برافو، أحسنت', 'براڤۆ',
      ['Bravo, çok güzel çalmışsın!', 'BRA-vo ÇOK gü-ZEL çal-mış-SIN', 'برافو، عزفت بشكل جميل جداً!', 'براڤۆ، زۆر جوان ژەنیوتە!']),
    {
      ...w('of', 'OF', 'أُفّ (ضجر أو تعب)', 'ئۆف',
        ['Of, yine geç kaldık!', 'OF yi-NE GEÇ kal-DIK', 'أُفّ، تأخّرنا مجدّداً!', 'ئۆف، دووبارە درەنگ کەوتین!']),
      note: b('ومنها «offf» ممدودةً للتذمّر، و«of çekmek» يتنهّد ضجراً.', '«of çekmek» = ئاخ هەڵکێشان.'),
    },
  ]),
  ...pack('expressions', 'a2', 'phrase', [
    {
      ...w('çok yaşa', 'ÇOK ya-şa', 'يرحمك الله (لمن عطس)', 'تەمەن درێژ',
        ['Hapşırınca ona çok yaşa dedik.', 'hap-şı-rın-CA o-NA ÇOK ya-şa de-DİK', 'قلنا له «يرحمك الله» حين عطس.', 'کاتێک پژمی، پێمان گوت تەمەن درێژ.']),
      note: b('والردّ عليها «sen de gör» أو «hep beraber».', 'وەڵامەکەی: «sen de gör».'),
    },
  ]),
  ...reviewKurdish(pack('informal', 'b2', 'interjection', [
    {
      ...w('yahu', 'ya-HU', 'يا رجل! (تعجّب ودّي أو تذمّر)', 'کوڕە!',
        ['Yahu bunu bana neden söylemedin?', 'ya-HU bu-NU ba-NA ne-DEN söy-le-me-DİN', 'يا رجل، لماذا لم تقل لي هذا؟', 'کوڕە، بۆچی ئەمەت پێ نەگوتم؟']),
      note: b('بين الأصدقاء؛ تلطّف العتاب أو تزيد التعجّب.', 'لە نێوان هاوڕێکاندا.'),
    },
  ]), 'the Sorani equivalent is gendered where the Turkish is not'),
];

export const LEX_B32_ADDRESS: VocabItem[] = [...TITLES, ...OUT_LOUD];
