import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 12 — the nouns of academic writing and serious news at
 * B2–C1: the parts of an argument (`etken`, `iddia`, `argüman`, `tanım`),
 * comparison (`benzerlik`, `farklılık`, `ayrım`), change (`dönüşüm`,
 * `gelişim`, `devrim`), social structure (`birey`, `topluluk`, `örgüt`,
 * `statü`, `aidiyet`) and ethics (`etik`, `erdem`, `onur`).
 *
 * Most sit in technical categories, so their Sorani is flagged for review
 * automatically.
 */

const ARGUMENT: VocabItem[] = [
  ...pack('academic', 'b2', 'noun', [
    w('etken', 'et-KEN', 'عامل مؤثّر', 'هۆکار',
      ['Stres, hastalıkta önemli bir etken.', 'STRES has-ta-lık-TA ö-nem-Lİ BİR et-KEN', 'التوتّر عامل مهمّ في المرض.', 'فشاری دەروونی هۆکارێکی گرنگە لە نەخۆشییەکەدا.']),
    {
      ...w('faktör', 'fak-TÖR', 'عامل', 'فاکتەر',
        ['Başarıyı etkileyen birçok faktör var.', 'ba-şa-rı-YI et-ki-le-YEN bir-ÇOK fak-TÖR VAR', 'هناك عوامل كثيرة تؤثّر في النجاح.', 'زۆر فاکتەر هەن کە کار لە سەرکەوتن دەکەن.']),
      note: b('مرادف «etken»؛ و«risk faktörü» عامل الخطر.', 'هاوواتای «etken»ە؛ «risk faktörü».'),
    },
    {
      ...w('iddia', 'id-di-A', 'ادّعاء؛ رهان', 'بانگەشە',
        ['Bu iddiayı kanıtlayacak bir belge yok.', 'BU id-di-a-YI ka-nıt-la-ya-CAK BİR bel-GE YOK', 'لا توجد وثيقة تُثبت هذا الادّعاء.', 'هیچ بەڵگەنامەیەک نییە ئەم بانگەشەیە بسەلمێنێت.']),
      note: b('معنى آخر: «رهان» — «iddiaya girmek» يتراهن.', 'واتای تر: مەرج — «iddiaya girmek».'),
    },
    w('tanım', 'ta-NIM', 'تعريف', 'پێناسە',
      ['Sözlükteki tanım biraz eksik.', 'söz-lük-te-Kİ ta-NIM bi-RAZ ek-SİK', 'التعريف الوارد في القاموس ناقص قليلاً.', 'پێناسەکەی ناو فەرهەنگەکە کەمێک ناتەواوە.']),
    {
      ...w('benzerlik', 'ben-zer-LİK', 'تشابه', 'لێکچوون',
        ['İki dil arasında şaşırtıcı benzerlikler var.', 'i-Kİ DİL a-ra-sın-DA şa-şır-tı-CI ben-zer-lik-LER VAR', 'بين اللغتين أوجه تشابه مدهشة.', 'لە نێوان هەردوو زمانەکەدا لێکچوونی سەرسوڕهێنەر هەیە.']),
      opposite: ['farklılık'],
    },
    {
      ...w('farklılık', 'fark-lı-LIK', 'اختلاف', 'جیاوازی',
        ['Kültürel farklılıklara saygı göstermeliyiz.', 'kül-tü-REL fark-lı-lık-la-RA say-GI gös-ter-me-Lİ-yiz', 'يجب أن نحترم الاختلافات الثقافية.', 'دەبێت ڕێز لە جیاوازییە کولتوورییەکان بگرین.']),
      opposite: ['benzerlik'],
    },
    {
      ...w('ayrım', 'ay-RIM', 'تمييز؛ تفريق', 'جیاکاری؛ جیاکردنەوە',
        ['İşe alımda cinsiyet ayrımı yapılmamalı.', 'i-ŞE a-lım-DA cin-si-YET ay-rı-MI ya-pıl-MA-ma-lı', 'يجب ألّا يُمارَس التمييز بين الجنسين في التوظيف.', 'نابێت لە دامەزراندندا جیاکاریی ڕەگەزی بکرێت.']),
      note: b('معنى آخر: «التفريق بين أمرين» — «iyiyle kötünün ayrımı» التمييز بين الخير والشر.', 'واتای تر: جیاکردنەوە.'),
    },
    {
      ...w('gelişim', 'ge-li-ŞİM', 'نموّ، تطوّر', 'گەشە',
        ['Oyun, çocuğun gelişimi için çok önemli.', 'o-YUN ço-cu-ğun ge-li-şi-Mİ i-ÇİN ÇOK ö-nem-Lİ', 'اللعب مهمّ جداً لنموّ الطفل.', 'یاری بۆ گەشەی منداڵ زۆر گرنگە.']),
      note: b('للنموّ المتدرّج؛ أما «gelişme» فللتطوّر والخبر المستجدّ.', '«gelişme» بۆ پێشکەوتن و هەواڵی نوێیە.'),
    },
    {
      ...w('yapı', 'ya-PI', 'بنية؛ مبنى', 'پێکهاتە؛ بینا',
        ['Türkçenin cümle yapısı Arapçadan çok farklı.', 'TÜRK-çe-nin cüm-LE ya-pı-SI A-rap-ça-dan ÇOK fark-LI', 'بنية الجملة التركية مختلفة جداً عن العربية.', 'پێکهاتەی ڕستەی تورکی زۆر جیاوازە لە عەرەبی.']),
      note: b('معنى آخر: «مبنى» — «eski bir yapı» مبنى قديم.', 'واتای تر: بینا — «eski bir yapı».'),
    },
  ]),
  ...pack('academic', 'c1', 'noun', [
    w('argüman', 'ar-gü-MAN', 'حجّة', 'بەڵگە (لە مشتومڕدا)',
      ['Tartışmada çok güçlü argümanlar sundu.', 'tar-tış-ma-DA ÇOK güç-LÜ ar-gü-man-LAR sun-DU', 'قدّم حججاً قوية جداً في النقاش.', 'لە مشتومڕەکەدا بەڵگەی زۆر بەهێزی هێنایەوە.']),
    {
      ...w('işlev', 'iş-LEV', 'وظيفة', 'کارکرد',
        ['Karaciğerin temel işlevi zehirli maddeleri temizlemek.', 'ka-ra-ci-ğe-RİN te-MEL iş-le-Vİ ze-hir-Lİ mad-de-le-Rİ te-miz-le-MEK', 'الوظيفة الأساسية للكبد هي تنقية المواد السامّة.', 'کارکردی سەرەکیی جگەر پاککردنەوەی ماددە ژەهراوییەکانە.']),
      note: b('مرادف «fonksiyon».', 'هاوواتای «fonksiyon».'),
    },
  ]),
  ...pack('science', 'c1', 'noun', [
    {
      ...w('mekanizma', 'me-ka-niz-MA', 'آلية', 'میکانیزم',
        ['Bu saatin mekanizması çok karmaşık.', 'BU sa-a-TİN me-ka-niz-ma-SI ÇOK kar-ma-ŞIK', 'آلية هذه الساعة معقّدة جداً.', 'میکانیزمی ئەم کاتژمێرە زۆر ئاڵۆزە.']),
      note: b('مجازياً: «karar alma mekanizması» آلية صنع القرار.', 'مەجازی: «karar alma mekanizması».'),
    },
  ]),
  ...pack('philosophy', 'b2', 'noun', [
    {
      ...w('etik', 'e-TİK', 'أخلاقيات', 'ئەخلاقی پیشەیی',
        ['Doktorlar mesleki etik kurallarına uymak zorunda.', 'dok-tor-LAR mes-le-Kİ e-TİK ku-ral-la-rı-NA uy-MAK zo-run-DA', 'على الأطباء الالتزام بقواعد أخلاقيات المهنة.', 'دکتۆرەکان دەبێت پابەندی ڕێساکانی ئەخلاقی پیشەیی بن.']),
      note: b('يأتي صفةً أيضاً: «bu etik değil» هذا غير أخلاقي.', 'وەک ئاوەڵناویش: «bu etik değil».'),
    },
  ]),
  ...pack('philosophy', 'c1', 'noun', [
    {
      ...w('nesnellik', 'nes-nel-LİK', 'موضوعية', 'بابەتیبوون',
        ['Gazetecilikte nesnellik çok önemlidir.', 'ga-ze-te-ci-lik-TE nes-nel-LİK ÇOK ö-nem-Lİ-dir', 'الموضوعية مهمّة جداً في الصحافة.', 'بابەتیبوون لە ڕۆژنامەنووسیدا زۆر گرنگە.']),
      opposite: ['öznellik'],
    },
    {
      ...w('öznellik', 'öz-nel-LİK', 'ذاتية', 'خودگەرایی',
        ['Sanat eleştirisinde belli bir öznellik kaçınılmaz.', 'sa-NAT e-leş-ti-ri-sin-DE bel-Lİ BİR öz-nel-LİK ka-çı-nıl-MAZ', 'قدر من الذاتية أمر لا مفرّ منه في النقد الفني.', 'ڕادەیەک خودگەرایی لە ڕەخنەی هونەریدا ناچارییە.']),
      opposite: ['nesnellik'],
    },
    w('erdem', 'er-DEM', 'فضيلة', 'ڕەوشتی بەرز',
      ['Sabır büyük bir erdemdir.', 'sa-BIR bü-YÜK BİR er-DEM-dir', 'الصبر فضيلة عظيمة.', 'ئارامگرتن ڕەوشتێکی بەرزە.']),
  ]),
];

const SOCIETY: VocabItem[] = [
  ...pack('society', 'b2', 'noun', [
    {
      ...w('dönüşüm', 'dö-nü-ŞÜM', 'تحوّل', 'گۆڕانکاری',
        ['Şehir son on yılda büyük bir dönüşüm geçirdi.', 'şe-HİR SON ON yıl-DA bü-YÜK BİR dö-nü-ŞÜM ge-çir-Dİ', 'شهدت المدينة تحوّلاً كبيراً في السنوات العشر الأخيرة.', 'شارەکە لە دە ساڵی ڕابردوودا گۆڕانکارییەکی گەورەی بەخۆیەوە بینی.']),
      note: b('«kentsel dönüşüm» التجديد الحضري: هدم الأبنية القديمة وإعادة بنائها.', '«kentsel dönüşüm» = نۆژەنکردنەوەی شار.'),
    },
    {
      ...w('devrim', 'dev-RİM', 'ثورة', 'شۆڕش',
        ['Sanayi Devrimi dünyayı değiştirdi.', 'sa-na-Yİ dev-ri-Mİ dün-ya-YI de-ğiş-tir-Dİ', 'غيّرت الثورة الصناعية العالم.', 'شۆڕشی پیشەسازی جیهانی گۆڕی.']),
      note: b('ومجازياً: «bu buluş tıpta bir devrim» هذا الاكتشاف ثورة في الطب.', 'مەجازی: «tıpta bir devrim».'),
    },
    {
      ...w('çatışma', 'ça-tış-MA', 'صراع، اشتباك', 'پێکدادان؛ ململانێ',
        ['Bölgede çatışmalar devam ediyor.', 'böl-ge-DE ça-tış-ma-LAR de-VAM e-di-YOR', 'لا تزال الاشتباكات مستمرّة في المنطقة.', 'پێکدادانەکان لە ناوچەکەدا بەردەوامن.']),
      opposite: ['uzlaşma'],
      note: b('معنى آخر: «تعارض» — «çıkar çatışması» تضارب المصالح.', 'واتای تر: ناکۆکی — «çıkar çatışması».'),
    },
    w('işbirliği', 'İŞ-bir-li-ği', 'تعاون', 'هاوکاری',
      ['İki üniversite araştırma için işbirliği yapıyor.', 'i-Kİ ü-ni-ver-si-TE a-raş-tır-MA i-ÇİN İŞ-bir-li-ği ya-pı-YOR', 'تتعاون الجامعتان في مجال البحث.', 'هەردوو زانکۆکە بۆ توێژینەوە هاوکاری دەکەن.']),
    w('örgüt', 'ör-GÜT', 'منظّمة', 'ڕێکخراو',
      ['Birleşmiş Milletler uluslararası bir örgüttür.', 'bir-leş-MİŞ mil-let-LER u-lus-la-ra-ra-SI BİR ör-GÜT-tür', 'الأمم المتحدة منظّمة دولية.', 'نەتەوە یەکگرتووەکان ڕێکخراوێکی نێودەوڵەتییە.']),
    {
      ...w('topluluk', 'top-lu-LUK', 'جماعة؛ جالية', 'کۆمەڵە',
        ['Şehirde büyük bir Kürt topluluğu yaşıyor.', 'şe-hir-DE bü-YÜK BİR KÜRT top-lu-lu-ğu ya-şı-YOR', 'تعيش في المدينة جالية كردية كبيرة.', 'کۆمەڵەیەکی گەورەی کورد لە شارەکەدا دەژی.']),
      note: b('معنى آخر: «فرقة» — «müzik topluluğu» فرقة موسيقية.', 'واتای تر: تیپ — «müzik topluluğu».'),
    },
    w('birey', 'bi-REY', 'فرد', 'تاک',
      ['Her birey kendi kararlarından sorumludur.', 'HER bi-REY ken-Dİ ka-rar-la-rın-DAN so-rum-LU-dur', 'كل فرد مسؤول عن قراراته.', 'هەر تاکێک بەرپرسیارە لە بڕیارەکانی خۆی.']),
    {
      ...w('nesil', 'ne-SİL', 'جيل', 'نەوە',
        ['Yeni nesil teknolojiyle büyüyor.', 'ye-Nİ ne-SİL tek-no-lo-jiy-LE bü-yü-YOR', 'يكبر الجيل الجديد مع التكنولوجيا.', 'نەوەی نوێ لەگەڵ تەکنەلۆژیادا گەورە دەبێت.']),
      note: b('يسقط حرف العلّة مع اللواحق: «nesli»؛ ومنه «nesli tükenmek» ينقرض.', 'پیتی بزوێن دەکەوێت: «nesli».'),
    },
  ]),
  ...pack('society', 'c1', 'noun', [
    w('aidiyet', 'a-i-di-YET', 'انتماء', 'هەستی سەربەبوون',
      ['Göçmen çocuklar bazen aidiyet duygusu yaşamakta zorlanıyor.', 'göç-MEN ço-cuk-LAR ba-ZEN a-i-di-YET duy-gu-SU ya-şa-mak-TA zor-la-nı-YOR', 'يجد أطفال المهاجرين أحياناً صعوبة في الشعور بالانتماء.', 'منداڵانی کۆچبەر هەندێک جار بە زەحمەت هەستی سەربەبوون دەکەن.']),
    w('norm', 'NORM', 'معيار سلوكي', 'نۆرم',
      ['Toplumsal normlar zamanla değişir.', 'top-lum-SAL norm-LAR za-man-LA de-ği-ŞİR', 'تتغيّر المعايير الاجتماعية مع الزمن.', 'نۆرمە کۆمەڵایەتییەکان لەگەڵ کاتدا دەگۆڕێن.']),
    w('prestij', 'pres-TİJ', 'مكانة، هيبة', 'پێگە',
      ['Bu ödül şirkete büyük prestij kazandırdı.', 'BU ö-DÜL şir-ke-TE bü-YÜK pres-TİJ ka-zan-dır-DI', 'منحت هذه الجائزة الشركة مكانة كبيرة.', 'ئەم خەڵاتە پێگەیەکی گەورەی بە کۆمپانیاکە بەخشی.']),
    w('statü', 'sta-TÜ', 'مكانة اجتماعية', 'پێگەی کۆمەڵایەتی',
      ['Eskiden mesleğin toplumsal statüsü çok yüksekti.', 'es-ki-DEN mes-le-ĞİN top-lum-SAL sta-tü-SÜ ÇOK yük-SEK-ti', 'كانت المكانة الاجتماعية للمهنة عالية جداً في الماضي.', 'لە کۆندا پێگەی کۆمەڵایەتیی پیشەکە زۆر بەرز بوو.']),
  ]),
  ...pack('formal', 'b2', 'noun', [
    {
      ...w('düzenleme', 'dü-zen-le-ME', 'تنظيم، لائحة', 'ڕێکخستن',
        ['Hükümet kira artışlarıyla ilgili yeni bir düzenleme yaptı.', 'hü-kü-MET ki-RA ar-tış-la-rıy-LA il-gi-Lİ ye-Nİ BİR dü-zen-le-ME yap-TI', 'أصدرت الحكومة تنظيماً جديداً يخصّ زيادات الإيجار.', 'حکومەت ڕێکخستنێکی نوێی سەبارەت بە زیادبوونی کرێ دەرکرد.']),
      note: b('معنى آخر: «توزيع» — «müzik düzenlemesi» توزيع موسيقي.', 'واتای تر: ڕێکخستنی مۆسیقا.'),
    },
  ]),
  ...pack('culture', 'c1', 'noun', [
    {
      ...w('görenek', 'gö-re-NEK', 'عُرف، عادة متوارثة', 'داب',
        ['Köyde eski gelenek ve görenekler yaşatılıyor.', 'köy-DE es-Kİ ge-le-NEK VE gö-re-nek-LER ya-şa-tı-lı-YOR', 'تُحفظ التقاليد والأعراف القديمة في القرية.', 'لە گوندەکەدا داب و نەریتە کۆنەکان پارێزراون.']),
      note: b('يأتي غالباً مع «gelenek»: «gelenek görenek» العادات والتقاليد.', '«gelenek görenek» = داب و نەریت.'),
    },
  ]),
  ...pack('emotions', 'b2', 'noun', [
    {
      ...w('onur', 'o-NUR', 'شرف، كرامة', 'شەرەف',
        ['Sizinle çalışmak benim için bir onur.', 'si-zin-LE ça-lış-MAK be-NİM i-ÇİN BİR o-NUR', 'العمل معكم شرف لي.', 'کارکردن لەگەڵ ئێوە بۆ من شەرەفێکە.']),
      note: b('«onur duymak» يتشرّف؛ و«onurlu» ذو كرامة. وهو أيضاً اسم علم.', '«onur duymak» = شانازیکردن.'),
    },
  ]),
];

export const LEX_B12_ACADEMIC_NOUNS: VocabItem[] = [...ARGUMENT, ...SOCIETY];
