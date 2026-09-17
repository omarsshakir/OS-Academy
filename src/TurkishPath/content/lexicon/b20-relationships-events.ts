import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 20 — friendship and its opposite (`dost` / `düşman`,
 * `sadık` / `hain`, `küs` / `barışık`), love from `flört` to `evlilik
 * teklifi` and `balayı`, and the ceremonies that mark a life in Turkey:
 * the `sünnet` celebration, the `mevlit`, the invitation, the grave and the
 * words of condolence.
 */

const BONDS: VocabItem[] = [
  ...pack('relationships', 'a2', 'noun', [
    {
      ...w('dost', 'DOST', 'صديق حميم', 'دۆست',
        ['Onunla yirmi yıllık dostuz.', 'o-nun-LA yir-Mİ yıl-LIK DOS-tuz', 'نحن صديقان منذ عشرين عاماً.', 'من و ئەو بیست ساڵە دۆستین.']),
      opposite: ['düşman'],
      note: b('أعمق من «arkadaş»؛ ومنه «dostluk» الصداقة الحميمة.', 'قووڵترە لە «arkadaş».'),
    },
    w('balayı', 'BAL-a-yı', 'شهر العسل', 'مانگی هەنگوین',
      ['Balayı için Kapadokya’ya gittiler.', 'BAL-a-yı i-ÇİN ka-pa-DOK-ya-ya git-ti-LER', 'ذهبا إلى كبادوكيا لقضاء شهر العسل.', 'بۆ مانگی هەنگوین چوونە کاپادۆکیا.']),
  ]),
  ...pack('relationships', 'b1', 'noun', [
    {
      ...w('düşman', 'düş-MAN', 'عدوّ', 'دوژمن',
        ['İki ülke yüzyıllarca düşman kaldı.', 'i-Kİ ül-KE yüz-yıl-lar-CA düş-MAN kal-DI', 'ظلّ البلدان عدوّين قروناً.', 'هەردوو وڵات بە سەدان ساڵ دوژمن مانەوە.']),
      opposite: ['dost'],
    },
    w('evlilik teklifi', 'ev-li-LİK tek-li-fi', 'طلب الزواج', 'داوای هاوسەرگیری',
      ['Denizin kenarında ona evlilik teklifi etti.', 'de-ni-ZİN ke-na-rın-DA o-NA ev-li-LİK tek-li-fi et-Tİ', 'طلب يدها للزواج على شاطئ البحر.', 'لە کەناری دەریا داوای هاوسەرگیری لێکرد.']),
  ]),
  ...pack('relationships', 'b1', 'adjective', [
    {
      ...w('sadık', 'sa-DIK', 'وفيّ، مخلص', 'دڵسۆز',
        ['Köpekler sahiplerine çok sadıktır.', 'kö-pek-LER sa-hip-le-ri-NE ÇOK sa-DIK-tır', 'الكلاب وفيّة جداً لأصحابها.', 'سەگەکان زۆر دڵسۆزی خاوەنەکانیانن.']),
      opposite: ['hain'],
      note: b('ما يُخلَص له بحالة «-e / -a»؛ ومنه «sadakat» الوفاء.', 'بە «-e / -a»؛ «sadakat» = دڵسۆزی.'),
    },
    {
      ...w('hain', 'ha-İN', 'خائن', 'خائین',
        ['Casusun hain olduğu ortaya çıktı.', 'ca-su-SUN ha-İN ol-du-ğu or-ta-YA çık-TI', 'تبيّن أن الجاسوس خائن.', 'دەرکەوت کە سیخوڕەکە خائین بووە.']),
      opposite: ['sadık'],
      note: b('يأتي اسماً وصفةً: «hain bir plan» خطّة غادرة.', 'وەک ناو و ئاوەڵناو.'),
    },
    {
      ...w('küs', 'KÜS', 'متخاصم، مقاطِع', 'زویر',
        ['Kardeşimle iki gündür küsüz.', 'kar-de-şim-LE i-Kİ GÜN-dür KÜ-süz', 'أنا وأخي متخاصمان منذ يومين.', 'من و براکەم دوو ڕۆژە زویرین.']),
      opposite: ['barışık'],
      note: b('قطيعة الكلام بعد خلاف، ويكثر بين الأطفال والمقرّبين؛ ومنه «küsmek» يخاصم.', 'قسەنەکردن دوای ناکۆکی؛ «küsmek».'),
    },
  ]),
  ...pack('relationships', 'b2', 'adjective', [
    {
      ...w('dargın', 'dar-GIN', 'زعلان، متخاصم', 'دڵگران',
        ['Babasına yıllardır dargın.', 'ba-ba-sı-NA yıl-LAR-dır dar-GIN', 'هو زعلان من أبيه منذ سنوات.', 'چەند ساڵێکە لە باوکی دڵگرانە.']),
      note: b('قريب من «küs» لكنه أثقل وأطول أمداً.', 'نزیکە لە «küs» بەڵام قورسترە.'),
    },
    {
      ...w('barışık', 'ba-rı-ŞIK', 'متصالح', 'ئاشت',
        ['Artık kendimle barışığım.', 'AR-tık ken-dim-LE ba-rı-ŞI-ğım', 'صرت متصالحاً مع نفسي.', 'ئێستا لەگەڵ خۆمدا ئاشتم.']),
      opposite: ['küs'],
      note: b('من «barışmak» يتصالح؛ ومجازياً «kendiyle barışık» متصالح مع نفسه.', 'لە «barışmak»ەوە.'),
    },
  ]),
  ...pack('relationships', 'b2', 'noun', [
    w('düşmanlık', 'düş-man-LIK', 'عداوة', 'دوژمنایەتی',
      ['Aralarındaki düşmanlık yıllar önce başlamış.', 'a-ra-la-rın-da-Kİ düş-man-LIK yıl-LAR ÖN-ce baş-la-MIŞ', 'بدأت العداوة بينهم منذ سنوات.', 'دوژمنایەتیی نێوانیان چەند ساڵێک لەمەوبەر دەستی پێکردووە.']),
    {
      ...w('ihanet', 'i-ha-NET', 'خيانة', 'خیانەت',
        ['En yakın arkadaşının ihanetine uğradı.', 'EN ya-KIN ar-ka-da-şı-NIN i-ha-ne-ti-NE uğ-ra-DI', 'تعرّض لخيانة أقرب أصدقائه.', 'تووشی خیانەتی نزیکترین هاوڕێکەی بوو.']),
      note: b('«ihanet etmek» يخون.', '«ihanet etmek» = خیانەتکردن.'),
    },
  ]),
  ...pack('relationships', 'b2', 'verb', [
    {
      ...w('kavuşmak', 'ka-vuş-MAK', 'يلتقي بعد فراق', 'گەیشتنەوە بە یەک',
        ['Yıllar sonra ailesine kavuştu.', 'yıl-LAR SON-ra a-i-le-si-NE ka-vuş-TU', 'التمّ شمله بعائلته بعد سنوات.', 'دوای چەندین ساڵ گەیشتەوە بە خێزانەکەی.']),
      note: b('ما يُلتقى به بحالة «-e / -a»؛ ومجازياً: «hayaline kavuştu» حقّق حلمه.', 'مەجازی: «hayaline kavuştu» = گەیشتە خەونەکەی.'),
    },
  ]),
  ...reviewKurdish(pack('relationships', 'b2', 'noun', [
    w('flört', 'FLÖRT', 'علاقة عاطفية عابرة', 'دڵداری',
      ['Üniversitede kısa bir flört yaşadılar.', 'ü-ni-ver-si-te-DE kı-SA BİR FLÖRT ya-şa-dı-LAR', 'عاشا علاقة عاطفية قصيرة في الجامعة.', 'لە زانکۆدا دڵدارییەکی کورتیان هەبوو.']),
  ]), 'loan concept rendered descriptively in Sorani'),
];

const CEREMONIES: VocabItem[] = [
  ...pack('culture', 'b1', 'noun', [
    w('davetiye', 'da-ve-ti-YE', 'بطاقة دعوة', 'کارتی بانگهێشت',
      ['Düğün davetiyeleri dün postayla geldi.', 'dü-ĞÜN da-ve-ti-ye-le-Rİ DÜN pos-tay-LA gel-Dİ', 'وصلت بطاقات دعوة العرس بالبريد أمس.', 'کارتەکانی بانگهێشتی ئاهەنگەکە دوێنێ بە پۆستە گەیشتن.']),
    w('mezar', 'me-ZAR', 'قبر', 'گۆڕ',
      ['Bayramda dedemin mezarını ziyaret ettik.', 'bay-ram-DA de-de-MİN me-za-rı-NI zi-ya-RET et-TİK', 'زرنا قبر جدّي في العيد.', 'لە جەژندا سەردانی گۆڕی باپیرمان کرد.']),
    w('mezarlık', 'me-zar-LIK', 'مقبرة', 'گۆڕستان',
      ['Köyün mezarlığı tepenin üstünde.', 'kö-YÜN me-zar-lı-ĞI te-pe-NİN üs-tün-DE', 'مقبرة القرية على التلّ.', 'گۆڕستانی گوندەکە لەسەر گردەکەیە.']),
  ]),
  ...pack('culture', 'b2', 'noun', [
    {
      ...w('sünnet', 'sün-NET', 'ختان؛ السنّة', 'خەتەنە',
        ['Oğullarının sünnet düğününe bütün köyü davet ettiler.', 'o-ğul-la-rı-NIN sün-NET dü-ğü-nü-NE bü-TÜN kö-YÜ da-VET et-ti-LER', 'دعوا القرية كلها إلى حفل ختان ابنهم.', 'هەموو گوندەکەیان بۆ ئاهەنگی خەتەنەی کوڕەکەیان بانگهێشت کرد.']),
      note: b('معنى آخر دينياً: «السنّة» في مقابل «farz» الفرض.', 'واتای ئایینی: سوننەت.'),
    },
    {
      ...w('başsağlığı', 'BAŞ-sağ-lı-ğı', 'تعزية', 'سەرەخۆشی',
        ['Cenazede aileye başsağlığı diledik.', 'ce-na-ze-DE a-i-le-YE BAŞ-sağ-lı-ğı di-le-DİK', 'قدّمنا التعزية للعائلة في الجنازة.', 'لە پرسەکەدا سەرەخۆشیمان لە خێزانەکە کرد.']),
      note: b('ويُقال عند التعزية: «başınız sağ olsun» عظّم الله أجركم.', 'لە سەرەخۆشیدا دەگوترێت: «başınız sağ olsun».'),
    },
  ]),
  ...pack('culture', 'c1', 'noun', [
    {
      ...w('mevlit', 'mev-LİT', 'قراءة المولد النبوي', 'مەولوود',
        ['Dedemin ölümünün kırkında mevlit okutuldu.', 'de-de-MİN ö-lü-mü-NÜN kır-kın-DA mev-LİT o-ku-tul-DU', 'قُرئ المولد في أربعين وفاة جدّي.', 'لە چلەی مردنی باپیرمدا مەولوود خوێندرایەوە.']),
      note: b('قراءة قصيدة المولد النبوي في مناسبات كالوفاة والولادة؛ ويُكتب أيضاً «mevlüt».', 'خوێندنەوەی مەولوود لە بۆنەکاندا؛ هەروەها «mevlüt».'),
    },
  ]),
];

export const LEX_B20_RELATIONSHIPS_EVENTS: VocabItem[] = [...BONDS, ...CEREMONIES];
