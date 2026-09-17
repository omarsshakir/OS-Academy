import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 22 — what things are made of, and what they are measured
 * with: metals (`alüminyum`, `kurşun`, `kalay`, `tunç`), man-made
 * materials (`naylon`, `kauçuk`, `mukavva`, `sunta`), the fabrics a
 * shopper asks for by name (`keten`, `kadife`, `tül`, `saten`, `kot`), and
 * the two everyday measuring words `metre` and `terazi`.
 */

const METALS: VocabItem[] = [
  ...pack('tools', 'b2', 'noun', [
    w('alüminyum', 'a-lü-min-YUM', 'ألمنيوم', 'ئەلەمنیۆم',
      ['Pencere çerçeveleri alüminyumdan.', 'pen-ce-RE çer-çe-ve-le-Rİ a-lü-min-yum-DAN', 'إطارات النوافذ من الألمنيوم.', 'چوارچێوەی پەنجەرەکان لە ئەلەمنیۆمن.']),
    {
      ...w('kurşun', 'kur-ŞUN', 'رصاص', 'قورقوشم',
        ['Eski borular kurşundan yapılırmış.', 'es-Kİ bo-ru-LAR kur-şun-DAN ya-pı-lır-MIŞ', 'كانت المواسير القديمة تُصنع من الرصاص.', 'بۆرییە کۆنەکان لە قورقوشم دروست دەکران.']),
      note: b('وهي رصاصة السلاح أيضاً؛ ومنها «kurşun kalem» قلم الرصاص.', 'هەروەها فیشەک؛ «kurşun kalem» = پێنووسی ڕەساس.'),
    },
  ]),
  ...pack('tools', 'b2', 'adjective', [
    {
      ...w('paslanmaz', 'pas-lan-MAZ', 'لا يصدأ، ستانلس', 'ژەنگ نەگر',
        ['Paslanmaz çelik tencereler daha dayanıklı.', 'pas-lan-MAZ çe-LİK ten-ce-re-LER da-HA da-ya-nık-LI', 'قدور الستانلس ستيل أمتن.', 'مەنجەڵی پۆڵای ژەنگ نەگر بەهێزترە.']),
      note: b('من «paslanmak» بصيغة النفي الاسمية: ما لا يصدأ.', 'لە «paslanmak»ەوە بە شێوەی نەرێنی.'),
    },
  ]),
  ...reviewKurdish(pack('tools', 'c1', 'noun', [
    {
      ...w('kalay', 'ka-LAY', 'قصدير', 'قەڵای',
        ['Bakır kaplar kalaylanır.', 'ba-KIR kap-LAR ka-lay-la-NIR', 'تُطلى أواني النحاس بالقصدير.', 'قاپە مسییەکان بە قەڵای ڕووپۆش دەکرێن.']),
      note: b('«kalaylamak» يطلي بالقصدير، وهو عمل تقليدي لأواني النحاس.', '«kalaylamak» = قەڵایکردن.'),
    },
    w('tunç', 'TUNÇ', 'برونز', 'بڕۆنز',
      ['Müzede tunçtan yapılmış heykeller var.', 'mü-ze-DE tunç-TAN ya-pıl-MIŞ hey-kel-LER VAR', 'في المتحف تماثيل مصنوعة من البرونز.', 'لە مۆزەخانەکەدا پەیکەری لە بڕۆنز دروستکراو هەیە.']),
  ]), 'Sorani metal names are borrowed differently by region'),
];

const MADE_MATERIALS: VocabItem[] = [
  ...pack('tools', 'b2', 'noun', [
    w('naylon', 'nay-LON', 'نايلون', 'نایلۆن',
      ['Market naylon poşet vermiyor artık.', 'mar-KET nay-LON po-ŞET ver-Mİ-yor AR-tık', 'لم يعد السوق يعطي أكياس نايلون.', 'مارکێتەکە ئیتر کیسەی نایلۆن نادات.']),
    w('çuval', 'çu-VAL', 'كيس كبير، جوال', 'جوواڵ',
      ['Patatesleri çuvala doldurduk.', 'pa-ta-tes-le-Rİ çu-va-LA dol-dur-DUK', 'عبّأنا البطاطا في الجوال.', 'پەتاتەکانمان کردە ناو جوواڵەکە.']),
  ]),
  ...reviewKurdish([
    ...pack('tools', 'b2', 'noun', [
      w('mukavva', 'mu-kav-VA', 'كرتون مقوّى', 'مقەوا',
        ['Kitapları mukavva kutulara yerleştirdik.', 'ki-tap-la-RI mu-kav-VA ku-tu-la-RA yer-leş-tir-DİK', 'رتّبنا الكتب في صناديق من الكرتون المقوّى.', 'کتێبەکانمان لە سندوقی مقەوادا ڕێکخست.']),
    ]),
    ...pack('tools', 'c1', 'noun', [
      w('kauçuk', 'ka-u-ÇUK', 'مطّاط', 'کاوچوک',
        ['Ayakkabının tabanı kauçuktan.', 'a-yak-ka-bı-NIN ta-ba-NI ka-u-çuk-TAN', 'نعل الحذاء من المطّاط.', 'بنی پێڵاوەکە لە کاوچوکە.']),
      {
        ...w('sunta', 'sun-TA', 'خشب مضغوط', 'تەختەی پەستێنراو',
          ['Ucuz mobilyalar suntadan yapılıyor.', 'u-CUZ mo-bil-ya-LAR sun-ta-DAN ya-pı-lı-YOR', 'يُصنع الأثاث الرخيص من الخشب المضغوط.', 'کەلوپەلی هەرزان لە تەختەی پەستێنراو دروست دەکرێت.']),
        note: b('في مقابل «ahşap» الخشب الطبيعي.', 'بەرامبەر «ahşap» کە دارە سروشتییەکەیە.'),
      },
    ]),
  ], 'Sorani names for manufactured materials are borrowed and vary'),
];

const FABRICS_AND_MEASURES: VocabItem[] = [
  ...pack('clothing', 'a2', 'noun', [
    {
      ...w('kot', 'KOT', 'قماش الجينز', 'جینز',
        ['Yeni bir kot pantolon aldım.', 'ye-Nİ BİR KOT pan-to-LON al-DIM', 'اشتريت بنطال جينز جديداً.', 'پانتۆڵێکی جینزی نوێم کڕی.']),
      note: b('وتُستعمل وحدها بمعنى البنطال: «kotumu giydim»؛ ومنها «kot ceket».', 'بە تەنیاش: «kotumu giydim».'),
    },
  ]),
  ...pack('clothing', 'b2', 'noun', [
    w('keten', 'ke-TEN', 'كتّان', 'کەتان',
      ['Yazın keten gömlek çok rahat.', 'ya-ZIN ke-TEN göm-LEK ÇOK ra-HAT', 'قميص الكتّان مريح جداً في الصيف.', 'لە هاویندا کراسی کەتان زۆر ئاسوودەیە.']),
    w('kadife', 'ka-di-FE', 'مخمل', 'مەخمەڵ',
      ['Koltuklar kırmızı kadifeyle kaplı.', 'kol-tuk-LAR kır-mı-ZI ka-di-fey-LE kap-LI', 'الكنبات مكسوّة بالمخمل الأحمر.', 'قەنەفەکان بە مەخمەڵی سوور داپۆشراون.']),
  ]),
  ...pack('math', 'a2', 'noun', [
    {
      ...w('metre', 'met-RE', 'متر؛ شريط القياس', 'مەتر',
        ['Duvarın uzunluğunu metreyle ölçtük.', 'du-va-RIN u-zun-lu-ğu-NU met-rey-LE ölç-TÜK', 'قسنا طول الجدار بشريط القياس.', 'درێژیی دیوارەکەمان بە مەتر پێوا.']),
      note: b('تدلّ على وحدة الطول وعلى أداة القياس معاً.', 'هەم یەکەی پێوانە و هەم ئامرازەکە.'),
    },
  ]),
  ...pack('tools', 'b1', 'noun', [
    {
      ...w('terazi', 'te-ra-Zİ', 'ميزان', 'تەرازوو',
        ['Manav domatesleri teraziye koydu.', 'ma-NAV do-ma-tes-le-Rİ te-ra-zi-YE koy-DU', 'وضع الخضريّ الطماطم على الميزان.', 'سەوزەفرۆشەکە تەماتەکانی خستە سەر تەرازووەکە.']),
      note: b('وهو برج الميزان في الأبراج أيضاً.', 'هەروەها بورجی تەرازوو.'),
    },
  ]),
  ...reviewKurdish([
    ...pack('house', 'b2', 'noun', [
      w('tül', 'TÜL', 'تُل، قماش شفاف للستائر', 'تۆڕی پەردە',
        ['Pencereye beyaz tül astık.', 'pen-ce-re-YE be-YAZ TÜL as-TIK', 'علّقنا تُلاً أبيض على النافذة.', 'تۆڕی پەردەی سپیمان لە پەنجەرەکە هەڵواسی.']),
    ]),
    ...pack('clothing', 'c1', 'noun', [
      w('saten', 'sa-TEN', 'ساتان', 'ساتەن',
        ['Yastık kılıfları satenden.', 'yas-TIK kı-lıf-la-RI sa-ten-DEN', 'أكياس الوسائد من الساتان.', 'بەرگی سەرینەکان لە ساتەنن.']),
    ]),
  ], 'Sorani fabric names are borrowed and regionally variable'),
];

export const LEX_B22_MATERIALS: VocabItem[] = [...METALS, ...MADE_MATERIALS, ...FABRICS_AND_MEASURES];
