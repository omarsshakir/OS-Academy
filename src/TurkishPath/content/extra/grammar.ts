import type { Lesson } from '@/TurkishPath/types/content';
import { b, fill, match, mcq, order, p, speak, translate } from '../shared/helpers';

/**
 * The gaps the first pass left.
 *
 * Each of these appears in a learner's first month and had no lesson of its
 * own: telling the time, comparing two things, the postpositions that decide
 * which case a noun takes, saying what you want, and the time clauses that
 * join two events into one sentence. They are placed at the level where a
 * learner actually meets them, not where a syllabus would file them.
 */
export const EXTRA_GRAMMAR: Lesson[] = [
  {
    id: 'a1-time-expressions',
    level: 'a1',
    kind: 'grammar',
    order: 16,
    minutes: 26,
    title: 'Saat Kaç? Zaman İfadeleri',
    titleI18n: b('كم الساعة؟ التعبير عن الوقت', 'کاتژمێر چەندە؟ دەربڕینی کات'),
    objective: b(
      'أن تسأل عن الساعة وتجيب، وتقول متى يحدث شيء: اليوم، الأيام، الأوقات.',
      'ئەوەی پرسیاری کاتژمێر بکەیت و وەڵام بدەیتەوە، و بڵێیت کەی شتێک ڕوودەدات: ڕۆژ، ڕۆژەکان، کاتەکان.',
    ),
    prerequisites: ['a1-vowel-harmony', 'a1-questions'],
    tags: ['time', 'numbers', 'core'],
    blocks: [
      {
        type: 'text',
        title: 'İki soru, iki cevap',
        body: b(
          'التركية تفرّق بين سؤالين: "Saat kaç?" أي كم الساعة الآن، و"Saat kaçta?" أي في أي ساعة يحدث الشيء. الفرق حرف واحد: اللاحقة ‑ta/‑te التي تعني "في". احفظ السؤالين معاً لأن الخلط بينهما هو الخطأ الأول لكل مبتدئ.',
          'تورکی جیاوازی لەنێوان دوو پرسیار دادەنێت: "Saat kaç?" واتە ئێستا کاتژمێر چەندە، و "Saat kaçta?" واتە لە چ کاتژمێرێکدا شتەکە ڕوودەدات. جیاوازییەکە یەک پاشگرە: ‑ta/‑te کە واتای "لە" دەدات. هەردوو پرسیارەکە پێکەوە بخە بیرت.',
        ),
      },
      {
        type: 'examples',
        title: 'Saat kaç? (كم الساعة الآن؟)',
        items: [
          p('Saat üç.', 'sa-AT ÜÇ', 'الساعة الثالثة.', 'کاتژمێر سێیە.'),
          p('Saat yedi buçuk.', 'sa-AT ye-Dİ bu-ÇUK', 'الساعة السابعة والنصف.', 'کاتژمێر حەوت و نیوە.'),
          p('Saat dokuza çeyrek var.', 'sa-AT do-ku-ZA çey-REK VAR', 'الساعة التاسعة إلا ربعاً.', 'چارەکێک ماوە بۆ نۆ.'),
          p('Saat beşi on geçiyor.', 'sa-AT be-Şİ ON ge-çi-YOR', 'الخامسة وعشر دقائق.', 'پێنج و دە خولەکە.'),
        ],
      },
      {
        type: 'examples',
        title: 'Saat kaçta? (في أي ساعة؟)',
        items: [
          p('Saat üçte buluşalım.', 'sa-AT üç-TE bu-lu-şa-LIM', 'لنلتقِ الساعة الثالثة.', 'با لە کاتژمێر سێ یەکتر ببینین.'),
          p('Ders saat dokuzda başlıyor.', 'DERS sa-AT do-kuz-DA baş-lı-YOR', 'الدرس يبدأ الساعة التاسعة.', 'وانەکە لە کاتژمێر نۆ دەست پێدەکات.'),
          p('Otobüs yedi buçukta kalkıyor.', 'o-to-BÜS ye-Dİ bu-çuk-TA kal-kı-YOR', 'الحافلة تنطلق السابعة والنصف.', 'پاسەکە لە حەوت و نیو دەڕوات.'),
        ],
      },
      {
        type: 'table',
        title: 'Günler ve zaman sözleri',
        headers: ['Türkçe', 'Okunuş', 'العربية', 'کوردی'],
        rows: [
          ['Pazartesi', 'pa-zar-te-Sİ', 'الاثنين', 'دووشەممە'],
          ['Salı', 'sa-LI', 'الثلاثاء', 'سێشەممە'],
          ['Çarşamba', 'çar-şam-BA', 'الأربعاء', 'چوارشەممە'],
          ['Perşembe', 'per-şem-BE', 'الخميس', 'پێنجشەممە'],
          ['Cuma', 'cu-MA', 'الجمعة', 'هەینی'],
          ['Cumartesi', 'cu-mar-te-Sİ', 'السبت', 'شەممە'],
          ['Pazar', 'pa-ZAR', 'الأحد', 'یەکشەممە'],
          ['sabah / öğlen / akşam', 'sa-BAH / öö-LEN / ak-ŞAM', 'صباحاً / ظهراً / مساءً', 'بەیانی / نیوەڕۆ / ئێوارە'],
          ['bugün / yarın / dün', 'bu-GÜN / ya-RIN / DÜN', 'اليوم / غداً / أمس', 'ئەمڕۆ / سبەی / دوێنێ'],
        ],
      },
      {
        type: 'note',
        tone: 'rule',
        title: 'Günlerde ek yok',
        body: b(
          'مع أيام الأسبوع لا تضع لاحقة: "Pazartesi geliyorum" = آتي يوم الاثنين. أما مع الساعات والشهور فاللاحقة ضرورية: "saat üçte"، "mayısta". هذه القاعدة تريح المبتدئ من نصف أخطائه.',
          'لەگەڵ ڕۆژەکانی هەفتەدا پاشگر دانانێیت: "Pazartesi geliyorum" = دووشەممە دێم. بەڵام لەگەڵ کاتژمێر و مانگەکاندا پاشگرەکە پێویستە: "saat üçte"، "mayısta".',
        ),
      },
      {
        type: 'note',
        tone: 'warn',
        title: 'Buçuk ve yarım',
        body: b(
          '"buçuk" تُستعمل بعد رقم: "iki buçuk saat" أي ساعتان ونصف. أما "yarım" فتعني نصفاً وحده: "yarım saat" أي نصف ساعة. لا تقل "yarım iki".',
          '"buçuk" دوای ژمارە بەکاردێت: "iki buçuk saat" واتە دوو کاتژمێر و نیو. بەڵام "yarım" بە تەنها واتای نیوە دەدات: "yarım saat".',
        ),
      },
    ],
    exercises: [
      mcq(
        b('كيف تسأل "في أي ساعة يبدأ الدرس؟"', 'چۆن دەپرسیت "وانەکە لە چ کاتژمێرێک دەست پێدەکات؟"'),
        ['Ders saat kaç?', 'Ders saat kaçta başlıyor?', 'Ders kaç saat?', 'Ders ne zaman saat?'],
        1,
        { turkishOptions: true, explain: b('kaçta = في أي ساعة.', 'kaçta = لە چ کاتژمێرێک.') },
      ),
      fill('Otobüs saat sekiz___ kalkıyor.', 'de', 'الحافلة تنطلق الساعة الثامنة.', 'پاسەکە لە کاتژمێر هەشت دەڕوات.', {
        options: ['de', 'da', 'te', 'ta'],
        explain: b('sekiz حركته "i" رفيعة والحرف الأخير z مجهور، فاللاحقة -de.', 'sekiz بزوێنی باریکە و پیتی کۆتایی z دەنگدارە، بۆیە پاشگرەکە -de.'),
      }),
      fill('___ günü çalışmıyorum.', 'Pazar', 'لا أعمل يوم الأحد.', 'ڕۆژی یەکشەممە کار ناکەم.', {
        options: ['Pazar', 'Pazarda', 'Pazarta', 'Pazarı'],
        explain: b('أيام الأسبوع بلا لاحقة.', 'ڕۆژەکانی هەفتە بێ پاشگرن.'),
      }),
      match(b('طابق الوقت بالترجمة', 'کاتەکان بە وەرگێڕان ببەستەوە'), [
        { tr: 'Saat dört buçuk.', ar: 'الرابعة والنصف.', ku: 'چوار و نیوە.' },
        { tr: 'Saat ona çeyrek var.', ar: 'العاشرة إلا ربعاً.', ku: 'چارەک ماوە بۆ دە.' },
        { tr: 'yarım saat', ar: 'نصف ساعة', ku: 'نیو کاتژمێر' },
        { tr: 'iki buçuk saat', ar: 'ساعتان ونصف', ku: 'دوو کاتژمێر و نیو' },
      ]),
      order(
        b('رتّب الجملة', 'ڕستەکە ڕێک بخە'),
        'Ders saat dokuzda başlıyor.',
        'الدرس يبدأ الساعة التاسعة.',
        'وانەکە لە کاتژمێر نۆ دەست پێدەکات.',
        { pron: 'DERS sa-AT do-kuz-DA baş-lı-YOR' },
      ),
      translate('ar-tr', 'الحافلة تنطلق السابعة والنصف.', [
        'Otobüs yedi buçukta kalkıyor.',
        'Otobüs yedi buçuk kalkıyor.',
        'Otobüs saat yedi buçuk.',
        'Otobüs yarım yedi kalkıyor.',
      ], 0),
      speak('Saat kaçta buluşalım? Saat altıda müsaitim.', 'sa-AT kaç-TA bu-lu-şa-LIM sa-AT al-tı-DA mü-sa-i-TİM',
        'في أي ساعة نلتقي؟ أنا متفرّغ الساعة السادسة.', 'لە چ کاتژمێرێک یەکتر ببینین؟ لە کاتژمێر شەش بەردەستم.'),
    ],
  },

  {
    id: 'a2-comparison',
    level: 'a2',
    kind: 'grammar',
    order: 9,
    minutes: 27,
    title: 'Karşılaştırma: daha, en, kadar',
    titleI18n: b('المقارنة والتفضيل', 'بەراورد و بەرزترین'),
    objective: b(
      'أن تقارن بين شيئين وتقول أيّهما الأفضل، وأن تقول إن شيئاً مثل آخر تماماً.',
      'ئەوەی دوو شت بەراورد بکەیت و بڵێیت کامیان باشترە، و بڵێیت شتێک وەک شتێکی ترە.',
    ),
    prerequisites: ['a2-cases'],
    tags: ['comparison', 'adjective', 'core'],
    blocks: [
      {
        type: 'text',
        title: 'Sıfat değişmez',
        body: b(
          'في العربية نغيّر شكل الصفة: كبير ← أكبر. التركية لا تفعل ذلك أبداً: الصفة تبقى كما هي وتضيف قبلها كلمة "daha" للمقارنة و"en" للتفضيل. büyük يبقى büyük في الحالات الثلاث. هذه بشرى: لا صيغ شاذّة تُحفظ.',
          'لە عەرەبیدا شێوەی ئاوەڵناو دەگۆڕێت: کەبیر ← ئەکبەر. تورکی هەرگیز وا ناکات: ئاوەڵناوەکە وەک خۆی دەمێنێتەوە و "daha" بۆ بەراورد و "en" بۆ بەرزترین لە پێشیدا دادەنێیت.',
        ),
      },
      {
        type: 'table',
        title: 'Üç derece',
        headers: ['Derece', 'Yapı', 'Örnek', 'العربية', 'کوردی'],
        rows: [
          ['normal', 'sıfat', 'büyük', 'كبير', 'گەورە'],
          ['karşılaştırma', 'daha + sıfat', 'daha büyük', 'أكبر', 'گەورەتر'],
          ['üstünlük', 'en + sıfat', 'en büyük', 'الأكبر', 'گەورەترین'],
          ['eşitlik', 'X kadar + sıfat', 'benim kadar büyük', 'كبير مثلي', 'وەک من گەورە'],
        ],
      },
      {
        type: 'text',
        title: '"‑den daha" — أداة المقارنة',
        body: b(
          'عند ذكر الطرف الثاني تأخذ الكلمة لاحقة الخروج ‑den/‑dan، ثم daha: "Ali benden daha uzun" أي علي أطول منّي. الترتيب ثابت: المقارَن به أولاً، ثم daha، ثم الصفة. يمكن حذف daha في الكلام السريع لكن لا تحذفها في البداية.',
          'کاتێک لایەنی دووەم دەهێنیت، وشەکە پاشگری ‑den/‑dan وەردەگرێت و پاشان daha: "Ali benden daha uzun" واتە عەلی لە من درێژترە. ڕیزبەندییەکە جێگیرە.',
        ),
      },
      {
        type: 'examples',
        title: 'Cümlede',
        items: [
          p('Bu ev o evden daha büyük.', 'BU EV o ev-DEN da-HA bü-YÜK', 'هذا البيت أكبر من ذلك البيت.', 'ئەم ماڵە لەو ماڵە گەورەترە.'),
          p('Erbil’de yazlar İstanbul’dan daha sıcak.', 'er-bil-DE yaz-LAR is-tan-bul-DAN da-HA sı-CAK', 'الصيف في أربيل أحرّ من إسطنبول.', 'هاوین لە هەولێر لە ئەستەنبوڵ گەرمترە.'),
          p('Sınıfın en çalışkan öğrencisi Leyla.', 'sı-nı-FIN EN ça-lış-KAN öö-ren-ci-Sİ ley-LA', 'ليلى أكثر طلاب الصف اجتهاداً.', 'لەیلا کۆششکارترین قوتابی پۆلەکەیە.'),
          p('Kardeşim benim kadar uzun.', 'kar-de-ŞİM be-NİM ka-DAR u-ZUN', 'أخي طويل مثلي.', 'برام وەک من درێژە.'),
          p('Bu kitap diğeri kadar ilginç değil.', 'BU ki-TAP di-ğe-Rİ ka-DAR il-GİNÇ de-ĞİL', 'هذا الكتاب ليس ممتعاً مثل الآخر.', 'ئەم کتێبە وەک ئەوی تر سەرنجڕاکێش نییە.'),
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: 'Zamirlerde genitif',
        body: b(
          'مع الضمائر تأخذ "kadar" و"gibi" صيغة الإضافة: benim kadar، senin gibi، onun kadar — وليس "ben kadar". أما مع الأسماء فتبقى مجرّدة: Ali kadar، ev gibi.',
          'لەگەڵ جێناوەکاندا "kadar" و "gibi" شێوەی ئیزافە وەردەگرن: benim kadar، senin gibi — نەک "ben kadar". بەڵام لەگەڵ ناوەکاندا ڕوتن: Ali kadar.',
        ),
      },
      {
        type: 'note',
        tone: 'tip',
        title: '"en" ve iyelik',
        body: b(
          'عند التفضيل داخل مجموعة، المجموعة تأخذ الإضافة والاسم يأخذ لاحقة الملكية: "sınıfın en iyi öğrencisi" أي أفضل طالب في الصف. حرفياً: "صفِّ الأفضلُ طالبُه".',
          'لە کاتی بەرزترین لەناو کۆمەڵێکدا، کۆمەڵەکە ئیزافە وەردەگرێت و ناوەکە پاشگری خاوەندارێتی: "sınıfın en iyi öğrencisi".',
        ),
      },
    ],
    exercises: [
      mcq(
        b('اختر الترجمة الصحيحة لـ "أخي أصغر منّي".', 'وەرگێڕانی ڕاست بۆ "برام لە من بچووکترە" هەڵبژێرە.'),
        ['Kardeşim ben daha küçük.', 'Kardeşim benden daha küçük.', 'Kardeşim benim kadar küçük.', 'Kardeşim en küçük ben.'],
        1,
        { turkishOptions: true, explain: b('الطرف الثاني يأخذ ‑den ثم daha.', 'لایەنی دووەم ‑den وەردەگرێت و پاشان daha.') },
      ),
      mcq(
        b('"وەک من درێژە / طويل مثلي" بالتركية:', '"وەک من درێژە" بە تورکی:'),
        ['benden uzun', 'benim kadar uzun', 'ben gibi uzun', 'en uzun ben'],
        1,
        { turkishOptions: true, explain: b('المساواة: X kadar، والضمير بالإضافة benim.', 'یەکسانی: X kadar، و جێناوەکە بە ئیزافە benim.') },
      ),
      fill('Bu çanta o çanta___ daha ucuz.', 'dan', 'هذه الحقيبة أرخص من تلك.', 'ئەم جانتایە لەو جانتایە هەرزانترە.', {
        options: ['dan', 'den', 'ta', 'da'],
        explain: b('çanta حركاتها غليظة، فاللاحقة ‑dan.', 'çanta بزوێنی ئەستوورە، بۆیە ‑dan.'),
      }),
      fill('Türkiye’nin ___ kalabalık şehri İstanbul.', 'en', 'أكثر مدن تركيا ازدحاماً إسطنبول.', 'قەرەباڵغترین شاری تورکیا ئەستەنبوڵە.', {
        options: ['en', 'daha', 'kadar', 'çok'],
      }),
      order(
        b('رتّب الجملة', 'ڕستەکە ڕێک بخە'),
        'Bu yol diğerinden daha kısa.',
        'هذا الطريق أقصر من الآخر.',
        'ئەم ڕێگایە لەوی تر کورتترە.',
        { pron: 'BU YOL di-ğe-rin-DEN da-HA kı-SA' },
      ),
      translate('ar-tr', 'ليلى أفضل طالبة في الصف.', [
        'Leyla sınıfın en iyi öğrencisi.',
        'Leyla sınıf en iyi öğrenci.',
        'Leyla sınıftan daha iyi öğrenci.',
        'Leyla sınıf kadar iyi öğrenci.',
      ], 0),
      speak('Bu şehir memleketimden daha büyük ama memleketim kadar sakin değil.',
        'BU şe-HİR mem-le-ke-tim-DEN da-HA bü-YÜK a-MA mem-le-ke-TİM ka-DAR sa-KİN de-ĞİL',
        'هذه المدينة أكبر من بلدتي لكنها ليست هادئة مثلها.',
        'ئەم شارە لە شارۆچکەکەم گەورەترە بەڵام وەک ئەو ئارام نییە.'),
    ],
  },

  {
    id: 'a2-postpositions',
    level: 'a2',
    kind: 'grammar',
    order: 10,
    minutes: 28,
    title: 'Edatlar: ile, için, gibi, göre',
    titleI18n: b('أدوات الربط اللاحقة', 'ئامرازە دواوەکان'),
    objective: b(
      'أن تستعمل الأدوات التي تأتي بعد الاسم، وأن تعرف أي حالة إعرابية يطلبها كلٌّ منها.',
      'ئەوەی ئەو ئامرازانە بەکاربهێنیت کە دوای ناو دێن، و بزانیت هەریەکەیان چ دۆخێک دەخوازێت.',
    ),
    prerequisites: ['a2-cases'],
    tags: ['postposition', 'case', 'core'],
    blocks: [
      {
        type: 'text',
        title: 'Arapçada önce, Türkçede sonra',
        body: b(
          'في العربية حروف الجر تسبق الاسم: "مع علي". في التركية تأتي بعده: "Ali ile". لهذا تُسمّى أدوات لاحقة. الصعوبة الحقيقية ليست الترتيب بل أن كل أداة تطلب حالة إعرابية معيّنة، وهذه قائمة قصيرة تستحق الحفظ مرّة واحدة.',
          'لە عەرەبیدا ئامرازەکان پێش ناو دێن: "مع علي". لە تورکیدا دوای ناو دێن: "Ali ile". کێشە ڕاستەقینەکە ڕیزبەندی نییە بەڵکو ئەوەیە کە هەر ئامرازێک دۆخێکی دیاریکراو دەخوازێت.',
        ),
      },
      {
        type: 'table',
        title: 'Hangi edat hangi hâli ister?',
        headers: ['Edat', 'İstediği hâl', 'Örnek', 'العربية', 'کوردی'],
        rows: [
          ['ile (‑le/‑la)', 'yalın / zamirde genitif', 'Ali ile, benimle', 'مع علي، معي', 'لەگەڵ عەلی، لەگەڵم'],
          ['için', 'yalın / zamirde genitif', 'senin için', 'من أجلك', 'بۆ تۆ'],
          ['gibi', 'yalın / zamirde genitif', 'kuş gibi', 'مثل الطائر', 'وەک باڵندە'],
          ['kadar', 'yalın / zamirde genitif', 'akşama kadar', 'حتى المساء', 'تا ئێوارە'],
          ['göre', 'yönelme (‑e/‑a)', 'bana göre', 'برأيي / بالنسبة لي', 'بە بۆچوونی من'],
          ['doğru', 'yönelme (‑e/‑a)', 'eve doğru', 'نحو البيت', 'بەرەو ماڵ'],
          ['karşı', 'yönelme (‑e/‑a)', 'sabaha karşı', 'قبيل الصباح', 'بەرەبەیان'],
          ['sonra', 'çıkma (‑den/‑dan)', 'dersten sonra', 'بعد الدرس', 'دوای وانە'],
          ['önce', 'çıkma (‑den/‑dan)', 'yemekten önce', 'قبل الطعام', 'پێش خواردن'],
          ['beri', 'çıkma (‑den/‑dan)', 'sabahtan beri', 'منذ الصباح', 'لە بەیانییەوە'],
        ],
      },
      {
        type: 'note',
        tone: 'rule',
        title: 'ile ikiye bölünür',
        body: b(
          'أداة "ile" لها معنيان: المصاحبة "مع" والوسيلة "بـ". "Ali ile geldim" = جئت مع علي. "Otobüs ile geldim" = جئت بالحافلة. وتُلصق غالباً فتصير ‑le/‑la: Ali’yle، otobüsle. بعد حرف علّة تدخل y: arabayla.',
          '"ile" دوو واتای هەیە: هاوڕێیەتی "لەگەڵ" و ئامراز "بە". "Ali ile geldim" = لەگەڵ عەلی هاتم. "Otobüs ile geldim" = بە پاس هاتم. زۆرجار دەلکێت و دەبێتە ‑le/‑la.',
        ),
      },
      {
        type: 'examples',
        title: 'Günlük cümleler',
        items: [
          p('Kardeşimle sinemaya gittik.', 'kar-de-şim-LE si-ne-ma-YA git-TİK', 'ذهبنا إلى السينما مع أخي.', 'لەگەڵ برام چووینە سینەما.'),
          p('Bu hediye senin için.', 'BU he-di-YE se-NİN i-ÇİN', 'هذه الهدية من أجلك.', 'ئەم دیاریە بۆ تۆیە.'),
          p('Bana göre bu fiyat çok yüksek.', 'ba-NA gö-RE BU fi-YAT ÇOK yük-SEK', 'برأيي هذا السعر مرتفع جداً.', 'بە بۆچوونی من ئەم نرخە زۆر بەرزە.'),
          p('Dersten sonra kütüphaneye gideceğim.', 'ders-TEN son-RA kü-tüp-ha-ne-YE gi-de-ce-ĞİM', 'سأذهب إلى المكتبة بعد الدرس.', 'دوای وانە دەچمە کتێبخانە.'),
          p('Sabahtan beri çalışıyorum.', 'sa-bah-TAN be-Rİ ça-lı-şı-YOR-um', 'أعمل منذ الصباح.', 'لە بەیانییەوە کار دەکەم.'),
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: 'En sık hata',
        body: b(
          'الخطأ الأكثر شيوعاً هو استعمال "için" مكان "‑e göre" للرأي: الصواب "bana göre" لا "benim için" حين تعني "برأيي". و"benim için" صحيحة حين تعني "من أجلي".',
          'هەڵەی هەرە باو بەکارهێنانی "için" لە جیاتی "‑e göre"یە بۆ بۆچوون: ڕاستەکە "bana göre"یە کاتێک مەبەستت "بە بۆچوونی من"ە.',
        ),
      },
    ],
    exercises: [
      mcq(
        b('"جئت بالحافلة" بالتركية:', '"بە پاس هاتم" بە تورکی:'),
        ['Otobüse geldim.', 'Otobüsle geldim.', 'Otobüsten geldim.', 'Otobüs için geldim.'],
        1,
        { turkishOptions: true, explain: b('ile للوسيلة، وتُلصق ‑le.', 'ile بۆ ئامراز، و ‑le دەلکێت.') },
      ),
      mcq(
        b('أي جملة تعني "برأيي"؟', 'کام ڕستە واتای "بە بۆچوونی من" دەدات؟'),
        ['benim için', 'bana göre', 'benden sonra', 'benimle'],
        1,
        { turkishOptions: true },
      ),
      fill('Yemek___ önce ellerini yıka.', 'ten', 'اغسل يديك قبل الطعام.', 'پێش خواردن دەستەکانت بشۆ.', {
        options: ['ten', 'tan', 'e', 'le'],
        explain: b('önce تطلب حالة الخروج ‑ten.', 'önce دۆخی ‑ten دەخوازێت.'),
      }),
      fill('Ev___ doğru yürüdük.', 'e', 'مشينا نحو البيت.', 'بەرەو ماڵ ڕۆیشتین.', {
        options: ['e', 'den', 'le', 'i'],
        explain: b('doğru تطلب حالة الاتجاه ‑e.', 'doğru دۆخی ئاراستە ‑e دەخوازێت.'),
      }),
      match(b('طابق الأداة بمعناها', 'ئامرازەکە بە واتاکەی ببەستەوە'), [
        { tr: 'ile', ar: 'مع / بـ', ku: 'لەگەڵ / بە' },
        { tr: 'için', ar: 'من أجل', ku: 'بۆ' },
        { tr: 'gibi', ar: 'مثل', ku: 'وەک' },
        { tr: 'beri', ar: 'منذ', ku: 'لەوەتەی' },
      ]),
      order(
        b('رتّب الجملة', 'ڕستەکە ڕێک بخە'),
        'Dersten sonra arkadaşımla buluştum.',
        'التقيت بصديقي بعد الدرس.',
        'دوای وانە لەگەڵ هاوڕێکەم یەکترمان بینی.',
        { pron: 'ders-TEN son-RA ar-ka-da-şım-LA bu-luş-TUM' },
      ),
      translate('ar-tr', 'هذه الهدية من أجلك.', [
        'Bu hediye senin için.',
        'Bu hediye sana göre.',
        'Bu hediye seninle.',
        'Bu hediye senden sonra.',
      ], 0),
      speak('Bana göre otobüsle gitmek taksiyle gitmekten daha mantıklı.',
        'ba-NA gö-RE o-to-büs-LE git-MEK tak-siy-LE git-mek-TEN da-HA man-tık-LI',
        'برأيي الذهاب بالحافلة أعقل من الذهاب بالتاكسي.',
        'بە بۆچوونی من بە پاس ڕۆیشتن لە بە تاکسی ڕۆیشتن لۆژیکیترە.'),
    ],
  },

  {
    id: 'b1-wants-wishes',
    level: 'b1',
    kind: 'grammar',
    order: 11,
    minutes: 28,
    title: 'İstemek, ‑mek istemek ve Keşke',
    titleI18n: b('التعبير عن الرغبة والتمنّي', 'دەربڕینی ویست و ئاواتەخوازی'),
    objective: b(
      'أن تقول ماذا تريد أن تفعل، وأن تعرض وتقترح، وأن تتمنّى أمراً لم يحدث.',
      'ئەوەی بڵێیت دەتەوێت چی بکەیت، پێشنیار بکەیت، و ئاواتی شتێک بخوازیت کە ڕووی نەداوە.',
    ),
    prerequisites: ['b1-conditional', 'a2-modals-basic'],
    tags: ['modality', 'wish', 'core'],
    blocks: [
      {
        type: 'text',
        title: 'İki fiil, tek cümle',
        body: b(
          'حين تريد فعلاً آخر، التركية تضع المصدر ثم istemek: "gitmek istiyorum" أي أريد أن أذهب. لاحظ أن الفاعل واحد ولا توجد "أن". أما إذا اختلف الفاعل فالبنية تتغيّر كلّياً وتحتاج ‑mesini: "gitmeni istiyorum" أي أريدك أن تذهب.',
          'کاتێک کردارێکی تر دەخوازیت، تورکی سەرچاوە دادەنێت و پاشان istemek: "gitmek istiyorum" واتە دەمەوێت بڕۆم. ئەگەر کردارەکان جیاواز بن پێکهاتەکە دەگۆڕێت و پێویستی بە ‑mesini دەبێت.',
        ),
      },
      {
        type: 'conjugation',
        title: 'gitmek istemek — şimdiki zaman',
        verb: 'gitmek istemek',
        rows: [
          { person: 'ben', tr: 'gitmek istiyorum', pron: 'git-MEK is-ti-YO-rum', ar: 'أريد أن أذهب', ku: 'دەمەوێت بڕۆم' },
          { person: 'sen', tr: 'gitmek istiyorsun', pron: 'git-MEK is-ti-yor-SUN', ar: 'تريد أن تذهب', ku: 'دەتەوێت بڕۆیت' },
          { person: 'o', tr: 'gitmek istiyor', pron: 'git-MEK is-ti-YOR', ar: 'يريد أن يذهب', ku: 'دەیەوێت بڕوات' },
          { person: 'biz', tr: 'gitmek istiyoruz', pron: 'git-MEK is-ti-yo-RUZ', ar: 'نريد أن نذهب', ku: 'دەمانەوێت بڕۆین' },
          { person: 'siz', tr: 'gitmek istiyorsunuz', pron: 'git-MEK is-ti-yor-su-NUZ', ar: 'تريدون أن تذهبوا', ku: 'دەتانەوێت بڕۆن' },
          { person: 'onlar', tr: 'gitmek istiyorlar', pron: 'git-MEK is-ti-yor-LAR', ar: 'يريدون أن يذهبوا', ku: 'دەیانەوێت بڕۆن' },
        ],
      },
      {
        type: 'table',
        title: 'Rica, teklif, dilek',
        headers: ['Yapı', 'Örnek', 'العربية', 'کوردی'],
        rows: [
          ['‑mek istemek', 'Bir şey sormak istiyorum.', 'أريد أن أسأل شيئاً.', 'دەمەوێت شتێک بپرسم.'],
          ['‑elim / ‑alım', 'Kahve içelim.', 'لنشرب قهوة.', 'با قاوە بخۆینەوە.'],
          ['‑eyim mi?', 'Pencereyi açayım mı?', 'هل أفتح النافذة؟', 'پەنجەرەکە بکەمەوە؟'],
          ['‑ir misin?', 'Kapıyı kapatır mısın?', 'هل تغلق الباب؟', 'دەرگاکە دادەخەیت؟'],
          ['keşke + ‑se', 'Keşke burada olsa.', 'ليته هنا.', 'خۆزگە لێرە بووایە.'],
          ['keşke + ‑seydi', 'Keşke gelseydi.', 'ليته جاء.', 'خۆزگە هاتبایە.'],
        ],
      },
      {
        type: 'examples',
        title: 'Konuşmada',
        items: [
          p('Bu akşam dışarıda yemek istiyorum.', 'BU ak-ŞAM dı-şa-rı-DA ye-MEK is-ti-YO-rum', 'أريد أن آكل في الخارج الليلة.', 'ئەمشەو دەمەوێت لە دەرەوە نان بخۆم.'),
          p('Senin de gelmeni istiyorum.', 'se-NİN DE gel-me-Nİ is-ti-YO-rum', 'أريدك أن تأتي أنت أيضاً.', 'دەمەوێت تۆش بێیت.'),
          p('Yarın erken çıkalım mı?', 'ya-RIN er-KEN çı-ka-LIM MI', 'هل نخرج باكراً غداً؟', 'سبەی زوو دەربچین؟'),
          p('Keşke daha önce söyleseydin.', 'keş-KE da-HA ön-CE söy-le-sey-DİN', 'ليتك قلت من قبل.', 'خۆزگە پێشتر گوتبات.'),
        ],
      },
      {
        type: 'note',
        tone: 'warn',
        title: 'İki özne, iki yapı',
        body: b(
          'إن كان الفاعل نفسه: مصدر + istemek ← "gelmek istiyorum". وإن اختلف: ‑me + لاحقة ملكية + ‑ni ← "gelmeni istiyorum" أي أريدك أن تأتي. الخلط بينهما يقلب معنى الجملة.',
          'ئەگەر کردارەکان هەمان کەس بن: سەرچاوە + istemek. ئەگەر جیاواز بن: ‑me + پاشگری خاوەندارێتی + ‑ni.',
        ),
      },
    ],
    exercises: [
      mcq(
        b('"أريد أن أتعلّم التركية" بالتركية:', '"دەمەوێت تورکی فێر بم" بە تورکی:'),
        ['Türkçe öğrenmek istiyorum.', 'Türkçe öğreniyorum istiyorum.', 'Türkçe öğrenmemi istiyorum.', 'Türkçe öğrenirim istiyorum.'],
        0,
        { turkishOptions: true },
      ),
      mcq(
        b('"أريدك أن تأتي" بالتركية:', '"دەمەوێت تۆ بێیت" بە تورکی:'),
        ['Gelmek istiyorum.', 'Gelmeni istiyorum.', 'Gelirsin istiyorum.', 'Geleceksin istiyorum.'],
        1,
        { turkishOptions: true, explain: b('فاعلان مختلفان ← ‑meni.', 'دوو کەسی جیاواز ← ‑meni.') },
      ),
      fill('Bir soru sor___ istiyorum.', 'mak', 'أريد أن أسأل سؤالاً.', 'دەمەوێت پرسیارێک بکەم.', {
        options: ['mak', 'mek', 'uyorum', 'arım'],
        explain: b('sormak حركاته غليظة فالمصدر ‑mak.', 'sormak بزوێنی ئەستوورە بۆیە ‑mak.'),
      }),
      fill('Keşke dün ara___.', 'saydın', 'ليتك اتصلت أمس.', 'خۆزگە دوێنێ پەیوەندیت کردبا.', {
        options: ['saydın', 'dın', 'yorsun', 'caksın'],
      }),
      order(
        b('رتّب الجملة', 'ڕستەکە ڕێک بخە'),
        'Bu akşam birlikte çalışalım mı?',
        'هل نذاكر معاً هذا المساء؟',
        'ئەمشەو پێکەوە بخوێنین؟',
        { pron: 'BU ak-ŞAM bir-lik-TE ça-lı-şa-LIM MI' },
      ),
      translate('ar-tr', 'هل أفتح النافذة؟', [
        'Pencereyi açayım mı?',
        'Pencereyi açmak istiyorum mu?',
        'Pencereyi açalım mı?',
        'Pencereyi açar mıyım?',
      ], 0),
      speak('Bu yaz Türkiye’ye gitmek ve orada bir ay kalmak istiyorum.',
        'BU YAZ tür-ki-YE-ye git-MEK ve o-ra-DA BİR AY kal-MAK is-ti-YO-rum',
        'أريد أن أذهب إلى تركيا هذا الصيف وأبقى هناك شهراً.',
        'ئەم هاوینە دەمەوێت بچمە تورکیا و مانگێک لەوێ بمێنمەوە.'),
    ],
  },

  {
    id: 'b1-time-clauses',
    level: 'b1',
    kind: 'grammar',
    order: 12,
    minutes: 30,
    title: 'Zaman Cümlecikleri: ‑dikten sonra, ‑meden önce, ‑ince, ‑ken',
    titleI18n: b('الجمل الزمنية', 'ڕستە کاتییەکان'),
    objective: b(
      'أن تربط حدثين في جملة واحدة: بعد أن، قبل أن، عندما، بينما.',
      'ئەوەی دوو ڕووداو لە یەک ڕستەدا ببەستیتەوە: دوای ئەوەی، پێش ئەوەی، کاتێک، لەکاتێکدا.',
    ),
    prerequisites: ['a2-past-simple', 'b1-aorist'],
    tags: ['clause', 'time', 'core'],
    blocks: [
      {
        type: 'text',
        title: 'Türkçe cümleyi bölmez, ekler',
        body: b(
          'العربية تربط بكلمات مستقلّة: "بعد أن أكلتُ". التركية تضع لاحقة على الفعل الأول وتحوّله إلى جملة فرعية: "yedikten sonra". الفعل المصرّف يبقى واحداً في آخر الجملة، وهذا هو الفرق الجوهري: جملة واحدة، فعل مصرّف واحد.',
          'عەرەبی بە وشەی سەربەخۆ دەبەستێتەوە. تورکی پاشگر دەخاتە سەر کرداری یەکەم و دەیکات بە ڕستەیەکی لاوەکی: "yedikten sonra". کرداری سەرەکی تەنها یەکە و لە کۆتاییدایە.',
        ),
      },
      {
        type: 'table',
        title: 'Dört bağlayıcı',
        headers: ['Yapı', 'Anlam', 'Örnek', 'العربية'],
        rows: [
          ['‑dikten sonra', 'bir iş bitince', 'Yemek yedikten sonra çıktık.', 'بعد أن أكلنا خرجنا.'],
          ['‑meden önce', 'bir işten önce', 'Gitmeden önce beni ara.', 'اتصل بي قبل أن تذهب.'],
          ['‑ince / ‑ınca', 'olduğu anda', 'Eve gelince haber ver.', 'أخبرني عندما تصل البيت.'],
          ['‑(y)ken', 'aynı anda devam eden', 'Çalışırken müzik dinlerim.', 'أستمع للموسيقى بينما أعمل.'],
          ['‑diği zaman', '‑ince ile aynı, daha resmî', 'Geldiği zaman konuşuruz.', 'نتحدّث عندما يأتي.'],
        ],
      },
      {
        type: 'note',
        tone: 'rule',
        title: 'Zaman eki sadece ana fiilde',
        body: b(
          'الجملة الفرعية لا تحمل زمناً: "gitmeden önce" تصلح للماضي والحاضر والمستقبل. الزمن يظهر في الفعل الأخير فقط: gitmeden önce aradım / ararım / arayacağım. هذا يوفّر عليك نصف التصريف.',
          'ڕستەی لاوەکی کات هەڵناگرێت: "gitmeden önce" بۆ ڕابردوو و ئێستا و داهاتوو دەگونجێت. کات تەنها لە کرداری کۆتاییدا دەردەکەوێت.',
        ),
      },
      {
        type: 'examples',
        title: 'Günlük hayattan',
        items: [
          p('Dersten çıktıktan sonra markete uğradım.', 'ders-TEN çık-tık-TAN son-RA mar-ke-TE uğ-ra-DIM', 'مررت على السوق بعد أن خرجت من الدرس.', 'دوای ئەوەی لە وانە دەرچووم سەردانی بازاڕم کرد.'),
          p('Yatmadan önce telefonu bırak.', 'yat-ma-DAN ön-CE te-le-fo-NU bı-RAK', 'اترك الهاتف قبل أن تنام.', 'پێش ئەوەی بخەویت تەلەفۆنەکە دابنێ.'),
          p('Otobüs gelince haber veririm.', 'o-to-BÜS ge-lin-CE ha-BER ve-ri-RİM', 'سأخبرك عندما تأتي الحافلة.', 'کاتێک پاسەکە هات پێت دەڵێم.'),
          p('Küçükken burada oturuyorduk.', 'kü-çük-KEN bu-ra-DA o-tu-ru-yor-DUK', 'كنّا نسكن هنا عندما كنت صغيراً.', 'کاتێک بچووک بووم لێرە دەژیاین.'),
        ],
      },
      {
        type: 'note',
        tone: 'tip',
        title: '‑ken kısayolu',
        body: b(
          'لاحقة ‑ken تُضاف مباشرة إلى الاسم أو الصفة أيضاً: öğrenciyken (حين كنت طالباً)، küçükken (حين كنت صغيراً)، yoldayken (وأنا في الطريق). هذه من أسرع الطرق لتبدو طبيعياً.',
          'پاشگری ‑ken ڕاستەوخۆ دەخرێتە سەر ناو و ئاوەڵناویش: öğrenciyken، küçükken، yoldayken.',
        ),
      },
    ],
    exercises: [
      mcq(
        b('"قبل أن أخرج شربت الشاي" بالتركية:', '"پێش ئەوەی دەربچم چام خواردەوە" بە تورکی:'),
        ['Çıktıktan sonra çay içtim.', 'Çıkmadan önce çay içtim.', 'Çıkınca çay içtim.', 'Çıkarken çay içtim.'],
        1,
        { turkishOptions: true },
      ),
      mcq(
        b('أي جملة تعني "بينما كنت أعمل"؟', 'کام ڕستە واتای "لە کاتێکدا کارم دەکرد" دەدات؟'),
        ['çalıştıktan sonra', 'çalışmadan önce', 'çalışırken', 'çalışınca'],
        2,
        { turkishOptions: true },
      ),
      fill('Eve gel___ bana mesaj at.', 'ince', 'أرسل لي رسالة عندما تصل البيت.', 'کاتێک گەیشتیتە ماڵ نامەم بۆ بنێرە.', {
        options: ['ince', 'meden', 'dikten', 'irken'],
      }),
      fill('Yemek ye___ sonra biraz yürüdük.', 'dikten', 'مشينا قليلاً بعد أن أكلنا.', 'دوای نانخواردن کەمێک ڕۆیشتین.', {
        options: ['dikten', 'meden', 'ince', 'erken'],
      }),
      match(b('طابق البنية بمعناها', 'پێکهاتەکە بە واتاکەی ببەستەوە'), [
        { tr: '‑dikten sonra', ar: 'بعد أن', ku: 'دوای ئەوەی' },
        { tr: '‑meden önce', ar: 'قبل أن', ku: 'پێش ئەوەی' },
        { tr: '‑ince', ar: 'عندما', ku: 'کاتێک' },
        { tr: '‑ken', ar: 'بينما', ku: 'لەکاتێکدا' },
      ]),
      order(
        b('رتّب الجملة', 'ڕستەکە ڕێک بخە'),
        'Yatmadan önce kitap okurum.',
        'أقرأ كتاباً قبل أن أنام.',
        'پێش خەوتن کتێب دەخوێنمەوە.',
        { pron: 'yat-ma-DAN ön-CE ki-TAP o-ku-RUM' },
      ),
      translate('ar-tr', 'كنّا نسكن في دهوك عندما كنت صغيراً.', [
        'Küçükken Duhok’ta oturuyorduk.',
        'Küçük olunca Duhok’ta oturuyorduk.',
        'Küçükten sonra Duhok’ta oturduk.',
        'Küçük olmadan önce Duhok’ta oturduk.',
      ], 0),
      speak('İşten çıktıktan sonra spor yapıyorum, ama yatmadan önce kahve içmiyorum.',
        'iş-TEN çık-tık-TAN son-RA SPOR ya-pı-YO-rum a-MA yat-ma-DAN ön-CE kah-VE iç-mi-YO-rum',
        'أمارس الرياضة بعد الخروج من العمل، لكنني لا أشرب القهوة قبل النوم.',
        'دوای ئەوەی لە کار دەردەچم وەرزش دەکەم، بەڵام پێش خەوتن قاوە ناخۆمەوە.'),
    ],
  },

  {
    id: 'a2-conversation-pazarlik',
    level: 'a2',
    kind: 'conversation',
    order: 11,
    minutes: 24,
    title: 'Pazarda Pazarlık',
    titleI18n: b('المساومة في السوق', 'بازاڕکردن لە بازاڕ'),
    objective: b(
      'أن تسأل عن السعر وتساوم بأدب وتشتري، مستعملاً المقارنة والأدوات اللاحقة.',
      'ئەوەی پرسیاری نرخ بکەیت، بە ڕێزەوە بازاڕ بکەیت و بکڕیت، بە بەکارهێنانی بەراورد و ئامرازە دواوەکان.',
    ),
    prerequisites: ['a2-comparison', 'a2-postpositions'],
    tags: ['conversation', 'shopping', 'numbers'],
    blocks: [
      {
        type: 'text',
        title: 'Pazarlık bir görgü kuralıdır',
        body: b(
          'في أسواق تركيا المساومة متوقَّعة في البسطات وغير مقبولة في المتاجر الكبيرة. القاعدة الاجتماعية: ابدأ بالسلام، اسأل عن السعر، اطلب تخفيضاً بصيغة سؤال لا أمر، واشترِ أو اشكر واذهب. الرفض بابتسامة ليس إهانة.',
          'لە بازاڕەکانی تورکیا بازاڕکردن لە دوکانە بچووکەکاندا چاوەڕوانکراوە بەڵام لە فرۆشگا گەورەکاندا نا. یاسا کۆمەڵایەتییەکە: بە سڵاو دەست پێبکە، نرخ بپرسە، بە شێوەی پرسیار داوای دابەزین بکە.',
        ),
      },
      {
        type: 'dialogue',
        title: 'Pazarda',
        lines: [
          { speaker: 'Müşteri', tr: 'Merhaba, bu domatesler kaça?', pron: 'mer-ha-BA BU do-ma-tes-LER ka-ÇA', ar: 'مرحباً، بكم هذه الطماطم؟', ku: 'سڵاو، ئەم تەماتانە بە چەندن؟' },
          { speaker: 'Satıcı', tr: 'Kilosu kırk lira, abi. Çok taze.', pron: 'ki-lo-SU kırk li-RA a-Bİ ÇOK ta-ZE', ar: 'الكيلو بأربعين ليرة يا أخي. طازجة جداً.', ku: 'کیلۆکەی چل لیرەیە برام. زۆر تازەیە.' },
          { speaker: 'Müşteri', tr: 'Yandaki tezgâhta otuz beşti. Biraz indirim yapar mısınız?', pron: 'yan-da-Kİ tez-gâh-TA o-TUZ beş-Tİ bi-RAZ in-di-RİM ya-PAR mı-sı-NIZ', ar: 'كانت بخمسة وثلاثين في البسطة المجاورة. هل تخفّض قليلاً؟', ku: 'لە دوکانی تەنیشت سی و پێنج بوو. کەمێک دایدەبەزێنیت؟' },
          { speaker: 'Satıcı', tr: 'İki kilo alırsan otuz sekiz olsun.', pron: 'i-Kİ ki-LO a-lır-SAN o-TUZ se-KİZ ol-SUN', ar: 'إن أخذت كيلوين فلتكن بثمانية وثلاثين.', ku: 'ئەگەر دوو کیلۆ وەربگریت با سی و هەشت بێت.' },
          { speaker: 'Müşteri', tr: 'Tamam, iki kilo alayım. Bir de yarım kilo biber.', pron: 'ta-MAM i-Kİ ki-LO a-la-YIM BİR DE ya-RIM ki-LO bi-BER', ar: 'حسناً، سآخذ كيلوين. ونصف كيلو فلفل أيضاً.', ku: 'باشە، دوو کیلۆ وەردەگرم. نیو کیلۆ بیبەریش.' },
          { speaker: 'Satıcı', tr: 'Hepsi seksen beş lira. Afiyet olsun!', pron: 'hep-Sİ sek-SEN BEŞ li-RA a-fi-YET ol-SUN', ar: 'المجموع خمسة وثمانون ليرة. بالهناء والشفاء!', ku: 'هەمووی هەشتا و پێنج لیرەیە. نۆشی گیان!' },
        ],
      },
      {
        type: 'table',
        title: 'Pazarlık kalıpları',
        headers: ['Türkçe', 'Okunuş', 'العربية', 'کوردی'],
        rows: [
          ['Bu kaça?', 'BU ka-ÇA', 'بكم هذا؟', 'ئەمە بە چەندە؟'],
          ['Kilosu ne kadar?', 'ki-lo-SU NE ka-DAR', 'كم سعر الكيلو؟', 'کیلۆکەی چەندە؟'],
          ['Biraz indirim yapar mısınız?', 'bi-RAZ in-di-RİM ya-PAR mı-sı-NIZ', 'هل تخفّض قليلاً؟', 'کەمێک دایدەبەزێنیت؟'],
          ['Daha ucuzu var mı?', 'da-HA u-cu-ZU VAR MI', 'هل يوجد أرخص؟', 'هەرزانتری هەیە؟'],
          ['Son fiyat ne?', 'SON fi-YAT NE', 'ما آخر سعر؟', 'دوا نرخ چەندە؟'],
          ['Düşüneyim, teşekkürler.', 'dü-şü-ne-YİM te-şek-kür-LER', 'سأفكّر، شكراً.', 'بیری لێدەکەمەوە، سوپاس.'],
        ],
      },
      {
        type: 'note',
        tone: 'tip',
        title: 'Kibarlık kısayolu',
        body: b(
          'صيغة "yapar mısınız?" أدبّ بكثير من "indirim yap". القاعدة العامة في التركية: كلّما طال السؤال زاد أدبه. و"abi / abla" للبائع أو البائعة تكسر الجمود فوراً.',
          'شێوەی "yapar mısınız?" زۆر بە ڕێزترە لە "indirim yap". یاسای گشتی: هەرچەندە پرسیارەکە درێژتر بێت بە ڕێزترە.',
        ),
      },
    ],
    exercises: [
      mcq(
        b('أيّ صيغة أكثر أدباً؟', 'کام شێوە بە ڕێزترە؟'),
        ['İndirim yap.', 'İndirim yapar mısınız?', 'İndirim istiyorum.', 'İndirim olsun.'],
        1,
        { turkishOptions: true },
      ),
      mcq(
        b('"كم سعر الكيلو؟" بالتركية:', '"کیلۆکەی چەندە؟" بە تورکی:'),
        ['Kilo kaç?', 'Kilosu ne kadar?', 'Ne kadar kilo?', 'Kilodan kaça?'],
        1,
        { turkishOptions: true },
      ),
      fill('Yandaki tezgâh___ daha ucuzdu.', 'ta', 'كان أرخص في البسطة المجاورة.', 'لە دوکانی تەنیشت هەرزانتر بوو.', {
        options: ['ta', 'da', 'tan', 'dan'],
        explain: b('tezgâh ينتهي بحرف مهموس h فاللاحقة ‑ta.', 'tezgâh بە h کۆتایی دێت بۆیە ‑ta.'),
      }),
      order(
        b('رتّب الجملة', 'ڕستەکە ڕێک بخە'),
        'İki kilo alırsam indirim yapar mısınız?',
        'إن أخذت كيلوين هل تخفّض؟',
        'ئەگەر دوو کیلۆ وەربگرم دایدەبەزێنیت؟',
        { pron: 'i-Kİ ki-LO a-lır-SAM in-di-RİM ya-PAR mı-sı-NIZ' },
      ),
      translate('ar-tr', 'هل يوجد أرخص من هذا؟', [
        'Bundan daha ucuzu var mı?',
        'Bu kadar ucuz var mı?',
        'Daha ucuz bundan var mı?',
        'Ucuz bundan var mı?',
      ], 0),
      speak('Merhaba abi, bu domatesler kaça? Biraz indirim yapar mısınız?',
        'mer-ha-BA a-Bİ BU do-ma-tes-LER ka-ÇA bi-RAZ in-di-RİM ya-PAR mı-sı-NIZ',
        'مرحباً يا أخي، بكم هذه الطماطم؟ هل تخفّض قليلاً؟',
        'سڵاو برام، ئەم تەماتانە بە چەندن؟ کەمێک دایدەبەزێنیت؟'),
    ],
  },
];
