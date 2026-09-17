import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 05 — how things move, how people speak to each other, what
 * food and surfaces feel like, and the adverbs of frequency and chance that
 * a learner needs to tell a story (`aniden`, `tesadüfen`, `ara sıra`).
 *
 * `önceden` and `sonradan` are built from `önce` / `sonra` + `-den`, but the
 * dictionary lists them as adverbs in their own right with their own meaning
 * ("in advance", "later on"), so they are taught as words, not as forms.
 */

const MOVEMENT: VocabItem[] = [
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('fırlatmak', 'fır-lat-MAK', 'يرمي بقوّة، يقذف', 'فڕێدان',
        ['Çocuk taşı denize fırlattı.', 'ço-CUK ta-ŞI de-ni-ZE fır-lat-TI', 'رمى الولد الحجر في البحر.', 'منداڵەکە بەردەکەی فڕێدایە ناو دەریاکە.']),
      note: b('يُقال أيضاً لإطلاق الصواريخ والأقمار الصناعية: «uydu fırlatmak».', 'بۆ هەڵدانی مووشەک و مانگی دەستکردیش.'),
    },
    {
      ...w('sıkmak', 'sık-MAK', 'يعصر، يضغط', 'گوشین',
        ['Salataya yarım limon sık.', 'sa-la-ta-YA ya-RIM li-MON SIK', 'اعصر نصف ليمونة على السلطة.', 'نیو لیمۆ بگوشە بەسەر زەڵاتەکەدا.']),
      note: b('معنى مجازي: «يُضجر» — «canımı sıkıyor» يضايقني، ومنه «sıkılmak».', 'واتای مەجازی: بێزارکردن — «canımı sıkıyor».'),
    },
  ]),
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('sürüklemek', 'sü-rük-le-MEK', 'يجرّ على الأرض', 'ڕاکێشان',
        ['Ağır çuvalı yerde sürükledi.', 'a-ĞIR çu-va-LI yer-DE sü-rük-le-Dİ', 'جرّ الكيس الثقيل على الأرض.', 'گوونییە قورسەکەی بە زەویدا ڕاکێشا.']),
      note: b('مجازياً: «ülkeyi krize sürükledi» جرّ البلاد إلى أزمة.', 'مەجازی: «ülkeyi krize sürükledi».'),
    },
    w('sürünmek', 'sü-rün-MEK', 'يزحف، يحبو', 'خشکەکردن',
      ['Bebek artık sürünmeye başladı.', 'be-BEK AR-tık sü-rün-me-YE baş-la-DI', 'بدأ الطفل يحبو الآن.', 'منداڵەکە ئێستا دەستی بە خشکەکردن کرد.']),
    {
      ...w('devrilmek', 'dev-ril-MEK', 'ينقلب، يسقط', 'وەرگەڕان',
        ['Fırtınada koca ağaç devrildi.', 'fır-tı-na-DA ko-CA a-ĞAÇ dev-ril-Dİ', 'سقطت الشجرة الكبيرة في العاصفة.', 'لە ڕەشەباکەدا دارە گەورەکە کەوت.']),
      note: b('يُقال للحكومة أيضاً: «hükümet devrildi» سقطت الحكومة.', '«hükümet devrildi» = حکومەت ڕووخا.'),
    },
    w('yuvarlanmak', 'yu-var-lan-MAK', 'يتدحرج', 'گلۆر بوونەوە',
      ['Top merdivenden aşağı yuvarlandı.', 'TOP mer-di-ven-DEN a-ŞA-ğı yu-var-lan-DI', 'تدحرجت الكرة على الدرج نزولاً.', 'تۆپەکە بە پلیکانەکاندا گلۆر بووەوە خوارەوە.']),
  ]),
  ...reviewKurdish(pack('verbs', 'b2', 'verb', [
    w('çömelmek', 'çö-mel-MEK', 'يقرفص', 'لەسەر پێ دانیشتن',
      ['Çocukla konuşmak için yanına çömeldi.', 'ço-cuk-LA ko-nuş-MAK i-ÇİN ya-nı-NA çö-mel-Dİ', 'قرفص بجانب الطفل ليكلّمه.', 'لەسەر پێ لە تەنیشت منداڵەکە دانیشت بۆ ئەوەی قسەی لەگەڵ بکات.']),
  ]), 'no settled single Sorani verb for "squat"; descriptive rendering'),
];

const SPEECH: VocabItem[] = [
  ...pack('verbs', 'b1', 'verb', [
    w('fısıldamak', 'fı-sıl-da-MAK', 'يهمس', 'چرپاندن',
      ['Kulağıma bir şey fısıldadı.', 'ku-la-ğı-MA BİR ŞEY fı-sıl-da-DI', 'همس في أذني بشيء.', 'شتێکی بە گوێمدا چرپاند.']),
    w('övmek', 'öv-MEK', 'يمدح', 'ستایشکردن',
      ['Öğretmen herkesin önünde beni övdü.', 'öğ-ret-MEN her-ke-SİN ö-nün-DE be-Nİ öv-DÜ', 'مدحني المعلّم أمام الجميع.', 'مامۆستاکە لەبەردەم هەمووان ستایشی کردم.']),
    {
      ...w('kandırmak', 'kan-dır-MAK', 'يخدع', 'فریودان',
        ['Bu reklamlarla insanları kandırıyorlar.', 'BU rek-lam-lar-LA in-san-la-RI kan-dı-rı-YOR-lar', 'يخدعون الناس بهذه الإعلانات.', 'بەم ڕیکلامانە خەڵک فریو دەدەن.']),
      note: b('«kandırmak» يخدع بالحيلة؛ «aldatmak» أثقل، ويعني أيضاً خيانة الشريك.', '«aldatmak» قورسترە و خیانەتی هاوسەریش دەگرێتەوە.'),
    },
    w('yalvarmak', 'yal-var-MAK', 'يتوسّل', 'پاڕانەوە',
      ['Gitmemesi için ona yalvardım.', 'GİT-me-me-si i-ÇİN o-NA yal-var-DIM', 'توسّلت إليه ألّا يذهب.', 'لێی پاڕامەوە کە نەڕوات.']),
  ]),
  ...pack('verbs', 'b2', 'verb', [
    w('mırıldanmak', 'mı-rıl-dan-MAK', 'يتمتم؛ يدندن', 'ورتەکردن',
      ['Yemek yaparken şarkı mırıldanıyordu.', 'ye-MEK ya-par-KEN şar-KI mı-rıl-da-nı-YOR-du', 'كانت تدندن أغنية وهي تطبخ.', 'کاتی چێشتی لێدەنا بە ورتە گۆرانیی دەگوت.']),
    {
      ...w('övünmek', 'ö-vün-MEK', 'يتباهى، يفتخر', 'خۆهەڵکێشان',
        ['Sürekli başarılarıyla övünüyor.', 'sü-rek-Lİ ba-şa-rı-la-rıy-LA ö-vü-nü-YOR', 'يتباهى بإنجازاته باستمرار.', 'بەردەوام شانازی بە سەرکەوتنەکانییەوە دەکات.']),
      note: b('ما يُتباهى به بحالة «-le»: «oğluyla övünüyor» يفتخر بابنه.', 'بە «-le»: «oğluyla övünüyor».'),
    },
    w('azarlamak', 'a-zar-la-MAK', 'يوبّخ', 'سەرزەنشتکردن',
      ['Geç kaldığım için patronum beni azarladı.', 'GEÇ kal-dı-ğım i-ÇİN pat-ro-NUM be-Nİ a-zar-la-DI', 'وبّخني مديري لأنني تأخّرت.', 'بەڕێوەبەرەکەم سەرزەنشتی کردم چونکە دواکەوتم.']),
    w('aldatmak', 'al-dat-MAK', 'يخدع؛ يخون (الشريك)', 'فریودان؛ خیانەتکردن',
      ['Bizi aldattığını çok geç anladık.', 'bi-Zİ al-dat-tı-ğı-NI ÇOK GEÇ an-la-DIK', 'فهمنا متأخّرين جداً أنه خدعنا.', 'زۆر درەنگ تێگەیشتین کە فریوی داوین.']),
    w('teselli etmek', 'te-sel-Lİ et-mek', 'يواسي', 'دڵدانەوە',
      ['Arkadaşını teselli etmeye çalıştı.', 'ar-ka-da-şı-NI te-sel-Lİ et-me-YE ça-lış-TI', 'حاول أن يواسي صديقه.', 'هەوڵی دا هاوڕێکەی دڵ بداتەوە.']),
  ]),
  ...reviewKurdish(pack('verbs', 'b2', 'verb', [
    w('kekelemek', 'ke-ke-le-MEK', 'يتلعثم، يتأتئ', 'زمان گیران',
      ['Heyecandan kekelemeye başladı.', 'he-ye-can-DAN ke-ke-le-me-YE baş-la-DI', 'بدأ يتلعثم من شدّة الانفعال.', 'لە دڵەڕاوکێدا زمانی گیرا.']),
  ]), 'descriptive Sorani rendering of "stutter"'),
  ...pack('emotions', 'b1', 'verb', [
    {
      ...w('bıkmak', 'bık-MAK', 'يملّ، يضجر', 'وەڕس بوون',
        ['Her gün aynı yemeği yemekten bıktım.', 'HER GÜN ay-NI ye-me-Ğİ ye-mek-TEN bık-TIM', 'مللتُ من أكل الطعام نفسه كل يوم.', 'وەڕس بووم لە خواردنی هەمان خواردن هەموو ڕۆژێک.']),
      note: b('ما يُملّ منه بحالة «-den»: «senden bıktım» مللتُ منك.', 'بە «-den»: «senden bıktım».'),
    },
  ]),
];

const SENSES: VocabItem[] = [
  ...pack('adjectives', 'a2', 'adjective', [
    {
      ...w('pis', 'PİS', 'وسخ، قذر', 'پیس',
        ['Ellerin çok pis, git yıka.', 'el-le-RİN ÇOK PİS GİT yı-KA', 'يداك متّسختان جداً، اذهب واغسلهما.', 'دەستەکانت زۆر پیسن، بڕۆ بیانشۆ.']),
      note: b('أقوى من «kirli»، ويُستعمل مجازياً: «pis bir iş» عمل قذر.', 'بەهێزترە لە «kirli».'),
    },
  ]),
  ...pack('adjectives', 'b1', 'adjective', [
    w('kaygan', 'kay-GAN', 'زلق', 'خلیسک',
      ['Dikkat et, yer kaygan.', 'dik-KAT ET YER kay-GAN', 'انتبه، الأرض زلقة.', 'ئاگاداربە، زەوییەکە خلیسکە.']),
    w('yapışkan', 'ya-pış-KAN', 'لزج، دبق', 'لینج',
      ['Masa reçelden yapışkan olmuş.', 'ma-SA re-çel-DEN ya-pış-KAN ol-MUŞ', 'صارت الطاولة لزجة من المربّى.', 'مێزەکە لە مرەباکە لینج بووە.']),
    {
      ...w('soluk', 'so-LUK', 'شاحب؛ باهت', 'ڕەنگپەڕیو',
        ['Bugün yüzün çok soluk, iyi misin?', 'bu-GÜN yü-ZÜN ÇOK so-LUK i-Yİ mi-sin', 'وجهك شاحب جداً اليوم، هل أنت بخير؟', 'ئەمڕۆ ڕەنگت زۆر پەڕیوە، باشیت؟']),
      note: b('يأتي اسماً بمعنى «نَفَس»: «soluk almak» يتنفّس.', 'وەک ناو: هەناسە — «soluk almak».'),
    },
    {
      ...w('kokulu', 'ko-ku-LU', 'ذو رائحة، معطّر', 'بۆندار',
        ['Odaya kokulu mumlar koydum.', 'o-da-YA ko-ku-LU mum-LAR koy-DUM', 'وضعت شموعاً معطّرة في الغرفة.', 'چەند مۆمێکی بۆنخۆشم لە ژوورەکەدا دانا.']),
      opposite: ['kokusuz'],
    },
    {
      ...w('kokusuz', 'ko-ku-SUZ', 'بلا رائحة', 'بێبۆن',
        ['Kokusuz bir deterjan arıyorum.', 'ko-ku-SUZ BİR de-ter-JAN a-rı-YO-rum', 'أبحث عن منظّف بلا رائحة.', 'بەدوای پاککەرەوەیەکی بێبۆندا دەگەڕێم.']),
      opposite: ['kokulu'],
    },
    w('lekeli', 'le-ke-Lİ', 'مبقّع', 'پەڵەدار',
      ['Lekeli gömleği yıkamaya at.', 'le-ke-Lİ göm-le-Ğİ yı-ka-ma-YA AT', 'ضع القميص المبقّع في الغسيل.', 'کراسە پەڵەدارەکە بخە ناو جلی شوشتن.']),
    w('buruşuk', 'bu-ru-ŞUK', 'مجعّد', 'چرچ',
      ['Pantolonun buruşuk, ütülemen lazım.', 'pan-to-lo-NUN bu-ru-ŞUK ü-tü-le-MEN la-ZIM', 'بنطالك مجعّد، يجب أن تكويه.', 'پانتۆڵەکەت چرچە، پێویستە ئوتوی بکەیت.']),
  ]),
  ...pack('adjectives', 'b2', 'adjective', [
    {
      ...w('pürüzlü', 'pü-rüz-LÜ', 'خشن، غير أملس', 'زبر',
        ['Duvarın yüzeyi pürüzlü.', 'du-va-RIN yü-ze-Yİ pü-rüz-LÜ', 'سطح الجدار خشن.', 'ڕووی دیوارەکە زبرە.']),
      opposite: ['pürüzsüz'],
    },
  ]),
  ...pack('food', 'a2', 'adjective', [
    w('baharatlı', 'ba-ha-rat-LI', 'متبّل، كثير البهارات', 'بەهاراتدار',
      ['Baharatlı yemekleri sever misin?', 'ba-ha-rat-LI ye-mek-le-Rİ se-VER mi-sin', 'هل تحبّ الأطعمة المتبّلة؟', 'حەزت لە خواردنی بەهاراتدارە؟']),
    {
      ...w('yağlı', 'yağ-LI', 'دهني، دسم', 'چەور',
        ['Doktor yağlı yiyeceklerden uzak durmamı söyledi.', 'dok-TOR yağ-LI yi-ye-cek-ler-DEN u-ZAK dur-ma-MI söy-le-Dİ', 'قال لي الطبيب أن أبتعد عن الأطعمة الدسمة.', 'دکتۆرەکە پێی گوتم خۆم لە خواردنی چەور دوور بخەمەوە.']),
      note: b('«yağlı saç» شعر دهني.', '«yağlı saç» = قژی چەور.'),
    },
    {
      ...w('sulu', 'su-LU', 'كثير العصارة؛ مائي', 'ئاودار',
        ['Bu şeftaliler çok sulu.', 'BU şef-ta-li-LER ÇOK su-LU', 'هذا الدرّاق كثير العصارة.', 'ئەم قۆخانە زۆر ئاودارن.']),
      note: b('يُقال للطبخة ذات المرق: «sulu yemek».', '«sulu yemek» = خواردنی ئاوەدار.'),
    },
  ]),
  ...reviewKurdish(pack('food', 'b1', 'adjective', [
    {
      ...w('çıtır', 'çı-TIR', 'مقرمش', 'قرچ',
        ['Çıtır patates kızartması isterim.', 'çı-TIR pa-ta-TES kı-zart-ma-SI is-te-RİM', 'أريد بطاطس مقليّة مقرمشة.', 'پەتاتەی سوورکراوەی قرچم دەوێت.']),
      note: b('يتكرّر للتوكيد: «çıtır çıtır» مقرمش جداً.', '«çıtır çıtır» = زۆر قرچ.'),
    },
  ]), 'Sorani for "crispy" varies by region'),
  ...pack('food', 'b2', 'adjective', [
    {
      ...w('yavan', 'ya-VAN', 'ماسخ، بلا طعم', 'بێتام',
        ['Tuzsuz çorba biraz yavan olmuş.', 'tuz-SUZ çor-BA bi-RAZ ya-VAN ol-MUŞ', 'صار الحساء بلا ملح ماسخاً قليلاً.', 'شۆربا بێخوێکە کەمێک بێتامە.']),
      note: b('ويُقال للكلام الباهت: «yavan bir espri» نكتة باهتة.', 'بۆ قسەی بێتامیش: «yavan bir espri».'),
    },
  ]),
  ...pack('colors', 'a2', 'adjective', [
    {
      ...w('koyu', 'ko-YU', 'داكن؛ كثيف (للسائل)', 'تۆخ',
        ['Koyu mavi bir ceket aldım.', 'ko-YU ma-Vİ BİR ce-KET al-DIM', 'اشتريت سترة زرقاء داكنة.', 'چاکەتێکی شینی تۆخم کڕی.']),
      note: b('يُقال للسائل الكثيف: «koyu çay» شاي ثقيل. وعكسه في اللون «açık»: «açık mavi».', 'بۆ شلەی خەستیش: «koyu çay». پێچەوانەکەی لە ڕەنگدا «açık»ە.'),
    },
  ]),
];

const ADVERBS: VocabItem[] = [
  ...pack('function', 'a2', 'adverb', [
    w('sık sık', 'SIK sık', 'كثيراً، مراراً', 'زۆرجار',
      ['Anneannemi sık sık ziyaret ederim.', 'an-ne-an-ne-Mİ SIK sık zi-ya-RET e-de-RİM', 'أزور جدّتي كثيراً.', 'زۆرجار سەردانی داپیرەم دەکەم.']),
    w('ara sıra', 'A-ra sı-ra', 'من حين لآخر', 'جار جار',
      ['Ara sıra sinemaya gideriz.', 'A-ra sı-ra si-ne-ma-YA gi-de-RİZ', 'نذهب إلى السينما من حين لآخر.', 'جار جار دەچینە سینەما.']),
    w('neyse ki', 'NEY-se ki', 'لحسن الحظّ', 'خۆشبەختانە',
      ['Yağmur başladı ama neyse ki şemsiyem vardı.', 'yağ-MUR baş-la-DI A-ma NEY-se ki şem-si-YEM var-DI', 'بدأ المطر، لكن لحسن الحظ كانت معي مظلّتي.', 'باران دەستی پێکرد، بەڵام خۆشبەختانە چەترەکەم پێبوو.']),
  ]),
  ...pack('function', 'b1', 'adverb', [
    w('aniden', 'A-ni-den', 'فجأةً', 'لەناکاو',
      ['Işıklar aniden söndü.', 'ı-şık-LAR A-ni-den sön-DÜ', 'انطفأت الأضواء فجأة.', 'گڵۆپەکان لەناکاو کوژانەوە.']),
    w('birdenbire', 'bir-DEN-bi-re', 'على حين غرّة', 'لەپڕ',
      ['Birdenbire hava karardı.', 'bir-DEN-bi-re ha-VA ka-rar-DI', 'فجأةً أظلمت السماء.', 'لەپڕ ئاسمان تاریک بوو.']),
    w('tesadüfen', 'te-SA-dü-fen', 'صدفةً', 'بە ڕێکەوت',
      ['Eski bir arkadaşımla tesadüfen karşılaştım.', 'es-Kİ BİR ar-ka-da-şım-LA te-SA-dü-fen kar-şı-laş-TIM', 'التقيت صدفةً بصديق قديم.', 'بە ڕێکەوت تووشی هاوڕێیەکی کۆنم بووم.']),
    {
      ...w('nihayet', 'ni-HA-yet', 'أخيراً', 'لە کۆتاییدا',
        ['Nihayet tatile çıktık.', 'ni-HA-yet ta-ti-LE çık-TIK', 'أخيراً خرجنا في إجازة.', 'لە کۆتاییدا چووینە پشوو.']),
      note: b('أرسمى من «sonunda»، ويكثر في الكتابة.', 'فەرمیترە لە «sonunda».'),
    },
    {
      ...w('önceden', 'ÖN-ce-den', 'مسبقاً', 'پێشوەختە',
        ['Toplantıya katılacaksanız önceden bildirin.', 'top-lan-tı-YA ka-tı-la-cak-sa-NIZ ÖN-ce-den bil-Dİ-rin', 'إن كنتم ستحضرون الاجتماع فأبلغونا مسبقاً.', 'ئەگەر بەشداری کۆبوونەوەکە دەکەن، پێشوەختە ئاگادارمان بکەنەوە.']),
      note: b('أصله «önce» + «-den»، لكنه صار ظرفاً مستقلاً بمعنى «مسبقاً».', 'لە «önce»وە هاتووە بەڵام بووەتە ئاوەڵکارێکی سەربەخۆ.'),
    },
    {
      ...w('sonradan', 'SON-ra-dan', 'لاحقاً، فيما بعد', 'دواتر',
        ['Bu kuralı sonradan eklediler.', 'BU ku-ra-LI SON-ra-dan ek-le-di-LER', 'أضافوا هذه القاعدة لاحقاً.', 'ئەم ڕێسایەیان دواتر زیاد کرد.']),
      note: b('يحمل معنى «لم يكن في الأصل»: «sonradan öğrendim» عرفت ذلك لاحقاً.', '«sonradan öğrendim» = دواتر زانیم.'),
    },
  ]),
  ...pack('function', 'b2', 'adverb', [
    {
      ...w('derhal', 'DER-hal', 'فوراً، على الفور', 'دەستبەجێ',
        ['Binayı derhal boşaltın!', 'bi-na-YI DER-hal bo-ŞAL-tın', 'أخلوا المبنى فوراً!', 'دەستبەجێ باڵەخانەکە چۆڵ بکەن!']),
      note: b('رسمي، في الأوامر والإعلانات؛ وفي الكلام اليومي «hemen».', 'فەرمییە؛ لە قسەی ڕۆژانەدا «hemen».'),
    },
    w('kısmen', 'KIS-men', 'جزئياً', 'تا ڕادەیەک',
      ['Söylediklerine kısmen katılıyorum.', 'söy-le-dik-le-ri-NE KIS-men ka-tı-lı-YO-rum', 'أتّفق جزئياً مع ما قلته.', 'تا ڕادەیەک لەگەڵ قسەکانت هاوڕام.']),
    w('bizzat', 'BİZ-zat', 'بنفسه، شخصياً', 'بە خۆی',
      ['Müdür bizzat bizimle ilgilendi.', 'mü-DÜR BİZ-zat bi-zim-LE il-gi-len-Dİ', 'اهتمّ بنا المدير بنفسه.', 'بەڕێوەبەرەکە بە خۆی ئاگای لێمان بوو.']),
  ]),
];

export const LEX_B05_ACTION_SENSES: VocabItem[] = [...MOVEMENT, ...SPEECH, ...SENSES, ...ADVERBS];
