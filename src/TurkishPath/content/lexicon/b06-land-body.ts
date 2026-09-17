import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 06 — landforms and the map (`körfez`, `yarımada`, `enlem`),
 * the weather words of a Turkish forecast (`sağanak`, `çisenti`, `kırağı`),
 * and the parts of the body below the first-lesson set (`şakak`, `diş eti`,
 * `kaburga`, `bağırsak`).
 */

const LAND: VocabItem[] = [
  ...pack('geography', 'a2', 'noun', [
    {
      ...w('kıyı', 'kı-YI', 'ساحل؛ ضفّة', 'کەنار',
        ['Tekne kıyıya yaklaştı.', 'tek-NE kı-yı-YA yak-laş-TI', 'اقترب القارب من الشاطئ.', 'بەلەمەکە لە کەنارەکە نزیک بووەوە.']),
      note: b('للبحر والنهر والبحيرة، أما «sahil» فللبحر غالباً.', 'بۆ دەریا و ڕووبار و دەریاچەش.'),
    },
    w('dere', 'de-RE', 'جدول، ساقية', 'چەم',
      ['Köyün yanından küçük bir dere akıyor.', 'kö-YÜN ya-nın-DAN kü-ÇÜK BİR de-RE a-kı-YOR', 'يجري جدول صغير بجانب القرية.', 'چەمێکی بچووک بە تەنیشت گوندەکەدا دەڕوات.']),
  ]),
  ...pack('geography', 'b1', 'noun', [
    w('körfez', 'kör-FEZ', 'خليج', 'کەنداو',
      ['İzmir Körfezi’nde gün batımı çok güzel.', 'İZ-mir kör-fe-zin-DE GÜN ba-tı-MI ÇOK gü-ZEL', 'غروب الشمس في خليج إزمير جميل جداً.', 'خۆرئاوابوون لە کەنداوی ئیزمیر زۆر جوانە.']),
    w('yarımada', 'ya-RI-ma-da', 'شبه جزيرة', 'نیمچەدوورگە',
      ['Bodrum bir yarımadanın ucunda.', 'BOD-rum BİR ya-rı-ma-da-NIN u-cun-DA', 'تقع بودروم على طرف شبه جزيرة.', 'بۆدرۆم لە سەری نیمچەدوورگەیەکدایە.']),
    {
      ...w('zirve', 'zir-VE', 'قمّة', 'لووتکە',
        ['Sabah erkenden zirveye tırmandık.', 'sa-BAH er-ken-DEN zir-ve-YE tır-man-DIK', 'تسلّقنا إلى القمّة في الصباح الباكر.', 'بەیانی زوو سەرکەوتینە سەر لووتکەکە.']),
      note: b('يعني أيضاً «مؤتمر قمّة»: «NATO zirvesi».', 'کۆبوونەوەی لووتکەش: «NATO zirvesi».'),
    },
    w('vaha', 'va-HA', 'واحة', 'واحە',
      ['Çölün ortasında küçük bir vaha bulduk.', 'çö-LÜN or-ta-sın-DA kü-ÇÜK BİR va-HA bul-DUK', 'وجدنا واحة صغيرة وسط الصحراء.', 'لە ناوەڕاستی بیابانەکەدا واحەیەکی بچووکمان دۆزییەوە.']),
    w('ekvator', 'ek-va-TOR', 'خطّ الاستواء', 'هێڵی ئیستیوا',
      ['Ekvatora yakın ülkelerde hava hep sıcaktır.', 'ek-va-to-RA ya-KIN ül-ke-ler-DE ha-VA HEP sı-CAK-tır', 'الجوّ حارّ دائماً في البلدان القريبة من خطّ الاستواء.', 'لە وڵاتانی نزیک هێڵی ئیستیوا هەوا هەمیشە گەرمە.']),
    {
      ...w('kutup', 'ku-TUP', 'قطب', 'جەمسەر',
        ['Kuzey Kutbu’na bir keşif gezisi düzenlendi.', 'ku-ZEY kut-bu-NA BİR ke-ŞİF ge-zi-Sİ dü-zen-len-Dİ', 'نُظّمت رحلة استكشافية إلى القطب الشمالي.', 'گەشتێکی دۆزینەوە بۆ جەمسەری باکوور ڕێکخرا.']),
      note: b('يسقط حرف العلّة مع اللواحق: «Kutbu». ومنه «kutuplaşma» الاستقطاب.', 'پیتی بزوێن دەکەوێت: «Kutbu». «kutuplaşma» = جەمسەرگیری.'),
    },
    {
      ...w('pusula', 'pu-su-LA', 'بوصلة', 'قیبلەنما',
        ['Ormanda yolumuzu pusulayla bulduk.', 'or-man-DA yo-lu-mu-ZU pu-su-lay-LA bul-DUK', 'وجدنا طريقنا في الغابة بالبوصلة.', 'لە دارستانەکەدا بە قیبلەنما ڕێگاکەمان دۆزییەوە.']),
      note: b('«pusulayı şaşırmak» يفقد اتّجاهه، يرتبك.', '«pusulayı şaşırmak» = سەرلێشێوان.'),
    },
  ]),
  ...pack('geography', 'b2', 'noun', [
    w('enlem', 'en-LEM', 'خطّ العرض', 'هێڵی پانی',
      ['İki şehir aynı enlemde bulunuyor.', 'i-Kİ şe-HİR ay-NI en-lem-DE bu-lu-nu-YOR', 'تقع المدينتان على خطّ العرض نفسه.', 'هەردوو شارەکە لەسەر هەمان هێڵی پانین.']),
    w('boylam', 'boy-LAM', 'خطّ الطول', 'هێڵی درێژی',
      ['Saat dilimleri boylama göre belirlenir.', 'sa-AT di-lim-le-Rİ boy-la-MA gö-RE be-lir-le-NİR', 'تُحدَّد المناطق الزمنية وفق خطوط الطول.', 'ناوچە کاتییەکان بەپێی هێڵی درێژی دیاری دەکرێن.']),
  ]),
  ...pack('geography', 'c1', 'noun', [
    {
      ...w('uçurum', 'u-çu-RUM', 'هاوية، جرف', 'هەڵدێر',
        ['Yol uçurumun kenarından geçiyordu.', 'YOL u-çu-ru-MUN ke-na-rın-DAN ge-çi-YOR-du', 'كان الطريق يمرّ بحافة الهاوية.', 'ڕێگاکە بە لێواری هەڵدێرەکەدا تێدەپەڕی.']),
      note: b('أدبية؛ ومجازياً: «uçurumun eşiğinde» على شفا الهاوية.', 'ئەدەبییە؛ مەجازی: «uçurumun eşiğinde».'),
    },
  ]),
  ...reviewKurdish(pack('geography', 'b2', 'noun', [
    w('bozkır', 'boz-KIR', 'سهوب، بادية', 'دەشتی وشک',
      ['Orta Anadolu’da uçsuz bucaksız bozkırlar var.', 'or-TA a-NA-do-lu-da uç-SUZ bu-cak-SIZ boz-kır-LAR VAR', 'في وسط الأناضول سهوب مترامية الأطراف.', 'لە ناوەڕاستی ئەنادۆڵ دەشتی وشکی بێکۆتایی هەیە.']),
  ]), 'descriptive Sorani rendering of "steppe"'),
];

const WEATHER: VocabItem[] = [
  ...pack('weather', 'b1', 'noun', [
    {
      ...w('çığ', 'ÇIĞ', 'انهيار ثلجي', 'هەرەسی بەفر',
        ['Kayak merkezinde çığ tehlikesi var.', 'ka-YAK mer-ke-zin-DE ÇIĞ teh-li-ke-Sİ VAR', 'هناك خطر انهيار ثلجي في منتجع التزلّج.', 'مەترسی هەرەسی بەفر لە سەنتەری سکیدا هەیە.']),
      note: b('مجازياً: «çığ gibi büyümek» يتضخّم ككرة الثلج.', 'مەجازی: «çığ gibi büyümek».'),
    },
    w('kasırga', 'ka-sır-GA', 'إعصار', 'گەردەلوول',
      ['Kasırga kıyıdaki evleri yıktı.', 'ka-sır-GA kı-yı-da-Kİ ev-le-Rİ yık-TI', 'دمّر الإعصار البيوت الساحلية.', 'گەردەلوولەکە ماڵەکانی کەنارەکەی وێران کرد.']),
    {
      ...w('sağanak', 'sa-ğa-NAK', 'وابل، زخّة مطر غزيرة', 'ڕەهێڵە',
        ['Öğleden sonra sağanak yağış bekleniyor.', 'öğ-le-DEN SON-ra sa-ğa-NAK ya-ğış bek-le-ni-YOR', 'يُتوقّع هطول أمطار غزيرة بعد الظهر.', 'چاوەڕوانی ڕەهێڵە دەکرێت دوای نیوەڕۆ.']),
      note: b('يكثر في النشرات الجوية: «sağanak yağış».', 'لە کەشناسیدا: «sağanak yağış».'),
    },
    {
      ...w('yıldırım', 'yıl-dı-RIM', 'صاعقة', 'بروسکە',
        ['Ağaca yıldırım düştü.', 'a-ğa-CA yıl-dı-RIM düş-TÜ', 'سقطت صاعقة على الشجرة.', 'بروسکە لە دارەکە درا.']),
      note: b('«şimşek» وميض البرق، و«yıldırım» الصاعقة التي تضرب الأرض. ومنه «yıldırım hızıyla» بسرعة البرق.', '«şimşek» تیشکەکەیە، «yıldırım» ئەوەی بەر زەوی دەکەوێت.'),
    },
  ]),
  ...pack('weather', 'b2', 'noun', [
    {
      ...w('çisenti', 'çi-sen-Tİ', 'رذاذ، مطر خفيف', 'نمەباران',
        ['Sabah hafif bir çisenti vardı.', 'sa-BAH ha-FİF BİR çi-sen-Tİ var-DI', 'كان هناك رذاذ خفيف في الصباح.', 'بەیانی نمەبارانێکی سووک هەبوو.']),
      note: b('المطر الخفيف جداً؛ والفعل «çiselemek».', 'فرمانەکەی «çiselemek».'),
    },
    w('çiy', 'ÇİY', 'ندى', 'شەونم',
      ['Yapraklar çiyden ıslanmıştı.', 'yap-rak-LAR çiy-DEN ıs-lan-MIŞ-tı', 'كانت الأوراق مبلّلة بالندى.', 'گەڵاکان بە شەونم تەڕ ببوون.']),
  ]),
  ...reviewKurdish(pack('weather', 'b2', 'noun', [
    w('heyelan', 'he-ye-LAN', 'انهيار أرضي', 'داڕمانی زەوی',
      ['Heyelan yüzünden yol kapandı.', 'he-ye-LAN yü-zün-DEN YOL ka-pan-DI', 'أُغلق الطريق بسبب انهيار أرضي.', 'ڕێگاکە بەهۆی داڕمانی زەوییەوە داخرا.']),
    w('kırağı', 'kı-ra-ĞI', 'صقيع', 'قڕاو',
      ['Gece don olunca çimenlere kırağı düştü.', 'ge-CE DON o-lun-CA çi-men-le-RE kı-ra-ĞI düş-TÜ', 'حين تجمّد الجوّ ليلاً تكوّن الصقيع على العشب.', 'کاتی شەو سەهۆڵبەندان بوو، قڕاو لەسەر چیمەنەکان نیشت.']),
  ]), 'Sorani terms for landslide and hoarfrost vary by region'),
];

const BODY: VocabItem[] = [
  ...pack('body', 'a2', 'noun', [
    {
      ...w('beyin', 'be-YİN', 'دماغ، مخّ', 'مێشک',
        ['Beyin vücudun en karmaşık organıdır.', 'be-YİN vü-cu-DUN EN kar-ma-ŞIK or-ga-NI-dır', 'الدماغ أعقد عضو في الجسم.', 'مێشک ئاڵۆزترین ئەندامی لەشە.']),
      note: b('يسقط حرف العلّة مع اللواحق: «beynim» دماغي. ومجازياً: «takımın beyni» العقل المدبّر للفريق.', 'پیتی بزوێن دەکەوێت: «beynim».'),
    },
    w('gözyaşı', 'GÖZ-ya-şı', 'دمعة', 'فرمێسک',
      ['Filmin sonunda gözyaşlarımı tutamadım.', 'fil-MİN so-nun-DA göz-yaş-la-rı-MI tu-TA-ma-dım', 'لم أستطع حبس دموعي في نهاية الفيلم.', 'لە کۆتایی فیلمەکەدا نەمتوانی فرمێسکەکانم ڕابگرم.']),
  ]),
  ...pack('body', 'b1', 'noun', [
    w('göz kapağı', 'GÖZ ka-pa-ğı', 'جفن', 'پێڵووی چاو',
      ['Yorgunluktan göz kapaklarım ağırlaştı.', 'yor-gun-luk-TAN GÖZ ka-pak-la-rım a-ğır-laş-TI', 'ثقلت جفوني من التعب.', 'لە ماندوویەتیدا پێڵووەکانم قورس بوون.']),
    w('diş eti', 'DİŞ e-ti', 'لثة', 'پووک',
      ['Dişlerimi fırçalarken diş etim kanıyor.', 'diş-le-ri-Mİ fır-ça-lar-KEN DİŞ e-tim ka-nı-YOR', 'تنزف لثتي عندما أنظّف أسناني.', 'کاتی ددانەکانم فڵچە دەکەم پووکم خوێن دەدات.']),
    w('ense', 'en-SE', 'قفا، مؤخّرة العنق', 'پشتەمل',
      ['Güneşte kalınca ensem yandı.', 'gü-neş-TE ka-lın-CA en-SEM yan-DI', 'احترق قفا عنقي حين بقيت تحت الشمس.', 'کاتی لەبەر خۆر مامەوە پشتەملم سووتا.']),
    {
      ...w('avuç', 'a-VUÇ', 'كفّ؛ حفنة', 'لەپ؛ مشت',
        ['Avucuma bir avuç fındık koydu.', 'a-vu-cu-MA BİR a-VUÇ fın-DIK koy-DU', 'وضع في كفّي حفنة من البندق.', 'مشتێک فندقی خستە ناو لەپمەوە.']),
      note: b('«bir avuç» حفنة، ويُقال لقلّة من الناس: «bir avuç insan».', '«bir avuç» = مشتێک.'),
    },
    w('yumruk', 'yum-RUK', 'قبضة؛ لكمة', 'مست',
      ['Masaya yumruğunu vurdu.', 'ma-sa-YA yum-ru-ğu-NU vur-DU', 'ضرب الطاولة بقبضته.', 'مستی کێشا بە مێزەکەدا.']),
    {
      ...w('göbek', 'gö-BEK', 'سُرّة؛ كرش', 'ناوک؛ سک',
        ['Babamın son yıllarda göbeği çıktı.', 'ba-ba-MIN SON yıl-lar-DA gö-be-Ğİ çık-TI', 'صار لأبي كرش في السنوات الأخيرة.', 'باوکم لەم ساڵانەی دواییدا سکی دەرپەڕیوە.']),
      note: b('معنيان: «السُّرّة» و«الكرش». ومنه «göbek dansı» الرقص الشرقي.', 'ناوک و سک. «göbek dansı» = سەمای ڕۆژهەڵاتی.'),
    },
    w('omurga', 'o-mur-GA', 'العمود الفقري', 'بڕبڕەی پشت',
      ['Uzun süre eğik oturmak omurgaya zarar verir.', 'u-ZUN sü-RE e-ĞİK o-tur-MAK o-mur-ga-YA za-RAR ve-RİR', 'الجلوس منحنياً مدة طويلة يضرّ العمود الفقري.', 'دانیشتنی چەماوە بۆ ماوەیەکی درێژ زیان بە بڕبڕەی پشت دەگەیەنێت.']),
    {
      ...w('kaburga', 'ka-bur-GA', 'ضلع', 'پەراسوو',
        ['Kazada iki kaburgası kırıldı.', 'ka-za-DA i-Kİ ka-bur-ga-SI kı-rıl-DI', 'انكسر ضلعان من أضلاعه في الحادث.', 'لە ڕووداوەکەدا دوو پەراسووی شکا.']),
      note: b('في الطبخ: «kuzu kaburga» ريش الخروف.', 'لە چێشتدا: «kuzu kaburga».'),
    },
    w('bağırsak', 'ba-ğır-SAK', 'أمعاء', 'ڕیخۆڵە',
      ['Yoğurt bağırsaklar için faydalıdır.', 'yo-ĞURT ba-ğır-sak-LAR i-ÇİN fay-da-LI-dır', 'اللبن مفيد للأمعاء.', 'ماست بۆ ڕیخۆڵە بەسوودە.']),
  ]),
  ...pack('body', 'b2', 'noun', [
    w('şakak', 'şa-KAK', 'صُدغ', 'لاجانگ',
      ['Başım şakaklarımdan zonkluyor.', 'ba-ŞIM şa-kak-la-rım-DAN zonk-lu-YOR', 'رأسي ينبض ألماً من صدغيّ.', 'سەرم لە لاجانگەکانمەوە ترپە دەکات.']),
    {
      ...w('damak', 'da-MAK', 'سقف الحلق، الحنك', 'مەلاشوو',
        ['Sıcak çay damağımı yaktı.', 'sı-CAK ÇAY da-ma-ğı-MI yak-TI', 'أحرق الشاي الساخن سقف حلقي.', 'چا گەرمەکە مەلاشووی سووتاندم.']),
      note: b('مجازياً: «الذوق» — «damak tadı» مذاق يرضي الذوق.', 'مەجازی: تام — «damak tadı».'),
    },
    w('tükürük', 'tü-kü-RÜK', 'لعاب؛ بصاق', 'لیک؛ تف',
      ['Tükürük sindirime yardım eder.', 'tü-kü-RÜK sin-di-ri-ME yar-DIM e-DER', 'يساعد اللعاب على الهضم.', 'لیک یارمەتی هەرس دەدات.']),
  ]),
  ...reviewKurdish([
    ...pack('body', 'a2', 'noun', [
      w('ayak bileği', 'a-YAK bi-le-ği', 'كاحل', 'قولەپێ',
        ['Ayak bileğim şişti.', 'a-YAK bi-le-ğim şiş-Tİ', 'تورّم كاحلي.', 'قولەپێم ئاوسا.']),
    ]),
    ...pack('body', 'b1', 'noun', [
      w('kalça', 'kal-ÇA', 'ورك', 'سمت',
        ['Yaşlılarda kalça kırığı sık görülür.', 'yaş-lı-lar-DA kal-ÇA kı-rı-ğı SIK gö-rü-LÜR', 'كسر الورك شائع لدى كبار السن.', 'شکانی سمت لە لای بەساڵاچووان زۆر ڕوودەدات.']),
    ]),
    ...pack('body', 'b2', 'noun', [
      w('baldır', 'bal-DIR', 'ربلة الساق', 'ماسولکەی پشتی قاچ',
        ['Koşudan sonra baldırlarım ağrıyor.', 'ko-şu-DAN SON-ra bal-dır-la-RIM ağ-rı-YOR', 'تؤلمني ربلتا ساقيّ بعد الركض.', 'دوای ڕاکردن ماسولکەی پشتی قاچەکانم ئازاری هەیە.']),
    ]),
  ], 'Sorani anatomical terms for ankle, hip and calf vary by region'),
];

export const LEX_B06_LAND_BODY: VocabItem[] = [...LAND, ...WEATHER, ...BODY];
