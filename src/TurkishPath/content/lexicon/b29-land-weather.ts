import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 29 — the rest of the weather forecast and the rest of the
 * map: `don`, `ayaz`, `buzlanma`, `tipi`, `yağış` and the two winds every
 * Istanbul forecast names, `poyraz` and `lodos` — with the landforms the
 * lexicon still lacked: `ırmak`, `koy`, `kayalık`, `bataklık`, `kanyon`,
 * `buzul`, `kuyu`, `baraj`.
 */

const FORECAST: VocabItem[] = [
  ...pack('weather', 'a2', 'adjective', [
    w('yağmurlu', 'yağ-mur-LU', 'ممطر', 'بارانی',
      ['Yağmurlu günlerde trafik artar.', 'yağ-mur-LU gün-ler-DE tra-FİK ar-TAR', 'يزداد الزحام في الأيام الممطرة.', 'لە ڕۆژە بارانییەکاندا هاتوچۆ زیاد دەکات.']),
  ]),
  ...pack('weather', 'b1', 'noun', [
    {
      ...w('don', 'DON', 'صقيع، تجمّد', 'شەختە',
        ['Gece don bekleniyor.', 'ge-CE DON bek-le-ni-YOR', 'يُتوقّع صقيع ليلاً.', 'بە شەو چاوەڕێی شەختە دەکرێت.']),
      note: b('وللكلمة معنى يومي مختلف تماماً: السروال الداخلي.', 'واتای دیکەی هەیە: دەرپێ.'),
    },
    {
      ...w('yağış', 'ya-ĞIŞ', 'تساقط (مطر أو ثلج)', 'بارین',
        ['Yarın yağış bekleniyor.', 'ya-RIN ya-ĞIŞ bek-le-ni-YOR', 'يُتوقّع تساقط أمطار غداً.', 'سبەینێ چاوەڕێی بارین دەکرێت.']),
      note: b('الكلمة الرسمية في نشرة الطقس، وتشمل المطر والثلج والبَرَد.', 'وشەی فەرمیی هەواشناسییە.'),
    },
  ]),
  ...pack('weather', 'b2', 'noun', [
    w('ayaz', 'a-YAZ', 'برد قارس في ليلة صافية', 'سەرمای ساف',
      ['Dışarıda keskin bir ayaz var.', 'dı-şa-rı-DA kes-KİN BİR a-YAZ VAR', 'في الخارج برد قارس.', 'لە دەرەوە سەرمایەکی ساف و توندە.']),
    w('buzlanma', 'buz-lan-MA', 'تكوّن الجليد', 'بەستنی سەهۆڵ',
      ['Yollarda buzlanma var.', 'yol-lar-DA buz-lan-MA VAR', 'هناك تجلّد على الطرق.', 'لە ڕێگاکاندا سەهۆڵ بەستووە.']),
    w('tipi', 'ti-Pİ', 'عاصفة ثلجية', 'ڕەشەبای بەفر',
      ['Tipi yüzünden yol kapandı.', 'ti-Pİ yü-zün-DEN YOL ka-pan-DI', 'أُغلق الطريق بسبب العاصفة الثلجية.', 'بەهۆی ڕەشەبای بەفرەوە ڕێگاکە داخرا.']),
  ]),
  ...reviewKurdish(pack('weather', 'c1', 'noun', [
    {
      ...w('poyraz', 'poy-RAZ', 'ريح شمالية شرقية باردة', 'بای باکوور',
        ['Poyraz denizi dalgalandırdı.', 'poy-RAZ de-ni-Zİ dal-ga-lan-dır-DI', 'أثارت الريح الشمالية أمواج البحر.', 'بای باکوور دەریای شڵەقاند.']),
      note: b('من رياح إسطنبول المعروفة بالاسم؛ تأتي بالبرد والصفاء.', 'لە بایەکانی ناوبانگداری ئیستانبوولە.'),
    },
    {
      ...w('lodos', 'LO-dos', 'ريح جنوبية غربية دافئة', 'بای باشوور',
        ['Lodos vapur seferlerini iptal ettirdi.', 'LO-dos va-PUR se-fer-le-ri-Nİ ip-TAL et-tir-Dİ', 'تسبّبت الريح الجنوبية بإلغاء رحلات العبّارات.', 'بای باشوور بوو بە هۆی هەڵوەشانەوەی گەشتەکانی کەشتی.']),
      note: b('عكس «poyraz»: دافئة ورطبة، وتوقف سفن البسفور.', 'پێچەوانەی «poyraz».'),
    },
  ]), 'Sorani names these winds descriptively, not by name'),
];

const LANDFORMS: VocabItem[] = [
  ...pack('geography', 'b1', 'noun', [
    {
      ...w('ırmak', 'ır-MAK', 'نهر كبير', 'ڕووبار',
        ['Köyün yanından bir ırmak geçiyor.', 'kö-YÜN ya-nın-DAN BİR ır-MAK ge-çi-YOR', 'يمرّ نهر بجانب القرية.', 'ڕووبارێک بەلای گوندەکەدا تێدەپەڕێت.']),
      note: b('مرادف «nehir»؛ و«dere» أصغر منهما.', 'هاوواتای «nehir»؛ «dere» بچووکترە.'),
    },
    {
      ...w('koy', 'KOY', 'خليج صغير', 'کەنداوی بچووک',
        ['Sakin bir koyda yüzdük.', 'sa-KİN BİR koy-DA yüz-DÜK', 'سبحنا في خليج صغير هادئ.', 'لە کەنداوێکی بچووکی ئارامدا مەلەمان کرد.']),
      note: b('أصغر من «körfez»؛ ولا تخلطها بفعل «koymak» يضع.', 'بچووکترە لە «körfez».'),
    },
  ]),
  ...pack('nature', 'b1', 'noun', [
    {
      ...w('kuyu', 'ku-YU', 'بئر', 'بیر',
        ['Köyde hâlâ kuyudan su çekiyorlar.', 'köy-DE hâ-LÂ ku-yu-DAN SU çe-ki-YOR-lar', 'ما زالوا يسحبون الماء من البئر في القرية.', 'لە گوندەکەدا هێشتا لە بیرەوە ئاو دەردەهێنن.']),
      note: b('ومنها «petrol kuyusu»؛ ومجازياً «kuyusunu kazmak» يحفر لأحد حفرة.', 'مەجازی: «kuyusunu kazmak».'),
    },
  ]),
  ...pack('places', 'b1', 'noun', [
    {
      ...w('baraj', 'ba-RAJ', 'سدّ', 'بەربەست',
        ['Baraj suyu azalmış.', 'ba-RAJ su-YU a-zal-MIŞ', 'انخفض ماء السدّ.', 'ئاوی بەربەستەکە کەمی کردووە.']),
      note: b('ومجازياً في الامتحانات: «baraj puanı» الحدّ الأدنى للنجاح.', 'مەجازی: «baraj puanı».'),
    },
  ]),
  ...reviewKurdish([
    ...pack('geography', 'b2', 'noun', [
      {
        ...w('bataklık', 'ba-tak-LIK', 'مستنقع', 'زۆنگاو',
          ['Bataklıkta binlerce kuş yaşıyor.', 'ba-tak-lık-TA bin-ler-CE KUŞ ya-şı-YOR', 'تعيش آلاف الطيور في المستنقع.', 'هەزاران باڵندە لە زۆنگاوەکەدا دەژین.']),
        note: b('ومجازياً للورطة: «bataklığa saplanmak» يغرق في مأزق.', 'مەجازی: «bataklığa saplanmak».'),
      },
      w('kayalık', 'ka-ya-LIK', 'موضع صخري', 'بەردەڵان',
        ['Sahilin ucu kayalık.', 'sa-hi-LİN u-CU ka-ya-LIK', 'طرف الشاطئ صخري.', 'سەری کەنارەکە بەردەڵانە.']),
      w('kanyon', 'kan-YON', 'أخدود، وادٍ ضيّق عميق', 'دەربەند',
        ['Kanyonda yürüyüş yaptık.', 'kan-yon-DA yü-rü-YÜŞ yap-TIK', 'تمشّينا في الأخدود.', 'لە دەربەندەکەدا پیاسەمان کرد.']),
    ]),
    ...pack('geography', 'c1', 'noun', [
      w('buzul', 'bu-ZUL', 'نهر جليدي', 'سەهۆڵبەند',
        ['Buzullar hızla eriyor.', 'bu-zul-LAR HIZ-la e-ri-YOR', 'تذوب الأنهار الجليدية بسرعة.', 'سەهۆڵبەندەکان بە خێرایی دەتوێنەوە.']),
    ]),
  ], 'Sorani landform names vary by region'),
];

export const LEX_B29_LAND_WEATHER: VocabItem[] = [...FORECAST, ...LANDFORMS];
