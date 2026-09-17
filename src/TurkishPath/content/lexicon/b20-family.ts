import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 20 — family by marriage and descent. Turkish names each
 * in-law relation with its own word (`görümce` is the husband's sister,
 * `baldız` the wife's sister, `elti` and `bacanak` the spouses of in-laws),
 * and a learner living in a Turkish family meets all of them. Each note
 * says exactly who is meant.
 *
 * Sorani distinguishes these relations differently; where no single word
 * matches, the relation is described and flagged for review.
 */

const FAMILY: VocabItem[] = [
  ...pack('family', 'a1', 'noun', [
    {
      ...w('büyükbaba', 'bü-YÜK-ba-ba', 'جدّ', 'باپیر',
        ['Büyükbabam seksen yaşında ve çok sağlıklı.', 'bü-YÜK-ba-bam sek-SEN ya-şın-DA VE ÇOK sağ-lık-LI', 'جدّي في الثمانين وصحّته جيدة جداً.', 'باپیرم هەشتا ساڵە و زۆر تەندروستە.']),
      note: b('مرادف «dede» وأرسمى منه؛ ومؤنّثه «büyükanne».', 'هاوواتای «dede»یە؛ «büyükanne» = داپیر.'),
    },
  ]),
  ...pack('family', 'b1', 'noun', [
    {
      ...w('kaynana', 'kay-na-NA', 'الحماة', 'خەسوو',
        ['Kaynanası her pazar yemeğe geliyor.', 'kay-na-na-SI HER pa-ZAR ye-me-ĞE ge-li-YOR', 'تأتي حماتها للغداء كل أحد.', 'خەسووەکەی هەموو یەکشەممەیەک بۆ نانخواردن دێت.']),
      note: b('مرادف «kayınvalide» وأشيع منه في الكلام؛ وتُقال لأم الزوج أو أم الزوجة.', 'هاوواتای «kayınvalide»؛ لە قسەدا باوترە.'),
    },
    {
      ...w('üvey anne', 'ü-VEY an-ne', 'زوجة الأب', 'باوەژن',
        ['Masallarda üvey anneler genellikle kötü gösterilir.', 'ma-sal-lar-DA ü-VEY an-ne-LER ge-NEL-lik-le kö-TÜ gös-te-ri-LİR', 'تُصوَّر زوجات الآباء في الحكايات غالباً شريرات.', 'لە چیرۆکەکاندا باوەژنەکان زۆرجار بە خراپ نیشان دەدرێن.']),
      note: b('«üvey» ما كان بالمصاهرة لا بالنسب: «üvey kardeş» أخ غير شقيق.', '«üvey» = نابەخۆ؛ «üvey kardeş».'),
    },
    w('üvey baba', 'ü-VEY ba-ba', 'زوج الأم', 'زڕباوک',
      ['Üvey babası onu kendi çocuğu gibi büyüttü.', 'ü-VEY ba-ba-SI o-NU ken-Dİ ço-cu-ğu gi-Bİ bü-yüt-TÜ', 'ربّاه زوج أمه كأنه ابنه.', 'زڕباوکی وەک منداڵی خۆی پەروەردەی کرد.']),
    {
      ...w('yetim', 'ye-TİM', 'يتيم', 'هەتیو',
        ['Savaşta birçok çocuk yetim kaldı.', 'sa-vaş-TA bir-ÇOK ço-CUK ye-TİM kal-DI', 'بقي كثير من الأطفال أيتاماً في الحرب.', 'لە جەنگدا زۆر منداڵ هەتیو مانەوە.']),
      note: b('للفاقد أباه؛ و«öksüz» في الأصل للفاقد أمه.', '«yetim» بێباوک؛ «öksüz» بێدایک.'),
    },
    w('aile ağacı', 'a-i-LE a-ğa-cı', 'شجرة العائلة', 'دارەی بنەماڵە',
      ['Okulda aile ağacımızı çizdik.', 'o-kul-DA a-i-LE a-ğa-cı-mı-ZI çiz-DİK', 'رسمنا شجرة عائلتنا في المدرسة.', 'لە قوتابخانە دارەی بنەماڵەکەمانمان کێشا.']),
  ]),
  ...pack('family', 'b1', 'adjective', [
    {
      ...w('dul', 'DUL', 'أرمل، أرملة', 'بێوەژن',
        ['Kocasını genç yaşta kaybetti ve yıllarca dul kaldı.', 'ko-ca-sı-NI GENÇ yaş-TA kay-bet-Tİ VE yıl-lar-CA DUL kal-DI', 'فقدت زوجها صغيرة وبقيت أرملة سنوات.', 'مێردەکەی بە گەنجی لەدەست دا و بە ساڵان بێوەژن مایەوە.']),
      note: b('للرجل والمرأة: «dul kadın» أرملة، «dul erkek» أرمل؛ ويُقال للمطلّقين أحياناً.', 'بۆ ژن و پیاو.'),
    },
  ]),
  ...pack('family', 'b2', 'noun', [
    w('akrabalık', 'ak-ra-ba-LIK', 'قرابة', 'خزمایەتی',
      ['Aramızda uzaktan bir akrabalık var.', 'a-ra-mız-DA u-zak-TAN BİR ak-ra-ba-LIK VAR', 'بيننا قرابة بعيدة.', 'خزمایەتییەکی دوور لە نێوانماندا هەیە.']),
    {
      ...w('soy', 'SOY', 'نسب، سلالة', 'ڕەچەڵەک',
        ['Ailemizin soyu Karadeniz’e dayanıyor.', 'a-i-le-mi-ZİN so-YU ka-RA-de-ni-ze da-ya-nı-YOR', 'يعود نسب عائلتنا إلى منطقة البحر الأسود.', 'ڕەچەڵەکی بنەماڵەکەمان دەگەڕێتەوە بۆ دەریای ڕەش.']),
      note: b('ومنه «soyadı» اسم العائلة.', '«soyadı» = ناوی بنەماڵە.'),
    },
  ]),
];

const IN_LAWS: VocabItem[] = reviewKurdish([
  ...pack('family', 'b2', 'noun', [
    {
      ...w('görümce', 'gö-rüm-CE', 'أخت الزوج', 'خوشکی مێرد',
        ['Görümcemle aramız çok iyi.', 'gö-rüm-cem-LE a-ra-MIZ ÇOK i-Yİ', 'علاقتي بأخت زوجي جيدة جداً.', 'پەیوەندیم لەگەڵ خوشکی مێردەکەم زۆر باشە.']),
      note: b('أخت الزوج بالنسبة للزوجة.', 'خوشکی مێرد بۆ ژن.'),
    },
    {
      ...w('baldız', 'bal-DIZ', 'أخت الزوجة', 'خوشکی ژن',
        ['Baldızım düğünümüzde nedime oldu.', 'bal-dı-ZIM dü-ğü-nü-müz-DE ne-di-ME ol-DU', 'كانت أخت زوجتي وصيفة العروس في عرسنا.', 'خوشکی ژنەکەم لە ئاهەنگی هاوسەرگیرییەکەماندا هاوڕێی بووک بوو.']),
      note: b('أخت الزوجة بالنسبة للزوج.', 'خوشکی ژن بۆ مێرد.'),
    },
    {
      ...w('kayınbirader', 'ka-YIN-bi-ra-der', 'أخو الزوج أو الزوجة', 'برای هاوسەر',
        ['Kayınbiraderim bize taşınmamızda yardım etti.', 'ka-YIN-bi-ra-de-rim bi-ZE ta-şın-ma-mız-DA yar-DIM et-Tİ', 'ساعدنا أخو زوجتي في الانتقال.', 'برای ژنەکەم یارمەتیی داین لە گواستنەوەی ماڵ.']),
      note: b('أخو الزوج أو أخو الزوجة؛ ويُختصر في الكلام إلى «kayın».', 'برای هاوسەر؛ بە کورتی «kayın».'),
    },
    {
      ...w('dünür', 'dü-NÜR', 'أهل زوج الابن أو الابنة', 'خزمانی هاوسەرگیری',
        ['Dünürlerimiz akşam yemeğine geliyor.', 'dü-nür-le-ri-MİZ ak-ŞAM ye-me-ği-NE ge-li-YOR', 'يأتي أهل صهرنا إلى العشاء.', 'خزمانی هاوسەرگیریمان بۆ نانی ئێوارە دێن.']),
      note: b('يُطلق كلٌّ من أهل العروسين على أهل الطرف الآخر.', 'دایک و باوکی بووک و زاوا بۆ یەکتر.'),
    },
    w('öksüz', 'ök-SÜZ', 'يتيم الأم', 'بێدایک',
      ['Annesini küçükken kaybettiği için öksüz büyüdü.', 'an-ne-si-Nİ kü-çük-KEN kay-bet-ti-ği i-ÇİN ök-SÜZ bü-yü-DÜ', 'نشأ يتيم الأم لأنه فقد أمه صغيراً.', 'چونکە بە منداڵی دایکی لەدەست دا، بێدایک گەورە بوو.']),
  ]),
  ...pack('family', 'c1', 'noun', [
    {
      ...w('elti', 'el-Tİ', 'سِلفة (زوجة أخي الزوج)', 'ژنی برای مێرد',
        ['Eltimle aynı apartmanda oturuyoruz.', 'el-tim-LE ay-NI a-part-man-DA o-tu-ru-YO-ruz', 'أسكن مع سِلفتي في البناية نفسها.', 'من و ژنی برای مێردەکەم لە هەمان باڵەخانە دادەنیشین.']),
      note: b('زوجة أخي الزوج بالنسبة للزوجة.', 'ژنی برای مێرد بۆ ژن.'),
    },
    {
      ...w('bacanak', 'ba-ca-NAK', 'عديل (زوج أخت الزوجة)', 'هاوزاوا',
        ['Bacanağımla futbol maçına gittik.', 'ba-ca-na-ğım-LA fut-BOL ma-çı-NA git-TİK', 'ذهبت مع عديلي إلى مباراة كرة القدم.', 'لەگەڵ هاوزاواکەم چووینە یاری تۆپی پێ.']),
      note: b('زوج أخت الزوجة بالنسبة للزوج.', 'مێردی خوشکی ژن بۆ مێرد.'),
    },
  ]),
], 'Sorani kinship terms map differently onto Turkish in-law relations; described and flagged for review');

export const LEX_B20_FAMILY: VocabItem[] = [...FAMILY, ...IN_LAWS];
