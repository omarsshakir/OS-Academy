import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 26 — the paperwork of living in Turkey: the licence, the
 * subscription, the guarantor a landlord asks for, the stamp on a
 * document, and the money words that go with them — `peşinat`, `masraf`,
 * `komisyon`, `ipotek`, `teminat`, `poliçe`.
 *
 * The harder legal terms (`icra`, `haciz`, `beyanname`, `taahhüt`) are
 * exactly the ones that appear on official letters.
 */

const DOCUMENTS: VocabItem[] = [
  ...pack('law', 'b1', 'noun', [
    {
      ...w('ruhsat', 'ruh-SAT', 'رخصة، ترخيص', 'مۆڵەتنامە',
        ['İş yeri ruhsatını belediyeden aldı.', 'İŞ ye-Rİ ruh-sa-tı-NI be-le-di-ye-DEN al-DI', 'حصل على رخصة المحلّ من البلدية.', 'مۆڵەتنامەی شوێنی کارەکەی لە شارەوانی وەرگرت.']),
      note: b('ورخصة السيارة أيضاً: «araç ruhsatı»، وتُحمل في السيارة.', '«araç ruhsatı» = مۆڵەتی ئۆتۆمبێل.'),
    },
  ]),
  ...pack('technology', 'b2', 'noun', [
    w('abonelik', 'a-bo-ne-LİK', 'اشتراك', 'بەشداری',
      ['İnternet aboneliğini iptal etti.', 'in-ter-NET a-bo-ne-li-ği-Nİ ip-TAL et-Tİ', 'ألغى اشتراك الإنترنت.', 'بەشداری ئینتەرنێتەکەی هەڵوەشاندەوە.']),
  ]),
  ...pack('law', 'b2', 'noun', [
    w('senet', 'se-NET', 'سند دين', 'سەنەد',
      ['Borcu için senet imzaladı.', 'bor-CU i-ÇİN se-NET im-za-la-DI', 'وقّع سنداً بدينه.', 'بۆ قەرزەکەی سەنەدێکی واژۆ کرد.']),
    w('kefil', 'ke-FİL', 'كفيل، ضامن', 'کەفیل',
      ['Kiralarken bir kefil istediler.', 'ki-ra-lar-KEN BİR ke-FİL is-te-di-LER', 'طلبوا كفيلاً عند الاستئجار.', 'کاتی بەکرێگرتن داوای کەفیلێکیان کرد.']),
  ]),
  ...pack('work', 'b2', 'noun', [
    {
      ...w('damga', 'dam-GA', 'ختم، طابع', 'مۆر',
        ['Belgeye damga vurdular.', 'bel-ge-YE dam-GA vur-du-LAR', 'ختموا الوثيقة.', 'بەڵگەنامەکەیان مۆر کرد.']),
      note: b('ومجازياً: «döneme damga vurmak» يترك بصمته على عصر.', 'مەجازی: «damga vurmak».'),
    },
  ]),
  ...reviewKurdish(pack('law', 'c1', 'noun', [
    {
      ...w('taahhüt', 'ta-ah-HÜT', 'تعهّد', 'بەڵێننامە',
        ['Sözleşmede bir yıllık taahhüt var.', 'söz-leş-me-DE BİR yıl-LIK ta-ah-HÜT VAR', 'في العقد تعهّد لمدّة سنة.', 'لە گرێبەستەکەدا بەڵێننامەیەکی ساڵانە هەیە.']),
      note: b('شائعة في عقود الهاتف والإنترنت.', 'لە گرێبەستی تەلەفۆن و ئینتەرنێتدا باوە.'),
    },
    w('beyanname', 'be-yan-na-ME', 'إقرار رسمي، تصريح ضريبي', 'ڕاگەیەنراوی فەرمی',
      ['Vergi beyannamesini zamanında verdi.', 'ver-Gİ be-yan-na-me-si-Nİ za-ma-nın-DA ver-Dİ', 'قدّم إقراره الضريبي في وقته.', 'ڕاگەیەنراوی باجەکەی لە کاتی خۆیدا پێشکەش کرد.']),
  ]), 'Sorani administrative terms follow different legal traditions'),
];

const MONEY_MATTERS: VocabItem[] = [
  ...pack('finance', 'b1', 'noun', [
    {
      ...w('masraf', 'mas-RAF', 'مصروف، نفقة', 'خەرجی',
        ['Bu ay masraflar çok arttı.', 'BU AY mas-raf-LAR ÇOK art-TI', 'ارتفعت المصاريف كثيراً هذا الشهر.', 'ئەم مانگە خەرجییەکان زۆر زیادیان کرد.']),
      note: b('«masraf çıkarmak» يكلّف مصاريف؛ وأعمّ من «gider» المحاسبي.', 'فراوانترە لە «gider».'),
    },
  ]),
  ...pack('finance', 'b2', 'noun', [
    {
      ...w('peşinat', 'pe-şi-NAT', 'دفعة أولى', 'پێشەکی',
        ['Ev için peşinat ödedik.', 'EV i-ÇİN pe-şi-NAT ö-de-DİK', 'دفعنا الدفعة الأولى للبيت.', 'بۆ ماڵەکە پێشەکیمان دا.']),
      note: b('من «peşin» نقداً مقدّماً؛ والباقي «taksit».', 'لە «peşin»ەوە؛ ماوەکەی «taksit».'),
    },
    {
      ...w('komisyon', 'ko-mis-YON', 'عمولة؛ لجنة', 'کۆمیسیۆن',
        ['Emlakçı komisyon aldı.', 'em-lak-ÇI ko-mis-YON al-DI', 'أخذ الوسيط العقاري عمولة.', 'خانووبەرەفرۆشەکە کۆمیسیۆنی وەرگرت.']),
      note: b('وهي اللجنة أيضاً: «meclis komisyonu» لجنة البرلمان.', 'واتای دیکە: لیژنە.'),
    },
  ]),
  ...pack('work', 'b2', 'noun', [
    w('sigortacı', 'si-gor-ta-CI', 'وكيل تأمين', 'بیمەکار',
      ['Sigortacı yeni bir teklif sundu.', 'si-gor-ta-CI ye-Nİ BİR tek-LİF sun-DU', 'قدّم وكيل التأمين عرضاً جديداً.', 'بیمەکارەکە پێشنیارێکی نوێی خستەڕوو.']),
  ]),
  ...reviewKurdish(pack('finance', 'c1', 'noun', [
    w('teminat', 'te-mi-NAT', 'ضمان مالي', 'زەمانەت',
      ['Banka teminat olarak evi istedi.', 'ban-KA te-mi-NAT o-la-RAK e-Vİ is-te-Dİ', 'طلب المصرف البيت ضماناً.', 'بانکەکە ماڵەکەی وەک زەمانەت داوا کرد.']),
    w('ipotek', 'i-po-TEK', 'رهن عقاري', 'بارمتە',
      ['Ev banka için ipotek altında.', 'EV ban-KA i-ÇİN i-po-TEK al-tın-DA', 'البيت مرهون للمصرف.', 'ماڵەکە بۆ بانکەکە لە ژێر بارمتەدایە.']),
    w('poliçe', 'po-li-ÇE', 'وثيقة تأمين', 'پۆلیسەی بیمە',
      ['Poliçeyi her yıl yeniliyoruz.', 'po-li-çe-Yİ HER YIL ye-ni-li-YO-ruz', 'نجدّد وثيقة التأمين كلّ عام.', 'هەموو ساڵێک پۆلیسەی بیمەکە نوێ دەکەینەوە.']),
  ]), 'Sorani financial terminology is borrowed and unsettled'),
];

const ENFORCEMENT: VocabItem[] = reviewKurdish(pack('law', 'c1', 'noun', [
  {
    ...w('icra', 'ic-RA', 'التنفيذ القضائي للديون', 'جێبەجێکردنی دادگا',
      ['Borcunu ödemeyince icraya verildi.', 'bor-cu-NU ö-de-me-yin-CE ic-ra-YA ve-ril-Dİ', 'أُحيل إلى التنفيذ حين لم يسدّد دينه.', 'کاتێک قەرزەکەی نەدایەوە ڕەوانەی جێبەجێکردنی دادگا کرا.']),
    note: b('ومعنى آخر: الأداء والتنفيذ عامّةً — «icra etmek».', 'واتای دیکە: ئەنجامدان — «icra etmek».'),
  },
  {
    ...w('haciz', 'ha-CİZ', 'حجز على الأموال', 'دەستبەسەرداگرتن',
      ['Eve haciz geldi.', 'e-VE ha-CİZ gel-Dİ', 'جاء الحجز إلى البيت.', 'دەستبەسەرداگرتن بۆ ماڵەکە هات.']),
    note: b('تسقط الحركة عند الإضافة: «haczi».', 'لە زیادکردندا: «haczi».'),
  },
]), 'Sorani legal-enforcement terms follow a different court system');

export const LEX_B26_PAPERWORK: VocabItem[] = [...DOCUMENTS, ...MONEY_MATTERS, ...ENFORCEMENT];
