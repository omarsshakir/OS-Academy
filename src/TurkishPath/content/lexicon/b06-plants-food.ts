import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 06 — trees, flowers and the parts of a plant, and the herbs,
 * spices and dishes of an ordinary Turkish kitchen (`pul biber`, `pekmez`,
 * `tahin`, `dolma`) that the food core had not reached.
 */

const TREES: VocabItem[] = [
  ...pack('nature', 'a2', 'noun', [
    {
      ...w('çam', 'ÇAM', 'صنوبر', 'کاژ',
        ['Evin arkasında yüksek çam ağaçları var.', 'e-VİN ar-ka-sın-DA yük-SEK ÇAM a-ğaç-la-RI VAR', 'خلف البيت أشجار صنوبر عالية.', 'لە پشت ماڵەکە داری کاژی بەرز هەیە.']),
      note: b('«çam fıstığı» حبّ الصنوبر.', '«çam fıstığı» = دەنکی کاژ.'),
    },
    w('kaktüs', 'kak-TÜS', 'صبّار، كاكتوس', 'کاکتۆس',
      ['Kaktüs az suyla yaşayabilir.', 'kak-TÜS AZ suy-LA ya-şa-ya-bi-LİR', 'يستطيع الصبّار العيش بقليل من الماء.', 'کاکتۆس دەتوانێت بە ئاوێکی کەم بژی.']),
    {
      ...w('papatya', 'pa-pat-YA', 'أقحوان؛ بابونج', 'بەیبوون',
        ['Tarlada beyaz papatyalar açmış.', 'tar-la-DA be-YAZ pa-pat-ya-LAR aç-MIŞ', 'تفتّحت أقحوانات بيضاء في الحقل.', 'بەیبوونی سپی لە کێڵگەکەدا گوڵیان کردووە.']),
      note: b('«papatya çayı» شاي البابونج.', '«papatya çayı» = چای بەیبوون.'),
    },
    {
      ...w('lale', 'la-LE', 'توليب، خزامى', 'لالە',
        ['İstanbul’da her nisan lale festivali yapılır.', 'is-TAN-bul-da HER ni-SAN la-LE fes-ti-va-li ya-pı-LIR', 'يُقام مهرجان التوليب في إسطنبول كل نيسان.', 'هەموو نیسانێک لە ئەستەنبوڵ فێستیڤاڵی لالە دەکرێت.']),
      note: b('رمز عثماني قديم، ومنه «Lale Devri» عصر التوليب.', 'هێمایەکی عوسمانییە: «Lale Devri».'),
    },
    {
      ...w('ayçiçeği', 'AY-çi-çe-ği', 'عبّاد الشمس', 'گوڵەبەڕۆژە',
        ['Ayçiçeği tarlaları sapsarıydı.', 'AY-çi-çe-ği tar-la-la-RI sap-sa-RIY-dı', 'كانت حقول عبّاد الشمس صفراء فاقعة.', 'کێڵگەکانی گوڵەبەڕۆژە زەردی زەرد بوون.']),
      note: b('«ayçiçeği yağı» زيت عبّاد الشمس.', '«ayçiçeği yağı» = ڕۆنی گوڵەبەڕۆژە.'),
    },
    w('tohum', 'to-HUM', 'بذرة', 'تۆو',
      ['Bahçeye domates tohumu ektik.', 'bah-çe-YE do-ma-TES to-hu-MU ek-TİK', 'زرعنا بذور الطماطم في الحديقة.', 'تۆوی تەماتەمان لە باخچەکەدا چاند.']),
    w('çimen', 'çi-MEN', 'عشب، مرج', 'چیمەن',
      ['Çimenlere basmayın.', 'çi-men-le-RE BAS-ma-yın', 'لا تدوسوا على العشب.', 'پێ مەنێنە سەر چیمەنەکە.']),
  ]),
  ...pack('nature', 'b1', 'noun', [
    w('meşe', 'me-ŞE', 'بلّوط', 'بەڕوو',
      ['Bu masa meşe ağacından yapılmış.', 'BU ma-SA me-ŞE a-ğa-cın-DAN ya-pıl-MIŞ', 'صُنعت هذه الطاولة من خشب البلّوط.', 'ئەم مێزە لە داری بەڕوو دروست کراوە.']),
    w('kavak', 'ka-VAK', 'حَوْر', 'سپیندار',
      ['Yol boyunca kavaklar dizilmiş.', 'YOL bo-yun-CA ka-vak-LAR di-zil-MİŞ', 'تصطفّ أشجار الحور على طول الطريق.', 'بە درێژایی ڕێگاکە دار سپیندار ڕیز کراون.']),
    w('söğüt', 'sö-ĞÜT', 'صفصاف', 'بی',
      ['Nehrin kenarında yaşlı bir söğüt vardı.', 'neh-RİN ke-na-rın-DA yaş-LI BİR sö-ĞÜT var-DI', 'كانت على ضفّة النهر شجرة صفصاف عجوز.', 'لە کەناری ڕووبارەکە دار بییەکی کۆن هەبوو.']),
    w('çınar', 'çı-NAR', 'دُلب', 'چنار',
      ['Köyün meydanında asırlık bir çınar var.', 'kö-YÜN mey-da-nın-DA a-sır-LIK BİR çı-NAR VAR', 'في ساحة القرية شجرة دُلب عمرها قرن.', 'لە گۆڕەپانی گوندەکەدا چنارێکی سەد ساڵە هەیە.']),
    w('sarmaşık', 'sar-ma-ŞIK', 'لبلاب', 'لاولاو',
      ['Evin duvarlarını sarmaşık sarmış.', 'e-VİN du-var-la-rı-NI sar-ma-ŞIK sar-MIŞ', 'غطّى اللبلاب جدران البيت.', 'لاولاو دیوارەکانی ماڵەکەی داپۆشیوە.']),
    {
      ...w('yosun', 'yo-SUN', 'طحلب', 'قەوزە',
        ['Taşların üstü yosun tutmuş.', 'taş-la-RIN üs-TÜ yo-SUN tut-MUŞ', 'نمت الطحالب على الحجارة.', 'قەوزە بەسەر بەردەکاندا ڕواوە.']),
      note: b('يشمل طحالب البحر: «deniz yosunu».', '«deniz yosunu» = قەوزەی دەریا.'),
    },
    w('menekşe', 'me-nek-ŞE', 'بنفسج', 'وەنەوشە',
      ['Pencerenin önünde mor menekşeler yetiştiriyorum.', 'pen-ce-re-NİN ö-nün-DE MOR me-nek-şe-LER ye-tiş-ti-ri-YO-rum', 'أزرع أزهار البنفسج أمام النافذة.', 'لەبەر پەنجەرەکە وەنەوشەی مۆر دەڕوێنم.']),
    {
      ...w('karanfil', 'ka-ran-FİL', 'قرنفل', 'قەرەنفل',
        ['Ona kırmızı bir karanfil verdi.', 'o-NA kır-mı-ZI BİR ka-ran-FİL ver-Dİ', 'أعطاها قرنفلة حمراء.', 'قەرەنفلێکی سووری پێدا.']),
      note: b('الزهرة والتابل كلاهما «karanfil»: «karanfilli çay» شاي بالقرنفل.', 'گوڵەکە و بەهاراتەکەش: «karanfilli çay».'),
    },
    w('zambak', 'zam-BAK', 'زنبق', 'سوسن',
      ['Beyaz zambakların kokusu odayı sardı.', 'be-YAZ zam-bak-la-RIN ko-ku-SU o-da-YI sar-DI', 'ملأت رائحة الزنابق البيضاء الغرفة.', 'بۆنی سوسنە سپییەکان ژوورەکەی پڕ کرد.']),
    {
      ...w('gövde', 'göv-DE', 'جذع', 'قەد',
        ['Ağacın gövdesi çok kalın.', 'a-ğa-CIN göv-de-Sİ ÇOK ka-LIN', 'جذع الشجرة سميك جداً.', 'قەدی دارەکە زۆر ئەستوورە.']),
      note: b('يعني أيضاً جسم الإنسان أو هيكل الشيء: «gövdesi iri» ضخم الجسد.', 'لەشیش: «gövdesi iri».'),
    },
    w('fidan', 'fi-DAN', 'شتلة', 'نەمام',
      ['Okulda her öğrenci bir fidan dikti.', 'o-kul-DA HER öğ-ren-Cİ BİR fi-DAN dik-Tİ', 'غرس كل طالب في المدرسة شتلة.', 'لە قوتابخانەکەدا هەر قوتابییەک نەمامێکی چاند.']),
    {
      ...w('diken', 'di-KEN', 'شوكة', 'دڕک',
        ['Gülün dikenleri parmağımı çizdi.', 'gü-LÜN di-ken-le-Rİ par-ma-ğı-MI çiz-Dİ', 'خدشت أشواك الوردة إصبعي.', 'دڕکەکانی گوڵەکە پەنجەمیان ڕووشاند.']),
      note: b('«diken üstünde olmak» يكون على أحرّ من الجمر.', '«diken üstünde olmak» = لەسەر ئاگر بوون.'),
    },
  ]),
  ...pack('nature', 'b1', 'verb', [
    {
      ...w('solmak', 'sol-MAK', 'يذبل؛ يبهت', 'سیس بوون',
        ['Çiçekleri sulamayı unuttum, hepsi soldu.', 'çi-çek-le-Rİ su-la-ma-YI u-nut-TUM HEP-si sol-DU', 'نسيت أن أسقي الأزهار فذبلت كلها.', 'بیرم چوو گوڵەکان ئاو بدەم، هەموویان سیس بوون.']),
      note: b('يُقال للّون أيضاً: «rengi soldu» بهت لونه. ومنه الصفة «soluk».', 'بۆ ڕەنگیش: «rengi soldu». ئاوەڵناوەکەی «soluk»ە.'),
    },
  ]),
  ...pack('nature', 'b2', 'verb', [
    w('filizlenmek', 'fi-liz-len-MEK', 'ينبت، يُبرعم', 'چرۆکردن',
      ['Ektiğimiz fasulyeler filizlendi.', 'ek-ti-ği-MİZ fa-sul-ye-LER fi-liz-len-Dİ', 'نبتت الفاصولياء التي زرعناها.', 'ئەو فاسۆلیانەی چاندبوومان چرۆیان کرد.']),
  ]),
  ...reviewKurdish(pack('nature', 'a2', 'noun', [
    w('palmiye', 'pal-mi-YE', 'نخلة (شجرة نخيل)', 'دارخورما',
      ['Antalya sokaklarında palmiye ağaçları var.', 'an-TAL-ya so-kak-la-rın-DA pal-mi-YE a-ğaç-la-RI VAR', 'في شوارع أنطاليا أشجار نخيل.', 'لە شەقامەکانی ئەنتالیا دارخورما هەیە.']),
  ]), 'Sorani دارخورما names the date palm specifically; ornamental palms may be named differently'),
];

const KITCHEN: VocabItem[] = [
  ...pack('food', 'a2', 'noun', [
    w('tarçın', 'tar-ÇIN', 'قرفة', 'دارچین',
      ['Elmalı kekin içine tarçın koydum.', 'el-ma-LI ke-KİN i-çi-NE tar-ÇIN koy-DUM', 'وضعت قرفة في كعكة التفاح.', 'دارچینم کردە ناو کێکی سێوەکە.']),
    {
      ...w('dolma', 'dol-MA', 'محشي', 'دۆڵمە',
        ['Annem bugün biber dolması yaptı.', 'an-NEM bu-GÜN bi-BER dol-ma-SI yap-TI', 'طبخت أمي اليوم فلفلاً محشياً.', 'دایکم ئەمڕۆ دۆڵمەی بیبەری لێنا.']),
      note: b('«dolma» ما يُحشى (كالفلفل)، و«sarma» ما يُلفّ (كورق العنب)، وكثيرون يخلطون بينهما.', '«dolma» پڕکراوە و «sarma» پێچراوە.'),
    },
    {
      ...w('krema', 'KRE-ma', 'قشدة، كريمة', 'کرێمە',
        ['Pastanın üstünü kremayla süsledik.', 'pas-ta-NIN üs-tü-NÜ kre-may-LA süs-le-DİK', 'زيّنّا الكعكة بالكريمة.', 'ڕووی کێکەکەمان بە کرێمە ڕازاندەوە.']),
      note: b('يُقال لكريم البشرة أيضاً: «el kreması».', 'کرێمی پێستیش: «el kreması».'),
    },
  ]),
  ...pack('food', 'b1', 'noun', [
    w('fesleğen', 'fes-le-ĞEN', 'ريحان', 'ڕێحانە',
      ['Domates sosuna taze fesleğen ekle.', 'do-ma-TES so-su-NA ta-ZE fes-le-ĞEN ek-LE', 'أضف ريحاناً طازجاً إلى صلصة الطماطم.', 'ڕێحانەی تازە بخە ناو سۆسی تەماتەکە.']),
    w('kekik', 'ke-KİK', 'زعتر', 'جاترە',
      ['Pizzanın üstüne biraz kekik serp.', 'piz-za-NIN üs-tü-NE bi-RAZ ke-KİK SERP', 'رشّ قليلاً من الزعتر على البيتزا.', 'کەمێک جاترە بەسەر پیتزاکەدا بپرژێنە.']),
    w('zencefil', 'zen-ce-FİL', 'زنجبيل', 'زەنجەفیل',
      ['Soğuk algınlığında zencefilli çay içerim.', 'so-ĞUK al-gın-lı-ğın-DA zen-ce-fil-Lİ ÇAY i-çe-RİM', 'أشرب شاي الزنجبيل عندما أصاب بالزكام.', 'کاتی هەڵامەت دەبم چای زەنجەفیل دەخۆمەوە.']),
    {
      ...w('pekmez', 'pek-MEZ', 'دبس', 'دۆشاو',
        ['Kahvaltıda tahinle pekmez yedik.', 'kah-val-tı-DA ta-hin-LE pek-MEZ ye-DİK', 'أكلنا الطحينة مع الدبس في الفطور.', 'لە نانی بەیانیدا ڕاشی و دۆشاومان خوارد.']),
      note: b('يُصنع غالباً من العنب، ويؤكل مخلوطاً بالطحينة: «tahin pekmez».', 'زۆرجار لە تری دروست دەکرێت.'),
    },
    w('tahin', 'ta-HİN', 'طحينة', 'ڕاشی',
      ['Humus nohut ve tahinle yapılır.', 'hu-MUS no-HUT VE ta-hin-LE ya-pı-LIR', 'يُحضَّر الحمّص من الحمّص الحبّ والطحينة.', 'حومس لە نۆک و ڕاشی دروست دەکرێت.']),
  ]),
  ...reviewKurdish(pack('food', 'b1', 'noun', [
    w('pul biber', 'PUL bi-ber', 'فلفل أحمر مجروش', 'بیبەری سووری هاڕاو',
      ['Mercimek çorbasına pul biberli tereyağı döktüm.', 'mer-ci-MEK çor-ba-sı-NA PUL bi-ber-Lİ te-re-ya-ĞI dök-TÜM', 'صببت زبدة بالفلفل المجروش على شوربة العدس.', 'کەرەی بە بیبەری هاڕاوم کردە سەر شۆربای نیسکەکە.']),
  ]), 'descriptive Sorani rendering of "red pepper flakes"'),
];

export const LEX_B06_PLANTS_FOOD: VocabItem[] = [...TREES, ...KITCHEN];
