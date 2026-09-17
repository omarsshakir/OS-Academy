import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 14 — verbs of handling the physical world and running a
 * household: water that leaks, drips and drowns (`sızmak`, `akıtmak`,
 * `boğulmak`), hosting guests the Turkish way (`ağırlamak`, `ikram etmek`,
 * `uğurlamak`), errands (`sipariş etmek`, `paketlemek`, `ödünç vermek`), and
 * things that bend, snap and jam (`bükmek`, `kopmak`, `sıkışmak`).
 */

const WATER_AND_LUCK: VocabItem[] = [
  ...pack('house', 'a2', 'verb', [
    {
      ...w('kurulamak', 'ku-ru-la-MAK', 'يجفّف بمنشفة', 'وشککردنەوە',
        ['Bulaşıkları yıkayıp kuruladım.', 'bu-la-şık-la-RI yı-ka-YIP ku-ru-la-DIM', 'غسلت الصحون وجفّفتها.', 'قاپەکانم شوشت و وشکم کردنەوە.']),
      note: b('بالمنشفة أو القماش؛ أما «kurutmak» فيجفّف بالحرارة أو الهواء.', '«kurutmak» بە گەرمی یان هەوا.'),
    },
  ]),
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('boğulmak', 'bo-ğul-MAK', 'يغرق؛ يختنق', 'خنکان',
        ['Dalgalı denizde az kalsın boğuluyordum.', 'dal-ga-LI de-niz-DE AZ kal-SIN bo-ğu-lu-YOR-dum', 'كدت أغرق في البحر الهائج.', 'لە دەریا شەپۆلاوییەکەدا نزیک بوو بخنکێم.']),
      note: b('للغرق والاختناق عموماً؛ ومجازياً: «işe boğuldum» غرقت في العمل.', 'مەجازی: «işe boğuldum» = لە کاردا نقوم بووم.'),
    },
    {
      ...w('kurtulmak', 'kur-tul-MAK', 'يتخلّص؛ ينجو', 'ڕزگار بوون',
        ['Sonunda o kötü alışkanlıktan kurtuldum.', 'so-nun-DA O kö-TÜ a-lış-kan-lık-TAN kur-tul-DUM', 'تخلّصت أخيراً من تلك العادة السيئة.', 'لە کۆتاییدا لەو خووە خراپە ڕزگارم بوو.']),
      note: b('ما يُتخلَّص منه بحالة «-den / -dan»؛ و«kazadan kurtuldu» نجا من الحادث.', 'بە «-den / -dan».'),
    },
    {
      ...w('rastlamak', 'rast-la-MAK', 'يصادف، يعثر على', 'تووش بوون',
        ['Kitapta ilginç bir bilgiye rastladım.', 'ki-tap-TA il-GİNÇ BİR bil-gi-YE rast-la-DIM', 'صادفت معلومة مثيرة في الكتاب.', 'لە کتێبەکەدا تووشی زانیارییەکی سەرنجڕاکێش بووم.']),
      note: b('ما يُصادَف بحالة «-e / -a».', 'بە «-e / -a».'),
    },
  ]),
  ...pack('informal', 'b1', 'verb', [
    {
      ...w('denk gelmek', 'DENK gel-mek', 'يصادف، يتزامن مع', 'ڕێککەوتن',
        ['Doğum günüm bu yıl pazara denk geliyor.', 'do-ĞUM gü-NÜM BU YIL pa-za-RA DENK ge-li-YOR', 'يصادف عيد ميلادي يوم الأحد هذا العام.', 'ڕۆژی لەدایکبوونم ئەمساڵ ڕێک دەکەوێتە یەکشەممە.']),
      note: b('معنى آخر: «يلتقي صدفةً» — «markette ona denk geldim».', 'واتای تر: بە ڕێکەوت بینین.'),
    },
  ]),
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('sızmak', 'sız-MAK', 'يتسرّب', 'دزەکردن',
        ['Tavandan su sızıyor.', 'ta-van-DAN SU sı-zı-YOR', 'يتسرّب الماء من السقف.', 'ئاو لە بنمیچەکەوە دزە دەکات.']),
      note: b('مجازياً: «bilgi basına sızdı» تسرّبت المعلومة إلى الصحافة.', 'مەجازی: «bilgi basına sızdı».'),
    },
  ]),
];

const HOSTING: VocabItem[] = [
  ...pack('culture', 'b1', 'verb', [
    {
      ...w('uğurlamak', 'u-ğur-la-MAK', 'يودّع', 'بەڕێکردن',
        ['Misafirleri kapıya kadar uğurladık.', 'mi-sa-fir-le-Rİ ka-pı-YA ka-DAR u-ğur-la-DIK', 'ودّعنا الضيوف حتى الباب.', 'میوانەکانمان تا بەر دەرگا بەڕێکرد.']),
      opposite: ['karşılamak'],
    },
    {
      ...w('ikram etmek', 'ik-RAM et-mek', 'يُقدّم للضيف', 'پێشکەشکردن بە میوان',
        ['Ev sahibi bize çay ve kurabiye ikram etti.', 'EV sa-hi-bi bi-ZE ÇAY VE ku-ra-bi-YE ik-RAM et-Tİ', 'قدّم لنا صاحب البيت الشاي والبسكويت.', 'خاوەن ماڵەکە چا و کولێرەی پێشکەش کردین.']),
      note: b('للضيافة؛ و«ikram» في المتاجر والمطاعم: شيء يُقدَّم مجاناً.', '«ikram» لە دوکان و چێشتخانەدا: شتی بێبەرامبەر.'),
    },
  ]),
  ...pack('culture', 'b2', 'verb', [
    w('ağırlamak', 'a-ğır-la-MAK', 'يستضيف ويكرم', 'میوانداری کردن',
      ['Köyde bizi çok iyi ağırladılar.', 'köy-DE bi-Zİ ÇOK i-Yİ a-ğır-la-dı-LAR', 'استضافونا وأكرمونا كثيراً في القرية.', 'لە گوندەکە زۆر باش میوانداریان کردین.']),
  ]),
  ...pack('shopping', 'a2', 'verb', [
    {
      ...w('sipariş etmek', 'si-pa-RİŞ et-mek', 'يطلب (طعاماً أو سلعة)', 'داواکردن',
        ['Akşam yemeği için pizza sipariş ettik.', 'ak-ŞAM ye-me-Ğİ i-ÇİN piz-ZA si-pa-RİŞ et-TİK', 'طلبنا بيتزا للعشاء.', 'بۆ نانی ئێوارە پیتزامان داوا کرد.']),
      note: b('يُقال أيضاً «sipariş vermek».', 'هەروەها «sipariş vermek».'),
    },
  ]),
  ...pack('shopping', 'b1', 'verb', [
    {
      ...w('paketlemek', 'pa-ket-le-MEK', 'يغلّف، يعبّئ', 'پاکەتکردن',
        ['Hediyeyi güzelce paketlediler.', 'he-di-ye-Yİ gü-ZEL-ce pa-ket-le-di-LER', 'غلّفوا الهدية بشكل جميل.', 'دیارییەکەیان بە جوانی پاکەت کرد.']),
      note: b('في المطاعم: «paket servis» طلب خارجي.', '«paket servis» = خواردنی بردنە دەرەوە.'),
    },
  ]),
  ...pack('shopping', 'b2', 'verb', [
    w('değiş tokuş etmek', 'de-ĞİŞ to-kuş et-mek', 'يتبادل، يقايض', 'ئاڵوگۆڕکردن',
      ['Çocuklar oyuncaklarını değiş tokuş etti.', 'ço-cuk-LAR o-yun-cak-la-rı-NI de-ĞİŞ to-KUŞ et-Tİ', 'تبادل الأطفال ألعابهم.', 'منداڵەکان یارییەکانیان ئاڵوگۆڕ کرد.']),
  ]),
  ...pack('verbs', 'a2', 'verb', [
    {
      ...w('ödünç vermek', 'ö-DÜNÇ ver-mek', 'يُعير', 'بە قەرز دان',
        ['Bana kalemini ödünç verir misin?', 'ba-NA ka-le-mi-Nİ ö-DÜNÇ ve-RİR mi-sin', 'هل تعيرني قلمك؟', 'دەتوانیت پێنووسەکەتم بە قەرز بدەیتێ؟']),
      opposite: ['ödünç almak'],
    },
  ]),
  ...pack('finance', 'b2', 'verb', [
    {
      ...w('israf etmek', 'is-RAF et-mek', 'يُسرف، يُهدر', 'بەفیڕۆدان',
        ['Yemeği israf etmeyelim.', 'ye-me-Ğİ is-RAF et-ME-ye-lim', 'لا نُهدر الطعام.', 'با خواردن بەفیڕۆ نەدەین.']),
      note: b('والصفة منه «savurgan» مسرف.', 'ئاوەڵناوەکەی: «savurgan».'),
    },
  ]),
];

const SHAPE: VocabItem[] = [
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('bağlanmak', 'bağ-lan-MAK', 'يتّصل؛ يتعلّق بـ', 'پەیوەست بوون',
        ['Bilgisayar internete bağlanmıyor.', 'bil-gi-sa-YAR in-ter-ne-TE bağ-LAN-mı-yor', 'الحاسوب لا يتّصل بالإنترنت.', 'کۆمپیوتەرەکە بە ئینتەرنێتەوە پەیوەست نابێت.']),
      note: b('معنى آخر: «يتعلّق عاطفياً» — «köpeğe çok bağlandık» تعلّقنا بالكلب كثيراً.', 'واتای تر: پەیوەستبوونی سۆزداری.'),
    },
    {
      ...w('kopmak', 'kop-MAK', 'ينقطع، ينفصل', 'پچڕان',
        ['Ayakkabımın bağcığı koptu.', 'a-yak-ka-bı-MIN bağ-cı-ĞI kop-TU', 'انقطع رباط حذائي.', 'قەیتانی پێڵاوەکەم پچڕا.']),
      note: b('مجازياً: «bağlarımız koptu» انقطعت صلتنا؛ ومتعدّيه «koparmak».', 'مەجازی: «bağlarımız koptu».'),
    },
    {
      ...w('sıkıştırmak', 'sı-kış-tır-MAK', 'يحشر؛ يضغط على', 'پەستاندن',
        ['Bütün kıyafetleri küçük bir valize sıkıştırdım.', 'bü-TÜN kı-ya-fet-le-Rİ kü-ÇÜK BİR va-li-ZE sı-kış-tır-DIM', 'حشرت كل الملابس في حقيبة صغيرة.', 'هەموو جلەکانم لە جانتایەکی بچووکدا پەستاند.']),
      note: b('مجازياً: «beni sorularla sıkıştırdı» حاصرني بالأسئلة.', 'مەجازی: فشار خستنە سەر کەسێک.'),
    },
    {
      ...w('sıkışmak', 'sı-kış-MAK', 'يعلق؛ يزدحم', 'گیر بوون',
        ['Parmağım kapıya sıkıştı.', 'par-ma-ĞIM ka-pı-YA sı-kış-TI', 'علق إصبعي في الباب.', 'پەنجەم لە دەرگاکەدا گیر بوو.']),
      note: b('معنى آخر: «يزدحم» — «trafik sıkıştı»؛ و«çok sıkıştım» أنا في ضيق.', 'واتای تر: قەرەباڵغی؛ «çok sıkıştım» = لە تەنگانەدام.'),
    },
  ]),
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('eğmek', 'eğ-MEK', 'يُحني', 'چەماندنەوە',
        ['Selam vermek için başını hafifçe eğdi.', 'se-LAM ver-MEK i-ÇİN ba-şı-NI ha-FİF-çe eğ-Dİ', 'أحنى رأسه قليلاً للتحية.', 'بۆ سڵاوکردن سەری کەمێک چەماندەوە.']),
      note: b('لازمه «eğilmek» ينحني.', 'تێنەپەڕەکەی «eğilmek»ە.'),
    },
  ]),
  ...reviewKurdish(pack('verbs', 'b2', 'verb', [
    {
      ...w('akıtmak', 'a-kıt-MAK', 'يُسيل', 'ڕژاندن',
        ['Musluk bütün gece su akıttı.', 'mus-LUK bü-TÜN ge-CE SU a-kıt-TI', 'ظلّ الصنبور يسيل الماء طوال الليل.', 'شیرە ئاوەکە هەموو شەو ئاوی ڕژاند.']),
      note: b('متعدٍّ من «akmak»؛ ومنه «gözyaşı akıtmak» يذرف الدموع.', 'تێپەڕی «akmak»؛ «gözyaşı akıtmak».'),
    },
    w('bükmek', 'bük-MEK', 'يلوي، يثني', 'بادان',
      ['Teli pense ile büktü.', 'te-Lİ PEN-se i-LE bük-TÜ', 'ثنى السلك بالكمّاشة.', 'تەلەکەی بە پەنسە بادا.']),
    {
      ...w('germek', 'ger-MEK', 'يشدّ، يمطّ', 'توند ڕاکێشان',
        ['Çamaşır ipini iki ağacın arasına gerdik.', 'ça-ma-ŞIR i-pi-Nİ i-Kİ a-ğa-CIN a-ra-sı-NA ger-DİK', 'شددنا حبل الغسيل بين شجرتين.', 'پەتی جلەکانمان لە نێوان دوو داردا توند ڕاکێشا.']),
      note: b('مجازياً: «sinirlerimi geriyor» يوتّر أعصابي؛ ومنه «gergin» متوتّر.', 'مەجازی: «sinirlerimi geriyor».'),
    },
  ]), 'Sorani verbs for pouring, bending and stretching overlap; wording flagged for review'),
];

export const LEX_B14_VERBS_THINGS: VocabItem[] = [...WATER_AND_LUCK, ...HOSTING, ...SHAPE];
