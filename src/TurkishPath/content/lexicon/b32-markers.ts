import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 32 — the small words that place a sentence in time and in
 * a conversation: `az önce`, `demin`, `birazdan`, `geçenlerde`,
 * `ileride`, `ara ara`, `öteden beri` — and the discourse markers a
 * listener needs to follow Turkish speech: `bu arada`, `neyse`,
 * `doğrusu`, `hâliyle`, `güya`, `meğer`, `hani`.
 */

const IN_TIME: VocabItem[] = [
  ...pack('time', 'a2', 'phrase', [
    {
      ...w('az önce', 'AZ ön-ce', 'قبل قليل', 'کەمێک لەمەوپێش',
        ['Az önce buradaydı.', 'AZ ön-ce bu-ra-day-DI', 'كان هنا قبل قليل.', 'کەمێک لەمەوپێش لێرە بوو.']),
      note: b('في مقابل «birazdan» بعد قليل: هذه للماضي القريب.', 'بەرامبەر «birazdan».'),
    },
  ]),
  ...pack('time', 'a2', 'adverb', [
    w('birazdan', 'bi-raz-DAN', 'بعد قليل', 'کەمێکی تر',
      ['Birazdan çıkıyorum.', 'bi-raz-DAN çı-kı-YO-rum', 'سأخرج بعد قليل.', 'کەمێکی تر دەردەچم.']),
  ]),
  ...pack('time', 'b1', 'adverb', [
    {
      ...w('demin', 'de-MİN', 'قبل قليل، للتوّ', 'هەر ئێستا',
        ['Demin söylediğini tekrar eder misin?', 'de-MİN söy-le-di-ği-Nİ tek-RAR e-DER mi-sin', 'أتعيد ما قلته قبل قليل؟', 'ئەوەی هەر ئێستا گوتت دووبارەی دەکەیتەوە؟']),
      note: b('مرادف «az önce» وأكثر عامّيةً منه.', 'هاوواتای «az önce».'),
    },
    w('geçenlerde', 'ge-çen-ler-DE', 'قبل أيام، مؤخّراً', 'ئەم دواییانە',
      ['Geçenlerde onu markette gördüm.', 'ge-çen-ler-DE o-NU mar-ket-TE gör-DÜM', 'رأيته في السوق قبل أيام.', 'ئەم دواییانە لە مارکێتەکەدا بینیم.']),
    {
      ...w('ileride', 'i-le-ri-DE', 'مستقبلاً؛ في المقدّمة', 'لە داهاتوودا',
        ['İleride belki taşınırız.', 'i-le-ri-DE bel-Kİ ta-şı-nı-RIZ', 'ربّما ننتقل مستقبلاً.', 'لە داهاتوودا لەوانەیە ماڵ بگوێزینەوە.']),
      note: b('ولها معنى مكاني: «ileride sağa dönün» بعد قليل انعطف يميناً.', 'واتای شوێنیش: «ileride sağa dönün».'),
    },
  ]),
  ...pack('time', 'b2', 'adverb', [
    {
      ...w('ara ara', 'a-RA a-ra', 'بين الحين والآخر', 'جار جار',
        ['Ara ara eski fotoğraflara bakıyorum.', 'a-RA a-ra es-Kİ fo-toğ-raf-la-RA ba-kı-YO-rum', 'أنظر إلى الصور القديمة بين الحين والآخر.', 'جار جار سەیری وێنە کۆنەکان دەکەم.']),
      note: b('تكرار الكلمة يصنع الظرف، كما في «sık sık» و«yavaş yavaş».', 'دووبارەکردنەوەی وشە ھۆکار دروست دەکات.'),
    },
  ]),
  ...pack('time', 'c1', 'phrase', [
    w('öteden beri', 'ö-te-DEN be-ri', 'منذ زمن، من قديم', 'لە دێرزەمانەوە',
      ['Öteden beri böyle yapılır.', 'ö-te-DEN be-ri böy-LE ya-pı-LIR', 'هكذا يُفعل منذ القدم.', 'لە دێرزەمانەوە بەم شێوەیە دەکرێت.']),
  ]),
];

const IN_CONVERSATION: VocabItem[] = [
  ...pack('function', 'b1', 'phrase', [
    {
      ...w('bu arada', 'BU a-ra-da', 'بالمناسبة؛ في هذه الأثناء', 'لەم کاتەدا',
        ['Bu arada, yarın toplantı var.', 'BU a-ra-da ya-RIN top-lan-TI VAR', 'بالمناسبة، هناك اجتماع غداً.', 'لەم کاتەدا، سبەینێ کۆبوونەوە هەیە.']),
      note: b('لها وجهان: «بالمناسبة» لتغيير الموضوع، و«في تلك الأثناء» للزمن.', 'دوو کاربردی هەیە.'),
    },
  ]),
  ...pack('function', 'b1', 'conjunction', [
    {
      ...w('neyse', 'NEY-se', 'على أيّ حال، المهمّ', 'هەرچۆنێک بێت',
        ['Neyse, konuyu kapatalım.', 'NEY-se ko-nu-YU ka-pa-ta-LIM', 'على أيّ حال، لننهِ الموضوع.', 'هەرچۆنێک بێت، با بابەتەکە کۆتایی پێ بهێنین.']),
      note: b('تُنهي موضوعاً أو تتجاوز تفصيلاً غير مهمّ.', 'بۆ کۆتاییهێنان بە بابەتێک.'),
    },
  ]),
  ...pack('function', 'b2', 'adverb', [
    {
      ...w('doğrusu', 'doğ-ru-SU', 'الحقّ يُقال، بصراحة', 'ڕاستییەکەی',
        ['Doğrusu bunu beklemiyordum.', 'doğ-ru-SU bu-NU bek-le-Mİ-yor-dum', 'الحقّ أنّي لم أتوقّع هذا.', 'ڕاستییەکەی چاوەڕێی ئەمەم نەدەکرد.']),
      note: b('تمهيد للرأي الصريح؛ ومثلها «açıkçası».', 'وەک «açıkçası».'),
    },
    {
      ...w('hani', 'HA-ni', 'أين؟ ؛ تذكر...', 'کوا',
        ['Hani bana söz vermiştin?', 'HA-ni ba-NA SÖZ ver-miş-TİN', 'ألم تعدني؟ أين الوعد؟', 'کوا بەڵێنت پێدابووم؟']),
      note: b('وجهان: العتاب «أين ما وعدت؟»، والتذكير «hani şu kırmızı araba» تلك السيارة الحمراء، تذكرها؟', 'دوو واتا: گلەیی و بیرخستنەوە.'),
    },
  ]),
  ...reviewKurdish([
    ...pack('function', 'b2', 'adverb', [
      {
        ...w('hâliyle', 'hâ-liy-LE', 'بطبيعة الحال', 'بە سروشتی خۆی',
          ['Hâliyle herkes yoruldu.', 'hâ-liy-LE her-KES yo-rul-DU', 'بطبيعة الحال تعب الجميع.', 'بە سروشتی خۆی هەمووان ماندوو بوون.']),
        note: b('من «hâl»؛ وتُكتب أحياناً بلا شدّة على الألف: «haliyle».', 'لە «hâl»ەوە.'),
      },
    ]),
    ...pack('function', 'c1', 'adverb', [
      {
        ...w('güya', 'GÜ-ya', 'زعماً، كأنّما', 'وا دیارە',
          ['Güya işi bitirmişti.', 'GÜ-ya i-Şİ bi-tir-miş-Tİ', 'زعم أنه أنهى العمل.', 'وا دیارە کارەکەی تەواو کردبوو.']),
        note: b('تحمل شكّاً: المتكلّم لا يصدّق ما ينقله.', 'گومانی تێدایە.'),
      },
    ]),
    ...pack('function', 'c1', 'conjunction', [
      {
        ...w('meğer', 'me-ĞER', 'وإذا بـ، تبيّن أنّ', 'کەچی',
          ['Meğer bizi beklemiyormuş.', 'me-ĞER bi-Zİ bek-le-Mİ-yor-muş', 'وإذا به لم يكن ينتظرنا.', 'کەچی چاوەڕێی ئێمەی نەدەکرد.']),
        note: b('تصحبها غالباً صيغة «-mIş» لأنها تروي مفاجأة عُلمت لاحقاً.', 'زۆرجار لەگەڵ «-mIş» دێت.'),
      },
    ]),
  ], 'Sorani marks these nuances with different particles'),
];

export const LEX_B32_MARKERS: VocabItem[] = [...IN_TIME, ...IN_CONVERSATION];
