import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 13 — the social formulas that Turkish daily life runs on:
 * what to say to someone who cooked for you (`ellerine sağlık`), bought
 * something new (`güle güle kullan`), is leaving (`sağlıcakla kal`), or has
 * a baby you are admiring (`nazar değmesin`). Each note says when the
 * formula is used and, where there is one, what the reply is.
 *
 * Formulas without a settled Sorani counterpart are glossed by meaning and
 * flagged for review.
 */

const EVERYDAY: VocabItem[] = [
  ...pack('expressions', 'a1', 'phrase', [
    {
      ...w('önemli değil', 'ö-nem-Lİ de-ğil', 'لا بأس، ليس مهمّاً', 'گرنگ نییە',
        ['Özür dilerim, geç kaldım. — Önemli değil.', 'ö-ZÜR di-le-RİM GEÇ kal-DIM ö-nem-Lİ de-ĞİL', '— آسف، تأخّرت. — لا بأس.', '— ببورە، دواکەوتم. — گرنگ نییە.']),
      note: b('ردّ على الاعتذار أو الشكر.', 'وەڵامی داوای لێبوردن یان سوپاسە.'),
    },
  ]),
  ...pack('expressions', 'a2', 'phrase', [
    {
      ...w('ellerine sağlık', 'el-le-ri-NE sağ-lık', 'سلمت يداك', 'دەستت خۆش بێت',
        ['Yemek çok güzel olmuş, ellerine sağlık.', 'ye-MEK ÇOK gü-ZEL ol-MUŞ el-le-ri-NE sağ-LIK', 'الطعام طيّب جداً، سلمت يداك.', 'خواردنەکە زۆر خۆشە، دەستت خۆش بێت.']),
      note: b('يُقال لمن طبخ أو صنع شيئاً بيده؛ والردّ «afiyet olsun» أو «sağ ol».', 'بە کەسێک دەگوترێت کە چێشتی لێناوە یان شتێکی دروست کردووە.'),
    },
    w('iyi yolculuklar', 'i-Yİ yol-cu-luk-lar', 'رحلة سعيدة', 'سەفەرت بە خێر',
      ['Tatile mi gidiyorsun? İyi yolculuklar!', 'ta-ti-LE mi gi-di-YOR-sun i-Yİ yol-cu-luk-LAR', 'هل أنت ذاهب في إجازة؟ رحلة سعيدة!', 'دەچیتە پشوو؟ سەفەرت بە خێر!']),
    w('bol şans', 'BOL şans', 'بالتوفيق، حظاً سعيداً', 'بەختت یار بێت',
      ['Yarın sınavın var, bol şans!', 'ya-RIN sı-na-VIN VAR BOL ŞANS', 'عندك امتحان غداً، بالتوفيق!', 'سبەینێ تاقیکردنەوەت هەیە، بەختت یار بێت!']),
    {
      ...w('kusura bakma', 'ku-su-RA BAK-ma', 'اعذرني، لا تؤاخذني', 'ببورە، بە دڵت مەگرە',
        ['Kusura bakma, seni beklettim.', 'ku-su-RA BAK-ma se-Nİ bek-let-TİM', 'اعذرني، جعلتك تنتظر.', 'ببورە، چاوەڕێم پێکردیت.']),
      note: b('للجمع أو للاحترام: «kusura bakmayın».', 'بۆ کۆ یان ڕێز: «kusura bakmayın».'),
    },
  ]),
  ...pack('expressions', 'a2', 'interjection', [
    {
      ...w('aferin', 'A-fe-rin', 'أحسنت، برافو', 'ئافەرین',
        ['Bütün soruları doğru yapmışsın, aferin!', 'bü-TÜN so-ru-la-RI doğ-RU yap-MIŞ-sın A-fe-rin', 'أجبت عن كل الأسئلة صحيحاً، أحسنت!', 'هەموو پرسیارەکانت ڕاست کردووە، ئافەرین!']),
      note: b('يُقال غالباً للأصغر سنّاً أو للطالب، ولا يُقال لمن هو أعلى مقاماً.', 'زۆرجار بە منداڵ یان قوتابی دەگوترێت.'),
    },
    {
      ...w('yazık', 'ya-ZIK', 'يا للأسف، حرام', 'حەیف',
        ['Yazık, bütün çiçekler kurumuş.', 'ya-ZIK bü-TÜN çi-çek-LER ku-ru-MUŞ', 'يا للأسف، جفّت كل الأزهار.', 'حەیف، هەموو گوڵەکان وشک بوون.']),
      note: b('للشفقة أو الأسف؛ و«yazık oldu» ضاع هدراً.', '«yazık oldu» = بەفیڕۆ چوو.'),
    },
    {
      ...w('haydi', 'HAY-di', 'هيّا', 'دەی',
        ['Haydi, geç kalıyoruz!', 'HAY-di GEÇ ka-lı-YO-ruz', 'هيّا، سنتأخّر!', 'دەی، دوا دەکەوین!']),
      note: b('يُختصر في الكلام إلى «hadi».', 'بە کورتی: «hadi».'),
    },
  ]),
  ...pack('expressions', 'b1', 'phrase', [
    {
      ...w('güle güle kullan', 'gü-LE gü-le kul-lan', 'استعمله بالهناء', 'بە خۆشی بەکاری بێنە',
        ['Yeni araban çok güzel, güle güle kullan!', 'ye-Nİ a-ra-BAN ÇOK gü-ZEL gü-LE gü-le kul-LAN', 'سيارتك الجديدة جميلة جداً، استعملها بالهناء!', 'ئۆتۆمبێلە نوێیەکەت زۆر جوانە، بە خۆشی بەکاری بێنە!']),
      note: b('يُقال لمن اشترى شيئاً جديداً؛ وللثياب «güle güle giy».', 'بۆ جلی نوێ: «güle güle giy».'),
    },
    {
      ...w('Allah korusun', 'al-LAH ko-ru-sun', 'لا سمح الله', 'خوا بمانپارێزێت',
        ['Deprem olursa, Allah korusun, nereye gideceğimizi bilelim.', 'dep-REM o-lur-SA al-LAH ko-ru-SUN ne-re-YE gi-de-ce-ği-mi-Zİ bi-le-LİM', 'لنعرف إلى أين نذهب إن وقع زلزال، لا سمح الله.', 'با بزانین ئەگەر بوومەلەرزە ڕوویدا، خوا بمانپارێزێت، بۆ کوێ دەچین.']),
      note: b('يُقال عند ذكر مصيبة محتملة، مثل «لا قدّر الله».', 'کاتی باسکردنی بەڵایەکی ئەگەری دەگوترێت.'),
    },
    {
      ...w('çok şükür', 'ÇOK şü-kür', 'الحمد لله', 'سوپاس بۆ خوا',
        ['Ameliyat iyi geçti, çok şükür.', 'a-me-li-YAT i-Yİ geç-Tİ ÇOK şü-KÜR', 'نجحت العملية، الحمد لله.', 'نەشتەرگەرییەکە باش تێپەڕی، سوپاس بۆ خوا.']),
      note: b('ويُقال أيضاً «şükürler olsun».', 'هەروەها «şükürler olsun».'),
    },
    w('zahmet olmasın', 'zah-MET ol-MA-sın', 'إن لم يكن في ذلك إزعاج', 'ئەگەر زەحمەت نەبێت',
      ['Zahmet olmasın, bana bir su verir misin?', 'zah-MET ol-MA-sın ba-NA BİR SU ve-RİR mi-sin', 'إن لم يكن في ذلك إزعاج، هل تعطيني ماءً؟', 'ئەگەر زەحمەت نەبێت، ئاوێکم دەدەیتێ؟']),
  ]),
  ...pack('expressions', 'b1', 'interjection', [
    w('eyvah', 'ey-VAH', 'يا إلهي (عند مصيبة مفاجئة)', 'هاوار',
      ['Eyvah, anahtarlarımı evde unuttum!', 'ey-VAH a-nah-tar-la-rı-MI ev-DE u-nut-TUM', 'يا إلهي، نسيت مفاتيحي في البيت!', 'هاوار، کلیلەکانم لە ماڵەوە بیر چوو!']),
    {
      ...w('aman', 'A-man', 'آه؛ حذارِ', 'ئای؛ ئاگاداربە',
        ['Aman, sıcak çayı üstüme döktüm!', 'A-man sı-CAK ça-YI üs-tü-ME dök-TÜM', 'آه، سكبت الشاي الساخن على نفسي!', 'ئای، چا گەرمەکەم بەسەر خۆمدا کرد!']),
      note: b('للتحذير أيضاً: «aman dikkat!» احذر!؛ وللرجاء: «aman ne olur» أرجوك.', 'بۆ ئاگادارکردنەوەش: «aman dikkat!».'),
    },
    {
      ...w('sakın', 'SA-kın', 'إيّاك', 'نەکەیت',
        ['Sakın bu düğmeye basma!', 'SA-kın BU düğ-me-YE BAS-ma', 'إيّاك أن تضغط هذا الزر!', 'نەکەیت پەنجە بە ئەم دوگمەیەدا بنێیت!']),
      note: b('يأتي مع فعل منفي: «sakın unutma» إيّاك أن تنسى.', 'لەگەڵ کاری نەرێنی دێت.'),
    },
  ]),
  ...pack('informal', 'b1', 'phrase', [
    {
      ...w('hayırdır', 'HA-yır-dır', 'خيراً؟ ما الأمر؟', 'خێرە؟',
        ['Hayırdır, bu saatte neden aradın?', 'HA-yır-dır BU sa-at-TE NE-den a-ra-DIN', 'خيراً؟ لماذا اتّصلت في هذه الساعة؟', 'خێرە؟ بۆچی لەم کاتەدا پەیوەندیت کرد؟']),
      note: b('سؤال عن سبب أمر غير متوقَّع، مثل «خير إن شاء الله؟».', 'پرسیار لە هۆی شتێکی چاوەڕواننەکراو.'),
    },
  ]),
  ...pack('expressions', 'b2', 'phrase', [
    {
      ...w('nazar değmesin', 'na-ZAR DEĞ-me-sin', 'لا تصيبه عين، ما شاء الله', 'چاو پێی نەکەوێت',
        ['Bebeğiniz çok tatlı, nazar değmesin.', 'be-be-ği-NİZ ÇOK tat-LI na-ZAR DEĞ-me-sin', 'طفلكم لطيف جداً، ما شاء الله لا تصيبه عين.', 'منداڵەکەتان زۆر شیرینە، چاو پێی نەکەوێت.']),
      note: b('يُقال عند مدح شيء خوفاً من الحسد؛ ومنه «nazar boncuğu» الخرزة الزرقاء.', '«nazar boncuğu» = مووروی شینی چاوەزار.'),
    },
  ]),
];

const GREETINGS: VocabItem[] = pack('greetings', 'a2', 'phrase', [
  w('görüşmek üzere', 'gö-rüş-MEK ü-ze-re', 'إلى اللقاء', 'بە هیوای بینینەوە',
    ['Yarın ofiste görüşmek üzere!', 'ya-RIN o-fis-TE gö-rüş-MEK ü-ze-RE', 'إلى اللقاء غداً في المكتب!', 'بە هیوای بینینەوە سبەینێ لە ئۆفیسەکە!']),
  w('iyi tatiller', 'i-Yİ ta-til-ler', 'عطلة سعيدة', 'پشووێکی خۆش',
    ['Okullar kapandı, herkese iyi tatiller!', 'o-kul-LAR ka-pan-DI her-ke-SE i-Yİ ta-til-LER', 'أُغلقت المدارس، عطلة سعيدة للجميع!', 'قوتابخانەکان داخران، پشووێکی خۆش بۆ هەمووان!']),
  {
    ...w('iyi bayramlar', 'i-Yİ bay-ram-lar', 'عيد سعيد', 'جەژنتان پیرۆز',
      ['Komşularımıza iyi bayramlar diledik.', 'kom-şu-la-rı-mı-ZA i-Yİ bay-ram-LAR di-le-DİK', 'تمنّينا لجيراننا عيداً سعيداً.', 'جەژنی پیرۆزمان لە دراوسێکانمان کرد.']),
    note: b('يُقال في عيد الفطر وعيد الأضحى والأعياد الوطنية.', 'لە جەژنی ڕەمەزان و قوربان و جەژنە نیشتمانییەکاندا.'),
  },
  {
    ...w('doğum günün kutlu olsun', 'do-ĞUM gü-nün kut-LU ol-sun', 'عيد ميلاد سعيد', 'ڕۆژی لەدایکبوونت پیرۆز بێت',
      ['Doğum günün kutlu olsun, nice mutlu yıllara!', 'do-ĞUM gü-NÜN kut-LU ol-SUN Nİ-ce mut-LU yıl-la-RA', 'عيد ميلاد سعيد، وعقبال سنين كثيرة!', 'ڕۆژی لەدایکبوونت پیرۆز بێت، ساڵانێکی زۆری خۆشت بێت!']),
    note: b('ويُضاف غالباً «nice mutlu yıllara» عقبال سنين كثيرة سعيدة.', '«nice mutlu yıllara» = ساڵانێکی زۆری خۆش.'),
  },
]);

const REVIEW: VocabItem[] = reviewKurdish([
  ...pack('expressions', 'b1', 'phrase', [
    {
      ...w('sağlıcakla kal', 'sağ-lı-cak-LA KAL', 'ابقَ بخير (عند الوداع)', 'بە سلامەتی بمێنەوە',
        ['Ben artık gidiyorum, sağlıcakla kal.', 'BEN AR-tık gi-di-YO-rum sağ-lı-cak-LA KAL', 'سأذهب الآن، ابقَ بخير.', 'من ئێستا دەڕۆم، بە سلامەتی بمێنەوە.']),
      note: b('يقوله المغادر لمن يبقى؛ والباقي يردّ «güle güle».', 'ئەوەی دەڕوات دەیڵێت؛ ئەوەی دەمێنێتەوە دەڵێت «güle güle».'),
    },
    {
      ...w('eksik olma', 'ek-SİK OL-ma', 'شكراً، لا حرمنا منك', 'هەمیشە هەبیت',
        ['Yardımın için eksik olma.', 'yar-dı-MIN i-ÇİN ek-SİK OL-ma', 'شكراً على مساعدتك، لا حرمني الله منك.', 'سوپاس بۆ یارمەتییەکەت، هەمیشە هەبیت.']),
      note: b('عبارة شكر حارّة؛ وللجمع «eksik olmayın».', 'سوپاسێکی گەرمە؛ بۆ کۆ: «eksik olmayın».'),
    },
  ]),
  ...pack('expressions', 'b2', 'phrase', [
    {
      ...w('bereket versin', 'be-re-KET ver-sin', 'بارك الله فيه', 'خوا بەرەکەتی تێبخات',
        ['Bu yıl ürün çok bol, bereket versin.', 'BU YIL ü-RÜN ÇOK BOL be-re-KET ver-SİN', 'المحصول وفير جداً هذا العام، بارك الله فيه.', 'ئەمساڵ بەرهەم زۆرە، خوا بەرەکەتی تێبخات.']),
      note: b('يقوله البائع عند قبض المال؛ ويُقال أيضاً بمعنى «لحسن الحظ».', 'فرۆشیار کاتی وەرگرتنی پارە دەیڵێت.'),
    },
  ]),
  ...pack('expressions', 'c1', 'phrase', [
    {
      ...w('şeytan kulağına kurşun', 'şey-TAN ku-la-ğı-na kur-şun', 'الله يبعد العين', 'شەیتان گوێی کەڕ بێت',
        ['Bu kış hiç hastalanmadım, şeytan kulağına kurşun.', 'BU KIŞ HİÇ has-ta-LAN-ma-dım şey-TAN ku-la-ğı-NA kur-ŞUN', 'لم أمرض أبداً هذا الشتاء، الله يبعد العين.', 'ئەمزستانە هەرگیز نەخۆش نەکەوتم، شەیتان گوێی کەڕ بێت.']),
      note: b('يُقال بعد ذكر أمر حسن خشية أن يتغيّر.', 'دوای باسکردنی شتێکی باش دەگوترێت، بە ترسی گۆڕانی.'),
    },
  ]),
], 'social formula glossed by meaning; the idiomatic Sorani counterpart may differ');

export const LEX_B13_FORMULAS: VocabItem[] = [...EVERYDAY, ...GREETINGS, ...REVIEW];
