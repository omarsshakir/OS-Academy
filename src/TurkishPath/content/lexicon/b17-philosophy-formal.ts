import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 17 — C1+ philosophy (`bilgi kuramı`, `akılcılık` /
 * `deneycilik`, `içkin` / `aşkın`, `görecelik`) and the formal verbs and
 * documents of Turkish officialdom (`ifa etmek`, `müracaat etmek`, `tüzük`,
 * `genelge`, `tebligat`).
 *
 * The formal verbs are the Arabic-derived register of courts, ministries and
 * contracts. Each note gives the everyday word a learner would say instead,
 * so they are learned for reading, not for conversation. Philosophy, law and
 * formal-register Sorani is flagged for review by category.
 */

const THOUGHT: VocabItem[] = [
  ...pack('nouns', 'b1', 'noun', [
    {
      ...w('biçim', 'bi-ÇİM', 'شكل؛ طريقة', 'شێوە',
        ['Bu masanın biçimi çok ilginç.', 'BU ma-sa-NIN bi-çi-Mİ ÇOK il-GİNÇ', 'شكل هذه الطاولة مثير جداً للاهتمام.', 'شێوەی ئەم مێزە زۆر سەرنجڕاکێشە.']),
      note: b('معنى آخر: «طريقة» — «bu biçimde» بهذه الطريقة؛ وفي الأدب يُقابَل بـ«öz»: «öz ve biçim» المضمون والشكل.', 'واتای تر: ڕێگا — «bu biçimde»؛ «öz ve biçim» = ناوەڕۆک و شێوە.'),
    },
  ]),
  ...pack('philosophy', 'c1', 'noun', [
    w('özgür irade', 'öz-GÜR i-ra-de', 'الإرادة الحرّة', 'ویستی ئازاد',
      ['Filozoflar özgür iradenin gerçekten var olup olmadığını tartışır.', 'fi-lo-zof-LAR öz-GÜR i-ra-de-NİN ger-ÇEK-ten VAR o-LUP ol-ma-dı-ğı-NI tar-tı-ŞIR', 'يتجادل الفلاسفة في وجود الإرادة الحرّة حقاً.', 'فەیلەسووفەکان مشتومڕ دەکەن ئایا ویستی ئازاد بەڕاستی هەیە یان نا.']),
    {
      ...w('estetik', 'es-te-TİK', 'علم الجمال؛ الجمالية', 'جوانیناسی',
        ['Binanın estetiği kadar kullanışlı olması da önemli.', 'bi-na-NIN es-te-ti-Ğİ ka-DAR kul-la-nış-LI ol-ma-SI DA ö-nem-Lİ', 'عمليّة المبنى مهمّة بقدر جماله.', 'بەکەڵکبوونی باڵەخانەکە هاوشانی جوانییەکەی گرنگە.']),
      note: b('يأتي صفةً: «estetik bir tasarım» تصميم جمالي؛ و«estetik operasyon» عملية تجميل.', '«estetik operasyon» = نەشتەرگەریی جوانکاری.'),
    },
    w('paradoks', 'pa-ra-DOKS', 'مفارقة', 'پارادۆکس',
      ['Ne kadar çok seçenek olursa o kadar zor seçiyoruz; ilginç bir paradoks.', 'NE ka-DAR ÇOK se-çe-NEK o-lur-SA O ka-DAR ZOR se-çi-YO-ruz il-GİNÇ BİR pa-ra-DOKS', 'كلما كثرت الخيارات صعب الاختيار؛ مفارقة مثيرة.', 'تا بژاردە زیاتر بێت هەڵبژاردن قورستر دەبێت؛ پارادۆکسێکی سەرنجڕاکێشە.']),
  ]),
  ...pack('philosophy', 'c1', 'adjective', [
    {
      ...w('ahlaki', 'ah-la-Kİ', 'أخلاقي', 'ئەخلاقی',
        ['Bu karar yasal olabilir ama ahlaki değil.', 'BU ka-RAR ya-SAL o-la-bi-LİR A-ma ah-la-Kİ de-ĞİL', 'قد يكون هذا القرار قانونياً لكنه ليس أخلاقياً.', 'ئەم بڕیارە لەوانەیە یاسایی بێت بەڵام ئەخلاقی نییە.']),
      note: b('يُكتب أيضاً «ahlakî».', 'هەروەها «ahlakî».'),
    },
  ]),
  ...pack('philosophy', 'c1plus', 'noun', [
    {
      ...w('bilgi kuramı', 'bil-Gİ ku-ra-mı', 'نظرية المعرفة', 'تیۆری زانین',
        ['Bilgi kuramı, bilginin kaynağını ve sınırlarını inceler.', 'bil-Gİ ku-ra-MI bil-gi-NİN kay-na-ğı-NI VE sı-nır-la-rı-NI in-ce-LER', 'تدرس نظرية المعرفة مصدر المعرفة وحدودها.', 'تیۆری زانین سەرچاوە و سنوورەکانی زانین دەخوێنێت.']),
      note: b('مرادفه الأجنبي «epistemoloji».', 'هاوواتای «epistemoloji».'),
    },
    w('metafizik', 'me-ta-fi-ZİK', 'الميتافيزيقا', 'مێتافیزیک',
      ['Aristoteles metafizik üzerine önemli eserler yazdı.', 'a-ris-TO-te-les me-ta-fi-ZİK ü-ze-ri-NE ö-nem-Lİ e-ser-LER yaz-DI', 'كتب أرسطو أعمالاً مهمّة في الميتافيزيقا.', 'ئەرستۆ بەرهەمی گرنگی دەربارەی مێتافیزیک نووسی.']),
    {
      ...w('akılcılık', 'a-kıl-cı-LIK', 'العقلانية', 'عەقڵگەرایی',
        ['Akılcılık, bilginin kaynağını akılda arar.', 'a-kıl-cı-LIK bil-gi-NİN kay-na-ğı-NI a-kıl-DA a-RAR', 'تبحث العقلانية عن مصدر المعرفة في العقل.', 'عەقڵگەرایی سەرچاوەی زانین لە عەقڵدا دەگەڕێت.']),
      opposite: ['deneycilik'],
      note: b('مرادفه «rasyonalizm».', 'هاوواتای «rasyonalizm».'),
    },
    {
      ...w('deneycilik', 'de-ney-ci-LİK', 'التجريبية', 'ئەزموونگەرایی',
        ['Deneycilik ise bilginin deneyimden geldiğini savunur.', 'de-ney-ci-LİK İ-se bil-gi-NİN de-ne-yim-DEN gel-di-ği-Nİ sa-vu-NUR', 'أما التجريبية فترى أن المعرفة تأتي من التجربة.', 'بەڵام ئەزموونگەرایی پێی وایە زانین لە ئەزموونەوە دێت.']),
      opposite: ['akılcılık'],
      note: b('مرادفه «ampirizm».', 'هاوواتای «ampirizm».'),
    },
    {
      ...w('ikilem', 'i-ki-LEM', 'معضلة بين خيارين', 'دوو ڕێیانی سەخت',
        ['İş ile aile arasında bir ikilem yaşıyor.', 'İŞ i-LE a-i-LE a-ra-sın-DA BİR i-ki-LEM ya-şı-YOR', 'يعيش معضلة بين العمل والعائلة.', 'لە نێوان کار و خێزاندا لە دوو ڕێیانێکی سەختدایە.']),
      note: b('المقابل التركي لـ«dilemma»؛ وفي الحديث اليومي يُقال «arada kalmak» يحتار بين أمرين.', 'بەرامبەری تورکیی «dilemma»یە.'),
    },
    w('soyutlama', 'so-yut-la-MA', 'تجريد', 'ئەبستراکتکردن',
      ['Matematik güçlü bir soyutlama gerektirir.', 'ma-te-ma-TİK güç-LÜ BİR so-yut-la-MA ge-rek-ti-RİR', 'تتطلّب الرياضيات قدرة كبيرة على التجريد.', 'بیرکاری پێویستی بە ئەبستراکتکردنێکی بەهێز هەیە.']),
    {
      ...w('görecelik', 'gö-re-ce-LİK', 'النسبية', 'ڕێژەیی',
        ['Ahlakta görecelik tartışmalı bir konudur.', 'ah-lak-TA gö-re-ce-LİK tar-tış-ma-LI BİR ko-NU-dur', 'النسبية في الأخلاق مسألة خلافية.', 'ڕێژەیی لە ئەخلاقدا بابەتێکی جێی مشتومڕە.']),
      note: b('«görecelik kuramı» نظرية النسبية.', '«görecelik kuramı» = تیۆری ڕێژەیی.'),
    },
  ]),
  ...pack('philosophy', 'c1plus', 'adjective', [
    {
      ...w('içkin', 'iç-KİN', 'كامن، محايث', 'ناوەکی',
        ['Değişim, doğanın içkin bir özelliğidir.', 'de-ği-ŞİM do-ğa-NIN iç-KİN BİR ö-zel-li-Ğİ-dir', 'التغيّر خاصّية كامنة في الطبيعة.', 'گۆڕان تایبەتمەندییەکی ناوەکیی سروشتە.']),
      opposite: ['aşkın'],
    },
    {
      ...w('aşkın', 'aş-KIN', 'متعالٍ؛ يتجاوز', 'باڵادەست؛ زیاتر لە',
        ['Bazı düşünürler Tanrı’yı evrene aşkın bir varlık olarak görür.', 'BA-zı dü-şü-nür-LER TAN-rı-yı ev-re-NE aş-KIN BİR var-LIK o-la-RAK gö-RÜR', 'يرى بعض المفكّرين الإله كائناً متعالياً عن الكون.', 'هەندێک بیرمەند خودا وەک بوونێکی باڵادەست لە سەرووی گەردوونەوە دەبینن.']),
      opposite: ['içkin'],
      note: b('في الأخبار بمعنى «يزيد على»: «bin kişiyi aşkın katılımcı» أكثر من ألف مشارك.', 'لە هەواڵدا: «زیاتر لە» — «bin kişiyi aşkın».'),
    },
  ]),
  ...pack('literary', 'c1plus', 'noun', [
    w('bilinç akışı', 'bi-LİNÇ a-kı-şı', 'تيّار الوعي', 'ڕەوتی هۆش',
      ['Roman bilinç akışı tekniğiyle yazılmış.', 'ro-MAN bi-LİNÇ a-kı-ŞI tek-ni-ğiy-LE ya-zıl-MIŞ', 'كُتبت الرواية بتقنية تيّار الوعي.', 'ڕۆمانەکە بە تەکنیکی ڕەوتی هۆش نووسراوە.']),
  ]),
];

const OFFICIAL: VocabItem[] = [
  ...pack('formal', 'c1', 'verb', [
    {
      ...w('müracaat etmek', 'mü-ra-ca-AT et-mek', 'يتقدّم بطلب', 'داواکاری پێشکەشکردن',
        ['Pasaport için emniyete müracaat etmeniz gerekiyor.', 'pa-sa-PORT i-ÇİN em-ni-ye-TE mü-ra-ca-AT et-me-NİZ ge-re-ki-YOR', 'يجب أن تتقدّموا بطلب إلى مديرية الأمن للحصول على جواز السفر.', 'بۆ پاسپۆرت پێویستە داواکاری پێشکەشی بەڕێوەبەرایەتی ئاسایش بکەن.']),
      note: b('رسمي؛ ومرادفه اليومي «başvurmak».', 'فەرمییە؛ لە قسەدا «başvurmak».'),
    },
    {
      ...w('istifade etmek', 'is-ti-fa-DE et-mek', 'يستفيد', 'سوود وەرگرتن',
        ['Öğrenciler kütüphaneden ücretsiz istifade edebilir.', 'öğ-ren-ci-LER kü-tüp-ha-ne-DEN üc-ret-SİZ is-ti-fa-DE e-de-bi-LİR', 'يستطيع الطلاب الاستفادة من المكتبة مجاناً.', 'قوتابییان دەتوانن بە خۆڕایی سوود لە کتێبخانەکە وەربگرن.']),
      note: b('رسمي؛ ومرادفه الحديث «yararlanmak».', 'فەرمییە؛ «yararlanmak».'),
    },
    {
      ...w('mahrum etmek', 'mah-RUM et-mek', 'يحرم', 'بێبەشکردن',
        ['Savaş çocukları eğitimden mahrum etti.', 'sa-VAŞ ço-cuk-la-RI e-ği-tim-DEN mah-RUM et-Tİ', 'حرمت الحرب الأطفال من التعليم.', 'جەنگ منداڵانی لە خوێندن بێبەش کرد.']),
      note: b('ما يُحرَم منه بحالة «-den / -dan»؛ ومرادفه «yoksun bırakmak».', 'بە «-den / -dan»؛ «yoksun bırakmak».'),
    },
  ]),
  ...pack('law', 'c1', 'verb', [
    w('tescil etmek', 'tes-CİL et-mek', 'يسجّل رسمياً', 'تۆمارکردنی فەرمی',
      ['Yeni markamızı resmî olarak tescil ettik.', 'ye-Nİ mar-ka-mı-ZI res-MÎ o-la-RAK tes-CİL et-TİK', 'سجّلنا علامتنا التجارية الجديدة رسمياً.', 'نیشانە بازرگانییە نوێکەمان بە فەرمی تۆمار کرد.']),
    {
      ...w('soruşturmak', 'so-ruş-tur-MAK', 'يحقّق', 'لێکۆڵینەوە کردن',
        ['Savcılık olayı soruşturuyor.', 'sav-cı-LIK o-la-YI so-ruş-tu-ru-YOR', 'تحقّق النيابة في الحادثة.', 'داواکاری گشتی لێکۆڵینەوە لە ڕووداوەکە دەکات.']),
      note: b('ومنه «soruşturma» التحقيق.', '«soruşturma» = لێکۆڵینەوە.'),
    },
  ]),
  ...pack('law', 'c1', 'noun', [
    w('tüzük', 'tü-ZÜK', 'نظام داخلي، لائحة', 'پەیڕەو',
      ['Derneğin tüzüğüne göre başkan iki yılda bir seçilir.', 'der-ne-ĞİN tü-zü-ğü-NE gö-RE baş-KAN i-Kİ yıl-DA BİR se-çi-LİR', 'بحسب النظام الداخلي للجمعية يُنتخب الرئيس كل سنتين.', 'بەپێی پەیڕەوی کۆمەڵەکە سەرۆک هەموو دوو ساڵ جارێک هەڵدەبژێردرێت.']),
    {
      ...w('vekâlet', 've-kâ-LET', 'وكالة؛ نيابة', 'وەکالەت',
        ['Avukatına vekâlet verdi.', 'a-vu-ka-tı-NA ve-kâ-LET ver-Dİ', 'أعطى محاميه وكالة.', 'وەکالەتی دا بە وەکیلەکەی.']),
      note: b('«vekâleten» بالنيابة؛ ومنه «vekil» الوكيل.', '«vekâleten» = بە نوێنەرایەتی.'),
    },
  ]),
  ...pack('formal', 'c1', 'noun', [
    {
      ...w('resmî gazete', 'res-MÎ ga-ze-te', 'الجريدة الرسمية', 'ڕۆژنامەی فەرمی',
        ['Yeni yasa bugün Resmî Gazete’de yayımlandı.', 'ye-Nİ ya-SA bu-GÜN res-MÎ ga-ze-te-de ya-yım-lan-DI', 'نُشر القانون الجديد اليوم في الجريدة الرسمية.', 'یاسا نوێکە ئەمڕۆ لە ڕۆژنامەی فەرمیدا بڵاوکرایەوە.']),
      note: b('جريدة الدولة التركية التي تُنشر فيها القوانين لتدخل حيّز التنفيذ، ويُكتب اسمها «Resmî Gazete».', 'ڕۆژنامەی فەرمیی دەوڵەتی تورکیا.'),
    },
  ]),
  ...pack('formal', 'c1plus', 'verb', [
    {
      ...w('ifa etmek', 'i-FA et-mek', 'يؤدّي (واجباً)', 'ئەنجامدان',
        ['Askerlik görevini ifa ettikten sonra işe başladı.', 'as-ker-LİK gö-re-vi-Nİ i-FA et-tik-TEN SON-ra i-ŞE baş-la-DI', 'بدأ العمل بعد أن أدّى الخدمة العسكرية.', 'دوای ئەنجامدانی خزمەتی سەربازی دەستی بە کار کرد.']),
      note: b('رسمي؛ ومرادفه اليومي «yerine getirmek».', 'فەرمییە؛ لە قسەدا «yerine getirmek».'),
    },
    {
      ...w('icra etmek', 'ic-RA et-mek', 'يُنفّذ؛ يؤدّي (فنّاً)', 'جێبەجێکردن؛ ژەنین',
        ['Orkestra eseri büyük bir ustalıkla icra etti.', 'or-KES-tra e-se-Rİ bü-YÜK BİR us-ta-lık-LA ic-RA et-Tİ', 'أدّت الأوركسترا المقطوعة بمهارة كبيرة.', 'ئۆرکێستراکە بەرهەمەکەی بە وەستاییەکی زۆرەوە ژەند.']),
      note: b('للفنون وللتنفيذ الرسمي؛ ومنه «icra dairesi» دائرة التنفيذ لتحصيل الديون.', '«icra dairesi» = فەرمانگەی جێبەجێکردن.'),
    },
    {
      ...w('tesis etmek', 'te-SİS et-mek', 'يُرسي، يُقيم', 'دامەزراندن',
        ['İki ülke diplomatik ilişki tesis etti.', 'i-Kİ ül-KE dip-lo-ma-TİK i-liş-Kİ te-SİS et-Tİ', 'أرسى البلدان علاقات دبلوماسية.', 'هەردوو وڵات پەیوەندیی دیپلۆماسییان دامەزراند.']),
      note: b('ومنه «tesis» اسماً بمعنى منشأة: «spor tesisi» منشأة رياضية.', 'وەک ناو: دامەزراوە — «spor tesisi».'),
    },
    {
      ...w('tetkik etmek', 'tet-KİK et-mek', 'يدقّق، يفحص', 'وردبینی کردن',
        ['Müfettişler hesapları tetkik etti.', 'mü-fet-tiş-LER he-sap-la-RI tet-KİK et-Tİ', 'دقّق المفتّشون الحسابات.', 'پشکنەرەکان وردبینییان لە حیسابەکان کرد.']),
      note: b('رسمي؛ ومرادفه اليومي «incelemek».', 'فەرمییە؛ «incelemek».'),
    },
  ]),
  ...pack('law', 'c1plus', 'verb', [
    w('feshetmek', 'fes-het-MEK', 'يفسخ', 'هەڵوەشاندنەوە',
      ['Şirket sözleşmeyi tek taraflı olarak feshetti.', 'şir-KET söz-leş-me-Yİ TEK ta-raf-LI o-la-RAK fes-het-Tİ', 'فسخت الشركة العقد من طرف واحد.', 'کۆمپانیاکە بە یەک لایەنە گرێبەستەکەی هەڵوەشاندەوە.']),
    {
      ...w('tadil etmek', 'ta-DİL et-mek', 'يعدّل', 'هەموارکردن',
        ['Meclis yasanın bazı maddelerini tadil etti.', 'mec-LİS ya-sa-NIN BA-zı mad-de-le-ri-Nİ ta-DİL et-Tİ', 'عدّل البرلمان بعض مواد القانون.', 'پەرلەمان هەندێک ماددەی یاساکەی هەموار کرد.']),
      note: b('رسمي؛ ومرادفه اليومي «değiştirmek».', 'فەرمییە؛ «değiştirmek».'),
    },
  ]),
  ...pack('law', 'c1plus', 'noun', [
    {
      ...w('kovuşturma', 'ko-vuş-tur-MA', 'ملاحقة قضائية', 'بەدواداچوونی دادوەری',
        ['Savcılık şüpheli hakkında kovuşturma başlattı.', 'sav-cı-LIK şüp-he-Lİ hak-kın-DA ko-vuş-tur-MA baş-lat-TI', 'بدأت النيابة ملاحقة قضائية بحقّ المشتبه به.', 'داواکاری گشتی بەدواداچوونی دادوەری لەسەر گومانلێکراوەکە دەستپێکرد.']),
      note: b('المرحلة التي تلي «soruşturma» التحقيق وتنتقل فيها القضية إلى المحكمة.', 'قۆناغی دوای «soruşturma».'),
    },
    {
      ...w('tebligat', 'teb-li-GAT', 'تبليغ رسمي', 'ئاگادارکردنەوەی فەرمی',
        ['Mahkemeden eve bir tebligat geldi.', 'mah-ke-me-DEN e-VE BİR teb-li-GAT gel-Dİ', 'وصل إلى البيت تبليغ رسمي من المحكمة.', 'ئاگادارکردنەوەیەکی فەرمی لە دادگاوە بۆ ماڵەوە هات.']),
      note: b('من العربية «تبليغات»، ويُسلَّم غالباً بالبريد الرسمي.', 'لە عەرەبییەوە هاتووە.'),
    },
  ]),
  ...pack('formal', 'c1plus', 'noun', [
    w('genelge', 'ge-nel-GE', 'تعميم رسمي', 'بەخشنامە',
      ['Bakanlık okullara yeni bir genelge gönderdi.', 'ba-kan-LIK o-kul-la-RA ye-Nİ BİR ge-nel-GE gön-der-Dİ', 'أرسلت الوزارة تعميماً جديداً إلى المدارس.', 'وەزارەت بەخشنامەیەکی نوێی بۆ قوتابخانەکان نارد.']),
  ]),
];

export const LEX_B17_PHILOSOPHY_FORMAL: VocabItem[] = [...THOUGHT, ...OFFICIAL];
