import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 02 — screens, shops, trips, sport, and staying safe.
 *
 * The curriculum's technology words were the vocabulary of a manual
 * (`bilgisayar`, `bağlantı`) rather than of a phone in a student's hand:
 * `mesaj`, `site`, `profil`, `video`. The sports list was a single `gol`.
 * And the safety words a student needs in an emergency — `yangın`, `hırsız`,
 * `acil çıkış`, `ilk yardım` — were not there at all.
 *
 * Two notes flag a Turkish meaning that surprises: `site` is also a gated
 * housing complex, and `merak` means worry as often as curiosity.
 */

const DIGITAL: VocabItem[] = [
  ...pack('internet', 'a1', 'noun', [
    {
      ...w('mesaj', 'me-SAJ', 'رسالة', 'پەیام',
        ['Sana bir mesaj attım, gördün mü?', 'sa-NA BİR me-SAJ at-TIM gör-DÜN mü', 'أرسلت لك رسالة، هل رأيتها؟', 'پەیامێکم بۆ ناردیت، بینیت؟']),
      collocations: ['mesaj atmak', 'mesaj göndermek'],
      note: b('في الحديث اليومي: «mesaj atmak» = يرسل رسالة، حرفياً «يرمي رسالة».', 'لە قسەی ڕۆژانەدا: «mesaj atmak».'),
    },
    w('video', 'Vİ-de-o', 'فيديو', 'ڤیدیۆ',
      ['Tatil videosunu izledik.', 'ta-TİL vi-de-o-su-NU iz-le-DİK', 'شاهدنا فيديو العطلة.', 'ڤیدیۆی پشووەکەمان سەیر کرد.']),
  ]),
  ...pack('internet', 'a2', 'noun', [
    {
      ...w('e-posta', 'e-pos-TA', 'بريد إلكتروني', 'ئیمەیڵ',
        ['Bilgileri e-postayla göndereceğim.', 'bil-gi-le-Rİ e-pos-tay-LA gön-de-re-ce-ĞİM', 'سأرسل المعلومات بالبريد الإلكتروني.', 'زانیارییەکان بە ئیمەیڵ دەنێرم.']),
      note: b('يُقال أيضاً «mail» في الكلام اليومي.', 'لە قسەی ڕۆژانەدا «mail»یش دەوترێت.'),
    },
    w('dizüstü bilgisayar', 'DİZ-üs-tü bil-gi-sa-yar', 'حاسوب محمول', 'لاپتۆپ',
      ['Dizüstü bilgisayarımı kafede unuttum.', 'DİZ-üs-tü bil-gi-sa-ya-rı-MI ka-fe-DE u-nut-TUM', 'نسيت حاسوبي المحمول في المقهى.', 'لاپتۆپەکەم لە کافێکە لەبیر کرد.']),
    w('tablet', 'tab-LET', 'جهاز لوحي', 'تابلێت',
      ['Çocuklar tablette oyun oynuyor.', 'ço-cuk-LAR tab-let-TE o-YUN oy-nu-YOR', 'يلعب الأطفال على الجهاز اللوحي.', 'منداڵەکان لەسەر تابلێتەکە یاری دەکەن.']),
    {
      ...w('site', 'si-TE', 'موقع إلكتروني؛ مجمّع سكني', 'ماڵپەڕ؛ کۆمەڵگەی نیشتەجێبوون',
        ['Bileti bu siteden aldım.', 'bi-le-Tİ BU si-te-DEN al-DIM', 'اشتريت التذكرة من هذا الموقع.', 'بلیتەکەم لەم ماڵپەڕەوە کڕی.']),
      note: b('معنى آخر شائع جداً: مجمّع سكني مسوّر — «bir sitede oturuyoruz» نسكن في مجمّع.', 'واتای تر: کۆمەڵگەی نیشتەجێبوونی داخراو — «bir sitede oturuyoruz».'),
    },
  ]),
  ...pack('internet', 'b1', 'noun', [
    w('profil', 'pro-FİL', 'ملف شخصي', 'پرۆفایل',
      ['Profil fotoğrafını değiştirmişsin.', 'pro-FİL fo-toğ-ra-fı-NI de-ğiş-tir-miş-SİN', 'لقد غيّرت صورة ملفك الشخصي.', 'وێنەی پرۆفایلەکەت گۆڕیوە.']),
  ]),
];

const SHOPS_AND_TRIPS: VocabItem[] = [
  ...pack('shopping', 'b1', 'noun', [
    w('reyon', 're-YON', 'قسم في المتجر', 'بەشی فرۆشگا',
      ['Temizlik ürünleri hangi reyonda?', 'te-miz-LİK ü-rün-le-Rİ HAN-gi re-yon-DA', 'في أيّ قسم مواد التنظيف؟', 'کەرەستەکانی پاککردنەوە لە چ بەشێکدان؟']),
    w('deneme kabini', 'de-ne-ME ka-bi-ni', 'غرفة قياس الملابس', 'ژووری تاقیکردنەوەی جل',
      ['Deneme kabinleri nerede?', 'de-ne-ME ka-bin-le-Rİ ne-re-DE', 'أين غرف القياس؟', 'ژوورەکانی تاقیکردنەوەی جل لە کوێن؟']),
  ]),
  ...pack('travel', 'a2', 'noun', [
    w('fotoğraf makinesi', 'fo-toğ-RAF ma-ki-ne-si', 'كاميرا', 'کامێرا',
      ['Fotoğraf makinemin şarjı bitti.', 'fo-toğ-RAF ma-ki-ne-MİN şar-JI bit-Tİ', 'نفد شحن كاميرتي.', 'شەحنی کامێراکەم تەواو بوو.']),
    w('havuz', 'ha-VUZ', 'مسبح؛ حوض', 'مەلەوانگە',
      ['Otelin havuzu çok büyük.', 'o-te-LİN ha-vu-ZU ÇOK bü-YÜK', 'مسبح الفندق كبير جداً.', 'مەلەوانگەی ئوتێلەکە زۆر گەورەیە.']),
    w('güneş kremi', 'gü-NEŞ kre-mi', 'واقي الشمس', 'کرێمی خۆر',
      ['Plaja gitmeden güneş kremi sür.', 'pla-JA git-me-DEN gü-NEŞ kre-Mİ SÜR', 'ضع واقي الشمس قبل الذهاب إلى الشاطئ.', 'پێش چوون بۆ کەنار دەریا کرێمی خۆر لێبدە.']),
  ]),
  ...pack('travel', 'b1', 'noun', [
    {
      ...w('manzara', 'man-za-RA', 'منظر', 'دیمەن',
        ['Otelin manzarası harikaydı.', 'o-te-LİN man-za-ra-SI ha-ri-KAY-dı', 'كان منظر الفندق رائعاً.', 'دیمەنی ئوتێلەکە نایاب بوو.']),
      collocations: ['deniz manzarası'],
    },
    {
      ...w('çadır', 'ça-DIR', 'خيمة', 'چادر',
        ['Gölün kenarına çadır kurduk.', 'gö-LÜN ke-na-rı-NA ça-DIR kur-DUK', 'نصبنا خيمة على ضفّة البحيرة.', 'چادرێکمان لە لێواری دەریاچەکە هەڵدا.']),
      collocations: ['çadır kurmak'],
    },
  ]),
  ...pack('clothing', 'a2', 'noun', [
    w('mayo', 'ma-YO', 'ملابس السباحة', 'جلی مەلە',
      ['Mayomu valize koymayı unuttum.', 'ma-yo-MU va-li-ZE koy-ma-YI u-nut-TUM', 'نسيت أن أضع ملابس السباحة في الحقيبة.', 'لەبیرم چوو جلی مەلەکەم بخەمە ناو جانتاکە.']),
  ]),
  ...pack('emotions', 'b1', 'noun', [
    {
      ...w('merak', 'me-RAK', 'فضول؛ قلق', 'کونجکاوی؛ نیگەرانی',
        ['Merakımdan kutuyu açtım.', 'me-ra-kım-DAN ku-tu-YU aç-TIM', 'فتحت الصندوق بدافع الفضول.', 'لە کونجکاوییەوە سندووقەکەم کردەوە.']),
      collocations: ['merak etmek'],
      note: b('معنيان: «فضول» و«قلق» — «merak etme» = لا تقلق.', 'دوو واتا: کونجکاوی و نیگەرانی — «merak etme» = نیگەران مەبە.'),
    },
  ]),
];

const SPORT: VocabItem[] = [
  ...pack('sports', 'a1', 'noun', [
    {
      ...w('spor', 'SPOR', 'رياضة', 'وەرزش',
        ['Haftada üç gün spor yapıyorum.', 'haf-ta-DA ÜÇ GÜN SPOR ya-pı-YO-rum', 'أمارس الرياضة ثلاثة أيام في الأسبوع.', 'هەفتەی سێ ڕۆژ وەرزش دەکەم.']),
      collocations: ['spor yapmak'],
    },
    w('futbol', 'fut-BOL', 'كرة القدم', 'تۆپی پێ',
      ['Çocuklar parkta futbol oynuyor.', 'ço-cuk-LAR park-TA fut-BOL oy-nu-YOR', 'يلعب الأطفال كرة القدم في الحديقة.', 'منداڵەکان لە پارکەکەدا تۆپی پێ یاری دەکەن.']),
    {
      ...w('top', 'TOP', 'كرة', 'تۆپ',
        ['Topu bana at!', 'to-PU ba-NA AT', 'ارمِ الكرة إليّ!', 'تۆپەکە بۆ من فڕێ بدە!']),
      note: b('معنى آخر: «المدفع» — «top atışı» طلقة مدفع.', 'واتای تر: تۆپی جەنگ — «top atışı».'),
    },
  ]),
  ...pack('sports', 'a2', 'noun', [
    w('basketbol', 'bas-ket-BOL', 'كرة السلّة', 'باسکە',
      ['Okulun basketbol takımında oynuyorum.', 'o-ku-LUN bas-ket-BOL ta-kı-MIN-da oy-nu-YO-rum', 'ألعب في فريق كرة السلّة في المدرسة.', 'لە تیمی باسکەی قوتابخانەکەدا یاری دەکەم.']),
    w('voleybol', 'vo-ley-BOL', 'كرة الطائرة', 'تۆپی باڵە',
      ['Plajda voleybol oynadık.', 'plaj-DA vo-ley-BOL oy-na-DIK', 'لعبنا كرة الطائرة على الشاطئ.', 'لە کەنار دەریا تۆپی باڵەمان یاری کرد.']),
    w('tenis', 'te-NİS', 'تنس', 'تێنس',
      ['Hafta sonları tenis oynarım.', 'haf-TA son-la-RI te-NİS oy-na-RIM', 'ألعب التنس في عطلات نهاية الأسبوع.', 'کۆتایی هەفتان تێنس یاری دەکەم.']),
    w('stadyum', 'stad-YUM', 'ملعب، استاد', 'یاریگا',
      ['Stadyum taraftarlarla doldu.', 'stad-YUM ta-raf-tar-lar-LA dol-DU', 'امتلأ الملعب بالمشجّعين.', 'یاریگاکە پڕ بوو لە هاندەران.']),
    w('spor salonu', 'SPOR sa-lo-nu', 'صالة رياضية', 'هۆڵی وەرزش',
      ['Her sabah spor salonuna gidiyorum.', 'HER sa-BAH SPOR sa-lo-nu-NA gi-di-YO-rum', 'أذهب إلى الصالة الرياضية كل صباح.', 'هەموو بەیانییەک دەچمە هۆڵی وەرزش.']),
  ]),
  ...pack('sports', 'b1', 'noun', [
    w('skor', 'SKOR', 'نتيجة المباراة', 'ئەنجامی یاری',
      ['Maçın skoru kaç kaç?', 'ma-ÇIN sko-RU KAÇ kaç', 'كم نتيجة المباراة؟', 'ئەنجامی یارییەکە چەند بە چەندە؟']),
    w('yarışma', 'ya-rış-MA', 'مسابقة', 'پێشبڕکێ',
      ['Kızım resim yarışmasını kazandı.', 'kı-ZIM re-SİM ya-rış-ma-sı-NI ka-zan-DI', 'فازت ابنتي في مسابقة الرسم.', 'کچەکەم لە پێشبڕکێی وێنەکێشاندا بردییەوە.']),
    w('kupa', 'ku-PA', 'كأس البطولة', 'جام',
      ['Takım kupayı havaya kaldırdı.', 'ta-KIM ku-pa-YI ha-va-YA kal-dır-DI', 'رفع الفريق الكأس عالياً.', 'تیمەکە جامەکەی بەرز کردەوە.']),
    w('taraftar', 'ta-raf-TAR', 'مشجّع', 'هاندەر',
      ['Taraftarlar maç boyunca şarkı söyledi.', 'ta-raf-tar-LAR MAÇ bo-yun-CA şar-KI söy-le-Dİ', 'غنّى المشجّعون طوال المباراة.', 'هاندەران بە درێژایی یارییەکە گۆرانییان گوت.']),
    w('penaltı', 'pe-nal-TI', 'ركلة جزاء', 'پەنەڵتی',
      ['Hakem penaltı verdi.', 'ha-KEM pe-nal-TI ver-Dİ', 'احتسب الحكم ركلة جزاء.', 'دادوەرەکە پەنەڵتی دا.']),
  ]),
  ...pack('sports', 'b1', 'adjective', [
    w('berabere', 'be-ra-be-RE', 'متعادل', 'یەکسان',
      ['Maç berabere bitti.', 'MAÇ be-ra-be-RE bit-Tİ', 'انتهت المباراة بالتعادل.', 'یارییەکە بە یەکسانی تەواو بوو.']),
  ]),
];

const SAFETY: VocabItem[] = [
  ...pack('safety', 'a2', 'noun', [
    {
      ...w('yangın', 'yan-GIN', 'حريق', 'ئاگرکەوتنەوە',
        ['Mutfakta küçük bir yangın çıktı.', 'mut-fak-TA kü-ÇÜK BİR yan-GIN çık-TI', 'اندلع حريق صغير في المطبخ.', 'ئاگرێکی بچووک لە چێشتخانەکەدا کەوتەوە.']),
      collocations: ['yangın çıkmak', 'yangın söndürmek'],
      note: b('الفرق عن «ateş»: «ateş» النار عموماً والحُمّى، و«yangın» الحريق الخارج عن السيطرة.', 'ateş ئاگر و تا؛ yangın ئاگرکەوتنەوەی کۆنترۆڵنەکراو.'),
    },
    w('hırsız', 'hır-SIZ', 'لصّ، سارق', 'دز',
      ['Hırsız pencereden girmiş.', 'hır-SIZ pen-ce-re-DEN gir-MİŞ', 'يبدو أن اللص دخل من النافذة.', 'وا دیارە دزەکە لە پەنجەرەوە هاتووەتە ژوورەوە.']),
    w('yara bandı', 'ya-RA ban-dı', 'لصقة جروح', 'پلاستەری برین',
      ['Parmağıma yara bandı yapıştırdım.', 'par-ma-ğı-MA ya-RA ban-DI ya-pış-tır-DIM', 'وضعت لصقة جروح على إصبعي.', 'پلاستەری برینم لە پەنجەم دا.']),
  ]),
  ...pack('safety', 'b1', 'noun', [
    w('acil çıkış', 'a-CİL çı-kış', 'مخرج الطوارئ', 'دەرچەی فریاکەوتن',
      ['Acil çıkış kapısını kapatmayın.', 'a-CİL çı-KIŞ ka-pı-sı-NI ka-PAT-ma-yın', 'لا تغلقوا باب مخرج الطوارئ.', 'دەرگای دەرچەی فریاکەوتن دامەخەن.']),
    w('soygun', 'soy-GUN', 'سطو، سرقة', 'تاڵانکردن',
      ['Bankada soygun oldu.', 'ban-ka-DA soy-GUN ol-DU', 'وقع سطو على البنك.', 'تاڵانکردنێک لە بانکەکە ڕوویدا.']),
    w('uyarı', 'u-ya-RI', 'تحذير، تنبيه', 'ئاگادارکردنەوە',
      ['Hava durumu fırtına uyarısı yaptı.', 'ha-VA du-ru-MU fır-tı-NA u-ya-rı-SI yap-TI', 'أصدرت الأرصاد تحذيراً من العاصفة.', 'کەشناسی ئاگاداری ڕەشەبای دا.']),
    {
      ...w('alarm', 'a-LARM', 'إنذار؛ منبّه', 'ئاژیر؛ زەنگی ئاگادارکەرەوە',
        ['Alarm çaldı, herkes binadan çıktı.', 'a-LARM çal-DI her-KES bi-na-DAN çık-TI', 'رنّ الإنذار فخرج الجميع من المبنى.', 'ئاژیرەکە لێیدا و هەمووان لە بیناکە چوونە دەرەوە.']),
      note: b('تعني أيضاً منبّه الساعة: «alarmı yediye kurdum» ضبطت المنبّه على السابعة.', 'هەروەها زەنگی کاتژمێر: «alarmı yediye kurdum».'),
    },
    {
      ...w('ilk yardım', 'İLK yar-dım', 'إسعافات أولية', 'فریاگوزاری سەرەتایی',
        ['Herkes ilk yardım bilmeli.', 'her-KES İLK yar-DIM bil-me-Lİ', 'يجب أن يعرف الجميع الإسعافات الأولية.', 'هەموو کەس دەبێت فریاگوزاری سەرەتایی بزانێت.']),
      collocations: ['ilk yardım çantası'],
    },
    w('emniyet kemeri', 'em-ni-YET ke-me-ri', 'حزام الأمان', 'پشتێنی سەلامەتی',
      ['Arabada herkes emniyet kemerini takmalı.', 'a-ra-ba-DA her-KES em-ni-YET ke-me-ri-Nİ tak-ma-LI', 'يجب أن يضع الجميع حزام الأمان في السيارة.', 'لە ئۆتۆمبێلدا هەموو کەس دەبێت پشتێنی سەلامەتی ببەستێت.']),
    w('kask', 'KASK', 'خوذة', 'کڵاوی پاراستن',
      ['İnşaatta kask takmak zorunlu.', 'in-şa-at-TA KASK tak-MAK zo-run-LU', 'ارتداء الخوذة إلزامي في موقع البناء.', 'لەسەرکردنی کڵاوی پاراستن لە بیناسازیدا ناچارییە.']),
  ]),
];

export const LEX_B02_LEISURE: VocabItem[] = [...DIGITAL, ...SHOPS_AND_TRIPS, ...SPORT, ...SAFETY];
