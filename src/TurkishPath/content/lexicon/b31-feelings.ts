import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 31 — feelings the lexicon named only roughly: the
 * admiration of `hayranlık`, the comfort of `teselli`, the unease of
 * `tedirginlik`, and the three kinds of envy Turkish keeps apart —
 * `kin` (a grudge), `haset` (envy that wishes harm) and `gıpta` (envy
 * that wishes the same for itself).
 */

const FEELINGS: VocabItem[] = [
  ...pack('emotions', 'b1', 'noun', [
    {
      ...w('hayranlık', 'hay-ran-LIK', 'إعجاب شديد', 'سەرسامی',
        ['Öğretmenine büyük bir hayranlık duyuyor.', 'öğ-ret-me-ni-NE bü-YÜK BİR hay-ran-LIK du-yu-YOR', 'يكنّ إعجاباً كبيراً لمعلّمه.', 'سەرسامییەکی گەورەی بۆ مامۆستاکەی هەیە.']),
      note: b('«hayranlık duymak» يُعجب بـ؛ ومنها «hayran» المعجَب والمشجّع.', '«hayran» = سەرسام.'),
    },
  ]),
  ...pack('emotions', 'b2', 'noun', [
    {
      ...w('teselli', 'te-sel-Lİ', 'عزاء، مواساة', 'دڵنەوایی',
        ['Arkadaşının sözleri ona teselli oldu.', 'ar-ka-da-şı-NIN söz-le-Rİ o-NA te-sel-Lİ ol-DU', 'كانت كلمات صديقه عزاءً له.', 'قسەکانی هاوڕێکەی بوونە دڵنەوایی بۆی.']),
      note: b('«teselli etmek» يواسي؛ و«teselli ödülü» جائزة ترضية.', '«teselli ödülü» = خەڵاتی دڵنەوایی.'),
    },
    w('tedirginlik', 'te-dir-gin-LİK', 'قلق، انزعاج خفيف', 'نائارامی',
      ['Ortamda bir tedirginlik vardı.', 'or-tam-DA BİR te-dir-gin-LİK var-DI', 'كان في الجوّ شيء من القلق.', 'کەشەکە نائارامییەکی تێدا بوو.']),
    {
      ...w('kin', 'KİN', 'حقد، ضغينة', 'کینە',
        ['Yıllarca kin besledi.', 'yıl-lar-CA KİN bes-le-Dİ', 'أضمر الحقد سنوات.', 'بە ساڵان کینەی هەڵگرت.']),
      note: b('يُستعمل مع «tutmak» و«beslemek»: «kin tutmak» يحمل ضغينة.', 'لەگەڵ «tutmak» و «beslemek».'),
    },
  ]),
  ...reviewKurdish(pack('emotions', 'c1', 'noun', [
    {
      ...w('haset', 'ha-SET', 'حسد', 'حەسوودی',
        ['Başarısı bazılarında haset uyandırdı.', 'ba-şa-rı-SI BA-zı-la-rın-da ha-SET u-yan-dır-DI', 'أثار نجاحه حسد بعضهم.', 'سەرکەوتنەکەی حەسوودیی هەندێکی جۆشاند.']),
      note: b('أثقل من «kıskançlık» اليومية، وفيها تمنّي زوال النعمة.', 'قورسترە لە «kıskançlık».'),
    },
    {
      ...w('gıpta', 'gıp-TA', 'غبطة: إعجاب بلا تمنّي زوال', 'ئاواتخوازی',
        ['Onun sabrına gıpta ediyorum.', 'o-NUN sab-rı-NA gıp-TA e-di-YO-rum', 'أغبطه على صبره.', 'ئاواتی وەک ئارامیی ئەو دەخوازم.']),
      note: b('في مقابل «haset»: تمنّي المثل لنفسك دون أن تتمنّى زواله عن صاحبه.', 'بەرامبەر «haset».'),
    },
    {
      ...w('kıvanç', 'kı-VANÇ', 'اغتباط، فخر هادئ', 'شانازی',
        ['Öğrencilerinin başarısı ona kıvanç veriyor.', 'öğ-ren-ci-le-ri-NİN ba-şa-rı-SI o-NA kı-VANÇ ve-ri-YOR', 'يمنحه نجاح طلّابه اغتباطاً.', 'سەرکەوتنی قوتابییەکانی شانازیی پێدەبەخشێت.']),
      note: b('أهدأ من «gurur»، وتُستعمل في اللغة الرسمية: «kıvanç duymak».', 'لە «gurur» ئارامترە.'),
    },
  ]), 'Sorani draws these distinctions differently'),
];

export const LEX_B31_FEELINGS: VocabItem[] = FEELINGS;
