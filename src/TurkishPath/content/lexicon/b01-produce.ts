import type { VocabItem } from '@/TurkishPath/types/content';
import { b, needsReview, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 01 — the greengrocer and the drinks cabinet.
 *
 * The produce section of the curriculum had the headline fruit and vegetables
 * and stopped: no `armut`, no `çilek`, no `lahana`, no `mantar`. These are the
 * words on a manav's handwritten price cards, and they are what a student
 * points at before they can say anything else.
 *
 * Vegetable names are the least standardised area of everyday Sorani — the
 * same vegetable has a Persian-derived, an Arabic-derived and a local name
 * depending on the city — so the uncertain ones are flagged, not guessed.
 */
const KU_PRODUCE = needsReview('Sorani name for this produce varies by region — needs a native reader.');

const DRINKS: VocabItem[] = [
  ...pack('drinks', 'a2', 'noun', [
    {
      ...w('maden suyu', 'ma-DEN su-yu', 'مياه معدنية غازية', 'ئاوی کانزایی',
        ['Yemekten sonra bir maden suyu içtim.', 'ye-mek-TEN son-RA BİR ma-DEN su-YU iç-TİM', 'شربت مياهاً معدنية بعد الطعام.', 'دوای نانخواردن ئاوێکی کانزاییم خواردەوە.']),
      note: b('في تركيا تكون «maden suyu» غازية في الغالب؛ الماء العادي «su».', 'لە تورکیا «maden suyu» زۆرجار گازدارە؛ ئاوی ئاسایی «su»یە.'),
    },
    w('soda', 'so-DA', 'صودا، مياه غازية', 'سۆدا',
      ['Limonlu soda ister misin?', 'li-mon-LU so-DA is-TER mi-SİN', 'هل تريد صودا بالليمون؟', 'سۆدای لیمۆیی دەتەوێت؟']),
    {
      ...w('gazoz', 'ga-ZOZ', 'مشروب غازي محلّى', 'خواردنەوەی گازدار',
        ['Çocuklar gazoz içmek istedi.', 'ço-cuk-LAR ga-ZOZ iç-MEK is-te-Dİ', 'أراد الأطفال شرب مشروب غازي.', 'منداڵەکان ویستیان خواردنەوەی گازدار بخۆنەوە.']),
      review: KU_PRODUCE,
    },
    w('bitki çayı', 'bit-Kİ ça-yı', 'شاي أعشاب', 'چای گیایی',
      ['Uyumadan önce bitki çayı içerim.', 'u-yu-ma-DAN ön-CE bit-Kİ ça-YI i-çe-RİM', 'أشرب شاي الأعشاب قبل النوم.', 'پێش خەوتن چای گیایی دەخۆمەوە.']),
  ]),
  ...pack('drinks', 'b1', 'noun', [
    {
      ...w('ıhlamur', 'ıh-la-MUR', 'شاي الزيزفون', 'چای زیزەفوون',
        ['Grip olunca ıhlamur içeriz.', 'GRİP o-lun-CA ıh-la-MUR i-çe-RİZ', 'نشرب الزيزفون حين نُصاب بالإنفلونزا.', 'کاتی ئەنفلۆنزا چای زیزەفوون دەخۆینەوە.']),
      review: KU_PRODUCE,
    },
  ]),
];

const VEGETABLES: VocabItem[] = pack('food', 'a2', 'noun', [
  {
    ...w('bezelye', 'be-zel-YE', 'بازلاء', 'بەزالیا',
      ['Pilava bezelye ekledim.', 'pi-la-VA be-zel-YE ek-le-DİM', 'أضفت البازلاء إلى الأرز.', 'بەزالیام خستە ناو پلاوەکەوە.']),
    review: KU_PRODUCE,
  },
  w('lahana', 'la-ha-NA', 'ملفوف', 'کەلەم',
    ['Annem lahana sarması yaptı.', 'an-NEM la-ha-NA sar-ma-SI yap-TI', 'صنعت أمي محشي الملفوف.', 'دایکم دۆڵمەی کەلەمی دروست کرد.']),
  w('karnabahar', 'kar-na-ba-HAR', 'قرنبيط', 'قەرنابیت',
    ['Karnabaharı fırında pişirdim.', 'kar-na-ba-ha-RI fı-rın-DA pi-şir-DİM', 'طبخت القرنبيط في الفرن.', 'قەرنابیتەکەم لە فڕندا لێنا.']),
  w('brokoli', 'bro-KO-li', 'بروكلي', 'برۆکلی',
    ['Brokoli çok sağlıklı bir sebze.', 'bro-KO-li ÇOK sağ-lık-LI BİR seb-ZE', 'البروكلي خضار صحي جداً.', 'برۆکلی سەوزەیەکی زۆر تەندروستە.']),
  {
    ...w('pırasa', 'pı-ra-SA', 'كرّاث', 'پرەسە',
      ['Kışın pırasa yemeği yaparız.', 'kı-ŞIN pı-ra-SA ye-me-Ğİ ya-pa-RIZ', 'نطبخ الكرّاث في الشتاء.', 'زستان خواردنی پرەسە لێدەنێین.']),
    review: KU_PRODUCE,
  },
  w('kereviz', 'ke-re-VİZ', 'كرفس', 'کەرەوز',
    ['Çorbaya kereviz koydum.', 'çor-ba-YA ke-re-VİZ koy-DUM', 'وضعت الكرفس في الحساء.', 'کەرەوزم خستە ناو شۆرباکە.']),
  w('roka', 'ro-KA', 'جرجير', 'جەرجیر',
    ['Salataya roka da ekleyelim.', 'sa-la-ta-YA ro-KA DA ek-le-ye-LİM', 'لنضف الجرجير أيضاً إلى السلطة.', 'با جەرجیریش بخەینە ناو زەڵاتەکە.']),
  {
    ...w('mantar', 'man-TAR', 'فطر؛ فلّين', 'کارگ',
      ['Ormanda mantar topladık.', 'or-man-DA man-TAR top-la-DIK', 'جمعنا الفطر في الغابة.', 'لە دارستانەکەدا کارگمان کۆکردەوە.']),
    note: b('معنى آخر: «الفلّين» — «mantar pano» لوح فلّين.', 'واتای تر: چێوی پەنبەیی — «mantar pano».'),
  },
]);

const FRUIT: VocabItem[] = [
  ...pack('food', 'a1', 'noun', [
    w('armut', 'ar-MUT', 'كمثرى', 'هەرمێ',
      ['Bu armut çok sulu.', 'BU ar-MUT ÇOK su-LU', 'هذه الكمثرى كثيرة العصارة.', 'ئەم هەرمێیە زۆر ئاودارە.']),
    w('çilek', 'çi-LEK', 'فراولة', 'شلێک',
      ['Pastanın üstünde çilek var.', 'pas-ta-NIN üs-tün-DE çi-LEK VAR', 'توجد فراولة فوق الكعكة.', 'شلێک لەسەر کێکەکە هەیە.']),
  ]),
  ...pack('food', 'a2', 'noun', [
    w('mandalina', 'man-da-Lİ-na', 'يوسفي، مندرين', 'لالەنگی',
      ['Kışın bol mandalina yiyoruz.', 'kı-ŞIN BOL man-da-Lİ-na yi-YO-ruz', 'نأكل الكثير من اليوسفي في الشتاء.', 'زستان لالەنگییەکی زۆر دەخۆین.']),
    w('greyfurt', 'grey-FURT', 'جريب فروت', 'گرێپفرووت',
      ['Kahvaltıda greyfurt suyu içtim.', 'kah-val-tı-DA grey-FURT su-YU iç-TİM', 'شربت عصير الجريب فروت في الفطور.', 'لە نانی بەیانیدا ئاوی گرێپفرووتم خواردەوە.']),
    w('ayva', 'ay-VA', 'سفرجل', 'بەهێ',
      ['Annem ayva reçeli yapıyor.', 'an-NEM ay-VA re-çe-Lİ ya-pı-YOR', 'تصنع أمي مربّى السفرجل.', 'دایکم مرەبای بەهێ دروست دەکات.']),
    w('dut', 'DUT', 'توت', 'توو',
      ['Bahçedeki dut ağacı çok yaşlı.', 'bah-çe-de-Kİ DUT a-ğa-CI ÇOK yaş-LI', 'شجرة التوت في الحديقة قديمة جداً.', 'داری تووی ناو باخچەکە زۆر بەتەمەنە.']),
    w('nar', 'NAR', 'رمّان', 'هەنار',
      ['Nar ekşisi salatayı lezzetli yapar.', 'NAR ek-şi-Sİ sa-la-ta-YI lez-zet-Lİ ya-PAR', 'دبس الرمّان يجعل السلطة لذيذة.', 'ترشی هەنار زەڵاتە بەتام دەکات.']),
    w('ananas', 'a-na-NAS', 'أناناس', 'ئەناناس',
      ['Tropik meyvelerden en çok ananası severim.', 'tro-PİK mey-ve-ler-DEN EN ÇOK a-na-na-SI se-ve-RİM', 'أحبّ الأناناس أكثر الفواكه الاستوائية.', 'لە میوە گەرمەسێرییەکان ئەناناسم لە هەموو خۆشتر دەوێت.']),
    w('fındık', 'fın-DIK', 'بندق', 'فندق',
      ['Karadeniz’de çok fındık yetişir.', 'ka-ra-de-NİZ-de ÇOK fın-DIK ye-ti-ŞİR', 'يُزرع البندق بكثرة في منطقة البحر الأسود.', 'فندق زۆر لە ناوچەی دەریای ڕەش دەڕوێت.']),
    w('badem', 'ba-DEM', 'لوز', 'بادەم',
      ['Tatlının üstüne badem serptim.', 'tat-lı-NIN üs-tü-NE ba-DEM serp-TİM', 'رششت اللوز على الحلوى.', 'بادەمم بەسەر شیرینییەکەدا پژاند.']),
    w('kuru üzüm', 'ku-RU ü-züm', 'زبيب', 'مێوژ',
      ['Kekin içine kuru üzüm koydum.', 'ke-KİN i-çi-NE ku-RU ü-ZÜM koy-DUM', 'وضعت الزبيب داخل الكعكة.', 'مێوژم خستە ناو کێکەکەوە.']),
  ]),
];

export const LEX_B01_PRODUCE: VocabItem[] = [...DRINKS, ...VEGETABLES, ...FRUIT];
