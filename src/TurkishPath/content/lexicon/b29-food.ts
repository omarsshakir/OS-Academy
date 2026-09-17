import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 29 — what is actually on a Turkish table: the breads
 * (`yufka`, `lavaş`, `bazlama`, `açma`), the street food (`kumpir`,
 * `kokoreç`), the home dishes (`kısır`, `mücver`, `pilaki`), the
 * sweets (`revani`), the spice shelf (`susam`, `kişniş`, `zerdeçal`,
 * `sumak`) and the two drinks that mark the seasons — winter `salep` and
 * the `rakı` on a fish table.
 */

const BREADS_AND_DISHES: VocabItem[] = [
  ...pack('food', 'a2', 'noun', [
    {
      ...w('kısır', 'kı-SIR', 'سلطة البرغل الناعم', 'کیسیر',
        ['Misafirlere kısır yaptı.', 'mi-sa-fir-le-RE kı-SIR yap-TI', 'أعدّت الكِسِر للضيوف.', 'کیسیری بۆ میوانەکان دروست کرد.']),
      note: b('ولنفس الكلمة معنى آخر: «عقيم»؛ ومنه «kısır döngü» الحلقة المفرغة.', 'واتای دیکە: نەزۆک؛ «kısır döngü».'),
    },
    w('susam', 'su-SAM', 'سمسم', 'کونجی',
      ['Simitin üstü susam kaplı.', 'si-mi-TİN üs-TÜ su-SAM kap-LI', 'سطح السميت مغطّى بالسمسم.', 'سەری سیمیتەکە بە کونجی داپۆشراوە.']),
  ]),
  ...pack('food', 'b1', 'noun', [
    {
      ...w('yufka', 'yuf-KA', 'رقاق العجين', 'نانی تەنک',
        ['Böreği yufkayla yaptı.', 'bö-re-Ğİ yuf-kay-LA yap-TI', 'صنع البوريك بالرقاق.', 'بۆرەکەکەی بە نانی تەنک دروست کرد.']),
      note: b('ومجازياً: «yufka yürekli» رقيق القلب سريع التأثّر.', 'مەجازی: «yufka yürekli».'),
    },
    w('lavaş', 'la-VAŞ', 'خبز اللواش', 'نانی لەواش',
      ['Dürümü lavaşa sardılar.', 'dü-rü-MÜ la-va-ŞA sar-dı-LAR', 'لفّوا الدوروم بخبز اللواش.', 'دوڕوومەکەیان بە نانی لەواش پێچایەوە.']),
    w('açma', 'aç-MA', 'معجّن طريّ مدوّر', 'ئاچما',
      ['Fırından sıcak açma aldık.', 'fı-rın-DAN sı-CAK aç-MA al-DIK', 'اشترينا معجّنات ساخنة من المخبز.', 'لە نانەواخانەکە ئاچمای گەرممان کڕی.']),
    w('kumpir', 'kum-PİR', 'بطاطا مشوية محشوّة', 'پەتاتەی پڕکراو',
      ['Sahilde kumpir yedik.', 'sa-hil-DE kum-PİR ye-DİK', 'أكلنا البطاطا المحشوّة على الشاطئ.', 'لە کەنار دەریادا پەتاتەی پڕکراومان خوارد.']),
  ]),
  ...reviewKurdish([
    ...pack('food', 'b2', 'noun', [
      w('bazlama', 'baz-la-MA', 'خبز الصاج السميك', 'نانی ساج',
        ['Köyde bazlama pişiriyorlar.', 'köy-DE baz-la-MA pi-şi-ri-YOR-lar', 'يخبزون خبز الصاج في القرية.', 'لە گوندەکەدا نانی ساج دەپێژن.']),
      w('mücver', 'müc-VER', 'أقراص الكوسا المقلية', 'مووجڤەر',
        ['Kabaktan mücver yaptık.', 'ka-bak-TAN müc-VER yap-TIK', 'صنعنا أقراص الكوسا المقلية.', 'لە کولەکە مووجڤەرمان دروست کرد.']),
      {
        ...w('kokoreç', 'ko-ko-REÇ', 'أمعاء الخروف المشوية', 'کۆکۆرێچ',
          ['Gece yarısı kokoreç yemeye gittik.', 'ge-CE ya-rı-SI ko-ko-REÇ ye-me-YE git-TİK', 'ذهبنا لأكل الكوكوريتش منتصف الليل.', 'نیوەشەو چووین بۆ خواردنی کۆکۆرێچ.']),
        note: b('من أشهر أكل الشارع الليلي في تركيا.', 'ناسراوترین خواردنی شەوانەی شەقامە.'),
      },
      w('revani', 're-va-Nİ', 'حلوى السميد بالشربات', 'ڕەڤانی',
        ['Tatlı olarak revani yaptı.', 'tat-LI o-la-RAK re-va-Nİ yap-TI', 'أعدّت الروَاني حلوى.', 'وەک شیرینی ڕەڤانی دروست کرد.']),
    ]),
    ...pack('food', 'c1', 'noun', [
      {
        ...w('pilaki', 'pi-la-Kİ', 'فاصولياء بزيت الزيتون تُؤكل باردة', 'پیلاکی',
          ['Fasulye pilaki soğuk yenir.', 'fa-sul-YE pi-la-Kİ so-ĞUK ye-NİR', 'تُؤكل فاصولياء البيلاكي باردة.', 'فاسۆلیای پیلاکی بە ساردی دەخورێت.']),
        note: b('طريقة طهي بزيت الزيتون والبصل، تُقدَّم باردة.', 'بە زەیتی زەیتوون و پیاز دروست دەکرێت.'),
      },
    ]),
  ], 'Turkish dishes have no Sorani names; the Turkish word is transliterated'),
];

const SPICE_SHELF: VocabItem[] = [
  ...pack('food', 'b1', 'noun', [
    w('sumak', 'su-MAK', 'سمّاق', 'سماق',
      ['Salataya sumak serpti.', 'sa-la-ta-YA su-MAK serp-Tİ', 'رشّ السمّاق على السلطة.', 'سماقی بەسەر زەڵاتەکەدا پرژاند.']),
    w('vanilya', 'va-NİL-ya', 'فانيلا', 'ڤانیلیا',
      ['Vanilyalı dondurma aldı.', 'va-NİL-ya-lı don-dur-MA al-DI', 'اشترى بوظة بالفانيلا.', 'بەستەنیی ڤانیلیای کڕی.']),
    w('kakao', 'ka-KA-o', 'كاكاو', 'کاکاو',
      ['Keke kakao ekledik.', 'ke-KE ka-KA-o ek-le-DİK', 'أضفنا الكاكاو إلى الكيك.', 'کاکاومان خستە ناو کێکەکەوە.']),
  ]),
  ...pack('food', 'b2', 'noun', [
    w('kişniş', 'kiş-NİŞ', 'كزبرة', 'گژنیز',
      ['Çorbaya biraz kişniş ekledi.', 'çor-ba-YA bi-RAZ kiş-NİŞ ek-le-Dİ', 'أضاف قليلاً من الكزبرة إلى الشوربة.', 'کەمێک گژنیزی خستە ناو شۆربەکەوە.']),
    w('zerdeçal', 'zer-de-ÇAL', 'كركم', 'زەردەچەوە',
      ['Zerdeçal yemeğe sarı renk verir.', 'zer-de-ÇAL ye-me-ĞE sa-RI RENK ve-RİR', 'يعطي الكركم الطعام لوناً أصفر.', 'زەردەچەوە ڕەنگی زەرد دەداتە خواردن.']),
  ]),
];

const TWO_DRINKS: VocabItem[] = [
  ...pack('drinks', 'b2', 'noun', [
    {
      ...w('salep', 'sa-LEP', 'سحلب', 'سەحلەب',
        ['Kışın sıcak salep içilir.', 'kı-ŞIN sı-CAK sa-LEP i-çi-LİR', 'يُشرب السحلب ساخناً في الشتاء.', 'لە زستاندا سەحلەبی گەرم دەخورێتەوە.']),
      note: b('مشروب شتوي من درنات السحلب، يُرشّ عليه القرفة.', 'خواردنەوەیەکی زستانەیە.'),
    },
    {
      ...w('rakı', 'ra-KI', 'عرق، مشروب اليانسون التركي', 'عەرەق',
        ['Rakı genellikle balıkla içilir.', 'ra-KI ge-NEL-lik-le ba-lık-LA i-çi-LİR', 'يُشرب العرق عادةً مع السمك.', 'عەرەق زۆرجار لەگەڵ ماسی دەخورێتەوە.']),
      note: b('مشروب كحولي باليانسون؛ ويسمّيه الأتراك مازحاً «aslan sütü» حليب الأسد.', 'خواردنەوەیەکی کحوولییە؛ بە گاڵتە «aslan sütü».'),
    },
  ]),
];

export const LEX_B29_FOOD: VocabItem[] = [...BREADS_AND_DISHES, ...SPICE_SHELF, ...TWO_DRINKS];
