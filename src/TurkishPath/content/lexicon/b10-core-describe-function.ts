import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 10 — core adjectives the sweep found missing (`canlı` /
 * `ölü`, `yuvarlak`, `ayrı`, `tanıdık`), and the function words every
 * learner meets in the first months: the postpositions `sayesinde`,
 * `yüzünden`, `yerine`, `dışında`, `karşın`, the adverbs `yakında`,
 * `tek başına`, `kendi kendine`, and `bir şey` / `her şey` / `hiçbir şey`.
 *
 * The postpositions carry a possessive or case ending historically, but the
 * dictionary lists each as a word in its own right, and the existing
 * vocabulary already teaches `hakkında` and `boyunca` the same way.
 */

const DESCRIBE: VocabItem[] = [
  ...pack('adjectives', 'a2', 'adjective', [
    {
      ...w('yuvarlak', 'yu-var-LAK', 'مستدير', 'خڕ',
        ['Yuvarlak bir masa aldık.', 'yu-var-LAK BİR ma-SA al-DIK', 'اشترينا طاولة مستديرة.', 'مێزێکی خڕمان کڕی.']),
      note: b('ويُقال للأعداد: «yuvarlak hesap» بالتقريب.', '«yuvarlak hesap» = بە نزیکەیی.'),
    },
    {
      ...w('ayrı', 'ay-RI', 'منفصل', 'جیا',
        ['Kardeşimle ayrı odalarda yatıyoruz.', 'kar-de-şim-LE ay-RI o-da-lar-DA ya-tı-YO-ruz', 'أنام أنا وأخي في غرفتين منفصلتين.', 'من و براکەم لە دوو ژووری جیادا دەخەوین.']),
      note: b('«ayrı ayrı» كلٌّ على حدة.', '«ayrı ayrı» = هەر یەکە بە جیا.'),
    },
  ]),
  ...pack('adjectives', 'b1', 'adjective', [
    {
      ...w('canlı', 'can-LI', 'حيّ؛ حيويّ', 'زیندوو',
        ['Mars’ta canlı var mı?', 'MARS-ta can-LI VAR mı', 'هل توجد كائنات حيّة على المريخ؟', 'ئایا لەسەر مەریخ زیندەوەر هەیە؟']),
      opposite: ['ölü'],
      note: b('يأتي اسماً «كائن حيّ» وصفةً «حيويّ»: «canlı renkler» ألوان زاهية، «canlı yayın» بثّ مباشر.', '«canlı renkler» = ڕەنگی گەش؛ «canlı yayın» = پەخشی ڕاستەوخۆ.'),
    },
    {
      ...w('ölü', 'ö-LÜ', 'ميّت', 'مردوو',
        ['Sahilde ölü bir yunus bulundu.', 'sa-hil-DE ö-LÜ BİR yu-NUS bu-lun-DU', 'عُثر على دلفين ميّت على الشاطئ.', 'دۆلفینێکی مردوو لە کەنارەکە دۆزرایەوە.']),
      opposite: ['canlı'],
    },
    w('kuvvetli', 'kuv-vet-Lİ', 'قويّ', 'بەهێز',
      ['Kuvvetli bir deprem şehri salladı.', 'kuv-vet-Lİ BİR dep-REM şeh-Rİ sal-la-DI', 'هزّ زلزال قويّ المدينة.', 'بوومەلەرزەیەکی بەهێز شارەکەی هەژاند.']),
    w('güçsüz', 'güç-SÜZ', 'ضعيف، عاجز', 'بێهێز',
      ['Hastalıktan sonra kendimi çok güçsüz hissediyorum.', 'has-ta-lık-TAN SON-ra ken-di-Mİ ÇOK güç-SÜZ his-se-di-YO-rum', 'أشعر بضعف شديد بعد المرض.', 'دوای نەخۆشییەکە هەست بە بێهێزییەکی زۆر دەکەم.']),
    {
      ...w('yerli', 'yer-Lİ', 'محلّي', 'ناوخۆیی',
        ['Yerli malı almaya çalışıyoruz.', 'yer-Lİ ma-LI al-ma-YA ça-lı-şı-YO-ruz', 'نحاول شراء المنتجات المحلّية.', 'هەوڵ دەدەین کاڵای ناوخۆیی بکڕین.']),
      opposite: ['yabancı'],
      note: b('يأتي اسماً: «yerliler» السكّان المحلّيون.', '«yerliler» = دانیشتووانی خۆجێیی.'),
    },
    {
      ...w('tanıdık', 'ta-nı-DIK', 'مألوف؛ أحد المعارف', 'ناسراو؛ ناسیاو',
        ['Bu yüz bana çok tanıdık geliyor.', 'BU YÜZ ba-NA ÇOK ta-nı-DIK ge-li-YOR', 'يبدو لي هذا الوجه مألوفاً جداً.', 'ئەم ڕووخسارە زۆر ناسراو دێتە بەرچاوم.']),
      note: b('يأتي اسماً «أحد المعارف»: «bir tanıdığım» أحد معارفي.', 'وەک ناو: ناسیاو — «bir tanıdığım».'),
    },
    w('şaşırtıcı', 'şa-şır-tı-CI', 'مدهش، مفاجئ', 'سەرسوڕهێنەر',
      ['Sonuçlar gerçekten şaşırtıcıydı.', 'so-nuç-LAR ger-ÇEK-ten şa-şır-tı-CIY-dı', 'كانت النتائج مدهشة حقاً.', 'ئەنجامەکان بەڕاستی سەرسوڕهێنەر بوون.']),
  ]),
  ...pack('health', 'b1', 'adjective', [
    {
      ...w('sağlıksız', 'sağ-lık-SIZ', 'غير صحّي', 'ناتەندروست',
        ['Hazır yemekler genellikle sağlıksızdır.', 'ha-ZIR ye-mek-LER ge-NEL-lik-le sağ-lık-SIZ-dır', 'الوجبات الجاهزة غير صحّية غالباً.', 'خواردنی ئامادە زۆرجار ناتەندروستە.']),
      opposite: ['sağlıklı'],
    },
    {
      ...w('sağır', 'sa-ĞIR', 'أصمّ', 'کەڕ',
        ['Dedem bir kulağı sağır olduğu için yüksek sesle konuşur.', 'de-DEM BİR ku-la-ĞI sa-ĞIR ol-du-ğu i-ÇİN yük-SEK ses-LE ko-nu-ŞUR', 'يتكلّم جدّي بصوت عالٍ لأن إحدى أذنيه صمّاء.', 'باپیرم چونکە گوێیەکی کەڕە بە دەنگی بەرز قسە دەکات.']),
      note: b('في اللغة الرسمية يُفضَّل «işitme engelli» ذو إعاقة سمعية.', 'بە فەرمی «işitme engelli» باشترە.'),
    },
  ]),
];

const FUNCTION: VocabItem[] = [
  ...pack('function', 'a2', 'adverb', [
    {
      ...w('yakında', 'ya-KIN-da', 'قريباً', 'بەم زووانە',
        ['Yakında görüşürüz.', 'ya-KIN-da gö-rü-şü-RÜZ', 'نلتقي قريباً.', 'بەم زووانە یەکتر دەبینینەوە.']),
      note: b('ظرف بمعنى «قريباً»؛ ويأتي أيضاً بمعنى «في مكان قريب»: «yakında bir eczane var».', 'بە واتای «بەم زووانە»؛ هەروەها «لە نزیکەوە».'),
    },
    {
      ...w('tek başına', 'TEK ba-şı-na', 'وحده، بمفرده', 'بە تەنها',
        ['Bu işi tek başına yapamazsın.', 'BU i-Şİ TEK ba-şı-na ya-PA-maz-sın', 'لا تستطيع القيام بهذا العمل وحدك.', 'ناتوانیت ئەم کارە بە تەنها بکەیت.']),
      note: b('يتغيّر مع الضمير: «tek başıma» وحدي، «tek başımıza» وحدنا.', '«tek başıma» = بە تەنها خۆم.'),
    },
  ]),
  ...pack('function', 'b1', 'adverb', [
    {
      ...w('kendi kendine', 'ken-Dİ ken-di-ne', 'بنفسه؛ من تلقاء نفسه', 'خۆی بە خۆی',
        ['Çocuk odasında kendi kendine oynuyor.', 'ço-CUK o-da-sın-DA ken-Dİ ken-di-ne oy-nu-YOR', 'يلعب الطفل في غرفته وحده.', 'منداڵەکە لە ژوورەکەیدا خۆی بە خۆی یاری دەکات.']),
      note: b('معنيان: «وحده بلا مساعدة»، و«من تلقاء نفسه»: «kapı kendi kendine açıldı».', '«kapı kendi kendine açıldı» = دەرگاکە خۆی کرایەوە.'),
    },
  ]),
  ...pack('function', 'a2', 'preposition', [
    {
      ...w('yerine', 'ye-ri-NE', 'بدلاً من', 'لە جیاتی',
        ['Kahve yerine çay içelim.', 'kah-VE ye-ri-NE ÇAY i-çe-LİM', 'لنشرب الشاي بدلاً من القهوة.', 'لە جیاتی قاوە با چا بخۆینەوە.']),
      note: b('يتغيّر مع الضمير: «benim yerime» بدلاً مني؛ ومع الفعل: «ders çalışmak yerine» بدلاً من الدراسة.', '«benim yerime» = لە جیاتی من.'),
    },
  ]),
  ...pack('function', 'b1', 'preposition', [
    {
      ...w('sayesinde', 'sa-ye-sin-DE', 'بفضل', 'بەهۆی (ئەرێنی)',
        ['Öğretmenim sayesinde sınavı geçtim.', 'öğ-ret-me-NİM sa-ye-sin-DE sı-na-VI geç-TİM', 'نجحت في الامتحان بفضل معلّمي.', 'بەهۆی مامۆستاکەمەوە لە تاقیکردنەوەکە دەرچووم.']),
      note: b('للسبب الإيجابي، ويتغيّر مع الضمير: «senin sayende» بفضلك.', 'بۆ هۆی ئەرێنی؛ «senin sayende» = بە هۆی تۆوە.'),
    },
    {
      ...w('yüzünden', 'yü-zün-DEN', 'بسبب (سلبي)', 'بەهۆی (نەرێنی)',
        ['Kar yüzünden okullar tatil edildi.', 'KAR yü-zün-DEN o-kul-LAR ta-TİL e-dil-Dİ', 'عُطّلت المدارس بسبب الثلج.', 'بەهۆی بەفرەوە قوتابخانەکان پشوو دران.']),
      note: b('للسبب السلبي، عكس «sayesinde»: «trafik yüzünden geç kaldım» تأخّرت بسبب الزحام.', 'بۆ هۆی نەرێنی، پێچەوانەی «sayesinde».'),
    },
    {
      ...w('dışında', 'dı-şın-DA', 'ما عدا؛ خارج', 'جگە لە؛ دەرەوەی',
        ['Pazar dışında her gün çalışıyorum.', 'pa-ZAR dı-şın-DA HER GÜN ça-lı-şı-YO-rum', 'أعمل كل يوم ما عدا الأحد.', 'جگە لە یەکشەممە هەموو ڕۆژێک کار دەکەم.']),
      note: b('معنيان: «ما عدا» كما هنا، و«خارج»: «şehir dışında» خارج المدينة.', 'دوو واتا: «جگە لە» و «دەرەوەی».'),
    },
  ]),
  ...pack('function', 'b2', 'preposition', [
    {
      ...w('karşın', 'kar-ŞIN', 'رغم', 'سەرەڕای',
        ['Yorgun olmasına karşın işe gitti.', 'yor-GUN ol-ma-sı-NA kar-ŞIN i-ŞE git-Tİ', 'ذهب إلى العمل رغم تعبه.', 'سەرەڕای ماندوویی چووە سەر کار.']),
      note: b('مرادف «rağmen» وأرسمى منه.', 'هاوواتای «rağmen»ە و فەرمیترە.'),
    },
  ]),
  ...pack('function', 'a1', 'pronoun', [
    {
      ...w('bir şey', 'BİR şey', 'شيء', 'شتێک',
        ['Sana bir şey sorabilir miyim?', 'sa-NA BİR ŞEY so-ra-bi-LİR mi-yim', 'هل يمكنني أن أسألك عن شيء؟', 'دەتوانم شتێکت لێ بپرسم؟']),
      note: b('يُكتب منفصلاً «bir şey»، وفي النفي «bir şey yok» لا شيء.', 'بە جیا دەنووسرێت: «bir şey».'),
    },
    {
      ...w('her şey', 'HER şey', 'كل شيء', 'هەموو شتێک',
        ['Her şey yolunda mı?', 'HER şey yo-lun-DA mı', 'هل كل شيء على ما يرام؟', 'هەموو شتێک باشە؟']),
      opposite: ['hiçbir şey'],
      note: b('يُكتب منفصلاً «her şey» لا «herşey».', 'بە جیا دەنووسرێت.'),
    },
  ]),
  ...pack('function', 'a2', 'pronoun', [
    {
      ...w('hiçbir şey', 'HİÇ-bir şey', 'لا شيء', 'هیچ شتێک',
        ['Sabahtan beri hiçbir şey yemedim.', 'sa-bah-TAN be-Rİ HİÇ-bir şey YE-me-dim', 'لم آكل شيئاً منذ الصباح.', 'لە بەیانییەوە هیچم نەخواردووە.']),
      opposite: ['her şey'],
      note: b('يأتي مع فعل منفي: «hiçbir şey bilmiyorum» لا أعرف شيئاً.', 'لەگەڵ کاری نەرێنی دێت.'),
    },
  ]),
];

export const LEX_B10_CORE_DESCRIBE_FUNCTION: VocabItem[] = [...DESCRIBE, ...FUNCTION];
