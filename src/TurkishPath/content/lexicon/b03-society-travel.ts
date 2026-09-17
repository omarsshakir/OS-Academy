import type { VocabItem } from '@/TurkishPath/types/content';
import { b, needsReview, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 03 — residence papers, money, the law, and travelling well.
 *
 * Many students using this platform live in Turkey as migrants, and the
 * vocabulary of that life — `göçmen`, `sığınmacı`, `çalışma izni`,
 * `vatandaşlık`, `kimlik kartı`, `noter` — is the vocabulary of every office
 * they will sit in. None of it was in the curriculum.
 *
 * `havale` is the Arabic حوالة in both form and function, and the notes say so;
 * `kale` gets a line of its own because for a student from Erbil the word
 * already names the most famous building in the city.
 */

const SOCIETY: VocabItem[] = [
  ...pack('society', 'a2', 'noun', [
    w('kimlik kartı', 'kim-LİK kar-tı', 'بطاقة الهوية', 'کارتی ناسنامە',
      ['Kimlik kartınızı gösterir misiniz?', 'kim-LİK kar-tı-NI-zı gös-te-RİR mi-si-NİZ', 'هل تُظهرون بطاقة هويتكم؟', 'دەتوانن کارتی ناسنامەکەتان پیشان بدەن؟']),
  ]),
  ...pack('society', 'b1', 'noun', [
    {
      ...w('barış', 'ba-RIŞ', 'سلام، صُلح', 'ئاشتی',
        ['Herkes dünyada barış istiyor.', 'her-KES dün-ya-DA ba-RIŞ is-ti-YOR', 'الجميع يريد السلام في العالم.', 'هەمووان ئاشتی لە جیهاندا دەوێت.']),
      note: b('وهو أيضاً اسم علم شائع للذكور: «Barış».', 'ناوێکی باوی کوڕانیشە: «Barış».'),
    },
    {
      ...w('eşitlik', 'e-şit-LİK', 'مساواة', 'یەکسانی',
        ['Kadın erkek eşitliği için çalışıyorlar.', 'ka-DIN er-KEK e-şit-li-Ğİ i-ÇİN ça-lı-şı-YOR-lar', 'يعملون من أجل المساواة بين المرأة والرجل.', 'بۆ یەکسانی ژن و پیاو کار دەکەن.']),
      collocations: ['fırsat eşitliği'],
    },
    w('göçmen', 'göç-MEN', 'مهاجر', 'کۆچبەر',
      ['Almanya’da çok Türk göçmen yaşıyor.', 'al-MAN-ya-da ÇOK TÜRK göç-MEN ya-şı-YOR', 'يعيش كثير من المهاجرين الأتراك في ألمانيا.', 'کۆچبەری تورکی زۆر لە ئەڵمانیا دەژین.']),
    {
      ...w('sığınmacı', 'sı-ğın-ma-CI', 'طالب لجوء', 'پەنابەر',
        ['Sığınmacılar kampta kalıyor.', 'sı-ğın-ma-cı-LAR kamp-TA ka-lı-YOR', 'يقيم طالبو اللجوء في المخيّم.', 'پەنابەرەکان لە کەمپەکەدا دەمێننەوە.']),
      note: b('في اللغة الرسمية التركية يُفرَّق بين «sığınmacı» (طالب لجوء) و«mülteci» (لاجئ).', 'لە زمانی فەرمیدا: sığınmacı داواکاری پەنابەری، mülteci پەنابەر.'),
    },
    w('çalışma izni', 'ça-lış-MA iz-ni', 'تصريح عمل', 'مۆڵەتی کار',
      ['Çalışma izni için başvurdum.', 'ça-lış-MA iz-Nİ i-ÇİN baş-vur-DUM', 'تقدّمت بطلب تصريح عمل.', 'داوای مۆڵەتی کارم کرد.']),
    w('vatandaşlık', 'va-tan-daş-LIK', 'جنسية، مواطنة', 'هاووڵاتیبوون',
      ['Türk vatandaşlığına başvurdu.', 'TÜRK va-tan-daş-lı-ğı-NA baş-vur-DU', 'تقدّم بطلب الحصول على الجنسية التركية.', 'داوای هاووڵاتیبوونی تورکی کرد.']),
    w('pahalılık', 'pa-ha-lı-LIK', 'غلاء المعيشة', 'گرانی',
      ['Herkes pahalılıktan şikâyet ediyor.', 'her-KES pa-ha-lı-lık-TAN şi-kâ-YET e-di-YOR', 'الجميع يشتكي من الغلاء.', 'هەمووان سکاڵا لە گرانی دەکەن.']),
    {
      ...w('noter', 'no-TER', 'كاتب العدل', 'دادنووس',
        ['Vekaleti noterde onaylattık.', 've-ka-le-Tİ no-ter-DE o-nay-lat-TIK', 'صدّقنا الوكالة عند كاتب العدل.', 'وەکالەتنامەکەمان لای دادنووس پشتڕاست کردەوە.']),
      review: needsReview('Sorani term for a notary public unconfirmed — needs a native reader.'),
    },
  ]),
  ...pack('relationships', 'b1', 'noun', [
    {
      ...w('kavga', 'kav-GA', 'شجار', 'شەڕ',
        ['Çocuklar oyuncak yüzünden kavgaya başladı.', 'ço-cuk-LAR o-yun-CAK yü-zün-DEN kav-ga-YA baş-la-DI', 'بدأ الأطفال شجاراً بسبب لعبة.', 'منداڵەکان لەسەر یاری شەڕیان دەست پێکرد.']),
      collocations: ['kavgaya karışmak'],
    },
  ]),
];

const MONEY: VocabItem[] = [
  ...pack('shopping', 'a2', 'noun', [
    {
      ...w('banka hesabı', 'ban-KA he-sa-bı', 'حساب مصرفي', 'هەژماری بانکی',
        ['Maaşım banka hesabıma yatıyor.', 'ma-a-ŞIM ban-KA he-sa-bı-MA ya-tı-YOR', 'يُودَع راتبي في حسابي المصرفي.', 'مووچەکەم دەخرێتە هەژماری بانکییەکەم.']),
      collocations: ['banka hesabı açmak'],
    },
  ]),
  ...pack('shopping', 'b1', 'noun', [
    {
      ...w('havale', 'ha-va-LE', 'حوالة مالية', 'حەواڵە',
        ['Parayı havale ile gönderdim.', 'pa-ra-YI ha-va-LE i-LE gön-der-DİM', 'أرسلت المال بحوالة.', 'پارەکەم بە حەواڵە نارد.']),
      note: b('هي «حوالة» العربية نفسها في الشكل والوظيفة: تحويل مال عبر المصرف.', 'هەمان «حەواڵە»یە: ناردنی پارە لە ڕێگەی بانکەوە.'),
    },
    w('harcama', 'har-ca-MA', 'نفقة، مصروف', 'خەرجی',
      ['Harcamalarımızı azaltmamız lazım.', 'har-ca-ma-la-rı-mı-ZI a-zalt-ma-MIZ la-ZIM', 'يجب أن نقلّل نفقاتنا.', 'پێویستە خەرجییەکانمان کەم بکەینەوە.']),
  ]),
];

const LAW: VocabItem[] = [
  ...pack('safety', 'b1', 'noun', [
    {
      ...w('suç', 'SUÇ', 'جريمة؛ ذنب', 'تاوان',
        ['Hırsızlık bir suçtur.', 'hır-sız-LIK BİR suç-TUR', 'السرقة جريمة.', 'دزی تاوانە.']),
      collocations: ['suç işlemek'],
      note: b('معنى آخر يومي: «الذنب، اللوم» — «suç bende» الذنب ذنبي.', 'واتای تر: هەڵە — «suç bende».'),
    },
    {
      ...w('hapis', 'ha-PİS', 'سجن (عقوبة)', 'زیندان',
        ['Hırsız iki yıl hapis cezası aldı.', 'hır-SIZ i-Kİ YIL ha-PİS ce-za-SI al-DI', 'حُكم على اللص بالسجن سنتين.', 'دزەکە دوو ساڵ زیندانی بەسەردا سەپێنرا.']),
      note: b('تسقط الحركة مع اللاحقة: «hapis» ← «hapse girmek» دخل السجن.', 'بزوێن دەکەوێت: hapis ← hapse girmek.'),
    },
  ]),
  ...pack('safety', 'b1', 'verb', [
    w('tutuklamak', 'tu-tuk-la-MAK', 'يعتقل', 'دەستگیرکردن',
      ['Polis şüpheliyi tutukladı.', 'po-LİS şüp-he-li-Yİ tu-tuk-la-DI', 'اعتقلت الشرطة المشتبه به.', 'پۆلیس گومانلێکراوەکەی دەستگیر کرد.']),
  ]),
];

const TRAVEL: VocabItem[] = [
  ...pack('travel', 'a2', 'noun', [
    {
      ...w('bagaj', 'ba-GAJ', 'أمتعة؛ صندوق السيارة', 'بار؛ سندووقی ئۆتۆمبێل',
        ['Bavulları arabanın bagajına koyduk.', 'ba-vul-la-RI a-ra-ba-NIN ba-ga-jı-NA koy-DUK', 'وضعنا الحقائب في صندوق السيارة.', 'جانتاکانمان خستە سندووقی دواوەی ئۆتۆمبێلەکە.']),
      note: b('معنيان: أمتعة المسافر في المطار، وصندوق السيارة الخلفي.', 'دوو واتا: باری گەشتیار، و سندووقی دواوەی ئۆتۆمبێل.'),
    },
    w('saray', 'sa-RAY', 'قصر', 'کۆشک',
      ['Topkapı Sarayı’nı ziyaret ettik.', 'top-ka-PI sa-ra-YI-nı zi-ya-RET et-TİK', 'زرنا قصر طوب قابي.', 'سەردانی کۆشکی تۆپکاپیمان کرد.']),
    w('kartpostal', 'kart-pos-TAL', 'بطاقة بريدية', 'کارتی پۆستە',
      ['Tatilden arkadaşıma kartpostal gönderdim.', 'ta-til-DEN ar-ka-da-şı-MA kart-pos-TAL gön-der-DİM', 'أرسلت بطاقة بريدية لصديقي من العطلة.', 'لە پشووەکەوە کارتی پۆستەم بۆ هاوڕێکەم نارد.']),
  ]),
  ...pack('travel', 'b1', 'noun', [
    w('oda servisi', 'o-DA ser-vi-si', 'خدمة الغرف', 'خزمەتگوزاری ژوور',
      ['Oda servisinden kahvaltı istedik.', 'o-DA ser-vi-sin-DEN kah-val-TI is-te-DİK', 'طلبنا الفطور من خدمة الغرف.', 'نانی بەیانیمان لە خزمەتگوزاری ژوور داوا کرد.']),
    w('el bagajı', 'EL ba-ga-jı', 'حقيبة اليد (في الطائرة)', 'جانتای دەستی',
      ['El bagajınızı koltuğun altına koyun.', 'EL ba-ga-jı-NI-zı kol-tu-ĞUN al-tı-NA ko-YUN', 'ضعوا حقائب اليد تحت المقعد.', 'جانتا دەستییەکانتان بخەنە ژێر کورسییەکە.']),
    w('kayıp eşya', 'ka-YIP eş-ya', 'مفقودات', 'کەلوپەلی ونبوو',
      ['Çantamı kayıp eşya bürosunda buldum.', 'çan-ta-MI ka-YIP eş-YA bü-ro-sun-DA bul-DUM', 'وجدت حقيبتي في مكتب المفقودات.', 'جانتاکەم لە نووسینگەی کەلوپەلی ونبوو دۆزییەوە.']),
    {
      ...w('döviz', 'dö-VİZ', 'عملة أجنبية', 'دراوی بیانی',
        ['Döviz kuru her gün değişiyor.', 'dö-VİZ ku-RU HER GÜN de-ği-şi-YOR', 'يتغيّر سعر صرف العملات كل يوم.', 'نرخی دراوی بیانی هەموو ڕۆژێک دەگۆڕێت.']),
      collocations: ['döviz kuru', 'döviz bozdurmak'],
    },
    {
      ...w('kale', 'ka-LE', 'قلعة؛ مرمى', 'قەڵا؛ گۆڵ',
        ['Tepedeki kaleyi gezdik.', 'te-pe-de-Kİ ka-le-Yİ gez-DİK', 'زرنا القلعة التي على التلّة.', 'قەڵاکەی سەر گردەکەمان گەڕاین.']),
      note: b('معنى آخر في كرة القدم: «المرمى»، ومنه «kaleci» حارس المرمى.', 'لە تۆپی پێدا: گۆڵ — «kaleci» گۆڵپارێز.'),
    },
    w('antik kent', 'an-TİK kent', 'مدينة أثرية', 'شاری کۆنی مێژوویی',
      ['Efes antik kentini gezdik.', 'e-FES an-TİK ken-ti-Nİ gez-DİK', 'تجوّلنا في مدينة أفسس الأثرية.', 'شاری کۆنی ئەفەسمان گەڕاین.']),
  ]),
  ...pack('travel', 'b1', 'verb', [
    {
      ...w('bozdurmak', 'boz-dur-MAK', 'يصرف النقود', 'پارە وردکردنەوە؛ دراو گۆڕینەوە',
        ['Yüz lirayı bozdurabilir misiniz?', 'YÜZ li-ra-YI boz-du-ra-bi-LİR mi-si-NİZ', 'هل يمكنكم صرف مئة ليرة؟', 'دەتوانن سەد لیرەکە ورد بکەنەوە؟']),
      note: b('معنيان: تحويل ورقة نقدية إلى فكّة، وتبديل عملة بأخرى («dolar bozdurmak»).', 'دوو واتا: وردکردنەوەی پارە و گۆڕینەوەی دراو.'),
    },
  ]),
];

export const LEX_B03_SOCIETY_TRAVEL: VocabItem[] = [...SOCIETY, ...MONEY, ...LAW, ...TRAVEL];
