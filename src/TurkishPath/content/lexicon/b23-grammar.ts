import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 23 — the words a learner needs to talk *about* Turkish:
 * `hece` and `vurgu` for the syllable work this app is built on, `ek` for
 * the suffixes everything hangs on, the sentence parts `özne`, `yüklem`,
 * `nesne`, `tümleç`, and the terms for how people actually speak — `şive`,
 * `lehçe`, `aksan`.
 */

const SOUNDS_AND_WORDS: VocabItem[] = [
  ...pack('school', 'a2', 'noun', [
    {
      ...w('hece', 'he-CE', 'مقطع صوتي', 'برگە',
        ['Kitap kelimesi iki heceden oluşur.', 'ki-TAP ke-li-me-Sİ i-Kİ he-ce-DEN o-lu-ŞUR', 'كلمة «kitap» تتكوّن من مقطعين.', 'وشەی «kitap» لە دوو برگە پێک دێت.']),
      note: b('وعليها يقوم النطق التركي: الشدّة تقع على مقطع بعينه.', 'زەختی تورکی لەسەر برگە دادەنرێت.'),
    },
    {
      ...w('sesli harf', 'ses-Lİ harf', 'حرف علّة (صائت)', 'پیتی دەنگدار',
        ['Türkçede sekiz sesli harf vardır.', 'türk-çe-DE se-KİZ ses-Lİ HARF var-DIR', 'في التركية ثمانية حروف علّة.', 'لە تورکیدا هەشت پیتی دەنگدار هەیە.']),
      note: b('اسمها الفنّي «ünlü»؛ وعليها يقوم انسجام الحركات.', 'ناوی زانستی: «ünlü».'),
    },
    {
      ...w('sessiz harf', 'ses-SİZ harf', 'حرف ساكن (صامت)', 'پیتی بێدەنگ',
        ['Bu kelime iki sessiz harfle bitiyor.', 'BU ke-li-ME i-Kİ ses-SİZ harf-LE bi-ti-YOR', 'تنتهي هذه الكلمة بحرفين ساكنين.', 'ئەم وشەیە بە دوو پیتی بێدەنگ کۆتایی دێت.']),
      note: b('اسمها الفنّي «ünsüz».', 'ناوی زانستی: «ünsüz».'),
    },
    w('dil bilgisi', 'DİL bil-gi-si', 'قواعد اللغة', 'ڕێزمان',
      ['Dil bilgisi dersinde zaman ekleri işlendi.', 'DİL bil-gi-si der-sin-DE za-MAN ek-le-Rİ iş-len-Dİ', 'شُرحت لواحق الأزمنة في درس القواعد.', 'لە وانەی ڕێزماندا پاشگرەکانی کات وترانەوە.']),
  ]),
  ...pack('school', 'b1', 'noun', [
    {
      ...w('ek', 'EK', 'لاحقة', 'پاشگر',
        ['Türkçede kelimeler eklerle uzar.', 'türk-çe-DE ke-li-me-LER ek-ler-LE u-ZAR', 'تطول الكلمات في التركية باللواحق.', 'لە تورکیدا وشەکان بە پاشگرەوە درێژ دەبن.']),
      note: b('ومعناها العام «إضافة»: «ek bilgi» معلومة إضافية.', 'واتای گشتی: زیادە، «ek bilgi».'),
    },
    {
      ...w('vurgu', 'vur-GU', 'نبر النطق؛ تشديد', 'زەخت',
        ['Türkçede vurgu genellikle son hecededir.', 'türk-çe-DE vur-GU ge-NEL-lik-le SON he-ce-de-DİR', 'يقع النبر في التركية على المقطع الأخير غالباً.', 'لە تورکیدا زەخت زۆرجار لەسەر برگەی کۆتاییە.']),
      note: b('ومجازياً: «bu noktaya vurgu yaptı» شدّد على هذه النقطة.', 'مەجازی: «vurgu yapmak».'),
    },
    w('telaffuz', 'te-laf-FUZ', 'لفظ، نطق', 'دەربڕین',
      ['Bu kelimenin telaffuzu zor.', 'BU ke-li-me-NİN te-laf-fu-ZU ZOR', 'نطق هذه الكلمة صعب.', 'دەربڕینی ئەم وشەیە قورسە.']),
    {
      ...w('sözcük', 'söz-CÜK', 'كلمة', 'وشە',
        ['Sınavda bilmediğim tek bir sözcük vardı.', 'sı-nav-DA bil-me-di-ĞİM TEK BİR söz-CÜK var-DI', 'كانت في الامتحان كلمة واحدة لا أعرفها.', 'لە تاقیکردنەوەکەدا تەنها یەک وشە هەبوو کە نەمدەزانی.']),
      note: b('الكلمة التركية الأصل في مقابل «kelime» العربية الأصل.', 'وشەی تورکییە لە بری «kelime».'),
    },
  ]),
];

const SENTENCE_PARTS: VocabItem[] = [
  ...pack('school', 'a2', 'noun', [
    {
      ...w('çoğul', 'ço-ĞUL', 'الجمع', 'کۆ',
        ['Ev kelimesinin çoğulu evlerdir.', 'EV ke-li-me-si-NİN ço-ğu-LU ev-ler-DİR', 'جمع كلمة «ev» هو «evler».', 'کۆی وشەی «ev» دەبێتە «evler».']),
      opposite: ['tekil'],
      note: b('يُصاغ باللاحقة «-lar / -ler» حسب انسجام الحركات.', 'بە پاشگری «-lar / -ler».'),
    },
    {
      ...w('tekil', 'te-KİL', 'المفرد', 'تاک',
        ['Bu form tekil, diğeri çoğul.', 'BU FORM te-KİL di-ğe-Rİ ço-ĞUL', 'هذه الصيغة مفرد والأخرى جمع.', 'ئەم شێوەیە تاکە و ئەوی دیکە کۆیە.']),
      opposite: ['çoğul'],
    },
  ]),
  ...pack('school', 'b1', 'noun', [
    w('özne', 'öz-NE', 'الفاعل في الجملة', 'بکەر',
      ['Bu cümlede özne gizli.', 'BU cüm-le-DE öz-NE giz-Lİ', 'الفاعل في هذه الجملة مستتر.', 'لەم ڕستەیەدا بکەر شاراوەیە.']),
    {
      ...w('yüklem', 'yük-LEM', 'المسند (الفعل أو الخبر)', 'کردار',
        ['Türkçede yüklem genellikle cümlenin sonundadır.', 'türk-çe-DE yük-LEM ge-NEL-lik-le cüm-le-NİN so-nun-da-DIR', 'يقع المسند في التركية آخر الجملة غالباً.', 'لە تورکیدا کردار زۆرجار لە کۆتایی ڕستەدایە.']),
      note: b('وهو ما يجعل ترتيب الجملة التركية: فاعل ← مفعول ← فعل.', 'ڕیزبەندی ڕستەی تورکی: بکەر ← بەرکار ← کردار.'),
    },
    {
      ...w('nesne', 'nes-NE', 'المفعول به؛ الشيء', 'بەرکار',
        ['Bu fiil nesne almaz.', 'BU fi-İL nes-NE al-MAZ', 'هذا الفعل لا يأخذ مفعولاً به.', 'ئەم کردارە بەرکار وەرناگرێت.']),
      note: b('ومعناها اليومي «شيء، غرض»: «sert bir nesne».', 'واتای ڕۆژانە: شت، «sert bir nesne».'),
    },
    w('bağlaç', 'bağ-LAÇ', 'أداة ربط، حرف عطف', 'ئامرازی بەستن',
      ['Ve, ama gibi bağlaçlar cümleleri bağlar.', 'VE a-MA gi-Bİ bağ-laç-LAR cüm-le-le-Rİ bağ-LAR', 'أدوات مثل «ve» و«ama» تربط الجمل.', 'ئامرازەکانی بەستن وەک «ve» و «ama» ڕستەکان بەیەکەوە دەبەستن.']),
  ]),
  ...pack('literary', 'b1', 'noun', [
    {
      ...w('deyim', 'de-YİM', 'تعبير اصطلاحي', 'ئیدیۆم',
        ['Bu cümlede bir deyim kullanılmış.', 'BU cüm-le-DE BİR de-YİM kul-la-nıl-MIŞ', 'استُعمل في هذه الجملة تعبير اصطلاحي.', 'لەم ڕستەیەدا ئیدیۆمێک بەکارهاتووە.']),
      note: b('في مقابل «atasözü» المثل الشعبي الذي يحمل حكمة.', 'جیاوازە لە «atasözü».'),
    },
  ]),
  ...pack('school', 'b2', 'adjective', [
    {
      ...w('eşanlamlı', 'e-şan-lam-LI', 'مرادف', 'هاوواتا',
        ['Sözcük ve kelime eşanlamlıdır.', 'söz-CÜK VE ke-li-ME e-şan-lam-lı-DIR', 'كلمتا «sözcük» و«kelime» مترادفتان.', '«sözcük» و «kelime» هاوواتان.']),
      opposite: ['zıt anlamlı'],
    },
    {
      ...w('zıt anlamlı', 'ZIT an-lam-lı', 'مضادّ في المعنى', 'پێچەوانەی واتا',
        ['Uzun ve kısa zıt anlamlı kelimelerdir.', 'u-ZUN VE kı-SA ZIT an-lam-lı ke-li-me-ler-DİR', '«uzun» و«kısa» كلمتان متضادّتان.', '«uzun» و «kısa» پێچەوانەی یەکن.']),
      opposite: ['eşanlamlı'],
    },
    w('aksan', 'ak-SAN', 'لكنة أجنبية في النطق', 'ئاکسان',
      ['Türkçeyi hafif bir aksanla konuşuyor.', 'türk-çe-Yİ ha-FİF BİR ak-san-LA ko-nu-şu-YOR', 'يتكلّم التركية بلكنة خفيفة.', 'بە ئاکسانێکی سووک تورکی قسە دەکات.']),
  ]),
];

const VARIETIES: VocabItem[] = reviewKurdish([
  ...pack('academic', 'b2', 'noun', [
    {
      ...w('çekim', 'çe-KİM', 'تصريف الفعل أو الاسم', 'کێشانەوەی کردار',
        ['Fiil çekimini tablo hâlinde öğrendik.', 'fi-İL çe-ki-mi-Nİ tab-LO hâ-lin-DE öğ-ren-DİK', 'تعلّمنا تصريف الفعل في جدول.', 'کێشانەوەی کردارمان بە شێوەی خشتە فێر بوو.']),
      note: b('وللكلمة معانٍ أخرى: «film çekimi» التصوير، «yer çekimi» الجاذبية.', 'واتای دیکە: «film çekimi»، «yer çekimi».'),
    },
  ]),
  ...pack('academic', 'c1', 'noun', [
    w('tümleç', 'tüm-LEÇ', 'المكمّل في الجملة', 'تەواوکەر',
      ['Öğretmen cümledeki tümleçleri buldurdu.', 'öğ-ret-MEN cüm-le-de-Kİ tüm-leç-le-Rİ bul-dur-DU', 'جعل المعلّم الطلاب يجدون مكمّلات الجملة.', 'مامۆستاکە تەواوکەرەکانی ڕستەی دۆزییەوە.']),
    {
      ...w('lehçe', 'leh-ÇE', 'لهجة (فرع من اللغة)', 'زاراوە',
        ['Azerbaycan Türkçesi ayrı bir lehçe sayılır.', 'a-zer-bay-CAN türk-çe-Sİ ay-RI BİR leh-ÇE sa-yı-LIR', 'تُعدّ التركية الأذربيجانية لهجة مستقلّة.', 'تورکیی ئازەربایجانی بە زاراوەیەکی جیاواز دادەنرێت.']),
      note: b('أوسع من «şive»: فرع من اللغة لا مجرّد فرق في النطق.', 'فراوانترە لە «şive».'),
    },
    w('şive', 'şi-VE', 'لكنة محلية', 'شێوەزار',
      ['Karadeniz şivesiyle konuşuyor.', 'ka-RA-de-niz şi-ve-siy-LE ko-nu-şu-YOR', 'يتكلّم بلكنة منطقة البحر الأسود.', 'بە شێوەزاری دەریای ڕەش قسە دەکات.']),
  ]),
], 'Sorani grammatical terminology differs between school traditions');

export const LEX_B23_GRAMMAR: VocabItem[] = [...SOUNDS_AND_WORDS, ...SENTENCE_PARTS, ...VARIETIES];
