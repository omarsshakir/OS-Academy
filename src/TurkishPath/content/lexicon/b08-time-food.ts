import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 08 — the times of day that structure Turkish life (`şafak`,
 * `ikindi`, `gece yarısı`), the festival calendar (`arife`, `kurban`), and
 * the everyday dishes, preserves and drinks of Turkish food culture.
 *
 * Several of these are false friends for Arabic speakers and the notes say
 * so: `şafak` is dawn, not the evening glow of شفق; `boza` is a fermented
 * millet drink, not Levantine ice cream; `leblebi` is dry roasted chickpeas,
 * not the boiled chickpeas called لبلبي in Iraq. Dish names without an
 * established Sorani equivalent are transliterated and marked for review.
 */

const TIME: VocabItem[] = [
  ...pack('time', 'a2', 'noun', [
    {
      ...w('gün doğumu', 'GÜN do-ğu-mu', 'شروق الشمس', 'خۆرهەڵاتن',
        ['Gün doğumunu izlemek için erken kalktık.', 'GÜN do-ğu-mu-NU iz-le-MEK i-ÇİN er-KEN kalk-TIK', 'استيقظنا باكراً لمشاهدة شروق الشمس.', 'زوو هەستاین بۆ سەیرکردنی خۆرهەڵاتن.']),
      opposite: ['gün batımı'],
    },
    {
      ...w('gün batımı', 'GÜN ba-tı-mı', 'غروب الشمس', 'خۆرئاوابوون',
        ['Bu tepeden gün batımı harika görünüyor.', 'BU te-pe-DEN GÜN ba-tı-mı ha-ri-KA gö-rü-nü-YOR', 'يبدو غروب الشمس رائعاً من هذا التل.', 'لەم گردەوە خۆرئاوابوون نایاب دیارە.']),
      opposite: ['gün doğumu'],
    },
    w('gece yarısı', 'ge-CE ya-rı-sı', 'منتصف الليل', 'نیوەشەو',
      ['Gece yarısı telefon çaldı.', 'ge-CE ya-rı-sı te-le-FON çal-DI', 'رنّ الهاتف في منتصف الليل.', 'نیوەشەو تەلەفۆنەکە زەنگی لێدا.']),
  ]),
  ...pack('time', 'b1', 'noun', [
    {
      ...w('ikindi', 'i-kin-Dİ', 'العصر (وقت)', 'عەسر',
        ['İkindi vakti çay içmeye oturduk.', 'i-kin-Dİ vak-Tİ ÇAY iç-me-YE o-tur-DUK', 'جلسنا لشرب الشاي وقت العصر.', 'کاتی عەسر دانیشتین بۆ چا خواردنەوە.']),
      note: b('وقت صلاة العصر وما بعده؛ و«ikindi kahvaltısı» وجبة خفيفة مع الشاي بعد الظهر.', '«ikindi kahvaltısı» = خواردنی سووکی عەسران.'),
    },
  ]),
  ...pack('time', 'b2', 'noun', [
    {
      ...w('şafak', 'şa-FAK', 'الفجر', 'بەرەبەیان',
        ['Şafak sökerken yola çıktık.', 'şa-FAK sö-ker-KEN yo-LA çık-TIK', 'انطلقنا عند انبلاج الفجر.', 'لە کاتی بەرەبەیاندا وەڕێ کەوتین.']),
      note: b('«şafak sökmek» يطلع الفجر. انتبه: أصلها العربي «شفق»، لكن معناها في التركية ضوء الفجر لا حمرة المغيب.', '«şafak sökmek» = بەرەبەیان بوون.'),
    },
  ]),
  ...pack('culture', 'b1', 'noun', [
    {
      ...w('kurban', 'kur-BAN', 'أضحية؛ ضحيّة', 'قوربانی',
        ['Kurban Bayramı’nda etin bir kısmı fakirlere dağıtılır.', 'kur-BAN bay-ra-mın-da e-TİN BİR kıs-MI fa-kir-le-RE da-ğı-tı-LIR', 'في عيد الأضحى يُوزَّع جزء من اللحم على الفقراء.', 'لە جەژنی قوربانیدا بەشێک لە گۆشتەکە بەسەر هەژاراندا دابەش دەکرێت.']),
      note: b('ويعني «ضحيّة»: «dolandırıcılığa kurban gitti» وقع ضحيّة احتيال.', 'بە واتای قوربانیی ڕووداو: «kurban gitmek».'),
    },
  ]),
  ...pack('culture', 'b2', 'noun', [
    {
      ...w('arife', 'a-ri-FE', 'يوم الوقفة، عشية العيد', 'ڕۆژی پێش جەژن',
        ['Bayram arifesinde çarşı çok kalabalıktı.', 'bay-RAM a-ri-fe-sin-DE çar-ŞI ÇOK ka-la-ba-LIK-tı', 'كان السوق مزدحماً جداً عشية العيد.', 'لە ڕۆژی پێش جەژندا بازاڕەکە زۆر قەرەباڵغ بوو.']),
      note: b('اليوم الذي يسبق العيد؛ ومجازياً «عشية» أي حدث: «seçim arifesinde» عشية الانتخابات.', 'مەجازی: «seçim arifesinde» = پێش هەڵبژاردن.'),
    },
  ]),
];

const FOOD: VocabItem[] = [
  ...pack('food', 'a2', 'noun', [
    {
      ...w('turşu', 'tur-ŞU', 'مخلّل', 'تورشی',
        ['Kışlık turşu kurduk.', 'kış-LIK tur-ŞU kur-DUK', 'صنعنا مخلّلات للشتاء.', 'تورشیمان بۆ زستان دروست کرد.']),
      note: b('«turşu kurmak» يصنع المخلّل؛ ومجازياً «turşusu çıktı» تعب حتى الإنهاك.', '«turşu kurmak» = تورشی دروستکردن.'),
    },
    {
      ...w('salça', 'sal-ÇA', 'معجون الطماطم', 'ڕۆبی تەماتە',
        ['Yemeğe bir kaşık salça ekle.', 'ye-me-ĞE BİR ka-ŞIK sal-ÇA ek-LE', 'أضف ملعقة معجون طماطم إلى الطبخة.', 'کەوچکێک ڕۆبی تەماتە بخە ناو چێشتەکە.']),
      note: b('يكون من الطماطم أو الفلفل: «biber salçası» معجون الفلفل.', '«biber salçası» = ڕۆبی بیبەر.'),
    },
    w('sütlaç', 'süt-LAÇ', 'أرز بالحليب', 'شیربرنج',
      ['Tatlı olarak fırın sütlaç sipariş ettim.', 'tat-LI o-la-RAK fı-RIN süt-LAÇ si-pa-RİŞ et-TİM', 'طلبت أرزاً بالحليب بالفرن حلوى.', 'وەک شیرینی شیربرنجی فڕنم داوا کرد.']),
    w('künefe', 'kü-ne-FE', 'كنافة', 'کونافە',
      ['Hatay’ın künefesi çok meşhurdur.', 'ha-TA-yın kü-ne-fe-Sİ ÇOK meş-HUR-dur', 'كنافة هاتاي مشهورة جداً.', 'کونافەی هاتای زۆر بەناوبانگە.']),
    w('cacık', 'ca-CIK', 'جاجيك، لبن بالخيار', 'جاجیک',
      ['Pilavın yanında cacık çok iyi gider.', 'pi-la-VIN ya-nın-DA ca-CIK ÇOK i-Yİ gi-DER', 'الجاجيك يليق جداً مع الأرز.', 'جاجیک لەگەڵ برنج زۆر دەگونجێت.']),
    w('kuruyemiş', 'ku-ru-ye-MİŞ', 'مكسّرات', 'چەرەز',
      ['Maç izlerken kuruyemiş yeriz.', 'MAÇ iz-ler-KEN ku-ru-ye-MİŞ ye-RİZ', 'نأكل المكسّرات ونحن نشاهد المباراة.', 'کاتی سەیری یاری دەکەین چەرەز دەخۆین.']),
  ]),
  ...pack('food', 'b1', 'noun', [
    {
      ...w('kahvaltılık', 'kah-val-tı-LIK', 'مأكولات الفطور', 'خواردنی نانی بەیانی',
        ['Marketten peynir, zeytin gibi kahvaltılık aldım.', 'mar-ket-TEN pey-NİR zey-TİN gi-Bİ kah-val-tı-LIK al-DIM', 'اشتريت من السوق مأكولات فطور كالجبن والزيتون.', 'لە بازاڕەکە خواردنی نانی بەیانی وەک پەنیر و زەیتوونم کڕی.']),
      note: b('مشتقّة من «kahvaltı»، وتُستعمل صفةً أيضاً: «kahvaltılık ürünler».', '«kahvaltılık ürünler» = بەرهەمی نانی بەیانی.'),
    },
    {
      ...w('şalgam', 'şal-GAM', 'لفت؛ وعصير الشلغم', 'شێلم',
        ['Kebabın yanında bir şalgam suyu istiyorum.', 'ke-ba-BIN ya-nın-DA BİR şal-GAM su-YU is-ti-YO-rum', 'أريد عصير شلغم مع الكباب.', 'لەگەڵ کەبابەکە شەربەتێکی شێلمم دەوێت.']),
      note: b('«şalgam suyu» عصير حامض من الجزر الأسود واللفت، مشهور في أضنة ومرسين.', '«şalgam suyu» خواردنەوەیەکی ترشی گێزەری ڕەشە.'),
    },
    {
      ...w('leblebi', 'leb-le-Bİ', 'حمّص محمّص (قضامة)', 'نۆکی برژاو',
        ['Leblebi en ucuz kuruyemişlerden biridir.', 'leb-le-Bİ EN u-CUZ ku-ru-ye-miş-ler-DEN bi-Rİ-dir', 'القضامة من أرخص المكسّرات.', 'نۆکی برژاو یەکێکە لە هەرزانترین چەرەزەکان.']),
      note: b('حمّص محمّص يابس (قضامة)، لا الحمّص المسلوق الذي يُسمّى «لبلبي» في العراق.', 'نۆکی برژاوی وشک، نەک نۆکی کوڵاو.'),
    },
  ]),
  ...pack('drinks', 'b1', 'noun', [
    w('sahlep', 'sah-LEP', 'سحلب', 'سەحلەب',
      ['Soğuk havada sıcak bir sahlep iyi gelir.', 'so-ĞUK ha-va-DA sı-CAK BİR sah-LEP i-Yİ ge-LİR', 'يطيب السحلب الساخن في الجوّ البارد.', 'لە کەشی سارددا سەحلەبێکی گەرم خۆشە.']),
  ]),
  ...reviewKurdish([
    ...pack('food', 'a2', 'noun', [
      {
        ...w('mantı', 'man-TI', 'منطي (عجينة صغيرة محشوّة باللحم)', 'مانتی',
          ['Mantının üstüne sarımsaklı yoğurt dökülür.', 'man-tı-NIN üs-tü-NE sa-rım-sak-LI yo-ĞURT dö-kü-LÜR', 'يُسكب اللبن بالثوم فوق المنطي.', 'ماستی سیردار بەسەر مانتیدا دەکرێت.']),
        note: b('تُقدَّم مع اللبن بالثوم والزبدة بالفلفل الأحمر.', 'لەگەڵ ماستی سیر و کەرەی بیبەر.'),
      },
      {
        ...w('gözleme', 'göz-le-ME', 'فطيرة صاج محشوّة', 'گۆزلەمە',
          ['Köy pazarında sıcak gözleme yedik.', 'KÖY pa-za-rın-DA sı-CAK göz-le-ME ye-DİK', 'أكلنا فطائر الصاج الساخنة في سوق القرية.', 'لە بازاڕی گوندەکە گۆزلەمەی گەرممان خوارد.']),
        note: b('عجينة رقيقة تُحشى بالجبن أو السبانخ أو البطاطس وتُخبز على الصاج.', 'هەویری تەنکی پڕکراو کە لەسەر ساج دەبرژێت.'),
      },
      {
        ...w('çiğ köfte', 'ÇİĞ köf-te', 'كبّة نيّة', 'کوبەی خاو',
          ['Çiğ köfteyi marula sarıp yiyoruz.', 'ÇİĞ köf-te-Yİ ma-ru-LA sa-RIP yi-YO-ruz', 'نلفّ الكبّة النيّة بالخسّ ونأكلها.', 'کوبەی خاو لە کاهوو دەپێچین و دەیخۆین.']),
        note: b('أصلها من البرغل واللحم النيء، وتُباع اليوم غالباً بلا لحم.', 'ئەمڕۆ زۆرجار بێ گۆشت دەفرۆشرێت.'),
      },
      {
        ...w('menemen', 'me-ne-MEN', 'منمن (بيض بالطماطم والفلفل)', 'مەنەمەن',
          ['Pazar sabahları menemen yaparım.', 'pa-ZAR sa-BAH-la-rı me-ne-MEN ya-pa-RIM', 'أحضّر المنمن صباح أيام الأحد.', 'بەیانیانی یەکشەممە مەنەمەن دروست دەکەم.']),
        note: b('بيض مطهوّ مع الطماطم والفلفل، من أشهر أطباق الفطور.', 'هێلکە لەگەڵ تەماتە و بیبەر.'),
      },
    ]),
    ...pack('food', 'b1', 'noun', [
      w('pastırma', 'pas-tır-MA', 'بسطرمة', 'بەستەرمە',
        ['Kayseri pastırmasıyla ünlüdür.', 'KAY-se-ri pas-tır-ma-sıy-LA ün-LÜ-dür', 'قيصري مشهورة بالبسطرمة.', 'قەیسەری بە بەستەرمەکەی ناودارە.']),
      {
        ...w('aşure', 'a-şu-RE', 'حلوى عاشوراء', 'ئاشوورە',
          ['Muharrem ayında komşulara aşure dağıtılır.', 'mu-har-REM a-yın-DA kom-şu-la-RA a-şu-RE da-ğı-tı-LIR', 'تُوزَّع حلوى عاشوراء على الجيران في شهر محرّم.', 'لە مانگی موحەڕەمدا ئاشوورە بەسەر دراوسێکاندا دابەش دەکرێت.']),
        note: b('حلوى من القمح والبقول والفواكه المجففة، ترتبط بشهر محرّم وبالتشارك مع الجيران.', 'شیرینییەکی گەنم و دانەوێڵە و میوەی وشکە.'),
      },
      {
        ...w('kadayıf', 'ka-da-YIF', 'حلوى خيوط العجين بالشراب', 'قەدایف',
          ['Bayramda tel kadayıf yaptık.', 'bay-ram-DA TEL ka-da-YIF yap-TIK', 'صنعنا حلوى خيوط العجين في العيد.', 'لە جەژندا قەدایفی تەلمان دروست کرد.']),
        note: b('«tel kadayıf» من خيوط العجين كالكنافة لكن بلا جبن، وتُحشى غالباً بالجوز.', '«tel kadayıf» وەک کونافەیە بەڵام بێ پەنیر.'),
      },
    ]),
    ...pack('drinks', 'b1', 'noun', [
      {
        ...w('boza', 'BO-za', 'البوزة (مشروب الدخن المخمّر)', 'بۆزە',
          ['Kış akşamları sokakta boza satılırdı.', 'KIŞ ak-şam-la-RI so-kak-TA bo-ZA sa-tı-lır-DI', 'كانت البوزة تُباع في الشوارع مساء الشتاء.', 'ئێوارانی زستان بۆزە لە شەقامدا دەفرۆشرا.']),
        note: b('مشروب شتوي كثيف مخمّر من الدخن تُرشّ عليه القرفة والقضامة؛ وليس «البوظة» بمعنى المثلّجات في الشام.', 'خواردنەوەیەکی زستانی خەستی ترشاوی گاڵە.'),
      },
    ]),
  ], 'dish names without an established Sorani equivalent are transliterated'),
];

export const LEX_B08_TIME_FOOD: VocabItem[] = [...TIME, ...FOOD];
