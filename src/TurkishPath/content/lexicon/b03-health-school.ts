import type { VocabItem } from '@/TurkishPath/types/content';
import { b, needsReview, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 03 — a doctor's visit in detail, and the school system.
 *
 * The A2 health words got a student to the pharmacy counter. These get them
 * through a hospital: the test (`tahlil` was there; `röntgen`, `tansiyon`,
 * `nabız` were not), the treatment (`serum`, `dikiş`, `alçı`), the diagnosis a
 * relative will be given (`diyabet`, `kalp krizi`, `kanser`) and the word for
 * going home (`taburcu olmak`).
 *
 * The school words name the Turkish system by its own stages — `anaokulu`,
 * `ilkokul`, `ortaokul`, `lise` — which do not map neatly onto Iraqi or Syrian
 * school years, so they are worth learning as names rather than translations.
 */

const HEALTH: VocabItem[] = [
  ...pack('health', 'a2', 'noun', [
    {
      ...w('diyet', 'di-YET', 'حمية غذائية', 'ڕژێمی خواردن',
        ['İki aydır diyet yapıyorum.', 'i-Kİ ay-DIR di-YET ya-pı-YO-rum', 'أتّبع حمية منذ شهرين.', 'دوو مانگە ڕژێمی خواردن دەگرم.']),
      collocations: ['diyet yapmak'],
    },
    w('vitamin', 'vi-ta-MİN', 'فيتامين', 'ڤیتامین',
      ['Portakal C vitamini açısından zengin.', 'por-ta-KAL CE vi-ta-mi-Nİ a-çı-sın-DAN zen-GİN', 'البرتقال غنيّ بفيتامين سي.', 'پرتەقاڵ دەوڵەمەندە بە ڤیتامین سی.']),
    {
      ...w('diş hekimi', 'DİŞ he-ki-mi', 'طبيب أسنان', 'دکتۆری ددان',
        ['Yarın diş hekimine gideceğim.', 'ya-RIN DİŞ he-ki-mi-NE gi-de-ce-ĞİM', 'سأذهب إلى طبيب الأسنان غداً.', 'سبەینێ دەچمە لای دکتۆری ددان.']),
      note: b('«hekim» كلمة رسمية للطبيب؛ وفي الكلام اليومي يُقال «dişçi».', 'لە قسەی ڕۆژانەدا «dişçi» دەوترێت.'),
    },
    w('eczacı', 'ec-za-CI', 'صيدلي', 'دەرمانساز',
      ['Eczacı ilacı nasıl kullanacağımı anlattı.', 'ec-za-CI i-la-CI na-SIL kul-la-na-ca-ğı-MI an-lat-TI', 'شرح لي الصيدلي كيف أستعمل الدواء.', 'دەرمانسازەکە ڕوونی کردەوە چۆن دەرمانەکە بەکاربهێنم.']),
  ]),
  ...pack('health', 'b1', 'noun', [
    w('röntgen', 'rönt-GEN', 'صورة أشعة', 'تیشک',
      ['Doktor kolumun röntgenini çekti.', 'dok-TOR ko-lu-MUN rönt-ge-ni-Nİ çek-Tİ', 'صوّر الطبيب ذراعي بالأشعة.', 'دکتۆرەکە تیشکی باڵمی گرت.']),
    {
      ...w('tansiyon', 'tan-si-YON', 'ضغط الدم', 'فشاری خوێن',
        ['Babamın tansiyonu yüksek.', 'ba-ba-MIN tan-si-yo-NU yük-SEK', 'ضغط دم أبي مرتفع.', 'فشاری خوێنی باوکم بەرزە.']),
      collocations: ['tansiyon ölçmek', 'yüksek tansiyon'],
    },
    {
      ...w('nabız', 'na-BIZ', 'نبض', 'لێدانی دڵ',
        ['Hemşire nabzımı ölçtü.', 'hem-şi-RE nab-zı-MI ölç-TÜ', 'قاست الممرّضة نبضي.', 'پەرستارەکە لێدانی دڵمی پێوا.']),
      note: b('تسقط الحركة مع اللاحقة: «nabız» ← «nabzım»، «nabzı».', 'بزوێن دەکەوێت لەگەڵ پاشگر: nabız ← nabzım.'),
    },
    w('iltihap', 'il-ti-HAP', 'التهاب', 'هەوکردن',
      ['Boğazımda iltihap var.', 'bo-ğa-zım-DA il-ti-HAP VAR', 'عندي التهاب في الحلق.', 'گەرووم هەوی کردووە.']),
    w('enfeksiyon', 'en-fek-si-YON', 'عدوى، تلوّث جرثومي', 'هەوکردنی میکرۆبی',
      ['Yara enfeksiyon kaptı.', 'ya-RA en-fek-si-YON kap-TI', 'تلوّث الجرح.', 'برینەکە میکرۆبی گرت.']),
    {
      ...w('antibiyotik', 'an-ti-bi-yo-TİK', 'مضادّ حيوي', 'دژەزیندەیی',
        ['Doktor antibiyotik yazdı.', 'dok-TOR an-ti-bi-yo-TİK yaz-DI', 'وصف الطبيب مضادّاً حيوياً.', 'دکتۆرەکە دژەزیندەیی نووسی.']),
      note: b('الدواء «يُكتب» في التركية: «doktor ilaç yazdı» = وصف الطبيب دواءً.', 'دەرمان «دەنووسرێت»: «doktor ilaç yazdı».'),
    },
    w('serum', 'se-RUM', 'محلول وريدي', 'سیروم',
      ['Hastaya serum taktılar.', 'has-ta-YA se-RUM tak-tı-LAR', 'علّقوا للمريض محلولاً وريدياً.', 'سیرومیان بۆ نەخۆشەکە دانا.']),
    {
      ...w('dikiş', 'di-KİŞ', 'غُرزة جراحية؛ خياطة', 'دروومان',
        ['Yarasına üç dikiş atıldı.', 'ya-ra-sı-NA ÜÇ di-KİŞ a-tıl-DI', 'خيطوا جرحه ثلاث غرز.', 'سێ دروومانیان لە برینەکەی دا.']),
      note: b('معنى آخر عام: «الخياطة» — «dikiş makinesi» ماكينة خياطة.', 'واتای تر: دوورین — «dikiş makinesi».'),
    },
    w('alçı', 'al-ÇI', 'جبس', 'گەچ',
      ['Kırık kolu alçıya aldılar.', 'kı-RIK ko-LU al-çı-YA al-dı-LAR', 'وضعوا الذراع المكسورة في الجبس.', 'باڵە شکاوەکەیان خستە گەچەوە.']),
    {
      ...w('burkulma', 'bur-kul-MA', 'التواء', 'بادانی جومگە',
        ['Ayak bileğinde burkulma var.', 'a-YAK bi-le-ğin-DE bur-kul-MA VAR', 'عنده التواء في كاحله.', 'گوزەرەی پێی بادراوە.']),
      review: needsReview('Sorani medical term for a sprain unconfirmed — needs a native reader.'),
    },
    w('yanık', 'ya-NIK', 'حرق (إصابة)', 'سووتاوی',
      ['Elimde küçük bir yanık var.', 'e-lim-DE kü-ÇÜK BİR ya-NIK VAR', 'في يدي حرق صغير.', 'سووتاوییەکی بچووک لە دەستمدایە.']),
    {
      ...w('zehirlenme', 'ze-hir-len-ME', 'تسمّم', 'ژەهراوی بوون',
        ['Yemekten zehirlenme geçirdi.', 'ye-mek-TEN ze-hir-len-ME ge-çir-Dİ', 'أُصيب بتسمّم غذائي.', 'لە خواردنەوە ژەهراوی بوو.']),
      collocations: ['gıda zehirlenmesi'],
    },
    {
      ...w('diyabet', 'di-ya-BET', 'داء السكّري', 'نەخۆشی شەکرە',
        ['Dedemde diyabet var.', 'de-dem-DE di-ya-BET VAR', 'جدّي مصاب بالسكّري.', 'باپیرم نەخۆشی شەکرەی هەیە.']),
      note: b('يُقال في الكلام اليومي أيضاً «şeker hastalığı».', 'لە قسەی ڕۆژانەدا «şeker hastalığı».'),
    },
    {
      ...w('kalp krizi', 'KALP kri-zi', 'نوبة قلبية', 'جەڵتەی دڵ',
        ['Amcam geçen ay kalp krizi geçirdi.', 'am-CAM ge-ÇEN AY KALP kri-Zİ ge-çir-Dİ', 'أُصيب عمّي بنوبة قلبية الشهر الماضي.', 'مامم مانگی ڕابردوو جەڵتەی دڵی لێدا.']),
      note: b('الفعل هو «geçirmek»: «kalp krizi geçirmek».', 'کردارەکە «geçirmek»ە: «kalp krizi geçirmek».'),
    },
    w('kanser', 'kan-SER', 'سرطان', 'شێرپەنجە',
      ['Sigara kansere yol açar.', 'si-ga-RA kan-se-RE YOL a-ÇAR', 'التدخين يؤدّي إلى السرطان.', 'جگەرە دەبێتە هۆی شێرپەنجە.']),
    w('egzersiz', 'eg-zer-SİZ', 'تمارين رياضية', 'ڕاهێنانی جەستەیی',
      ['Doktor her gün egzersiz yapmamı söyledi.', 'dok-TOR HER GÜN eg-zer-SİZ yap-ma-MI söy-le-Dİ', 'قال الطبيب إن عليّ ممارسة التمارين كل يوم.', 'دکتۆرەکە گوتی ڕۆژانە ڕاهێنان بکەم.']),
  ]),
  ...pack('health', 'a2', 'verb', [
    w('hastalanmak', 'has-ta-lan-MAK', 'يمرض', 'نەخۆش کەوتن',
      ['Soğukta kaldım, hastalandım.', 'so-ğuk-TA kal-DIM has-ta-lan-DIM', 'بقيت في البرد فمرضت.', 'لە سەرما مامەوە و نەخۆش کەوتم.']),
  ]),
  ...pack('health', 'b1', 'verb', [
    {
      ...w('bayılmak', 'ba-yıl-MAK', 'يُغمى عليه', 'بێهۆش بوون',
        ['Sıcaktan bayıldı.', 'sı-cak-TAN ba-yıl-DI', 'أُغمي عليه من الحرّ.', 'لە گەرما بێهۆش بوو.']),
      note: b('مجازاً مع «-e / -a»: «bu yemeğe bayılıyorum» = أعشق هذا الطعام.', 'بە مەجاز: «bu yemeğe bayılıyorum» = زۆرم خۆش دەوێت.'),
    },
    w('kanamak', 'ka-na-MAK', 'ينزف', 'خوێن بەربوون',
      ['Dişetim kanıyor.', 'di-şe-TİM ka-nı-YOR', 'لثّتي تنزف.', 'پووکم خوێنی لێدێت.']),
    w('şişmek', 'şiş-MEK', 'يتورّم، ينتفخ', 'ئاوسان',
      ['Ayağım şişti.', 'a-ya-ĞIM şiş-Tİ', 'تورّمت قدمي.', 'پێم ئاوسا.']),
    w('taburcu olmak', 'ta-bur-CU ol-mak', 'يغادر المستشفى بعد العلاج', 'لە نەخۆشخانە دەرچوون',
      ['Annem yarın taburcu olacak.', 'an-NEM ya-RIN ta-bur-CU o-la-CAK', 'ستخرج أمي من المستشفى غداً.', 'دایکم سبەینێ لە نەخۆشخانە دەردەچێت.']),
  ]),
];

const SCHOOLING: VocabItem[] = [
  ...pack('school', 'a2', 'noun', [
    w('ders programı', 'DERS prog-ra-mı', 'جدول الحصص', 'خشتەی وانەکان',
      ['Yeni ders programı panoya asıldı.', 'ye-Nİ DERS prog-ra-MI pa-no-YA a-sıl-DI', 'عُلّق جدول الحصص الجديد على اللوحة.', 'خشتەی نوێی وانەکان بە تابلۆکەدا هەڵواسرا.']),
    w('lise', 'li-SE', 'مدرسة ثانوية', 'ئامادەیی',
      ['Kızım liseye başladı.', 'kı-ZIM li-se-YE baş-la-DI', 'بدأت ابنتي الدراسة الثانوية.', 'کچەکەم دەستی بە ئامادەیی کرد.']),
    w('ortaokul', 'or-TA-o-kul', 'مدرسة متوسطة', 'ناوەندی',
      ['Oğlum ortaokulda okuyor.', 'oğ-LUM or-TA-o-kul-da o-ku-YOR', 'ابني يدرس في المتوسطة.', 'کوڕەکەم لە ناوەندی دەخوێنێت.']),
    w('ilkokul', 'İLK-o-kul', 'مدرسة ابتدائية', 'سەرەتایی',
      ['İlkokul evimize çok yakın.', 'İLK-o-kul e-vi-mi-ZE ÇOK ya-KIN', 'المدرسة الابتدائية قريبة جداً من بيتنا.', 'قوتابخانەی سەرەتایی زۆر نزیکە لە ماڵەکەمان.']),
    w('anaokulu', 'a-NA-o-ku-lu', 'روضة أطفال', 'باخچەی ساوایان',
      ['Küçük oğlum anaokuluna gidiyor.', 'kü-ÇÜK oğ-LUM a-NA-o-ku-lu-na gi-di-YOR', 'يذهب ابني الصغير إلى الروضة.', 'کوڕە بچووکەکەم دەچێتە باخچەی ساوایان.']),
  ]),
  ...pack('school', 'b1', 'noun', [
    {
      ...w('yazılı', 'ya-zı-LI', 'امتحان كتابي', 'تاقیکردنەوەی نووسین',
        ['Yarın matematik yazılısı var.', 'ya-RIN ma-te-ma-TİK ya-zı-lı-SI VAR', 'غداً امتحان كتابي في الرياضيات.', 'سبەینێ تاقیکردنەوەی نووسینی بیرکاری هەیە.']),
      opposite: ['sözlü'],
    },
    {
      ...w('sözlü', 'söz-LÜ', 'امتحان شفهي', 'تاقیکردنەوەی زارەکی',
        ['Tarih sözlüsünden yüksek not aldım.', 'ta-RİH söz-lü-sün-DEN yük-SEK NOT al-DIM', 'حصلت على علامة عالية في الامتحان الشفهي للتاريخ.', 'لە تاقیکردنەوەی زارەکی مێژوودا نمرەی بەرزم وەرگرت.']),
      opposite: ['yazılı'],
    },
    w('kreş', 'KREŞ', 'حضانة أطفال', 'دایەنگە',
      ['Bebeği sabahları kreşe bırakıyoruz.', 'be-be-Ğİ sa-bah-la-RI kre-ŞE bı-ra-kı-YO-ruz', 'نترك الطفل في الحضانة صباحاً.', 'بەیانیان منداڵە ساواکە لە دایەنگە جێدەهێڵین.']),
  ]),
  ...pack('university', 'b1', 'noun', [
    w('akademisyen', 'a-ka-de-mis-YEN', 'أكاديمي', 'ئەکادیمی',
      ['Babası üniversitede akademisyen.', 'ba-ba-SI ü-ni-ver-si-te-DE a-ka-de-mis-YEN', 'والده أكاديمي في الجامعة.', 'باوکی ئەکادیمییە لە زانکۆ.']),
    w('rektör', 'rek-TÖR', 'رئيس الجامعة', 'سەرۆکی زانکۆ',
      ['Rektör mezuniyet töreninde konuştu.', 'rek-TÖR me-zu-ni-YET tö-re-nin-DE ko-nuş-TU', 'تحدّث رئيس الجامعة في حفل التخرّج.', 'سەرۆکی زانکۆ لە ئاهەنگی دەرچوونەکەدا قسەی کرد.']),
    w('dekan', 'de-KAN', 'عميد الكلية', 'ڕاگر',
      ['Dekanla görüşmek için randevu aldım.', 'de-kan-LA gö-rüş-MEK i-ÇİN ran-de-VU al-DIM', 'أخذت موعداً لمقابلة عميد الكلية.', 'کاتم وەرگرت بۆ بینینی ڕاگر.']),
    w('kampüs', 'kam-PÜS', 'حرم جامعي', 'کەمپەس',
      ['Kampüste yürümeyi seviyorum.', 'kam-püs-TE yü-rü-me-Yİ se-vi-YO-rum', 'أحبّ المشي في الحرم الجامعي.', 'حەز دەکەم لە کەمپەسەکەدا پیاسە بکەم.']),
    w('laboratuvar', 'la-bo-ra-tu-VAR', 'مختبر', 'تاقیگە',
      ['Deneyleri laboratuvarda yapıyoruz.', 'de-ney-le-Rİ la-bo-ra-tu-var-DA ya-pı-YO-ruz', 'نجري التجارب في المختبر.', 'تاقیکردنەوەکان لە تاقیگەکەدا دەکەین.']),
  ]),
];

export const LEX_B03_HEALTH_SCHOOL: VocabItem[] = [...HEALTH, ...SCHOOLING];
