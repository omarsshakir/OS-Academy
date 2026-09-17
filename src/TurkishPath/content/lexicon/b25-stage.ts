import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 25 — the stage and the lens: putting on a play (`replik`,
 * `kostüm`, `dekor`, `kulis`, `suflör`, `perde arası`, `prömiyer`),
 * dancing (`bale`, `koreografi`, `halk oyunu`) and taking a picture
 * (`objektif`, `flaş`, `poz`, `tripod`, `deklanşör`, `çözünürlük`).
 */

const THEATRE: VocabItem[] = [
  ...pack('media', 'a2', 'noun', [
    w('komedi', 'ko-me-Dİ', 'كوميديا', 'کۆمیدیا',
      ['Akşam bir komedi filmi izledik.', 'ak-ŞAM BİR ko-me-Dİ fil-Mİ iz-le-DİK', 'شاهدنا مساءً فيلماً كوميدياً.', 'ئێوارە فیلمێکی کۆمیدیامان بینی.']),
  ]),
  ...pack('arts', 'b1', 'noun', [
    {
      ...w('kostüm', 'kos-TÜM', 'زيّ تمثيلي', 'جلوبەرگی ڕۆڵ',
        ['Oyuncular tarihî kostümler giydi.', 'o-yun-cu-LAR ta-ri-Hİ kos-tüm-LER giy-Dİ', 'ارتدى الممثّلون أزياءً تاريخية.', 'ئەکتەرەکان جلوبەرگی مێژووییان لەبەر کرد.']),
      note: b('وتُقال لطقم المرأة الرسمي أيضاً: «kadın kostümü».', 'بۆ جلی ڕەسمیی ژنانیش.'),
    },
    w('dekor', 'de-KOR', 'ديكور المسرح', 'دیکۆر',
      ['Sahnenin dekoru bir köy evini andırıyor.', 'sah-ne-NİN de-ko-RU BİR KÖY e-vi-Nİ an-dı-rı-YOR', 'ديكور المسرح يشبه بيتاً ريفياً.', 'دیکۆری شانۆکە لە ماڵێکی گوند دەچێت.']),
    w('perde arası', 'per-DE a-ra-sı', 'استراحة بين الفصول', 'پشووی نێوان بەشەکان',
      ['Perde arasında çay içtik.', 'per-DE a-ra-sın-DA ÇAY iç-TİK', 'شربنا الشاي في الاستراحة.', 'لە پشووی نێوان بەشەکاندا چایمان خواردەوە.']),
  ]),
  ...pack('media', 'b2', 'noun', [
    w('replik', 'rep-LİK', 'جملة حوارية في التمثيل', 'دێڕی گفتوگۆ',
      ['Aktör repliğini unuttu.', 'ak-TÖR rep-li-ği-Nİ u-nut-TU', 'نسي الممثّل جملته.', 'ئەکتەرەکە دێڕی گفتوگۆکەی لەبیر چوو.']),
  ]),
  ...pack('literary', 'b2', 'noun', [
    w('trajedi', 'tra-je-Dİ', 'تراجيديا، مأساة', 'تراژیدیا',
      ['Oyun bir aşk trajedisi.', 'o-YUN BİR AŞK tra-je-di-Sİ', 'المسرحية مأساة حبّ.', 'شانۆکە تراژیدیایەکی ئەڤینە.']),
    w('oyun yazarı', 'o-YUN ya-za-rı', 'كاتب مسرحي', 'نووسەری شانۆ',
      ['Bu oyun yazarı klasikleri yeniden yorumluyor.', 'BU o-YUN ya-za-RI kla-sik-le-Rİ ye-ni-DEN yo-rum-lu-YOR', 'يعيد هذا الكاتب المسرحي تفسير الكلاسيكيات.', 'ئەم نووسەری شانۆیە کلاسیکەکان بە شێوەیەکی نوێ لێکدەداتەوە.']),
  ]),
  ...reviewKurdish(pack('media', 'c1', 'noun', [
    {
      ...w('kulis', 'ku-LİS', 'كواليس', 'پشت شانۆ',
        ['Sanatçıyla kuliste tanıştık.', 'sa-nat-çıy-LA ku-lis-TE ta-nış-TIK', 'تعرّفنا إلى الفنّان في الكواليس.', 'لە پشت شانۆدا ئاشنای هونەرمەندەکە بووین.']),
      note: b('ومجازياً في السياسة: «kulis yapmak» يسعى وراء الكواليس.', 'مەجازی: «kulis yapmak».'),
    },
    w('suflör', 'suf-LÖR', 'ملقّن المسرح', 'وشەدەر',
      ['Suflör oyuncuya fısıldadı.', 'suf-LÖR o-yun-cu-YA fı-sıl-da-DI', 'همس الملقّن للممثّل.', 'وشەدەرەکە بۆ ئەکتەرەکە چپەی کرد.']),
    w('prömiyer', 'prö-mi-YER', 'العرض الأول', 'یەکەم نمایش',
      ['Filmin prömiyeri dün akşam yapıldı.', 'fil-MİN prö-mi-ye-Rİ DÜN ak-ŞAM ya-pıl-DI', 'أُقيم العرض الأول للفيلم مساء أمس.', 'یەکەم نمایشی فیلمەکە دوێنێ ئێوارە ئەنجام درا.']),
  ]), 'Sorani theatre vocabulary is borrowed or descriptive'),
];

const DANCE: VocabItem[] = [
  ...pack('arts', 'b1', 'noun', [
    w('bale', 'ba-LE', 'باليه', 'باڵێ',
      ['Kızı haftada iki gün baleye gidiyor.', 'kı-ZI haf-ta-DA i-Kİ GÜN ba-le-YE gi-di-YOR', 'تذهب ابنته إلى الباليه يومين في الأسبوع.', 'کچەکەی هەفتەی دوو ڕۆژ دەچێتە باڵێ.']),
  ]),
  ...pack('culture', 'b1', 'noun', [
    {
      ...w('halk oyunu', 'HALK o-yu-nu', 'رقصة شعبية', 'سەمای فۆلکلۆری',
        ['Festivalde halk oyunu gösterisi vardı.', 'fes-ti-val-DE HALK o-yu-nu gös-te-ri-Sİ var-DI', 'كان في المهرجان عرض للرقص الشعبي.', 'لە فێستیڤاڵەکەدا نمایشی سەمای فۆلکلۆری هەبوو.']),
      note: b('لكلّ منطقة رقصتها: «halay» في الشرق، «horon» في البحر الأسود، «zeybek» في الغرب.', 'هەر ناوچەیەک سەمای خۆی هەیە.'),
    },
  ]),
  ...reviewKurdish(pack('arts', 'c1', 'noun', [
    w('koreografi', 'ko-re-og-ra-Fİ', 'تصميم الرقص', 'کۆریۆگرافی',
      ['Dansın koreografisini genç bir sanatçı hazırladı.', 'dan-SIN ko-re-og-ra-fi-si-Nİ GENÇ BİR sa-nat-ÇI ha-zır-la-DI', 'أعدّ تصميم الرقصة فنّان شابّ.', 'کۆریۆگرافی سەماکەی هونەرمەندێکی گەنج ئامادەی کرد.']),
  ]), 'a borrowed technical term with no settled Sorani form'),
];

const CAMERA: VocabItem[] = [
  ...pack('technology', 'a2', 'noun', [
    w('kamera', 'KA-me-ra', 'كاميرا', 'کامێرا',
      ['Kamerayı sehpanın üstüne koydu.', 'KA-me-ra-yı seh-pa-NIN üs-tü-NE koy-DU', 'وضع الكاميرا على الطاولة الصغيرة.', 'کامێراکەی خستە سەر مێزە بچووکەکە.']),
  ]),
  ...pack('technology', 'b1', 'noun', [
    {
      ...w('flaş', 'FLAŞ', 'فلاش التصوير', 'فلاش',
        ['Karanlıkta flaş kullanmak gerekti.', 'ka-ran-lık-TA FLAŞ kul-lan-MAK ge-rek-Tİ', 'لزم استعمال الفلاش في العتمة.', 'لە تاریکیدا پێویست بوو فلاش بەکاربهێنرێت.']),
      note: b('وتُقال للخبر العاجل: «flaş haber».', '«flaş haber» = هەواڵی گرنگ.'),
    },
  ]),
  ...pack('media', 'b1', 'noun', [
    {
      ...w('poz', 'POZ', 'وضعية للتصوير', 'پۆز',
        ['Fotoğraf için poz verdiler.', 'fo-toğ-RAF i-ÇİN POZ ver-di-LER', 'وقفوا وضعيةً للصورة.', 'بۆ وێنەکە پۆزیان دا.']),
      note: b('«poz vermek» يقف للصورة؛ و«poz kesmek» يتباهى.', '«poz vermek»، «poz kesmek».'),
    },
  ]),
  ...pack('work', 'b2', 'noun', [
    {
      ...w('makyöz', 'mak-YÖZ', 'خبيرة مكياج', 'مەکیاژکەر',
        ['Makyöz oyuncuyu sahneye hazırladı.', 'mak-YÖZ o-yun-cu-YU sah-ne-YE ha-zır-la-DI', 'هيّأت خبيرة المكياج الممثّل للمسرح.', 'مەکیاژکەرەکە ئەکتەرەکەی بۆ شانۆ ئامادە کرد.']),
      note: b('وللرجل «makyör»؛ ولمن يضع المكياج عامّةً «makyajcı».', 'بۆ پیاو: «makyör».'),
    },
  ]),
  ...reviewKurdish([
    ...pack('technology', 'b2', 'noun', [
      {
        ...w('objektif', 'ob-jek-TİF', 'عدسة الكاميرا', 'لێنزی کامێرا',
          ['Fotoğrafçı objektifi değiştirdi.', 'fo-toğ-raf-ÇI ob-jek-ti-Fİ de-ğiş-tir-Dİ', 'غيّر المصوّر العدسة.', 'وێنەگرەکە لێنزەکەی گۆڕی.']),
        note: b('وتأتي صفةً بمعنى «موضوعي»: «objektif bir değerlendirme».', 'وەک ئاوەڵناو: بابەتی.'),
      },
      w('tripod', 'tri-POD', 'حامل ثلاثي للكاميرا', 'سێپایە',
        ['Kamerayı tripoda sabitledi.', 'KA-me-ra-yı tri-po-DA sa-bit-le-Dİ', 'ثبّت الكاميرا على الحامل الثلاثي.', 'کامێراکەی لەسەر سێپایەکە جێگیر کرد.']),
      w('çözünürlük', 'çö-zü-nür-LÜK', 'دقّة الصورة', 'ڕوونیی وێنە',
        ['Ekranın çözünürlüğü çok yüksek.', 'ek-ra-NIN çö-zü-nür-lü-ĞÜ ÇOK yük-SEK', 'دقّة الشاشة عالية جداً.', 'ڕوونیی شاشەکە زۆر بەرزە.']),
    ]),
    ...pack('technology', 'c1', 'noun', [
      w('deklanşör', 'dek-lan-ŞÖR', 'زرّ التصوير', 'دوگمەی وێنەگرتن',
        ['Deklanşöre basmadan önce nefesini tuttu.', 'dek-lan-şö-RE bas-ma-DAN ÖN-ce ne-fe-si-Nİ tut-TU', 'حبس أنفاسه قبل الضغط على زرّ التصوير.', 'پێش پەستان بە دوگمەی وێنەگرتن هەناسەی گرت.']),
    ]),
    ...pack('media', 'c1', 'noun', [
      w('pozlama', 'poz-la-MA', 'التعريض الضوئي', 'ڕووناکیدان',
        ['Uzun pozlama geceyi gündüz gibi gösterdi.', 'u-ZUN poz-la-MA ge-ce-Yİ gün-DÜZ gi-Bİ gös-ter-Dİ', 'أظهر التعريض الطويل الليل كالنهار.', 'ڕووناکیدانی درێژ شەوی وەک ڕۆژ نیشان دا.']),
    ]),
  ], 'Sorani photographic terms are borrowed and unsettled'),
];

export const LEX_B25_STAGE: VocabItem[] = [...THEATRE, ...DANCE, ...CAMERA];
