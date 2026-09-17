import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 02 — words the curriculum already USES but never TAUGHT.
 *
 * The gap audit scans every Turkish string in the curriculum — examples,
 * sentences, dialogues, collocations — and reports the lemmas that appear but
 * have no vocabulary entry. A student reading `güçlü şifre` in a collocation or
 * `Şu an çok meşgulüm` in a dialogue meets a word they were never given. This
 * file closes the worst of that list, and adds the core evaluative and
 * time adjectives (`önceki` / `sonraki`, `ilk` / `son`, `karanlık` /
 * `aydınlık`) that the same audit showed were missing from A1–A2.
 *
 * `yüksek` deserves a line of its own: one of the fifty commonest Turkish
 * adjectives, and absent — found only because `alçak` had no partner.
 */

const AUDIT_GAPS: VocabItem[] = [
  ...pack('adjectives', 'a1', 'adjective', [
    {
      ...w('yüksek', 'yük-SEK', 'عالٍ، مرتفع', 'بەرز',
        ['Bu dağ çok yüksek.', 'BU DAĞ ÇOK yük-SEK', 'هذا الجبل عالٍ جداً.', 'ئەم شاخە زۆر بەرزە.']),
      opposite: ['alçak'],
      collocations: ['yüksek sesle', 'yüksek lisans'],
      note: b('استعمالات شائعة: «yüksek sesle» بصوت مرتفع، و«yüksek lisans» الماجستير.', 'بەکارهێنانی باو: «yüksek sesle» بە دەنگی بەرز، «yüksek lisans» ماستەر.'),
    },
  ]),
  ...pack('nouns', 'a1', 'noun', [
    {
      ...w('fotoğraf', 'fo-toğ-RAF', 'صورة فوتوغرافية', 'وێنە',
        ['Bu fotoğrafı ben çektim.', 'BU fo-toğ-ra-FI BEN çek-TİM', 'أنا التقطت هذه الصورة.', 'ئەم وێنەیە من گرتم.']),
      collocations: ['fotoğraf çekmek', 'fotoğraf makinesi'],
      note: b('الفعل هو «çekmek»: «fotoğraf çekmek» = يلتقط صورة، لا «fotoğraf yapmak».', 'کردارەکە «çekmek»ە: «fotoğraf çekmek».'),
    },
  ]),
  ...pack('verbs', 'a2', 'verb', [
    {
      ...w('hissetmek', 'his-set-MEK', 'يشعر', 'هەست کردن',
        ['Kendimi çok iyi hissediyorum.', 'ken-di-Mİ ÇOK i-Yİ his-se-di-YO-rum', 'أشعر أنني بحالة جيدة جداً.', 'هەست دەکەم زۆر باشم.']),
      collocations: ['kendini iyi hissetmek', 'kötü hissetmek'],
      note: b('يُقال «kendimi ... hissediyorum» حرفياً «أشعر نفسي ...»: «kendimi yorgun hissediyorum» أشعر بالتعب.', 'دەوترێت «kendimi ... hissediyorum»: «kendimi yorgun hissediyorum».'),
    },
  ]),
  ...pack('adjectives', 'a2', 'adjective', [
    {
      ...w('güçlü', 'güç-LÜ', 'قوي', 'بەهێز',
        ['Güçlü bir şifre seçin.', 'güç-LÜ BİR şif-RE se-ÇİN', 'اختاروا كلمة مرور قوية.', 'وشەی نهێنی بەهێز هەڵبژێرن.']),
      opposite: ['zayıf'],
    },
  ]),
  ...pack('adjectives', 'b1', 'adjective', [
    {
      ...w('ilgili', 'il-gi-Lİ', 'متعلّق بـ؛ مهتمّ', 'پەیوەندیدار؛ گرنگیپێدەر',
        ['Konuyla ilgili bir sorum var.', 'ko-nuy-LA il-gi-Lİ BİR so-RUM VAR', 'لديّ سؤال متعلّق بالموضوع.', 'پرسیارێکم هەیە سەبارەت بە بابەتەکە.']),
      note: b('بعد «-le / -la» تعني «متعلّق بـ»: «konuyla ilgili». وبدونها «مهتمّ»: «çok ilgili bir öğrenci».', 'دوای «-le / -la» واتە «سەبارەت بە»: «konuyla ilgili».'),
    },
    {
      ...w('ciddi', 'cid-Dİ', 'جادّ؛ خطير', 'جددی؛ مەترسیدار',
        ['Durum ciddi, hemen doktora git.', 'du-RUM cid-Dİ he-MEN dok-to-RA GİT', 'الوضع خطير، اذهب إلى الطبيب فوراً.', 'دۆخەکە مەترسیدارە، یەکسەر بڕۆ بۆ لای دکتۆر.']),
      note: b('معنيان: «جادّ» عن الإنسان («ciddi bir öğrenci»)، و«خطير» عن الوضع («ciddi bir hastalık»).', 'دوو واتا: جددی بۆ مرۆڤ، مەترسیدار بۆ دۆخ.'),
    },
  ]),
  ...pack('function', 'a1', 'interjection', [
    {
      ...w('peki', 'pe-Kİ', 'حسناً؛ إذن', 'باشە؛ ئەی',
        ['Peki, yarın görüşürüz.', 'pe-Kİ ya-RIN gö-rü-şü-RÜZ', 'حسناً، نلتقي غداً.', 'باشە، سبەینێ یەکتر دەبینین.']),
      note: b('معنيان: الموافقة «حسناً»، وفي أول السؤال «إذن…؟» — «Peki sen ne düşünüyorsun?» وأنت، ما رأيك؟', 'دوو واتا: «باشە»، و لە سەرەتای پرسیاردا «ئەی…؟».'),
    },
  ]),
  ...pack('function', 'b1', 'adverb', [
    w('öncelikle', 'ön-ce-lik-LE', 'أولاً، قبل كل شيء', 'پێش هەموو شتێک',
      ['Öncelikle hepinize teşekkür ederim.', 'ön-ce-lik-LE he-pi-ni-ZE te-şek-KÜR e-de-RİM', 'أولاً، أشكركم جميعاً.', 'پێش هەموو شتێک سوپاسی هەمووتان دەکەم.']),
    w('açıkçası', 'a-çık-ça-SI', 'بصراحة', 'بە ڕاشکاوی',
      ['Açıkçası bu fikri beğenmedim.', 'a-çık-ça-SI BU fik-Rİ be-ĞEN-me-dim', 'بصراحة، لم تعجبني هذه الفكرة.', 'بە ڕاشکاوی، ئەم بیرۆکەیەم پێ خۆش نەبوو.']),
    {
      ...w('hızla', 'hız-LA', 'بسرعة كبيرة', 'بە خێرایی',
        ['Şehir hızla büyüyor.', 'şe-HİR hız-LA bü-yü-YOR', 'تنمو المدينة بسرعة.', 'شارەکە بە خێرایی گەورە دەبێت.']),
      note: b('الفرق عن «hızlıca»: «hızla» تصف تغيّراً متسارعاً («hızla artıyor»)، و«hızlıca» فعلاً يُنجَز على عجل.', 'hızla بۆ گۆڕانی خێرا؛ hızlıca بۆ کارێکی بەپەلە.'),
    },
  ]),
  ...pack('health', 'a2', 'noun', [
    {
      ...w('sigara', 'si-ga-RA', 'سيجارة؛ تدخين', 'جگەرە',
        ['Burada sigara içmek yasak.', 'bu-ra-DA si-ga-RA iç-MEK ya-SAK', 'التدخين ممنوع هنا.', 'جگەرەکێشان لێرە قەدەغەیە.']),
      collocations: ['sigara içmek', 'sigarayı bırakmak'],
      note: b('السيجارة «تُشرب» في التركية: «sigara içmek» = يدخّن.', 'لە تورکیدا جگەرە «دەخورێتەوە»: «sigara içmek».'),
    },
  ]),
  ...pack('time', 'a2', 'noun', [
    {
      ...w('an', 'AN', 'لحظة', 'ساتێک',
        ['Şu an çok meşgulüm.', 'ŞU AN ÇOK meş-gu-LÜM', 'أنا مشغول جداً في هذه اللحظة.', 'ئێستا زۆر سەرقاڵم.']),
      collocations: ['şu an', 'bir an önce'],
    },
  ]),
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('aşmak', 'aş-MAK', 'يتجاوز', 'تێپەڕاندن',
        ['Bu yıl bütçeyi aştık.', 'BU YIL büt-çe-Yİ aş-TIK', 'تجاوزنا الميزانية هذا العام.', 'ئەمساڵ لە بودجەکە تێپەڕین.']),
      collocations: ['sınırı aşmak', 'zorlukları aşmak'],
    },
    {
      ...w('biriktirmek', 'bi-rik-tir-MEK', 'يدّخر؛ يجمع', 'پاشەکەوتکردن؛ کۆکردنەوە',
        ['Ev almak için para biriktiriyoruz.', 'EV al-MAK i-ÇİN pa-RA bi-rik-ti-ri-YO-ruz', 'ندّخر المال لشراء بيت.', 'پارە پاشەکەوت دەکەین بۆ کڕینی ماڵ.']),
      collocations: ['para biriktirmek', 'pul biriktirmek'],
    },
    {
      ...w('çarpmak', 'çarp-MAK', 'يصطدم؛ يضرب (في الحساب)', 'پێکدادان؛ لێکدان',
        ['Araba direğe çarptı.', 'a-ra-BA di-re-ĞE çarp-TI', 'اصطدمت السيارة بالعمود.', 'ئۆتۆمبێلەکە بەر ستوونەکە کەوت.']),
      collocations: ['göze çarpmak'],
      note: b('ما يُصطدم به بحالة «-e / -a». ومعانٍ أخرى: «göze çarpmak» يلفت النظر، و«ikiyi üçle çarpmak» ضرب اثنين في ثلاثة.', 'بە «-e / -a». واتای تر: «göze çarpmak» سەرنج ڕاکێشان، و لێکدان لە بیرکاری.'),
    },
    {
      ...w('dağıtmak', 'da-ğıt-MAK', 'يوزّع؛ يبعثر', 'دابەشکردن؛ پەرتکردن',
        ['Öğretmen kâğıtları dağıttı.', 'öğ-ret-MEN kâ-ğıt-la-RI da-ğıt-TI', 'وزّع المعلّم الأوراق.', 'مامۆستاکە کاغەزەکانی دابەش کرد.']),
      collocations: ['dikkatini dağıtmak'],
    },
    w('koparmak', 'ko-par-MAK', 'يقطف؛ يقطع بالشدّ', 'لێکردنەوە؛ پچڕاندن',
      ['Bahçeden çiçek koparma!', 'bah-çe-DEN çi-ÇEK ko-PAR-ma', 'لا تقطف الزهور من الحديقة!', 'گوڵ لە باخچەکە مەکەرەوە!']),
    {
      ...w('yararlanmak', 'ya-rar-lan-MAK', 'يستفيد من', 'سوود وەرگرتن',
        ['Bu fırsattan yararlanmalısın.', 'BU fır-sat-TAN ya-rar-lan-ma-LI-sın', 'عليك أن تستفيد من هذه الفرصة.', 'دەبێت سوود لەم دەرفەتە وەربگریت.']),
      note: b('ما يُستفاد منه بحالة «-den / -dan»: «fırsattan yararlanmak».', 'بە «-den / -dan»: «fırsattan yararlanmak».'),
    },
  ]),
  ...pack('school', 'b1', 'verb', [
    {
      ...w('kaydolmak', 'kay-dol-MAK', 'يسجّل في', 'ناونووسین',
        ['Kursa kaydoldum.', 'kur-SA kay-dol-DUM', 'سجّلت في الدورة.', 'لە خولەکەدا ناوم نووسی.']),
      note: b('المكان بحالة «-e / -a»: «kursa kaydolmak»، «üniversiteye kaydolmak». ولا تخلطه بـ «kaybolmak» = يضيع.', 'بە «-e / -a»: «kursa kaydolmak». تێکەڵی «kaybolmak» = ونبوون مەکە.'),
    },
  ]),
];

const LANGUAGES: VocabItem[] = pack('countries', 'a1', 'noun', [
  {
    ...w('Türkçe', 'TÜRK-çe', 'اللغة التركية', 'زمانی تورکی',
      ['Türkçe öğrenmek istiyorum.', 'TÜRK-çe öğ-ren-MEK is-ti-YO-rum', 'أريد أن أتعلّم التركية.', 'دەمەوێت تورکی فێر بم.']),
    note: b('أسماء اللغات بلاحقة «-ce / -ça»، ويقع النبر قبلها: TÜRK-çe، a-RAP-ça. وتُكتب بحرف كبير.', 'ناوی زمانەکان بە «-ce / -ça» کۆتایی دێن و بە پیتی گەورە دەنووسرێن.'),
  },
  w('Arapça', 'a-RAP-ça', 'اللغة العربية', 'زمانی عەرەبی',
    ['Annem Arapça ve Kürtçe biliyor.', 'an-NEM a-RAP-ça VE KÜRT-çe bi-li-YOR', 'أمي تعرف العربية والكردية.', 'دایکم عەرەبی و کوردی دەزانێت.']),
  w('Kürtçe', 'KÜRT-çe', 'اللغة الكردية', 'زمانی کوردی',
    ['Kürtçe benim ana dilim.', 'KÜRT-çe be-NİM a-NA di-LİM', 'الكردية لغتي الأم.', 'کوردی زمانی دایکمە.']),
  w('İngilizce', 'in-gi-LİZ-ce', 'اللغة الإنجليزية', 'زمانی ئینگلیزی',
    ['İngilizceyi okulda öğrendim.', 'in-gi-LİZ-ce-yi o-kul-DA öğ-ren-DİM', 'تعلّمت الإنجليزية في المدرسة.', 'ئینگلیزیم لە قوتابخانە فێر بووم.']),
]);

const EVALUATION: VocabItem[] = [
  ...pack('adjectives', 'a1', 'adjective', [
    w('harika', 'ha-ri-KA', 'رائع', 'نایاب',
      ['Harika bir fikir!', 'ha-ri-KA BİR fi-KİR', 'فكرة رائعة!', 'بیرۆکەیەکی نایابە!']),
  ]),
  ...pack('adjectives', 'a2', 'adjective', [
    w('mükemmel', 'mü-kem-MEL', 'ممتاز، كامل', 'بێکەموکوڕی، نایاب',
      ['Sınavdan mükemmel bir not aldı.', 'sı-nav-DAN mü-kem-MEL BİR NOT al-DI', 'حصل على علامة ممتازة في الامتحان.', 'نمرەیەکی نایابی لە تاقیکردنەوەکە وەرگرت.']),
    w('korkunç', 'kor-KUNÇ', 'مرعب، فظيع', 'ترسناک',
      ['Dün gece korkunç bir rüya gördüm.', 'DÜN ge-CE kor-KUNÇ BİR rü-YA gör-DÜM', 'رأيت حلماً مرعباً الليلة الماضية.', 'دوێنێ شەو خەونێکی ترسناکم بینی.']),
    {
      ...w('karanlık', 'ka-ran-LIK', 'مظلم؛ ظلام', 'تاریک؛ تاریکی',
        ['Oda çok karanlık, ışığı aç.', 'o-DA ÇOK ka-ran-LIK ı-şı-ĞI AÇ', 'الغرفة مظلمة جداً، أشعل الضوء.', 'ژوورەکە زۆر تاریکە، گڵۆپەکە داگیرسێنە.']),
      opposite: ['aydınlık'],
      note: b('تُستعمل اسماً أيضاً: «karanlıkta» في الظلام.', 'وەک ناویش: «karanlıkta» لە تاریکیدا.'),
    },
    w('eksik', 'ek-SİK', 'ناقص', 'کەم',
      ['Bu listede iki isim eksik.', 'BU lis-te-DE i-Kİ i-SİM ek-SİK', 'ينقص اسمان في هذه القائمة.', 'دوو ناو لەم لیستەدا کەمە.']),
    {
      ...w('fazla', 'faz-LA', 'زائد؛ كثير', 'زیاد',
        ['Fazla eşyaları atalım.', 'faz-LA eş-ya-la-RI a-ta-LIM', 'لنتخلّص من الأغراض الزائدة.', 'با کەلوپەلە زیادەکان فڕێ بدەین.']),
      note: b('تُستعمل ظرفاً أيضاً: «fazla çalışma» لا تعمل أكثر من اللازم.', 'وەک ئاوەڵکاریش: «fazla çalışma».'),
    },
    w('yasak', 'ya-SAK', 'ممنوع', 'قەدەغە',
      ['Müzede fotoğraf çekmek yasak.', 'mü-ze-DE fo-toğ-RAF çek-MEK ya-SAK', 'التصوير ممنوع في المتحف.', 'وێنەگرتن لە مۆزەخانەکەدا قەدەغەیە.']),
  ]),
  ...pack('adjectives', 'b1', 'adjective', [
    w('şahane', 'şa-ha-NE', 'رائع جداً', 'زۆر نایاب',
      ['Manzara şahaneydi.', 'man-za-RA şa-ha-NEY-di', 'كان المنظر رائعاً.', 'دیمەنەکە زۆر نایاب بوو.']),
    w('muhteşem', 'muh-te-ŞEM', 'مذهل، عظيم', 'سەرسوڕهێنەر',
      ['Konser muhteşemdi.', 'kon-SER muh-te-ŞEM-di', 'كان الحفل الموسيقي مذهلاً.', 'کۆنسێرتەکە سەرسوڕهێنەر بوو.']),
    {
      ...w('aydınlık', 'ay-dın-LIK', 'مضيء، منير', 'ڕووناک',
        ['Yeni evimiz çok aydınlık.', 'ye-Nİ e-vi-MİZ ÇOK ay-dın-LIK', 'بيتنا الجديد مضيء جداً.', 'ماڵە نوێیەکەمان زۆر ڕووناکە.']),
      opposite: ['karanlık'],
    },
    {
      ...w('ortak', 'or-TAK', 'مشترك؛ شريك', 'هاوبەش',
        ['İkimizin ortak bir arkadaşı var.', 'i-ki-mi-ZİN or-TAK BİR ar-ka-da-ŞI VAR', 'لدينا صديق مشترك.', 'هاوڕێیەکی هاوبەشمان هەیە.']),
      note: b('تُستعمل اسماً بمعنى «شريك» في العمل: «iş ortağı».', 'وەک ناو: «iş ortağı» هاوبەشی کار.'),
    },
    w('yetersiz', 'ye-ter-SİZ', 'غير كافٍ', 'ناتەواو، بەس نییە',
      ['Maaşım ihtiyaçlarım için yetersiz.', 'ma-a-ŞIM ih-ti-yaç-la-RIM i-ÇİN ye-ter-SİZ', 'راتبي غير كافٍ لاحتياجاتي.', 'مووچەکەم بۆ پێداویستییەکانم بەس نییە.']),
    {
      ...w('serbest', 'ser-BEST', 'حرّ، طليق؛ متفرّغ', 'ئازاد',
        ['Bugün serbestim, bir yere gidelim.', 'bu-GÜN ser-bes-TİM BİR ye-RE gi-de-LİM', 'أنا متفرّغ اليوم، لنذهب إلى مكان ما.', 'ئەمڕۆ ئازادم، با بچینە شوێنێک.']),
      note: b('معانٍ: «حرّ، غير مقيّد» («serbest piyasa» السوق الحرّة)، و«غير مشغول» عن الوقت.', 'واتا: ئازاد («serbest piyasa») و بەتاڵ لە کات.'),
    },
    w('sahte', 'sah-TE', 'مزوّر، زائف', 'ساختە',
      ['Polis sahte parayı fark etti.', 'po-LİS sah-TE pa-ra-YI FARK et-Tİ', 'لاحظت الشرطة المال المزوّر.', 'پۆلیس پارە ساختەکەی ناسییەوە.']),
    {
      ...w('net', 'NET', 'واضح؛ صافٍ', 'ڕوون؛ پاک',
        ['Cevabın çok net değil.', 'ce-va-BIN ÇOK NET de-ĞİL', 'جوابك ليس واضحاً جداً.', 'وەڵامەکەت زۆر ڕوون نییە.']),
      note: b('في المال تعني «صافٍ»: «net maaş» الراتب الصافي.', 'لە پارەدا «پاک»: «net maaş».'),
    },
  ]),
  ...pack('shopping', 'a2', 'adjective', [
    w('ücretsiz', 'üc-ret-SİZ', 'مجّاني', 'بەخۆڕایی',
      ['Çocuklar için giriş ücretsiz.', 'ço-cuk-LAR i-ÇİN gi-RİŞ üc-ret-SİZ', 'الدخول مجّاني للأطفال.', 'چوونەژوورەوە بۆ منداڵان بەخۆڕاییە.']),
    {
      ...w('bedava', 'be-da-VA', 'ببلاش، مجّاناً', 'بێ پارە',
        ['Bu broşürler bedava, alabilirsiniz.', 'BU bro-şür-LER be-da-VA a-la-bi-lir-Sİ-niz', 'هذه الكتيّبات ببلاش، يمكنكم أخذها.', 'ئەم بڵاوکراوانە بێ پارەن، دەتوانن وەریانبگرن.']),
      note: b('أكثر عامّية من «ücretsiz»؛ الإعلانات الرسمية تكتب «ücretsiz».', 'گوتارییە؛ بە فەرمی «ücretsiz».'),
    },
    w('indirimli', 'in-di-rim-Lİ', 'مخفَّض السعر', 'داشکێنراو',
      ['İndirimli ürünler şu rafta.', 'in-di-rim-Lİ ü-rün-LER ŞU raf-TA', 'المنتجات المخفّضة على هذا الرفّ.', 'کاڵا داشکێنراوەکان لەم ڕەفەدان.']),
  ]),
  ...pack('shopping', 'b1', 'adjective', [
    w('kaliteli', 'ka-li-te-Lİ', 'عالي الجودة', 'کوالیتی بەرز',
      ['Pahalı ama çok kaliteli.', 'pa-ha-LI A-ma ÇOK ka-li-te-Lİ', 'غالٍ لكنه عالي الجودة جداً.', 'گرانە بەڵام کوالیتییەکەی زۆر بەرزە.']),
  ]),
  ...pack('society', 'b1', 'adjective', [
    {
      ...w('yerel', 'ye-REL', 'محلّي', 'ناوخۆیی',
        ['Yerel halk turistlere çok yardımcı oldu.', 'ye-REL HALK tu-rist-le-RE ÇOK yar-dım-CI ol-DU', 'ساعد السكان المحليون السيّاح كثيراً.', 'خەڵکی ناوچەکە زۆر یارمەتی گەشتیارەکانیان دا.']),
      collocations: ['yerel seçim', 'yerel saat'],
    },
    w('ulusal', 'u-lu-SAL', 'وطني، قومي', 'نیشتمانی',
      ['Bugün ulusal bayram.', 'bu-GÜN u-lu-SAL bay-RAM', 'اليوم عيد وطني.', 'ئەمڕۆ جەژنی نیشتمانییە.']),
    w('uluslararası', 'u-lus-la-ra-ra-SI', 'دولي', 'نێودەوڵەتی',
      ['Uluslararası bir şirkette çalışıyorum.', 'u-lus-la-ra-ra-SI BİR şir-ket-TE ça-lı-şı-YO-rum', 'أعمل في شركة دولية.', 'لە کۆمپانیایەکی نێودەوڵەتیدا کار دەکەم.']),
  ]),
];

const TIME_WORDS: VocabItem[] = [
  ...pack('time', 'a1', 'adjective', [
    {
      ...w('son', 'SON', 'الأخير؛ النهاية', 'کۆتایی، دوایین',
        ['Son sayfayı okumadım.', 'SON say-fa-YI o-KU-ma-dım', 'لم أقرأ الصفحة الأخيرة.', 'لاپەڕەی کۆتاییم نەخوێندەوە.']),
      opposite: ['ilk'],
      note: b('تُستعمل اسماً: «filmin sonu» نهاية الفيلم.', 'وەک ناو: «filmin sonu» کۆتایی فیلمەکە.'),
    },
    {
      ...w('ilk', 'İLK', 'الأوّل', 'یەکەم',
        ['Bu Türkiye’ye ilk gelişim.', 'BU tür-ki-YE-ye İLK ge-li-ŞİM', 'هذه أول مرة آتي فيها إلى تركيا.', 'ئەمە یەکەمجارە بێمە تورکیا.']),
      opposite: ['son'],
      note: b('الفرق عن «birinci»: «ilk» الأول زمنياً، و«birinci» الأول في الترتيب.', 'ilk یەکەم لە کاتدا؛ birinci لە ڕیزبەندیدا.'),
    },
  ]),
  ...pack('time', 'a2', 'adjective', [
    {
      ...w('günlük', 'gün-LÜK', 'يومي؛ دفتر يوميات', 'ڕۆژانە؛ یادداشتی ڕۆژانە',
        ['Günlük hayatta Türkçe konuşuyorum.', 'gün-LÜK ha-yat-TA TÜRK-çe ko-nu-şu-YO-rum', 'أتكلّم التركية في الحياة اليومية.', 'لە ژیانی ڕۆژانەدا تورکی قسە دەکەم.']),
      note: b('تُستعمل اسماً بمعنى «دفتر اليوميات»: «günlük tutmak» يكتب يومياته.', 'وەک ناو: «günlük tutmak» یادداشتی ڕۆژانە نووسین.'),
    },
    w('haftalık', 'haf-ta-LIK', 'أسبوعي', 'هەفتانە',
      ['Haftalık toplantı pazartesi günü.', 'haf-ta-LIK top-lan-TI pa-zar-te-Sİ gü-NÜ', 'الاجتماع الأسبوعي يوم الاثنين.', 'کۆبوونەوەی هەفتانە ڕۆژی دووشەممەیە.']),
    w('aylık', 'ay-LIK', 'شهري', 'مانگانە',
      ['Aylık kira ne kadar?', 'ay-LIK ki-RA NE ka-DAR', 'كم الإيجار الشهري؟', 'کرێی مانگانە چەندە؟']),
    {
      ...w('önceki', 'ön-ce-Kİ', 'السابق', 'پێشوو',
        ['Önceki işimde çok yoruluyordum.', 'ön-ce-Kİ i-şim-DE ÇOK yo-ru-lu-YOR-dum', 'كنت أتعب كثيراً في عملي السابق.', 'لە کارە پێشووەکەمدا زۆر ماندوو دەبووم.']),
      opposite: ['sonraki'],
    },
    {
      ...w('sonraki', 'son-ra-Kİ', 'التالي، اللاحق', 'داهاتوو',
        ['Sonraki otobüs on dakika sonra.', 'son-ra-Kİ o-to-BÜS ON da-ki-KA son-RA', 'الحافلة التالية بعد عشر دقائق.', 'پاسی داهاتوو دە خولەکی تر دێت.']),
      opposite: ['önceki'],
    },
  ]),
  ...pack('time', 'b1', 'adjective', [
    w('yıllık', 'yıl-LIK', 'سنوي', 'ساڵانە',
      ['Yıllık iznimi ağustosta kullanacağım.', 'yıl-LIK iz-ni-Mİ a-ğus-tos-TA kul-la-na-ca-ĞIM', 'سأستعمل إجازتي السنوية في أغسطس.', 'مۆڵەتی ساڵانەم لە ئابدا بەکاردەهێنم.']),
  ]),
];

export const LEX_B02_CORE: VocabItem[] = [...AUDIT_GAPS, ...LANGUAGES, ...EVALUATION, ...TIME_WORDS];
