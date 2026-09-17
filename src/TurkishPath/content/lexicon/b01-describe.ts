import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 01 — describing things and people, and how things are done.
 *
 * Adjectives are authored in their natural pairs wherever both halves are
 * genuinely antonyms (`sessiz` / `gürültülü`, `kalabalık` / `tenha`, `doğal` /
 * `yapay`), so the opposites section grows with the vocabulary instead of
 * being authored separately. `sığ` also completes a pair the curriculum had
 * been pointing at for a while: `derin` already named it as its opposite, with
 * nothing on the other end.
 *
 * Several notes warn Arabic speakers off a meaning the word does not have in
 * Turkish (`garip`, `nazik`, `müsait`, `tuhaf`). These are the adjectives a
 * learner "already knows" and then uses wrongly.
 *
 * The adverbs in `-ca / -ce` show one more productive pattern: an adjective
 * plus the suffix is an adverb of manner (`yavaş → yavaşça`, `dikkatli →
 * dikkatlice`).
 */

const QUALITIES: VocabItem[] = [
  ...pack('adjectives', 'a2', 'adjective', [
    {
      ...w('alçak', 'al-ÇAK', 'منخفض؛ دنيء', 'نزم؛ پەست',
        ['Bu köprü çok alçak, kamyon geçemez.', 'BU köp-RÜ ÇOK al-ÇAK kam-YON ge-ÇE-mez', 'هذا الجسر منخفض جداً، لا تستطيع الشاحنة المرور.', 'ئەم پردە زۆر نزمە، بارهەڵگر ناتوانێت تێپەڕێت.']),
      opposite: ['yüksek'],
      note: b('عن الإنسان تعني «دنيء، خسيس»، وهي إهانة قوية.', 'بۆ مرۆڤ «پەست»ە و جنێوێکی بەهێزە.'),
    },
    {
      ...w('ıslak', 'ıs-LAK', 'مبلّل', 'تەڕ',
        ['Saçların ıslak, önce kurut.', 'saç-la-RIN ıs-LAK ön-CE ku-RUT', 'شعرك مبلّل، جفّفه أولاً.', 'قژت تەڕە، سەرەتا وشکی بکەرەوە.']),
      opposite: ['kuru'],
    },
    {
      ...w('kuru', 'ku-RU', 'جافّ', 'وشک',
        ['Kuru bir havlu verir misin?', 'ku-RU BİR hav-LU ve-RİR mi-SİN', 'هل تعطيني منشفة جافّة؟', 'خاولییەکی وشکم دەدەیتێ؟']),
      opposite: ['ıslak'],
      collocations: ['kuru fasulye', 'kuru temizleme'],
    },
    {
      ...w('ünlü', 'ün-LÜ', 'مشهور', 'بەناوبانگ',
        ['Bu şarkıcı Türkiye’de çok ünlü.', 'BU şar-kı-CI tür-ki-YE-de ÇOK ün-LÜ', 'هذا المغنّي مشهور جداً في تركيا.', 'ئەم گۆرانیبێژە لە تورکیا زۆر بەناوبانگە.']),
      note: b('في دروس القواعد لها معنى آخر: «ünlü» = حرف علّة (صوت ليّن)، و«ünsüz» = حرف صامت.', 'لە وانەی ڕێزماندا: «ünlü» = بزوێن، «ünsüz» = نەبزوێن.'),
    },
    {
      ...w('sıkıcı', 'sı-kı-CI', 'مملّ', 'بێزارکەر',
        ['Film o kadar sıkıcıydı ki uyudum.', 'FİLM O ka-DAR sı-kı-CIY-dı ki u-yu-DUM', 'كان الفيلم مملّاً لدرجة أنني نمت.', 'فیلمەکە ئەوەندە بێزارکەر بوو کە خەوم لێکەوت.']),
      opposite: ['eğlenceli'],
    },
    w('komik', 'ko-MİK', 'مضحك', 'پێکەنیناوی',
      ['Çok komik bir hikâye anlattı.', 'ÇOK ko-MİK BİR hi-kâ-YE an-lat-TI', 'روى قصة مضحكة جداً.', 'چیرۆکێکی زۆر پێکەنیناوی گێڕایەوە.']),
    {
      ...w('eğlenceli', 'eğ-len-ce-Lİ', 'ممتع، مسلٍّ', 'خۆش، سەرگەرمکەر',
        ['Parti çok eğlenceliydi.', 'par-Tİ ÇOK eğ-len-ce-LİY-di', 'كانت الحفلة ممتعة جداً.', 'ئاهەنگەکە زۆر خۆش بوو.']),
      opposite: ['sıkıcı'],
    },
    {
      ...w('tehlikeli', 'teh-li-ke-Lİ', 'خطِر', 'مەترسیدار',
        ['Gece yalnız yürümek tehlikeli.', 'ge-CE yal-NIZ yü-rü-MEK teh-li-ke-Lİ', 'المشي وحيداً ليلاً خطِر.', 'بە تەنیا ڕۆیشتن لە شەودا مەترسیدارە.']),
      opposite: ['güvenli'],
    },
    {
      ...w('sessiz', 'ses-SİZ', 'هادئ، صامت', 'بێدەنگ',
        ['Kütüphanede sessiz olun.', 'kü-tüp-ha-ne-DE ses-SİZ o-LUN', 'كونوا هادئين في المكتبة.', 'لە کتێبخانەدا بێدەنگ بن.']),
      opposite: ['gürültülü'],
    },
    {
      ...w('kalabalık', 'ka-la-ba-LIK', 'مزدحم؛ حشد', 'قەرەباڵغ',
        ['Metro sabahları çok kalabalık.', 'met-RO sa-bah-la-RI ÇOK ka-la-ba-LIK', 'المترو مزدحم جداً صباحاً.', 'مێترۆکە بەیانیان زۆر قەرەباڵغە.']),
      opposite: ['tenha'],
      note: b('تُستعمل اسماً أيضاً: «bir kalabalık toplandı» تجمّع حشد من الناس.', 'وەک ناویش: «bir kalabalık toplandı».'),
    },
    w('basit', 'ba-SİT', 'بسيط', 'سادە',
      ['Soru çok basitti.', 'so-RU ÇOK ba-SİT-ti', 'كان السؤال بسيطاً جداً.', 'پرسیارەکە زۆر سادە بوو.']),
    w('normal', 'nor-MAL', 'عادي، طبيعي', 'ئاسایی',
      ['Biraz yorgunum ama bu normal.', 'bi-RAZ yor-gu-NUM A-ma BU nor-MAL', 'أنا متعب قليلاً لكن هذا عادي.', 'کەمێک ماندووم بەڵام ئەمە ئاساییە.']),
    {
      ...w('özel', 'ö-ZEL', 'خاصّ', 'تایبەت',
        ['Özel hayatım hakkında konuşmak istemiyorum.', 'ö-ZEL ha-ya-TIM hak-KIN-da ko-nuş-MAK is-TE-mi-yo-rum', 'لا أريد الحديث عن حياتي الخاصة.', 'نامەوێت باسی ژیانی تایبەتی خۆم بکەم.']),
      opposite: ['genel'],
      collocations: ['özel okul', 'özel hayat'],
    },
    {
      ...w('farklı', 'fark-LI', 'مختلف', 'جیاواز',
        ['İkiz ama çok farklılar.', 'i-KİZ A-ma ÇOK fark-lı-LAR', 'توأمان لكنهما مختلفان جداً.', 'دووانەن بەڵام زۆر جیاوازن.']),
      opposite: ['benzer'],
      note: b('المقارَن به بحالة «-den / -dan»: «benden farklı» مختلف عنّي.', 'بە «-den / -dan»: «benden farklı».'),
    },
  ]),
  ...pack('adjectives', 'b1', 'adjective', [
    {
      ...w('sığ', 'SIĞ', 'ضحل', 'تەنک',
        ['Burası sığ, çocuklar rahatça yüzebilir.', 'bu-ra-SI SIĞ ço-cuk-LAR ra-hat-ÇA yü-ze-bi-LİR', 'هذا المكان ضحل، يستطيع الأطفال السباحة بسهولة.', 'ئێرە تەنکە، منداڵەکان دەتوانن بە ئاسانی مەلە بکەن.']),
      opposite: ['derin'],
      note: b('مجازاً: «sığ bir düşünce» فكرة سطحية.', 'بە مەجاز: «sığ bir düşünce» بیرێکی ڕووکەش.'),
    },
    {
      ...w('güvenli', 'gü-ven-Lİ', 'آمن', 'سەلامەت',
        ['Bu mahalle çok güvenli.', 'BU ma-hal-LE ÇOK gü-ven-Lİ', 'هذا الحيّ آمن جداً.', 'ئەم گەڕەکە زۆر سەلامەتە.']),
      opposite: ['tehlikeli'],
    },
    {
      ...w('gürültülü', 'gü-rül-tü-LÜ', 'صاخب', 'پڕدەنگ',
        ['Otel odası çok gürültülüydü.', 'o-TEL o-da-SI ÇOK gü-rül-tü-LÜY-dü', 'كانت غرفة الفندق صاخبة جداً.', 'ژووری ئوتێلەکە زۆر پڕدەنگ بوو.']),
      opposite: ['sessiz'],
    },
    {
      ...w('tenha', 'ten-HA', 'خالٍ من الناس', 'چۆڵ',
        ['Sabah erken sokaklar tenha.', 'sa-BAH er-KEN so-kak-LAR ten-HA', 'الشوارع خالية في الصباح الباكر.', 'بەیانی زوو شەقامەکان چۆڵن.']),
      opposite: ['kalabalık'],
    },
    {
      ...w('doğal', 'do-ĞAL', 'طبيعي', 'سروشتی',
        ['Doğal ürünler daha pahalı.', 'do-ĞAL ü-rün-LER da-HA pa-ha-LI', 'المنتجات الطبيعية أغلى.', 'بەرهەمە سروشتییەکان گرانترن.']),
      opposite: ['yapay'],
      note: b('معنى ثانٍ: «أمر مفهوم، متوقَّع» — «bu çok doğal» هذا طبيعي تماماً.', 'واتای دووەم: ئاسایی — «bu çok doğal».'),
    },
    {
      ...w('yapay', 'ya-PAY', 'اصطناعي', 'دەستکرد',
        ['Bu çiçekler yapay, gerçek değil.', 'BU çi-çek-LER ya-PAY ger-ÇEK de-ĞİL', 'هذه الأزهار اصطناعية، ليست حقيقية.', 'ئەم گوڵانە دەستکردن، ڕاستەقینە نین.']),
      opposite: ['doğal'],
      collocations: ['yapay zekâ', 'yapay çiçek'],
    },
    {
      ...w('garip', 'ga-RİP', 'غريب، عجيب؛ مسكين', 'سەیر؛ بەستەزمان',
        ['Garip bir ses duydum.', 'ga-RİP BİR SES duy-DUM', 'سمعت صوتاً غريباً.', 'دەنگێکی سەیرم بیست.']),
      note: b(
        '⚠️ تعني «عجيب، غير مألوف»، وقد تعني «مسكين، وحيد» («garip adam»). أما «الغريب عن البلد» فهو «yabancı».',
        '⚠️ واتای «سەیر» و «بەستەزمان»ە؛ کەسی نامۆ «yabancı»یە.',
      ),
    },
    {
      ...w('tuhaf', 'tu-HAF', 'غريب، عجيب', 'سەیر',
        ['Bugün çok tuhaf davranıyorsun.', 'bu-GÜN ÇOK tu-HAF dav-ra-nı-YOR-sun', 'تتصرّف بغرابة شديدة اليوم.', 'ئەمڕۆ زۆر سەیر ڕەفتار دەکەیت.']),
      note: b('⚠️ لا تعني «تحفة»: «tuhaf» في التركية = غريب، مريب.', '⚠️ واتای «تحفة» نییە: tuhaf = سەیر.'),
    },
    {
      ...w('genel', 'ge-NEL', 'عامّ', 'گشتی',
        ['Genel olarak memnunum.', 'ge-NEL o-la-RAK mem-nu-NUM', 'أنا راضٍ بشكل عام.', 'بە گشتی ڕازیم.']),
      opposite: ['özel'],
      collocations: ['genel olarak', 'genel müdür'],
    },
    {
      ...w('benzer', 'ben-ZER', 'مشابه', 'هاوشێوە',
        ['İki ülkenin kültürü çok benzer.', 'i-Kİ ül-ke-NİN kül-tü-RÜ ÇOK ben-ZER', 'ثقافة البلدين متشابهة جداً.', 'کولتووری هەردوو وڵاتەکە زۆر هاوشێوەیە.']),
      opposite: ['farklı'],
    },
    {
      ...w('müsait', 'mü-sa-İT', 'متفرّغ، مناسب', 'بەتاڵ، گونجاو',
        ['Yarın müsait misin?', 'ya-RIN mü-sa-İT mi-SİN', 'هل أنت متفرّغ غداً؟', 'سبەینێ کاتت هەیە؟']),
      note: b(
        '⚠️ لا تعني «مساعد». تُسأل لمعرفة إن كان الشخص متاحاً: «müsait misiniz?» هل لديك وقت؟',
        '⚠️ واتای «یاریدەدەر» نییە: «müsait misiniz?» = کاتت هەیە؟',
      ),
    },
    {
      ...w('rahatsız', 'ra-hat-SIZ', 'منزعج؛ متوعّك', 'ناڕەحەت',
        ['Gürültüden çok rahatsız oldum.', 'gü-rül-tü-DEN ÇOK ra-hat-SIZ ol-DUM', 'انزعجت كثيراً من الضجيج.', 'زۆر لە دەنگەدەنگەکە ناڕەحەت بووم.']),
      collocations: ['rahatsız etmek', 'rahatsız olmak'],
      note: b(
        '«rahatsız etmek» = يُزعج، ومنها العبارة المهذّبة: «rahatsız ettiğim için özür dilerim» آسف على الإزعاج.',
        '«rahatsız etmek» = بێزارکردن: «rahatsız ettiğim için özür dilerim».',
      ),
    },
  ]),
];

const FEELING: VocabItem[] = pack('emotions', 'a2', 'adjective', [
  w('mutsuz', 'mut-SUZ', 'تعيس', 'ناخۆش، بەدبەخت',
    ['İşinde çok mutsuz görünüyor.', 'i-şin-DE ÇOK mut-SUZ gö-rü-nü-YOR', 'يبدو تعيساً جداً في عمله.', 'لە کارەکەیدا زۆر ناخۆش دیارە.']),
  w('sakin', 'sa-KİN', 'هادئ', 'ئارام',
    ['Sakin ol, her şey yoluna girecek.', 'sa-KİN OL HER ŞEY yo-lu-NA gi-re-CEK', 'اهدأ، سيكون كل شيء على ما يرام.', 'ئارام بە، هەموو شتێک چاک دەبێتەوە.']),
]);

const CHARACTER: VocabItem[] = [
  ...pack('personality', 'a2', 'adjective', [
    {
      ...w('meraklı', 'me-rak-LI', 'فضولي، شغوف', 'کونجکاو',
        ['Çocuklar çok meraklıdır, her şeyi sorarlar.', 'ço-cuk-LAR ÇOK me-rak-LI-dır HER şe-Yİ so-rar-LAR', 'الأطفال فضوليون جداً، يسألون عن كل شيء.', 'منداڵان زۆر کونجکاون، پرسیار لە هەموو شتێک دەکەن.']),
      note: b('مع «-e / -a» تعني «شغوف بـ»: «futbola meraklı» شغوف بكرة القدم.', 'لەگەڵ «-e / -a»: «futbola meraklı» = حەز لە تۆپی پێ.'),
    },
    {
      ...w('nazik', 'na-ZİK', 'مهذّب، لطيف التعامل', 'بەڕێز، نەرمونیان',
        ['Görevli bize çok nazik davrandı.', 'gö-rev-Lİ bi-ZE ÇOK na-ZİK dav-ran-DI', 'عاملنا الموظّف بلطف كبير.', 'فەرمانبەرەکە زۆر بە ڕێزەوە مامەڵەی لەگەڵ کردین.']),
      note: b('⚠️ لا تعني «ناعم أو هشّ»؛ في التركية «مهذّب، لطيف التعامل».', '⚠️ واتای «ناسک» نییە؛ لە تورکیدا «بەڕێز»ە.'),
    },
    {
      ...w('akıllı', 'a-kıl-LI', 'عاقل، ذكي', 'ژیر',
        ['Akıllı bir çocuk, her şeyi çabuk öğreniyor.', 'a-kıl-LI BİR ço-CUK HER şe-Yİ ça-BUK öğ-re-ni-YOR', 'طفل ذكي، يتعلّم كل شيء بسرعة.', 'منداڵێکی ژیرە، هەموو شتێک خێرا فێر دەبێت.']),
      collocations: ['akıllı telefon'],
    },
    {
      ...w('zeki', 'ze-Kİ', 'ذكي، فطِن', 'زیرەک',
        ['Zeki ama hiç çalışmıyor.', 'ze-Kİ A-ma HİÇ ça-LIŞ-mı-yor', 'ذكي لكنه لا يدرس أبداً.', 'زیرەکە بەڵام هیچ ناخوێنێت.']),
      note: b('الفرق عن «akıllı»: «zeki» سرعة الفهم، و«akıllı» حُسن التصرّف.', 'zeki خێرا تێگەیشتنە؛ akıllı ژیری لە ڕەفتاردایە.'),
    },
    w('sevimli', 'se-vim-Lİ', 'ظريف، لطيف', 'شیرین',
      ['Ne kadar sevimli bir köpek!', 'NE ka-DAR se-vim-Lİ BİR kö-PEK', 'يا له من كلب ظريف!', 'چ سەگێکی شیرینە!']),
    w('yaramaz', 'ya-ra-MAZ', 'شقي', 'شەیتان (بۆ منداڵ)',
      ['Yaramaz çocuk vazoyu kırdı.', 'ya-ra-MAZ ço-CUK va-zo-YU kır-DI', 'كسر الطفل الشقي المزهرية.', 'منداڵە شەیتانەکە گوڵدانەکەی شکاند.']),
  ]),
  ...pack('personality', 'b1', 'adjective', [
    w('korkak', 'kor-KAK', 'جبان', 'ترسنۆک',
      ['Korkak kedi hemen saklandı.', 'kor-KAK ke-Dİ he-MEN sak-lan-DI', 'اختبأت القطة الجبانة فوراً.', 'پشیلە ترسنۆکەکە یەکسەر خۆی شاردەوە.']),
    w('konuşkan', 'ko-nuş-KAN', 'كثير الكلام، اجتماعي', 'قسەخۆش',
      ['Yeni komşumuz çok konuşkan.', 'ye-Nİ kom-şu-MUZ ÇOK ko-nuş-KAN', 'جارنا الجديد كثير الكلام.', 'دراوسێ نوێیەکەمان زۆر قسەخۆشە.']),
    w('kıskanç', 'kıs-KANÇ', 'غيور', 'ئیرەییبەر',
      ['Kardeşine karşı çok kıskanç.', 'kar-de-şi-NE kar-ŞI ÇOK kıs-KANÇ', 'يغار كثيراً من أخيه.', 'زۆر ئیرەیی بە براکەی دەبات.']),
    w('yardımsever', 'yar-dım-se-VER', 'محبّ للمساعدة', 'یارمەتیدەر',
      ['Köy halkı çok yardımsever.', 'KÖY hal-KI ÇOK yar-dım-se-VER', 'أهل القرية محبّون للمساعدة جداً.', 'خەڵکی گوندەکە زۆر یارمەتیدەرن.']),
  ]),
];

const MANNER: VocabItem[] = [
  ...pack('function', 'a1', 'adverb', [
    {
      ...w('birlikte', 'bir-lik-TE', 'معاً', 'پێکەوە',
        ['Akşam yemeğini birlikte yiyelim.', 'ak-ŞAM ye-me-ği-Nİ bir-lik-TE yi-ye-LİM', 'لنتناول العشاء معاً.', 'با شێوی ئێوارە پێکەوە بخۆین.']),
      note: b('مع الأشخاص يأتي بعد «-le / -la»: «ailemle birlikte» مع عائلتي.', 'لەگەڵ «-le / -la»: «ailemle birlikte».'),
    },
  ]),
  ...pack('function', 'a2', 'adverb', [
    {
      ...w('beraber', 'be-ra-BER', 'معاً', 'پێکەوە',
        ['Okula beraber gidiyoruz.', 'o-ku-LA be-ra-BER gi-di-YO-ruz', 'نذهب إلى المدرسة معاً.', 'پێکەوە دەچینە قوتابخانە.']),
      note: b('مرادف «birlikte»، ويكثر في الكلام اليومي.', 'هاوواتای «birlikte»یە و لە قسەی ڕۆژانەدا زۆرە.'),
    },
  ]),
  ...pack('function', 'b1', 'adverb', [
    w('çoğunlukla', 'ço-ğun-luk-LA', 'غالباً', 'زۆربەی جار',
      ['Akşamları çoğunlukla evdeyim.', 'ak-şam-la-RI ço-ğun-luk-LA ev-de-YİM', 'أكون في البيت غالباً في المساء.', 'ئێواران زۆربەی جار لە ماڵم.']),
    w('yaklaşık', 'yak-la-ŞIK', 'تقريباً', 'نزیکەی',
      ['Yolculuk yaklaşık üç saat sürdü.', 'yol-cu-LUK yak-la-ŞIK ÜÇ sa-AT sür-DÜ', 'استغرقت الرحلة ثلاث ساعات تقريباً.', 'گەشتەکە نزیکەی سێ کاتژمێری خایاند.']),
    w('hızlıca', 'hız-lı-CA', 'بسرعة', 'بە خێرایی',
      ['Hızlıca bir duş alıp çıktım.', 'hız-lı-CA BİR DUŞ a-LIP çık-TIM', 'أخذت دشّاً سريعاً وخرجت.', 'بە خێرایی دووشێکم گرت و چوومە دەرەوە.']),
    w('yavaşça', 'ya-vaş-ÇA', 'ببطء، بهدوء', 'بە هێواشی',
      ['Kapıyı yavaşça açtı.', 'ka-pı-YI ya-vaş-ÇA aç-TI', 'فتح الباب ببطء.', 'دەرگاکەی بە هێواشی کردەوە.']),
    w('dikkatlice', 'dik-kat-li-CE', 'بعناية', 'بە وردی',
      ['Sözleşmeyi imzalamadan önce dikkatlice oku.', 'söz-leş-me-Yİ im-za-la-ma-DAN ön-CE dik-kat-li-CE o-KU', 'اقرأ العقد بعناية قبل توقيعه.', 'پێش واژۆکردن گرێبەستەکە بە وردی بخوێنەوە.']),
    w('sessizce', 'ses-siz-CE', 'بهدوء، بصمت', 'بە بێدەنگی',
      ['Bebek uyanmasın diye sessizce konuştuk.', 'be-BEK u-YAN-ma-sın di-YE ses-siz-CE ko-nuş-TUK', 'تكلّمنا بهدوء كي لا يستيقظ الطفل.', 'بە بێدەنگی قسەمان کرد بۆ ئەوەی منداڵەکە بەئاگا نەیەت.']),
    {
      ...w('iyice', 'i-yi-CE', 'جيداً؛ تماماً', 'بە باشی؛ بە تەواوی',
        ['Marulu iyice yıka.', 'ma-ru-LU i-yi-CE yı-KA', 'اغسل الخسّ جيداً.', 'کاهووەکە بە باشی بشۆ.']),
      note: b('معنى آخر: «تماماً، أكثر فأكثر» — «hava iyice soğudu» برد الجوّ تماماً.', 'واتای تر: «بە تەواوی» — «hava iyice soğudu».'),
    },
    w('kolayca', 'ko-lay-CA', 'بسهولة', 'بە ئاسانی',
      ['Evi kolayca bulduk.', 'e-Vİ ko-lay-CA bul-DUK', 'وجدنا البيت بسهولة.', 'ماڵەکەمان بە ئاسانی دۆزییەوە.']),
  ]),
];

const DAYS: VocabItem[] = [
  ...pack('time', 'a2', 'adverb', [
    w('öbür gün', 'ö-BÜR gün', 'بعد غد', 'دووسبەی',
      ['Öbür gün tatile çıkıyoruz.', 'ö-BÜR GÜN ta-ti-LE çı-kı-YO-ruz', 'نسافر في عطلة بعد غد.', 'دووسبەی دەچینە پشوو.']),
  ]),
  ...pack('time', 'b1', 'adverb', [
    {
      ...w('evvelsi gün', 'ev-vel-Sİ gün', 'أوّل أمس', 'پێرێ',
        ['Evvelsi gün ona rastladım.', 'ev-vel-Sİ GÜN o-NA rast-la-DIM', 'صادفته أوّل أمس.', 'پێرێ تووشی بووم.']),
      note: b('في الكلام اليومي أكثر: «önceki gün».', 'لە قسەی ڕۆژانەدا زیاتر: «önceki gün».'),
    },
  ]),
];

export const LEX_B01_DESCRIBE: VocabItem[] = [...QUALITIES, ...FEELING, ...CHARACTER, ...MANNER, ...DAYS];
