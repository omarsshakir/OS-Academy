import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 26 — the car beyond the basics: what you fill it with
 * (`motorin`, `benzinlik`), the parts a mechanic names (`akü`, `kaput`,
 * `kaporta`, `egzoz`, `jant`, `stepne`, `debriyaj`, `silecek`), and the
 * road itself — `viraj`, `rampa`, `kasis`, `hız sınırı`, `radar`.
 */

const FUEL_AND_PARTS: VocabItem[] = [
  ...pack('places', 'b1', 'noun', [
    w('benzinlik', 'ben-zin-LİK', 'محطّة وقود', 'بەنزینخانە',
      ['Yolda bir benzinlikte mola verdik.', 'yol-DA BİR ben-zin-lik-TE mo-LA ver-DİK', 'استرحنا في محطّة وقود على الطريق.', 'لە ڕێگادا لە بەنزینخانەیەک پشوومان دا.']),
  ]),
  ...pack('transportation', 'b1', 'noun', [
    {
      ...w('sinyal', 'sin-YAL', 'إشارة الانعطاف', 'سیگناڵ',
        ['Dönmeden önce sinyal ver.', 'dön-me-DEN ÖN-ce sin-YAL VER', 'أعطِ إشارة قبل الانعطاف.', 'پێش سووڕانەوە سیگناڵ بدە.']),
      note: b('وتُقال للإشارة عامّةً: «telefon sinyali» إشارة الهاتف.', 'بۆ سیگناڵی گشتیش: «telefon sinyali».'),
    },
  ]),
  ...reviewKurdish([
    ...pack('transportation', 'b2', 'noun', [
      w('motorin', 'mo-to-RİN', 'وقود الديزل', 'دیزڵ',
        ['Kamyon motorinle çalışıyor.', 'kam-YON mo-to-rin-LE ça-lı-şı-YOR', 'تعمل الشاحنة بالديزل.', 'بارهەڵگرەکە بە دیزڵ کار دەکات.']),
      w('akü', 'a-KÜ', 'بطارية السيارة', 'باتریی ئۆتۆمبێل',
        ['Soğukta akü bitmiş.', 'so-ğuk-TA a-KÜ bit-MİŞ', 'نفدت البطارية في البرد.', 'لە ساردیدا باتریی ئۆتۆمبێلەکە تەواو بووە.']),
      w('silecek', 'si-le-CEK', 'مسّاحة الزجاج', 'پاککەرەوەی شووشە',
        ['Yağmur başlayınca silecekleri çalıştırdı.', 'yağ-MUR baş-la-yın-CA si-le-cek-le-Rİ ça-lış-tır-DI', 'شغّل المسّاحات حين بدأ المطر.', 'کاتێک باران دەستی پێکرد پاککەرەوەکانی شووشەی خستە کار.']),
      w('kaput', 'ka-PUT', 'غطاء المحرّك', 'کاپۆتی ئۆتۆمبێل',
        ['Tamirci kaputu açtı.', 'ta-mir-Cİ ka-pu-TU aç-TI', 'فتح الميكانيكي غطاء المحرّك.', 'مەکانیکییەکە کاپۆتی ئۆتۆمبێلەکەی کردەوە.']),
      w('egzoz', 'eg-ZOZ', 'عادم السيارة', 'ئەگزۆز',
        ['Egzoz sesi çok yüksek.', 'eg-ZOZ se-Sİ ÇOK yük-SEK', 'صوت العادم عالٍ جداً.', 'دەنگی ئەگزۆزەکە زۆر بەرزە.']),
      w('jant', 'JANT', 'جنط العجلة', 'جانت',
        ['Yeni jantlar arabaya çok yakışmış.', 'ye-Nİ jant-LAR a-ra-ba-YA ÇOK ya-kış-MIŞ', 'الجنوط الجديدة تليق بالسيارة كثيراً.', 'جانتە نوێیەکان زۆر لە ئۆتۆمبێلەکە دێن.']),
      w('stepne', 'step-NE', 'الإطار الاحتياطي', 'تایەی یەدەگ',
        ['Lastik patlayınca stepneyi taktık.', 'las-TİK pat-la-yın-CA step-ne-Yİ tak-TIK', 'ركّبنا الإطار الاحتياطي حين انفجر الإطار.', 'کاتێک تایەکە تەقییەوە تایەی یەدەگمان دانا.']),
    ]),
    ...pack('transportation', 'c1', 'noun', [
      w('debriyaj', 'deb-ri-YAJ', 'دبرياج، القابض', 'دیبریاج',
        ['Vites değiştirirken debriyaja bas.', 'vi-TES de-ğiş-ti-rir-KEN deb-ri-ya-JA BAS', 'اضغط الدبرياج عند تبديل السرعة.', 'کاتی گۆڕینی گیر پێت بخەرە سەر دیبریاج.']),
      w('kaporta', 'ka-por-TA', 'هيكل السيارة', 'جەستەی ئۆتۆمبێل',
        ['Kazadan sonra kaportası boyandı.', 'ka-za-DAN SON-ra ka-por-ta-SI bo-yan-DI', 'طُلي هيكل السيارة بعد الحادث.', 'دوای ڕووداوەکە جەستەی ئۆتۆمبێلەکە بۆیە کرا.']),
    ]),
  ], 'Sorani car vocabulary is borrowed from several languages and varies'),
];

const THE_ROAD: VocabItem[] = [
  ...pack('transportation', 'b1', 'noun', [
    w('hız sınırı', 'HIZ sı-nı-rı', 'حدّ السرعة', 'سنووری خێرایی',
      ['Şehir içinde hız sınırı elli.', 'şe-HİR i-çin-DE HIZ sı-nı-RI el-Lİ', 'حدّ السرعة داخل المدينة خمسون.', 'لە ناو شاردا سنووری خێرایی پەنجایە.']),
  ]),
  ...pack('transportation', 'b2', 'noun', [
    w('radar', 'ra-DAR', 'رادار قياس السرعة', 'ڕادار',
      ['Radara yakalanmamak için yavaşladı.', 'ra-da-RA ya-ka-lan-ma-MAK i-ÇİN ya-vaş-la-DI', 'خفّف السرعة كي لا يضبطه الرادار.', 'خێرایی کەم کردەوە تا ڕادار نەیگرێت.']),
  ]),
  ...reviewKurdish([
    ...pack('directions', 'b1', 'noun', [
      w('viraj', 'vi-RAJ', 'منعطف', 'سووچی ڕێگا',
        ['Virajda hızını azalt.', 'vi-raj-DA hı-zı-NI a-ZALT', 'خفّف سرعتك في المنعطف.', 'لە سووچی ڕێگادا خێراییەکەت کەم بکەرەوە.']),
    ]),
    ...pack('directions', 'b2', 'noun', [
      {
        ...w('rampa', 'ram-PA', 'منحدر', 'شیو',
          ['Kamyon dik rampayı zor çıktı.', 'kam-YON DİK ram-pa-YI ZOR çık-TI', 'صعدت الشاحنة المنحدر الحادّ بصعوبة.', 'بارهەڵگرەکە بە زەحمەت بە شیوە تیژەکەدا سەرکەوت.']),
        note: b('وتُقال للممرّ المائل عند المداخل أيضاً: «engelli rampası».', '«engelli rampası» = شیوی کەمئەندامان.'),
      },
    ]),
    ...pack('directions', 'c1', 'noun', [
      w('kasis', 'ka-SİS', 'مطبّ صناعي', 'بەرزکراوەی ڕێگا',
        ['Okulun önünde kasis var.', 'o-ku-LUN ö-nün-DE ka-SİS VAR', 'أمام المدرسة مطبّ.', 'لەبەردەم قوتابخانەکەدا بەرزکراوەی ڕێگا هەیە.']),
    ]),
  ], 'Sorani road terms are descriptive and vary by region'),
];

export const LEX_B26_CAR: VocabItem[] = [...FUEL_AND_PARTS, ...THE_ROAD];
