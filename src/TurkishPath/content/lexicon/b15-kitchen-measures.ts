import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 15 — how Turkish food is actually made (`kavurmak`,
 * `közlemek`, `demlemek`, `mayalamak`, `buğulama`) and the words for how
 * much of it there is: units (`gram`, `litre`, `düzine`), portions
 * (`lokma`, `yudum`, `tutam`, `damla`) and bundles (`demet`, `deste`,
 * `torba`).
 */

const COOKING: VocabItem[] = [
  ...pack('food', 'a2', 'noun', [
    {
      ...w('ızgara', 'IZ-ga-ra', 'شواية؛ مشويّ', 'مەنقەڵ؛ برژاو',
        ['Akşam yemeğinde ızgara köfte yedik.', 'ak-ŞAM ye-me-ğin-DE IZ-ga-ra köf-TE ye-DİK', 'تناولنا كفتة مشوية على العشاء.', 'لە نانی ئێوارەدا کفتەی برژاومان خوارد.']),
      note: b('اسم الشواية نفسها، ويأتي صفةً: «ızgara balık» سمك مشوي.', 'مەنقەڵەکە خۆی؛ وەک ئاوەڵناویش: «ızgara balık».'),
    },
  ]),
  ...pack('food', 'a2', 'verb', [
    {
      ...w('pişmek', 'piş-MEK', 'ينضج، يُطهى', 'لێنران',
        ['Pilav on beş dakikada pişer.', 'pi-LAV ON BEŞ da-ki-ka-DA pi-ŞER', 'ينضج الأرز في خمس عشرة دقيقة.', 'برنج لە پازدە خولەکدا لێدەنرێت.']),
      note: b('لازم؛ والمتعدّي «pişirmek» يطبخ.', 'تێنەپەڕە؛ تێپەڕەکەی «pişirmek»ە.'),
    },
  ]),
  ...pack('food', 'b1', 'verb', [
    w('fırınlamak', 'fı-rın-la-MAK', 'يخبز في الفرن', 'لە فڕندا برژاندن',
      ['Tavuğu sebzelerle birlikte fırınladım.', 'ta-vu-ĞU seb-ze-ler-LE bir-lik-TE fı-rın-la-DIM', 'خبزت الدجاج مع الخضار في الفرن.', 'مریشکەکەم لەگەڵ سەوزەکان لە فڕندا برژاند.']),
    {
      ...w('kavurmak', 'ka-vur-MAK', 'يحمّر، يقلي بالتحريك', 'سوورکردنەوە',
        ['Soğanları tereyağında hafifçe kavur.', 'so-ğan-la-RI te-re-ya-ğın-DA ha-FİF-çe ka-VUR', 'حمّر البصل قليلاً بالزبدة.', 'پیازەکان بە کەرە کەمێک سوور بکەرەوە.']),
      note: b('ومنه «kavurma» لحم محمّر محفوظ؛ و«kavrulmuş fındık» بندق محمّص.', '«kavurma» = گۆشتی سوورکراو.'),
    },
    w('yoğurmak', 'yo-ğur-MAK', 'يعجن', 'شێلان',
      ['Hamuru on dakika yoğurun.', 'ha-mu-RU ON da-ki-KA yo-ĞU-run', 'اعجنوا العجين عشر دقائق.', 'هەویرەکە دە خولەک بشێلن.']),
    w('çırpmak', 'çırp-MAK', 'يخفق', 'تێکدان',
      ['Yumurtaları sütle çırp.', 'yu-mur-ta-la-RI süt-LE ÇIRP', 'اخفق البيض مع الحليب.', 'هێلکەکان لەگەڵ شیرەکە تێکبدە.']),
  ]),
  ...pack('drinks', 'b1', 'verb', [
    {
      ...w('demlemek', 'dem-le-MEK', 'ينقع الشاي ليختمر', 'دەمکردن',
        ['Çayı demledim, on dakika sonra içebiliriz.', 'ça-YI dem-le-DİM ON da-ki-KA SON-ra i-çe-bi-li-RİZ', 'نقعت الشاي، يمكننا شربه بعد عشر دقائق.', 'چاکەم دەم کرد، دوای دە خولەک دەتوانین بیخۆینەوە.']),
      note: b('يُحضَّر الشاي التركي في إبريقين: «demlik» للشاي المركّز فوق إبريق الماء المغلي.', '«demlik» = قۆرییەکەی سەرەوە.'),
    },
  ]),
  ...pack('food', 'b2', 'noun', [
    {
      ...w('buğulama', 'bu-ğu-la-MA', 'طهو بالبخار', 'کوڵاندن بە هەڵم',
        ['Bu restoranın balık buğulaması çok meşhur.', 'BU res-to-ra-NIN ba-LIK bu-ğu-la-ma-SI ÇOK meş-HUR', 'السمك المطهو بالبخار في هذا المطعم مشهور جداً.', 'ماسیی بە هەڵم کوڵاوی ئەم چێشتخانەیە زۆر بەناوبانگە.']),
      note: b('طهو في إناء مغلق بالبخار وقليل من الماء، ويأتي في أسماء الأطباق: «levrek buğulama».', 'ڕێگای لێنان بە هەڵم.'),
    },
  ]),
  ...pack('food', 'b2', 'verb', [
    {
      ...w('közlemek', 'köz-le-MEK', 'يشوي على الجمر', 'لەسەر پشکۆ برژاندن',
        ['Patlıcanları közleyip salata yaptık.', 'pat-lı-can-la-RI köz-le-YİP sa-la-TA yap-TIK', 'شوينا الباذنجان على الجمر وصنعنا سلطة.', 'باینجانەکانمان لەسەر پشکۆ برژاند و زەڵاتەمان دروست کرد.']),
      note: b('من «köz» الجمر؛ ومنه «közlenmiş biber» فلفل مشوي.', 'لە «köz»ەوە = پشکۆ.'),
    },
    {
      ...w('mayalamak', 'ma-ya-la-MAK', 'يُخمّر (اللبن أو العجين)', 'هەوێنکردن',
        ['Annem her akşam yoğurt mayalar.', 'an-NEM HER ak-ŞAM yo-ĞURT ma-ya-LAR', 'تُخمّر أمّي اللبن كل مساء.', 'دایکم هەموو ئێوارەیەک ماست هەوێن دەکات.']),
      note: b('من «maya» الخميرة.', 'لە «maya»وە.'),
    },
    {
      ...w('köpürmek', 'kö-pür-MEK', 'تكثر رغوته', 'کەفکردن',
        ['Sabun suyu çok köpürdü.', 'sa-BUN su-YU ÇOK kö-pür-DÜ', 'أزبد ماء الصابون كثيراً.', 'ئاوی سابوونەکە زۆر کەفی کرد.']),
      note: b('ومنه «köpük» رغوة؛ ومجازياً «öfkeden köpürdü» استشاط غضباً.', 'مەجازی: لە تووڕەییدا کەفی کرد.'),
    },
  ]),
  ...reviewKurdish(pack('food', 'b2', 'verb', [
    w('marine etmek', 'ma-ri-NE et-mek', 'يتبّل وينقع', 'بە بەهارات خەواندن',
      ['Eti bir gece önceden marine ettik.', 'e-Tİ BİR ge-CE ÖN-ce-den ma-ri-NE et-TİK', 'تبّلنا اللحم ونقعناه من الليلة السابقة.', 'گۆشتەکەمان لە شەوی پێشترەوە بە بەهارات خەواند.']),
    {
      ...w('taşırmak', 'ta-şır-MAK', 'يتركه يفيض', 'ڕژاندنی کوڵاو',
        ['Sütü ocakta unutup taşırdım.', 'sü-TÜ o-cak-TA u-nu-TUP ta-şır-DIM', 'نسيت الحليب على النار ففار.', 'شیرەکەم لەسەر ئاگر بیر چوو و کوڵایەوە ڕژا.']),
      note: b('متعدٍّ من «taşmak»؛ ومجازياً: «sabrımı taşırdı» أنفد صبري.', 'تێپەڕی «taşmak»ە.'),
    },
  ]), 'Sorani cooking-technique verbs vary by region'),
];

const MEASURES: VocabItem[] = [
  ...pack('numbers', 'a2', 'noun', [
    {
      ...w('santim', 'san-TİM', 'سنتيمتر', 'سانتیم',
        ['Pantolonun paçasını iki santim kısalttık.', 'pan-to-lo-NUN pa-ça-sı-NI i-Kİ san-TİM kı-salt-TIK', 'قصّرنا طرف البنطال سنتيمترين.', 'پاچەی پانتۆڵەکەمان دوو سانتیم کورت کردەوە.']),
      note: b('اختصار «santimetre».', 'کورتکراوەی «santimetre».'),
    },
    w('litre', 'lit-RE', 'لتر', 'لیتر',
      ['Günde en az iki litre su için.', 'gün-DE EN AZ i-Kİ lit-RE SU İ-çin', 'اشربوا لترين من الماء يومياً على الأقل.', 'لانیکەم ڕۆژانە دوو لیتر ئاو بخۆنەوە.']),
    w('gram', 'GRAM', 'غرام', 'گرام',
      ['Bu tarif için iki yüz gram un gerekiyor.', 'BU ta-RİF i-ÇİN i-Kİ YÜZ GRAM UN ge-re-ki-YOR', 'تحتاج هذه الوصفة إلى مئتي غرام من الطحين.', 'بۆ ئەم ڕەچەتەیە دووسەد گرام ئارد پێویستە.']),
  ]),
  ...pack('numbers', 'b1', 'noun', [
    w('düzine', 'dü-zi-NE', 'دزينة', 'دەرزەن',
      ['Pazardan bir düzine yumurta aldım.', 'pa-zar-DAN BİR dü-zi-NE yu-mur-TA al-DIM', 'اشتريت دزينة بيض من السوق.', 'دەرزەنێک هێلکەم لە بازاڕەکە کڕی.']),
    {
      ...w('ton', 'TON', 'طنّ؛ نبرة', 'تەن؛ تۆن',
        ['Köprü on tonluk kamyonları taşıyabiliyor.', 'köp-RÜ ON ton-LUK kam-yon-la-RI ta-şı-ya-bi-li-YOR', 'يتحمّل الجسر الشاحنات ذات العشرة أطنان.', 'پردەکە بارهەڵگری دە تەنی هەڵدەگرێت.']),
      note: b('معنى آخر: «نبرة» — «ses tonu» نبرة الصوت؛ و«ton balığı» سمك التونة.', 'واتای تر: تۆن — «ses tonu»؛ «ton balığı» = ماسیی تونە.'),
    },
  ]),
  ...pack('shopping', 'a2', 'noun', [
    {
      ...w('torba', 'tor-BA', 'كيس', 'کیسە',
        ['Alışverişi büyük bir torbaya koydum.', 'a-lış-ve-ri-Şİ bü-YÜK BİR tor-ba-YA koy-DUM', 'وضعت المشتريات في كيس كبير.', 'کەلوپەلە کڕدراوەکانم خستە ناو کیسەیەکی گەورەوە.']),
      note: b('أكبر وأمتن من «poşet» الكيس البلاستيكي.', 'گەورەتر و بەهێزترە لە «poşet».'),
    },
  ]),
  ...pack('shopping', 'b1', 'noun', [
    {
      ...w('kese', 'ke-SE', 'كيس صغير؛ ليفة الحمّام', 'کیسە؛ کیسەی حەمام',
        ['Hamamda keseyle iyice yıkandık.', 'ha-mam-DA ke-sey-LE i-Yİ-ce yı-kan-DIK', 'اغتسلنا جيداً في الحمّام بالليفة.', 'لە حەمامەکەدا بە کیسە باش خۆمان شوشت.']),
      note: b('معنى آخر: «كيس نقود صغير»؛ و«kese kâğıdı» كيس ورقي.', 'واتای تر: کیسەی پارە.'),
    },
  ]),
  ...pack('nouns', 'a2', 'noun', [
    {
      ...w('damla', 'dam-LA', 'قطرة', 'دڵۆپ',
        ['Göz damlasını günde üç kez kullanın.', 'GÖZ dam-la-sı-NI gün-DE ÜÇ KEZ kul-LA-nın', 'استعملوا قطرة العين ثلاث مرات يومياً.', 'دڵۆپی چاو ڕۆژانە سێ جار بەکاربهێنن.']),
      note: b('والفعل «damlamak» يقطر.', 'فرمانەکەی «damlamak».'),
    },
  ]),
  ...pack('drinks', 'b1', 'noun', [
    w('yudum', 'yu-DUM', 'رشفة', 'قوم',
      ['Kahveden bir yudum aldı ve yüzünü buruşturdu.', 'kah-ve-DEN BİR yu-DUM al-DI VE yü-zü-NÜ bu-ruş-tur-DU', 'أخذ رشفة من القهوة وقطّب وجهه.', 'قومێکی لە قاوەکە خوارد و ڕووی گرژ کرد.']),
  ]),
  ...pack('food', 'b1', 'noun', [
    {
      ...w('lokma', 'lok-MA', 'لقمة', 'پاروو',
        ['Bir lokma bile yemeden çıktı.', 'BİR lok-MA bi-LE ye-me-DEN çık-TI', 'خرج دون أن يأكل لقمة واحدة.', 'بێ ئەوەی پارووێکیش بخوات دەرچوو.']),
      note: b('وهو أيضاً اسم حلوى مقلية تُغمس في الشراب.', 'هەروەها ناوی شیرینییەکی سوورکراوە.'),
    },
  ]),
  ...pack('nature', 'b1', 'noun', [
    w('demet', 'de-MET', 'باقة، حزمة', 'دەستە',
      ['Annesine bir demet çiçek getirdi.', 'an-ne-si-NE BİR de-MET çi-ÇEK ge-tir-Dİ', 'أحضر لأمه باقة ورد.', 'دەستەیەک گوڵی بۆ دایکی هێنا.']),
  ]),
  ...pack('nouns', 'b2', 'noun', [
    {
      ...w('deste', 'des-TE', 'رزمة؛ مجموعة من عشرة', 'دەستە',
        ['Kasiyer bir deste parayı saydı.', 'ka-si-YER BİR des-TE pa-ra-YI say-DI', 'عدّ أمين الصندوق رزمة من النقود.', 'کاشێرەکە دەستەیەک پارەی ژمارد.']),
      note: b('معنى آخر: «مجموعة من عشرة» — «bir deste kalem» عشرة أقلام.', 'واتای تر: کۆمەڵەی دە دانە.'),
    },
  ]),
  ...reviewKurdish(pack('food', 'b2', 'noun', [
    w('tutam', 'tu-TAM', 'رشّة، قبصة', 'قومچک',
      ['Çorbaya bir tutam tuz ekle.', 'çor-ba-YA BİR tu-TAM TUZ ek-LE', 'أضف رشّة ملح إلى الحساء.', 'قومچکێک خوێ بخە ناو شۆرباکە.']),
  ]), 'Sorani word for "a pinch" varies by region'),
];

export const LEX_B15_KITCHEN_MEASURES: VocabItem[] = [...COOKING, ...MEASURES];
