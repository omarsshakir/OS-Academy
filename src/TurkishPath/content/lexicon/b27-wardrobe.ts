import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 27 — the details of clothes (`bağcık`, `astar`, `taban`,
 * `yaka`'s neighbours) and the colour names a shopper actually hears:
 * `bordo`, `turkuaz`, `bej`, `eflatun` — the shades beyond the basic
 * palette the app already teaches.
 */

const GARMENTS: VocabItem[] = [
  ...pack('clothing', 'a2', 'noun', [
    w('şal', 'ŞAL', 'شال', 'شاڵ',
      ['Omzuna yünlü bir şal attı.', 'om-zu-NA yün-LÜ BİR ŞAL at-TI', 'ألقت شالاً صوفياً على كتفها.', 'شاڵێکی خوریی خستە سەر شانی.']),
  ]),
  ...pack('clothing', 'b1', 'noun', [
    w('papyon', 'pap-YON', 'ربطة عنق فراشية', 'پاپیۆن',
      ['Düğün için papyon taktı.', 'dü-ĞÜN i-ÇİN pap-YON tak-TI', 'وضع ربطة عنق فراشية للعرس.', 'بۆ ئاهەنگەکە پاپیۆنی لێدا.']),
    w('bağcık', 'bağ-CIK', 'رباط الحذاء', 'بەندی پێڵاو',
      ['Ayakkabının bağcıkları çözülmüş.', 'a-yak-ka-bı-NIN bağ-cık-la-RI çö-zül-MÜŞ', 'انحلّت أربطة الحذاء.', 'بەندەکانی پێڵاوەکە کراونەتەوە.']),
  ]),
  ...pack('body', 'b1', 'noun', [
    {
      ...w('taban', 'ta-BAN', 'باطن القدم؛ أرضية', 'بنی پێ',
        ['Ayakkabının tabanı aşınmış.', 'a-yak-ka-bı-NIN ta-ba-NI a-şın-MIŞ', 'تآكل نعل الحذاء.', 'بنی پێڵاوەکە ساویلکە بووە.']),
      opposite: ['tavan'],
      note: b('وهي الأرضية في مقابل «tavan» السقف؛ ومنها «taban fiyat» السعر الأدنى.', 'بەرامبەر «tavan»؛ «taban fiyat».'),
    },
  ]),
  ...reviewKurdish([
    ...pack('clothing', 'b2', 'noun', [
      {
        ...w('astar', 'as-TAR', 'بطانة الثوب', 'ئەستەر',
          ['Ceketin astarı yırtılmış.', 'ce-ke-TİN as-ta-RI yır-tıl-MIŞ', 'تمزّقت بطانة الجاكيت.', 'ئەستەری چاکەتەکە دڕاوە.']),
        note: b('وتُقال لطلاء الأساس قبل الدهان: «astar boya».', '«astar boya» = بۆیەی بنەڕەت.'),
      },
      w('kürk', 'KÜRK', 'فَرو', 'پێستی خەز',
        ['Vitrindeki kürk çok pahalı.', 'vit-rin-de-Kİ KÜRK ÇOK pa-ha-LI', 'الفَرو في الواجهة غالٍ جداً.', 'پێستە خەزەکەی ناو ویترینەکە زۆر گرانە.']),
      {
        ...w('tulum', 'tu-LUM', 'أفرول، بدلة من قطعة واحدة', 'تولوم',
          ['İşçiler mavi tulum giyiyor.', 'iş-çi-LER ma-Vİ tu-LUM gi-yi-YOR', 'يرتدي العمّال أفرولاً أزرق.', 'کرێکارەکان تولومی شین لەبەر دەکەن.']),
        note: b('ولها معنيان آخران: «tulum peyniri» جبن يُحفظ في جلد، وآلة القِربة الموسيقية.', 'واتای دیکە: «tulum peyniri»، ئامێری مۆسیقا.'),
      },
    ]),
    ...pack('clothing', 'c1', 'noun', [
      {
        ...w('kolluk', 'kol-LUK', 'عوّامة الذراع للسباحة', 'بازووبەندی مەلە',
          ['Çocuğa kolluk taktık.', 'ço-cu-ĞA kol-LUK tak-TIK', 'ألبسنا الطفل عوّامات الذراع.', 'بازووبەندی مەلەمان بە منداڵەکە کرد.']),
        note: b('ولها معنى رسمي مختلف: «kolluk kuvvetleri» قوى الأمن.', 'واتای فەرمی: «kolluk kuvvetleri».'),
      },
      w('kep', 'KEP', 'قبّعة التخرّج', 'کڵاوی دەرچوون',
        ['Mezuniyet töreninde kepler havaya atıldı.', 'me-zu-ni-YET tö-re-nin-DE kep-LER ha-va-YA a-tıl-DI', 'رُميت قبّعات التخرّج في الهواء خلال الحفل.', 'لە ڕێوڕەسمی دەرچووندا کڵاوەکان فڕێدرانە هەوا.']),
    ]),
  ], 'Sorani clothing terms here are borrowed or descriptive'),
];

const SHADES: VocabItem[] = [
  ...pack('colors', 'b1', 'adjective', [
    {
      ...w('bordo', 'bor-DO', 'عنّابي', 'ئاڵی تۆخ',
        ['Bordo bir gömlek almış.', 'bor-DO BİR göm-LEK al-MIŞ', 'اشترى قميصاً عنّابياً.', 'کراسێکی ئاڵی تۆخی کڕیوە.']),
      note: b('من مدينة Bordeaux؛ وهو لون نادٍ رياضية شهيرة في تركيا.', 'لە ناوی شاری بۆردۆوە.'),
    },
    w('turkuaz', 'tur-ku-AZ', 'فيروزي', 'شینی فیرۆزەیی',
      ['Deniz turkuaz görünüyor.', 'de-NİZ tur-ku-AZ gö-rü-nü-YOR', 'يبدو البحر فيروزياً.', 'دەریاکە بە شینی فیرۆزەیی دیارە.']),
    w('bej', 'BEJ', 'بيج', 'بێژ',
      ['Duvarları bej boyattık.', 'du-var-la-RI BEJ bo-yat-TIK', 'طلينا الجدران بلون بيج.', 'دیوارەکانمان بە بێژ بۆیە کرد.']),
  ]),
  ...pack('colors', 'c1', 'adjective', [
    {
      ...w('eflatun', 'ef-la-TUN', 'بنفسجي فاتح، لَيلكي', 'مۆری کاڵ',
        ['Eflatun perdeler odayı aydınlatmış.', 'ef-la-TUN per-de-LER o-da-YI ay-dın-lat-MIŞ', 'أضفت الستائر الليلكية نوراً على الغرفة.', 'پەردە مۆرە کاڵەکان ژوورەکەیان ڕووناک کردووە.']),
      note: b('وهي أيضاً صورة اسم أفلاطون في التركية العثمانية.', 'هەروەها ناوی ئەفلاتوون بە تورکیی کۆن.'),
    },
  ]),
  ...pack('food', 'a2', 'noun', [
    {
      ...w('hardal', 'har-DAL', 'خردل', 'خەردەل',
        ['Sosisin yanına hardal sürdü.', 'so-si-SİN ya-nı-NA har-DAL sür-DÜ', 'وضع الخردل بجانب النقانق.', 'خەردەلی لەتەنیشت سوسیجەکە دا.']),
      note: b('واسم لونها أيضاً: «hardal rengi» الخردلي.', '«hardal rengi» = ڕەنگی خەردەلی.'),
    },
  ]),
];

export const LEX_B27_WARDROBE: VocabItem[] = [...GARMENTS, ...SHADES];
