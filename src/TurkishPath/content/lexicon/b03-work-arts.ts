import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 03 — the working day, broadcast media, and the arts.
 *
 * B1 is where a learner starts to live a working life in Turkish: applying,
 * being hired, negotiating, signing, being promoted — or fired. The curriculum
 * had the institution (`şirket`, `müdür`) and not the events. Culture was
 * thinner still: no `müzik`, no `yazar`, no instrument at all, not even the
 * `bağlama` and `davul` a Kurdish or Anatolian wedding is built around.
 */

const WORK: VocabItem[] = [
  ...pack('work', 'a2', 'noun', [
    w('iş arkadaşı', 'İŞ ar-ka-da-şı', 'زميل عمل', 'هاوکار',
      ['İş arkadaşlarımla öğle yemeği yiyorum.', 'İŞ ar-ka-daş-la-rım-LA öğ-LE ye-me-Ğİ yi-YO-rum', 'أتناول الغداء مع زملائي في العمل.', 'لەگەڵ هاوکارەکانم نانی نیوەڕۆ دەخۆم.']),
  ]),
  ...pack('work', 'b1', 'noun', [
    w('iş görüşmesi', 'İŞ gö-rüş-me-si', 'مقابلة عمل', 'چاوپێکەوتنی کار',
      ['İş görüşmesi için takım elbise giydim.', 'İŞ gö-rüş-me-Sİ i-ÇİN ta-KIM el-bi-SE giy-DİM', 'لبست بدلة رسمية لمقابلة العمل.', 'بۆ چاوپێکەوتنی کارەکە قاتێکم لەبەر کرد.']),
    w('fazla mesai', 'faz-LA me-sa-i', 'عمل إضافي', 'کاری زیادە',
      ['Bu hafta her gün fazla mesai yaptım.', 'BU haf-TA HER GÜN faz-LA me-sa-İ yap-TIM', 'عملت ساعات إضافية كل يوم هذا الأسبوع.', 'ئەم هەفتەیە هەموو ڕۆژێک کاری زیادەم کرد.']),
    {
      ...w('istifa', 'is-ti-FA', 'استقالة', 'دەستلەکارکێشانەوە',
        ['Müdür istifasını verdi.', 'mü-DÜR is-ti-fa-sı-NI ver-Dİ', 'قدّم المدير استقالته.', 'بەڕێوەبەرەکە دەستی لە کار کێشایەوە.']),
      collocations: ['istifa etmek', 'istifa mektubu'],
    },
    w('iş yeri', 'İŞ ye-ri', 'مكان العمل', 'شوێنی کار',
      ['İş yerim eve çok yakın.', 'İŞ ye-RİM e-VE ÇOK ya-KIN', 'مكان عملي قريب جداً من البيت.', 'شوێنی کارەکەم زۆر نزیکە لە ماڵ.']),
    w('yönetici', 'yö-ne-ti-Cİ', 'مدير، مسؤول إداري', 'بەڕێوەبەر',
      ['Yöneticime bir e-posta yazdım.', 'yö-ne-ti-ci-ME BİR e-pos-TA yaz-DIM', 'كتبت بريداً إلكترونياً لمديري.', 'ئیمەیڵێکم بۆ بەڕێوەبەرەکەم نووسی.']),
    w('ürün', 'ü-RÜN', 'منتَج', 'بەرهەم',
      ['Bu ürün Türkiye’de üretildi.', 'BU ü-RÜN tür-ki-YE-de ü-re-til-Dİ', 'صُنع هذا المنتج في تركيا.', 'ئەم بەرهەمە لە تورکیا دروستکراوە.']),
    {
      ...w('satış', 'sa-TIŞ', 'مبيعات؛ بيع', 'فرۆشتن',
        ['Bu ay satışlar arttı.', 'BU AY sa-tış-LAR art-TI', 'ارتفعت المبيعات هذا الشهر.', 'ئەم مانگە فرۆشتن زیادی کرد.']),
      collocations: ['satış müdürü', 'satışa çıkmak'],
    },
    {
      ...w('firma', 'FİR-ma', 'شركة', 'کۆمپانیا',
        ['Küçük bir firmada çalışıyorum.', 'kü-ÇÜK BİR fir-ma-DA ça-lı-şı-YO-rum', 'أعمل في شركة صغيرة.', 'لە کۆمپانیایەکی بچووکدا کار دەکەم.']),
      note: b('مرادف «şirket»، ويكثر في الحديث عن الشركات الصغيرة والمتوسطة.', 'هاوواتای «şirket»، زیاتر بۆ کۆمپانیای بچووک و مامناوەند.'),
    },
    w('departman', 'de-part-MAN', 'قسم (في مؤسسة)', 'بەش',
      ['Muhasebe departmanında çalışıyor.', 'mu-ha-se-BE de-part-ma-nın-DA ça-lı-şı-YOR', 'يعمل في قسم المحاسبة.', 'لە بەشی ژمێریاریدا کار دەکات.']),
  ]),
  ...pack('work', 'b1', 'verb', [
    {
      ...w('işe almak', 'i-ŞE al-mak', 'يوظّف', 'دامەزراندن',
        ['Şirket bu yıl on kişiyi işe aldı.', 'şir-KET BU YIL ON ki-şi-Yİ i-ŞE al-DI', 'وظّفت الشركة عشرة أشخاص هذا العام.', 'کۆمپانیاکە ئەمساڵ دە کەسی دامەزراند.']),
      opposite: ['kovmak'],
    },
    {
      ...w('kovmak', 'kov-MAK', 'يطرد؛ يفصل من العمل', 'دەرکردن',
        ['Patron onu işten kovdu.', 'pat-RON o-NU iş-TEN kov-DU', 'فصله المدير من العمل.', 'خاوەنکارەکە لە کار دەری کرد.']),
      opposite: ['işe almak'],
      note: b('الأكثر رسمية في الحديث عن العمل: «işten çıkarmak».', 'فەرمیتر: «işten çıkarmak».'),
    },
    {
      ...w('terfi etmek', 'ter-Fİ et-mek', 'يُرقّى', 'پلە بەرزبوونەوە',
        ['Kardeşim müdürlüğe terfi etti.', 'kar-de-ŞİM mü-dür-lü-ĞE ter-Fİ et-Tİ', 'رُقّي أخي إلى منصب مدير.', 'براکەم پلەی بەرزبووەوە بۆ بەڕێوەبەر.']),
      note: b('المنصب الجديد بحالة «-e / -a»: «müdürlüğe terfi etmek».', 'پلە نوێیەکە بە «-e / -a»: «müdürlüğe terfi etmek».'),
    },
    w('imzalamak', 'im-za-la-MAK', 'يوقّع', 'واژۆکردن',
      ['Sözleşmeyi dün imzaladık.', 'söz-leş-me-Yİ DÜN im-za-la-DIK', 'وقّعنا العقد أمس.', 'دوێنێ گرێبەستەکەمان واژۆ کرد.']),
    {
      ...w('anlaşmak', 'an-laş-MAK', 'يتّفق؛ يتفاهم', 'ڕێککەوتن؛ گونجان',
        ['Fiyatta anlaştık.', 'fi-yat-TA an-laş-TIK', 'اتّفقنا على السعر.', 'لەسەر نرخەکە ڕێککەوتین.']),
      note: b(
        'معنيان: يتّفق على شيء («fiyatta anlaştık»)، ويتفاهم مع شخص («kayınvalidemle iyi anlaşıyorum» أتفاهم جيداً مع حماتي).',
        'دوو واتا: ڕێککەوتن لەسەر شتێک، و گونجان لەگەڵ کەسێک.',
      ),
    },
  ]),
  ...pack('shopping', 'b1', 'verb', [
    w('pazarlık etmek', 'pa-zar-LIK et-mek', 'يساوم', 'سەودا کردن',
      ['Çarşıda pazarlık etmeyi seviyor.', 'çar-şı-DA pa-zar-LIK et-me-Yİ se-vi-YOR', 'يحبّ المساومة في السوق.', 'حەز دەکات لە بازاڕدا سەودا بکات.']),
  ]),
];

const MEDIA: VocabItem[] = [
  ...pack('media', 'a2', 'noun', [
    w('radyo', 'RAD-yo', 'راديو، إذاعة', 'ڕادیۆ',
      ['Arabada radyo dinliyorum.', 'a-ra-ba-DA RAD-yo din-li-YO-rum', 'أستمع إلى الراديو في السيارة.', 'لە ئۆتۆمبێلدا گوێ لە ڕادیۆ دەگرم.']),
  ]),
  ...pack('media', 'b1', 'noun', [
    w('belgesel', 'bel-ge-SEL', 'فيلم وثائقي', 'دۆکیۆمێنتاری',
      ['Hayvanlarla ilgili bir belgesel izledik.', 'hay-van-lar-LA il-gi-Lİ BİR bel-ge-SEL iz-le-DİK', 'شاهدنا فيلماً وثائقياً عن الحيوانات.', 'دۆکیۆمێنتارییەکمان سەبارەت بە ئاژەڵان سەیر کرد.']),
    w('dinleyici', 'din-le-yi-Cİ', 'مستمع', 'گوێگر',
      ['Radyonun çok dinleyicisi var.', 'rad-yo-NUN ÇOK din-le-yi-ci-Sİ VAR', 'للإذاعة مستمعون كثيرون.', 'ڕادیۆکە گوێگری زۆری هەیە.']),
    w('canlı yayın', 'can-LI ya-yın', 'بثّ مباشر', 'پەخشی ڕاستەوخۆ',
      ['Maç canlı yayında gösterilecek.', 'MAÇ can-LI ya-yın-DA gös-te-ri-le-CEK', 'ستُعرض المباراة في بثّ مباشر.', 'یارییەکە بە پەخشی ڕاستەوخۆ پیشان دەدرێت.']),
    w('altyazı', 'ALT-ya-zı', 'ترجمة مكتوبة على الشاشة', 'ژێرنووس',
      ['Filmi Türkçe altyazıyla izledim.', 'fil-Mİ TÜRK-çe ALT-ya-zıy-la iz-le-DİM', 'شاهدت الفيلم بترجمة تركية.', 'فیلمەکەم بە ژێرنووسی تورکی سەیر کرد.']),
  ]),
];

const ARTS: VocabItem[] = [
  ...pack('arts', 'a1', 'noun', [
    {
      ...w('müzik', 'mü-ZİK', 'موسيقى', 'مۆسیقا',
        ['Ders çalışırken müzik dinlerim.', 'DERS ça-lı-şır-KEN mü-ZİK din-le-RİM', 'أستمع إلى الموسيقى أثناء الدراسة.', 'کاتی خوێندن گوێ لە مۆسیقا دەگرم.']),
      collocations: ['müzik dinlemek'],
    },
  ]),
  ...pack('arts', 'a2', 'noun', [
    w('şarkıcı', 'şar-kı-CI', 'مغنٍّ', 'گۆرانیبێژ',
      ['En sevdiğin şarkıcı kim?', 'EN sev-di-ĞİN şar-kı-CI KİM', 'من مغنّيك المفضّل؟', 'گۆرانیبێژی دڵخوازت کێیە؟']),
    w('gitar', 'gi-TAR', 'غيتار', 'گیتار',
      ['Kardeşim gitar çalmayı öğreniyor.', 'kar-de-ŞİM gi-TAR çal-ma-YI öğ-re-ni-YOR', 'يتعلّم أخي العزف على الغيتار.', 'براکەم فێری گیتارژەنین دەبێت.']),
    w('piyano', 'pi-YA-no', 'بيانو', 'پیانۆ',
      ['Kızım piyano dersi alıyor.', 'kı-ZIM pi-YA-no der-Sİ a-lı-YOR', 'تأخذ ابنتي دروساً في البيانو.', 'کچەکەم وانەی پیانۆ وەردەگرێت.']),
    w('roman', 'ro-MAN', 'رواية', 'ڕۆمان',
      ['Bu romanı bir haftada bitirdim.', 'BU ro-ma-NI BİR haf-ta-DA bi-tir-DİM', 'أنهيت هذه الرواية في أسبوع.', 'ئەم ڕۆمانەم لە هەفتەیەکدا تەواو کرد.']),
    w('yazar', 'ya-ZAR', 'كاتب، مؤلّف', 'نووسەر',
      ['Orhan Pamuk ünlü bir Türk yazarı.', 'or-HAN pa-MUK ün-LÜ BİR TÜRK ya-za-RI', 'أورهان باموق كاتب تركي مشهور.', 'ئۆرهان پاموک نووسەرێکی بەناوبانگی تورکە.']),
    w('masal', 'ma-SAL', 'حكاية خرافية', 'چیرۆکی ئەفسانەیی',
      ['Annem her gece bana masal okurdu.', 'an-NEM HER ge-CE ba-NA ma-SAL o-KUR-du', 'كانت أمي تقرأ لي حكاية كل ليلة.', 'دایکم هەموو شەوێک چیرۆکێکی بۆ دەخوێندمەوە.']),
  ]),
  ...pack('arts', 'b1', 'noun', [
    w('sanatçı', 'sa-nat-ÇI', 'فنّان', 'هونەرمەند',
      ['Ünlü bir sanatçı şehrimize geliyor.', 'ün-LÜ BİR sa-nat-ÇI şeh-ri-mi-ZE ge-li-YOR', 'فنّان مشهور قادم إلى مدينتنا.', 'هونەرمەندێکی بەناوبانگ دێتە شارەکەمان.']),
    w('ressam', 'res-SAM', 'رسّام', 'وێنەکێش',
      ['Ressam denizin resmini yaptı.', 'res-SAM de-ni-ZİN res-mi-Nİ yap-TI', 'رسم الرسّام لوحة للبحر.', 'وێنەکێشەکە وێنەی دەریاکەی کێشا.']),
    {
      ...w('tablo', 'tab-LO', 'لوحة فنية؛ جدول', 'تابلۆ؛ خشتە',
        ['Salonda büyük bir tablo asılı.', 'sa-lon-DA bü-YÜK BİR tab-LO a-sı-LI', 'لوحة كبيرة معلّقة في الصالون.', 'تابلۆیەکی گەورە لە هۆڵەکەدا هەڵواسراوە.']),
      note: b('معنى آخر: «جدول» — «çarpma tablosu» جدول الضرب.', 'واتای تر: خشتە — «çarpma tablosu».'),
    },
    w('heykel', 'hey-KEL', 'تمثال', 'پەیکەر',
      ['Meydanın ortasında büyük bir heykel var.', 'mey-da-NIN or-ta-sın-DA bü-YÜK BİR hey-KEL VAR', 'يوجد تمثال كبير في وسط الساحة.', 'پەیکەرێکی گەورە لە ناوەڕاستی گۆڕەپانەکەدا هەیە.']),
    w('enstrüman', 'ens-trü-MAN', 'آلة موسيقية', 'ئامێری مۆسیقا',
      ['Hangi enstrümanı çalıyorsun?', 'HAN-gi ens-trü-ma-NI ça-lı-YOR-sun', 'على أيّ آلة موسيقية تعزف؟', 'چ ئامێرێکی مۆسیقا دەژەنیت؟']),
    w('keman', 'ke-MAN', 'كمان', 'کەمانچە',
      ['Keman sesi çok hüzünlü.', 'ke-MAN se-Sİ ÇOK hü-zün-LÜ', 'صوت الكمان حزين جداً.', 'دەنگی کەمانچە زۆر خەمبارە.']),
    {
      ...w('davul', 'da-VUL', 'طبل', 'دەهۆڵ',
        ['Düğünde davul zurna çalındı.', 'dü-ğün-DE da-VUL zur-NA ça-lın-DI', 'عُزف الطبل والزرنة في العرس.', 'لە زەماوەندەکەدا دەهۆڵ و زورنا لێدرا.']),
      note: b('«davul zurna» ثنائي الطبل والمزمار الشعبي في الأعراس، وهو مألوف عند الكرد أيضاً: «دەهۆڵ و زورنا».', '«davul zurna» = دەهۆڵ و زورنا.'),
    },
    {
      ...w('bağlama', 'bağ-la-MA', 'البزق (آلة وترية شعبية)', 'ساز',
        ['Dedem akşamları bağlama çalardı.', 'de-DEM ak-şam-la-RI bağ-la-MA ça-LAR-dı', 'كان جدّي يعزف على البزق في المساء.', 'باپیرم ئێواران سازی لێدەدا.']),
      note: b('تُسمّى أيضاً «saz». وهي أيضاً المصدر من «bağlamak» (الربط)، والسياق يفرّق.', 'پێی دەوترێت «saz»یش.'),
    },
    w('festival', 'fes-ti-VAL', 'مهرجان', 'فێستیڤاڵ',
      ['Yazın bir müzik festivaline gittik.', 'ya-ZIN BİR mü-ZİK fes-ti-va-li-NE git-TİK', 'ذهبنا إلى مهرجان موسيقي في الصيف.', 'هاوین چووین بۆ فێستیڤاڵێکی مۆسیقا.']),
    w('halk müziği', 'HALK mü-zi-ği', 'موسيقى شعبية', 'مۆسیقای فۆلکلۆری',
      ['Türk halk müziğini çok severim.', 'TÜRK HALK mü-zi-ği-Nİ ÇOK se-ve-RİM', 'أحبّ الموسيقى الشعبية التركية كثيراً.', 'مۆسیقای فۆلکلۆری تورکیم زۆر خۆش دەوێت.']),
  ]),
];

export const LEX_B03_WORK_ARTS: VocabItem[] = [...WORK, ...MEDIA, ...ARTS];
