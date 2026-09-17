import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 19 — the bathroom shelf and the cleaning cupboard: personal
 * care (`saç kremi`, `tıraş bıçağı`, `nemlendirici`, `cımbız`), make-up
 * (`ruj`, `oje`, `makyaj`), and cleaning supplies (`çamaşır suyu`,
 * `yumuşatıcı`, `leke çıkarıcı`, `faraş`). Several compounds here do not
 * mean what their parts suggest, and the notes say so.
 */

const CARE: VocabItem[] = [
  ...pack('house', 'a2', 'noun', [
    w('saç kremi', 'SAÇ kre-mi', 'بلسم الشعر', 'کرێمی قژ',
      ['Şampuandan sonra saç kremi kullanıyorum.', 'şam-pu-an-DAN SON-ra SAÇ kre-mi kul-la-nı-YO-rum', 'أستعمل البلسم بعد الشامبو.', 'دوای شامپۆ کرێمی قژ بەکاردێنم.']),
  ]),
  ...pack('house', 'b1', 'noun', [
    {
      ...w('saç kurutma makinesi', 'SAÇ ku-rut-ma ma-ki-ne-si', 'مجفّف الشعر', 'ئامێری وشککردنەوەی قژ',
        ['Otel odasında saç kurutma makinesi yoktu.', 'o-TEL o-da-sın-DA SAÇ ku-rut-ma ma-ki-ne-Sİ YOK-tu', 'لم يكن في غرفة الفندق مجفّف شعر.', 'لە ژووری هۆتێلەکەدا ئامێری وشککردنەوەی قژ نەبوو.']),
      note: b('يُقال في الكلام «fön makinesi».', 'لە قسەدا: «fön makinesi».'),
    },
    {
      ...w('tıraş bıçağı', 'tı-RAŞ bı-ça-ğı', 'شفرة الحلاقة', 'تیغی تاشین',
        ['Yeni bir tıraş bıçağı almam lazım.', 'ye-Nİ BİR tı-RAŞ bı-ça-ğı al-MAM la-ZIM', 'يجب أن أشتري شفرة حلاقة جديدة.', 'پێویستە تیغێکی تاشینی نوێ بکڕم.']),
      note: b('ومنه «tıraş olmak» يحلق ذقنه.', '«tıraş olmak» = ڕیش تاشین.'),
    },
    w('deodorant', 'de-o-do-RANT', 'مزيل العرق', 'دیۆدۆرانت',
      ['Spor çantama deodorant koymayı unuttum.', 'SPOR çan-ta-MA de-o-do-RANT koy-ma-YI u-nut-TUM', 'نسيت أن أضع مزيل العرق في حقيبة الرياضة.', 'بیرم چوو دیۆدۆرانت بخەمە ناو جانتای وەرزشەکەم.']),
    w('tırnak makası', 'tır-NAK ma-ka-sı', 'مقصّ الأظافر', 'مەقەستی نینۆک',
      ['Tırnak makasını banyo dolabına koydum.', 'tır-NAK ma-ka-sı-NI BAN-yo do-la-bı-NA koy-DUM', 'وضعت مقصّ الأظافر في خزانة الحمّام.', 'مەقەستی نینۆکەکەم خستە ناو دۆڵابی حەمامەکە.']),
  ]),
  ...pack('house', 'b2', 'noun', [
    w('cımbız', 'cım-BIZ', 'ملقط', 'مووچن',
      ['Parmağıma batan dikeni cımbızla çıkardım.', 'par-ma-ğı-MA ba-TAN di-ke-Nİ cım-bız-LA çı-kar-DIM', 'أخرجت الشوكة من إصبعي بالملقط.', 'دڕکەکەی پەنجەمم بە مووچن دەرهێنا.']),
  ]),
  ...pack('shopping', 'a2', 'noun', [
    w('parfüm', 'par-FÜM', 'عطر', 'عەتر',
      ['Annemin doğum günü için parfüm aldım.', 'an-ne-MİN do-ĞUM gü-NÜ i-ÇİN par-FÜM al-DIM', 'اشتريت عطراً لعيد ميلاد أمي.', 'بۆ ڕۆژی لەدایکبوونی دایکم عەترم کڕی.']),
    w('makyaj', 'mak-YAJ', 'مكياج', 'مکیاج',
      ['Düğün için makyaj yaptırdı.', 'dü-ĞÜN i-ÇİN mak-YAJ yap-tır-DI', 'وضعت المكياج عند مختصّة من أجل العرس.', 'بۆ ئاهەنگی هاوسەرگیرییەکە مکیاجی بۆ کرا.']),
  ]),
  ...pack('shopping', 'b1', 'noun', [
    w('ruj', 'RUJ', 'أحمر الشفاه', 'سووراو',
      ['Kırmızı ruj ona çok yakışıyor.', 'kır-mı-ZI RUJ o-NA ÇOK ya-kı-şı-YOR', 'أحمر الشفاه الأحمر يليق بها كثيراً.', 'سووراوی سوور زۆر لێی دێت.']),
    w('oje', 'o-JE', 'طلاء الأظافر', 'بۆیەی نینۆک',
      ['Tırnaklarına pembe oje sürdü.', 'tır-nak-la-rı-NA pem-BE o-JE sür-DÜ', 'طلت أظافرها بطلاء وردي.', 'بۆیەی نینۆکی پەمەیی لە نینۆکەکانی دا.']),
  ]),
  ...pack('health', 'b2', 'noun', [
    w('nemlendirici', 'nem-len-di-ri-Cİ', 'مرطّب', 'کرێمی شێدارکەرەوە',
      ['Kışın cildim kurumasın diye nemlendirici sürüyorum.', 'KI-şın cil-DİM ku-RU-ma-sın di-YE nem-len-di-ri-Cİ sü-rü-YO-rum', 'أضع المرطّب في الشتاء كي لا تجفّ بشرتي.', 'لە زستاندا کرێمی شێدارکەرەوە لێدەدەم بۆ ئەوەی پێستم وشک نەبێت.']),
  ]),
];

const CLEANING: VocabItem[] = [
  ...pack('house', 'a2', 'noun', [
    w('çöp torbası', 'ÇÖP tor-ba-sı', 'كيس القمامة', 'کیسەی زبڵ',
      ['Çöp torbasını çıkarırken yırtıldı.', 'ÇÖP tor-ba-sı-NI çı-ka-rır-KEN yır-tıl-DI', 'تمزّق كيس القمامة وأنا أخرجه.', 'کیسەی زبڵەکە کاتی دەرهێنان دڕا.']),
    w('sünger', 'sün-GER', 'إسفنجة', 'ئیسفەنج',
      ['Masayı ıslak bir süngerle sildim.', 'ma-sa-YI ıs-LAK BİR sün-ger-LE sil-DİM', 'مسحت الطاولة بإسفنجة مبلّلة.', 'مێزەکەم بە ئیسفەنجێکی تەڕ پاک کردەوە.']),
  ]),
  ...pack('house', 'b1', 'noun', [
    {
      ...w('çamaşır suyu', 'ça-ma-ŞIR su-yu', 'مُبيّض (كلور)', 'کلۆر',
        ['Banyoyu çamaşır suyuyla temizledim.', 'ban-yo-YU ça-ma-ŞIR su-yuy-LA te-miz-le-DİM', 'نظّفت الحمّام بالمبيّض.', 'حەمامەکەم بە کلۆر پاک کردەوە.']),
      note: b('ليس «ماء الغسيل» بل مادّة التبييض المعروفة بالكلور.', 'مەبەست کلۆرە، نەک ئاوی جلشوشتن.'),
    },
    w('yumuşatıcı', 'yu-mu-şa-tı-CI', 'منعّم الأقمشة', 'نەرمکەرەوەی جل',
      ['Çamaşırlara biraz yumuşatıcı ekle.', 'ça-ma-şır-la-RA bi-RAZ yu-mu-şa-tı-CI ek-LE', 'أضف قليلاً من منعّم الأقمشة إلى الغسيل.', 'کەمێک نەرمکەرەوە بخە ناو جلەکان.']),
    w('toz bezi', 'TOZ be-zi', 'قماشة الغبار', 'پەڕۆی تۆز',
      ['Rafları toz beziyle sildim.', 'raf-la-RI TOZ be-ziy-LE sil-DİM', 'مسحت الرفوف بقماشة الغبار.', 'ڕەفەکانم بە پەڕۆی تۆز پاک کردەوە.']),
    w('ütü masası', 'ü-TÜ ma-sa-sı', 'طاولة الكيّ', 'مێزی ئوتو',
      ['Ütü masasını yatak odasına kurdum.', 'ü-TÜ ma-sa-sı-NI ya-TAK o-da-sı-NA kur-DUM', 'نصبت طاولة الكيّ في غرفة النوم.', 'مێزی ئوتوکەم لە ژووری نووستندا دانا.']),
  ]),
  ...pack('house', 'b1', 'verb', [
    {
      ...w('tıkanmak', 'tı-kan-MAK', 'ينسدّ', 'گیران',
        ['Lavabo tıkandı, tesisatçı çağırmamız lazım.', 'la-va-BO tı-kan-DI te-si-sat-ÇI ça-ğır-ma-MIZ la-ZIM', 'انسدّت المغسلة، يجب أن نستدعي السبّاك.', 'دەستشۆرەکە گیرا، پێویستە بانگی بۆریچی بکەین.']),
      note: b('للأنف أيضاً: «burnum tıkandı» انسدّ أنفي.', 'بۆ لووتیش: «burnum tıkandı».'),
    },
  ]),
  ...pack('house', 'b2', 'noun', [
    w('leke çıkarıcı', 'le-KE çı-ka-rı-cı', 'مزيل البقع', 'پەڵەلابەر',
      ['Kahve lekesi leke çıkarıcıyla hemen çıktı.', 'kah-VE le-ke-Sİ le-KE çı-ka-rı-cıy-LA he-MEN çık-TI', 'زالت بقعة القهوة فوراً بمزيل البقع.', 'پەڵەی قاوەکە بە پەڵەلابەر دەستبەجێ لاچوو.']),
  ]),
  ...reviewKurdish(pack('house', 'b2', 'noun', [
    w('faraş', 'fa-RAŞ', 'مجرود، رفّاش', 'خاکەناز',
      ['Kırılan camları süpürge ve faraşla topladım.', 'kı-rı-LAN cam-la-RI sü-pür-GE VE fa-raş-LA top-la-DIM', 'جمعت الزجاج المكسور بالمكنسة والمجرود.', 'شووشە شکاوەکانم بە گسک و خاکەناز کۆکردەوە.']),
  ]), 'regional Sorani word for "dustpan"'),
];

export const LEX_B19_CARE_CLEANING: VocabItem[] = [...CARE, ...CLEANING];
