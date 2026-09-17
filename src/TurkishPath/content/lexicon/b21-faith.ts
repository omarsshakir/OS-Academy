import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 21 — the religious vocabulary a learner meets in everyday
 * Turkish life and speech: what is heard from the minaret, what is done
 * before prayer, and the words that turn up far outside the mosque —
 * `cennet` for a beautiful garden, `cehennem` for a hot city, `şükür` as a
 * reply to "how are you?".
 *
 * Descriptive throughout: each entry says what the word denotes, not what
 * the learner should believe.
 */

const PRACTICE: VocabItem[] = [
  ...pack('culture', 'b1', 'noun', [
    {
      ...w('ezan', 'e-ZAN', 'أذان', 'بانگ',
        ['Ezan okunurken herkes sustu.', 'e-ZAN o-ku-nur-KEN her-KES sus-TU', 'صمت الجميع حين رُفع الأذان.', 'کاتێک بانگ درا هەموان بێدەنگ بوون.']),
      note: b('«ezan okumak» يرفع الأذان؛ ويُقال «ezan vakti» وقت الأذان.', '«ezan okumak» = بانگدان.'),
    },
    {
      ...w('imam', 'i-MAM', 'إمام', 'ئیمام',
        ['Cuma namazını köyün imamı kıldırdı.', 'cu-MA na-ma-zı-NI kö-YÜN i-ma-MI kıl-dır-DI', 'أمّ إمام القرية صلاة الجمعة.', 'ئیمامی گوندەکە نوێژی هەینی بەڕێوە برد.']),
      note: b('ومنه «imam hatip» نوع من المدارس الدينية في تركيا.', '«imam hatip» = جۆرێک قوتابخانەی ئایینی.'),
    },
    w('abdest', 'ab-DEST', 'وضوء', 'دەستنوێژ',
      ['Namazdan önce abdest aldı.', 'na-maz-DAN ÖN-ce ab-DEST al-DI', 'توضّأ قبل الصلاة.', 'پێش نوێژ دەستنوێژی گرت.']),
    w('ibadet', 'i-ba-DET', 'عبادة', 'پەرستن',
      ['Ramazan ayında ibadete daha çok zaman ayırıyor.', 'ra-ma-ZAN a-yın-DA i-ba-de-TE da-HA ÇOK za-MAN a-yı-rı-YOR', 'يخصّص وقتاً أكبر للعبادة في شهر رمضان.', 'لە مانگی ڕەمەزاندا کاتی زیاتر بۆ پەرستن تەرخان دەکات.']),
    {
      ...w('günah', 'gü-NAH', 'ذنب، إثم', 'گوناه',
        ['Kimseye iftira atmak büyük bir günahtır.', 'kim-se-YE if-ti-RA at-MAK bü-YÜK BİR gü-nah-TIR', 'الافتراء على أحد إثم كبير.', 'بوختانکردن بۆ کەس گوناهێکی گەورەیە.']),
      opposite: ['sevap'],
      note: b('ويُقال شفقةً على أحد: «günah ona» حرام عليه، مسكين.', '«günah ona» = حەیفە لێی.'),
    },
    {
      ...w('melek', 'me-LEK', 'ملاك', 'فریشتە',
        ['Çocuklar uyurken melek gibi görünüyor.', 'ço-cuk-LAR u-yur-KEN me-LEK gi-Bİ gö-rü-nü-YOR', 'يبدو الأطفال كالملائكة وهم نائمون.', 'منداڵەکان کاتێک دەخەون وەک فریشتە دیارن.']),
      note: b('ويوصف به الطيّب: «melek gibi bir insan» إنسان كالملاك.', '«melek gibi» بۆ کەسی دڵپاک.'),
    },
    w('peygamber', 'pey-gam-BER', 'نبيّ', 'پێغەمبەر',
      ['Peygamberin hayatını anlatan bir kitap okudum.', 'pey-gam-be-RİN ha-ya-tı-NI an-la-TAN BİR ki-TAP o-ku-DUM', 'قرأت كتاباً يروي سيرة النبيّ.', 'کتێبێکم خوێندەوە کە باسی ژیانی پێغەمبەر دەکات.']),
  ]),
  ...pack('culture', 'b1', 'adjective', [
    {
      ...w('kutsal', 'kut-SAL', 'مقدّس', 'پیرۆز',
        ['Bu dağ birçok inanışta kutsal sayılır.', 'BU DAĞ bir-ÇOK i-na-nış-TA kut-SAL sa-yı-LIR', 'يُعدّ هذا الجبل مقدّساً في معتقدات كثيرة.', 'ئەم چیایە لە زۆر باوەڕدا بە پیرۆز دادەنرێت.']),
      note: b('ويُستعمل خارج الدين: «kutsal bir görev» مهمّة مقدّسة.', 'دەرەوەی ئایینیش: «kutsal bir görev».'),
    },
  ]),
  ...pack('culture', 'b2', 'noun', [
    {
      ...w('sevap', 'se-VAP', 'ثواب، أجر', 'خێر',
        ['Yardım etmenin sevap olduğuna inanır.', 'yar-DIM et-me-NİN se-VAP ol-du-ğu-NA i-na-NIR', 'يؤمن بأنّ في المساعدة ثواباً.', 'باوەڕی وایە یارمەتیدان خێرە.']),
      opposite: ['günah'],
      note: b('«sevap işlemek» يفعل ما فيه أجر.', '«sevap işlemek» = خێر کردن.'),
    },
    w('tövbe', 'töv-BE', 'توبة', 'تەوبە',
      ['Bir daha sigara içmeyeceğine tövbe etti.', 'BİR da-HA si-ga-RA iç-me-ye-ce-ği-NE töv-BE et-Tİ', 'تاب على ألّا يدخّن مرة أخرى.', 'تەوبەی کرد کە جارێکی دیکە جگەرە نەکێشێت.']),
    {
      ...w('şükür', 'şü-KÜR', 'شكر، حمد', 'سوپاس',
        ['Sağlığımız yerinde, şükür.', 'sağ-lı-ğı-MIZ ye-rin-DE şü-KÜR', 'صحّتنا بخير، الحمد لله.', 'تەندروستیمان باشە، سوپاس بۆ خودا.']),
      note: b('«çok şükür» و«şükürler olsun» جوابان شائعان لسؤال الحال.', '«çok şükür» وەڵامی باوی «چۆنی؟».'),
    },
  ]),
];

const PLACES_AND_OBJECTS: VocabItem[] = [
  ...pack('places', 'b1', 'noun', [
    w('minare', 'mi-na-RE', 'مئذنة', 'مناره',
      ['Caminin iki minaresi var.', 'ca-mi-NİN i-Kİ mi-na-re-Sİ VAR', 'للجامع مئذنتان.', 'مزگەوتەکە دوو منارەی هەیە.']),
  ]),
  ...pack('places', 'b2', 'noun', [
    w('tapınak', 'ta-pı-NAK', 'معبد', 'پەرستگا',
      ['Antik kentte iki bin yıllık bir tapınak bulundu.', 'an-TİK kent-TE i-Kİ BİN yıl-LIK BİR ta-pı-NAK bu-lun-DU', 'عُثر في المدينة الأثرية على معبد عمره ألفا عام.', 'لە شارە کۆنەکەدا پەرستگایەکی دوو هەزار ساڵە دۆزرایەوە.']),
  ]),
  ...reviewKurdish([
    ...pack('house', 'b1', 'noun', [
      w('seccade', 'sec-ca-DE', 'سجّادة الصلاة', 'جێنوێژ',
        ['Seccadeyi kıbleye doğru serdi.', 'sec-ca-de-Yİ kıb-le-YE doğ-RU ser-Dİ', 'فرش سجّادة الصلاة باتجاه القبلة.', 'جێنوێژەکەی ئاراستەی قیبلە ڕاخست.']),
    ]),
    ...pack('culture', 'b2', 'noun', [
      w('tesbih', 'tes-BİH', 'مسبحة', 'تەسبیح',
        ['Dedem elinde tesbihiyle oturuyordu.', 'de-DEM e-lin-DE tes-bi-hiy-LE o-tu-ru-YOR-du', 'كان جدّي جالساً ومسبحته في يده.', 'باپیرم بە تەسبیحەوە دانیشتبوو.']),
    ]),
    ...pack('places', 'c1', 'noun', [
      w('mihrap', 'mih-RAP', 'محراب', 'میحراب',
        ['İmam mihrabın önünde durdu.', 'i-MAM mih-ra-BIN ö-nün-DE dur-DU', 'وقف الإمام أمام المحراب.', 'ئیمامەکە لەبەردەم میحرابەکە وەستا.']),
      w('havra', 'hav-RA', 'كنيس يهودي', 'کەنیشت',
        ['Mahallede eski bir havra restore edildi.', 'ma-hal-le-DE es-Kİ BİR hav-RA res-to-RE e-dil-Dİ', 'رُمّم كنيس قديم في الحيّ.', 'لە گەڕەکەکەدا کەنیشتێکی کۆن نۆژەن کرایەوە.']),
    ]),
  ], 'Sorani renderings of Turkish religious objects and buildings vary by region'),
];

const BELIEFS: VocabItem[] = [
  ...pack('culture', 'b1', 'noun', [
    {
      ...w('cennet', 'cen-NET', 'الجنّة', 'بەهەشت',
        ['Bu bahçe insana cenneti hatırlatıyor.', 'BU bah-ÇE in-sa-NA cen-ne-Tİ ha-tır-la-tı-YOR', 'تذكّر هذه الحديقة المرء بالجنّة.', 'ئەم باخچەیە مرۆڤ بەهەشتی بیر دەخاتەوە.']),
      opposite: ['cehennem'],
      note: b('ويوصف به المكان الجميل: «cennet gibi bir yer».', 'بۆ شوێنی جوان: «cennet gibi».'),
    },
    {
      ...w('cehennem', 'ce-hen-NEM', 'جهنّم', 'دۆزەخ',
        ['Yaz sıcağında şehir cehenneme dönüyor.', 'YAZ sı-ca-ğın-DA şe-HİR ce-hen-ne-ME dö-nü-YOR', 'تتحوّل المدينة إلى جهنّم في حرّ الصيف.', 'لە گەرمای هاویندا شارەکە دەبێتە دۆزەخ.']),
      opposite: ['cennet'],
      note: b('ومجازياً للمكان الذي لا يُطاق؛ ومنه «cehennem gibi sıcak».', 'مەجازی: «cehennem gibi sıcak».'),
    },
  ]),
  ...pack('culture', 'c1', 'noun', [
    w('ahiret', 'a-hi-RET', 'الآخرة', 'دواڕۆژ',
      ['Ahiret inancı birçok dinde vardır.', 'a-hi-RET i-nan-CI bir-ÇOK din-DE var-DIR', 'الإيمان بالآخرة موجود في أديان كثيرة.', 'باوەڕ بە دواڕۆژ لە زۆر ئایین هەیە.']),
    w('hutbe', 'hut-BE', 'خطبة الجمعة', 'خوتبە',
      ['Cuma günü hutbe dinlemek için erken gitti.', 'cu-MA gü-NÜ hut-BE din-le-MEK i-ÇİN er-KEN git-Tİ', 'ذهب باكراً يوم الجمعة ليستمع إلى الخطبة.', 'ڕۆژی هەینی زوو چوو بۆ گوێگرتن لە خوتبە.']),
    {
      ...w('vaaz', 'va-AZ', 'وعظ، موعظة', 'وتاری ئایینی',
        ['Hoca camide kısa bir vaaz verdi.', 'ho-CA ca-mi-DE kı-SA BİR va-AZ ver-Dİ', 'ألقى الشيخ موعظة قصيرة في الجامع.', 'مامۆستاکە لە مزگەوتەکەدا وتارێکی کورتی ئایینی پێشکەش کرد.']),
      note: b('ويُقال ساخراً لمن يكثر النصح: «bana vaaz verme» لا تعِظني.', 'بە گاڵتە: «bana vaaz verme».'),
    },
  ]),
];

export const LEX_B21_FAITH: VocabItem[] = [...PRACTICE, ...PLACES_AND_OBJECTS, ...BELIEFS];
