import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 28 — physical verbs the lexicon was still missing: what a
 * hand does to things (`silkelemek`, `düğümlemek`, `kazımak`,
 * `parlatmak`, `cilalamak`, `dilimlemek`, `savurmak`) and what happens to
 * bodies and objects (`sarsmak`, `devirmek`, `kıvrılmak`, `emeklemek`,
 * `tutuşmak`, `bastırmak`).
 */

const HANDS: VocabItem[] = [
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('dilimlemek', 'di-lim-le-MEK', 'يقطّع شرائح', 'پارچەپارچەکردن',
        ['Ekmeği ince ince dilimledi.', 'ek-me-Ğİ in-CE in-ce di-lim-le-Dİ', 'قطّع الخبز شرائح رفيعة.', 'نانەکەی بە پارچەی باریک بڕییەوە.']),
      note: b('من «dilim» الشريحة؛ وأعمّ منها «doğramak» يفرم.', 'لە «dilim»ەوە؛ فراوانترەکەی «doğramak».'),
    },
    {
      ...w('emeklemek', 'e-mek-le-MEK', 'يحبو', 'خشانەوە',
        ['Bebek emeklemeye başladı.', 'be-BEK e-mek-le-me-YE baş-la-DI', 'بدأ الطفل يحبو.', 'منداڵەکە دەستی بە خشانەوە کرد.']),
      note: b('ومجازياً لما هو في بداياته: «sektör henüz emekliyor».', 'مەجازی: «henüz emekliyor».'),
    },
  ]),
  ...pack('verbs', 'b2', 'verb', [
    w('silkelemek', 'sil-ke-le-MEK', 'ينفض', 'تەکاندن',
      ['Halıyı balkonda silkeledi.', 'ha-lı-YI bal-kon-DA sil-ke-le-Dİ', 'نفض السجّادة في الشرفة.', 'فەرشەکەی لە بەلکۆنەکەدا تەکاند.']),
    {
      ...w('savurmak', 'sa-vur-MAK', 'يقذف بعنف؛ يبدّد', 'هاویشتن',
        ['Çantasını öfkeyle yere savurdu.', 'çan-ta-sı-NI öf-key-LE ye-RE sa-vur-DU', 'قذف حقيبته أرضاً بغضب.', 'جانتاکەی بە تووڕەییەوە هاویشتە زەوی.']),
      note: b('وللتبذير أيضاً: «para savurmak» يبدّد المال.', 'بۆ بەفیڕۆدانیش: «para savurmak».'),
    },
    {
      ...w('kazımak', 'ka-zı-MAK', 'يحكّ، يكشط', 'هەڵکۆڵین',
        ['Duvardaki eski boyayı kazıdı.', 'du-var-da-Kİ es-Kİ bo-ya-YI ka-zı-DI', 'كشط الطلاء القديم عن الجدار.', 'بۆیە کۆنەکەی سەر دیوارەکەی هەڵکۆڵی.']),
      note: b('ومنها حلق الشعر: «saçını kazıtmak».', '«saçını kazıtmak» = تەواو تاشین.'),
    },
    w('parlatmak', 'par-lat-MAK', 'يلمّع', 'بریسکەدارکردن',
      ['Ayakkabılarını parlattı.', 'a-yak-ka-bı-la-rı-NI par-lat-TI', 'لمّع حذاءه.', 'پێڵاوەکانی بریسکەدار کردن.']),
  ]),
  ...reviewKurdish(pack('verbs', 'c1', 'verb', [
    w('düğümlemek', 'dü-ğüm-le-MEK', 'يعقد', 'گرێدان',
      ['İpin ucunu düğümledi.', 'i-PİN u-cu-NU dü-ğüm-le-Dİ', 'عقد طرف الحبل.', 'سەری پەتەکەی گرێ دا.']),
    w('cilalamak', 'ci-la-la-MAK', 'يصقل، يطلي بالورنيش', 'جلادان',
      ['Masayı zımparalayıp cilaladı.', 'ma-sa-YI zım-pa-ra-la-YIP ci-la-la-DI', 'صنفر الطاولة ثم صقلها.', 'مێزەکەی سەمبادە کرد و جلای دا.']),
  ]), 'Sorani craft verbs are regional'),
];

const FORCES: VocabItem[] = [
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('sarsmak', 'sars-MAK', 'يهزّ', 'ڕاوەشاندن',
        ['Deprem bütün şehri sarstı.', 'dep-REM bü-TÜN şeh-Rİ sars-TI', 'هزّ الزلزال المدينة كلّها.', 'بوومەلەرزەکە هەموو شارەکەی ڕاوەشاند.']),
      note: b('ومجازياً للصدمة: «haber onu derinden sarstı».', 'مەجازی: «derinden sarstı».'),
    },
    {
      ...w('devirmek', 'de-vir-MEK', 'يقلب، يُسقط', 'ڕووخاندن',
        ['Rüzgâr ağacı devirdi.', 'rüz-GÂR a-ğa-CI de-vir-Dİ', 'أسقطت الريح الشجرة.', 'بایەکە دارەکەی ڕووخاند.']),
      note: b('وللسياسة: «hükümeti devirmek» يُسقط حكومة.', 'لە سیاسەتدا: «hükümeti devirmek».'),
    },
    {
      ...w('kıvrılmak', 'kıv-rıl-MAK', 'يلتفّ، ينكمش', 'لوولبوونەوە',
        ['Kedi koltukta kıvrılıp uyudu.', 'ke-Dİ kol-tuk-TA kıv-rı-LIP u-yu-DU', 'تكوّرت القطّة على الكنبة ونامت.', 'پشیلەکە لەسەر قەنەفەکە خۆی گلۆر کردەوە و خەوت.']),
      note: b('وللطريق المتعرّج: «yol dağda kıvrılıyor».', 'بۆ ڕێگای پێچاوپێچ.'),
    },
    {
      ...w('tutuşmak', 'tu-tuş-MAK', 'يشتعل', 'ئاگرگرتن',
        ['Kuru otlar hemen tutuştu.', 'ku-RU ot-LAR he-MEN tu-tuş-TU', 'اشتعلت الأعشاب الجافّة فوراً.', 'گیا وشکەکان دەستبەجێ ئاگریان گرت.']),
      note: b('ولها معنى آخر: «el ele tutuşmak» يمسكان بأيدي بعضهما.', 'واتای دیکە: «el ele tutuşmak».'),
    },
    {
      ...w('bastırmak', 'bas-tır-MAK', 'يكبت، يقمع؛ يضغط على', 'چەوساندنەوە',
        ['Gülmesini zor bastırdı.', 'gül-me-si-Nİ ZOR bas-tır-DI', 'كتم ضحكته بصعوبة.', 'بە زەحمەت پێکەنینەکەی خنکاند.']),
      note: b('وللجرح: «yarayı bastırmak» يضغط على الجرح؛ وللتمرّد: «isyanı bastırmak».', 'بۆ برینیش: «yarayı bastırmak».'),
    },
  ]),
];

export const LEX_B28_VERBS: VocabItem[] = [...HANDS, ...FORCES];
