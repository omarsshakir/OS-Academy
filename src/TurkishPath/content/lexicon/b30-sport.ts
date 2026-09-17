import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 30 — the words inside the games, not just around them:
 * basketball (`pota`, `ribaund`, `serbest atış`), volleyball (`smaç`,
 * `file`), swimming (`kulaç`, `kurbağalama`, `sırtüstü`), the gym
 * (`koşu bandı`, `esneme`, `sakatlık`) and Turkey's own national sport —
 * `yağlı güreş` and its `pehlivan`.
 */

const BALL_GAMES: VocabItem[] = [
  ...pack('sports', 'b1', 'noun', [
    w('pota', 'PO-ta', 'سلّة كرة السلة', 'سەبەتەی باسکەت',
      ['Topu potaya attı.', 'to-PU po-ta-YA at-TI', 'رمى الكرة في السلّة.', 'تۆپەکەی فڕێدایە ناو سەبەتەکە.']),
    {
      ...w('file', 'fi-LE', 'شبكة الملعب', 'تۆڕی یاری',
        ['Top fileye takıldı.', 'TOP fi-le-YE ta-kıl-DI', 'علقت الكرة بالشبكة.', 'تۆپەکە بە تۆڕەکەوە گیرا.']),
      note: b('وتُقال لكيس التسوّق الشبكي أيضاً: «file torba».', '«file torba» = توورەکەی تۆڕی.'),
    },
  ]),
  ...pack('sports', 'b2', 'noun', [
    w('smaç', 'SMAÇ', 'ضربة ساحقة', 'سماچ',
      ['Voleybolda smaç çok etkili.', 'vo-ley-bol-DA SMAÇ ÇOK et-ki-Lİ', 'الضربة الساحقة مؤثّرة جداً في الكرة الطائرة.', 'لە تۆپی بەفڕێدا سماچ زۆر کاریگەرە.']),
    w('serbest atış', 'ser-BEST a-tış', 'رمية حرّة', 'هاویشتنی ئازاد',
      ['Maçı serbest atışla kazandılar.', 'ma-ÇI ser-BEST a-tış-LA ka-zan-dı-LAR', 'فازوا بالمباراة برمية حرّة.', 'یارییەکەیان بە هاویشتنی ئازاد بردەوە.']),
  ]),
  ...reviewKurdish(pack('sports', 'c1', 'noun', [
    w('ribaund', 'ri-ba-UND', 'الارتداد في كرة السلة', 'گەڕانەوەی تۆپ',
      ['Ribaundları rakip takım aldı.', 'ri-ba-und-la-RI ra-KİP ta-KIM al-DI', 'استحوذ الفريق المنافس على الارتدادات.', 'تیپی بەرامبەر گەڕانەوەی تۆپەکانی بردەوە.']),
  ]), 'a borrowed term with no Sorani equivalent'),
];

const WATER_AND_GYM: VocabItem[] = [
  ...pack('sports', 'b1', 'noun', [
    w('koşu bandı', 'ko-ŞU ban-dı', 'جهاز المشي', 'دەزگای ڕاکردن',
      ['Her sabah koşu bandında yürüyor.', 'HER sa-BAH ko-ŞU ban-dın-DA yü-rü-YOR', 'يمشي على جهاز المشي كلّ صباح.', 'هەموو بەیانییەک لەسەر دەزگای ڕاکردن پیاسە دەکات.']),
  ]),
  ...pack('sports', 'b2', 'noun', [
    {
      ...w('kulaç', 'ku-LAÇ', 'ضربة سباحة؛ باع', 'باڵ',
        ['Havuzda yirmi kulaç attı.', 'ha-vuz-DA yir-Mİ ku-LAÇ at-TI', 'قطع عشرين ضربة سباحة في المسبح.', 'لە مەلەوانگەکەدا بیست باڵی هاویشت.']),
      note: b('وهي وحدة طول قديمة: مدى الذراعين المفتوحتين.', 'یەکەی پێوانەی کۆنیشە.'),
    },
    {
      ...w('esneme', 'es-ne-ME', 'إطالة العضلات؛ تثاؤب', 'کێشانەوەی ماسولکە',
        ['Koşudan önce esneme yaptı.', 'ko-şu-DAN ÖN-ce es-ne-ME yap-TI', 'قام بتمارين إطالة قبل الجري.', 'پێش ڕاکردن کێشانەوەی ماسولکەی کرد.']),
      note: b('من «esnemek» وهو يعني التثاؤب أيضاً — السياق يفصل بينهما.', '«esnemek» واتای خەواڵووبوونیشە.'),
    },
    {
      ...w('sakatlık', 'sa-kat-LIK', 'إصابة رياضية', 'برینداری',
        ['Sakatlık yüzünden maçı kaçırdı.', 'sa-kat-LIK yü-zün-DEN ma-ÇI ka-çır-DI', 'غاب عن المباراة بسبب الإصابة.', 'بەهۆی برینداریەوە یارییەکەی لەدەست دا.']),
      note: b('وتُقال للإعاقة الجسدية أيضاً في سياق آخر.', 'لە دەقێکی دیکەدا بۆ کەمئەندامیش.'),
    },
  ]),
  ...reviewKurdish(pack('sports', 'b2', 'noun', [
    w('kurbağalama', 'kur-ba-ğa-la-MA', 'سباحة الصدر', 'مەلەی بۆق',
      ['Kurbağalama yüzmeyi yeni öğrendi.', 'kur-ba-ğa-la-MA yüz-me-Yİ ye-Nİ öğ-ren-Dİ', 'تعلّم سباحة الصدر حديثاً.', 'تازە فێری مەلەی بۆق بووە.']),
    {
      ...w('sırtüstü', 'SIRT-üs-tü', 'سباحة الظهر؛ على الظهر', 'بە پشتەوە',
        ['Sırtüstü yüzmek daha kolay geliyor.', 'SIRT-üs-tü yüz-MEK da-HA ko-LAY ge-li-YOR', 'السباحة على الظهر تبدو أسهل.', 'مەلەکردن بە پشتەوە ئاسانتر دێتە بەرچاو.']),
      note: b('وتُقال للاستلقاء عامّةً: «sırtüstü yatmak».', 'بۆ ڕاکشانیش: «sırtüstü yatmak».'),
    },
  ]), 'Sorani swimming terms are descriptive'),
];

const WRESTLING: VocabItem[] = [
  ...pack('sports', 'b2', 'noun', [
    {
      ...w('yağlı güreş', 'yağ-LI gü-reş', 'المصارعة بالزيت', 'زۆرانبازیی چەورکراو',
        ['Yağlı güreş geleneksel bir spordur.', 'yağ-LI gü-REŞ ge-le-nek-SEL BİR spor-DUR', 'المصارعة بالزيت رياضة تقليدية.', 'زۆرانبازیی چەورکراو وەرزشێکی نەریتییە.']),
      note: b('الرياضة الوطنية التركية، وأشهر مهرجاناتها «Kırkpınar» في إدرنة.', 'وەرزشی نەتەوەیی تورکیایە.'),
    },
    w('pehlivan', 'peh-li-VAN', 'مصارع تقليدي', 'پاڵەوان',
      ['Güreşte pehlivanlar yarıştı.', 'gü-reş-TE peh-li-van-LAR ya-rış-TI', 'تنافس المصارعون في المصارعة.', 'لە زۆرانبازیدا پاڵەوانەکان کێبڕکێیان کرد.']),
  ]),
  ...reviewKurdish(pack('sports', 'c1', 'noun', [
    w('eskrim', 'es-KRİM', 'المبارزة بالسيف', 'شمشێربازی',
      ['Eskrim antrenmanına başladı.', 'es-KRİM ant-ren-ma-nı-NA baş-la-DI', 'بدأ تدريب المبارزة بالسيف.', 'دەستی بە ڕاهێنانی شمشێربازی کرد.']),
  ]), 'the Sorani term is descriptive'),
];

export const LEX_B30_SPORT: VocabItem[] = [...BALL_GAMES, ...WATER_AND_GYM, ...WRESTLING];
