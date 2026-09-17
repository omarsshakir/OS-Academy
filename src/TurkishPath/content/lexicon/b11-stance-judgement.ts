import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 11 — the vocabulary of taking a position and judging one:
 * effort and reaction (`çaba`, `tepki`, `bilinç`), standing firm or giving
 * way (`ısrar etmek`, `direnmek`, `tereddüt etmek`, `kabullenmek`), and the
 * adjectives of fairness, balance and quality, most in antonym pairs.
 */

const NOUNS: VocabItem[] = [
  ...pack('nouns', 'b1', 'noun', [
    {
      ...w('düzen', 'dü-ZEN', 'نظام، ترتيب', 'ڕێکوپێکی',
        ['Odasında her şey belli bir düzen içinde.', 'o-da-sın-DA HER şey bel-Lİ BİR dü-ZEN i-çin-DE', 'كل شيء في غرفته مرتّب وفق نظام معيّن.', 'لە ژوورەکەیدا هەموو شتێک بە ڕێکوپێکییەکی دیاریکراو دانراوە.']),
      note: b('ومنه «düzenli» منظّم، و«düzensiz» غير منظّم.', '«düzenli» = ڕێکوپێک.'),
    },
    {
      ...w('istek', 'is-TEK', 'رغبة؛ طلب', 'ویست؛ داواکاری',
        ['Müşterilerin isteklerini dikkate alıyoruz.', 'müş-te-ri-le-RİN is-tek-le-ri-Nİ dik-ka-TE a-lı-YO-ruz', 'نأخذ رغبات الزبائن بعين الاعتبار.', 'داواکارییەکانی کڕیاران لەبەرچاو دەگرین.']),
      note: b('في الإذاعة: «istek şarkı» أغنية بطلب المستمع.', '«istek şarkı» = گۆرانیی داواکراو.'),
    },
    {
      ...w('yarar', 'ya-RAR', 'فائدة، نفع', 'سوود',
        ['Sporun sağlığa yararı çok büyük.', 'spo-RUN sağ-lı-ĞA ya-ra-RI ÇOK bü-YÜK', 'فائدة الرياضة للصحة كبيرة جداً.', 'سوودی وەرزش بۆ تەندروستی زۆر گەورەیە.']),
      opposite: ['zarar'],
      note: b('مرادف «fayda». ويشبه لفظاً مضارع «yaramak»: «bu işe yarar» ينفع هذا.', 'هاوواتای «fayda»یە.'),
    },
    w('tepki', 'tep-Kİ', 'ردّ فعل', 'کاردانەوە',
      ['Karara halk sert tepki gösterdi.', 'ka-ra-RA HALK SERT tep-Kİ gös-ter-Dİ', 'أبدى الناس ردّ فعل حادّاً على القرار.', 'خەڵک کاردانەوەیەکی توندیان بەرامبەر بڕیارەکە نیشان دا.']),
    {
      ...w('çaba', 'ça-BA', 'جهد', 'هەوڵ',
        ['Bütün çabalarımıza rağmen yetişemedik.', 'bü-TÜN ça-ba-la-rı-mı-ZA rağ-MEN ye-ti-ŞE-me-dik', 'رغم كل جهودنا لم نلحق.', 'سەرەڕای هەموو هەوڵەکانمان نەگەیشتین.']),
      note: b('«çaba göstermek» يبذل جهداً.', '«çaba göstermek» = هەوڵدان.'),
    },
  ]),
  ...pack('nouns', 'b2', 'noun', [
    {
      ...w('gerileme', 'ge-ri-le-ME', 'تراجع', 'پاشەکشە',
        ['Ekonomide ciddi bir gerileme yaşanıyor.', 'e-ko-no-mi-DE cid-Dİ BİR ge-ri-le-ME ya-şa-nı-YOR', 'يشهد الاقتصاد تراجعاً كبيراً.', 'ئابووری پاشەکشەیەکی مەترسیدار بەخۆیەوە دەبینێت.']),
      opposite: ['ilerleme'],
    },
    {
      ...w('bilinç', 'bi-LİNÇ', 'وعي', 'هۆشیاری',
        ['Toplumda çevre bilinci artıyor.', 'top-lum-DA çev-RE bi-lin-Cİ ar-tı-YOR', 'يزداد الوعي البيئي في المجتمع.', 'هۆشیاریی ژینگەیی لە کۆمەڵگادا زیاد دەکات.']),
      note: b('معنى آخر: الوعي الجسدي — «bilincini kaybetti» فقد وعيه.', 'واتای تر: هۆش — «bilincini kaybetti».'),
    },
  ]),
];

const VERBS: VocabItem[] = [
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('katlanmak', 'kat-lan-MAK', 'يتحمّل، يصبر على', 'بەرگە گرتن',
        ['Bu gürültüye daha fazla katlanamıyorum.', 'BU gü-rül-tü-YE da-HA faz-LA kat-la-NA-mı-yo-rum', 'لم أعد أتحمّل هذا الضجيج.', 'ئیتر ناتوانم بەرگەی ئەم ژاوەژاوە بگرم.']),
      note: b('ما يُتحمَّل بحالة «-e / -a». ومعنى آخر: «يُطوى» — «katlanır sandalye» كرسي قابل للطيّ.', 'بە «-e / -a»؛ واتای تر: قەدکران — «katlanır sandalye».'),
    },
    {
      ...w('ısrar etmek', 'ıs-RAR et-mek', 'يُصرّ', 'پێداگری کردن',
        ['Yemeğe kalmamız için çok ısrar etti.', 'ye-me-ĞE kal-ma-mız i-ÇİN ÇOK ıs-RAR et-Tİ', 'أصرّ كثيراً على أن نبقى للطعام.', 'زۆر پێداگری کرد کە بۆ نانخواردن بمێنینەوە.']),
      note: b('ما يُصَرّ عليه بحالة «-de / -da»: «fikrinde ısrar ediyor» يُصرّ على رأيه.', 'بە «-de / -da»: «fikrinde ısrar ediyor».'),
    },
    w('itiraf etmek', 'i-ti-RAF et-mek', 'يعترف', 'دانپێدانان',
      ['Hatasını sonunda itiraf etti.', 'ha-ta-sı-NI so-nun-DA i-ti-RAF et-Tİ', 'اعترف أخيراً بخطئه.', 'لە کۆتاییدا دانی بە هەڵەکەیدا نا.']),
  ]),
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('direnmek', 'di-ren-MEK', 'يقاوم', 'بەرەنگاربوونەوە',
        ['Köylüler barajın yapılmasına direndi.', 'köy-lü-LER ba-ra-JIN ya-pıl-ma-sı-NA di-ren-Dİ', 'قاوم القرويون بناء السدّ.', 'گوندنشینەکان بەرەنگاری دروستکردنی بەنداوەکە بوونەوە.']),
      note: b('ما يُقاوَم بحالة «-e / -a».', 'بە «-e / -a».'),
    },
    w('tereddüt etmek', 'te-red-DÜT et-mek', 'يتردّد', 'دوودڵ بوون',
      ['Teklifi kabul etmekte bir an tereddüt etti.', 'tek-li-Fİ ka-BUL et-mek-TE BİR AN te-red-DÜT et-Tİ', 'تردّد لحظة في قبول العرض.', 'ساتێک دوودڵ بوو لە قبووڵکردنی پێشنیارەکە.']),
    w('tehdit etmek', 'teh-DİT et-mek', 'يهدّد', 'هەڕەشەکردن',
      ['Hırsız kasiyeri bıçakla tehdit etti.', 'hır-SIZ ka-si-ye-Rİ bı-çak-LA teh-DİT et-Tİ', 'هدّد اللصّ أمين الصندوق بسكين.', 'دزەکە بە چەقۆ هەڕەشەی لە کاشێرەکە کرد.']),
    {
      ...w('kabullenmek', 'ka-bul-len-MEK', 'يتقبّل (أمراً واقعاً)', 'قبووڵکردن (بە ناچاری)',
        ['Yenilgiyi kabullenmek kolay değil.', 'ye-nil-gi-Yİ ka-bul-len-MEK ko-LAY de-ĞİL', 'ليس من السهل تقبّل الهزيمة.', 'قبووڵکردنی دۆڕان ئاسان نییە.']),
      note: b('أقوى من «kabul etmek»: التسليم بأمر واقع بعد ممانعة.', 'بەهێزترە لە «kabul etmek»: قبووڵکردنی ڕاستییەک دوای بەرگری.'),
    },
  ]),
];

const JUDGEMENT: VocabItem[] = [
  ...pack('arts', 'a2', 'adjective', [
    {
      ...w('klasik', 'kla-SİK', 'كلاسيكي', 'کلاسیک',
        ['Babam klasik müzik dinlemeyi sever.', 'ba-BAM kla-SİK mü-ZİK din-le-me-Yİ se-VER', 'يحبّ أبي الاستماع إلى الموسيقى الكلاسيكية.', 'باوکم حەز لە گوێگرتنی مۆسیقای کلاسیک دەکات.']),
      note: b('في الكلام تعني أيضاً «معتاد، متوقَّع»: «klasik bir hata» خطأ معتاد.', 'واتای تر: باو — «klasik bir hata».'),
    },
  ]),
  ...pack('society', 'b1', 'adjective', [
    {
      ...w('eşit', 'e-ŞİT', 'متساوٍ', 'یەکسان',
        ['Kadın ve erkek eşit haklara sahip olmalı.', 'ka-DIN VE er-KEK e-ŞİT hak-la-RA sa-HİP ol-ma-LI', 'يجب أن يتمتّع المرأة والرجل بحقوق متساوية.', 'دەبێت ئافرەت و پیاو مافی یەکسانیان هەبێت.']),
      note: b('في الحساب: «iki artı iki eşittir dört» اثنان زائد اثنين يساوي أربعة.', '«eşittir» = یەکسانە بە.'),
    },
    {
      ...w('özgür', 'öz-GÜR', 'حرّ', 'ئازاد',
        ['Kendimi hiç bu kadar özgür hissetmemiştim.', 'ken-di-Mİ HİÇ BU ka-DAR öz-GÜR his-set-me-MİŞ-tim', 'لم أشعر بهذا القدر من الحرية من قبل.', 'پێشتر هەرگیز هەستم بەوەندە ئازادی نەکردبوو.']),
      note: b('ومنه «özgürlük» الحرية.', '«özgürlük» = ئازادی.'),
    },
    {
      ...w('bağımsız', 'ba-ğım-SIZ', 'مستقلّ', 'سەربەخۆ',
        ['Kızım artık kendi parasını kazanıyor ve bağımsız.', 'kı-ZIM AR-tık ken-Dİ pa-ra-sı-NI ka-za-nı-YOR VE ba-ğım-SIZ', 'صارت ابنتي تكسب مالها وهي مستقلّة.', 'کچەکەم ئێستا پارەی خۆی پەیدا دەکات و سەربەخۆیە.']),
      opposite: ['bağımlı'],
    },
  ]),
  ...pack('society', 'b2', 'adjective', [
    {
      ...w('adaletli', 'a-da-let-Lİ', 'عادل', 'دادگەر',
        ['Adaletli bir yönetici herkese eşit davranır.', 'a-da-let-Lİ BİR yö-ne-ti-Cİ her-ke-SE e-ŞİT dav-ra-NIR', 'المدير العادل يعامل الجميع بالتساوي.', 'بەڕێوەبەری دادگەر هەڵسوکەوتی یەکسان لەگەڵ هەمووان دەکات.']),
      opposite: ['adaletsiz'],
      note: b('مرادف «adil».', 'هاوواتای «adil».'),
    },
    {
      ...w('adaletsiz', 'a-da-let-SİZ', 'غير عادل، جائر', 'نادادگەر',
        ['Bu vergi sistemi çok adaletsiz.', 'BU ver-Gİ sis-te-Mİ ÇOK a-da-let-SİZ', 'نظام الضرائب هذا جائر جداً.', 'ئەم سیستەمی باجە زۆر نادادگەرانەیە.']),
      opposite: ['adaletli'],
    },
  ]),
  ...pack('adjectives', 'b1', 'adjective', [
    {
      ...w('hatalı', 'ha-ta-LI', 'معيب؛ خاطئ', 'کەموکووڕیدار؛ هەڵە',
        ['Hatalı ürünü mağazaya geri götürdüm.', 'ha-ta-LI ü-rü-NÜ ma-ğa-za-YA ge-Rİ gö-tür-DÜM', 'أعدت المنتج المعيب إلى المتجر.', 'بەرهەمە کەموکووڕیدارەکەم گەڕاندەوە بۆ دوکانەکە.']),
      note: b('للخطأ أيضاً: «hatalı cevap» إجابة خاطئة.', '«hatalı cevap» = وەڵامی هەڵە.'),
    },
    {
      ...w('orijinal', 'o-ri-ji-NAL', 'أصلي؛ مبتكر', 'ڕەسەن',
        ['Bu çantanın orijinal olduğundan emin misin?', 'BU çan-ta-NIN o-ri-ji-NAL ol-du-ğun-DAN e-MİN mi-sin', 'هل أنت متأكد أن هذه الحقيبة أصلية؟', 'دڵنیایت ئەم جانتایە ڕەسەنە؟']),
      opposite: ['sahte'],
      note: b('معنى آخر: «مبتكر» — «orijinal bir fikir» فكرة مبتكرة.', 'واتای تر: داهێنەرانە — «orijinal bir fikir».'),
    },
    {
      ...w('haklı', 'hak-LI', 'محقّ', 'لەسەر هەق',
        ['Bu konuda sonuna kadar haklısın.', 'BU ko-nu-DA so-nu-NA ka-DAR hak-LI-sın', 'أنت محقّ تماماً في هذا الأمر.', 'لەم بابەتەدا تەواو لەسەر هەقیت.']),
      opposite: ['haksız'],
      note: b('«haklı çıkmak» يتبيّن أنه على حق.', '«haklı çıkmak» = ڕاست دەرچوون.'),
    },
    {
      ...w('dengeli', 'den-ge-Lİ', 'متوازن', 'هاوسەنگ',
        ['Dengeli beslenmek sağlık için önemli.', 'den-ge-Lİ bes-len-MEK sağ-LIK i-ÇİN ö-nem-Lİ', 'التغذية المتوازنة مهمة للصحة.', 'خۆراکی هاوسەنگ بۆ تەندروستی گرنگە.']),
      opposite: ['dengesiz'],
    },
    {
      ...w('dengesiz', 'den-ge-SİZ', 'غير متوازن', 'ناهاوسەنگ',
        ['Masa dengesiz, bir ayağı kısa.', 'ma-SA den-ge-SİZ BİR a-ya-ĞI kı-SA', 'الطاولة غير متوازنة، إحدى أرجلها قصيرة.', 'مێزەکە ناهاوسەنگە، یەکێک لە قاچەکانی کورتە.']),
      opposite: ['dengeli'],
      note: b('عن الشخص: «متقلّب المزاج».', 'بۆ مرۆڤ: ناجێگیر.'),
    },
    {
      ...w('ilgisiz', 'il-gi-SİZ', 'غير مبالٍ؛ لا علاقة له', 'بێباک؛ بێپەیوەندی',
        ['Öğrenciler derse karşı çok ilgisizdi.', 'öğ-ren-ci-LER der-SE kar-ŞI ÇOK il-gi-SİZ-di', 'كان الطلاب غير مبالين بالدرس.', 'قوتابییەکان زۆر بێباک بوون بەرامبەر وانەکە.']),
      opposite: ['ilgili'],
      note: b('معنى آخر: «لا علاقة له» — «bu soru konuyla ilgisiz» هذا السؤال لا علاقة له بالموضوع.', 'واتای تر: بێپەیوەندی.'),
    },
  ]),
  ...pack('adjectives', 'b2', 'adjective', [
    w('olası', 'o-la-SI', 'محتمل', 'ئەگەری',
      ['Olası bir depreme karşı hazırlıklı olmalıyız.', 'o-la-SI BİR dep-re-ME kar-ŞI ha-zır-lık-LI ol-ma-LI-yız', 'يجب أن نكون مستعدّين لزلزال محتمل.', 'دەبێت ئامادەبین بۆ بوومەلەرزەیەکی ئەگەری.']),
    {
      ...w('eksiksiz', 'ek-sik-SİZ', 'كامل بلا نقص', 'بێکەموکووڕی',
        ['Formu eksiksiz doldurun.', 'for-MU ek-sik-SİZ dol-DU-run', 'املؤوا الاستمارة كاملة.', 'فۆرمەکە بە تەواوی پڕبکەنەوە.']),
      opposite: ['eksik'],
    },
    w('kusursuz', 'ku-sur-SUZ', 'بلا عيب، مثالي', 'بێخەوش',
      ['Sunumun kusursuzdu, tebrikler!', 'su-nu-MUN ku-sur-SUZ-du teb-rik-LER', 'كان عرضك مثالياً، تهانينا!', 'پێشکەشکردنەکەت بێخەوش بوو، پیرۆزە!']),
    w('çağdaş', 'çağ-DAŞ', 'معاصر', 'هاوچەرخ',
      ['Müzede çağdaş sanat eserleri sergileniyor.', 'mü-ze-DE çağ-DAŞ sa-NAT e-ser-le-Rİ ser-gi-le-ni-YOR', 'تُعرض في المتحف أعمال فنّ معاصر.', 'لە مۆزەخانەکەدا بەرهەمی هونەری هاوچەرخ نمایش دەکرێن.']),
    {
      ...w('bilinçli', 'bi-linç-Lİ', 'واعٍ', 'هۆشیار',
        ['Bilinçli tüketiciler etiketleri okur.', 'bi-linç-Lİ tü-ke-ti-ci-LER e-ti-ket-le-Rİ o-KUR', 'المستهلكون الواعون يقرؤون الملصقات.', 'بەکاربەرانی هۆشیار لیبەڵەکان دەخوێننەوە.']),
      opposite: ['bilinçsiz'],
    },
    {
      ...w('bilinçsiz', 'bi-linç-SİZ', 'غير واعٍ؛ عشوائي', 'ناهۆشیارانە',
        ['Antibiyotiklerin bilinçsiz kullanımı tehlikelidir.', 'an-ti-bi-yo-tik-le-RİN bi-linç-SİZ kul-la-nı-MI teh-li-ke-Lİ-dir', 'الاستخدام العشوائي للمضادّات الحيوية خطير.', 'بەکارهێنانی ناهۆشیارانەی دژەبەکتریاکان مەترسیدارە.']),
      opposite: ['bilinçli'],
    },
  ]),
  ...pack('finance', 'b1', 'adjective', [
    {
      ...w('masraflı', 'mas-raf-LI', 'مكلف', 'گران تێچوو',
        ['Düğün yapmak çok masraflı.', 'dü-ĞÜN yap-MAK ÇOK mas-raf-LI', 'إقامة العرس مكلفة جداً.', 'ئاهەنگی هاوسەرگیری گران تێدەچێت.']),
      note: b('قريب من «pahalı» في سياق التكاليف: «masraflı bir tatil» عطلة مكلفة.', 'نزیکە لە «pahalı».'),
    },
  ]),
  ...pack('personality', 'b1', 'adjective', [
    {
      ...w('cesaretli', 'ce-sa-ret-Lİ', 'شجاع، جريء', 'ئازا',
        ['Yangında çocuğu kurtaran cesaretli bir komşuydu.', 'yan-gın-DA ço-cu-ğu kur-ta-RAN ce-sa-ret-Lİ BİR kom-şuy-DU', 'كان جاراً شجاعاً هو من أنقذ الطفل في الحريق.', 'ئەوەی منداڵەکەی لە ئاگرەکە ڕزگار کرد دراوسێیەکی ئازا بوو.']),
      opposite: ['korkak'],
    },
  ]),
  ...pack('law', 'b1', 'adjective', [
    {
      ...w('suçsuz', 'suç-SUZ', 'بريء', 'بێتاوان',
        ['Mahkeme onun suçsuz olduğuna karar verdi.', 'mah-ke-ME o-NUN suç-SUZ ol-du-ğu-NA ka-RAR ver-Dİ', 'قرّرت المحكمة أنه بريء.', 'دادگا بڕیاری دا کە ئەو بێتاوانە.']),
      opposite: ['suçlu'],
      note: b('مرادف «masum».', 'هاوواتای «masum».'),
    },
  ]),
  ...pack('work', 'b1', 'adjective', [
    {
      ...w('deneyimsiz', 'de-ne-yim-SİZ', 'قليل الخبرة', 'بێئەزموون',
        ['Deneyimsiz olduğu için ilk günlerde çok zorlandı.', 'de-ne-yim-SİZ ol-du-ğu i-ÇİN İLK gün-ler-DE ÇOK zor-lan-DI', 'عانى كثيراً في الأيام الأولى لأنه قليل الخبرة.', 'چونکە بێئەزموون بوو لە ڕۆژانی یەکەمدا زۆر ماندوو بوو.']),
      opposite: ['deneyimli'],
    },
  ]),
];

export const LEX_B11_STANCE_JUDGEMENT: VocabItem[] = [...NOUNS, ...VERBS, ...JUDGEMENT];
