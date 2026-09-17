import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 10 — a sweep of very common Turkish words checked against
 * the vocabulary one by one. Most of the core was already present; these
 * are the high-frequency verbs and nouns that were not: `yardım`, `söz`,
 * `anlam`, `yalan`, `fırsat`, `benzemek`, `görünmek`, `değmek`.
 */

const VERBS: VocabItem[] = [
  ...pack('verbs', 'a2', 'verb', [
    {
      ...w('benzemek', 'ben-ze-MEK', 'يشبه', 'لێچوون',
        ['Kızı annesine çok benziyor.', 'kı-ZI an-ne-si-NE ÇOK ben-zi-YOR', 'تشبه البنت أمّها كثيراً.', 'کچەکەی زۆر لە دایکی دەچێت.']),
      note: b('ما يُشبَّه به بحالة «-e / -a»: «babasına benziyor» يشبه أباه.', 'بە «-e / -a»: «babasına benziyor».'),
    },
  ]),
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('kapanmak', 'ka-pan-MAK', 'يُغلق (من تلقاء نفسه)', 'داخران',
        ['Mağazalar akşam sekizde kapanıyor.', 'ma-ğa-za-LAR ak-ŞAM se-kiz-DE ka-pa-nı-YOR', 'تُغلق المتاجر في الثامنة مساءً.', 'دوکانەکان کاتژمێر هەشتی ئێوارە دادەخرێن.']),
      opposite: ['açılmak'],
      note: b('لازم بلا فاعل؛ والمتعدّي «kapatmak» يُغلق شيئاً.', 'تێنەپەڕە؛ تێپەڕەکەی «kapatmak»ە.'),
    },
    {
      ...w('açılmak', 'a-çıl-MAK', 'يُفتح (من تلقاء نفسه)', 'کرانەوە',
        ['Kapı birden açıldı.', 'ka-PI bir-DEN a-çıl-DI', 'انفتح الباب فجأة.', 'دەرگاکە لەناکاو کرایەوە.']),
      opposite: ['kapanmak'],
      note: b('لازم؛ والمتعدّي «açmak». ومجازياً: «biraz açıldım» انشرح صدري.', 'تێنەپەڕە؛ تێپەڕەکەی «açmak»ە.'),
    },
    {
      ...w('öldürmek', 'öl-dür-MEK', 'يقتل', 'کوشتن',
        ['Bu ilaç böcekleri öldürür.', 'BU i-LAÇ bö-cek-le-Rİ öl-dü-RÜR', 'يقتل هذا الدواء الحشرات.', 'ئەم دەرمانە مێرووەکان دەکوژێت.']),
      note: b('مجازياً: «vakit öldürmek» يقتل الوقت.', 'مەجازی: «vakit öldürmek» = کات بەسەربردن.'),
    },
    {
      ...w('karşılaşmak', 'kar-şı-laş-MAK', 'يصادف؛ يتواجه', 'تووش بوون',
        ['Markette eski öğretmenimle karşılaştım.', 'mar-ket-TE es-Kİ öğ-ret-me-nim-LE kar-şı-laş-TIM', 'صادفت معلّمي القديم في السوبرماركت.', 'لە مارکێتەکە تووشی مامۆستا کۆنەکەم بووم.']),
      note: b('معنى آخر: «يتواجه» في الرياضة: «iki takım finalde karşılaşacak».', 'واتای تر: ڕووبەڕووبوونەوە لە یاریدا.'),
    },
    {
      ...w('doğurmak', 'do-ğur-MAK', 'تلد', 'زاین',
        ['Kedimiz dün dört yavru doğurdu.', 'ke-di-MİZ DÜN DÖRT yav-RU do-ğur-DU', 'ولدت قطّتنا أمس أربعة صغار.', 'پشیلەکەمان دوێنێ چوار بێچووی بوو.']),
      note: b('للإنسان في الكلام يشيع «doğum yapmak».', 'بۆ مرۆڤ «doğum yapmak» باوترە.'),
    },
    {
      ...w('değmek', 'değ-MEK', 'يستحقّ؛ يلمس', 'شایەن بوون؛ بەرکەوتن',
        ['Bu film iki saatinize değer.', 'BU FİLM i-Kİ sa-a-ti-ni-ZE de-ĞER', 'هذا الفيلم يستحقّ ساعتين من وقتكم.', 'ئەم فیلمە شایەنی دوو کاتژمێری کاتتانە.']),
      note: b('معنى آخر: «يلمس» — «eli sobaya değdi» لمست يده المدفأة. و«değmez» لا يستحقّ.', 'واتای تر: بەرکەوتن — «eli sobaya değdi».'),
    },
    {
      ...w('yaramak', 'ya-ra-MAK', 'ينفع، يفيد', 'بەکارهاتن',
        ['Bu eski kutular bir işe yarar mı?', 'BU es-Kİ ku-tu-LAR BİR i-ŞE ya-RAR mı', 'هل تنفع هذه الصناديق القديمة في شيء؟', 'ئایا ئەم سندووقە کۆنانە بە کەڵک دێن؟']),
      note: b('يأتي غالباً في «işe yaramak» ينفع؛ و«deniz havası sana yaradı» أفادك هواء البحر.', '«işe yaramak» = بەکارهاتن.'),
    },
    {
      ...w('görünmek', 'gö-rün-MEK', 'يبدو؛ يظهر', 'دیار بوون',
        ['Bugün çok yorgun görünüyorsun.', 'bu-GÜN ÇOK yor-GUN gö-rü-nü-YOR-sun', 'تبدو متعباً جداً اليوم.', 'ئەمڕۆ زۆر ماندوو دیاریت.']),
      note: b('معنى آخر: «يظهر» — «dağlar uzaktan görünüyor» تظهر الجبال من بعيد.', 'واتای تر: دەرکەوتن.'),
    },
    {
      ...w('gizlemek', 'giz-le-MEK', 'يُخفي', 'شاردنەوە',
        ['Hediyeyi dolabın arkasına gizledim.', 'he-di-ye-Yİ do-la-BIN ar-ka-sı-NA giz-le-DİM', 'خبّأت الهدية خلف الخزانة.', 'دیارییەکەم لە پشت دۆڵابەکە شاردەوە.']),
      note: b('أرسمى من «saklamak»، ويكثر في «gerçeği gizlemek» يُخفي الحقيقة.', 'فەرمیترە لە «saklamak».'),
    },
    {
      ...w('kirletmek', 'kir-let-MEK', 'يُلوّث، يوسّخ', 'پیسکردن',
        ['Fabrikalar nehri kirletiyor.', 'fab-ri-ka-LAR neh-Rİ kir-le-ti-YOR', 'تلوّث المصانعُ النهر.', 'کارگەکان ڕووبارەکە پیس دەکەن.']),
      opposite: ['temizlemek'],
    },
  ]),
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('bağışlamak', 'ba-ğış-la-MAK', 'يتبرّع؛ يعفو', 'بەخشین',
        ['Eski kıyafetlerimizi ihtiyaç sahiplerine bağışladık.', 'es-Kİ kı-ya-fet-le-ri-mi-Zİ ih-ti-YAÇ sa-hip-le-ri-NE ba-ğış-la-DIK', 'تبرّعنا بملابسنا القديمة للمحتاجين.', 'جلە کۆنەکانمان بە پێویستان بەخشی.']),
      note: b('معنى آخر: «يعفو» — «beni bağışla» سامحني.', 'واتای تر: لێبوردن — «beni bağışla».'),
    },
  ]),
];

const NOUNS: VocabItem[] = [
  ...pack('nouns', 'a1', 'noun', [
    {
      ...w('yardım', 'yar-DIM', 'مساعدة', 'یارمەتی',
        ['Taşınırken arkadaşlarım bana yardım etti.', 'ta-şı-nır-KEN ar-ka-daş-la-RIM ba-NA yar-DIM et-Tİ', 'ساعدني أصدقائي حين انتقلت.', 'کاتی ماڵم گواستەوە هاوڕێکانم یارمەتییان دام.']),
      note: b('«yardım etmek» يساعد، والمساعَد بحالة «-e / -a». وللاستغاثة: «İmdat!».', '«yardım etmek» = یارمەتیدان، بە «-e / -a».'),
    },
  ]),
  ...pack('nouns', 'a2', 'noun', [
    {
      ...w('söz', 'SÖZ', 'كلمة، كلام؛ وعد', 'قسە؛ بەڵێن',
        ['Sana söz veriyorum, bir daha geç kalmayacağım.', 'sa-NA SÖZ ve-ri-YO-rum BİR da-HA GEÇ kal-MA-ya-ca-ğım', 'أعدك بألّا أتأخّر مرة أخرى.', 'بەڵێنت پێدەدەم جارێکی تر دوا ناکەوم.']),
      note: b('معنيان: «كلام» — «son söz» الكلمة الأخيرة؛ و«وعد» — «söz vermek» يعِد، «sözünü tutmak» يفي بوعده.', '«söz vermek» = بەڵێندان؛ «sözünü tutmak» = بەڵێن بردنەسەر.'),
    },
    {
      ...w('anlam', 'an-LAM', 'معنى', 'واتا',
        ['Bu kelimenin anlamını bilmiyorum.', 'BU ke-li-me-NİN an-la-mı-NI BİL-mi-yo-rum', 'لا أعرف معنى هذه الكلمة.', 'واتای ئەم وشەیە نازانم.']),
      note: b('«anlamsız» بلا معنى؛ و«anlamlı» ذو معنى.', '«anlamsız» = بێواتا.'),
    },
    {
      ...w('yalan', 'ya-LAN', 'كذب، كذبة', 'درۆ',
        ['Bana yalan söyleme.', 'ba-NA ya-LAN söy-LE-me', 'لا تكذب عليّ.', 'درۆم لەگەڵ مەکە.']),
      opposite: ['gerçek'],
      note: b('«yalan söylemek» يكذب؛ والكاذب «yalancı».', '«yalan söylemek» = درۆکردن.'),
    },
    {
      ...w('parça', 'par-ÇA', 'قطعة، جزء', 'پارچە',
        ['Pastadan bir parça daha alabilir miyim?', 'pas-ta-DAN BİR par-ÇA da-HA a-la-bi-LİR mi-yim', 'هل يمكنني أخذ قطعة أخرى من الكعكة؟', 'دەتوانم پارچەیەکی تر لە کێکەکە بخۆم؟']),
      note: b('«yedek parça» قطعة غيار؛ و«parça parça» قطعاً قطعاً.', '«yedek parça» = پارچەی یەدەگ.'),
    },
    {
      ...w('çeşit', 'çe-ŞİT', 'نوع، صنف', 'جۆر',
        ['Bu fırında on çeşit ekmek var.', 'BU fı-rın-DA ON çe-ŞİT ek-MEK VAR', 'في هذا المخبز عشرة أنواع من الخبز.', 'لەم نانەواخانەیەدا دە جۆر نان هەیە.']),
      note: b('«çeşit çeşit» أنواع مختلفة؛ ومنه «çeşitli» متنوّع.', '«çeşit çeşit» = جۆراوجۆر.'),
    },
    {
      ...w('toz', 'TOZ', 'غبار؛ مسحوق', 'تۆز؛ هاڕاو',
        ['Rafların üstü toz içinde.', 'raf-la-RIN üs-TÜ TOZ i-çin-DE', 'الرفوف مغطّاة بالغبار.', 'سەر ڕەفەکان پڕ تۆزە.']),
      note: b('معنى آخر: «مسحوق» — «toz şeker» سكّر ناعم، «çamaşır tozu» مسحوق الغسيل.', 'واتای تر: هاڕاو — «toz şeker».'),
    },
  ]),
  ...pack('nouns', 'b1', 'noun', [
    {
      ...w('yaşam', 'ya-ŞAM', 'حياة', 'ژیان',
        ['Şehir yaşamı çok yorucu olabiliyor.', 'şe-HİR ya-şa-MI ÇOK yo-ru-CU o-la-bi-li-YOR', 'قد تكون حياة المدينة متعبة جداً.', 'ژیانی شار دەکرێت زۆر ماندووکەر بێت.']),
      note: b('مرادف «hayat» وأميل إلى الرسمية: «yaşam tarzı» نمط الحياة.', 'هاوواتای «hayat»ە؛ «yaşam tarzı» = شێوازی ژیان.'),
    },
    {
      ...w('fırsat', 'fır-SAT', 'فرصة', 'دەرفەت',
        ['Bu fırsatı kaçırma!', 'BU fır-sa-TI ka-ÇIR-ma', 'لا تضيّع هذه الفرصة!', 'ئەم دەرفەتە لەدەست مەدە!']),
      note: b('«fırsat bulmak» يجد فرصة؛ «fırsatı kaçırmak» يفوّت الفرصة.', '«fırsat bulmak» = دەرفەت دۆزینەوە.'),
    },
    w('özellik', 'ö-zel-LİK', 'ميزة، خاصّية', 'تایبەتمەندی',
      ['Bu telefonun en önemli özelliği pil ömrü.', 'BU te-le-fo-NUN EN ö-nem-Lİ ö-zel-li-Ğİ PİL öm-RÜ', 'أهمّ ميزة في هذا الهاتف عمر البطارية.', 'گرنگترین تایبەتمەندیی ئەم مۆبایلە تەمەنی پاترییەکەیەتی.']),
    w('gölge', 'göl-GE', 'ظلّ', 'سێبەر',
      ['Sıcakta ağacın gölgesinde oturduk.', 'sı-cak-TA a-ğa-CIN göl-ge-sin-DE o-tur-DUK', 'جلسنا في ظلّ الشجرة في الحرّ.', 'لە گەرمادا لە سێبەری دارەکەدا دانیشتین.']),
    {
      ...w('duman', 'du-MAN', 'دخان', 'دووکەڵ',
        ['Mutfaktan duman geliyor, yemek yanıyor!', 'mut-fak-TAN du-MAN ge-li-YOR ye-MEK ya-nı-YOR', 'يخرج دخان من المطبخ، الطعام يحترق!', 'دووکەڵ لە چێشتخانەکەوە دێت، خواردنەکە دەسووتێت!']),
      note: b('«sigara dumanı» دخان السجائر.', '«sigara dumanı» = دووکەڵی جگەرە.'),
    },
    w('delik', 'de-LİK', 'ثقب', 'کون',
      ['Çorabımda bir delik var.', 'ço-ra-bım-DA BİR de-LİK VAR', 'في جوربي ثقب.', 'گۆرەوییەکەم کونێکی تێدایە.']),
    {
      ...w('iz', 'İZ', 'أثر', 'شوێنەوار',
        ['Karda ayak izleri vardı.', 'kar-DA a-YAK iz-le-Rİ var-DI', 'كانت آثار أقدام على الثلج.', 'شوێنپێ لەسەر بەفرەکە هەبوو.']),
      note: b('«iz bırakmak» يترك أثراً، مادياً ومعنوياً.', '«iz bırakmak» = شوێنەوار بەجێهێشتن.'),
    },
    {
      ...w('işaret', 'i-şa-RET', 'إشارة، علامة', 'نیشانە؛ ئاماژە',
        ['Bana sessiz olmam için işaret etti.', 'ba-NA ses-SİZ ol-mam i-ÇİN i-şa-RET et-Tİ', 'أشار إليّ أن ألتزم الصمت.', 'ئاماژەی پێکردم کە بێدەنگ بم.']),
      note: b('«işaret etmek» يشير؛ و«işaret dili» لغة الإشارة.', '«işaret dili» = زمانی ئاماژە.'),
    },
  ]),
];

export const LEX_B10_CORE_VERBS_NOUNS: VocabItem[] = [...VERBS, ...NOUNS];
