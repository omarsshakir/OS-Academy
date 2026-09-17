import type { VocabItem } from '@/TurkishPath/types/content';
import { b, needsReview, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 01 — food and eating out.
 *
 * The existing food list was a shopping list; it had almost nothing a student
 * meets the moment they sit down in a Turkish lokanta: `menü`, `garson`,
 * `porsiyon`, `sipariş`, the dishes on the board (`pide`, `lahmacun`, `köfte`,
 * `döner`) and the verbs of the table (`doymak`, `ısmarlamak`, `tatmak`).
 *
 * Dish names are the one place Sorani has no settled spelling — most are
 * borrowed and written as heard — so those carry a review flag.
 */
const KU_DISH = needsReview('Dish name borrowed into Sorani; spelling not standardised — needs a native reader.');

const A1_NOUNS: VocabItem[] = pack('food', 'a1', 'noun', [
  w('tereyağı', 'te-RE-ya-ğı', 'زبدة', 'کەرە',
    ['Ekmeğe tereyağı sürdüm.', 'ek-me-ĞE te-RE-ya-ğı sür-DÜM', 'دهنت الخبز بالزبدة.', 'کەرەم لە نانەکە دا.']),
  w('yoğurt', 'yo-ĞURT', 'لبن رائب', 'ماست',
    ['Çorbaya biraz yoğurt ekle.', 'çor-ba-YA bi-RAZ yo-ĞURT ek-LE', 'أضف قليلاً من اللبن إلى الحساء.', 'کەمێک ماست بخە ناو شۆرباکە.']),
  w('köfte', 'köf-TE', 'كفتة', 'کفتە',
    ['Akşam köfte yaptım.', 'ak-ŞAM köf-TE yap-TIM', 'صنعت الكفتة مساءً.', 'ئێوارە کفتەم دروست کرد.']),
  w('kebap', 'ke-BAP', 'كباب', 'کەباب',
    ['Bu lokantanın kebabı meşhur.', 'BU lo-kan-ta-NIN ke-ba-BI meş-HUR', 'كباب هذا المطعم مشهور.', 'کەبابی ئەم چێشتخانەیە بەناوبانگە.']),
  w('döner', 'dö-NER', 'شاورما', 'شاوەرمە',
    ['Öğlen bir döner yedim.', 'öğ-LEN BİR dö-NER ye-DİM', 'أكلت شاورما عند الظهر.', 'نیوەڕۆ شاوەرمەیەکم خوارد.']),
  w('simit', 'si-MİT', 'سميط، كعك بالسمسم', 'سیمیت',
    ['Vapurda simit ve çay aldık.', 'va-pur-DA si-MİT VE ÇAY al-DIK', 'اشترينا سميطاً وشاياً في العبّارة.', 'لە کەشتییەکەدا سیمیت و چامان کڕی.']),
  w('pilav', 'pi-LAV', 'أرز مطبوخ', 'پلاو',
    ['Tavuklu pilav yedik.', 'ta-vuk-LU pi-LAV ye-DİK', 'أكلنا أرزاً بالدجاج.', 'پلاوی مریشکمان خوارد.']),
  w('çikolata', 'çi-ko-la-TA', 'شوكولاتة', 'چکلێت',
    ['Çocuğa çikolata aldım.', 'ço-cu-ĞA çi-ko-la-TA al-DIM', 'اشتريت شوكولاتة للطفل.', 'چکلێتم بۆ منداڵەکە کڕی.']),
  {
    ...w('yağ', 'YAĞ', 'زيت، دهن', 'ڕۆن',
      ['Tavaya biraz yağ koy.', 'ta-va-YA bi-RAZ YAĞ KOY', 'ضع قليلاً من الزيت في المقلاة.', 'کەمێک ڕۆن بخە ناو تاوەکە.']),
    collocations: ['ayçiçek yağı', 'yağda kızartmak'],
  },
  w('garson', 'gar-SON', 'نادل', 'گارسۆن',
    ['Garson menüyü getirdi.', 'gar-SON me-nü-YÜ ge-tir-Dİ', 'أحضر النادل قائمة الطعام.', 'گارسۆنەکە مینیوەکەی هێنا.']),
  w('menü', 'me-NÜ', 'قائمة الطعام', 'مینیو',
    ['Menüde balık yok mu?', 'me-nü-DE ba-LIK YOK mu', 'أليس في القائمة سمك؟', 'ماسی لە مینیوەکەدا نییە؟']),
]);

const A2_NOUNS: VocabItem[] = pack('food', 'a2', 'noun', [
  {
    ...w('kaymak', 'kay-MAK', 'قشطة', 'قەیماخ',
      ['Kahvaltıda bal kaymak yedik.', 'kah-val-tı-DA BAL kay-MAK ye-DİK', 'أكلنا عسلاً وقشطة في الفطور.', 'لە نانی بەیانیدا هەنگوین و قەیماخمان خوارد.']),
    note: b(
      'كلمة مطابقة لفظاً للفعل «kaymak» = ينزلق، ولا علاقة بينهما. السياق وحده يفرّق: «bal kaymak» عسل وقشطة، «buzda kaymak» الانزلاق على الجليد.',
      'هاوشێوەی کرداری «kaymak» = خلیسکانە بەڵام پەیوەندییان نییە. «bal kaymak» هەنگوین و قەیماخ، «buzda kaymak» خلیسکان لەسەر سەهۆڵ.',
    ),
  },
  w('sucuk', 'su-CUK', 'سجق', 'سوجوق',
    ['Sucuklu yumurtayı çok severim.', 'su-cuk-LU yu-mur-ta-YI ÇOK se-ve-RİM', 'أحبّ البيض بالسجق كثيراً.', 'هێلکە بە سوجوقم زۆر خۆشدەوێت.']),
  w('salam', 'sa-LAM', 'سلامي', 'سەلامی',
    ['Sandviçe salam koydum.', 'sand-vi-ÇE sa-LAM koy-DUM', 'وضعت السلامي في الشطيرة.', 'سەلامیم خستە ناو ساندویچەکەوە.']),
  w('sosis', 'so-SİS', 'نقانق', 'سۆسیس',
    ['Çocuklar sosis istiyor.', 'ço-cuk-LAR so-SİS is-ti-YOR', 'الأطفال يريدون نقانق.', 'منداڵەکان سۆسیسیان دەوێت.']),
  {
    ...w('lahmacun', 'lah-ma-CUN', 'لحم بعجين', 'لەحمەعەجین',
      ['Lahmacunun üstüne limon sıktım.', 'lah-ma-cu-NUN üs-tü-NE li-MON sık-TIM', 'عصرت الليمون على لحم بعجين.', 'لیمۆم بەسەر لەحمەعەجینەکەدا گوشی.']),
    review: KU_DISH,
  },
  w('pide', 'pi-DE', 'بيدا، فطيرة تركية', 'پیدە',
    ['Kıymalı pide sipariş ettik.', 'kıy-ma-LI pi-DE si-pa-RİŞ et-TİK', 'طلبنا بيدا باللحم المفروم.', 'پیدەی گۆشتی هاڕاومان داوا کرد.']),
  w('börek', 'bö-REK', 'بوريك، معجّنات محشوّة', 'بورەک',
    ['Annem peynirli börek yaptı.', 'an-NEM pey-nir-Lİ bö-REK yap-TI', 'صنعت أمي بوريك بالجبن.', 'دایکم بورەکی پەنیری دروست کرد.']),
  {
    ...w('poğaça', 'po-ğa-ÇA', 'فطيرة صغيرة مخبوزة', 'پۆغاچا',
      ['Sabah bir poğaça yiyorum.', 'sa-BAH BİR po-ğa-ÇA yi-YO-rum', 'آكل فطيرة صغيرة في الصباح.', 'بەیانیان پۆغاچایەک دەخۆم.']),
    review: KU_DISH,
  },
  w('meze', 'me-ZE', 'مقبّلات', 'مەزە',
    ['Masada çeşit çeşit meze vardı.', 'ma-sa-DA çe-ŞİT çe-şit me-ZE var-DI', 'كان على الطاولة أنواع كثيرة من المقبّلات.', 'جۆرەها مەزە لەسەر مێزەکە بوو.']),
  w('baklava', 'bak-la-VA', 'بقلاوة', 'بەقلاوە',
    ['Bayramda baklava yeriz.', 'bay-ram-DA bak-la-VA ye-RİZ', 'نأكل البقلاوة في العيد.', 'لە جەژندا بەقلاوە دەخۆین.']),
  {
    ...w('lokum', 'lo-KUM', 'راحة الحلقوم', 'لۆکوم',
      ['Kahvenin yanında lokum ikram ettiler.', 'kah-ve-NİN ya-nın-DA lo-KUM ik-RAM et-ti-LER', 'قدّموا راحة الحلقوم مع القهوة.', 'لەگەڵ قاوەکە لۆکومیان پێشکەش کرد.']),
    review: KU_DISH,
  },
  w('bisküvi', 'bis-kü-Vİ', 'بسكويت', 'بسکیت',
    ['Çayla bisküvi yiyelim.', 'çay-LA bis-kü-Vİ yi-ye-LİM', 'لنأكل البسكويت مع الشاي.', 'با لەگەڵ چادا بسکیت بخۆین.']),
  w('kek', 'KEK', 'كعكة', 'کێک',
    ['Doğum gününe kek yaptım.', 'do-ĞUM gü-nü-NE KEK yap-TIM', 'صنعت كعكة لعيد الميلاد.', 'بۆ ڕۆژی لەدایکبوونەکە کێکم دروست کرد.']),
  w('karabiber', 'ka-ra-bi-BER', 'فلفل أسود', 'بیبەری ڕەش',
    ['Etin üstüne karabiber serpti.', 'e-TİN üs-tü-NE ka-ra-bi-BER serp-Tİ', 'رشّ الفلفل الأسود على اللحم.', 'بیبەری ڕەشی بەسەر گۆشتەکەدا پژاند.']),
  w('kimyon', 'kim-YON', 'كمّون', 'زیرە',
    ['Köfteye kimyon koymayı unutma.', 'köf-te-YE kim-YON koy-ma-YI u-NUT-ma', 'لا تنسَ أن تضع الكمّون في الكفتة.', 'زیرە خستنە ناو کفتەکە لەبیر مەکە.']),
  w('dereotu', 'de-RE-o-tu', 'شبت', 'شوێت',
    ['Cacığa dereotu da koyarım.', 'ca-cı-ĞA de-RE-o-tu DA ko-ya-RIM', 'أضع الشبت أيضاً في الجاجيك.', 'شوێتیش دەخەمە ناو جاجیکەوە.']),
  w('sirke', 'sir-KE', 'خلّ', 'سرکە',
    ['Salataya sirke dökme.', 'sa-la-ta-YA sir-KE DÖK-me', 'لا تسكب الخلّ على السلطة.', 'سرکە مەکە بە زەڵاتەکەدا.']),
  {
    ...w('sipariş', 'si-pa-RİŞ', 'طلب شراء', 'داواکاری',
      ['Siparişiniz hazır.', 'si-pa-ri-şi-NİZ ha-ZIR', 'طلبك جاهز.', 'داواکارییەکەت ئامادەیە.']),
    collocations: ['sipariş vermek', 'siparişi iptal etmek'],
  },
  w('porsiyon', 'por-si-YON', 'حصّة، طبق', 'بەش',
    ['Bir buçuk porsiyon pilav lütfen.', 'BİR bu-ÇUK por-si-YON pi-LAV lüt-FEN', 'صحن ونصف من الأرز من فضلك.', 'بەشێک و نیو پلاو، تکایە.']),
  {
    ...w('tat', 'TAT', 'طعم، مذاق', 'تام',
      ['Bu çorbanın tadı çok güzel.', 'BU çor-ba-NIN ta-DI ÇOK gü-ZEL', 'طعم هذا الحساء جميل جداً.', 'تامی ئەم شۆربایە زۆر خۆشە.']),
    collocations: ['tadına bakmak', 'tadı tuzu yok'],
    note: b(
      'تلين التاء مع اللاحقة: tat ← tadı، tadına. ولا تخلطها بـ «tatlı» = حلو.',
      'ت دەبێتە د لەگەڵ پاشگر: tat ← tadı. تێکەڵی «tatlı» = شیرین مەکە.',
    ),
  },
  w('dilim', 'di-LİM', 'شريحة', 'قاش، پارچە',
    ['Bir dilim ekmek daha alabilir miyim?', 'BİR di-LİM ek-MEK da-HA a-la-bi-LİR mi-yim', 'هل يمكنني أخذ شريحة خبز أخرى؟', 'دەتوانم پارچەیەکی تر نان وەربگرم؟']),
]);

const B1_NOUNS: VocabItem[] = pack('food', 'b1', 'noun', [
  w('maya', 'ma-YA', 'خميرة', 'هەوێن',
    ['Hamura maya ekledim.', 'ha-mu-RA ma-YA ek-le-DİM', 'أضفت الخميرة إلى العجين.', 'هەوێنم خستە ناو هەویرەکەوە.']),
  w('lezzet', 'lez-ZET', 'نكهة، لذّة', 'چێژ',
    ['Annemin yemeklerinin lezzeti başka.', 'an-ne-MİN ye-mek-le-ri-NİN lez-ze-Tİ baş-KA', 'لطبخ أمي نكهة مختلفة.', 'چێژی خواردنەکانی دایکم جیاوازە.']),
  w('ara öğün', 'a-RA ö-ğün', 'وجبة خفيفة بين الوجبات', 'ژەمی ناوەند',
    ['Ara öğünde meyve yiyorum.', 'a-RA ö-ğün-DE mey-VE yi-YO-rum', 'آكل الفاكهة بين الوجبات.', 'لە ژەمی ناوەندا میوە دەخۆم.']),
  {
    ...w('atıştırmalık', 'a-tış-tır-ma-LIK', 'مأكولات خفيفة، تسالي', 'سووکەخۆراک',
      ['Yolculuk için atıştırmalık aldık.', 'yol-cu-LUK i-ÇİN a-tış-tır-ma-LIK al-DIK', 'اشترينا تسالي للرحلة.', 'بۆ گەشتەکە سووکەخۆراکمان کڕی.']),
    review: needsReview('Everyday coinage; Sorani equivalent unconfirmed — needs a native reader.'),
  },
]);

const ADJECTIVES: VocabItem[] = [
  ...pack('food', 'a1', 'adjective', [
    w('lezzetli', 'lez-zet-Lİ', 'لذيذ', 'بەتام',
      ['Yemek çok lezzetliydi.', 'ye-MEK ÇOK lez-zet-LİY-di', 'كان الطعام لذيذاً جداً.', 'خواردنەکە زۆر بەتام بوو.']),
  ]),
  ...pack('food', 'b1', 'adjective', [
    w('kızarmış', 'kı-zar-MIŞ', 'مقلي', 'سوورکراو',
      ['Kızarmış patates sever misin?', 'kı-zar-MIŞ pa-ta-TES se-VER mi-SİN', 'هل تحبّ البطاطا المقلية؟', 'پەتاتەی سوورکراوت خۆشدەوێت؟']),
    w('haşlanmış', 'haş-lan-MIŞ', 'مسلوق', 'کوڵاو',
      ['Kahvaltıda haşlanmış yumurta yedim.', 'kah-val-tı-DA haş-lan-MIŞ yu-mur-TA ye-DİM', 'أكلت بيضة مسلوقة في الفطور.', 'لە نانی بەیانیدا هێلکەی کوڵاوم خوارد.']),
  ]),
];

const VERBS: VocabItem[] = [
  ...pack('food', 'a2', 'verb', [
    {
      ...w('soymak', 'soy-MAK', 'يقشّر', 'توێکڵ لێکردنەوە',
        ['Patatesleri soyup doğradım.', 'pa-ta-tes-le-Rİ so-YUP doğ-ra-DIM', 'قشّرت البطاطا وقطّعتها.', 'پەتاتەکانم توێکڵ لێکردەوە و وردم کردن.']),
      note: b(
        'للفعل معنيان آخران شائعان: يسرق بالإكراه («evi soydular» سطوا على البيت)، ويخلع ملابس غيره.',
        'دوو واتای تری باوی هەیە: تاڵانکردن («evi soydular») و داکەندنی جلی کەسێکی تر.',
      ),
    },
    w('tatmak', 'tat-MAK', 'يتذوّق', 'تامکردن',
      ['Çorbayı tattın mı, tuzu yeterli mi?', 'çor-ba-YI tat-TIN mı tu-ZU ye-ter-Lİ mi', 'هل تذوّقت الحساء، هل ملحه كافٍ؟', 'تامی شۆرباکەت کرد، خوێکەی بەسە؟']),
    {
      ...w('doymak', 'doy-MAK', 'يشبع', 'تێربوون',
        ['Teşekkürler, doydum.', 'te-şek-kür-LER doy-DUM', 'شكراً، شبعت.', 'سوپاس، تێر بووم.']),
      note: b(
        'يُقال بصيغة الماضي للدلالة على الحاضر: «doydum» = أنا شبعان الآن، لا «شبعت في الماضي».',
        'بە ڕابردوو دەوترێت بۆ ئێستا: «doydum» = ئێستا تێرم.',
      ),
    },
  ]),
  ...pack('verbs', 'a2', 'verb', [
    {
      ...w('eklemek', 'ek-le-MEK', 'يضيف', 'زیادکردن',
        ['Listeye iki madde daha ekledim.', 'lis-te-YE i-Kİ mad-DE da-HA ek-le-DİM', 'أضفت بندين آخرين إلى القائمة.', 'دوو خاڵی ترم زیاد کرد بۆ لیستەکە.']),
      collocations: ['listeye eklemek', 'sepete eklemek'],
      note: b('يأتي المكان المضاف إليه بحالة «-e / -a»: «listeye eklemek» يضيف إلى القائمة.', 'شوێنەکە بە «-e / -a» دێت: listeye eklemek.'),
    },
  ]),
  ...pack('food', 'b1', 'verb', [
    w('ısmarlamak', 'ıs-mar-la-MAK', 'يدعو على حسابه؛ يطلب طعاماً', 'بانگهێشتکردن بە پارەی خۆ',
      ['Bugün kahveler benden, ben ısmarlıyorum.', 'bu-GÜN kah-ve-LER ben-DEN BEN ıs-mar-lı-YO-rum', 'القهوة عليّ اليوم، أنا أدعوكم.', 'ئەمڕۆ قاوەکان لەسەر منە، من بانگتان دەکەم.']),
  ]),
];

export const LEX_B01_FOOD: VocabItem[] = [...A1_NOUNS, ...A2_NOUNS, ...B1_NOUNS, ...ADJECTIVES, ...VERBS];
