import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 23 — writing Turkish down: the alphabet and its two cases,
 * the punctuation marks by name (`virgül`, `soru işareti`, `tırnak
 * işareti`, `kesme işareti` — the apostrophe that separates suffixes from
 * proper nouns), and what a text is made of on the page: `paragraf`,
 * `başlık`, `dipnot`, `taslak`.
 */

const ALPHABET: VocabItem[] = [
  ...pack('school', 'a2', 'noun', [
    {
      ...w('alfabe', 'al-fa-BE', 'أبجدية', 'ئەلفوبێ',
        ['Türk alfabesinde yirmi dokuz harf var.', 'TÜRK al-fa-be-sin-DE yir-Mİ do-KUZ HARF VAR', 'في الأبجدية التركية تسعة وعشرون حرفاً.', 'لە ئەلفوبێی تورکیدا بیست و نۆ پیت هەیە.']),
      note: b('كُتبت التركية بالحروف اللاتينية منذ 1928.', 'لە ١٩٢٨ەوە بە پیتی لاتینی دەنووسرێت.'),
    },
    {
      ...w('büyük harf', 'bü-YÜK harf', 'حرف كبير', 'پیتی گەورە',
        ['Cümleye büyük harfle başlanır.', 'cüm-le-YE bü-YÜK harf-LE baş-la-NIR', 'تُبدأ الجملة بحرف كبير.', 'ڕستە بە پیتی گەورە دەست پێدەکات.']),
      opposite: ['küçük harf'],
      note: b('انتبه: كبير «I» صغيره «ı»، وكبير «İ» صغيره «i».', 'ئاگاداربە: «I → ı»، «İ → i».'),
    },
    {
      ...w('küçük harf', 'kü-ÇÜK harf', 'حرف صغير', 'پیتی بچووک',
        ['Adres satırını küçük harfle yazdı.', 'ad-RES sa-tı-rı-NI kü-ÇÜK harf-LE yaz-DI', 'كتب سطر العنوان بحروف صغيرة.', 'دێڕی ناونیشانەکەی بە پیتی بچووک نووسی.']),
      opposite: ['büyük harf'],
    },
    w('paragraf', 'pa-rag-RAF', 'فقرة', 'بڕگە',
      ['Her paragrafta bir ana fikir olur.', 'HER pa-rag-raf-TA BİR A-na fi-KİR o-LUR', 'في كل فقرة فكرة رئيسية.', 'لە هەر بڕگەیەکدا بیرۆکەیەکی سەرەکی هەیە.']),
    {
      ...w('başlık', 'baş-LIK', 'عنوان', 'سەردێڕ',
        ['Yazının başlığı çok dikkat çekici.', 'ya-zı-NIN baş-lı-ĞI ÇOK dik-KAT çe-ki-Cİ', 'عنوان المقال لافت جداً.', 'سەردێڕی نووسینەکە زۆر سەرنجڕاکێشە.']),
      note: b('ولها معنى آخر: غطاء الرأس؛ ومنه «başlık parası» مهر العروس في العرف القديم.', 'واتای دیکە: کڵاو؛ «başlık parası».'),
    },
  ]),
];

const PUNCTUATION: VocabItem[] = [
  ...pack('school', 'a2', 'noun', [
    w('virgül', 'vir-GÜL', 'فاصلة', 'کۆما',
      ['Sayıları virgülle ayırdı.', 'sa-yı-la-RI vir-gül-LE a-yır-DI', 'فصل الأرقام بفواصل.', 'ژمارەکانی بە کۆما لێک جیا کردەوە.']),
    {
      ...w('soru işareti', 'so-RU i-şa-re-ti', 'علامة استفهام', 'هێمای پرسیار',
        ['Cümlenin sonuna soru işareti koymayı unutma.', 'cüm-le-NİN so-nu-NA so-RU i-şa-re-ti koy-ma-YI u-NUT-ma', 'لا تنسَ وضع علامة استفهام في آخر الجملة.', 'لەبیرت نەچێت لە کۆتایی ڕستەکەدا هێمای پرسیار دابنێیت.']),
      note: b('ومجازياً: «soru işareti bırakmak» يترك علامة استفهام، أي شكّاً.', 'مەجازی: «soru işareti bırakmak».'),
    },
  ]),
  ...pack('school', 'b1', 'noun', [
    w('tırnak işareti', 'tır-NAK i-şa-re-ti', 'علامة التنصيص', 'هێمای دووانە',
      ['Alıntıyı tırnak işareti içine aldı.', 'a-lın-tı-YI tır-NAK i-şa-re-ti i-çi-NE al-DI', 'وضع الاقتباس بين علامتَي تنصيص.', 'وتەکەی خستە ناو هێمای دووانەوە.']),
    {
      ...w('parantez', 'pa-ran-TEZ', 'قوسان', 'کەوانە',
        ['Açıklamayı parantez içinde yazdı.', 'a-çık-la-ma-YI pa-ran-TEZ i-çin-DE yaz-DI', 'كتب التوضيح بين قوسين.', 'ڕوونکردنەوەکەی لەناو کەوانەدا نووسی.']),
      note: b('«parantez açmak» يستطرد في الكلام.', '«parantez açmak» = لادان لە بابەت.'),
    },
  ]),
  ...pack('school', 'b2', 'noun', [
    {
      ...w('imla', 'im-LA', 'الإملاء، رسم الكلمات', 'ڕێنووس',
        ['Yazıda birkaç imla hatası var.', 'ya-zı-DA bir-KAÇ im-LA ha-ta-SI VAR', 'في النصّ بضعة أخطاء إملائية.', 'لە نووسینەکەدا چەند هەڵەیەکی ڕێنووس هەیە.']),
      note: b('ويُقال لها «yazım» أيضاً؛ ومرجعها «Yazım Kılavuzu».', 'هەروەها «yazım».'),
    },
    w('noktalama', 'nok-ta-la-MA', 'علامات الترقيم', 'خاڵبەندی',
      ['Noktalama işaretleri anlamı değiştirir.', 'nok-ta-la-MA i-şa-ret-le-Rİ an-la-MI de-ğiş-ti-RİR', 'علامات الترقيم تغيّر المعنى.', 'هێماکانی خاڵبەندی واتا دەگۆڕن.']),
    {
      ...w('ünlem', 'ün-LEM', 'التعجّب؛ علامة التعجّب', 'هێمای سەرسوڕمان',
        ['Cümleyi ünlemle bitirmiş.', 'cüm-le-Yİ ün-lem-LE bi-tir-MİŞ', 'أنهى الجملة بعلامة تعجّب.', 'ڕستەکەی بە هێمای سەرسوڕمان کۆتایی هێناوە.']),
      note: b('وهي اسم نوع الكلمة أيضاً: «ah», «eyvah» كلمات تعجّب.', 'هەروەها جۆری وشە: «ah»، «eyvah».'),
    },
    {
      ...w('kesme işareti', 'kes-ME i-şa-re-ti', 'الفاصلة العليا (الأبوستروف)', 'هێمای بڕین',
        ['Özel adlara gelen ekler kesme işaretiyle ayrılır.', 'ö-ZEL ad-la-RA ge-LEN ek-LER kes-ME i-şa-re-tiy-LE ay-rı-LIR', 'تُفصل اللواحق عن أسماء الأعلام بالفاصلة العليا.', 'پاشگرەکان لە ناوی تایبەت بە هێمای بڕین جیا دەکرێنەوە.']),
      note: b('مثل «Ankara’da» و«Ali’nin»، وهي قاعدة يخطئ فيها المتعلّمون كثيراً.', 'وەک «Ankara’da»، «Ali’nin».'),
    },
  ]),
];

const DRAFTS: VocabItem[] = [
  ...pack('work', 'b2', 'noun', [
    {
      ...w('taslak', 'tas-LAK', 'مسوّدة، تصوّر أوّلي', 'ڕەشنووس',
        ['Raporun ilk taslağını gönderdim.', 'ra-po-RUN İLK tas-la-ğı-NI gön-der-DİM', 'أرسلت المسوّدة الأولى للتقرير.', 'یەکەم ڕەشنووسی ڕاپۆرتەکەم نارد.']),
      note: b('وتُقال لمشروع القانون قبل إقراره: «yasa taslağı».', '«yasa taslağı» = پڕۆژەی یاسا.'),
    },
  ]),
  ...reviewKurdish([
    ...pack('academic', 'c1', 'noun', [
      w('dipnot', 'DİP-not', 'حاشية، هامش', 'پەراوێز',
        ['Kaynağı dipnotta belirtti.', 'kay-na-ĞI dip-not-TA be-lirt-Tİ', 'ذكر المصدر في الحاشية.', 'سەرچاوەکەی لە پەراوێزدا دیاری کرد.']),
    ]),
    ...pack('literary', 'c1', 'noun', [
      {
        ...w('müsvedde', 'müs-ved-DE', 'مسوّدة مكتوبة بخطّ اليد', 'ڕەشنووسی دەستنووس',
          ['Şair müsveddelerini hiç atmazmış.', 'şa-İR müs-ved-de-le-ri-Nİ HİÇ at-maz-MIŞ', 'يُقال إن الشاعر لم يكن يرمي مسوّداته أبداً.', 'دەڵێن شاعیرەکە هەرگیز ڕەشنووسەکانی فڕێ نەدەدا.']),
        note: b('في مقابل «taslak» التي تُقال للمشاريع والخطط أيضاً.', 'جیاوازە لە «taslak».'),
      },
    ]),
  ], 'Sorani editorial terms vary between publishing traditions'),
];

export const LEX_B23_WRITING: VocabItem[] = [...ALPHABET, ...PUNCTUATION, ...DRAFTS];
