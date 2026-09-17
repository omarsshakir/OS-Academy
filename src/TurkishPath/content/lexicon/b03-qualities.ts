import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 03 — evaluating things and people, the ideas behind them, and
 * the connectors that join an argument together.
 *
 * B1 is the level at which a learner stops describing and starts judging:
 * something is `faydalı` or `zararlı`, a plan `pratik`, a person `saygılı` or
 * `sorumsuz`. The connectors (`bu yüzden`, `bu nedenle`, `yine de`,
 * `sonuç olarak`) are what turn a list of such judgements into a paragraph.
 *
 * `sade` carries the most practical note in the batch — it is how you order a
 * Turkish coffee without sugar.
 */

const FEELING: VocabItem[] = pack('emotions', 'b1', 'adjective', [
  w('huzurlu', 'hu-zur-LU', 'هادئ البال، مطمئن', 'ئاسوودە',
    ['Köyde çok huzurlu bir hayat yaşıyoruz.', 'köy-DE ÇOK hu-zur-LU BİR ha-YAT ya-şı-YO-ruz', 'نعيش حياة هادئة جداً في القرية.', 'لە گوند ژیانێکی زۆر ئاسوودە دەژین.']),
  w('gergin', 'ger-GİN', 'متوتّر', 'گرژ',
    ['Toplantıda hava çok gergindi.', 'top-lan-tı-DA ha-VA ÇOK ger-GİN-di', 'كان الجو متوتّراً جداً في الاجتماع.', 'لە کۆبوونەوەکەدا کەشەکە زۆر گرژ بوو.']),
  w('stresli', 'stres-Lİ', 'مُجهِد، متوتّر', 'پڕفشار',
    ['Çok stresli bir işim var.', 'ÇOK stres-Lİ BİR i-ŞİM VAR', 'لديّ عمل مُجهِد جداً.', 'کارێکی زۆر پڕفشارم هەیە.']),
  {
    ...w('keyifli', 'ke-yif-Lİ', 'ممتع، مبهج', 'خۆش، دڵخۆش',
      ['Keyifli bir hafta sonu geçirdik.', 'ke-yif-Lİ BİR haf-TA so-NU ge-çir-DİK', 'قضينا عطلة نهاية أسبوع ممتعة.', 'کۆتایی هەفتەیەکی خۆشمان بەسەر برد.']),
    note: b('من «keyif» (مزاج، راحة): «keyfim yok» لست في مزاج جيد.', 'لە «keyif»ەوە: «keyfim yok» = کەیفم نییە.'),
  },
  { opposite: ['umutsuz'], ...w('umutlu', 'u-mut-LU', 'متفائل، مليء بالأمل', 'هیوادار',
    ['Gelecek için umutluyum.', 'ge-le-CEK i-ÇİN u-mut-LU-yum', 'أنا متفائل بالمستقبل.', 'هیوادارم بۆ داهاتوو.']) },
]);

const JUDGEMENT: VocabItem[] = [
  ...pack('adjectives', 'a2', 'adjective', [
    {
      ...w('modern', 'mo-DERN', 'حديث، عصري', 'مۆدێرن',
        ['Şehrin yeni kütüphanesi çok modern.', 'şeh-RİN ye-Nİ kü-tüp-ha-ne-Sİ ÇOK mo-DERN', 'مكتبة المدينة الجديدة عصرية جداً.', 'کتێبخانە نوێیەکەی شار زۆر مۆدێرنە.']),
      opposite: ['geleneksel'],
    },
  ]),
  ...pack('adjectives', 'b1', 'adjective', [
    { opposite: ['başarılı'], ...w('başarısız', 'ba-şa-rı-SIZ', 'فاشل، غير ناجح', 'سەرنەکەوتوو',
      ['İlk denemem başarısız oldu.', 'İLK de-ne-MEM ba-şa-rı-SIZ ol-DU', 'كانت محاولتي الأولى فاشلة.', 'یەکەم هەوڵم سەرنەکەوتوو بوو.']) },
    {
      ...w('düzenli', 'dü-zen-Lİ', 'منظّم؛ منتظم', 'ڕێکوپێک',
        ['Düzenli spor yapmak sağlığa iyi gelir.', 'dü-zen-Lİ SPOR yap-MAK sağ-lı-ĞA i-Yİ ge-LİR', 'ممارسة الرياضة بانتظام مفيدة للصحّة.', 'وەرزشکردنی ڕێکوپێک بۆ تەندروستی باشە.']),
      opposite: ['düzensiz'],
    },
    {
      ...w('düzensiz', 'dü-zen-SİZ', 'غير منتظم', 'ناڕێک',
        ['Düzensiz uyuyorum, hep yorgunum.', 'dü-zen-SİZ u-yu-YO-rum HEP yor-gu-NUM', 'أنام بشكل غير منتظم، ودائماً متعب.', 'بە ناڕێکی دەخەوم، هەمیشە ماندووم.']),
      opposite: ['düzenli'],
    },
    w('dağınık', 'da-ğı-NIK', 'مبعثر، فوضوي', 'پەرتوبڵاو',
      ['Masam her zaman dağınık.', 'ma-SAM HER za-MAN da-ğı-NIK', 'مكتبي فوضوي دائماً.', 'مێزەکەم هەمیشە پەرتوبڵاوە.']),
    {
      ...w('pratik', 'pra-TİK', 'عملي', 'پراکتیکی',
        ['Bu çanta çok pratik.', 'BU çan-TA ÇOK pra-TİK', 'هذه الحقيبة عملية جداً.', 'ئەم جانتایە زۆر پراکتیکییە.']),
      note: b('كاسم يعني «التمرين العملي»: «Türkçe pratik yapmak» يتمرّن على التركية.', 'وەک ناو: «pratik yapmak» = ڕاهێنان کردن.'),
    },
    w('kullanışlı', 'kul-la-nış-LI', 'مريح الاستعمال', 'گونجاو بۆ بەکارهێنان',
      ['Yeni mutfağımız çok kullanışlı.', 'ye-Nİ mut-fa-ğı-MIZ ÇOK kul-la-nış-LI', 'مطبخنا الجديد مريح جداً في الاستعمال.', 'چێشتخانە نوێیەکەمان زۆر گونجاوە بۆ بەکارهێنان.']),
    w('faydalı', 'fay-da-LI', 'مفيد', 'بەسوود',
      ['Bu kitap öğrenciler için çok faydalı.', 'BU ki-TAP öğ-ren-ci-LER i-ÇİN ÇOK fay-da-LI', 'هذا الكتاب مفيد جداً للطلاب.', 'ئەم کتێبە بۆ قوتابیان زۆر بەسوودە.']),
    {
      ...w('yararlı', 'ya-rar-LI', 'نافع', 'سوودبەخش',
        ['Sebze yemek sağlık için yararlıdır.', 'seb-ZE ye-MEK sağ-LIK i-ÇİN ya-rar-LI-dır', 'أكل الخضار نافع للصحّة.', 'خواردنی سەوزە بۆ تەندروستی سوودبەخشە.']),
      opposite: ['zararlı'],
      note: b('مرادف «faydalı»، ويكثر في اللغة الرسمية والكتابة.', 'هاوواتای «faydalı»یە.'),
    },
    {
      ...w('zararlı', 'za-rar-LI', 'ضارّ', 'زیانبەخش',
        ['Sigara sağlığa zararlıdır.', 'si-ga-RA sağ-lı-ĞA za-rar-LI-dır', 'التدخين ضارّ بالصحّة.', 'جگەرە زیانبەخشە بۆ تەندروستی.']),
      opposite: ['yararlı'],
      note: b('ما يُضرّ به بحالة «-e / -a»: «sağlığa zararlı».', 'بە «-e / -a»: «sağlığa zararlı».'),
    },
    {
      ...w('gereksiz', 'ge-rek-SİZ', 'غير ضروري', 'ناپێویست',
        ['Gereksiz yere endişeleniyorsun.', 'ge-rek-SİZ ye-RE en-di-şe-le-ni-YOR-sun', 'أنت تقلق بلا داعٍ.', 'بێهۆ نیگەران دەبیت.']),
      note: b('«gereksiz yere» = بلا داعٍ.', '«gereksiz yere» = بێهۆ.'),
    },
    w('muhtemel', 'muh-te-MEL', 'محتمل', 'ئەگەری',
      ['Yarın yağmur yağması muhtemel.', 'ya-RIN yağ-MUR yağ-ma-SI muh-te-MEL', 'من المحتمل أن تمطر غداً.', 'ئەگەری بارانبارین هەیە سبەینێ.']),
    {
      ...w('belli', 'bel-Lİ', 'واضح، معلوم؛ معيّن', 'دیار؛ دیاریکراو',
        ['Sınavın sonucu henüz belli değil.', 'sı-na-VIN so-nu-CU he-NÜZ bel-Lİ de-ĞİL', 'نتيجة الامتحان ليست معروفة بعد.', 'ئەنجامی تاقیکردنەوەکە هێشتا دیار نییە.']),
      note: b('معنيان: «واضح» («belli ki yorgun» واضح أنه متعب)، و«معيّن» («belli saatlerde» في ساعات معيّنة).', 'دوو واتا: دیار، و دیاریکراو.'),
    },
    w('anlaşılır', 'an-la-şı-LIR', 'مفهوم، واضح', 'ڕوون، تێگەیشتنی ئاسان',
      ['Öğretmen konuyu çok anlaşılır anlattı.', 'öğ-ret-MEN ko-nu-YU ÇOK an-la-şı-LIR an-lat-TI', 'شرح المعلّم الموضوع بشكل واضح جداً.', 'مامۆستاکە بابەتەکەی زۆر بە ڕوونی ڕوونکردەوە.']),
    {
      ...w('karışık', 'ka-rı-ŞIK', 'مختلط؛ معقّد', 'تێکەڵ؛ ئاڵۆز',
        ['Bu konu biraz karışık.', 'BU ko-NU bi-RAZ ka-rı-ŞIK', 'هذا الموضوع معقّد قليلاً.', 'ئەم بابەتە کەمێک ئاڵۆزە.']),
      note: b('في المطعم: «karışık pizza» بيتزا مشكّلة.', 'لە چێشتخانە: «karışık pizza» پیتزای تێکەڵ.'),
    },
    {
      ...w('sade', 'sa-DE', 'بسيط؛ سادة', 'سادە',
        ['Kahvemi sade içerim.', 'kah-ve-Mİ sa-DE i-çe-RİM', 'أشرب قهوتي سادة.', 'قاوەکەم بێ شەکر دەخۆمەوە.']),
      note: b('عند طلب القهوة التركية: «sade» بلا سكّر، «orta» سكّر متوسط، «şekerli» بسكّر.', 'لە داواکردنی قاوەی تورکیدا: «sade» بێ شەکر، «orta» مامناوەند، «şekerli» بە شەکر.'),
    },
    w('popüler', 'po-pü-LER', 'رائج، شائع', 'باو',
      ['Bu şarkı gençler arasında çok popüler.', 'BU şar-KI genç-LER a-ra-sın-DA ÇOK po-pü-LER', 'هذه الأغنية رائجة جداً بين الشباب.', 'ئەم گۆرانییە لەناو گەنجاندا زۆر باوە.']),
    w('nadir', 'na-DİR', 'نادر', 'دەگمەن',
      ['Bu kuş türü çok nadir.', 'BU KUŞ tü-RÜ ÇOK na-DİR', 'هذا النوع من الطيور نادر جداً.', 'ئەم جۆرە باڵندەیە زۆر دەگمەنە.']),
  ]),
  ...pack('work', 'b1', 'adjective', [
    w('deneyimli', 'de-ne-yim-Lİ', 'ذو خبرة', 'بەئەزموون',
      ['Deneyimli bir mühendis arıyoruz.', 'de-ne-yim-Lİ BİR mü-hen-DİS a-rı-YO-ruz', 'نبحث عن مهندس ذي خبرة.', 'بەدوای ئەندازیارێکی بەئەزموون دەگەڕێین.']),
  ]),
  ...pack('personality', 'b1', 'adjective', [
    w('yetenekli', 'ye-te-nek-Lİ', 'موهوب', 'بەهرەمەند',
      ['Kızınız çok yetenekli.', 'kı-zı-NIZ ÇOK ye-te-nek-Lİ', 'ابنتكم موهوبة جداً.', 'کچەکەتان زۆر بەهرەمەندە.']),
    w('becerikli', 'be-ce-rik-Lİ', 'ماهر، حاذق', 'دەستڕەنگین',
      ['Babam çok becerikli, her şeyi tamir eder.', 'ba-BAM ÇOK be-ce-rik-Lİ HER şe-Yİ ta-MİR e-DER', 'أبي ماهر جداً، يصلح كل شيء.', 'باوکم زۆر دەستڕەنگینە، هەموو شتێک چاک دەکاتەوە.']),
    { opposite: ['sorumlu'], ...w('sorumsuz', 'so-rum-SUZ', 'غير مسؤول', 'بێبەرپرسیار',
      ['Bu çok sorumsuz bir davranış.', 'BU ÇOK so-rum-SUZ BİR dav-ra-NIŞ', 'هذا تصرّف غير مسؤول أبداً.', 'ئەمە ڕەفتارێکی زۆر بێبەرپرسیارانەیە.']) },
    {
      ...w('saygılı', 'say-gı-LI', 'محترم للآخرين، مهذّب', 'بەڕێز',
        ['Büyüklerine karşı çok saygılı.', 'bü-yük-le-ri-NE kar-ŞI ÇOK say-gı-LI', 'هو محترم جداً للكبار.', 'زۆر ڕێز لە گەورەکانی دەگرێت.']),
      opposite: ['saygısız'],
    },
    {
      ...w('saygısız', 'say-gı-SIZ', 'قليل الاحترام', 'بێڕێز',
        ['Öğretmene saygısız davrandı.', 'öğ-ret-me-NE say-gı-SIZ dav-ran-DI', 'تصرّف بقلّة احترام مع المعلّم.', 'بە بێڕێزی لەگەڵ مامۆستاکە ڕەفتاری کرد.']),
      opposite: ['saygılı'],
    },
  ]),
  ...pack('culture', 'b1', 'adjective', [
    {
      ...w('geleneksel', 'ge-le-nek-SEL', 'تقليدي', 'نەریتی',
        ['Düğünde geleneksel kıyafetler giydiler.', 'dü-ğün-DE ge-le-nek-SEL kı-ya-fet-LER giy-di-LER', 'لبسوا ملابس تقليدية في العرس.', 'لە زەماوەندەکەدا جلی نەریتییان لەبەر کرد.']),
      opposite: ['modern'],
    },
    {
      ...w('tarihî', 'ta-ri-HÎ', 'تاريخي', 'مێژوویی',
        ['İstanbul’da çok tarihî yer var.', 'is-TAN-bul-da ÇOK ta-ri-HÎ YER VAR', 'في إسطنبول أماكن تاريخية كثيرة.', 'لە ئیستانبوڵ شوێنی مێژوویی زۆر هەیە.']),
      note: b('التهجئة الرسمية «tarihî» بعلامة المدّ، وتُكتب كثيراً «tarihi» بدونها.', 'بە فەرمی «tarihî» دەنووسرێت، زۆرجار بەبێ نیشانە.'),
    },
    w('antik', 'an-TİK', 'أثري، قديم', 'کۆن، مێژوویی',
      ['Müzede antik heykeller var.', 'mü-ze-DE an-TİK hey-kel-LER VAR', 'في المتحف تماثيل أثرية.', 'لە مۆزەخانەکەدا پەیکەری کۆن هەیە.']),
  ]),
];

const IDEAS: VocabItem[] = [
  ...pack('nouns', 'a2', 'noun', [
    {
      ...w('şans', 'ŞANS', 'حظّ؛ فرصة', 'بەخت؛ دەرفەت',
        ['Sınavda biraz şansım da vardı.', 'sı-nav-DA bi-RAZ şan-SIM DA var-DI', 'كان لديّ بعض الحظّ أيضاً في الامتحان.', 'لە تاقیکردنەوەکەدا کەمێک بەختیشم هەبوو.']),
      note: b('معنيان: «حظّ» («şanslıyım» أنا محظوظ)، و«فرصة» («bir şans daha ver» أعطني فرصة أخرى).', 'دوو واتا: بەخت و دەرفەت.'),
    },
  ]),
  ...pack('nouns', 'b1', 'noun', [
    w('düşünce', 'dü-şün-CE', 'فكرة، رأي', 'بیر، بیرۆکە',
      ['Bu konudaki düşünceni merak ediyorum.', 'BU ko-nu-da-Kİ dü-şün-ce-Nİ me-RAK e-di-YO-rum', 'أودّ معرفة رأيك في هذا الموضوع.', 'حەز دەکەم بیرۆکەت لەسەر ئەم بابەتە بزانم.']),
    {
      ...w('başarı', 'ba-şa-RI', 'نجاح', 'سەرکەوتن',
        ['Bu başarı hepimizin.', 'BU ba-şa-RI he-pi-mi-ZİN', 'هذا النجاح لنا جميعاً.', 'ئەم سەرکەوتنە هی هەمووانە.']),
      collocations: ['başarı kazanmak'],
      note: b('عبارة شائعة قبل الامتحان: «Başarılar!» بالتوفيق.', '«Başarılar!» = سەرکەوتوو بیت.'),
    },
    {
      ...w('niyet', 'ni-YET', 'نيّة', 'نیاز',
        ['Kötü bir niyetim yoktu.', 'kö-TÜ BİR ni-ye-TİM YOK-tu', 'لم تكن لديّ نيّة سيّئة.', 'هیچ نیازێکی خراپم نەبوو.']),
      note: b('مطابقة للعربية «نيّة»، ومنها «niyet etmek» ينوي.', 'هاوشێوەی «نیەت»ە: «niyet etmek».'),
    },
    {
      ...w('ilerleme', 'i-ler-le-ME', 'تقدّم', 'پێشکەوتن',
        ['Türkçede büyük ilerleme kaydettin.', 'TÜRK-çe-de bü-YÜK i-ler-le-ME kay-det-TİN', 'أحرزت تقدّماً كبيراً في التركية.', 'لە تورکیدا پێشکەوتنێکی گەورەت بەدەستهێنا.']),
      collocations: ['ilerleme kaydetmek'],
    },
    {
      ...w('anı', 'a-NI', 'ذكرى', 'یادەوەری',
        ['Çocukluk anılarımı yazıyorum.', 'ço-cuk-LUK a-nı-la-rı-MI ya-zı-YO-rum', 'أكتب ذكريات طفولتي.', 'یادەوەرییەکانی منداڵیم دەنووسم.']),
      note: b('الفرق عن «hatıra»: كلاهما «ذكرى»، و«hatıra» تعني أيضاً «تذكاراً» يُحتفظ به.', 'anı و hatıra هەردووکیان یادەوەرین؛ hatıra یادگارییش دەگرێتەوە.'),
    },
    {
      ...w('ilgi', 'il-Gİ', 'اهتمام', 'گرنگیپێدان',
        ['Çocukların müziğe ilgisi çok büyük.', 'ço-cuk-la-RIN mü-zi-ĞE il-gi-Sİ ÇOK bü-YÜK', 'اهتمام الأطفال بالموسيقى كبير جداً.', 'گرنگیپێدانی منداڵەکان بە مۆسیقا زۆر گەورەیە.']),
      collocations: ['ilgi çekmek', 'ilgi göstermek'],
    },
    {
      ...w('çare', 'ça-RE', 'حلّ، علاج', 'چارە',
        ['Bu soruna bir çare bulmalıyız.', 'BU so-ru-NA BİR ça-RE bul-ma-LI-yız', 'يجب أن نجد حلّاً لهذه المشكلة.', 'دەبێت چارەیەک بۆ ئەم کێشەیە بدۆزینەوە.']),
      note: b('ومنها «çaresiz» عاجز لا حيلة له، و«başka çare yok» لا حلّ آخر.', '«çaresiz» = بێچارە.'),
    },
  ]),
  ...pack('time', 'a2', 'noun', [
    {
      ...w('gelecek', 'ge-le-CEK', 'المستقبل', 'داهاتوو',
        ['Geleceğini düşünerek karar ver.', 'ge-le-ce-ği-Nİ dü-şü-ne-REK ka-RAR VER', 'فكّر في مستقبلك ثم قرّر.', 'بیر لە داهاتووت بکەرەوە و بڕیار بدە.']),
      opposite: ['geçmiş'],
      note: b('وهو صفة أيضاً بمعنى «القادم»: «gelecek hafta» الأسبوع القادم.', 'وەک ئاوەڵناویش: «gelecek hafta» هەفتەی داهاتوو.'),
    },
    {
      ...w('geçmiş', 'geç-MİŞ', 'الماضي', 'ڕابردوو',
        ['Geçmişi unutmak kolay değil.', 'geç-mi-Şİ u-nut-MAK ko-LAY de-ĞİL', 'ليس من السهل نسيان الماضي.', 'لەبیرکردنی ڕابردوو ئاسان نییە.']),
      opposite: ['gelecek'],
      note: b('ومنه العبارة اليومية «Geçmiş olsun!» سلامتك (تُقال للمريض أو بعد مصيبة).', '«Geçmiş olsun!» = خوا شیفات بدات.'),
    },
  ]),
];

const CONNECTORS: VocabItem[] = [
  ...pack('function', 'a2', 'conjunction', [
    w('bu yüzden', 'BU yüz-den', 'لذلك', 'بۆیە',
      ['Hastaydım, bu yüzden gelemedim.', 'has-TAY-dım BU yüz-DEN ge-LE-me-dim', 'كنت مريضاً، لذلك لم أستطع المجيء.', 'نەخۆش بووم، بۆیە نەمتوانی بێم.']),
  ]),
  ...pack('function', 'b1', 'conjunction', [
    {
      ...w('bu nedenle', 'BU ne-den-le', 'لهذا السبب', 'لەبەر ئەم هۆیە',
        ['Yol kapalıydı; bu nedenle toplantı ertelendi.', 'YOL ka-pa-LIY-dı BU ne-den-LE top-lan-TI er-te-len-Dİ', 'كان الطريق مغلقاً، ولهذا السبب أُجّل الاجتماع.', 'ڕێگاکە داخرابوو، لەبەر ئەم هۆیە کۆبوونەوەکە دواخرا.']),
      note: b('أرسم من «bu yüzden»، ويكثر في الكتابة.', 'فەرمیترە لە «bu yüzden».'),
    },
    w('sonuç olarak', 'so-NUÇ o-la-rak', 'في النتيجة، خلاصة القول', 'لە ئەنجامدا',
      ['Sonuç olarak, bu plan en iyisi.', 'so-NUÇ o-la-RAK BU PLAN EN i-yi-Sİ', 'خلاصة القول، هذه الخطّة هي الأفضل.', 'لە ئەنجامدا، ئەم پلانە باشترینە.']),
    w('yine de', 'yi-NE de', 'ومع ذلك', 'لەگەڵ ئەوەشدا',
      ['Yorgundum, yine de yürüyüşe çıktım.', 'yor-GUN-dum yi-NE DE yü-rü-yü-ŞE çık-TIM', 'كنت متعباً، ومع ذلك خرجت للتنزّه.', 'ماندوو بووم، لەگەڵ ئەوەشدا چووم بۆ پیاسە.']),
  ]),
  ...pack('function', 'b1', 'adverb', [
    {
      ...w('örneğin', 'ör-NE-ğin', 'مثلاً', 'بۆ نموونە',
        ['Bazı meyveler, örneğin portakal, C vitamini içerir.', 'ba-ZI mey-ve-LER ör-NE-ğin por-ta-KAL CE vi-ta-mi-Nİ i-çe-RİR', 'بعض الفواكه، مثل البرتقال، تحتوي على فيتامين سي.', 'هەندێک میوە، بۆ نموونە پرتەقاڵ، ڤیتامین سییان تێدایە.']),
      note: b('مرادف «mesela»، وأرسم منه قليلاً.', 'هاوواتای «mesela»یە.'),
    },
    w('muhtemelen', 'muh-te-ME-len', 'على الأرجح', 'بەگومانی زۆر',
      ['Muhtemelen yarın gelirim.', 'muh-te-ME-len ya-RIN ge-li-RİM', 'على الأرجح سآتي غداً.', 'بەگومانی زۆر سبەینێ دێم.']),
    {
      ...w('neredeyse', 'ne-RE-dey-se', 'تقريباً؛ كاد', 'نزیکەی؛ خەریک بوو',
        ['Neredeyse otobüsü kaçırıyordum.', 'ne-RE-dey-se o-to-bü-SÜ ka-çı-rı-YOR-dum', 'كاد يفوتني الباص.', 'خەریک بوو پاسەکەم لەدەست بچێت.']),
      note: b('مع الماضي المستمر تعني «كاد»: «neredeyse düşüyordum» كدت أسقط.', 'لەگەڵ ڕابردووی بەردەوام: «neredeyse düşüyordum» = خەریک بوو بکەوم.'),
    },
  ]),
];

export const LEX_B03_QUALITIES: VocabItem[] = [...FEELING, ...JUDGEMENT, ...IDEAS, ...CONNECTORS];
