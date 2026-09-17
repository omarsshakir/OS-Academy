import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 09 — watching and reading (`fragman`, `dublaj`, `sezon`,
 * `reklam arası`, `yayınevi`, `okur`) and the furniture and parts of a
 * Turkish flat beyond the first-lesson rooms (`komodin`, `abajur`, `şilte`,
 * `antre`, `çatı katı`).
 */

const MEDIA: VocabItem[] = [
  ...pack('arts', 'a2', 'noun', [
    {
      ...w('galeri', 'ga-le-Rİ', 'معرض فنّي، رواق', 'گەلەری',
        ['Galeride genç ressamların eserleri sergileniyor.', 'ga-le-ri-DE GENÇ res-sam-la-RIN e-ser-le-Rİ ser-gi-le-ni-YOR', 'تُعرض في الرواق أعمال رسّامين شباب.', 'لە گەلەرییەکەدا بەرهەمی وێنەکێشە گەنجەکان نمایش دەکرێن.']),
      note: b('يُقال أيضاً لمعرض السيارات: «oto galeri».', '«oto galeri» = پیشانگای ئۆتۆمبێل.'),
    },
  ]),
  ...pack('arts', 'b1', 'noun', [
    w('başrol', 'baş-ROL', 'دور البطولة', 'ڕۆڵی سەرەکی',
      ['Filmde başrolü genç bir oyuncu oynuyor.', 'film-DE baş-ro-LÜ GENÇ BİR o-yun-CU oy-nu-YOR', 'يؤدّي دور البطولة في الفيلم ممثّل شاب.', 'لە فیلمەکەدا ئەکتەرێکی گەنج ڕۆڵی سەرەکی دەبینێت.']),
    {
      ...w('öykü', 'öy-KÜ', 'قصّة قصيرة', 'چیرۆک',
        ['Bu kitapta on iki kısa öykü var.', 'BU ki-tap-TA ON i-Kİ kı-SA öy-KÜ VAR', 'في هذا الكتاب اثنتا عشرة قصّة قصيرة.', 'لەم کتێبەدا دوازدە چیرۆکی کورت هەیە.']),
      note: b('القصّة القصيرة غالباً، ومرادفها الأقدم «hikâye».', 'هاوواتای «hikâye».'),
    },
    w('çeviri', 'çe-vi-Rİ', 'ترجمة', 'وەرگێڕان',
      ['Bu çeviri aslından daha güzel olmuş.', 'BU çe-vi-Rİ as-lın-DAN da-HA gü-ZEL ol-MUŞ', 'جاءت هذه الترجمة أجمل من الأصل.', 'ئەم وەرگێڕانە لە دەقە ڕەسەنەکە جوانتر بووە.']),
    {
      ...w('okur', 'o-KUR', 'قارئ', 'خوێنەر',
        ['Gazete okurlarından çok mektup aldı.', 'ga-ze-TE o-kur-la-rın-DAN ÇOK mek-TUP al-DI', 'تلقّت الصحيفة رسائل كثيرة من قرّائها.', 'ڕۆژنامەکە نامەی زۆری لە خوێنەرانی وەرگرت.']),
      note: b('يشبه لفظاً «okur» بمعنى «يقرأ»: «her gün gazete okur»، والسياق يفرّق بينهما.', 'هاوشێوەی «okur» = دەخوێنێتەوە؛ ڕستەکە جیایان دەکاتەوە.'),
    },
  ]),
  ...pack('arts', 'b2', 'noun', [
    w('eleştirmen', 'e-leş-tir-MEN', 'ناقد', 'ڕەخنەگر',
      ['Eleştirmenler romanı çok beğendi.', 'e-leş-tir-men-LER ro-ma-NI ÇOK be-ğen-Dİ', 'أعجب النقّاد بالرواية كثيراً.', 'ڕەخنەگران زۆر حەزیان لە ڕۆمانەکە کرد.']),
  ]),
  ...pack('media', 'a2', 'noun', [
    {
      ...w('sezon', 'se-ZON', 'موسم', 'وەرز',
        ['Dizinin yeni sezonu eylülde başlıyor.', 'di-zi-NİN ye-Nİ se-zo-NU ey-lül-DE baş-lı-YOR', 'يبدأ الموسم الجديد من المسلسل في أيلول.', 'وەرزی نوێی زنجیرەکە لە ئەیلوولدا دەست پێدەکات.']),
      note: b('يُقال للسياحة والرياضة أيضاً: «turizm sezonu» الموسم السياحي.', '«turizm sezonu» = وەرزی گەشتیاری.'),
    },
  ]),
  ...pack('media', 'b1', 'noun', [
    w('fragman', 'frag-MAN', 'إعلان تشويقي للفيلم', 'تریلەر',
      ['Yeni filmin fragmanı çok heyecanlı.', 'ye-Nİ fil-MİN frag-ma-NI ÇOK he-ye-can-LI', 'الإعلان التشويقي للفيلم الجديد مثير جداً.', 'تریلەری فیلمە نوێیەکە زۆر سەرنجڕاکێشە.']),
    {
      ...w('dublaj', 'dub-LAJ', 'دبلجة', 'دۆبلاژ',
        ['Çizgi filmleri dublajlı izliyoruz.', 'çiz-Gİ film-le-Rİ dub-laj-LI iz-li-YO-ruz', 'نشاهد الرسوم المتحرّكة مدبلجة.', 'فیلمی کارتۆن بە دۆبلاژ سەیر دەکەین.']),
      note: b('وعكسها «altyazılı» مترجم بالحروف على الشاشة.', 'پێچەوانەکەی «altyazılı».'),
    },
    w('reklam arası', 'rek-LAM a-ra-sı', 'فاصل إعلاني', 'پشووی ڕیکلام',
      ['Reklam arasında mutfağa gidip çay koydum.', 'rek-LAM a-ra-sın-DA mut-fa-ĞA gi-DİP ÇAY koy-DUM', 'ذهبت إلى المطبخ في الفاصل الإعلاني ووضعت الشاي.', 'لە پشووی ڕیکلامەکەدا چوومە چێشتخانە و چام دانا.']),
    w('yayınevi', 'ya-YIN-e-vi', 'دار نشر', 'دەزگای چاپ و بڵاوکردنەوە',
      ['İlk romanını küçük bir yayınevi bastı.', 'İLK ro-ma-nı-NI kü-ÇÜK BİR ya-YIN-e-vi bas-TI', 'نشرت دار نشر صغيرة روايته الأولى.', 'دەزگایەکی بچووکی چاپ یەکەم ڕۆمانەکەی چاپ کرد.']),
  ]),
  ...pack('literary', 'b2', 'noun', [
    w('kafiye', 'ka-fi-YE', 'قافية', 'سەروا',
      ['Bu şiirde her dörtlüğün kafiyesi farklı.', 'BU şi-ir-DE HER dört-lü-ĞÜN ka-fi-ye-Sİ fark-LI', 'في هذه القصيدة قافية كل رباعية مختلفة.', 'لەم شیعرەدا سەروای هەر چوارینەیەک جیاوازە.']),
  ]),
];

const HOME: VocabItem[] = [
  ...pack('house', 'a2', 'noun', [
    w('masa örtüsü', 'ma-SA ör-tü-sü', 'مفرش الطاولة', 'ڕووپۆشی مێز',
      ['Annem bayramda en güzel masa örtüsünü çıkardı.', 'an-NEM bay-ram-DA EN gü-ZEL ma-SA ör-tü-sü-NÜ çı-kar-DI', 'أخرجت أمي أجمل مفرش طاولة في العيد.', 'دایکم لە جەژندا جوانترین ڕووپۆشی مێزەکەی دەرهێنا.']),
    w('koridor', 'ko-ri-DOR', 'ممرّ', 'ڕاڕەو',
      ['Banyo koridorun sonunda.', 'BAN-yo ko-ri-do-RUN so-nun-DA', 'الحمّام في آخر الممرّ.', 'حەمامەکە لە کۆتایی ڕاڕەوەکەدایە.']),
    w('çalışma odası', 'ça-lış-MA o-da-sı', 'غرفة المكتب', 'ژووری کار',
      ['Babam akşamları çalışma odasında kitap okur.', 'ba-BAM ak-ŞAM-la-rı ça-lış-MA o-da-sın-DA ki-TAP o-KUR', 'يقرأ أبي الكتب في غرفة مكتبه مساءً.', 'باوکم ئێواران لە ژووری کارەکەیدا کتێب دەخوێنێتەوە.']),
  ]),
  ...pack('house', 'b1', 'noun', [
    w('komodin', 'ko-mo-DİN', 'طاولة بجانب السرير', 'مێزی تەنیشت جێگا',
      ['Gözlüğümü komodinin üstüne bıraktım.', 'göz-lü-ğü-MÜ ko-mo-di-NİN üs-tü-NE bı-rak-TIM', 'تركت نظّارتي على الطاولة بجانب السرير.', 'چاویلکەکەم لەسەر مێزی تەنیشت جێگاکە دانا.']),
    {
      ...w('vitrin', 'vit-RİN', 'واجهة العرض', 'ڤیترین',
        ['Vitrindeki elbiseyi deneyebilir miyim?', 'vit-rin-de-Kİ el-bi-se-Yİ de-ne-ye-bi-LİR mi-yim', 'هل يمكنني تجربة الفستان المعروض في الواجهة؟', 'دەتوانم ئەو جلەی ناو ڤیترینەکە تاقی بکەمەوە؟']),
      note: b('يعني أيضاً خزانة الأواني الزجاجية في البيت.', 'جامخانەی ماڵیش.'),
    },
    w('abajur', 'a-ba-JUR', 'أباجورة', 'ئەباژۆر',
      ['Yatmadan önce abajuru kapat.', 'yat-ma-DAN ÖN-ce a-ba-ju-RU ka-PAT', 'أطفئ الأباجورة قبل النوم.', 'پێش نووستن ئەباژۆرەکە بکوژێنەوە.']),
    w('şilte', 'şil-TE', 'فرشة', 'دۆشەک',
      ['Misafirler için yere şilte serdik.', 'mi-sa-fir-LER i-ÇİN ye-RE şil-TE ser-DİK', 'فرشنا فرشات على الأرض للضيوف.', 'بۆ میوانەکان دۆشەکمان لەسەر زەوی ڕاخست.']),
    w('teras', 'te-RAS', 'تراس، شرفة واسعة', 'تەڕاس',
      ['Yazın akşam yemeğini terasta yiyoruz.', 'YA-zın ak-ŞAM ye-me-ği-Nİ te-ras-TA yi-YO-ruz', 'نتناول العشاء على التراس في الصيف.', 'لە هاویندا نانی ئێوارە لەسەر تەڕاسەکە دەخۆین.']),
    w('çatı katı', 'ça-TI ka-tı', 'العلّية', 'ژووری ژێر سەربان',
      ['Eski eşyaları çatı katına kaldırdık.', 'es-Kİ eş-ya-la-RI ça-TI ka-tı-NA kal-dır-DIK', 'رفعنا الأغراض القديمة إلى العلّية.', 'کەلوپەلە کۆنەکانمان گواستەوە بۆ ژووری ژێر سەربان.']),
  ]),
  ...reviewKurdish([
    ...pack('house', 'b2', 'noun', [
      {
        ...w('nevresim', 'nev-re-SİM', 'أغطية اللحاف والوسائد', 'ڕووپۆشی لێفە و سەرین',
          ['Yatağın nevresimini değiştirdim.', 'ya-ta-ĞIN nev-re-si-mi-Nİ de-ğiş-tir-DİM', 'غيّرت أغطية السرير.', 'ڕووپۆشی لێفە و سەرینەکانی جێگاکەم گۆڕی.']),
        note: b('طقم من غطاء اللحاف والملاءة وأكياس الوسائد: «nevresim takımı».', '«nevresim takımı».'),
      },
      w('panjur', 'pan-JUR', 'مصاريع النافذة', 'پەردەی دارینی پەنجەرە',
        ['Güneş girmesin diye panjurları kapattık.', 'gü-NEŞ gir-ME-sin di-YE pan-jur-la-RI ka-pat-TIK', 'أغلقنا مصاريع النوافذ كي لا تدخل الشمس.', 'پەردە دارینەکانی پەنجەرەمان داخست بۆ ئەوەی خۆر نەیەتە ژوورەوە.']),
      w('antre', 'ant-RE', 'مدخل البيت', 'دەروازەی ماڵ',
        ['Ayakkabılarınızı antrede çıkarın.', 'a-yak-ka-bı-la-rı-nı-ZI ant-re-DE çı-KA-rın', 'اخلعوا أحذيتكم عند مدخل البيت.', 'پێڵاوەکانتان لە دەروازەی ماڵەکە دابکەنن.']),
    ]),
  ], 'Sorani terms for bedding sets, shutters and entrance halls are not settled'),
];

export const LEX_B09_MEDIA_HOME: VocabItem[] = [...MEDIA, ...HOME];
