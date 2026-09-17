import type { VocabItem } from '@/TurkishPath/types/content';
import { b, needsReview, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 01 — animals of the farm, the wild, the air and the sea.
 *
 * The curriculum's animal list stopped at the picture-book set (`kedi`,
 * `köpek`, `aslan`). This fills the farmyard a student from a rural background
 * knows by heart in their own language, and the sea creatures that appear on
 * every Turkish coastal menu (`karides`, `midye`, `ahtapot`).
 *
 * One entry carries a note written for this audience specifically: `domuz eti`
 * is the phrase to recognise on a label.
 */
const KU_ANIMAL = needsReview('Sorani name for this animal differs by region or is uncertain — needs a native reader.');

const FARM: VocabItem[] = [
  ...pack('animals', 'a2', 'noun', [
    w('eşek', 'e-ŞEK', 'حمار', 'کەر',
      ['Köyde eşekle su taşıyorlar.', 'köy-DE e-şek-LE SU ta-şı-YOR-lar', 'في القرية ينقلون الماء على الحمار.', 'لە گوند بە کەر ئاو دەگوازنەوە.']),
    w('horoz', 'ho-ROZ', 'ديك', 'کەڵەشێر',
      ['Horoz sabah erkenden ötüyor.', 'ho-ROZ sa-BAH er-ken-DEN ö-tü-YOR', 'يصيح الديك في الصباح الباكر.', 'کەڵەشێرەکە بەیانی زوو دەخوێنێت.']),
    w('ördek', 'ör-DEK', 'بطّة', 'مراوی',
      ['Göldeki ördeklere ekmek attık.', 'göl-de-Kİ ör-dek-le-RE ek-MEK at-TIK', 'رمينا الخبز للبطّ في البحيرة.', 'نانمان بۆ مراوییەکانی دەریاچەکە فڕێ دا.']),
    w('kaz', 'KAZ', 'إوزّة', 'قاز',
      ['Çiftlikte kazlar ve tavuklar var.', 'çift-lik-TE kaz-LAR VE ta-vuk-LAR VAR', 'في المزرعة إوزّ ودجاج.', 'لە کێڵگەکەدا قاز و مریشک هەیە.']),
    w('hindi', 'hin-Dİ', 'ديك رومي', 'قەلەموون',
      ['Yılbaşında hindi pişirdiler.', 'yıl-ba-şın-DA hin-Dİ pi-şir-di-LER', 'طبخوا ديكاً رومياً في رأس السنة.', 'لە سەری ساڵدا قەلەموونیان لێنا.']),
  ]),
  ...pack('animals', 'b1', 'noun', [
    w('öküz', 'ö-KÜZ', 'ثور', 'گا',
      ['Eskiden tarlayı öküzle sürerlerdi.', 'es-ki-DEN tar-la-YI ö-küz-LE sü-rer-LER-di', 'كانوا قديماً يحرثون الحقل بالثور.', 'لە ڕابردوودا کێڵگەیان بە گا دەکێڵا.']),
    {
      ...w('domuz', 'do-MUZ', 'خنزير', 'بەراز',
        ['Bu sosiste domuz eti yok.', 'BU so-sis-TE do-MUZ e-Tİ YOK', 'لا يوجد لحم خنزير في هذه النقانق.', 'گۆشتی بەراز لەم سۆسیسەدا نییە.']),
      note: b(
        'عبارة مفيدة عند قراءة الملصقات: «domuz eti» = لحم خنزير، و«helal» = حلال.',
        'دەستەواژەی بەسوود بۆ خوێندنەوەی لیبل: «domuz eti» = گۆشتی بەراز، «helal» = حەڵاڵ.',
      ),
    },
  ]),
];

const WILD: VocabItem[] = [
  ...pack('animals', 'a2', 'noun', [
    w('kurbağa', 'kur-ba-ĞA', 'ضفدع', 'بۆق',
      ['Gölün kenarında kurbağalar vıraklıyor.', 'gö-LÜN ke-na-rın-DA kur-ba-ğa-LAR vı-rak-lı-YOR', 'تنقّ الضفادع على ضفّة البحيرة.', 'بۆقەکان لە لێواری دەریاچەکەدا دەقیڕێنن.']),
    w('böcek', 'bö-CEK', 'حشرة', 'مێروو',
      ['Mutfakta bir böcek var!', 'mut-fak-TA BİR bö-CEK VAR', 'هناك حشرة في المطبخ!', 'مێروویەک لە چێشتخانەکەدایە!']),
    {
      ...w('kaplan', 'kap-LAN', 'نمر (ببر)', 'پڵنگ',
        ['Kaplanlar genellikle yalnız yaşar.', 'kap-lan-LAR ge-nel-lik-LE yal-NIZ ya-ŞAR', 'تعيش النمور عادةً منفردة.', 'پڵنگەکان زۆرجار بە تەنیا دەژین.']),
      review: KU_ANIMAL,
    },
    w('zürafa', 'zü-ra-FA', 'زرافة', 'زەڕافە',
      ['Zürafanın boynu çok uzun.', 'zü-ra-fa-NIN boy-NU ÇOK u-ZUN', 'رقبة الزرافة طويلة جداً.', 'ملی زەڕافە زۆر درێژە.']),
    w('deve', 'de-VE', 'جمل', 'وشتر',
      ['Çölde deveyle yolculuk ettiler.', 'çöl-DE de-vey-LE yol-cu-LUK et-ti-LER', 'سافروا على الجمال في الصحراء.', 'لە بیابان بە وشتر گەشتیان کرد.']),
  ]),
  ...pack('animals', 'b1', 'noun', [
    w('sincap', 'sin-CAP', 'سنجاب', 'سمۆرە',
      ['Parkta bir sincap gördük.', 'park-TA BİR sin-CAP gör-DÜK', 'رأينا سنجاباً في الحديقة.', 'سمۆرەیەکمان لە پارکەکەدا بینی.']),
    w('kirpi', 'kir-Pİ', 'قنفذ', 'ژیژک',
      ['Kirpi dikenlerini kabarttı.', 'kir-Pİ di-ken-le-ri-Nİ ka-bart-TI', 'نفش القنفذ أشواكه.', 'ژیژکەکە دڕکەکانی هەڵگرت.']),
    w('sivrisinek', 'siv-ri-si-NEK', 'بعوضة', 'مێشوولە',
      ['Sivrisinek beni her yerimden ısırdı.', 'siv-ri-si-NEK be-Nİ HER ye-rim-DEN ı-sır-DI', 'لسعني البعوض في كل مكان.', 'مێشوولە هەموو گیانمی گەست.']),
    w('solucan', 'so-lu-CAN', 'دودة', 'کرم',
      ['Yağmurdan sonra solucanlar çıktı.', 'yağ-mur-DAN son-RA so-lu-can-LAR çık-TI', 'خرجت الديدان بعد المطر.', 'دوای باران کرمەکان هاتنە دەرەوە.']),
    w('geyik', 'ge-YİK', 'أيّل', 'ئاسک',
      ['Ormanda bir geyik sürüsü gördük.', 'or-man-DA BİR ge-YİK sü-rü-SÜ gör-DÜK', 'رأينا قطيع أيائل في الغابة.', 'ڕانە ئاسکێکمان لە دارستانەکەدا بینی.']),
  ]),
];

const BIRDS: VocabItem[] = pack('animals', 'b1', 'noun', [
  w('kartal', 'kar-TAL', 'نسر', 'هەڵۆ',
    ['Kartal dağın tepesinde uçuyor.', 'kar-TAL da-ĞIN te-pe-sin-DE u-çu-YOR', 'يحلّق النسر فوق قمّة الجبل.', 'هەڵۆکە لەسەر لووتکەی شاخەکە دەفڕێت.']),
  w('baykuş', 'bay-KUŞ', 'بومة', 'کوندەپەپوو',
    ['Baykuşlar gece avlanır.', 'bay-kuş-LAR ge-CE av-la-NIR', 'تصطاد البوم ليلاً.', 'کوندەپەپووەکان شەو ڕاو دەکەن.']),
  w('serçe', 'ser-ÇE', 'عصفور الدوري', 'چۆلەکە',
    ['Balkona her sabah serçeler geliyor.', 'bal-ko-NA HER sa-BAH ser-çe-LER ge-li-YOR', 'تأتي العصافير إلى الشرفة كل صباح.', 'هەموو بەیانییەک چۆلەکە دێنە سەر بەلکۆنەکە.']),
]);

const SEA: VocabItem[] = [
  ...pack('animals', 'a2', 'noun', [
    w('penguen', 'pen-gu-EN', 'بطريق', 'پەنگوین',
      ['Penguenler uçamaz ama çok iyi yüzer.', 'pen-gu-en-LER u-ÇA-maz A-ma ÇOK i-Yİ yü-ZER', 'لا تستطيع البطاريق الطيران لكنها تسبح جيداً جداً.', 'پەنگوینەکان ناتوانن بفڕن بەڵام زۆر باش مەلە دەکەن.']),
    w('balina', 'ba-Lİ-na', 'حوت', 'نەهەنگ',
      ['Balina dünyanın en büyük hayvanıdır.', 'ba-Lİ-na dün-ya-NIN EN bü-YÜK hay-va-NI-dır', 'الحوت أكبر حيوان في العالم.', 'نەهەنگ گەورەترین ئاژەڵی جیهانە.']),
    w('yunus', 'yu-NUS', 'دلفين', 'دۆلفین',
      ['Tekneden yunusları izledik.', 'tek-ne-DEN yu-nus-la-RI iz-le-DİK', 'شاهدنا الدلافين من القارب.', 'لە بەلەمەکەوە سەیری دۆلفینەکانمان کرد.']),
    w('köpekbalığı', 'kö-PEK-ba-lı-ğı', 'سمك القرش', 'کۆسەماسی',
      ['Bu denizde köpekbalığı yok.', 'BU de-niz-DE kö-PEK-ba-lı-ğı YOK', 'لا يوجد سمك قرش في هذا البحر.', 'کۆسەماسی لەم دەریایەدا نییە.']),
  ]),
  ...pack('animals', 'b1', 'noun', [
    {
      ...w('ahtapot', 'ah-ta-POT', 'أخطبوط', 'هەشتپێ',
        ['Ahtapotun sekiz kolu vardır.', 'ah-ta-po-TUN se-KİZ ko-LU VAR-dır', 'للأخطبوط ثمانية أذرع.', 'هەشتپێ هەشت دەستی هەیە.']),
      review: KU_ANIMAL,
    },
    w('yengeç', 'yen-GEÇ', 'سلطعون', 'قرژاڵ',
      ['Kumda küçük bir yengeç yürüyordu.', 'kum-DA kü-ÇÜK BİR yen-GEÇ yü-rü-YOR-du', 'كان سلطعون صغير يمشي على الرمل.', 'قرژاڵێکی بچووک بەسەر لمەکەدا دەڕۆیشت.']),
    w('karides', 'ka-ri-DES', 'روبيان', 'میگوو',
      ['Tereyağında karides yaptık.', 'te-RE-ya-ğın-da ka-ri-DES yap-TIK', 'طبخنا الروبيان بالزبدة.', 'میگوومان بە کەرە لێنا.']),
    {
      ...w('midye', 'mid-YE', 'بلح البحر', 'میدیە',
        ['İzmir’de midye dolma meşhur.', 'iz-MİR-de mid-YE dol-MA meş-HUR', 'بلح البحر المحشي مشهور في إزمير.', 'میدیەی پڕکراو لە ئیزمیر بەناوبانگە.']),
      review: KU_ANIMAL,
    },
  ]),
];

export const LEX_B01_ANIMALS: VocabItem[] = [...FARM, ...WILD, ...BIRDS, ...SEA];
