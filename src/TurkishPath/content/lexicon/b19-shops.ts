import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 19 — the specialist shops and services of a Turkish
 * neighbourhood that a newcomer needs to find: where to buy a notebook
 * (`kırtasiye`), a screw (`nalbur`), a ring (`kuyumcu`) or cheese
 * (`şarküteri`), and who to call when locked out (`çilingir`).
 *
 * Shop types with no single Sorani equivalent are described and flagged for
 * review.
 */

const SHOPS: VocabItem[] = [
  ...pack('shopping', 'a2', 'noun', [
    w('çiçekçi', 'çi-çek-Çİ', 'بائع زهور', 'گوڵفرۆش',
      ['Çiçekçiden bir buket gül aldım.', 'çi-çek-çi-DEN BİR bu-KET GÜL al-DIM', 'اشتريت باقة ورد من بائع الزهور.', 'چەپکێک گوڵم لە گوڵفرۆشەکە کڕی.']),
    {
      ...w('kargo', 'KAR-go', 'شحن الطرود', 'کارگۆ',
        ['Siparişim yarın kargoyla gelecek.', 'si-pa-ri-ŞİM ya-RIN kar-goy-LA ge-le-CEK', 'ستصل طلبيتي غداً عبر الشحن.', 'داواکارییەکەم سبەینێ بە کارگۆ دەگات.']),
      note: b('في تركيا يُطلق على شركات توصيل الطرود جميعاً: «kargoya vermek» يرسل بالشحن.', '«kargoya vermek» = ناردن بە کارگۆ.'),
    },
  ]),
  ...pack('shopping', 'b1', 'noun', [
    w('kuyumcu', 'ku-yum-CU', 'صائغ؛ محلّ مجوهرات', 'زێڕنگەر',
      ['Nişan yüzüklerini kuyumcudan aldık.', 'ni-ŞAN yü-zük-le-ri-Nİ ku-yum-cu-DAN al-DIK', 'اشترينا خواتم الخطوبة من الصائغ.', 'ئەڵقەکانی دەستگیرانیمان لە زێڕنگەر کڕی.']),
    w('optik', 'op-TİK', 'محلّ نظّارات', 'دوکانی چاویلکە',
      ['Gözlüğümün camını optikte değiştirdim.', 'göz-lü-ğü-MÜN ca-mı-NI op-tik-TE de-ğiş-tir-DİM', 'غيّرت عدسة نظّارتي في محلّ النظّارات.', 'شووشەی چاویلکەکەم لە دوکانی چاویلکە گۆڕی.']),
    {
      ...w('kuru temizleme', 'ku-RU te-miz-le-me', 'التنظيف الجاف', 'پاککردنەوەی وشک',
        ['Takım elbisemi kuru temizlemeye verdim.', 'ta-KIM el-bi-se-Mİ ku-RU te-miz-le-me-YE ver-DİM', 'أعطيت بدلتي للتنظيف الجاف.', 'چاکەتەکەم دا بە پاککردنەوەی وشک.']),
      note: b('يُطلق على المحلّ نفسه أيضاً.', 'بۆ دوکانەکە خۆیشی دەگوترێت.'),
    },
  ]),
  ...pack('work', 'b1', 'noun', [
    w('çilingir', 'çi-lin-GİR', 'قفّال، مصلّح الأقفال', 'قفڵچی',
      ['Anahtarı içeride unuttum, çilingir çağırdım.', 'a-nah-ta-RI i-çe-ri-DE u-nut-TUM çi-lin-GİR ça-ğır-DIM', 'نسيت المفتاح في الداخل فاستدعيت القفّال.', 'کلیلەکەم لە ژوورەوە بیر چوو، بانگی قفڵچیم کرد.']),
    w('tamirhane', 'ta-mir-ha-NE', 'ورشة تصليح', 'شوێنی چاککردنەوە',
      ['Arabamı tamirhaneye bıraktım.', 'a-ra-ba-MI ta-mir-ha-ne-YE bı-rak-TIM', 'تركت سيارتي في ورشة التصليح.', 'ئۆتۆمبێلەکەم لە شوێنی چاککردنەوە جێهێشت.']),
  ]),
  ...pack('transportation', 'b1', 'noun', [
    w('oto yıkama', 'O-to yı-ka-ma', 'مغسلة سيارات', 'ئۆتۆمبێلشۆر',
      ['Yağmurdan sonra arabayı oto yıkamaya götürdüm.', 'yağ-mur-DAN SON-ra a-ra-ba-YI O-to yı-ka-ma-YA gö-tür-DÜM', 'أخذت السيارة إلى المغسلة بعد المطر.', 'دوای باران ئۆتۆمبێلەکەم برد بۆ ئۆتۆمبێلشۆر.']),
  ]),
  ...pack('school', 'a2', 'noun', [
    {
      ...w('fotokopi', 'fo-to-ko-Pİ', 'نسخة مصوّرة', 'فۆتۆکۆپی',
        ['Kimliğimin fotokopisini çektirdim.', 'kim-li-ği-MİN fo-to-ko-pi-si-Nİ çek-tir-DİM', 'صوّرت نسخة من هويّتي.', 'فۆتۆکۆپییەکی ناسنامەکەمم کرد.']),
      note: b('«fotokopi çekmek» يصوّر نسخة؛ ويُطلق على المحلّ أيضاً.', '«fotokopi çekmek» = کۆپی گرتن.'),
    },
  ]),
  ...reviewKurdish([
    ...pack('shopping', 'a2', 'noun', [
      w('kırtasiye', 'kır-ta-si-YE', 'قرطاسية، مكتبة أدوات مدرسية', 'دوکانی قرتاسیە',
        ['Okul başlamadan kırtasiyeden defter aldık.', 'o-KUL baş-la-ma-DAN kır-ta-si-ye-DEN def-TER al-DIK', 'اشترينا الدفاتر من القرطاسية قبل بدء المدرسة.', 'پێش دەستپێکردنی قوتابخانە دەفتەرمان لە دوکانی قرتاسیە کڕی.']),
    ]),
    ...pack('shopping', 'b1', 'noun', [
      w('şarküteri', 'şar-kü-te-Rİ', 'محلّ الأجبان واللحوم المصنّعة', 'دوکانی پەنیر و گۆشتی ئامادە',
        ['Kahvaltı için şarküteriden peynir ve sucuk aldık.', 'kah-val-TI i-ÇİN şar-kü-te-ri-DEN pey-NİR VE su-CUK al-DIK', 'اشترينا الجبن والسجق من محلّ الأجبان للفطور.', 'بۆ نانی بەیانی پەنیر و سوجوقمان لە دوکانی پەنیر کڕی.']),
    ]),
    ...pack('shopping', 'b2', 'noun', [
      w('nalbur', 'nal-BUR', 'محلّ أدوات البناء والعدّة', 'دوکانی کەرەسەی بینا',
        ['Vida ve boya almak için nalbura gittim.', 'vi-DA VE bo-YA al-MAK i-ÇİN nal-bu-RA git-TİM', 'ذهبت إلى محلّ العدّة لشراء براغٍ وطلاء.', 'بۆ کڕینی بورغی و بۆیە چوومە دوکانی کەرەسەی بینا.']),
      w('züccaciye', 'züc-ca-ci-YE', 'محلّ الأواني المنزلية', 'دوکانی قاپ و قاچاغ',
        ['Yeni ev için züccaciyeden tabak takımı aldık.', 'ye-Nİ EV i-ÇİN züc-ca-ci-ye-DEN ta-BAK ta-kı-MI al-DIK', 'اشترينا طقم صحون من محلّ الأواني للبيت الجديد.', 'بۆ ماڵە نوێکە کۆمەڵێک قاپمان لە دوکانی قاپ و قاچاغ کڕی.']),
    ]),
    ...pack('shopping', 'c1', 'noun', [
      w('tuhafiye', 'tu-ha-fi-YE', 'محلّ الخرداوات (أزرار وخيوط)', 'دوکانی دەرزی و دەزوو',
        ['Düğme ve iplik almak için tuhafiyeye uğradım.', 'düğ-ME VE ip-LİK al-MAK i-ÇİN tu-ha-fi-ye-YE uğ-ra-DIM', 'مررت بمحلّ الخرداوات لشراء أزرار وخيوط.', 'بۆ کڕینی دوگمە و دەزوو چوومە دوکانی دەرزی و دەزوو.']),
    ]),
  ], 'Turkish shop types with no single Sorani equivalent are described'),
];

export const LEX_B19_SHOPS: VocabItem[] = SHOPS;
