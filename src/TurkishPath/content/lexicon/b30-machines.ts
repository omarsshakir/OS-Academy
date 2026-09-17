import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 30 — machines and power, starting with a word the lexicon
 * had somehow never taught: `motor`. Then what turns inside a machine
 * (`dişli`, `kayış`, `pompa`, `valf`, `şanzıman`), what supplies it
 * (`jeneratör`, `trafo`, `şebeke`, `voltaj`, `amper`) and what is
 * replacing it (`güneş paneli`, `rüzgâr türbini`).
 */

const MOVING_PARTS: VocabItem[] = [
  ...pack('transportation', 'a2', 'noun', [
    {
      ...w('motor', 'mo-TOR', 'محرّك؛ درّاجة نارية', 'بزوێنەر',
        ['Arabanın motoru çalışmıyor.', 'a-ra-ba-NIN mo-to-RU ça-LIŞ-mı-yor', 'محرّك السيارة لا يعمل.', 'بزوێنەری ئۆتۆمبێلەکە کار ناکات.']),
      note: b('وتُقال للدرّاجة النارية في الكلام اليومي: «motora bindi».', 'بۆ موتۆرسکیلیش: «motora bindi».'),
    },
  ]),
  ...pack('tools', 'b1', 'noun', [
    w('pompa', 'POM-pa', 'مضخّة', 'پەمپ',
      ['Bisikletin lastiğini pompayla şişirdi.', 'bi-sik-le-TİN las-ti-ği-Nİ pom-pay-LA şi-şir-Dİ', 'نفخ إطار الدرّاجة بالمضخّة.', 'تایەی دووچەرخەکەی بە پەمپ باد کرد.']),
  ]),
  ...pack('tools', 'b2', 'noun', [
    {
      ...w('dişli', 'diş-Lİ', 'ترس مسنّن', 'چەرخەی ددانەدار',
        ['Saatin içindeki dişliler çok küçük.', 'sa-a-TİN i-çin-de-Kİ diş-li-LER ÇOK kü-ÇÜK', 'تروس الساعة صغيرة جداً.', 'چەرخە ددانەدارەکانی کاتژمێرەکە زۆر بچووکن.']),
      note: b('وتأتي صفةً بمعنى «قويّ صعب المراس»: «dişli bir rakip».', 'وەک ئاوەڵناو: «dişli bir rakip».'),
    },
    w('kayış', 'ka-YIŞ', 'سير الآلة', 'قایش',
      ['Makinenin kayışı kopmuş.', 'ma-ki-ne-NİN ka-yı-ŞI kop-MUŞ', 'انقطع سير الماكينة.', 'قایشی ئامێرەکە پچڕاوە.']),
  ]),
  ...reviewKurdish([
    ...pack('transportation', 'c1', 'noun', [
      w('şanzıman', 'şan-zı-MAN', 'علبة التروس', 'گیربۆکس',
        ['Otomatik şanzıman şehir içinde rahat.', 'o-to-ma-TİK şan-zı-MAN şe-HİR i-çin-DE ra-HAT', 'علبة التروس الأوتوماتيكية مريحة داخل المدينة.', 'گیربۆکسی ئۆتۆماتیک لە ناو شاردا ئاسوودەیە.']),
    ]),
    ...pack('tools', 'c1', 'noun', [
      w('valf', 'VALF', 'صمّام', 'ڤاڵف',
        ['Su valfini kapattılar.', 'SU val-fi-Nİ ka-pat-tı-LAR', 'أغلقوا صمّام الماء.', 'ڤاڵفی ئاوەکەیان داخست.']),
      w('kompresör', 'komp-re-SÖR', 'ضاغط هواء', 'کۆمپرێسۆر',
        ['Atölyede kompresör gürültü yapıyor.', 'a-töl-ye-DE komp-re-SÖR gü-rül-TÜ ya-pı-YOR', 'ضاغط الهواء يصدر ضجيجاً في الورشة.', 'لە کارگەکەدا کۆمپرێسۆرەکە ژاوەژاو دەکات.']),
    ]),
  ], 'Sorani machine vocabulary is borrowed and varies by trade'),
];

const POWER: VocabItem[] = [
  ...pack('technology', 'b2', 'noun', [
    {
      ...w('şebeke', 'şe-be-KE', 'شبكة الماء أو الكهرباء', 'تۆڕ',
        ['Su şebekesinde arıza var.', 'SU şe-be-ke-sin-DE a-rı-ZA VAR', 'هناك عطل في شبكة المياه.', 'لە تۆڕی ئاودا تێکچوون هەیە.']),
      note: b('وتُقال للعصابة المنظّمة أيضاً: «suç şebekesi».', 'بۆ باندی تاوانکاریش: «suç şebekesi».'),
    },
  ]),
  ...reviewKurdish([
    ...pack('tools', 'b2', 'noun', [
      w('jeneratör', 'je-ne-ra-TÖR', 'مولّد كهرباء', 'جەنەراتۆر',
        ['Elektrik kesilince jeneratör devreye girdi.', 'e-lek-TRİK ke-si-lin-CE je-ne-ra-TÖR dev-re-YE gir-Dİ', 'عمل المولّد حين انقطعت الكهرباء.', 'کاتێک کارەبا بڕا جەنەراتۆرەکە کەوتە کار.']),
    ]),
    ...pack('science', 'b2', 'noun', [
      w('voltaj', 'vol-TAJ', 'الجهد الكهربائي', 'ڤۆڵتاژ',
        ['Cihaz yüksek voltajla çalışıyor.', 'ci-HAZ yük-SEK vol-taj-LA ça-lı-şı-YOR', 'يعمل الجهاز بجهد عالٍ.', 'ئامێرەکە بە ڤۆڵتاژی بەرز کار دەکات.']),
    ]),
    ...pack('science', 'c1', 'noun', [
      w('amper', 'am-PER', 'أمبير', 'ئەمپێر',
        ['Sigortanın amperi düşük.', 'si-gor-ta-NIN am-pe-Rİ dü-ŞÜK', 'أمبير الفيوز منخفض.', 'ئەمپێری فیوزەکە نزمە.']),
    ]),
    ...pack('tools', 'c1', 'noun', [
      w('trafo', 'TRA-fo', 'محوّلة كهربائية', 'ترانسفۆرمەر',
        ['Mahalledeki trafo patladı.', 'ma-hal-le-de-Kİ TRA-fo pat-la-DI', 'انفجرت محوّلة الحيّ.', 'ترانسفۆرمەری گەڕەکەکە تەقییەوە.']),
    ]),
  ], 'Sorani electrical terms are borrowed from several languages'),
];

const CLEANER_POWER: VocabItem[] = [
  ...pack('environment', 'b2', 'noun', [
    w('güneş paneli', 'gü-NEŞ pa-ne-li', 'لوح شمسي', 'پانێڵی خۆر',
      ['Çatıya güneş paneli taktırdık.', 'ça-tı-YA gü-NEŞ pa-ne-li tak-tır-DIK', 'ركّبنا ألواحاً شمسية على السطح.', 'پانێڵی خۆرمان لەسەر سەربانەکە دانا.']),
    w('rüzgâr türbini', 'rüz-GÂR tür-bi-ni', 'توربين رياح', 'تۆربینی با',
      ['Tepede onlarca rüzgâr türbini var.', 'te-pe-DE on-lar-CA rüz-GÂR tür-bi-ni VAR', 'على التلّ عشرات توربينات الرياح.', 'لەسەر گردەکە دەیان تۆربینی با هەیە.']),
    {
      ...w('arıtma', 'a-rıt-MA', 'تنقية، معالجة المياه', 'پاڵاوتن',
        ['Şehrin su arıtma tesisi yenilendi.', 'şeh-RİN SU a-rıt-MA te-si-Sİ ye-ni-len-Dİ', 'جُدّدت محطّة تنقية مياه المدينة.', 'دەزگای پاڵاوتنی ئاوی شارەکە نۆژەن کرایەوە.']),
      note: b('من «arıtmak» ينقّي؛ ومنها «atık su arıtma» معالجة مياه الصرف.', 'لە «arıtmak»ەوە.'),
    },
  ]),
];

export const LEX_B30_MACHINES: VocabItem[] = [...MOVING_PARTS, ...POWER, ...CLEANER_POWER];
