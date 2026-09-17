import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 31 — trade words a shopkeeper and an employee both use:
 * `marka`, `logo`, `slogan`, `barkod`, `stok`, `depo`, `sevkiyat`,
 * `tedarikçi`, the pair `toptan` / `perakende`, and the figures that
 * decide a year — `ciro`, `döviz kuru`.
 */

const BRAND_AND_STOCK: VocabItem[] = [
  ...pack('shopping', 'a2', 'noun', [
    w('marka', 'MAR-ka', 'ماركة، علامة تجارية', 'مارکە',
      ['Hangi marka telefon kullanıyorsun?', 'han-Gİ MAR-ka te-le-FON kul-la-nı-YOR-sun', 'أيّ ماركة هاتف تستعمل؟', 'چ مارکەیەک تەلەفۆن بەکاردەهێنیت؟']),
  ]),
  ...pack('media', 'b1', 'noun', [
    w('logo', 'LO-go', 'شعار مصوّر', 'لۆگۆ',
      ['Şirketin logosu değişti.', 'şir-ke-TİN lo-go-SU de-ğiş-Tİ', 'تغيّر شعار الشركة.', 'لۆگۆی کۆمپانیاکە گۆڕا.']),
  ]),
  ...pack('media', 'b2', 'noun', [
    w('slogan', 'slo-GAN', 'شعار، عبارة ترويجية', 'دروشم',
      ['Reklamın sloganı akılda kalıcı.', 'rek-la-MIN slo-ga-NI a-kıl-DA ka-lı-CI', 'شعار الإعلان يعلق في الذهن.', 'دروشمی ڕیکلامەکە لە یاددا دەمێنێتەوە.']),
  ]),
  ...pack('finance', 'b1', 'noun', [
    {
      ...w('stok', 'STOK', 'مخزون', 'ستۆک',
        ['Bu üründen stok kalmamış.', 'BU ü-rün-DEN STOK kal-ma-MIŞ', 'لم يبقَ مخزون من هذا المنتج.', 'لەم بەرهەمە ستۆک نەماوە.']),
      note: b('«stok yapmak» يخزّن؛ و«stokta yok» غير متوفّر.', '«stok yapmak»، «stokta yok».'),
    },
    w('döviz kuru', 'dö-VİZ ku-ru', 'سعر الصرف', 'نرخی دراو',
      ['Döviz kuru bu hafta yükseldi.', 'dö-VİZ ku-ru BU haf-TA yük-sel-Dİ', 'ارتفع سعر الصرف هذا الأسبوع.', 'نرخی دراو ئەم هەفتەیە بەرز بووەوە.']),
  ]),
  ...pack('shopping', 'b1', 'noun', [
    w('barkod', 'bar-KOD', 'باركود', 'بارکۆد',
      ['Kasiyer barkodu okuttu.', 'ka-si-YER bar-ko-DU o-kut-TU', 'مرّر الكاشير الباركود.', 'کاشێرەکە بارکۆدەکەی خوێندەوە.']),
  ]),
];

const TRADE: VocabItem[] = [
  ...pack('work', 'b1', 'noun', [
    {
      ...w('depo', 'de-PO', 'مستودع؛ خزّان', 'کۆگا',
        ['Mallar depoda bekliyor.', 'mal-LAR de-po-DA bek-li-YOR', 'البضائع تنتظر في المستودع.', 'کاڵاکان لە کۆگاکەدا چاوەڕوانن.']),
      note: b('وهي خزّان الوقود أيضاً: «benzin deposu», «depoyu doldurmak».', 'تانکی سووتەمەنیش: «depoyu doldurmak».'),
    },
  ]),
  ...pack('shopping', 'b2', 'noun', [
    {
      ...w('toptan', 'top-TAN', 'بالجملة', 'کۆمەڵ',
        ['Toptan alınca daha ucuz.', 'top-TAN a-lın-CA da-HA u-CUZ', 'الشراء بالجملة أرخص.', 'بە کۆمەڵ کڕین هەرزانترە.']),
      opposite: ['perakende'],
      note: b('وتأتي ظرفاً بمعنى «جملةً وتفصيلاً»: «teklifi toptan reddetti».', 'وەک ھۆکار: «toptan reddetti».'),
    },
    {
      ...w('perakende', 'pe-ra-ken-DE', 'بالمفرّق، التجزئة', 'تاکفرۆشی',
        ['Perakende fiyatlar daha yüksek.', 'pe-ra-ken-DE fi-yat-LAR da-HA yük-SEK', 'أسعار التجزئة أعلى.', 'نرخەکانی تاکفرۆشی بەرزترن.']),
      opposite: ['toptan'],
    },
  ]),
  ...pack('work', 'b2', 'noun', [
    w('tedarikçi', 'te-da-rik-Çİ', 'مورّد', 'دابینکەر',
      ['Yeni bir tedarikçiyle anlaştılar.', 'ye-Nİ BİR te-da-rik-çiy-LE an-laş-tı-LAR', 'اتّفقوا مع مورّد جديد.', 'لەگەڵ دابینکەرێکی نوێ ڕێککەوتن.']),
    w('referans', 're-fe-RANS', 'مرجع، تزكية', 'ڕەفەرەنس',
      ['İş başvurusunda referans istediler.', 'İŞ baş-vu-ru-sun-DA re-fe-RANS is-te-di-LER', 'طلبوا تزكية في طلب العمل.', 'لە داواکاریی کارەکەدا داوای ڕەفەرەنسیان کرد.']),
  ]),
  ...reviewKurdish([
    ...pack('work', 'c1', 'noun', [
      w('sevkiyat', 'sev-ki-YAT', 'شحن وتوزيع', 'ناردنی کاڵا',
        ['Sevkiyat yarın sabah yapılacak.', 'sev-ki-YAT ya-RIN sa-BAH ya-pı-la-CAK', 'سيجري الشحن صباح الغد.', 'ناردنی کاڵاکە بەیانی سبەینێ ئەنجام دەدرێت.']),
      w('brifing', 'bri-FİNG', 'إحاطة، اجتماع تعريفي قصير', 'ڕاگەیاندنی کورت',
        ['Toplantıdan önce kısa bir brifing verdi.', 'top-lan-tı-DAN ÖN-ce kı-SA BİR bri-FİNG ver-Dİ', 'قدّم إحاطة قصيرة قبل الاجتماع.', 'پێش کۆبوونەوەکە ڕاگەیاندنێکی کورتی پێشکەش کرد.']),
    ]),
    ...pack('finance', 'c1', 'noun', [
      {
        ...w('ciro', 'Cİ-ro', 'حجم المبيعات', 'گەڕانەوەی سەرمایە',
          ['Mağazanın cirosu arttı.', 'ma-ğa-za-NIN ci-ro-SU art-TI', 'ارتفع حجم مبيعات المتجر.', 'گەڕانەوەی سەرمایەی فرۆشگاکە زیادی کرد.']),
        note: b('لا تخلطها بالربح «kâr»: الـciro هو إجمالي المبيعات.', 'تێکەڵی «kâr» مەکە.'),
      },
    ]),
  ], 'Sorani business terms are borrowed or descriptive'),
];

export const LEX_B31_BUSINESS: VocabItem[] = [...BRAND_AND_STOCK, ...TRADE];
