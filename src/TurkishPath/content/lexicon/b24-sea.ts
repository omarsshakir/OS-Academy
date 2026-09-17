import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 24 — the sea, which surrounds Turkey on three sides and
 * was missing from the lexicon almost entirely: the boats themselves
 * (`gemi`, `tekne`, `kayık`, `sandal`, `yelkenli`), what they are made of
 * and who sails them (`güverte`, `kamara`, `tayfa`, `mürettebat`,
 * `denizci`), and what the water does (`akıntı`, `gelgit`).
 *
 * Sorani has one general word where Turkish distinguishes several kinds of
 * boat, so those entries are described and flagged for review.
 */

const BOATS: VocabItem[] = [
  ...pack('transportation', 'a2', 'noun', [
    {
      ...w('gemi', 'ge-Mİ', 'سفينة', 'کەشتی',
        ['Gemi limandan sabah kalktı.', 'ge-Mİ li-man-DAN sa-BAH kalk-TI', 'أقلعت السفينة من الميناء صباحاً.', 'کەشتییەکە بەیانی لە بەندەرەکە بەڕێکەوت.']),
      note: b('الكبيرة من المراكب؛ وأصغر منها «tekne» ثم «kayık».', 'گەورەترینیانە؛ دواتر «tekne» و «kayık».'),
    },
  ]),
  ...reviewKurdish([
    ...pack('transportation', 'b1', 'noun', [
      w('tekne', 'tek-NE', 'قارب، مركب', 'بەلەم',
        ['Hafta sonu tekneyle adaya gittik.', 'haf-TA so-NU tek-ney-LE a-da-YA git-TİK', 'ذهبنا إلى الجزيرة بالقارب في عطلة الأسبوع.', 'کۆتایی هەفتە بە بەلەم چووینە دوورگەکە.']),
      w('kayık', 'ka-YIK', 'زورق صغير', 'بەلەمی بچووک',
        ['Gölde kayık kiraladık.', 'göl-DE ka-YIK ki-ra-la-DIK', 'استأجرنا زورقاً في البحيرة.', 'لە دەریاچەکەدا بەلەمێکی بچووکمان بە کرێ گرت.']),
    ]),
    ...pack('transportation', 'b2', 'noun', [
      {
        ...w('sandal', 'san-DAL', 'قارب تجديف', 'بەلەمی سەوڵدار',
          ['Balıkçı sandalını kıyıya çekti.', 'ba-lık-ÇI san-da-lı-NI kı-yı-YA çek-Tİ', 'سحب الصيّاد قاربه إلى الشاطئ.', 'ماسیگرەکە بەلەمەکەی ڕاکێشایە کەنارەکە.']),
        note: b('يُحرَّك بالمجاديف؛ ومنه «sandal ağacı» شجر الصندل، وهي كلمة أخرى.', 'بە سەوڵ دەجوڵێت.'),
      },
      w('yelkenli', 'yel-ken-Lİ', 'مركب شراعي', 'بەلەمی چەتردار',
        ['Ufukta bir yelkenli göründü.', 'u-fuk-TA BİR yel-ken-Lİ gö-rün-DÜ', 'ظهر مركب شراعي في الأفق.', 'لە ئاسۆدا بەلەمێکی چەتردار دەرکەوت.']),
    ]),
  ], 'Sorani uses one general word where Turkish names several kinds of boat'),
];

const ON_BOARD: VocabItem[] = reviewKurdish([
  ...pack('travel', 'b2', 'noun', [
    w('güverte', 'gü-ver-TE', 'سطح السفينة', 'سەربانی کەشتی',
      ['Yolcular güvertede güneşleniyor.', 'yol-cu-LAR gü-ver-te-DE gü-neş-le-ni-YOR', 'يتشمّس الركّاب على سطح السفينة.', 'گەشتیارەکان لەسەر سەربانی کەشتییەکە خۆیان لە خۆر دەدەن.']),
    w('kamara', 'ka-ma-RA', 'مقصورة في السفينة', 'ژووری کەشتی',
      ['Kamaramız alt katta.', 'ka-ma-ra-MIZ ALT kat-TA', 'مقصورتنا في الطابق السفلي.', 'ژوورەکەمان لە نهۆمی خوارەوەیە.']),
    w('can yeleği', 'CAN ye-le-ği', 'سترة النجاة', 'جلی ڕزگاربوون',
      ['Teknede herkes can yeleği giydi.', 'tek-ne-DE her-KES CAN ye-le-Ği giy-Dİ', 'ارتدى الجميع سترات النجاة في القارب.', 'لە بەلەمەکەدا هەموان جلی ڕزگاربوونیان لەبەر کرد.']),
  ]),
  ...pack('travel', 'c1', 'noun', [
    w('mürettebat', 'mü-ret-te-BAT', 'طاقم السفينة أو الطائرة', 'کارمەندانی کەشتی',
      ['Uçağın mürettebatı yolcuları karşıladı.', 'u-ça-ĞIN mü-ret-te-ba-TI yol-cu-la-RI kar-şı-la-DI', 'استقبل طاقم الطائرة الركّاب.', 'کارمەندانی فڕۆکەکە پێشوازییان لە گەشتیارەکان کرد.']),
  ]),
  ...pack('work', 'b1', 'noun', [
    w('denizci', 'de-niz-Cİ', 'بحّار', 'دەریاوان',
      ['Babası uzun yıllar denizci olarak çalıştı.', 'ba-ba-SI u-ZUN yıl-LAR de-niz-Cİ o-la-RAK ça-lış-TI', 'عمل أبوه بحّاراً سنوات طويلة.', 'باوکی ساڵانێکی زۆر وەک دەریاوان کاری کرد.']),
  ]),
  ...pack('work', 'b2', 'noun', [
    w('dalgıç', 'dal-GIÇ', 'غوّاص', 'مەلەوانی قووڵایی',
      ['Dalgıçlar deniz dibinde çalışıyor.', 'dal-gıç-LAR de-NİZ di-bin-DE ça-lı-şı-YOR', 'يعمل الغوّاصون في قاع البحر.', 'مەلەوانانی قووڵایی لە بنی دەریادا کار دەکەن.']),
  ]),
  ...pack('work', 'c1', 'noun', [
    {
      ...w('tayfa', 'tay-FA', 'بحّارة السفينة', 'کرێکارانی کەشتی',
        ['Kaptan tayfaya emir verdi.', 'kap-TAN tay-fa-YA e-MİR ver-Dİ', 'أصدر الربّان أمراً للبحّارة.', 'کاپتنەکە فەرمانی بە کرێکارانی کەشتییەکە دا.']),
      note: b('وعامّيةً للجماعة والأصحاب: «bizim tayfa» شلّتنا.', 'بە خۆماڵی: «bizim tayfa» = کۆمەڵەکەمان.'),
    },
  ]),
], 'Sorani maritime vocabulary is descriptive and unsettled');

const THE_WATER: VocabItem[] = [
  ...pack('nature', 'b1', 'noun', [
    {
      ...w('akıntı', 'a-kın-TI', 'تيّار مائي', 'ڕەوی ئاو',
        ['Akıntı bizi kıyıdan uzaklaştırdı.', 'a-kın-TI bi-Zİ kı-yı-DAN u-zak-laş-tır-DI', 'أبعدنا التيّار عن الشاطئ.', 'ڕەوی ئاوەکە لە کەنارەوە دووری خستینەوە.']),
      note: b('ومجازياً: «akıntıya kürek çekmek» يجذّف ضدّ التيّار، أي يتعب بلا جدوى.', 'مەجازی: «akıntıya kürek çekmek».'),
    },
  ]),
  ...pack('society', 'b1', 'noun', [
    {
      ...w('korsan', 'kor-SAN', 'قرصان', 'کۆرسان',
        ['Korsanlar gemileri basardı.', 'kor-san-LAR ge-mi-le-Rİ ba-sar-DI', 'كان القراصنة يهاجمون السفن.', 'کۆرسانەکان هێرشیان دەکردە سەر کەشتییەکان.']),
      note: b('وتُقال لما يُنسخ بلا حقّ: «korsan yayın» نشر مقرصن.', '«korsan yayın» = بڵاوکردنەوەی دزراو.'),
    },
  ]),
  ...reviewKurdish([
    ...pack('places', 'b1', 'noun', [
      w('deniz feneri', 'de-NİZ fe-ne-ri', 'منارة بحرية', 'فانووسی دەریایی',
        ['Deniz feneri gece boyunca yandı.', 'de-NİZ fe-ne-ri ge-CE bo-yun-CA yan-DI', 'ظلّت المنارة مضاءة طوال الليل.', 'فانووسە دەریاییەکە بە درێژایی شەو داگیرسا بوو.']),
    ]),
    ...pack('places', 'b2', 'noun', [
      w('rıhtım', 'rıh-TIM', 'رصيف الميناء', 'قەراغی بەندەر',
        ['Gemi rıhtıma yanaştı.', 'ge-Mİ rıh-tı-MA ya-naş-TI', 'رست السفينة على رصيف الميناء.', 'کەشتییەکە لە قەراغی بەندەرەکە وەستا.']),
    ]),
    ...pack('tools', 'b2', 'noun', [
      {
        ...w('çapa', 'ça-PA', 'مرساة؛ معزقة', 'لەنگەر',
          ['Tekne çapasını attı.', 'tek-NE ça-pa-sı-NI at-TI', 'ألقى القارب مرساته.', 'بەلەمەکە لەنگەرەکەی هاویشت.']),
        note: b('وهي أداة العزق في البستنة أيضاً: «bahçe çapası».', 'لە باخەوانیدا: «bahçe çapası».'),
      },
    ]),
    ...pack('sports', 'b1', 'noun', [
      w('olta', 'ol-TA', 'صنّارة الصيد', 'قولاپ',
        ['Oltayı denize attı ve beklemeye başladı.', 'ol-ta-YI de-ni-ZE at-TI VE bek-le-me-YE baş-la-DI', 'ألقى الصنّارة في البحر وبدأ ينتظر.', 'قولاپەکەی فڕێدایە دەریاکە و دەستی بە چاوەڕوانی کرد.']),
    ]),
    ...pack('tools', 'c1', 'noun', [
      w('zıpkın', 'zıp-KIN', 'رمح صيد السمك', 'ڕمی ماسیگرتن',
        ['Balığı zıpkınla avladı.', 'ba-lı-ĞI zıp-kın-LA av-la-DI', 'اصطاد السمكة بالرمح.', 'ماسییەکەی بە ڕمی ماسیگرتن ڕاو کرد.']),
    ]),
    ...pack('nature', 'c1', 'noun', [
      w('gelgit', 'GEL-git', 'المدّ والجزر', 'هەڵچوون و دابەزینی دەریا',
        ['Okyanusta gelgit çok belirgin.', 'ok-ya-nus-TA GEL-git ÇOK be-lir-GİN', 'المدّ والجزر واضح جداً في المحيط.', 'هەڵچوون و دابەزینی دەریا لە زەریادا زۆر دیارە.']),
    ]),
    ...pack('work', 'b1', 'noun', [
      {
        ...w('cankurtaran', 'can-kur-ta-RAN', 'منقذ السباحين', 'ڕزگارکەری مەلەوان',
          ['Plajda cankurtaran nöbette.', 'plaj-DA can-kur-ta-RAN nö-bet-TE', 'المنقذ في نوبته على الشاطئ.', 'لە کەنارەکەدا ڕزگارکەرەکە لەسەر ئەرکە.']),
        note: b('وكانت تُقال لسيارة الإسعاف قديماً.', 'پێشتر بۆ ئۆتۆمبێلی فریاکەوتنیش دەگوترا.'),
      },
    ]),
  ], 'Sorani coastal and fishing terms vary by region'),
];

export const LEX_B24_SEA: VocabItem[] = [...BOATS, ...ON_BOARD, ...THE_WATER];
