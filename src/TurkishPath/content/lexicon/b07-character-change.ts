import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 07 — words for describing people (`vefalı`, `alıngan`,
 * `tutumlu`) and the verbs of change built from adjectives (`hızlanmak`,
 * `kısalmak`, `netleşmek`).
 *
 * The change verbs are dictionary headwords, not inflections: each has its
 * own entry in the Turkish dictionary and its own figurative uses. Most come
 * in genuine antonym pairs, which are linked both ways so they surface in the
 * opposites section.
 */

const CHARACTER: VocabItem[] = [
  ...pack('personality', 'a2', 'adjective', [
    {
      ...w('yalancı', 'ya-lan-CI', 'كذّاب', 'درۆزن',
        ['Ona inanma, çok yalancıdır.', 'o-NA i-NAN-ma ÇOK ya-lan-CI-dır', 'لا تصدّقه، إنه كذّاب جداً.', 'باوەڕی پێ مەکە، زۆر درۆزنە.']),
      note: b('مثل: «yalancının mumu yatsıya kadar yanar» حبل الكذب قصير.', 'پەند: «yalancının mumu yatsıya kadar yanar».'),
    },
  ]),
  ...pack('personality', 'b1', 'adjective', [
    w('şakacı', 'şa-ka-CI', 'مزّاح', 'گاڵتەچی',
      ['Yeni öğretmenimiz çok şakacı.', 'ye-Nİ öğ-ret-me-ni-MİZ ÇOK şa-ka-CI', 'معلّمنا الجديد مزّاح جداً.', 'مامۆستا نوێکەمان زۆر گاڵتەچییە.']),
    {
      ...w('iyimser', 'i-yim-SER', 'متفائل', 'گەشبین',
        ['Her şeye rağmen iyimser olmaya çalışıyorum.', 'HER şe-YE rağ-MEN i-yim-SER ol-ma-YA ça-lı-şı-YO-rum', 'أحاول أن أكون متفائلاً رغم كل شيء.', 'سەرەڕای هەموو شتێک هەوڵ دەدەم گەشبین بم.']),
      opposite: ['kötümser'],
    },
    {
      ...w('kötümser', 'kö-tüm-SER', 'متشائم', 'ڕەشبین',
        ['Geleceğe kötümser bakıyor.', 'ge-le-ce-ĞE kö-tüm-SER ba-kı-YOR', 'ينظر إلى المستقبل بتشاؤم.', 'بە ڕەشبینییەوە سەیری داهاتوو دەکات.']),
      opposite: ['iyimser'],
    },
    {
      ...w('saf', 'SAF', 'ساذج؛ نقيّ', 'ساویلکە؛ پاک',
        ['O kadar saf ki herkese inanıyor.', 'O ka-DAR SAF ki her-ke-SE i-na-nı-YOR', 'إنه ساذج لدرجة أنه يصدّق الجميع.', 'ئەوەندە ساویلکەیە باوەڕ بە هەموو کەس دەکات.']),
      note: b('معنى آخر: «نقيّ، خالص» — «saf altın» ذهب خالص.', 'واتای تر: پاک — «saf altın».'),
    },
    w('kurnaz', 'kur-NAZ', 'ماكر، داهية', 'فێڵباز',
      ['Tilki kurnaz bir hayvan olarak bilinir.', 'til-Kİ kur-NAZ BİR hay-VAN o-la-RAK bi-li-NİR', 'يُعرف الثعلب بأنه حيوان ماكر.', 'ڕێوی بە ئاژەڵێکی فێڵباز ناسراوە.']),
    {
      ...w('beceriksiz', 'be-ce-rik-SİZ', 'غير ماهر، أخرق', 'بێتوانا',
        ['Mutfakta biraz beceriksizim.', 'mut-fak-TA bi-RAZ be-ce-rik-si-ZİM', 'أنا غير ماهر قليلاً في المطبخ.', 'لە چێشتخانەدا کەمێک بێتوانام.']),
      opposite: ['becerikli'],
    },
  ]),
  ...reviewKurdish(pack('personality', 'b1', 'adjective', [
    w('sakar', 'sa-KAR', 'أخرق، كثير الإسقاط والكسر', 'دەستوپێ سست',
      ['Çok sakarım, geçen hafta üç tabak kırdım.', 'ÇOK sa-ka-RIM ge-ÇEN haf-TA ÜÇ ta-BAK kır-DIM', 'أنا أخرق جداً، كسرت ثلاثة صحون الأسبوع الماضي.', 'زۆر دەستوپێ سستم، هەفتەی ڕابردوو سێ قاپم شکاند.']),
  ]), 'descriptive Sorani rendering of "clumsy"'),
  ...pack('personality', 'b2', 'adjective', [
    w('girişken', 'gi-riş-KEN', 'مبادر، جريء اجتماعياً', 'دەستپێشخەر',
      ['Girişken biri olduğu için hemen arkadaş edindi.', 'gi-riş-KEN bi-Rİ ol-du-ğu i-ÇİN he-MEN ar-ka-DAŞ e-din-Dİ', 'كوّن صداقات فوراً لأنه شخص مبادر.', 'چونکە کەسێکی دەستپێشخەرە، زوو هاوڕێی پەیدا کرد.']),
    w('alıngan', 'a-lın-GAN', 'سريع الزعل', 'زوودڵگران',
      ['Şaka yaparken dikkat et, çok alıngandır.', 'şa-KA ya-par-KEN dik-KAT ET ÇOK a-lın-GAN-dır', 'انتبه حين تمزح، فهو سريع الزعل.', 'کاتی گاڵتە دەکەیت ئاگاداربە، زۆر زوودڵگرانە.']),
    w('fedakâr', 'fe-da-KÂR', 'مضحٍّ، مُؤثِر لغيره', 'خۆبەختکەر',
      ['Annem çok fedakâr bir kadındır.', 'an-NEM ÇOK fe-da-KÂR BİR ka-DIN-dır', 'أمي امرأة مضحّية جداً.', 'دایکم ئافرەتێکی زۆر خۆبەختکەرە.']),
    {
      ...w('vefalı', 've-fa-LI', 'وفيّ', 'وەفادار',
        ['Vefalı dostlar zor günde belli olur.', 've-fa-LI dost-LAR ZOR gün-DE bel-Lİ o-LUR', 'الأصدقاء الأوفياء يُعرفون في وقت الشدّة.', 'هاوڕێی وەفادار لە ڕۆژی تەنگانەدا دەردەکەوێت.']),
      opposite: ['vefasız'],
    },
    {
      ...w('vefasız', 've-fa-SIZ', 'غير وفيّ، ناكر للجميل', 'بێوەفا',
        ['Zengin olunca eski arkadaşlarını unuttu, çok vefasız.', 'zen-GİN o-lun-CA es-Kİ ar-ka-daş-la-rı-NI u-nut-TU ÇOK ve-fa-SIZ', 'نسي أصدقاءه القدامى حين اغتنى، إنه غير وفيّ أبداً.', 'کاتی دەوڵەمەند بوو هاوڕێ کۆنەکانی لەبیر کرد، زۆر بێوەفایە.']),
      opposite: ['vefalı'],
    },
    {
      ...w('tutumlu', 'tu-tum-LU', 'مقتصد', 'کەمخەرج',
        ['Tutumlu olursan ay sonunu rahat getirirsin.', 'tu-tum-LU o-lur-SAN AY so-nu-NU ra-HAT ge-ti-rir-SİN', 'إن كنت مقتصداً فستصل إلى آخر الشهر بارتياح.', 'ئەگەر کەمخەرج بیت، بە ئاسوودەیی دەگەیتە کۆتایی مانگ.']),
      opposite: ['savurgan'],
    },
    {
      ...w('savurgan', 'sa-vur-GAN', 'مسرف، مبذّر', 'دەستبڵاو',
        ['Maaşını hemen harcıyor, çok savurgan.', 'ma-a-şı-NI he-MEN har-cı-YOR ÇOK sa-vur-GAN', 'ينفق راتبه فوراً، إنه مسرف جداً.', 'مووچەکەی دەستبەجێ خەرج دەکات، زۆر دەستبڵاوە.']),
      opposite: ['tutumlu'],
    },
    w('somurtkan', 'so-murt-KAN', 'عابس', 'ڕووگرژ',
      ['Sabahları hep somurtkan olur.', 'sa-BAH-la-rı HEP so-murt-KAN o-LUR', 'يكون عابساً دائماً في الصباح.', 'بەیانیان هەمیشە ڕووگرژە.']),
    w('suskun', 'sus-KUN', 'صامت، قليل الكلام', 'کەمدوو',
      ['Haberi duyunca suskun kaldı.', 'ha-be-Rİ du-yun-CA sus-KUN kal-DI', 'بقي صامتاً حين سمع الخبر.', 'کاتی هەواڵەکەی بیست بێدەنگ مایەوە.']),
  ]),
];

const CHANGE: VocabItem[] = [
  ...pack('verbs', 'a2', 'verb', [
    {
      ...w('yaklaşmak', 'yak-laş-MAK', 'يقترب', 'نزیک بوونەوە',
        ['Sınavlar yaklaşıyor, çalışmaya başlamalıyım.', 'sı-nav-LAR yak-la-şı-YOR ça-lış-ma-YA baş-la-ma-LI-yım', 'الامتحانات تقترب، يجب أن أبدأ الدراسة.', 'تاقیکردنەوەکان نزیک دەبنەوە، دەبێت دەست بە خوێندن بکەم.']),
      opposite: ['uzaklaşmak'],
      note: b('ما يُقترب منه بحالة «-e / -a»: «şehre yaklaştık» اقتربنا من المدينة.', 'بە «-e / -a»: «şehre yaklaştık».'),
    },
  ]),
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('uzaklaşmak', 'u-zak-laş-MAK', 'يبتعد', 'دوور کەوتنەوە',
        ['Tartışmadan sonra birbirimizden uzaklaştık.', 'tar-tış-ma-DAN SON-ra bir-bi-ri-miz-DEN u-zak-laş-TIK', 'ابتعدنا عن بعضنا بعد الخلاف.', 'دوای مشتومڕەکە لە یەکتر دوور کەوتینەوە.']),
      opposite: ['yaklaşmak'],
    },
    {
      ...w('güçlenmek', 'güç-len-MEK', 'يقوى، يتعزّز', 'بەهێز بوون',
        ['Düzenli spor yapınca kaslarım güçlendi.', 'dü-zen-Lİ SPOR ya-pın-CA kas-la-RIM güç-len-Dİ', 'قويت عضلاتي حين مارست الرياضة بانتظام.', 'کاتی بە ڕێکوپێکی وەرزشم کرد ماسولکەکانم بەهێز بوون.']),
      opposite: ['zayıflamak'],
    },
    {
      ...w('hızlanmak', 'hız-lan-MAK', 'يتسارع', 'خێرا بوون',
        ['Tren tünelden çıkınca hızlandı.', 'TREN tü-nel-DEN çı-kın-CA hız-lan-DI', 'تسارع القطار بعد خروجه من النفق.', 'شەمەندەفەرەکە کاتی لە تونێلەکە دەرچوو خێرا بوو.']),
      opposite: ['yavaşlamak'],
    },
    {
      ...w('yavaşlamak', 'ya-vaş-la-MAK', 'يتباطأ، تخفّ سرعته', 'هێواش بوونەوە',
        ['Okul önünde araçlar yavaşlamalı.', 'o-KUL ö-nün-DE a-raç-LAR ya-vaş-la-ma-LI', 'يجب أن تخفّف المركبات سرعتها أمام المدرسة.', 'ئۆتۆمبێلەکان دەبێت لەبەردەم قوتابخانە هێواش ببنەوە.']),
      opposite: ['hızlanmak'],
    },
    {
      ...w('kötüleşmek', 'kö-tü-leş-MEK', 'يسوء، يتدهور', 'خراپتر بوون',
        ['Hastanın durumu gece kötüleşti.', 'has-ta-NIN du-ru-MU ge-CE kö-tü-leş-Tİ', 'تدهورت حالة المريض ليلاً.', 'دۆخی نەخۆشەکە شەو خراپتر بوو.']),
      opposite: ['iyileşmek'],
    },
    {
      ...w('kararmak', 'ka-rar-MAK', 'يُظلم؛ يسودّ', 'تاریک بوون',
        ['Kışın saat beşte ortalık kararıyor.', 'KI-şın sa-AT beş-TE or-ta-LIK ka-ra-rı-YOR', 'في الشتاء يحلّ الظلام عند الساعة الخامسة.', 'لە زستاندا کاتژمێر پێنج هەموو شوێنێک تاریک دەبێت.']),
      opposite: ['aydınlanmak'],
      note: b('مجازياً: «gözlerim karardı» اسودّت الدنيا في عينيّ.', 'مەجازی: «gözlerim karardı».'),
    },
    {
      ...w('yumuşamak', 'yu-mu-şa-MAK', 'يلين؛ يعتدل', 'نەرم بوون',
        ['Tereyağı oda sıcaklığında yumuşar.', 'te-re-ya-ĞI o-DA sı-cak-lı-ğın-DA yu-mu-ŞAR', 'تلين الزبدة في درجة حرارة الغرفة.', 'کەرە لە پلەی گەرمی ژووردا نەرم دەبێت.']),
      opposite: ['sertleşmek'],
      note: b('يُقال للطقس والعلاقات أيضاً: «havalar yumuşadı» اعتدل الطقس.', 'بۆ کەش و پەیوەندیش: «havalar yumuşadı».'),
    },
    {
      ...w('uzamak', 'u-za-MAK', 'يطول', 'درێژ بوون',
        ['Saçların çok uzamış.', 'saç-la-RIN ÇOK u-za-MIŞ', 'طال شعرك كثيراً.', 'قژت زۆر درێژ بووە.']),
      opposite: ['kısalmak'],
    },
    {
      ...w('kısalmak', 'kı-sal-MAK', 'يقصر', 'کورت بوونەوە',
        ['Sonbaharda günler kısalır.', 'son-ba-har-DA gün-LER kı-sa-LIR', 'تقصر الأيام في الخريف.', 'لە پاییزدا ڕۆژەکان کورت دەبنەوە.']),
      opposite: ['uzamak'],
    },
    {
      ...w('yaşlanmak', 'yaş-lan-MAK', 'يشيخ، يتقدّم في السن', 'پیر بوون',
        ['Herkes yaşlanır ama herkes olgunlaşmaz.', 'her-KES yaş-la-NIR A-ma her-KES ol-gun-LAŞ-maz', 'الجميع يشيخون لكن ليس الجميع ينضجون.', 'هەموو کەس پیر دەبێت بەڵام هەموو کەس پێ ناگات.']),
      opposite: ['gençleşmek'],
    },
  ]),
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('daraltmak', 'da-ralt-MAK', 'يضيّق؛ يحصر', 'تەسک کردنەوە',
        ['Pantolonun belini biraz daralttım.', 'pan-to-lo-NUN be-li-Nİ bi-RAZ da-ralt-TIM', 'ضيّقت خصر البنطال قليلاً.', 'کەمەری پانتۆڵەکەم کەمێک تەسک کردەوە.']),
      opposite: ['genişletmek'],
      note: b('مجازياً: «konuyu daraltmak» يحصر الموضوع.', 'مەجازی: «konuyu daraltmak».'),
    },
    {
      ...w('aydınlanmak', 'ay-dın-lan-MAK', 'يُضاء؛ يتّضح', 'ڕووناک بوونەوە',
        ['Güneş doğunca oda aydınlandı.', 'gü-NEŞ do-ğun-CA o-DA ay-dın-lan-DI', 'أضاءت الغرفة حين أشرقت الشمس.', 'کاتی خۆر هەڵهات ژوورەکە ڕووناک بووەوە.']),
      opposite: ['kararmak'],
      note: b('مجازياً: «يتكشّف» — «olay aydınlandı» تكشّفت ملابسات الحادثة.', 'مەجازی: ئاشکرا بوون — «olay aydınlandı».'),
    },
    {
      ...w('sertleşmek', 'sert-leş-MEK', 'يتصلّب؛ يحتدّ', 'ڕەق بوون؛ توند بوون',
        ['Tartışma giderek sertleşti.', 'tar-tış-MA gi-de-REK sert-leş-Tİ', 'احتدّ النقاش تدريجياً.', 'مشتومڕەکە وردە وردە توندتر بوو.']),
      opposite: ['yumuşamak'],
    },
    {
      ...w('kalınlaşmak', 'ka-lın-laş-MAK', 'يغلظ، يثخن', 'ئەستوور بوون',
        ['Ergenlikte erkeklerin sesi kalınlaşır.', 'er-gen-lik-TE er-kek-le-RİN se-Sİ ka-lın-la-ŞIR', 'يغلظ صوت الفتيان في سنّ البلوغ.', 'لە تەمەنی هەرزەکاریدا دەنگی کوڕان ئەستوور دەبێت.']),
      opposite: ['incelmek'],
    },
    {
      ...w('incelmek', 'in-cel-MEK', 'يرقّ؛ ينحف', 'تەنک بوون',
        ['Buz incelmiş, üstünde yürümeyin.', 'BUZ in-cel-MİŞ üs-tün-DE yü-RÜ-me-yin', 'رقّ الجليد، لا تمشوا عليه.', 'سەهۆڵەکە تەنک بووە، بەسەریدا مەڕۆن.']),
      opposite: ['kalınlaşmak'],
      note: b('يُقال للجسم أيضاً بمعنى «ينحف».', 'بۆ لەشیش: لاواز بوون.'),
    },
    {
      ...w('gençleşmek', 'genç-leş-MEK', 'يستعيد شبابه', 'گەنج بوونەوە',
        ['Tatilden sonra gençleşmiş gibisin.', 'ta-til-DEN SON-ra genç-leş-MİŞ gi-Bİ-sin', 'تبدو كأنك عدت شاباً بعد الإجازة.', 'دوای پشووەکە وەک ئەوە وایە گەنج بوویتەوە.']),
      opposite: ['yaşlanmak'],
    },
    {
      ...w('zenginleşmek', 'zen-gin-leş-MEK', 'يغتني، يثرى', 'دەوڵەمەند بوون',
        ['Şehir turizm sayesinde zenginleşti.', 'şe-HİR tu-RİZM sa-ye-sin-DE zen-gin-leş-Tİ', 'اغتنت المدينة بفضل السياحة.', 'شارەکە بەهۆی گەشتیارییەوە دەوڵەمەند بوو.']),
      opposite: ['fakirleşmek'],
      note: b('مجازياً: «kelime hazinesi zenginleşti» اغتنت حصيلته اللغوية.', 'مەجازی: «kelime hazinesi zenginleşti».'),
    },
    {
      ...w('fakirleşmek', 'fa-kir-leş-MEK', 'يفتقر', 'هەژار بوون',
        ['Kriz yüzünden birçok aile fakirleşti.', 'KRİZ yü-zün-DEN bir-ÇOK a-i-LE fa-kir-leş-Tİ', 'افتقرت عائلات كثيرة بسبب الأزمة.', 'بەهۆی قەیرانەکەوە زۆر خێزان هەژار بوون.']),
      opposite: ['zenginleşmek'],
    },
    {
      ...w('kolaylaşmak', 'ko-lay-laş-MAK', 'يسهل', 'ئاسان بوون',
        ['Pratik yaptıkça Türkçe kolaylaşıyor.', 'pra-TİK yap-tık-ÇA TÜRK-çe ko-lay-la-şı-YOR', 'تصبح التركية أسهل كلما تمرّنت.', 'تا زیاتر ڕاهێنان بکەیت تورکی ئاسانتر دەبێت.']),
      opposite: ['zorlaşmak'],
    },
    {
      ...w('zorlaşmak', 'zor-laş-MAK', 'يصعب', 'قورس بوون',
        ['Yaş ilerledikçe dil öğrenmek zorlaşır mı?', 'YAŞ i-ler-le-dik-ÇE DİL öğ-ren-MEK zor-la-ŞIR mı', 'هل يصعب تعلّم اللغة مع التقدّم في السن؟', 'ئایا فێربوونی زمان لەگەڵ زیادبوونی تەمەن قورستر دەبێت؟']),
      opposite: ['kolaylaşmak'],
    },
    w('netleşmek', 'net-leş-MEK', 'يتّضح', 'ڕوون بوونەوە',
      ['Toplantıdan sonra plan netleşti.', 'top-lan-tı-DAN SON-ra PLAN net-leş-Tİ', 'اتّضحت الخطة بعد الاجتماع.', 'دوای کۆبوونەوەکە پلانەکە ڕوون بووەوە.']),
  ]),
];

export const LEX_B07_CHARACTER_CHANGE: VocabItem[] = [...CHARACTER, ...CHANGE];
