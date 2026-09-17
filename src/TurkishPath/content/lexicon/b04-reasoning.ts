import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 04 — the language of argument at B2: verbs of analysis,
 * evaluative adjectives, abstract nouns, and the connectors that structure a
 * paragraph (`buna rağmen`, `öte yandan`, `kısacası`, `nitekim`).
 *
 * The connectors are graded honestly: `zira` and `nitekim` are written,
 * literary Turkish that a student reads long before they would say them, and
 * the notes tell them so.
 */

const ANALYSIS: VocabItem[] = pack('verbs', 'b2', 'verb', [
  w('analiz etmek', 'a-na-LİZ et-mek', 'يحلّل', 'شیکردنەوە',
    ['Verileri dikkatlice analiz ettik.', 've-ri-le-Rİ dik-kat-li-CE a-na-LİZ et-TİK', 'حلّلنا البيانات بعناية.', 'داتاکانمان بە وردی شیکردەوە.']),
  {
    ...w('önlemek', 'ön-le-MEK', 'يمنع وقوع شيء، يقي', 'ڕێگری کردن',
      ['Aşı hastalığı önler.', 'a-ŞI has-ta-lı-ĞI ön-LER', 'اللقاح يقي من المرض.', 'کوتان ڕێگری لە نەخۆشی دەکات.']),
    note: b('يمنع الشيء قبل وقوعه؛ أما منع شخص من فعل شيء فهو «engellemek».', 'پێش ڕوودان ڕێگری دەکات؛ ڕێگرتن لە کەسێک «engellemek»ە.'),
  },
  w('ortaya çıkmak', 'or-ta-YA çık-mak', 'يظهر، ينشأ', 'دەرکەوتن',
    ['Araştırmada ilginç sonuçlar ortaya çıktı.', 'a-raş-tır-ma-DA il-GİNÇ so-nuç-LAR or-ta-YA çık-TI', 'ظهرت نتائج مثيرة في البحث.', 'لە توێژینەوەکەدا ئەنجامی سەرنجڕاکێش دەرکەوتن.']),
  {
    ...w('oluşturmak', 'o-luş-tur-MAK', 'يُشكّل، يُنشئ', 'پێکهێنان',
      ['Yeni bir çalışma grubu oluşturduk.', 'ye-Nİ BİR ça-lış-MA gru-BU o-luş-tur-DUK', 'شكّلنا مجموعة عمل جديدة.', 'گرووپێکی کاری نوێمان پێکهێنا.']),
    note: b('فعل متعدٍّ؛ اللازم «oluşmak»: «komite beş kişiden oluşuyor» تتألّف اللجنة من خمسة أشخاص.', 'تێپەڕە؛ تێنەپەڕەکەی «oluşmak»ە.'),
  },
  w('temsil etmek', 'tem-SİL et-mek', 'يمثّل', 'نوێنەرایەتیکردن',
    ['Ülkemizi yarışmada o temsil edecek.', 'ül-ke-mi-Zİ ya-rış-ma-DA O tem-SİL e-de-CEK', 'سيمثّل بلدنا في المسابقة.', 'ئەو نوێنەرایەتی وڵاتەکەمان لە پێشبڕکێکەدا دەکات.']),
  w('tanımlamak', 'ta-nım-la-MAK', 'يعرّف، يحدّد المعنى', 'پێناسەکردن',
    ['Bu kavramı nasıl tanımlarsınız?', 'BU kav-ra-MI na-SIL ta-nım-lar-sı-NIZ', 'كيف تعرّفون هذا المفهوم؟', 'چۆن ئەم چەمکە پێناسە دەکەن؟']),
]);

const EVALUATION: VocabItem[] = [
  ...pack('adjectives', 'b1', 'adjective', [
    {
      ...w('olumlu', 'o-lum-LU', 'إيجابي', 'ئەرێنی',
        ['Görüşmeden olumlu bir cevap aldım.', 'gö-rüş-me-DEN o-lum-LU BİR ce-VAP al-DIM', 'تلقّيت ردّاً إيجابياً بعد المقابلة.', 'وەڵامێکی ئەرێنیم لە چاوپێکەوتنەکە وەرگرت.']),
      opposite: ['olumsuz'],
    },
    {
      ...w('olumsuz', 'o-lum-SUZ', 'سلبي', 'نەرێنی',
        ['Olumsuz düşüncelerden kurtulmaya çalış.', 'o-lum-SUZ dü-şün-ce-ler-DEN kur-tul-ma-YA ça-LIŞ', 'حاول التخلّص من الأفكار السلبية.', 'هەوڵ بدە لە بیرکردنەوەی نەرێنی ڕزگار بیت.']),
      opposite: ['olumlu'],
      note: b('في القواعد: «olumsuz cümle» الجملة المنفية.', 'لە ڕێزماندا: «olumsuz cümle» ڕستەی نەرێنی.'),
    },
    {
      ...w('mantıklı', 'man-tık-LI', 'منطقي، معقول', 'لۆژیکی',
        ['Önerin çok mantıklı.', 'ö-ne-RİN ÇOK man-tık-LI', 'اقتراحك منطقي جداً.', 'پێشنیارەکەت زۆر لۆژیکییە.']),
      opposite: ['mantıksız'],
    },
    {
      ...w('sürekli', 'sü-rek-Lİ', 'مستمرّ؛ باستمرار', 'بەردەوام',
        ['Komşunun köpeği sürekli havlıyor.', 'kom-şu-NUN kö-pe-Ğİ sü-rek-Lİ hav-lı-YOR', 'كلب الجار ينبح باستمرار.', 'سەگی دراوسێکە بەردەوام دەوەڕێت.']),
      note: b('يُستعمل ظرفاً كثيراً: «sürekli şikâyet ediyor» يشتكي باستمرار.', 'وەک ئاوەڵکار: «sürekli şikâyet ediyor».'),
    },
    {
      ...w('yoğun', 'yo-ĞUN', 'مشغول جداً؛ مزدحم؛ كثيف', 'سەرقاڵ؛ قەرەباڵغ؛ چڕ',
        ['Bu hafta çok yoğunum.', 'BU haf-TA ÇOK yo-ğu-NUM', 'أنا مشغول جداً هذا الأسبوع.', 'ئەم هەفتەیە زۆر سەرقاڵم.']),
      collocations: ['yoğun trafik', 'yoğun bakım'],
      note: b('ثلاثة معانٍ: «مشغول» عن الإنسان، «مزدحم» عن الطريق («yoğun trafik»)، «كثيف» («yoğun sis»).', 'سێ واتا: سەرقاڵ، قەرەباڵغ («yoğun trafik»)، چڕ («yoğun sis»).'),
    },
  ]),
  ...pack('adjectives', 'b2', 'adjective', [
    w('etkisiz', 'et-ki-SİZ', 'غير فعّال', 'بێکاریگەر',
      ['Bu ilaç bende etkisiz kaldı.', 'BU i-LAÇ ben-DE et-ki-SİZ kal-DI', 'لم يكن لهذا الدواء أيّ تأثير عليّ.', 'ئەم دەرمانە هیچ کاریگەرییەکی لەسەر من نەبوو.']),
    w('verimsiz', 've-rim-SİZ', 'غير منتج', 'بێبەرهەم',
      ['Verimsiz toplantılar zaman kaybı.', 've-rim-SİZ top-lan-tı-LAR za-MAN kay-BI', 'الاجتماعات غير المنتجة مضيعة للوقت.', 'کۆبوونەوەی بێبەرهەم بەفیڕۆدانی کاتە.']),
    w('kritik', 'kri-TİK', 'حرج، حاسم', 'چارەنووسساز؛ مەترسیدار',
      ['Hasta kritik durumda.', 'has-TA kri-TİK du-rum-DA', 'المريض في حالة حرجة.', 'نەخۆشەکە لە دۆخێکی مەترسیداردایە.']),
    {
      ...w('mantıksız', 'man-tık-SIZ', 'غير منطقي', 'نالۆژیکی',
        ['Bu karar bana mantıksız geliyor.', 'BU ka-RAR ba-NA man-tık-SIZ ge-li-YOR', 'يبدو لي هذا القرار غير منطقي.', 'ئەم بڕیارە بە لای منەوە نالۆژیکییە.']),
      opposite: ['mantıklı'],
    },
    w('gerçekçi', 'ger-çek-Çİ', 'واقعي', 'واقیعی',
      ['Gerçekçi hedefler koymalıyız.', 'ger-çek-Çİ he-def-LER koy-ma-LI-yız', 'يجب أن نضع أهدافاً واقعية.', 'دەبێت ئامانجی واقیعی دابنێین.']),
    {
      ...w('kalıcı', 'ka-lı-CI', 'دائم', 'هەمیشەیی',
        ['Kalıcı bir çözüm bulmalıyız.', 'ka-lı-CI BİR çö-ZÜM bul-ma-LI-yız', 'يجب أن نجد حلّاً دائماً.', 'دەبێت چارەسەرێکی هەمیشەیی بدۆزینەوە.']),
      opposite: ['geçici'],
    },
    {
      ...w('geçici', 'ge-çi-Cİ', 'مؤقّت', 'کاتی',
        ['Şimdilik geçici bir işte çalışıyorum.', 'şim-di-LİK ge-çi-Cİ BİR iş-TE ça-lı-şı-YO-rum', 'أعمل حالياً في وظيفة مؤقّتة.', 'ئێستا لە کارێکی کاتیدا کار دەکەم.']),
      opposite: ['kalıcı'],
    },
    w('şiddetli', 'şid-det-Lİ', 'شديد، عنيف', 'توند',
      ['Gece şiddetli bir fırtına oldu.', 'ge-CE şid-det-Lİ BİR fır-tı-NA ol-DU', 'هبّت عاصفة شديدة ليلاً.', 'شەو ڕەشەبایەکی توند هەڵیکرد.']),
    {
      ...w('hassas', 'has-SAS', 'حسّاس؛ دقيق', 'هەستیار؛ ورد',
        ['Cildim güneşe karşı çok hassas.', 'cil-DİM gü-ne-ŞE kar-ŞI ÇOK has-SAS', 'بشرتي حسّاسة جداً للشمس.', 'پێستم زۆر هەستیارە بەرامبەر خۆر.']),
      note: b('معنى آخر: «دقيق» — «hassas terazi» ميزان دقيق.', 'واتای تر: ورد — «hassas terazi».'),
    },
    {
      ...w('bağımlı', 'ba-ğım-LI', 'مدمن؛ معتمد على', 'ئالوودە؛ پشتبەستوو',
        ['Telefona bağımlı olduk.', 'te-le-fo-NA ba-ğım-LI ol-DUK', 'صرنا مدمنين على الهاتف.', 'ئالوودەی تەلەفۆن بووین.']),
      note: b('ما يُدمَن عليه بحالة «-e / -a»: «sigaraya bağımlı».', 'بە «-e / -a»: «sigaraya bağımlı».'),
    },
  ]),
  ...pack('society', 'b2', 'adjective', [
    w('taraflı', 'ta-raf-LI', 'منحاز', 'لایەنگر',
      ['Hakem çok taraflıydı.', 'ha-KEM ÇOK ta-raf-LIY-dı', 'كان الحكم منحازاً جداً.', 'دادوەرەکە زۆر لایەنگر بوو.']),
    {
      ...w('adil', 'a-DİL', 'عادل', 'دادپەروەر',
        ['Adil bir karar verilmesini istiyoruz.', 'a-DİL BİR ka-RAR ve-ril-me-Sİ-ni is-ti-YO-ruz', 'نريد أن يصدر قرار عادل.', 'دەمانەوێت بڕیارێکی دادپەروەرانە بدرێت.']),
      opposite: ['haksız'],
    },
    {
      ...w('haksız', 'hak-SIZ', 'ظالم، غير محقّ', 'ناهەق',
        ['Bu çok haksız bir suçlama.', 'BU ÇOK hak-SIZ BİR suç-la-MA', 'هذا اتّهام ظالم جداً.', 'ئەمە تۆمەتێکی زۆر ناهەقە.']),
      opposite: ['adil', 'haklı'],
      note: b('عن الشخص: «haksızsın» أنت غير محقّ.', '«haksızsın» = هەقت نییە.'),
    },
  ]),
  ...pack('formal', 'b2', 'adjective', [
    {
      ...w('resmî', 'res-MÎ', 'رسمي', 'فەرمی',
        ['Resmî tatilde bankalar kapalı.', 'res-MÎ ta-til-DE ban-ka-LAR ka-pa-LI', 'البنوك مغلقة في العطلة الرسمية.', 'لە پشووی فەرمیدا بانکەکان داخراون.']),
      note: b('التهجئة الرسمية «resmî»، وتُكتب كثيراً «resmi».', 'بە فەرمی «resmî» دەنووسرێت.'),
    },
  ]),
];

const IDEAS: VocabItem[] = [
  ...pack('culture', 'b1', 'noun', [
    w('kültür', 'kül-TÜR', 'ثقافة', 'کولتوور',
      ['Farklı kültürleri tanımak ufkumuzu genişletir.', 'fark-LI kül-tür-le-Rİ ta-nı-MAK uf-ku-mu-ZU ge-niş-le-TİR', 'التعرّف على ثقافات مختلفة يوسّع آفاقنا.', 'ناسینی کولتووری جیاواز ئاسۆمان فراوان دەکات.']),
  ]),
  ...pack('culture', 'b2', 'noun', [
    w('inanç', 'i-NANÇ', 'معتقد، إيمان', 'باوەڕ',
      ['Herkesin inancına saygı duymalıyız.', 'her-ke-SİN i-nan-cı-NA say-GI duy-ma-LI-yız', 'يجب أن نحترم معتقد كل شخص.', 'دەبێت ڕێز لە باوەڕی هەموو کەسێک بگرین.']),
  ]),
  ...pack('society', 'b2', 'noun', [
    w('katılım', 'ka-tı-LIM', 'مشاركة', 'بەشداری',
      ['Seçime katılım yüksekti.', 'se-çi-ME ka-tı-LIM yük-SEK-ti', 'كانت المشاركة في الانتخابات مرتفعة.', 'بەشداری لە هەڵبژاردنەکەدا بەرز بوو.']),
    w('temsil', 'tem-SİL', 'تمثيل', 'نوێنەرایەتی',
      ['Kadınların mecliste temsili artmalı.', 'ka-dın-la-RIN mec-lis-TE tem-si-Lİ art-ma-LI', 'يجب أن يزداد تمثيل النساء في البرلمان.', 'پێویستە نوێنەرایەتی ژنان لە پەرلەماندا زیاد بکات.']),
  ]),
  ...pack('society', 'c1', 'noun', [
    {
      ...w('otorite', 'o-to-ri-TE', 'سلطة؛ مرجع', 'دەسەڵات؛ شارەزا',
        ['Yerel otoriteler önlem aldı.', 'ye-REL o-to-ri-te-LER ön-LEM al-DI', 'اتّخذت السلطات المحلية إجراءات.', 'دەسەڵاتە ناوخۆییەکان ڕێوشوێنیان گرتەبەر.']),
      note: b('معنى آخر: «مرجع، خبير موثوق» — «alanında bir otorite» مرجع في مجاله.', 'واتای تر: کەسی شارەزا — «alanında bir otorite».'),
    },
  ]),
  ...pack('nouns', 'b1', 'noun', [
    {
      ...w('güç', 'GÜÇ', 'قوّة', 'هێز',
        ['Birlikten güç doğar.', 'bir-lik-TEN GÜÇ do-ĞAR', 'الاتحاد قوّة.', 'یەکگرتن هێز دروست دەکات.']),
      note: b('صفة أيضاً بمعنى «صعب»: «güç bir görev» مهمّة صعبة.', 'وەک ئاوەڵناو: قورس — «güç bir görev».'),
    },
  ]),
  ...pack('nouns', 'b2', 'noun', [
    {
      ...w('çıkar', 'çı-KAR', 'مصلحة', 'بەرژەوەندی',
        ['Herkes kendi çıkarını düşünüyor.', 'her-KES ken-Dİ çı-ka-rı-NI dü-şü-nü-YOR', 'كلٌّ يفكّر في مصلحته.', 'هەموو کەس بیر لە بەرژەوەندی خۆی دەکاتەوە.']),
      collocations: ['çıkar çatışması'],
      note: b('تشبه لفظاً صيغة المضارع من «çıkmak»، والسياق يفرّق: «çıkar çatışması» تضارب المصالح.', '«çıkar çatışması» = ناکۆکی بەرژەوەندی.'),
    },
    w('verim', 've-RİM', 'إنتاجية، مردود', 'بەرهەمداری',
      ['Uyku azalınca iş verimi düşüyor.', 'uy-KU a-za-lın-CA İŞ ve-ri-Mİ dü-şü-YOR', 'تنخفض إنتاجية العمل حين يقلّ النوم.', 'کاتی کەمبوونی خەو بەرهەمداری کار کەم دەبێتەوە.']),
    {
      ...w('artış', 'ar-TIŞ', 'زيادة، ارتفاع', 'زیادبوون',
        ['Fiyatlarda büyük bir artış var.', 'fi-yat-lar-DA bü-YÜK BİR ar-TIŞ VAR', 'هناك ارتفاع كبير في الأسعار.', 'زیادبوونێکی گەورە لە نرخەکاندا هەیە.']),
      opposite: ['düşüş'],
    },
    {
      ...w('düşüş', 'dü-ŞÜŞ', 'انخفاض', 'دابەزین',
        ['Satışlarda ciddi bir düşüş yaşandı.', 'sa-tış-lar-DA cid-Dİ BİR dü-ŞÜŞ ya-şan-DI', 'حدث انخفاض كبير في المبيعات.', 'دابەزینێکی مەترسیدار لە فرۆشتندا ڕوویدا.']),
      opposite: ['artış'],
    },
  ]),
];

const CONNECTORS: VocabItem[] = [
  ...pack('function', 'b1', 'adverb', [
    w('hatta', 'HAT-ta', 'بل حتى', 'تەنانەت',
      ['Herkes geldi, hatta dedem bile geldi.', 'her-KES gel-Dİ HAT-ta de-DEM bi-LE gel-Dİ', 'جاء الجميع، بل حتى جدّي جاء.', 'هەمووان هاتن، تەنانەت باپیریشم هات.']),
    w('en azından', 'EN a-zın-dan', 'على الأقلّ', 'لانیکەم',
      ['Gelemiyorsan en azından ara.', 'ge-le-mi-YOR-san EN a-zın-DAN A-ra', 'إن لم تستطع المجيء فاتّصل على الأقلّ.', 'ئەگەر ناتوانیت بێیت لانیکەم پەیوەندی بکە.']),
  ]),
  ...pack('function', 'b2', 'conjunction', [
    w('buna rağmen', 'bu-NA rağ-men', 'رغم ذلك', 'سەرەڕای ئەوە',
      ['Çok çalıştı, buna rağmen sınavı geçemedi.', 'ÇOK ça-lış-TI bu-NA rağ-MEN sı-na-VI ge-ÇE-me-di', 'درس كثيراً، ورغم ذلك لم ينجح في الامتحان.', 'زۆری خوێند، سەرەڕای ئەوە لە تاقیکردنەوەکە دەرنەچوو.']),
    w('öte yandan', 'Ö-te yan-dan', 'من ناحية أخرى', 'لە لایەکی ترەوە',
      ['Şehir pahalı; öte yandan iş imkânı çok.', 'şe-HİR pa-ha-LI Ö-te yan-DAN İŞ im-kâ-NI ÇOK', 'المدينة غالية؛ ومن ناحية أخرى فرص العمل كثيرة.', 'شارەکە گرانە؛ لە لایەکی ترەوە دەرفەتی کار زۆرە.']),
  ]),
  ...pack('function', 'b2', 'adverb', [
    w('aksine', 'ak-Sİ-ne', 'على العكس', 'بە پێچەوانەوە',
      ['Sıkıcı değildi, aksine çok eğlenceliydi.', 'sı-kı-CI de-ĞİL-di ak-Sİ-ne ÇOK eğ-len-ce-LİY-di', 'لم يكن مملّاً، بل على العكس كان ممتعاً جداً.', 'بێزارکەر نەبوو، بە پێچەوانەوە زۆر خۆش بوو.']),
    {
      ...w('tam tersine', 'TAM ter-si-ne', 'بل على العكس تماماً', 'تەواو بە پێچەوانەوە',
        ['Yorulmadım, tam tersine enerjim arttı.', 'yo-RUL-ma-dım TAM ter-si-NE e-ner-JİM art-TI', 'لم أتعب، بل على العكس تماماً ازدادت طاقتي.', 'ماندوو نەبووم، تەواو بە پێچەوانەوە وزەم زیادی کرد.']),
      note: b('أقوى من «aksine» في نفي ما قبله.', 'بەهێزترە لە «aksine».'),
    },
    w('kısacası', 'kı-sa-ca-SI', 'باختصار', 'بە کورتی',
      ['Kısacası, projeyi zamanında bitirmeliyiz.', 'kı-sa-ca-SI pro-je-Yİ za-ma-nın-DA bi-tir-me-Lİ-yiz', 'باختصار، يجب أن ننهي المشروع في موعده.', 'بە کورتی، دەبێت پرۆژەکە لە کاتی خۆیدا تەواو بکەین.']),
    w('özetle', 'ö-zet-LE', 'تلخيصاً', 'بە پوختی',
      ['Özetle, üç ana sorun var.', 'ö-zet-LE ÜÇ a-NA so-RUN VAR', 'تلخيصاً، هناك ثلاث مشكلات رئيسية.', 'بە پوختی، سێ کێشەی سەرەکی هەیە.']),
  ]),
  ...pack('function', 'c1', 'conjunction', [
    w('bu bağlamda', 'BU bağ-lam-da', 'في هذا السياق', 'لەم ڕووەوە',
      ['Bu bağlamda eğitimin önemi büyük.', 'BU bağ-lam-DA e-ği-ti-MİN ö-ne-Mİ bü-YÜK', 'في هذا السياق، أهمية التعليم كبيرة.', 'لەم ڕووەوە، گرنگی پەروەردە گەورەیە.']),
    w('başka bir deyişle', 'baş-KA BİR de-yiş-le', 'بعبارة أخرى', 'بە واتایەکی تر',
      ['Başka bir deyişle, plan başarısız oldu.', 'baş-KA BİR de-yiş-LE PLAN ba-şa-rı-SIZ ol-DU', 'بعبارة أخرى، فشلت الخطّة.', 'بە واتایەکی تر، پلانەکە سەرنەکەوت.']),
    {
      ...w('nitekim', 'ni-TE-kim', 'وبالفعل (تأكيد لما سبق)', 'هەروەک',
        ['Yağmur yağacağını söylemişti; nitekim öğleden sonra yağdı.', 'yağ-MUR ya-ğa-ca-ğı-NI söy-le-MİŞ-ti ni-TE-kim öğ-le-DEN son-RA yağ-DI', 'كان قد قال إنها ستمطر، وبالفعل أمطرت بعد الظهر.', 'گوتبووی باران دەبارێت، هەروەک پاشنیوەڕۆ باری.']),
      note: b('تؤكّد أن ما قيل قبلها قد تحقّق فعلاً. أدبية، تُقرأ أكثر مما تُقال.', 'پشتڕاستی دەکاتەوە کە قسەی پێشوو ڕاست دەرچوو. ئەدەبییە.'),
    },
    {
      ...w('zira', 'Zİ-ra', 'لأنّ (أدبية)', 'چونکە',
        ['Erken yattım, zira yarın sınavım var.', 'er-KEN yat-TIM Zİ-ra ya-RIN sı-na-VIM VAR', 'نمت باكراً، لأنّ لديّ امتحاناً غداً.', 'زوو نووستم، چونکە سبەینێ تاقیکردنەوەم هەیە.']),
      note: b('مرادف «çünkü» لكنه أدبي رسمي، ولا يكاد يُسمع في الحديث اليومي.', 'هاوواتای «çünkü»یە بەڵام ئەدەبییە.'),
    },
  ]),
];

export const LEX_B04_REASONING: VocabItem[] = [...ANALYSIS, ...EVALUATION, ...IDEAS, ...CONNECTORS];
