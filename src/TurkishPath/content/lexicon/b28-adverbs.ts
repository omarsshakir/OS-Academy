import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 28 — adverbs of degree, frequency and suddenness that fill
 * out what the function words already cover: `epeyce` and `fazlasıyla` for
 * how much, `sıkça`, `zaman zaman` and the pair `sık`/`seyrek` for how
 * often, `ansızın`, `apar topar` and `alelacele` for how fast — plus
 * `hele`, the little particle that means "especially" and "hold on" at
 * once.
 */

const DEGREE: VocabItem[] = [
  ...pack('function', 'b1', 'adverb', [
    {
      ...w('epeyce', 'e-pey-CE', 'إلى حدّ كبير، لا بأس به', 'تا ڕادەیەکی زۆر',
        ['Sınav epeyce zordu.', 'sı-NAV e-pey-CE zor-DU', 'كان الامتحان صعباً إلى حدّ كبير.', 'تاقیکردنەوەکە تا ڕادەیەکی زۆر قورس بوو.']),
      note: b('أخفّ من «çok» وأثقل من «biraz»؛ وتُقال «epey» أيضاً.', 'لە «çok» سووکترە و لە «biraz» قورستر.'),
    },
    {
      ...w('baştan', 'baş-TAN', 'من البداية', 'لە سەرەتاوە',
        ['Her şeyi baştan anlattı.', 'HER şe-Yİ baş-TAN an-lat-TI', 'روى كلّ شيء من البداية.', 'هەموو شتێکی لە سەرەتاوە گێڕایەوە.']),
      note: b('«baştan sona» من أوّله لآخره؛ و«baştan başlamak» يبدأ من جديد.', '«baştan sona»، «baştan başlamak».'),
    },
  ]),
  ...pack('function', 'b2', 'adverb', [
    {
      ...w('fazlasıyla', 'faz-la-sıy-LA', 'أكثر من كافٍ، بوفرة', 'زیاد لە پێویست',
        ['Bu para bize fazlasıyla yeter.', 'BU pa-RA bi-ZE faz-la-sıy-LA ye-TER', 'هذا المال يكفينا وزيادة.', 'ئەم پارەیە زیاد لە پێویست بەسمانە.']),
      note: b('من «fazla» الزائد؛ وتحمل معنى «وزيادة».', 'لە «fazla»ەوە.'),
    },
  ]),
  ...pack('function', 'b2', 'particle', [
    {
      ...w('hele', 'HE-le', 'خصوصاً؛ مهلاً', 'بەتایبەت',
        ['Hele bir dinle, sonra karar ver.', 'HE-le BİR din-LE SON-ra ka-RAR VER', 'اسمع أولاً ثم قرّر.', 'سەرەتا گوێ بگرە، پاشان بڕیار بدە.']),
      note: b('لها وجهان: «hele de yazın» خصوصاً في الصيف، و«hele bir gel» تعال أوّلاً فحسب.', 'دوو واتای هەیە: بەتایبەت؛ سەرەتا.'),
    },
  ]),
];

const FREQUENCY: VocabItem[] = [
  ...pack('function', 'b1', 'adverb', [
    {
      ...w('sıkça', 'sık-ÇA', 'كثيراً، على نحو متكرّر', 'زۆرجار',
        ['Bu hatayı sıkça yapıyorlar.', 'BU ha-ta-YI sık-ÇA ya-pı-YOR-lar', 'يرتكبون هذا الخطأ كثيراً.', 'ئەم هەڵەیە زۆرجار دەکەن.']),
      note: b('من «sık»؛ وأقوى منها التكرار «sık sık».', 'لە «sık»ەوە؛ «sık sık» بەهێزترە.'),
    },
    w('zaman zaman', 'za-MAN za-man', 'من حين لآخر', 'کات بەکات',
      ['Zaman zaman eski okuluma uğrarım.', 'za-MAN za-man es-Kİ o-ku-lu-MA uğ-ra-RIM', 'أمرّ على مدرستي القديمة من حين لآخر.', 'کات بەکات سەردانی قوتابخانە کۆنەکەم دەکەم.']),
  ]),
  ...pack('adjectives', 'b1', 'adjective', [
    {
      ...w('sık', 'SIK', 'كثيف؛ متكرّر', 'چڕ',
        ['Ormanın bu kısmı çok sık.', 'or-ma-NIN BU kıs-MI ÇOK SIK', 'هذا الجزء من الغابة كثيف جداً.', 'ئەم بەشەی دارستانەکە زۆر چڕە.']),
      opposite: ['seyrek'],
      note: b('ومكرّرةً تصير ظرفاً: «sık sık» كثيراً ما.', 'دووبارە: «sık sık» = زۆرجار.'),
    },
  ]),
  ...pack('adjectives', 'b2', 'adjective', [
    {
      ...w('seyrek', 'sey-REK', 'متباعد، قليل التكرار', 'کەم و دوور',
        ['Saçları yıllar içinde seyrekleşti.', 'saç-la-RI yıl-LAR i-çin-DE sey-rek-leş-Tİ', 'تخلخل شعره مع السنين.', 'قژی بە تێپەڕبوونی ساڵان کەم بووەوە.']),
      opposite: ['sık'],
    },
  ]),
  ...pack('function', 'b2', 'adverb', [
    {
      ...w('giderek', 'gi-de-REK', 'شيئاً فشيئاً، بالتدريج', 'وردە وردە',
        ['Hava giderek soğuyor.', 'ha-VA gi-de-REK so-ğu-YOR', 'يزداد الجوّ برودة شيئاً فشيئاً.', 'کەشەکە وردە وردە ساردتر دەبێت.']),
      note: b('مرادفها «gitgide»، وكلتاهما مع فعل يدلّ على تغيّر مستمرّ.', 'هاوواتای «gitgide».'),
    },
    w('gitgide', 'git-Gİ-de', 'شيئاً فشيئاً', 'هێدی هێدی',
      ['Gürültü gitgide arttı.', 'gü-rül-TÜ git-Gİ-de art-TI', 'ازداد الضجيج شيئاً فشيئاً.', 'ژاوەژاوەکە هێدی هێدی زیادی کرد.']),
  ]),
];

const SUDDENNESS: VocabItem[] = [
  ...pack('function', 'b2', 'adverb', [
    {
      ...w('ansızın', 'an-sı-ZIN', 'فجأة', 'لەناکاو',
        ['Kapı ansızın açıldı.', 'ka-PI an-sı-ZIN a-çıl-DI', 'انفتح الباب فجأة.', 'دەرگاکە لەناکاو کرایەوە.']),
      note: b('أدبية النبرة قليلاً؛ واليومية «birden» و«aniden».', 'لە «birden» ئەدەبیترە.'),
    },
    {
      ...w('apar topar', 'a-PAR to-par', 'على عجل وارتباك', 'بە پەلە و شڵەژاوی',
        ['Apar topar hastaneye gittik.', 'a-PAR to-par has-ta-ne-YE git-TİK', 'ذهبنا إلى المستشفى على عجل.', 'بە پەلە و شڵەژاوی چووینە نەخۆشخانە.']),
      note: b('تركيب مزدوج ثابت، ويحمل معنى الفوضى لا السرعة وحدها.', 'دەستەواژەیەکی جووتە و واتای شڵەژاویشی هەیە.'),
    },
  ]),
  ...pack('function', 'c1', 'adverb', [
    {
      ...w('alelacele', 'a-le-la-ce-LE', 'على عجالة', 'بە پەلەپەل',
        ['Raporu alelacele hazırlamış.', 'ra-po-RU a-le-la-ce-LE ha-zır-la-MIŞ', 'أعدّ التقرير على عجالة.', 'ڕاپۆرتەکەی بە پەلەپەل ئامادە کردووە.']),
      note: b('عربية الأصل («على العجلة»)، ولها نبرة انتقاد: عُمل بسرعة ورداءة.', 'ڕەخنەگرانەیە: بە پەلە و ناتەواو.'),
    },
    {
      ...w('peşinen', 'pe-şi-NEN', 'مقدّماً، سلفاً', 'پێشوەخت',
        ['Peşinen söyleyeyim, kolay olmayacak.', 'pe-şi-NEN söy-le-ye-YİM ko-LAY ol-ma-ya-CAK', 'أقولها سلفاً: لن يكون الأمر سهلاً.', 'پێشوەخت دەیڵێم، ئاسان نابێت.']),
      note: b('من «peşin»؛ وتُقال للحكم المسبق أيضاً: «peşinen reddetmek».', 'لە «peşin»ەوە.'),
    },
  ]),
];

export const LEX_B28_ADVERBS: VocabItem[] = [...DEGREE, ...FREQUENCY, ...SUDDENNESS];
