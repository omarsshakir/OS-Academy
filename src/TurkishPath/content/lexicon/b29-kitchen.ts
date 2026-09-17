import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 29 — cooking at home: the dough and what rolls it
 * (`hamur`, `oklava`, `yufka`'s tools), the pots a Turkish kitchen
 * actually owns (`düdüklü tencere`, `kevgir`, `demlik`), the methods
 * (`kaynatmak`, `tuzlamak`, `kızartma`, `kavurma`, `güveç`, `tandır`,
 * `şiş`) and the baking-cupboard staples.
 */

const DOUGH_AND_TOOLS: VocabItem[] = [
  ...pack('food', 'a2', 'noun', [
    {
      ...w('hamur', 'ha-MUR', 'عجين', 'هەویر',
        ['Hamuru yarım saat dinlendirdik.', 'ha-mu-RU ya-RIM sa-AT din-len-dir-DİK', 'أرحنا العجين نصف ساعة.', 'هەویرەکەمان نیو کاتژمێر حەواندەوە.']),
      note: b('«hamur işi» المعجّنات، و«hamur açmak» يفرد العجين.', '«hamur işi»، «hamur açmak».'),
    },
  ]),
  ...pack('house', 'b1', 'noun', [
    {
      ...w('demlik', 'dem-LİK', 'إبريق الشاي العلوي', 'دەملیک',
        ['Demliği çaydanlığın üstüne koydu.', 'dem-li-Ğİ çay-dan-lı-ĞIN üs-tü-NE koy-DU', 'وضع إبريق الشاي فوق الغلّاية.', 'دەملیکەکەی خستە سەر کەتلییەکە.']),
      note: b('الطبقة العليا في إبريق الشاي التركي المزدوج: فيها الشاي المركّز.', 'بەشی سەرەوەی کەتلیی تورکی.'),
    },
  ]),
  ...reviewKurdish([
    ...pack('house', 'b1', 'noun', [
      w('oklava', 'ok-la-VA', 'شوبك، مرقاق العجين', 'تیرەی هەویر',
        ['Yufkayı oklavayla açtı.', 'yuf-ka-YI ok-la-vay-LA aç-TI', 'فرد الرقاق بالشوبك.', 'نانە تەنکەکەی بە تیرەی هەویر ڕاخست.']),
    ]),
    ...pack('house', 'b2', 'noun', [
      w('kevgir', 'kev-GİR', 'مصفاة، مغرفة مثقوبة', 'کەفگیر',
        ['Makarnayı kevgirde süzdü.', 'ma-kar-na-YI kev-gir-DE süz-DÜ', 'صفّى المعكرونة في المصفاة.', 'ماکارۆنییەکەی لە کەفگیردا پاڵاوت.']),
      w('düdüklü tencere', 'dü-dük-LÜ ten-ce-re', 'قدر الضغط', 'مەنجەڵی فشار',
        ['Nohutu düdüklü tencerede pişirdim.', 'no-hu-TU dü-dük-LÜ ten-ce-re-DE pi-şir-DİM', 'طبخت الحمّص في قدر الضغط.', 'نۆکەکەم لە مەنجەڵی فشاردا لێنا.']),
      w('folyo', 'FOL-yo', 'ورق ألمنيوم', 'فۆیل',
        ['Balığı folyoya sarıp fırına verdi.', 'ba-lı-ĞI fol-yo-YA sa-RIP fı-rı-NA ver-Dİ', 'لفّ السمكة بورق الألمنيوم وأدخلها الفرن.', 'ماسییەکەی بە فۆیل پێچایەوە و خستییە فڕنەوە.']),
      w('streç film', 'STREÇ film', 'نايلون لفّ الطعام', 'نایلۆنی خۆراک',
        ['Salatanın üstünü streç filmle kapattı.', 'sa-la-ta-NIN üs-tü-NÜ STREÇ film-LE ka-pat-TI', 'غطّى السلطة بنايلون اللفّ.', 'سەری زەڵاتەکەی بە نایلۆنی خۆراک داپۆشی.']),
    ]),
  ], 'Sorani kitchen terms are borrowed or descriptive'),
];

const METHODS: VocabItem[] = [
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('kaynatmak', 'kay-nat-MAK', 'يغلي شيئاً', 'کوڵاندن',
        ['Suyu beş dakika kaynattı.', 'su-YU BEŞ da-ki-KA kay-nat-TI', 'غلى الماء خمس دقائق.', 'ئاوەکەی پێنج خولەک کوڵاند.']),
      note: b('المتعدّي من «kaynamak» يغلي بنفسه.', 'کرداری تێپەڕی «kaynamak»ە.'),
    },
  ]),
  ...pack('food', 'b1', 'noun', [
    {
      ...w('kızartma', 'kı-zart-MA', 'قلي، طعام مقلي', 'برژاندن',
        ['Patates kızartması çocukların favorisi.', 'pa-ta-TES kı-zart-ma-SI ço-cuk-la-RIN fa-vo-ri-Sİ', 'البطاطا المقلية هي المفضّلة عند الأطفال.', 'پەتاتەی برژاو دڵخوازی منداڵانە.']),
      note: b('اسم للفعل صار اسم طبق: «patates kızartması».', 'بووە بە ناوی خواردن.'),
    },
  ]),
  ...pack('tools', 'b1', 'noun', [
    {
      ...w('şiş', 'ŞİŞ', 'سيخ', 'سیخ',
        ['Etleri şişe dizdi.', 'et-le-Rİ şi-ŞE diz-Dİ', 'رصّ قطع اللحم في السيخ.', 'گۆشتەکانی لە سیخەکەدا ڕیز کرد.']),
      note: b('ومنها «şiş kebap»؛ ولها معنى «منتفخ» من «şişmek».', '«şiş kebap»؛ لە «şişmek»ەوە: ئاوساو.'),
    },
  ]),
  ...pack('food', 'b2', 'verb', [
    w('tuzlamak', 'tuz-la-MAK', 'يملّح', 'خوێدان',
      ['Balıkları tuzlayıp buzluğa koydu.', 'ba-lık-la-RI tuz-la-YIP buz-lu-ĞA koy-DU', 'ملّح السمك ووضعه في الفريزر.', 'ماسییەکانی خوێی پێدا و خستنییە بەفرگر.']),
  ]),
  ...reviewKurdish([
    ...pack('food', 'b2', 'noun', [
      {
        ...w('kavurma', 'ka-vur-MA', 'لحم مقلي يُحفظ', 'گۆشتی برژاو',
          ['Kahvaltıda kavurma yedik.', 'kah-val-tı-DA ka-vur-MA ye-DİK', 'أكلنا اللحم المقلي على الفطور.', 'لە نانی بەیانیدا گۆشتی برژاومان خوارد.']),
        note: b('طريقة حفظ قديمة للحم؛ ومن الفعل «kavurmak» يقلي بلا ماء.', 'ڕێگای کۆنی پاراستنی گۆشت.'),
      },
      {
        ...w('güveç', 'gü-VEÇ', 'طبخة الفخّار', 'گوێچ',
          ['Sebzeli güveç fırında pişiyor.', 'seb-ze-Lİ gü-VEÇ fı-rın-DA pi-şi-YOR', 'طبخة الخضار بالفخّار في الفرن.', 'گوێچی سەوزە لە فڕندا دەپێژرێت.']),
        note: b('اسم للإناء الفخّاري وللطبخة التي تُطبخ فيه معاً.', 'هەم قاپەکە و هەم خواردنەکە.'),
      },
      w('salamura', 'sa-la-mu-RA', 'محفوظ في الماء والملح', 'خوێاو',
        ['Peyniri salamurada sakladık.', 'pey-ni-Rİ sa-la-mu-ra-DA sak-la-DIK', 'حفظنا الجبن في الماء والملح.', 'پەنیرەکەمان لە ئاوی خوێدا پاراست.']),
    ]),
    ...pack('food', 'c1', 'noun', [
      w('tandır', 'tan-DIR', 'تنّور', 'تەنوور',
        ['Ekmek tandırda pişiyor.', 'ek-MEK tan-dır-DA pi-şi-YOR', 'يُخبز الخبز في التنّور.', 'نان لە تەنووردا دەپێژرێت.']),
    ]),
  ], 'Sorani cooking terms vary by region'),
];

const BAKING_CUPBOARD: VocabItem[] = reviewKurdish([
  ...pack('food', 'b2', 'noun', [
    w('irmik', 'ir-MİK', 'سميد', 'سەمید',
      ['İrmikten tatlı yaptı.', 'ir-mik-TEN tat-LI yap-TI', 'صنع حلوى من السميد.', 'لە سەمید شیرینییەکی دروست کرد.']),
    w('kabartma tozu', 'ka-bart-MA to-zu', 'بيكنغ باودر', 'خومێری',
      ['Keke bir paket kabartma tozu koydu.', 'ke-KE BİR pa-KET ka-bart-MA to-zu koy-DU', 'وضع كيس بيكنغ باودر في الكيك.', 'پاکەتێک خومێریی خستە ناو کێکەکەوە.']),
  ]),
  ...pack('food', 'c1', 'noun', [
    w('nişasta', 'ni-şas-TA', 'نشا', 'نیشاستە',
      ['Muhallebiye biraz nişasta ekledi.', 'mu-hal-le-bi-YE bi-RAZ ni-şas-TA ek-le-Dİ', 'أضاف قليلاً من النشا إلى المهلّبية.', 'کەمێک نیشاستەی خستە ناو مەهەڵەبییەکەوە.']),
  ]),
], 'Sorani baking vocabulary is borrowed and inconsistent');

export const LEX_B29_KITCHEN: VocabItem[] = [...DOUGH_AND_TOOLS, ...METHODS, ...BAKING_CUPBOARD];
