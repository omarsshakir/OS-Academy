import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 22 — what goes wrong in a flat and what is said about it:
 * the leak, the damp, the mould, the blocked drain, the rust and the crack
 * in the ceiling, plus the fittings a tenant has to name when calling the
 * landlord — `boru`, `petek`, `şalter`, `menteşe`, `kapı kolu`, `stor`.
 */

const FITTINGS: VocabItem[] = [
  ...pack('house', 'a2', 'noun', [
    {
      ...w('boya', 'bo-YA', 'طلاء، دهان؛ صبغة', 'بۆیە',
        ['Duvarların boyası yer yer soyulmuş.', 'du-var-la-RIN bo-ya-SI YER YER so-yul-MUŞ', 'تقشّر طلاء الجدران في مواضع.', 'بۆیەی دیوارەکان لە چەند شوێنێک ڕووتاوەتەوە.']),
      note: b('تشمل كلّ ما يُلوَّن به: «saç boyası» صبغة الشعر، «ayakkabı boyası» ورنيش الحذاء.', '«saç boyası»، «ayakkabı boyası».'),
    },
    w('boru', 'bo-RU', 'أنبوب، ماسورة', 'بۆری',
      ['Mutfaktaki su borusu patladı.', 'mut-fak-ta-Kİ SU bo-ru-SU pat-la-DI', 'انفجرت ماسورة الماء في المطبخ.', 'بۆریی ئاوی چێشتخانەکە تەقییەوە.']),
  ]),
  ...pack('house', 'b1', 'noun', [
    w('kapı kolu', 'ka-PI ko-lu', 'مقبض الباب', 'دەسکی دەرگا',
      ['Kapı kolu elimde kaldı.', 'ka-PI ko-lu e-lim-DE kal-DI', 'بقي مقبض الباب في يدي.', 'دەسکی دەرگاکە لە دەستم مایەوە.']),
    {
      ...w('çatlak', 'çat-LAK', 'شقّ، شرخ', 'درز',
        ['Tavanda ince bir çatlak var.', 'ta-van-DA in-CE BİR çat-LAK VAR', 'في السقف شقّ رفيع.', 'لە بنمیچەکەدا درزێکی باریک هەیە.']),
      note: b('وتأتي صفةً: «çatlak bardak» كوب مشروخ؛ وعامّيةً لمن يُعدّ غريب الأطوار.', 'وەک ئاوەڵناویش: «çatlak bardak».'),
    },
  ]),
  ...pack('house', 'b2', 'noun', [
    w('çit', 'ÇİT', 'سياج', 'پەرژین',
      ['Bahçenin etrafına tahta çit çektik.', 'bah-çe-NİN et-ra-fı-NA tah-TA ÇİT çek-TİK', 'أقمنا سياجاً خشبياً حول الحديقة.', 'بە دەوری باخچەکەدا پەرژینی دارینمان لێدا.']),
  ]),
  ...reviewKurdish([
    ...pack('house', 'b2', 'noun', [
      {
        ...w('petek', 'pe-TEK', 'مشعاع التدفئة', 'ڕادیێتەر',
          ['Kalorifer petekleri ısınmıyor.', 'ka-lo-ri-FER pe-tek-le-Rİ I-sın-mı-yor', 'مشعاعات التدفئة لا تسخن.', 'ڕادیێتەرەکانی گەرمکەرەوە گەرم نابن.']),
        note: b('وهي عين الكلمة لقرص العسل: «bal peteği».', '«bal peteği» = شانەی هەنگوین.'),
      },
      w('şalter', 'şal-TER', 'قاطع كهربائي رئيسي', 'شاڵتەر',
        ['Şalteri indirip çalışmaya başladı.', 'şal-te-Rİ in-di-RİP ça-lış-ma-YA baş-la-DI', 'أنزل القاطع الكهربائي ثم بدأ العمل.', 'شاڵتەرەکەی داخست و دەستی بە کار کرد.']),
      w('menteşe', 'men-te-ŞE', 'مفصّلة الباب', 'مەنتەشە',
        ['Dolabın menteşesi gevşemiş.', 'do-la-BIN men-te-şe-Sİ gev-şe-MİŞ', 'ارتخت مفصّلة الخزانة.', 'مەنتەشەی دۆڵابەکە شل بووە.']),
      w('tente', 'ten-TE', 'مظلّة قماشية', 'سێبەری قوماش',
        ['Balkona yazlık bir tente taktırdık.', 'bal-ko-NA yaz-LIK BİR ten-TE tak-tır-DIK', 'ركّبنا مظلّة صيفية على الشرفة.', 'سێبەرێکی هاوینەمان بۆ بەلکۆنەکە دانا.']),
      w('stor', 'STOR', 'ستارة ملفوفة', 'پەردەی لوولکراوە',
        ['Güneş vurunca storu indiriyorum.', 'gü-NEŞ vu-run-CA sto-RU in-di-ri-YO-rum', 'أُنزل الستارة الملفوفة حين تضرب الشمس.', 'کاتێک خۆر لێی دەدات پەردە لوولکراوەکە دادەبەزێنم.']),
    ]),
  ], 'Sorani names for household fittings are largely borrowed and unsettled'),
];

const THINGS_GOING_WRONG: VocabItem[] = [
  ...pack('house', 'b2', 'noun', [
    w('küf', 'KÜF', 'عفن', 'کەڕووە',
      ['Banyonun köşesinde küf oluşmuş.', 'ban-yo-NUN kö-şe-sin-DE KÜF o-luş-MUŞ', 'تكوّن عفن في زاوية الحمّام.', 'لە گۆشەی حەمامەکەدا کەڕووە دروست بووە.']),
    {
      ...w('rutubet', 'ru-tu-BET', 'رطوبة الجدران', 'شێداری',
        ['Bodrumdaki rutubet duvarları bozuyor.', 'bod-rum-da-Kİ ru-tu-BET du-var-la-RI bo-zu-YOR', 'الرطوبة في القبو تفسد الجدران.', 'شێداریی ژێرزەمینەکە دیوارەکان خراپ دەکات.']),
      note: b('في مقابل «nem» رطوبة الهواء عامّةً؛ و«rutubet» ما يضرّ البناء والصحّة.', 'جیاوازە لە «nem» کە شێی هەوایە.'),
    },
  ]),
  ...pack('tools', 'b2', 'noun', [
    {
      ...w('pas', 'PAS', 'صدأ', 'ژەنگ',
        ['Bahçe kapısında pas lekeleri oluşmuş.', 'bah-ÇE ka-pı-sın-DA PAS le-ke-le-Rİ o-luş-MUŞ', 'تكوّنت بقع صدأ على باب الحديقة.', 'لەسەر دەرگای باخچەکە لەکەی ژەنگ دروست بووە.']),
      note: b('وللكلمة معنى رياضي: «pas vermek» يمرّر الكرة.', 'لە وەرزشدا: «pas vermek».'),
    },
  ]),
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('paslanmak', 'pas-lan-MAK', 'يصدأ', 'ژەنگ گرتن',
        ['Bisikletim yağmurda paslandı.', 'bi-sik-le-TİM yağ-mur-DA pas-lan-DI', 'صدئت درّاجتي في المطر.', 'دووچەرخەکەم لە بارانەکەدا ژەنگی گرت.']),
      note: b('ومجازياً لما ضعف بالإهمال: «İngilizcem paslandı».', 'مەجازی: «İngilizcem paslandı».'),
    },
  ]),
  ...pack('transportation', 'b1', 'noun', [
    w('yedek parça', 'ye-DEK par-ça', 'قطعة غيار', 'پارچەی یەدەگ',
      ['Bu model için yedek parça bulmak zor.', 'BU mo-DEL i-ÇİN ye-DEK par-ça bul-MAK ZOR', 'يصعب إيجاد قطع غيار لهذا الطراز.', 'دۆزینەوەی پارچەی یەدەگ بۆ ئەم مۆدێلە قورسە.']),
  ]),
  ...reviewKurdish([
    ...pack('house', 'b2', 'noun', [
      {
        ...w('sızıntı', 'sı-zın-TI', 'تسرّب', 'لێچوون',
          ['Çatıda su sızıntısı var.', 'ça-tı-DA SU sı-zın-tı-SI VAR', 'هناك تسرّب ماء في السقف.', 'لە سەربانەکەدا لێچوونی ئاو هەیە.']),
        note: b('ومجازياً لتسريب الأخبار: «bilgi sızıntısı».', 'مەجازی: «bilgi sızıntısı».'),
      },
      w('tıkanıklık', 'tı-ka-nık-LIK', 'انسداد', 'گیرچوون',
        ['Lavabodaki tıkanıklığı açtırdık.', 'la-va-bo-da-Kİ tı-ka-nık-lı-ĞI aç-tır-DIK', 'فتحنا الانسداد في المغسلة.', 'گیرچوونی دەستشۆرەکەمان کردەوە.']),
    ]),
    ...pack('house', 'c1', 'noun', [
      {
        ...w('izolasyon', 'i-zo-las-YON', 'عزل', 'ئیزۆلاسیۆن',
          ['Ses izolasyonu olmayan bir odada uyuyamıyorum.', 'SES i-zo-las-yo-NU ol-ma-YAN BİR o-da-DA u-yu-ya-MI-yo-rum', 'لا أستطيع النوم في غرفة بلا عزل صوتي.', 'لە ژوورێکی بێ ئیزۆلاسیۆنی دەنگدا ناتوانم بخەوم.']),
        note: b('الدخيل المرادف لـ«yalıtım».', 'هاوواتای «yalıtım».'),
      },
    ]),
    ...pack('tools', 'b2', 'noun', [
      w('kanca', 'kan-CA', 'خطّاف، كلّاب', 'چەنگاڵ',
        ['Halatı duvardaki kancaya taktı.', 'ha-la-TI du-var-da-Kİ kan-ca-YA tak-TI', 'علّق الحبل بالخطّاف في الجدار.', 'پەتەکەی بە چەنگاڵەکەی سەر دیوارەوە هەڵواسی.']),
    ]),
    ...pack('tools', 'c1', 'noun', [
      w('lehim', 'le-HİM', 'لحام معدني', 'لەحیم',
        ['Kopan teli lehimle birleştirdi.', 'ko-PAN te-Lİ le-him-LE bir-leş-tir-Dİ', 'وصل السلك المقطوع باللحام.', 'تەلە پچڕاوەکەی بە لەحیم لکاندەوە.']),
      w('mengene', 'men-ge-NE', 'ملزمة (منجلة)', 'مەنگەنە',
        ['Tahtayı mengeneye sıkıştırdı.', 'tah-ta-YI men-ge-ne-YE sı-kış-tır-DI', 'ثبّت اللوح في الملزمة.', 'تەختەکەی لە مەنگەنەکەدا توند کرد.']),
    ]),
  ], 'Sorani repair vocabulary is borrowed or descriptive and needs review'),
];

export const LEX_B22_REPAIR: VocabItem[] = [...FITTINGS, ...THINGS_GOING_WRONG];
