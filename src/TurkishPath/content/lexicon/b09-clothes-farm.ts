import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 09 — clothing and accessories beyond the core wardrobe
 * (`kol saati`, `yağmurluk`, `başörtüsü`, `topuklu ayakkabı`) and the
 * vocabulary of the village and the farm year: crops, the threshing floor,
 * the harvest, and the people who work the land.
 */

const CLOTHES: VocabItem[] = [
  ...pack('clothing', 'a2', 'noun', [
    w('kol saati', 'KOL sa-a-ti', 'ساعة يد', 'کاتژمێری دەست',
      ['Babam bana mezuniyet hediyesi olarak kol saati aldı.', 'ba-BAM ba-NA me-zu-ni-YET he-di-ye-Sİ o-la-RAK KOL sa-a-ti al-DI', 'اشترى لي أبي ساعة يد هدية تخرّج.', 'باوکم وەک دیاریی دەرچوون کاتژمێرێکی دەستی بۆ کڕیم.']),
    w('spor ayakkabı', 'SPOR a-yak-ka-bı', 'حذاء رياضي', 'پێڵاوی وەرزشی',
      ['Uzun yürüyüş için spor ayakkabı giy.', 'u-ZUN yü-rü-YÜŞ i-ÇİN SPOR a-yak-ka-bı GİY', 'البس حذاءً رياضياً للمشي الطويل.', 'بۆ ڕۆیشتنی درێژ پێڵاوی وەرزشی لەپێ بکە.']),
  ]),
  ...pack('clothing', 'b1', 'noun', [
    w('yağmurluk', 'yağ-mur-LUK', 'معطف المطر', 'بارانی',
      ['Yağmurluğunu almayı unutma, hava bozacak.', 'yağ-mur-lu-ğu-NU al-ma-YI u-NUT-ma ha-VA bo-za-CAK', 'لا تنسَ معطف المطر، سيسوء الطقس.', 'بیرت نەچێت بارانییەکەت بەرێت، کەشەکە تێکدەچێت.']),
    {
      ...w('atlet', 'at-LET', 'قميص داخلي بلا أكمام؛ رياضي', 'فانێلەی بێقۆڵ؛ وەرزشوان',
        ['Yazın gömleğin altına atlet giymem.', 'YA-zın göm-le-ğin al-tı-NA at-LET GİY-mem', 'لا ألبس قميصاً داخلياً تحت القميص في الصيف.', 'لە هاویندا فانێلەی بێقۆڵ لە ژێر کراسەکەم لەبەر ناکەم.']),
      note: b('معنى آخر: «رياضي في ألعاب القوى»، ومنه «atletizm».', 'واتای تر: وەرزشوانی یاریی قوەت — «atletizm».'),
    },
    w('topuklu ayakkabı', 'to-puk-LU a-yak-ka-bı', 'حذاء بكعب عالٍ', 'پێڵاوی پاژنەبەرز',
      ['Düğünde bütün gece topuklu ayakkabıyla dans etti.', 'dü-ğün-DE bü-TÜN ge-CE to-puk-LU a-yak-ka-bıy-la DANS et-Tİ', 'رقصت طوال الليل في العرس بحذاء ذي كعب عالٍ.', 'لە ئاهەنگەکەدا هەموو شەو بە پێڵاوی پاژنەبەرزەوە سەمای کرد.']),
    w('başörtüsü', 'BAŞ-ör-tü-sü', 'غطاء الرأس', 'سەرپۆش',
      ['Annem başörtüsünü bağlayıp dışarı çıktı.', 'an-NEM BAŞ-ör-tü-sü-nü bağ-la-YIP DI-şa-rı çık-TI', 'ربطت أمي غطاء رأسها وخرجت.', 'دایکم سەرپۆشەکەی بەست و چووە دەرەوە.']),
  ]),
  ...reviewKurdish([
    ...pack('clothing', 'b1', 'noun', [
      {
        ...w('tayt', 'TAYT', 'جوارب نسائية سميكة؛ ليقنز', 'تەیت',
          ['Etek altına siyah tayt giydi.', 'e-TEK al-tı-NA si-YAH TAYT giy-Dİ', 'لبست جوارب سوداء سميكة تحت التنورة.', 'تەیتێکی ڕەشی لە ژێر تەنوورەکە لەبەر کرد.']),
        note: b('يُطلق على الجوارب النسائية السميكة وعلى البنطال الضيّق المرن.', 'بۆ گۆرەوی ئەستوور و پانتۆڵی تەسکیش.'),
      },
      {
        ...w('kaban', 'ka-BAN', 'معطف شتوي سميك', 'پاڵتۆی ئەستوور',
          ['Hava soğuyunca yünlü kabanımı çıkardım.', 'ha-VA so-ğu-yun-CA yün-LÜ ka-ba-nı-MI çı-kar-DIM', 'حين برد الجوّ أخرجت معطفي الصوفي.', 'کاتی هەوا سارد بوو، پاڵتۆ خورییەکەمم دەرهێنا.']),
        note: b('معطف شتوي سميك، أقصر عادةً من «palto».', 'کورتترە لە «palto».'),
      },
    ]),
    ...pack('clothing', 'b2', 'noun', [
      w('fular', 'fu-LAR', 'وشاح رقيق', 'ملپێچی تەنک',
        ['Boynuna ipek bir fular bağladı.', 'boy-nu-NA i-PEK BİR fu-LAR bağ-la-DI', 'ربطت وشاحاً حريرياً حول عنقها.', 'ملپێچێکی ئاوریشمی بە ملییەوە بەست.']),
    ]),
  ], 'Sorani names for these garments vary by region'),
];

const FARM: VocabItem[] = [
  ...pack('nature', 'a2', 'noun', [
    w('buğday', 'buğ-DAY', 'قمح', 'گەنم',
      ['Ekmek buğday unundan yapılır.', 'ek-MEK buğ-DAY u-nun-DAN ya-pı-LIR', 'يُصنع الخبز من دقيق القمح.', 'نان لە ئاردی گەنم دروست دەکرێت.']),
    w('traktör', 'trak-TÖR', 'جرّار', 'تراکتۆر',
      ['Çiftçi sabah erkenden traktörle tarlaya çıktı.', 'çift-Çİ sa-BAH er-ken-DEN trak-tör-LE tar-la-YA çık-TI', 'خرج المزارع باكراً بالجرّار إلى الحقل.', 'جووتیارەکە بەیانی زوو بە تراکتۆرەکە چووە کێڵگەکە.']),
    w('tarla', 'tar-LA', 'حقل', 'کێڵگە',
      ['Köyde babamın küçük bir tarlası var.', 'köy-DE ba-ba-MIN kü-ÇÜK BİR tar-la-SI VAR', 'لأبي حقل صغير في القرية.', 'باوکم لە گوندەکە کێڵگەیەکی بچووکی هەیە.']),
    w('çiftlik', 'çift-LİK', 'مزرعة', 'مەزرا',
      ['Tatilde bir çiftlikte hayvanlarla ilgilendik.', 'ta-til-DE BİR çift-lik-TE hay-van-lar-LA il-gi-len-DİK', 'اعتنينا بالحيوانات في مزرعة خلال العطلة.', 'لە پشووەکەدا لە مەزرایەک ئاگامان لە ئاژەڵەکان بوو.']),
  ]),
  ...pack('nature', 'b1', 'noun', [
    w('arpa', 'ar-PA', 'شعير', 'جۆ',
      ['Arpa hayvan yemi olarak da kullanılır.', 'ar-PA hay-VAN ye-Mİ o-la-RAK DA kul-la-nı-LIR', 'يُستعمل الشعير علفاً للحيوانات أيضاً.', 'جۆ وەک ئالیکی ئاژەڵیش بەکاردێت.']),
    w('tütün', 'tü-TÜN', 'تبغ', 'تووتن',
      ['Bu bölgede eskiden tütün yetiştirilirdi.', 'BU böl-ge-DE es-ki-DEN tü-TÜN ye-tiş-ti-ri-lir-Dİ', 'كان التبغ يُزرع في هذه المنطقة قديماً.', 'لە کۆندا لەم ناوچەیەدا تووتن دەچێنرا.']),
    {
      ...w('bağ', 'BAĞ', 'كرم العنب؛ رابط', 'ڕەز؛ پەیوەندی',
        ['Dedemin üzüm bağında çalıştık.', 'de-de-MİN ü-ZÜM ba-ğın-DA ça-lış-TIK', 'عملنا في كرم العنب الذي يملكه جدّي.', 'لە ڕەزی تریی باپیرمدا کارمان کرد.']),
      note: b('معنى آخر شائع: «رابط، صلة» — «aramızda güçlü bir bağ var» بيننا رابط قوي.', 'واتای تر: پەیوەندی — «aramızda güçlü bir bağ var».'),
    },
    w('saman', 'sa-MAN', 'تبن، قشّ', 'کا',
      ['Ahırın köşesinde saman balyaları duruyordu.', 'a-hı-RIN kö-şe-sin-DE sa-MAN bal-ya-la-RI du-ru-YOR-du', 'كانت بالات التبن في زاوية الإسطبل.', 'بەستەی کا لە گۆشەی تەویلەکەدا دانرابوون.']),
  ]),
  ...pack('work', 'b1', 'noun', [
    w('bahçıvan', 'bah-çı-VAN', 'بستانيّ', 'باخەوان',
      ['Bahçıvan gülleri budadı.', 'bah-çı-VAN gül-le-Rİ bu-da-DI', 'قلّم البستانيّ الورود.', 'باخەوانەکە گوڵەکانی بڕییەوە.']),
  ]),
  ...pack('society', 'a2', 'noun', [
    w('köylü', 'köy-LÜ', 'قرويّ، فلّاح', 'گوندنشین',
      ['Köylüler bize taze yumurta ve peynir verdi.', 'köy-lü-LER bi-ZE ta-ZE yu-mur-TA VE pey-NİR ver-Dİ', 'أعطانا القرويون بيضاً وجبناً طازجاً.', 'گوندنشینەکان هێلکە و پەنیری تازەیان پێداین.']),
  ]),
  ...pack('nature', 'b2', 'noun', [
    w('gübre', 'güb-RE', 'سماد', 'پەین',
      ['Organik gübre toprağı zenginleştirir.', 'or-ga-NİK güb-RE top-ra-ĞI zen-gin-leş-ti-RİR', 'يُغني السماد العضوي التربة.', 'پەینی ئۆرگانیک خاک بەپیت دەکات.']),
    w('ekin', 'e-KİN', 'زرع قائم، محصول', 'کشت',
      ['Kuraklık yüzünden ekinler kurudu.', 'ku-rak-LIK yü-zün-DEN e-kin-LER ku-ru-DU', 'جفّت المزروعات بسبب الجفاف.', 'کشتەکان بەهۆی وشکەساڵییەوە وشک بوون.']),
    {
      ...w('harman', 'har-MAN', 'بيدر؛ خلطة', 'خەرمان',
        ['Köyde buğday harmanı yapılıyordu.', 'köy-DE buğ-DAY har-ma-NI ya-pı-lı-YOR-du', 'كانوا يدرسون القمح على البيدر في القرية.', 'لە گوندەکەدا خەرمانی گەنم دەکرا.']),
      note: b('معنى آخر: «خلطة» — «çay harmanı» خلطة شاي.', 'واتای تر: تێکەڵە — «çay harmanı».'),
    },
    w('hasat', 'ha-SAT', 'حصاد', 'دروێنە',
      ['Bu yıl fındık hasadı çok iyi geçti.', 'BU YIL fın-DIK ha-sa-DI ÇOK i-Yİ geç-Tİ', 'كان حصاد البندق جيداً جداً هذا العام.', 'ئەمساڵ دروێنەی فندق زۆر باش بوو.']),
  ]),
  ...pack('nature', 'b2', 'verb', [
    {
      ...w('biçmek', 'biç-MEK', 'يحصد؛ يقصّ', 'دروێنەکردن',
        ['Dedem çayırdaki otları tırpanla biçti.', 'de-DEM ça-yır-da-Kİ ot-la-RI tır-pan-LA biç-Tİ', 'حصد جدّي أعشاب المرج بالمنجل الكبير.', 'باپیرم گیای مێرگەکەی بە داسی گەورە دروێنە کرد.']),
      note: b('معنى آخر: «يقدّر» — «fiyat biçmek» يقدّر السعر.', 'واتای تر: نرخ دانان — «fiyat biçmek».'),
    },
  ]),
  ...reviewKurdish(pack('food', 'b1', 'noun', [
    w('yulaf', 'yu-LAF', 'شوفان', 'شۆفان',
      ['Kahvaltıda sütlü yulaf yiyorum.', 'kah-val-tı-DA süt-LÜ yu-LAF yi-YO-rum', 'آكل الشوفان بالحليب في الفطور.', 'لە نانی بەیانیدا شۆفان بە شیرەوە دەخۆم.']),
  ]), 'Sorani has no settled native word for oats; loanword used'),
];

export const LEX_B09_CLOTHES_FARM: VocabItem[] = [...CLOTHES, ...FARM];
