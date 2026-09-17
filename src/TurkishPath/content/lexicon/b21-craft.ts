import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 21 — art and handicraft: what a painter works with
 * (`tuval`, `palet`, `sulu boya`, `yağlı boya`), the Turkish crafts a
 * visitor sees everywhere (`çini`, `ebru`, `hat`, `oyma`, `dokuma`,
 * `dantel`), and the workshop ladder a trade is learned on — `çırak`,
 * `kalfa`, `usta`.
 *
 * Craft names with no Sorani equivalent are described and flagged.
 */

const PAINTING: VocabItem[] = [
  ...pack('arts', 'b1', 'noun', [
    w('sulu boya', 'su-LU bo-ya', 'ألوان مائية', 'ڕەنگی ئاوی',
      ['Çocuklar sulu boyayla deniz resmi yaptı.', 'ço-cuk-LAR su-LU bo-yay-la de-NİZ res-Mİ yap-TI', 'رسم الأطفال منظر البحر بالألوان المائية.', 'منداڵەکان بە ڕەنگی ئاوی وێنەی دەریایان کێشا.']),
    {
      ...w('yağlı boya', 'yağ-LI bo-ya', 'ألوان زيتية', 'ڕەنگی زەیتی',
        ['Bu portre yağlı boyayla yapılmış.', 'BU port-RE yağ-LI bo-yay-la ya-pıl-MIŞ', 'رُسم هذا البورتريه بالألوان الزيتية.', 'ئەم وێنەیە بە ڕەنگی زەیتی کێشراوە.']),
      note: b('ويُقال لطلاء الجدران الزيتي أيضاً.', 'بۆ بۆیەی دیواریش دەگوترێت.'),
    },
    w('desen', 'de-SEN', 'نقش، زخرفة', 'نەخش',
      ['Halının deseni el yapımı olduğunu gösteriyor.', 'ha-lı-NIN de-se-Nİ EL ya-pı-MI ol-du-ğu-NU gös-te-ri-YOR', 'يدلّ نقش السجّادة على أنها يدوية الصنع.', 'نەخشی فەرشەکە نیشان دەدات کە دەستکردە.']),
    w('kil', 'KİL', 'طين الخزف، صلصال', 'گڵ',
      ['Heykeli kilden yaptı.', 'hey-ke-Lİ kil-DEN yap-TI', 'صنع التمثال من الصلصال.', 'پەیکەرەکەی لە گڵ دروست کرد.']),
  ]),
  ...reviewKurdish(pack('arts', 'b2', 'noun', [
    w('tuval', 'tu-VAL', 'لوحة القماش للرسم', 'کەتانی وێنەکێشان',
      ['Ressam tuvale ilk fırça darbesini attı.', 'res-SAM tu-va-LE İLK fır-ÇA dar-be-si-Nİ at-TI', 'وضع الرسّام أول ضربة فرشاة على اللوحة.', 'وێنەکێشەکە یەکەم لێدانی فڵچەی لەسەر کەتانەکە کرد.']),
    w('palet', 'pa-LET', 'لوحة ألوان الرسّام', 'تەختەی ڕەنگ',
      ['Paletteki renkleri karıştırarak yeşil elde etti.', 'pa-let-te-Kİ renk-le-Rİ ka-rış-tı-ra-RAK ye-ŞİL el-DE et-Tİ', 'حصل على اللون الأخضر بمزج ألوان اللوحة.', 'بە تێکەڵکردنی ڕەنگەکانی سەر تەختەکە سەوزی دروست کرد.']),
  ]), 'Sorani painting terms are rendered descriptively'),
];

const TURKISH_CRAFTS: VocabItem[] = reviewKurdish([
  ...pack('arts', 'b2', 'noun', [
    {
      ...w('çini', 'çi-Nİ', 'قاشاني، بلاط مزخرف', 'کاشیی نەخشدار',
        ['Cami duvarları mavi çinilerle kaplı.', 'ca-Mİ du-var-la-RI ma-Vİ çi-ni-ler-LE kap-LI', 'جدران الجامع مغطّاة بالقاشاني الأزرق.', 'دیوارەکانی مزگەوتەکە بە کاشیی شینی نەخشدار داپۆشراون.']),
      note: b('أشهرها «İznik çinisi»، والحرفة نفسها «çinicilik».', '«İznik çinisi» ناوبانگدارترینە.'),
    },
    {
      ...w('dokuma', 'do-ku-MA', 'نسيج، منسوجات', 'چنین',
        ['Bu çanta el dokuması kumaştan yapılmış.', 'BU çan-TA EL do-ku-ma-SI ku-maş-TAN ya-pıl-MIŞ', 'صُنعت هذه الحقيبة من قماش منسوج يدوياً.', 'ئەم جانتایە لە قوماشێکی بە دەست چنراو دروستکراوە.']),
      note: b('اسم للفعل صار اسم صناعة: «dokuma fabrikası» مصنع نسيج.', 'بووە بە ناوی پیشە: «dokuma fabrikası».'),
    },
  ]),
  ...pack('arts', 'c1', 'noun', [
    {
      ...w('ebru', 'eb-RU', 'فنّ الإبرو (التلوين على الماء)', 'هونەری نەخشاندن لەسەر ئاو',
        ['Ebru sanatında boya suyun üstünde şekil alır.', 'eb-RU sa-na-tın-DA bo-YA su-YUN üs-tün-DE şe-KİL a-LIR', 'يتشكّل اللون فوق الماء في فنّ الإبرو.', 'لە هونەری ئێبرودا ڕەنگ لەسەر ئاو شێوە دەگرێت.']),
      note: b('فنّ عثماني تُنقل فيه الألوان من سطح الماء إلى الورق.', 'هونەرێکی عوسمانییە.'),
    },
    {
      ...w('oyma', 'oy-MA', 'نحت، حفر على الخشب', 'نەخشاندنی دار',
        ['Kapının üstünde ahşap oyma bir süs var.', 'ka-pı-NIN üs-tün-DE ah-ŞAP oy-MA BİR SÜS VAR', 'فوق الباب زخرفة محفورة في الخشب.', 'لەسەر دەرگاکە نەخشێکی هەڵکۆڵراوی دار هەیە.']),
      note: b('اسم للفعل صار اسم فنّ: «taş oyma» الحفر على الحجر.', '«taş oyma» = هەڵکۆڵینی بەرد.'),
    },
    {
      ...w('hat', 'HAT', 'فنّ الخطّ', 'هونەری خەت',
        ['Duvarda hat sanatıyla yazılmış bir levha asılı.', 'du-var-DA HAT sa-na-tıy-LA ya-zıl-MIŞ BİR lev-HA a-sı-LI', 'على الجدار لوحة مكتوبة بفنّ الخطّ.', 'لەسەر دیوارەکە تابلۆیەکی بە هونەری خەت نووسراو هەڵواسراوە.']),
      note: b('وللكلمة معنى آخر شائع: الخطّ أو الخطّ الهاتفي «telefon hattı».', 'واتای دیکە: هێڵ، «telefon hattı».'),
    },
  ]),
  ...pack('clothing', 'b2', 'noun', [
    w('dantel', 'dan-TEL', 'دانتيل', 'دانتێل',
      ['Yakası ince dantelle süslenmiş.', 'ya-ka-SI in-CE dan-tel-LE süs-len-MİŞ', 'زُيّن ياقته بدانتيل رفيع.', 'یەخەکەی بە دانتێلێکی ناسک ڕازێنراوەتەوە.']),
  ]),
], 'Turkish craft names have no single Sorani equivalent and are described');

const WORKSHOP: VocabItem[] = [
  ...pack('work', 'a2', 'noun', [
    {
      ...w('usta', 'us-TA', 'معلّم حِرفي، صنايعي', 'وەستا',
        ['Bu işi ancak bir usta yapar.', 'BU i-Şİ an-CAK BİR us-TA ya-PAR', 'لا يتقن هذا العمل إلا معلّم حِرفي.', 'ئەم کارە تەنها وەستایەک دەیکات.']),
      note: b('ينادى به الحِرفي: «usta!»؛ ويأتي صفةً: «usta bir yazar» كاتب بارع.', 'بۆ بانگکردنی پیشەوەر؛ هەروەها «usta bir yazar».'),
    },
  ]),
  ...pack('work', 'b1', 'noun', [
    w('çırak', 'çı-RAK', 'صبيّ حِرفة، متدرّب', 'شاگرد',
      ['Fırında çırak olarak işe başladı.', 'fı-rın-DA çı-RAK o-la-RAK i-ŞE baş-la-DI', 'بدأ العمل صبيّاً في المخبز.', 'لە نانەواخانەکەدا وەک شاگرد دەستی بە کار کرد.']),
    w('el işi', 'EL i-şi', 'شغل يدوي', 'کاری دەستی',
      ['Bu masa örtüsü tamamen el işi.', 'BU ma-SA ör-tü-SÜ ta-ma-MEN EL i-şi', 'غطاء الطاولة هذا شغل يدوي بالكامل.', 'ئەم ڕووخۆشەکە بە تەواوی کاری دەستە.']),
  ]),
  ...pack('work', 'b2', 'noun', [
    w('zanaat', 'za-na-AT', 'حِرفة يدوية', 'پیشەی دەستی',
      ['Bakırcılık yüzyıllık bir zanaat.', 'ba-kır-cı-LIK yüz-yıl-LIK BİR za-na-AT', 'صناعة النحاس حِرفة عمرها قرون.', 'مسگەری پیشەیەکی سەدان ساڵەیە.']),
  ]),
  ...reviewKurdish([
    ...pack('work', 'b2', 'noun', [
      {
        ...w('tezgâh', 'tez-GÂH', 'نول؛ منضدة عمل', 'تەزگا',
          ['Halı tezgâhının başında saatlerce çalışıyor.', 'ha-LI tez-gâ-hı-NIN ba-şın-DA sa-at-ler-CE ça-lı-şı-YOR', 'تعمل ساعات طويلة على نول السجّاد.', 'بە کاتژمێر لەسەر تەزگای فەرش کار دەکات.']),
        note: b('ويُقال لمنضدة البيع في السوق والمطبخ أيضاً.', 'بۆ مێزی فرۆشتنیش لە بازاڕ.'),
      },
    ]),
    ...pack('work', 'c1', 'noun', [
      {
        ...w('kalfa', 'kal-FA', 'صنايعي بين الصبي والمعلّم', 'یاریدەدەری وەستا',
          ['Çıraklıktan sonra kalfa oldu.', 'çı-rak-lık-TAN SON-ra kal-FA ol-DU', 'صار صنايعياً بعد مرحلة الصبي.', 'دوای قۆناغی شاگردی بوو بە یاریدەدەری وەستا.']),
        note: b('المرتبة الوسطى في نظام الحِرف: çırak ← kalfa ← usta.', 'پلەی ناوەند: çırak ← kalfa ← usta.'),
      },
    ]),
  ], 'Turkish workshop ranks have no exact Sorani equivalents'),
];

export const LEX_B21_CRAFT: VocabItem[] = [...PAINTING, ...TURKISH_CRAFTS, ...WORKSHOP];
