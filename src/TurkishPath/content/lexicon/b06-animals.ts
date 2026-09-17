import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 06 — the animals beyond the farmyard-and-zoo core: birds,
 * insects, wild mammals, young animals, body parts that only animals have
 * (`gaga`, `yele`, `boynuz`), and where animals live (`yuva`, `ahır`, `kümes`).
 *
 * Several species names have no settled Sorani equivalent, or vary between
 * Sulaymaniyah and Erbil usage; those are marked for review.
 */

const COMMON: VocabItem[] = pack('animals', 'a2', 'noun', [
  {
    ...w('timsah', 'tim-SAH', 'تمساح', 'تیمساح',
      ['Nehirde bir timsah gördük.', 'ne-hir-DE BİR tim-SAH gör-DÜK', 'رأينا تمساحاً في النهر.', 'تیمساحێکمان لە ڕووبارەکەدا بینی.']),
    note: b('«timsah gözyaşı» دموع التماسيح.', '«timsah gözyaşı» = فرمێسکی تیمساح.'),
  },
  w('zebra', 'ZEB-ra', 'حمار وحشي', 'زێبرا',
    ['Zebraların her birinin çizgileri farklıdır.', 'zeb-ra-la-RIN HER bi-ri-NİN çiz-gi-le-Rİ fark-LI-dır', 'لكل حمار وحشي خطوط مختلفة.', 'هێڵەکانی هەر زێبرایەک جیاوازن.']),
  w('kanguru', 'kan-gu-RU', 'كنغر', 'کانگەڕۆ',
    ['Kanguru yavrusunu kesesinde taşır.', 'kan-gu-RU yav-ru-su-NU ke-se-sin-DE ta-ŞIR', 'يحمل الكنغر صغيره في جرابه.', 'کانگەڕۆ بێچووەکەی لە کیسەکەیدا هەڵدەگرێت.']),
  w('panda', 'PAN-da', 'باندا', 'پاندا',
    ['Pandalar bambu yiyerek beslenir.', 'pan-da-LAR bam-BU yi-ye-REK bes-le-NİR', 'تتغذّى الباندا على الخيزران.', 'پانداکان بە خواردنی بامبوو دەژین.']),
  {
    ...w('kuzu', 'ku-ZU', 'حَمَل، خروف صغير', 'بەرخ',
      ['Koyun yeni bir kuzu doğurdu.', 'ko-YUN ye-Nİ BİR ku-ZU do-ğur-DU', 'ولدت النعجة حَمَلاً جديداً.', 'مەڕەکە بەرخێکی نوێی بوو.']),
    note: b('للتدليل: «kuzum» يا صغيري، يا حبيبي.', 'بۆ خۆشەویستی: «kuzum».'),
  },
  w('civciv', 'civ-CİV', 'صوص، كتكوت', 'جوجکە',
    ['Tavuğun arkasında sarı civcivler yürüyordu.', 'ta-vu-ĞUN ar-ka-sın-DA sa-RI civ-civ-LER yü-rü-YOR-du', 'كانت الصيصان الصفراء تمشي خلف الدجاجة.', 'جوجکە زەردەکان بە دوای مریشکەکەدا دەڕۆیشتن.']),
  {
    ...w('kanat', 'ka-NAT', 'جناح', 'باڵ',
      ['Kuşun kanadı kırılmış.', 'ku-ŞUN ka-na-DI kı-rıl-MIŞ', 'انكسر جناح الطائر.', 'باڵی باڵندەکە شکاوە.']),
    note: b('يُقال لجناح الطائرة ولجناح المبنى أيضاً.', 'باڵی فڕۆکە و باڵی باڵەخانەش.'),
  },
  {
    ...w('tüy', 'TÜY', 'ريشة؛ زغب', 'پەڕ',
      ['Yastığın içi kaz tüyüyle dolu.', 'yas-tı-ĞIN i-Çİ KAZ tü-yüy-LE do-LU', 'الوسادة محشوّة بريش الإوزّ.', 'ناو سەرینەکە پڕە لە پەڕی قاز.']),
    note: b('يعني أيضاً شعر الجسم الناعم: «tüylerim diken diken oldu» اقشعرّ بدني.', 'مووی ناسکی لەشیش: «tüylerim diken diken oldu».'),
  },
  {
    ...w('yuva', 'yu-VA', 'عشّ', 'هێلانە',
      ['Kırlangıçlar balkonumuza yuva yaptı.', 'kır-lan-gıç-LAR bal-ko-nu-mu-ZA yu-VA yap-TI', 'بنى السنونو عشّاً على شرفتنا.', 'پەرەسێلکەکان هێلانەیان لە بالکۆنەکەمان دروست کرد.']),
    note: b('يعني أيضاً «البيت والأسرة»: «yuva kurmak» يؤسّس بيتاً.', 'ماڵ و خێزانیش: «yuva kurmak».'),
  },
]);

const WILD: VocabItem[] = pack('animals', 'b1', 'noun', [
  w('yarasa', 'ya-ra-SA', 'خفّاش', 'شەمشەمەکوێرە',
    ['Yarasalar gündüz mağarada uyur.', 'ya-ra-sa-LAR gün-DÜZ ma-ğa-ra-DA u-YUR', 'تنام الخفافيش في الكهف نهاراً.', 'شەمشەمەکوێرەکان بە ڕۆژ لە ئەشکەوتدا دەخەون.']),
  {
    ...w('şahin', 'şa-HİN', 'شاهين', 'شاهێن',
      ['Gökyüzünde bir şahin daireler çiziyordu.', 'gök-yü-zün-DE BİR şa-HİN da-i-re-LER çi-zi-YOR-du', 'كان شاهين يحلّق في دوائر في السماء.', 'شاهێنێک لە ئاسماندا بازنەی دەکێشا.']),
    note: b('اسم علم شائع للرجال أيضاً.', 'ناوی پیاوانیشە.'),
  },
  w('leylek', 'ley-LEK', 'لقلق', 'لەقلەق',
    ['Leylekler baharda geri döner.', 'ley-lek-LER ba-har-DA ge-Rİ dö-NER', 'تعود اللقالق في الربيع.', 'لەقلەقەکان لە بەهاردا دەگەڕێنەوە.']),
  w('kuğu', 'ku-ĞU', 'بجعة', 'قوو',
    ['Gölde iki beyaz kuğu yüzüyordu.', 'göl-DE i-Kİ be-YAZ ku-ĞU yü-zü-YOR-du', 'كانت بجعتان بيضاوان تسبحان في البحيرة.', 'دوو قووی سپی لە دەریاچەکەدا مەلەیان دەکرد.']),
  w('deve kuşu', 'de-VE ku-şu', 'نعامة', 'وشترمل',
    ['Deve kuşu uçamaz ama çok hızlı koşar.', 'de-VE ku-şu u-ÇA-maz A-ma ÇOK hız-LI ko-ŞAR', 'النعامة لا تطير لكنها تركض بسرعة كبيرة.', 'وشترمل ناتوانێت بفڕێت بەڵام زۆر خێرا ڕادەکات.']),
  w('kertenkele', 'ker-ten-ke-LE', 'سحلية', 'مارمێلکە',
    ['Duvarda güneşlenen bir kertenkele var.', 'du-var-DA gü-neş-le-NEN BİR ker-ten-ke-LE VAR', 'هناك سحلية تتشمّس على الجدار.', 'مارمێلکەیەک لەسەر دیوارەکە خۆی داوەتە بەر خۆر.']),
  {
    ...w('akrep', 'ak-REP', 'عقرب', 'دووپشک',
      ['Çölde akreplere dikkat edin.', 'çöl-DE ak-rep-le-RE dik-KAT E-din', 'احذروا العقارب في الصحراء.', 'لە بیاباندا ئاگاتان لە دووپشک بێت.']),
    note: b('يعني أيضاً عقرب الساعات القصير (والطويل «yelkovan»)، وبرج العقرب.', 'میلی کورتی کاتژمێر و بورجی دووپشکیش.'),
  },
  w('çekirge', 'çe-kir-GE', 'جندب؛ جرادة', 'کوللە',
    ['Tarlada çekirgeler zıplıyordu.', 'tar-la-DA çe-kir-ge-LER zıp-lı-YOR-du', 'كانت الجنادب تقفز في الحقل.', 'کوللەکان لە کێڵگەکەدا بازیان دەدا.']),
  {
    ...w('ceylan', 'cey-LAN', 'غزال', 'ئاسک',
      ['Ceylan çok ürkek bir hayvandır.', 'cey-LAN ÇOK ür-KEK BİR hay-VAN-dır', 'الغزال حيوان شديد الحذر.', 'ئاسک ئاژەڵێکی زۆر ترسنۆکە.']),
    note: b('اسم علم للنساء، ويُوصف به جمال العيون: «ceylan gözlü».', 'ناوی ئافرەتانیشە: «ceylan gözlü» = چاوئاسک.'),
  },
  w('gergedan', 'ger-ge-DAN', 'وحيد القرن', 'کەرگەدەن',
    ['Gergedanın burnunda büyük bir boynuz var.', 'ger-ge-da-NIN bur-nun-DA bü-YÜK BİR boy-NUZ VAR', 'على أنف وحيد القرن قرن كبير.', 'کەرگەدەن قۆچێکی گەورەی لەسەر لووتی هەیە.']),
  w('goril', 'go-RİL', 'غوريلا', 'گۆریلا',
    ['Hayvanat bahçesindeki goril bizi izliyordu.', 'hay-va-NAT bah-çe-sin-de-Kİ go-RİL bi-Zİ iz-li-YOR-du', 'كان الغوريلا في حديقة الحيوان يراقبنا.', 'گۆریلاکەی باخچەی ئاژەڵان سەیری دەکردین.']),
  w('kutup ayısı', 'ku-TUP a-yı-sı', 'الدبّ القطبي', 'ورچی جەمسەری',
    ['Kutup ayıları buzulların erimesinden etkileniyor.', 'ku-TUP a-yı-la-rı bu-zul-la-RIN e-ri-me-sin-DEN et-ki-le-ni-YOR', 'تتأثّر الدببة القطبية بذوبان الجليد.', 'ورچە جەمسەرییەکان بە توانەوەی سەهۆڵ کاریگەر دەبن.']),
  {
    ...w('çakal', 'ça-KAL', 'ابن آوى', 'چەقەڵ',
      ['Gece uzaktan çakalların sesi geliyordu.', 'ge-CE u-zak-TAN ça-kal-la-RIN se-Sİ ge-li-YOR-du', 'كان عواء بنات آوى يُسمع من بعيد ليلاً.', 'شەو دەنگی چەقەڵەکان لە دوورەوە دەهات.']),
    note: b('مجازياً في العامية: شخص ماكر محتال.', 'مەجازی: کەسی فێڵباز.'),
  },
  {
    ...w('katır', 'ka-TIR', 'بغل', 'ئێستر',
      ['Köylüler yükü katırla taşıdı.', 'köy-lü-LER yü-KÜ ka-tır-LA ta-şı-DI', 'حمل القرويون الحِمل على البغل.', 'گوندنشینەکان بارەکەیان بە ئێستر گواستەوە.']),
    note: b('يُضرب به المثل في العناد: «katır gibi inatçı».', 'نموونەی کەللەڕەقییە: «katır gibi inatçı».'),
  },
  w('manda', 'man-DA', 'جاموس', 'گامێش',
    ['Mandanın sütünden kaymak yapılır.', 'man-da-NIN sü-tün-DEN kay-MAK ya-pı-LIR', 'تُصنع القشطة من حليب الجاموس.', 'لە شیری گامێش قەیماغ دروست دەکرێت.']),
  w('buzağı', 'bu-za-ĞI', 'عجل', 'گوێرەکە',
    ['Buzağı annesinin yanından ayrılmıyor.', 'bu-za-ĞI an-ne-si-NİN ya-nın-DAN ay-RIL-mı-yor', 'لا يفارق العجل أمّه.', 'گوێرەکەکە لە تەنیشت دایکی دوور ناکەوێتەوە.']),
  w('tavus kuşu', 'ta-VUS ku-şu', 'طاووس', 'تاووس',
    ['Tavus kuşu renkli kuyruğunu açtı.', 'ta-VUS ku-şu renk-Lİ kuy-ru-ğu-NU aç-TI', 'فرد الطاووس ذيله الملوّن.', 'تاووسەکە کلکە ڕەنگاوڕەنگەکەی کردەوە.']),
  w('gaga', 'ga-GA', 'منقار', 'دەنووک',
    ['Karga cevizi gagasıyla kırdı.', 'kar-GA ce-vi-Zİ ga-ga-sıy-LA kır-DI', 'كسر الغراب الجوزة بمنقاره.', 'قەلەڕەشەکە گوێزەکەی بە دەنووکی شکاند.']),
  w('pençe', 'pen-ÇE', 'مخلب', 'چنگ',
    ['Kedi pençesiyle kanepeyi tırmaladı.', 'ke-Dİ pen-çe-siy-LE ka-ne-pe-Yİ tır-ma-la-DI', 'خدشت القطة الكنبة بمخالبها.', 'پشیلەکە بە چنگی قەنەفەکەی ڕووشاند.']),
  w('boynuz', 'boy-NUZ', 'قرن', 'قۆچ',
    ['Keçinin boynuzları kıvrık.', 'ke-çi-NİN boy-nuz-la-RI kıv-RIK', 'قرنا الماعز معقوفان.', 'قۆچەکانی بزنەکە چەماوەن.']),
  w('kafes', 'ka-FES', 'قفص', 'قەفەس',
    ['Kuşu kafesten çıkardı.', 'ku-ŞU ka-fes-TEN çı-kar-DI', 'أخرج الطائر من القفص.', 'باڵندەکەی لە قەفەسەکە دەرهێنا.']),
  w('ahır', 'a-HIR', 'إسطبل، حظيرة', 'تەویلە',
    ['Atlar gece ahırda kalır.', 'at-LAR ge-CE a-hır-DA ka-LIR', 'تبيت الخيول في الإسطبل ليلاً.', 'ئەسپەکان شەو لە تەویلەدا دەمێننەوە.']),
  w('kümes', 'kü-MES', 'قنّ الدجاج', 'لانەی مریشک',
    ['Sabah kümesten taze yumurta topladık.', 'sa-BAH kü-mes-TEN ta-ZE yu-mur-TA top-la-DIK', 'جمعنا بيضاً طازجاً من قنّ الدجاج صباحاً.', 'بەیانی هێلکەی تازەمان لە لانەی مریشکەکان کۆکردەوە.']),
]);

const RARER: VocabItem[] = pack('animals', 'b2', 'noun', [
  {
    ...w('köstebek', 'kös-te-BEK', 'خُلد', 'مشکەکوێرە',
      ['Köstebek bahçeyi delik deşik etti.', 'kös-te-BEK bah-çe-Yİ de-LİK de-şik et-Tİ', 'حفر الخلد الحديقة وملأها بالثقوب.', 'مشکەکوێرەکە باخچەکەی کون کون کرد.']),
    note: b('مجازياً: جاسوس مندسّ داخل جماعة.', 'مەجازی: سیخوڕی ناوخۆ.'),
  },
  w('akbaba', 'ak-ba-BA', 'نسر (آكل الجيف)', 'داڵ',
    ['Akbabalar leşin etrafında toplandı.', 'ak-ba-ba-LAR le-ŞİN et-ra-fın-DA top-lan-DI', 'تجمّعت النسور حول الجيفة.', 'داڵەکان لە دەوری لاشەکە کۆبوونەوە.']),
  w('sırtlan', 'sırt-LAN', 'ضبع', 'کەمتیار',
    ['Sırtlanlar sürü halinde avlanır.', 'sırt-lan-LAR sü-RÜ ha-lin-DE av-la-NIR', 'تصطاد الضباع في قطعان.', 'کەمتیارەکان بە گەلە ڕاو دەکەن.']),
  w('yele', 'ye-LE', 'عُرف، لِبدة', 'یاڵ',
    ['Aslanın gür bir yelesi var.', 'as-la-NIN GÜR BİR ye-le-Sİ VAR', 'للأسد لِبدة كثيفة.', 'شێرەکە یاڵێکی پڕی هەیە.']),
]);

const REVIEW: VocabItem[] = reviewKurdish([
  ...pack('animals', 'a2', 'noun', [
    w('martı', 'mar-TI', 'نورس', 'نەورەس',
      ['Martılar vapurun peşinden uçuyor.', 'mar-tı-LAR va-pu-RUN pe-şin-DEN u-çu-YOR', 'تطير النوارس خلف العبّارة.', 'نەورەسەکان بە دوای کەشتییەکەدا دەفڕن.']),
  ]),
  ...pack('animals', 'b1', 'noun', [
    w('salyangoz', 'sal-yan-GOZ', 'حلزون', 'هەلەزوون',
      ['Yağmurdan sonra bahçede salyangozlar çıktı.', 'yağ-mur-DAN SON-ra bah-çe-DE sal-yan-goz-LAR çık-TI', 'خرجت الحلزونات في الحديقة بعد المطر.', 'دوای باران هەلەزوونەکان لە باخچەکەدا دەرکەوتن.']),
    {
      ...w('uğur böceği', 'u-ĞUR bö-ce-ği', 'دعسوقة', 'خاڵخاڵۆکە',
        ['Elime bir uğur böceği kondu.', 'e-li-ME BİR u-ĞUR bö-ce-ği kon-DU', 'حطّت دعسوقة على يدي.', 'خاڵخاڵۆکەیەک لەسەر دەستم نیشتەوە.']),
      note: b('حرفياً «حشرة الحظّ»، ويُعدّ ظهورها فألاً حسناً.', 'بە واتای «مێرووی بەخت».'),
    },
    w('hamamböceği', 'ha-MAM-bö-ce-ği', 'صرصور', 'قالۆنچە',
      ['Mutfakta bir hamamböceği gördüm.', 'mut-fak-TA BİR ha-MAM-bö-ce-ği gör-DÜM', 'رأيت صرصوراً في المطبخ.', 'قالۆنچەیەکم لە چێشتخانەکەدا بینی.']),
    w('fok', 'FOK', 'فقمة', 'فۆک',
      ['Foklar kayaların üstünde yatıyordu.', 'fok-LAR ka-ya-la-RIN üs-tün-DE ya-tı-YOR-du', 'كانت الفقمات مستلقية على الصخور.', 'فۆکەکان لەسەر بەردەکان ڕاکشابوون.']),
    w('su aygırı', 'SU ay-gı-rı', 'فرس النهر', 'ئەسپی ئاو',
      ['Su aygırı günün çoğunu suda geçirir.', 'SU ay-gı-rı gü-NÜN ço-ğu-NU su-DA ge-çi-RİR', 'يقضي فرس النهر معظم يومه في الماء.', 'ئەسپی ئاو زۆربەی ڕۆژەکەی لە ئاودا بەسەر دەبات.']),
  ]),
  ...pack('animals', 'b2', 'noun', [
    w('kunduz', 'kun-DUZ', 'قندس', 'سەگاو',
      ['Kunduzlar nehre baraj yapar.', 'kun-duz-LAR neh-RE ba-RAJ ya-PAR', 'تبني القنادس سدوداً على النهر.', 'سەگاوەکان بەنداو لەسەر ڕووبار دروست دەکەن.']),
  ]),
  ...pack('food', 'b2', 'noun', [
    w('istiridye', 'is-ti-rid-YE', 'محار', 'سەدەف',
      ['Bu restoranda taze istiridye var.', 'BU res-to-ran-DA ta-ZE is-ti-rid-YE VAR', 'في هذا المطعم محار طازج.', 'لەم چێشتخانەیەدا سەدەفی تازە هەیە.']),
  ]),
], 'species names without a settled Sorani equivalent, or with regional variation');

export const LEX_B06_ANIMALS: VocabItem[] = [...COMMON, ...WILD, ...RARER, ...REVIEW];
