import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 27 — the bathroom shelf and the pet corner: `krem`,
 * `losyon`, `tıraş`, `jilet`, `köpük`, `aseton`, `diş ipi`, and the
 * `kolonya` a Turkish host offers guests at the door — plus `tasma`,
 * `akvaryum` and `kedi kumu` for the animals in the house.
 */

const SHELF: VocabItem[] = [
  ...pack('house', 'a2', 'noun', [
    {
      ...w('krem', 'KREM', 'كريم، مرهم تجميلي', 'کرێم',
        ['Ellerine nemlendirici krem sürdü.', 'el-le-ri-NE nem-len-di-ri-Cİ KREM sür-DÜ', 'وضعت كريماً مرطّباً على يديها.', 'کرێمی تەڕکەرەوەی لە دەستەکانی دا.']),
      note: b('ولها استعمالات أخرى: «krem rengi» لون الكريم، «krem şanti» القشدة المخفوقة.', '«krem rengi»، «krem şanti».'),
    },
    {
      ...w('tıraş', 'tı-RAŞ', 'حلاقة', 'تاشین',
        ['Her sabah tıraş oluyor.', 'HER sa-BAH tı-RAŞ o-lu-YOR', 'يحلق ذقنه كلّ صباح.', 'هەموو بەیانییەک ڕیشی دەتاشێت.']),
      note: b('«tıraş olmak» يحلق لنفسه، «tıraş etmek» يحلق لغيره؛ و«saç tıraşı» قصّة الشعر.', '«tıraş olmak»، «tıraş etmek».'),
    },
    {
      ...w('kolonya', 'ko-LON-ya', 'كولونيا', 'کۆلۆنیا',
        ['Misafirlere kolonya ikram etti.', 'mi-sa-fir-le-RE ko-LON-ya ik-RAM et-Tİ', 'قدّم الكولونيا للضيوف.', 'کۆلۆنیای بۆ میوانەکان پێشکەش کرد.']),
      note: b('عادة ضيافة تركية: تُقدَّم عند الباب وفي الأعياد وفي الحافلات.', 'نەریتێکی میوانداریی تورکییە.'),
    },
    w('ıslak mendil', 'ıs-LAK men-dil', 'مناديل مبلّلة', 'دەسمای تەڕ',
      ['Çantasında hep ıslak mendil bulunur.', 'çan-ta-sın-DA HEP ıs-LAK men-DİL bu-lu-NUR', 'في حقيبتها مناديل مبلّلة دائماً.', 'هەمیشە دەسمای تەڕ لە جانتاکەیدایە.']),
  ]),
  ...pack('house', 'b1', 'noun', [
    {
      ...w('maske', 'mas-KE', 'قناع؛ ماسك للوجه', 'ماسک',
        ['Hastanede maske takmak zorunlu.', 'has-ta-ne-DE mas-KE tak-MAK zo-run-LU', 'ارتداء الكمامة إلزامي في المستشفى.', 'لە نەخۆشخانەدا بەکارهێنانی ماسک پێویستە.']),
      note: b('وتشمل ماسك الوجه والقناع؛ ومجازياً «maskesi düştü» انكشف حقيقته.', 'مەجازی: «maskesi düştü».'),
    },
    {
      ...w('köpük', 'kö-PÜK', 'رغوة', 'کەف',
        ['Şampuan bol köpük yapıyor.', 'şam-pu-AN BOL kö-PÜK ya-pı-YOR', 'الشامبو يعطي رغوة كثيرة.', 'شامپۆکە کەفێکی زۆر دەکات.']),
      note: b('ومنها «deniz köpüğü» زبد البحر، وحجر اللولة المعروف.', '«deniz köpüğü» = کەفی دەریا.'),
    },
    w('jilet', 'ji-LET', 'شفرة حلاقة', 'تیغ',
      ['Jiletle parmağını kesti.', 'ji-let-LE par-ma-ğı-NI kes-Tİ', 'جرح إصبعه بشفرة الحلاقة.', 'بە تیغ پەنجەی بڕی.']),
    w('duş jeli', 'DUŞ je-li', 'جل الاستحمام', 'جێلی خۆشۆردن',
      ['Duş jeli bitmiş, yenisini aldım.', 'DUŞ je-li bit-MİŞ ye-ni-si-Nİ al-DIM', 'نفد جل الاستحمام فاشتريت غيره.', 'جێلی خۆشۆردنەکە تەواو بووە، نوێیەکەم کڕی.']),
  ]),
  ...pack('health', 'b1', 'noun', [
    w('diş ipi', 'DİŞ i-pi', 'خيط الأسنان', 'دەزووی ددان',
      ['Diş ipi kullanmayı alışkanlık edindi.', 'DİŞ i-pi kul-lan-ma-YI a-lış-kan-LIK e-din-Dİ', 'اعتاد استعمال خيط الأسنان.', 'بەکارهێنانی دەزووی ددانی کردە خوو.']),
  ]),
  ...reviewKurdish(pack('house', 'b2', 'noun', [
    w('losyon', 'los-YON', 'لوشن، مستحضر سائل للبشرة', 'لۆسیۆن',
      ['Tıraştan sonra losyon kullanıyor.', 'tı-raş-TAN SON-ra los-YON kul-la-nı-YOR', 'يستعمل اللوشن بعد الحلاقة.', 'دوای تاشین لۆسیۆن بەکاردەهێنێت.']),
    w('aseton', 'a-se-TON', 'مزيل طلاء الأظافر', 'ئەسیتۆن',
      ['Ojeyi asetonla çıkardı.', 'o-je-Yİ a-se-ton-LA çı-kar-DI', 'أزالت طلاء الأظافر بالأسيتون.', 'ئۆژەکەی بە ئەسیتۆن لابرد.']),
    w('toka', 'to-KA', 'مشبك شعر', 'قوپچەی قژ',
      ['Saçını tokayla topladı.', 'sa-çı-NI to-kay-LA top-la-DI', 'جمعت شعرها بمشبك.', 'قژی بە قوپچە کۆکردەوە.']),
    w('kürdan', 'kür-DAN', 'خلّة أسنان', 'چۆپی ددان',
      ['Masada kürdan kutusu duruyor.', 'ma-sa-DA kür-DAN ku-tu-SU du-ru-YOR', 'على الطاولة علبة خلّات أسنان.', 'لەسەر مێزەکە قوتوویەکی چۆپی ددان هەیە.']),
  ]), 'Sorani names for toiletries are borrowed and vary by region'),
];

const PETS: VocabItem[] = reviewKurdish([
  ...pack('animals', 'b1', 'noun', [
    {
      ...w('tasma', 'tas-MA', 'طوق الحيوان', 'مڵوانکەی ئاژەڵ',
        ['Köpeğin tasmasını taktı.', 'kö-pe-ĞİN tas-ma-sı-NI tak-TI', 'وضع طوق الكلب.', 'مڵوانکەی سەگەکەی لێدا.']),
      note: b('ومجازياً للقيد: «tasma takmak» يقيّد أحداً.', 'مەجازی: «tasma takmak».'),
    },
    w('akvaryum', 'ak-var-YUM', 'حوض أسماك', 'ئاکواریۆم',
      ['Akvaryumdaki balıklar renkli.', 'ak-var-yum-da-Kİ ba-lık-LAR renk-Lİ', 'أسماك الحوض ملوّنة.', 'ماسییەکانی ناو ئاکواریۆمەکە ڕەنگاوڕەنگن.']),
  ]),
  ...pack('animals', 'b2', 'noun', [
    w('kedi kumu', 'ke-Dİ ku-mu', 'رمل القطط', 'خۆڵی پشیلە',
      ['Kedi kumunu her gün değiştiriyor.', 'ke-Dİ ku-mu-NU HER GÜN de-ğiş-ti-ri-YOR', 'يغيّر رمل القطّة كلّ يوم.', 'هەموو ڕۆژێک خۆڵی پشیلەکە دەگۆڕێت.']),
  ]),
], 'Sorani pet-keeping vocabulary is descriptive');

export const LEX_B27_BATHROOM: VocabItem[] = [...SHELF, ...PETS];
