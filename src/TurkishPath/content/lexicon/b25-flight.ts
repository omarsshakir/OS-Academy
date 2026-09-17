import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 25 — flying, from the announcement board to the cabin:
 * `uçuş`, `pist`, `kule`, `kabin`, `hostes`, and the words that only turn
 * up when something is interesting — `türbülans`, `irtifa`, `kokpit`.
 */

const FLIGHT: VocabItem[] = [
  ...pack('travel', 'a2', 'noun', [
    w('uçuş', 'u-ÇUŞ', 'رحلة جوية، طيران', 'فڕین',
      ['Uçuş üç saat sürdü.', 'u-ÇUŞ ÜÇ sa-AT sür-DÜ', 'استغرقت الرحلة ثلاث ساعات.', 'فڕینەکە سێ کاتژمێری خایاند.']),
  ]),
  ...pack('work', 'a2', 'noun', [
    w('hostes', 'hos-TES', 'مضيفة طيران', 'میوانداری فڕۆکە',
      ['Hostes ikramları dağıttı.', 'hos-TES ik-ram-la-RI da-ğıt-TI', 'وزّعت المضيفة الضيافة على الركّاب.', 'میوانداری فڕۆکەکە خواردنەکانی بەسەر گەشتیاراندا دابەش کرد.']),
  ]),
  ...pack('places', 'b1', 'noun', [
    {
      ...w('kule', 'ku-LE', 'برج', 'قوللە',
        ['Şehrin en eski kulesi burada.', 'şeh-RİN EN es-Kİ ku-le-Sİ bu-ra-DA', 'أقدم برج في المدينة هنا.', 'کۆنترین قوللەی شارەکە لێرەیە.']),
      note: b('ومنها برج المراقبة في المطار: «hava trafik kulesi».', '«hava trafik kulesi» = قوللەی کۆنترۆڵ.'),
    },
  ]),
  ...pack('travel', 'b1', 'noun', [
    {
      ...w('pist', 'PİST', 'مدرج المطار', 'شەقامی فڕۆکە',
        ['Uçak piste indi.', 'u-ÇAK pis-TE in-Dİ', 'هبطت الطائرة على المدرج.', 'فڕۆکەکە لەسەر شەقامی فڕۆکەکە نیشتەوە.']),
      note: b('وتُقال لحلبة الرقص والسباق أيضاً: «dans pisti».', '«dans pisti» = شوێنی سەما.'),
    },
    {
      ...w('kabin', 'ka-BİN', 'مقصورة الركّاب', 'کابین',
        ['Kabin görevlileri yolculara yardım etti.', 'ka-BİN gö-rev-li-le-Rİ yol-cu-la-RA yar-DIM et-Tİ', 'ساعد طاقم المقصورة الركّاب.', 'کارمەندانی کابین یارمەتیی گەشتیارەکانیان دا.']),
      note: b('وتُقال لغرفة تبديل الملابس في المتجر: «soyunma kabini».', '«soyunma kabini» = ژووری گۆڕینی جل.'),
    },
  ]),
  ...reviewKurdish([
    ...pack('travel', 'b2', 'noun', [
      w('kokpit', 'kok-PİT', 'قمرة القيادة', 'ژووری فڕۆکەوان',
        ['Pilot kokpitte son kontrolleri yaptı.', 'pi-LOT kok-pit-TE SON kon-trol-le-Rİ yap-TI', 'أجرى الطيّار الفحوص الأخيرة في قمرة القيادة.', 'فڕۆکەوانەکە لە ژووری فڕۆکەواندا دوایین پشکنینی ئەنجام دا.']),
      w('türbülans', 'tür-bü-LANS', 'مطبّات هوائية', 'جوڵانەوەی هەوا',
        ['Türbülans yüzünden kemerleri bağladık.', 'tür-bü-LANS yü-zün-DEN ke-mer-le-Rİ bağ-la-DIK', 'ربطنا الأحزمة بسبب المطبّات الهوائية.', 'بەهۆی جوڵانەوەی هەواوە پشتێنەکانمان بەست.']),
      {
        ...w('pervane', 'per-va-NE', 'مروحة الطائرة', 'پەڕەی فڕۆکە',
          ['Küçük uçağın pervanesi dönmeye başladı.', 'kü-ÇÜK u-ça-ĞIN per-va-ne-Sİ dön-me-YE baş-la-DI', 'بدأت مروحة الطائرة الصغيرة بالدوران.', 'پەڕەی فڕۆکە بچووکەکە دەستی بە سووڕانەوە کرد.']),
        note: b('وهي الفراشة الليلية أيضاً؛ ومنها «pervane gibi dönmek» يدور حول أحد خدمةً له.', 'واتای دیکە: پەپوولەی شەو.'),
      },
      w('havacılık', 'ha-va-cı-LIK', 'قطاع الطيران', 'کەرتی ئاسمانەوانی',
        ['Havacılık sektöründe çalışmak istiyor.', 'ha-va-cı-LIK sek-tö-rün-DE ça-lış-MAK is-ti-YOR', 'يريد العمل في قطاع الطيران.', 'دەیەوێت لە کەرتی ئاسمانەواندا کار بکات.']),
    ]),
    ...pack('travel', 'c1', 'noun', [
      w('irtifa', 'ir-ti-FA', 'ارتفاع الطيران', 'بەرزی فڕین',
        ['Uçak on bin metre irtifada uçuyor.', 'u-ÇAK ON BİN met-RE ir-ti-fa-DA u-çu-YOR', 'تطير الطائرة على ارتفاع عشرة آلاف متر.', 'فڕۆکەکە لە بەرزیی دە هەزار مەتردا دەفڕێت.']),
    ]),
  ], 'Sorani aviation vocabulary is borrowed or descriptive'),
];

export const LEX_B25_FLIGHT: VocabItem[] = FLIGHT;
