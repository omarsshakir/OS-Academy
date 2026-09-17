import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 26 — luck, the evil eye and the unseen, which a visitor
 * meets on the first day: the blue bead on every car mirror (`nazar
 * boncuğu`), the coffee cup turned over for a `fal`, the `türbe` people
 * visit and the `adak` they promise, plus what is `uğurlu` and what is
 * `uğursuz` — and the games where luck is the point.
 *
 * Described, not endorsed: these entries say what Turkish speakers mean by
 * the words.
 */

const THE_EVIL_EYE: VocabItem[] = [
  ...pack('culture', 'a2', 'noun', [
    {
      ...w('nazar boncuğu', 'na-ZAR bon-cu-ğu', 'خرزة زرقاء ضدّ الحسد', 'مۆرەی چاو',
        ['Arabanın aynasında bir nazar boncuğu asılı.', 'a-ra-ba-NIN ay-na-sın-DA BİR na-ZAR bon-cu-ğu a-sı-LI', 'في مرآة السيارة خرزة زرقاء معلّقة.', 'لە ئاوێنەی ئۆتۆمبێلەکەدا مۆرەیەکی چاو هەڵواسراوە.']),
      note: b('الخرزة الزرقاء المعلّقة في السيارات والبيوت وعلى ملابس الأطفال.', 'لە ئۆتۆمبێل و ماڵ و جلی منداڵدا.'),
    },
  ]),
  ...pack('culture', 'b1', 'noun', [
    {
      ...w('nazar', 'na-ZAR', 'العين، الحسد', 'چاولێکەوتن',
        ['Bebeğe nazar değmesin diye dua etti.', 'be-be-ĞE na-ZAR değ-me-SİN di-YE du-A et-Tİ', 'دعت ألّا تصيب الطفل عين.', 'دووعای کرد کە چاو لە منداڵەکە نەکەوێت.']),
      note: b('«nazar değmek» تصيبه العين؛ ويُقال «nazar değmesin» عند المدح.', '«nazar değmek»؛ «nazar değmesin».'),
    },
    {
      ...w('fal', 'FAL', 'قراءة الطالع', 'فاڵ',
        ['Kahve içtikten sonra fal baktılar.', 'kah-VE iç-tik-TEN SON-ra FAL bak-tı-LAR', 'قرأوا الطالع بعد شرب القهوة.', 'دوای خواردنەوەی قاوە فاڵیان کردەوە.']),
      note: b('«kahve falı» قراءة فنجان القهوة، و«fala bakmak» يقرأ الطالع.', '«kahve falı»، «fala bakmak».'),
    },
    {
      ...w('uğur', 'u-ĞUR', 'اليُمن، الحظّ الحسن', 'بەختی باش',
        ['Bu taşı uğur için taşıyor.', 'BU ta-ŞI u-ĞUR i-ÇİN ta-şı-YOR', 'يحمل هذا الحجر تفاؤلاً بالحظّ.', 'ئەم بەردە بۆ بەختی باش هەڵدەگرێت.']),
      note: b('ومنها «uğurlar olsun» سفراً موفّقاً، و«uğur böceği» الدعسوقة.', '«uğurlar olsun»، «uğur böceği».'),
    },
    {
      ...w('peri', 'pe-Rİ', 'جنّية الحكايات', 'پەری',
        ['Masallarda peri kızları vardır.', 'ma-sal-lar-DA pe-Rİ kız-la-RI var-DIR', 'في الحكايات بنات من الجنّ.', 'لە چیرۆکەکاندا کچانی پەری هەن.']),
      note: b('«peri masalı» حكاية خيالية؛ ولا تحمل المعنى المخيف لـ«cin».', '«peri masalı» = چیرۆکی خەیاڵی.'),
    },
  ]),
  ...pack('culture', 'b1', 'adjective', [
    {
      ...w('uğurlu', 'u-ğur-LU', 'ميمون، جالب للحظّ', 'بەختدار',
        ['Yedi sayısını uğurlu sayar.', 'ye-Dİ sa-yı-sı-NI u-ğur-LU sa-YAR', 'يعدّ الرقم سبعة رقماً ميموناً.', 'ژمارەی حەوت بە بەختدار دادەنێت.']),
      opposite: ['uğursuz'],
    },
  ]),
  ...pack('culture', 'b2', 'adjective', [
    {
      ...w('uğursuz', 'u-ğur-SUZ', 'مشؤوم', 'بەدبەخت',
        ['On üç bazı kültürlerde uğursuz sayılır.', 'ON ÜÇ BA-zı kül-tür-ler-DE u-ğur-SUZ sa-yı-LIR', 'يُعدّ الرقم ثلاثة عشر مشؤوماً في بعض الثقافات.', 'ژمارەی سێزدە لە هەندێک کولتووردا بە بەدبەخت دادەنرێت.']),
      opposite: ['uğurlu'],
    },
  ]),
  ...pack('culture', 'b2', 'noun', [
    {
      ...w('büyü', 'bü-YÜ', 'سحر', 'جادوو',
        ['Hikâyede kötü kraliçe büyü yapıyor.', 'hi-kâ-ye-DE kö-TÜ kra-li-ÇE bü-YÜ ya-pı-YOR', 'تمارس الملكة الشريرة السحر في القصة.', 'لە چیرۆکەکەدا شاژنە خراپەکە جادوو دەکات.']),
      note: b('لا تخلطها بـ«büyümek» ينمو؛ ومجازياً «büyüsüne kapılmak» يقع تحت سحره.', 'تێکەڵی «büyümek» مەکە.'),
    },
    {
      ...w('cin', 'CİN', 'جنّي', 'جن',
        ['Köy hikâyelerinde cinlerden söz edilir.', 'KÖY hi-kâ-ye-le-rin-DE cin-ler-DEN SÖZ e-di-LİR', 'يُذكر الجنّ في حكايات القرى.', 'لە چیرۆکی گوندەکاندا باسی جن دەکرێت.']),
      note: b('و«cin gibi» تُقال للذكيّ جداً؛ و«cin» مشروب الجن أيضاً.', '«cin gibi» = زۆر زیرەک.'),
    },
    {
      ...w('batıl inanç', 'ba-TIL i-nanç', 'خرافة', 'باوەڕی پووچ',
        ['Merdiven altından geçmemek bir batıl inanç.', 'mer-di-VEN al-tın-DAN geç-me-MEK BİR ba-TIL i-NANÇ', 'عدم المرور تحت السلّم خرافة.', 'تێنەپەڕین بە ژێر پەیژەدا باوەڕێکی پووچە.']),
      note: b('«batıl» الباطل؛ والتركيب ثابت لا يُفرَّق.', 'دەستەواژەیەکی جێگیرە.'),
    },
  ]),
];

const SHRINES_AND_SPIRITS: VocabItem[] = reviewKurdish([
  ...pack('places', 'b1', 'noun', [
    w('türbe', 'tür-BE', 'ضريح', 'زیارەتگە',
      ['Hafta sonu türbeyi ziyaret ettik.', 'haf-TA so-NU tür-be-Yİ zi-ya-RET et-TİK', 'زرنا الضريح في عطلة الأسبوع.', 'کۆتایی هەفتە سەردانی زیارەتگەکەمان کرد.']),
  ]),
  ...pack('media', 'b2', 'noun', [
    w('hayalet', 'ha-ya-LET', 'شبح', 'تارمایی',
      ['Eski konakta hayalet olduğunu söylüyorlar.', 'es-Kİ ko-nak-TA ha-ya-LET ol-du-ğu-NU söy-lü-YOR-lar', 'يقولون إن في القصر القديم شبحاً.', 'دەڵێن لە کۆشکە کۆنەکەدا تارماییەک هەیە.']),
  ]),
  ...pack('work', 'b2', 'noun', [
    w('falcı', 'fal-CI', 'قارئ الطالع', 'فاڵگر',
      ['Falcıya gitmek istemiyorum.', 'fal-cı-YA git-MEK is-te-Mİ-yo-rum', 'لا أريد الذهاب إلى قارئ الطالع.', 'نامەوێت بچمە لای فاڵگر.']),
    w('büyücü', 'bü-yü-CÜ', 'ساحر', 'جادووگەر',
      ['Çocuklar büyücüden korkuyordu.', 'ço-cuk-LAR bü-yü-cü-DEN kor-ku-YOR-du', 'كان الأطفال يخافون من الساحر.', 'منداڵەکان لە جادووگەرەکە دەترسان.']),
  ]),
  ...pack('culture', 'c1', 'noun', [
    {
      ...w('muska', 'mus-KA', 'حجاب، تعويذة مكتوبة', 'نوسخە',
        ['Yastığın altında küçük bir muska buldu.', 'yas-tı-ĞIN al-tın-DA kü-ÇÜK BİR mus-KA bul-DU', 'وجد تعويذة صغيرة تحت الوسادة.', 'نوسخەیەکی بچووکی لەژێر سەرینەکەدا دۆزییەوە.']),
      note: b('ورقة مطويّة تُحمل للحماية؛ وشكلها المثلّث أعطى «muska» معنى المثلّث.', 'کاغەزێکی نووسراوی پێچراوە.'),
    },
    w('adak', 'a-DAK', 'نذر', 'نەزر',
      ['Şifa bulursa adak adayacağını söyledi.', 'şi-FA bu-lur-SA a-DAK a-da-ya-ca-ğı-NI söy-le-Dİ', 'قال إنه سينذر نذراً إن شُفي.', 'گوتی ئەگەر چاک بێتەوە نەزر دەکات.']),
  ]),
  ...pack('literary', 'c1', 'noun', [
    w('tılsım', 'tıl-SIM', 'طلسم', 'تەلسم',
      ['Masaldaki kapı bir tılsımla açılıyor.', 'ma-sal-da-Kİ ka-PI BİR tıl-sım-LA a-çı-lı-YOR', 'يُفتح باب الحكاية بطلسم.', 'دەرگای چیرۆکەکە بە تەلسمێک دەکرێتەوە.']),
  ]),
], 'Sorani words for shrines, charms and spirits vary by region and register');

const CHANCE: VocabItem[] = [
  ...pack('sports', 'b1', 'noun', [
    w('dama', 'da-MA', 'لعبة الداما', 'دامە',
      ['Dedesiyle her akşam dama oynuyor.', 'de-de-siy-LE HER ak-ŞAM da-MA oy-nu-YOR', 'يلعب الداما مع جدّه كلّ مساء.', 'هەموو ئێوارەیەک لەگەڵ باپیری دامە دەکات.']),
  ]),
  ...pack('sports', 'b2', 'noun', [
    {
      ...w('bahis', 'ba-HİS', 'رهان', 'مەرج',
        ['Maç üzerine bahis oynamak yasak.', 'MAÇ ü-ze-ri-NE ba-HİS oy-na-MAK ya-SAK', 'المراهنة على المباراة ممنوعة.', 'مەرجکردن لەسەر یارییەکە قەدەغەیە.']),
      note: b('تسقط الحركة: «bahsi»؛ ولها معنى «الموضوع» في «bahsetmek» يتحدّث عن.', 'لە زیادکردندا: «bahsi».'),
    },
  ]),
  ...pack('society', 'b2', 'noun', [
    {
      ...w('kura', 'ku-RA', 'قرعة', 'تیروپشک',
        ['Takımlar kurayla belirlendi.', 'ta-kım-LAR ku-ray-LA be-lir-len-Dİ', 'حُدّدت الفرق بالقرعة.', 'تیپەکان بە تیروپشک دیاری کران.']),
      note: b('«kura çekmek» يجري القرعة.', '«kura çekmek» = تیروپشک کێشان.'),
    },
  ]),
  ...pack('emotions', 'c1', 'noun', [
    {
      ...w('talih', 'ta-LİH', 'الحظّ، البخت', 'بەخت',
        ['Talihi yaver gitti ve işe alındı.', 'ta-li-Hİ ya-VER git-Tİ VE i-ŞE a-lın-DI', 'حالفه الحظّ فقُبل في العمل.', 'بەختی یاریدەی دا و لە کارەکەدا وەرگیرا.']),
      note: b('«talihi yaver gitmek» يحالفه الحظّ؛ وأقرب مرادف يومي «şans».', 'نزیکترین هاوواتا: «şans».'),
    },
    {
      ...w('alın yazısı', 'a-LIN ya-zı-sı', 'المكتوب، القدر', 'چارەنووس',
        ['Buna alın yazısı diyorlar.', 'bu-NA a-LIN ya-zı-sı di-yor-LAR', 'يسمّون هذا المكتوب.', 'بەمە دەڵێن چارەنووس.']),
      note: b('تعبير شائع عمّا لا يُردّ؛ ومرادفه «kader».', 'هاوواتای «kader».'),
    },
  ]),
];

export const LEX_B26_FOLKLORE: VocabItem[] = [...THE_EVIL_EYE, ...SHRINES_AND_SPIRITS, ...CHANCE];
