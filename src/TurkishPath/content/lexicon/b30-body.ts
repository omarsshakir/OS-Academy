import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 30 — how a body reports trouble: the three verbs Turkish
 * uses for three different pains (`uyuşmak` numb, `sızlamak` a steady
 * ache, `zonklamak` a throbbing one), plus `kramp`, `baygınlık`,
 * `mikrop`, `bandaj` and `şeker hastalığı`.
 */

const SENSATIONS: VocabItem[] = [
  ...pack('health', 'b2', 'verb', [
    {
      ...w('uyuşmak', 'u-yuş-MAK', 'يخدر، يتنمّل', 'کەڕبوون',
        ['Uzun oturunca ayağım uyuştu.', 'u-ZUN o-tu-run-CA a-ya-ĞIM u-yuş-TU', 'خدرت قدمي من طول الجلوس.', 'بەهۆی زۆر دانیشتنەوە پێم کەڕ بوو.']),
      note: b('ولها معنى آخر: الاتّفاق — «fiyatta uyuştuk» اتّفقنا على السعر.', 'واتای دیکە: ڕێککەوتن.'),
    },
    {
      ...w('sızlamak', 'sız-la-MAK', 'يؤلم ألماً خفيفاً مستمرّاً', 'ژانکردن',
        ['Dişim akşamdan beri sızlıyor.', 'di-ŞİM ak-şam-DAN be-Rİ sız-lı-YOR', 'سنّي يؤلمني منذ المساء.', 'ددانم لە ئێوارەوە ژان دەکات.']),
      note: b('ومجازياً للحزن: «içim sızladı» تألّم قلبي.', 'مەجازی: «içim sızladı».'),
    },
    {
      ...w('zonklamak', 'zonk-la-MAK', 'ينبض بالألم', 'لێدانی ژان',
        ['Başım zonkluyor.', 'ba-ŞIM zonk-lu-YOR', 'رأسي ينبض ألماً.', 'سەرم ژانێکی لێدەری هەیە.']),
      note: b('للألم النابض: الصداع والجرح المتورّم.', 'بۆ ژانی لێدەر.'),
    },
  ]),
];

const COMPLAINTS: VocabItem[] = [
  ...pack('health', 'b1', 'noun', [
    {
      ...w('kramp', 'KRAMP', 'تشنّج عضلي', 'گرژبوونەوەی ماسولکە',
        ['Yüzerken bacağına kramp girdi.', 'yü-zer-KEN ba-ca-ğı-NA KRAMP gir-Dİ', 'أصاب ساقه تشنّج أثناء السباحة.', 'کاتی مەلەکردن قاچی گرژ بووەوە.']),
      note: b('الفعل معها «girmek»: «kramp girdi» أصابه تشنّج.', 'لەگەڵ «girmek» بەکاردێت.'),
    },
    w('mikrop', 'mik-ROP', 'جرثومة', 'میکرۆب',
      ['Elleri yıkamak mikropları azaltır.', 'el-le-Rİ yı-ka-MAK mik-rop-la-RI a-zal-TIR', 'غسل اليدين يقلّل الجراثيم.', 'شوشتنی دەست میکرۆبەکان کەم دەکاتەوە.']),
    w('bandaj', 'ban-DAJ', 'ضمادة', 'باندەیج',
      ['Bileğine bandaj sardılar.', 'bi-le-ği-NE ban-DAJ sar-dı-LAR', 'لفّوا ضمادة حول معصمه.', 'باندەیجیان بە مەچەکی پێچایەوە.']),
    {
      ...w('şeker hastalığı', 'şe-KER has-ta-lı-ğı', 'مرض السكّري', 'نەخۆشیی شەکرە',
        ['Şeker hastalığı için düzenli beslenmek gerekiyor.', 'şe-KER has-ta-lı-ğı i-ÇİN dü-zen-Lİ bes-len-MEK ge-re-ki-YOR', 'يحتاج مرض السكّري إلى تغذية منتظمة.', 'نەخۆشیی شەکرە پێویستی بە خۆراکی ڕێکخراو هەیە.']),
      note: b('ويُقال في التقارير الطبّية «diyabet».', 'لە ڕاپۆرتی پزیشکیدا: «diyabet».'),
    },
  ]),
  ...reviewKurdish(pack('health', 'b2', 'noun', [
    w('baygınlık', 'bay-gın-LIK', 'إغماء', 'بێهۆشی',
      ['Sıcakta baygınlık geçirdi.', 'sı-cak-TA bay-gın-LIK ge-çir-Dİ', 'أصابه إغماء في الحرّ.', 'لە گەرمادا بێهۆش بوو.']),
  ]), 'the Sorani noun is formed differently'),
];

export const LEX_B30_BODY: VocabItem[] = [...SENSATIONS, ...COMPLAINTS];
