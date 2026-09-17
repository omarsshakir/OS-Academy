import type { VocabItem } from '@/TurkishPath/types/content';
import { needsReview, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 01 — the home.
 *
 * The curriculum could name the rooms but not what is in them: a student could
 * say `mutfak` and not `tencere`'s neighbours `tepsi`, `kase`, `çaydanlık`; could
 * say `ev` and not `kiracı` or `ev sahibi`, the two words every renting student
 * needs in their first week.
 *
 * Kurdish note: household loanwords are where Sorani usage splits most by
 * region (a radiator, a mop, a lighter each have two or three names), so those
 * entries carry an explicit review flag rather than a confident single answer.
 */
const KU_REGIONAL = needsReview('Household loanword — Sorani usage varies by region; needs a native reader.');

const A1: VocabItem[] = pack('house', 'a1', 'noun', [
  w('oturma odası', 'o-tur-MA o-da-sı', 'غرفة الجلوس', 'ژووری دانیشتن',
    ['Misafirler oturma odasında.', 'mi-sa-fir-LER o-tur-MA o-da-sın-DA', 'الضيوف في غرفة الجلوس.', 'میوانەکان لە ژووری دانیشتندان.']),
  w('yatak odası', 'ya-TAK o-da-sı', 'غرفة النوم', 'ژووری نوستن',
    ['Yatak odası çok küçük.', 'ya-TAK o-da-SI ÇOK kü-ÇÜK', 'غرفة النوم صغيرة جداً.', 'ژووری نوستن زۆر بچووکە.']),
  w('duvar', 'du-VAR', 'جدار', 'دیوار',
    ['Duvarlar beyaza boyandı.', 'du-var-LAR be-ya-ZA bo-yan-DI', 'طُليت الجدران باللون الأبيض.', 'دیوارەکان بە سپی بۆیاخ کران.']),
  w('lamba', 'lam-BA', 'مصباح', 'چرا',
    ['Lambayı kapat, lütfen.', 'lam-ba-YI ka-PAT lüt-FEN', 'أطفئ المصباح من فضلك.', 'چراکە بکوژێنەوە، تکایە.']),
  w('diş fırçası', 'DİŞ fır-ça-sı', 'فرشاة أسنان', 'فڵچەی ددان',
    ['Yeni bir diş fırçası aldım.', 'ye-Nİ BİR DİŞ fır-ça-SI al-DIM', 'اشتريت فرشاة أسنان جديدة.', 'فڵچەیەکی ددانی نوێم کڕی.']),
  {
    ...w('duş', 'DUŞ', 'دُش، استحمام', 'دووش',
      ['Sabahları duş alırım.', 'sa-bah-la-RI DUŞ a-lı-RIM', 'أستحمّ صباحاً.', 'بەیانیان دووش دەگرم.']),
    collocations: ['duş almak', 'duşa girmek'],
  },
]);

const A2: VocabItem[] = pack('house', 'a2', 'noun', [
  w('tavan', 'ta-VAN', 'سقف', 'بنمیچ',
    ['Tavan çok yüksek.', 'ta-VAN ÇOK yük-SEK', 'السقف عالٍ جداً.', 'بنمیچەکە زۆر بەرزە.']),
  w('zemin', 'ze-MİN', 'أرضية', 'زەوی',
    ['Zemin ıslak, dikkat et.', 'ze-MİN ıs-LAK dik-KAT ET', 'الأرضية مبلّلة، انتبه.', 'زەوییەکە تەڕە، ئاگاداربە.']),
  {
    ...w('kilit', 'ki-LİT', 'قفل', 'قوفڵ',
      ['Kapının kilidi bozuk.', 'ka-pı-NIN ki-li-Dİ bo-ZUK', 'قفل الباب معطّل.', 'قوفڵی دەرگاکە خراپە.']),
    collocations: ['kapı kilidi', 'kilidi açmak'],
  },
  w('kanepe', 'ka-ne-PE', 'أريكة', 'قەنەفە',
    ['Kanepede uyuya kaldım.', 'ka-ne-pe-DE u-yu-YA kal-DIM', 'غفوت على الأريكة.', 'لەسەر قەنەفەکە خەوم لێکەوت.']),
  {
    ...w('raf', 'RAF', 'رفّ', 'ڕەف',
      ['Kitapları rafa diz.', 'ki-tap-la-RI ra-FA DİZ', 'رتّب الكتب على الرفّ.', 'کتێبەکان لەسەر ڕەفەکە ڕیز بکە.']),
    collocations: ['kitap rafı', 'rafa koymak'],
  },
  {
    ...w('çekmece', 'çek-me-CE', 'دُرج', 'چەکمەجە',
      ['Makas üst çekmecede.', 'ma-KAS ÜST çek-me-ce-DE', 'المقصّ في الدرج العلوي.', 'مقەستەکە لە چەکمەجەی سەرەوەدایە.']),
    review: KU_REGIONAL,
  },
  {
    ...w('çarşaf', 'çar-ŞAF', 'شرشف، ملاءة', 'چەرچەف',
      ['Çarşafları değiştirdim.', 'çar-şaf-la-RI de-ğiş-tir-DİM', 'غيّرت الشراشف.', 'چەرچەفەکانم گۆڕی.']),
    review: KU_REGIONAL,
  },
  w('kilim', 'ki-LİM', 'بساط منسوج', 'بەڕە',
    ['Yere eski bir kilim serdik.', 'ye-RE es-Kİ BİR ki-LİM ser-DİK', 'فرشنا على الأرض بساطاً قديماً.', 'بەڕەیەکی کۆنمان لەسەر زەوی ڕاخست.']),
  w('kablo', 'kab-LO', 'كابل، سلك', 'وایەر',
    ['Kablo çok kısa.', 'kab-LO ÇOK kı-SA', 'الكابل قصير جداً.', 'وایەرەکە زۆر کورتە.']),
  w('mikrodalga', 'mik-ro-dal-GA', 'فرن الميكروويف', 'مایکرۆوەیڤ',
    ['Yemeği mikrodalgada ısıttım.', 'ye-me-Ğİ mik-ro-dal-ga-DA ı-sıt-TIM', 'سخّنت الطعام في الميكروويف.', 'خواردنەکەم لە مایکرۆوەیڤەکەدا گەرم کردەوە.']),
  w('çamaşır makinesi', 'ça-ma-ŞIR ma-ki-ne-si', 'غسّالة ملابس', 'جلشۆر',
    ['Çamaşır makinesi çok ses yapıyor.', 'ça-ma-ŞIR ma-ki-ne-Sİ ÇOK SES ya-pı-YOR', 'الغسّالة تُصدر ضجيجاً كثيراً.', 'جلشۆرەکە زۆر دەنگ دەکات.']),
  w('bulaşık makinesi', 'bu-la-ŞIK ma-ki-ne-si', 'جلّاية الصحون', 'قاپشۆر',
    ['Bulaşık makinesini boşaltır mısın?', 'bu-la-ŞIK ma-ki-ne-si-Nİ bo-şal-TIR mı-SIN', 'هل تفرغ جلّاية الصحون؟', 'قاپشۆرەکە بەتاڵ دەکەیتەوە؟']),
  w('elektrik süpürgesi', 'e-lek-TRİK sü-pür-ge-si', 'مكنسة كهربائية', 'گسکی کارەبایی',
    ['Elektrik süpürgesi bozuldu.', 'e-lek-TRİK sü-pür-ge-Sİ bo-zul-DU', 'تعطّلت المكنسة الكهربائية.', 'گسکە کارەباییەکە تێکچوو.']),
  {
    ...w('paspas', 'pas-PAS', 'ممسحة الأرض', 'گسکی تەڕ',
      ['Mutfağı paspasla sildim.', 'mut-fa-ĞI pas-pas-LA sil-DİM', 'مسحت المطبخ بالممسحة.', 'چێشتخانەکەم بە گسکی تەڕ پاک کردەوە.']),
    review: KU_REGIONAL,
  },
  w('tarak', 'ta-RAK', 'مشط', 'شانە',
    ['Tarağını unutma.', 'ta-ra-ğı-NI u-NUT-ma', 'لا تنسَ مشطك.', 'شانەکەت لەبیر مەکە.']),
  w('lavabo', 'la-va-BO', 'مغسلة', 'دەستشۆر',
    ['Lavabo tıkandı.', 'la-va-BO tı-kan-DI', 'انسدّت المغسلة.', 'دەستشۆرەکە گیرا.']),
  w('küvet', 'kü-VET', 'حوض الاستحمام', 'بانیۆ',
    ['Küveti suyla doldurdum.', 'kü-ve-Tİ suy-LA dol-dur-DUM', 'ملأت حوض الاستحمام بالماء.', 'بانیۆکەم پڕ ئاو کرد.']),
  w('çöp kutusu', 'ÇÖP ku-tu-su', 'سلّة المهملات', 'سەبەتەی زبڵ',
    ['Kâğıdı çöp kutusuna at.', 'kâ-ğı-DI ÇÖP ku-tu-su-NA AT', 'ارمِ الورقة في سلّة المهملات.', 'کاغەزەکە فڕێ بدە ناو سەبەتەی زبڵەکە.']),
  w('kase', 'ka-SE', 'زبدية، وعاء', 'کاسە',
    ['Bir kase çorba içtim.', 'BİR ka-SE çor-BA iç-TİM', 'شربت زبدية من الحساء.', 'کاسەیەک شۆربام خوارد.']),
  w('çaydanlık', 'çay-dan-LIK', 'غلّاية الماء', 'کتری',
    ['Çaydanlığı ocağa koy.', 'çay-dan-lı-ĞI o-ca-ĞA KOY', 'ضع الغلّاية على الموقد.', 'کترییەکە بخە سەر ئاگردانەکە.']),
  {
    ...w('tepsi', 'tep-Sİ', 'صينية', 'سینی',
      ['Çayları tepsiyle getirdi.', 'çay-la-RI tep-siy-LE ge-tir-Dİ', 'أحضر الشاي على صينية.', 'چاکانی بە سینییەوە هێنا.']),
    collocations: ['çay tepsisi'],
  },
  w('saksı', 'sak-SI', 'أصيص الزرع', 'گوڵدان',
    ['Saksıdaki çiçekleri suladım.', 'sak-sı-da-Kİ çi-çek-le-Rİ su-la-DIM', 'سقيت الأزهار التي في الأصيص.', 'ئاوم دا بە گوڵەکانی گوڵدانەکە.']),
  {
    ...w('çatı', 'ça-TI', 'سطح المبنى', 'سەربان',
      ['Çatıdan su akıyor.', 'ça-tı-DAN SU a-kı-YOR', 'يتسرّب الماء من السطح.', 'ئاو لە سەربانەکەوە دەتکێت.']),
    collocations: ['çatı katı'],
  },
  w('bodrum', 'bod-RUM', 'قبو', 'ژێرزەمین',
    ['Eski eşyalar bodrumda duruyor.', 'es-Kİ eş-ya-LAR bod-rum-DA du-ru-YOR', 'الأغراض القديمة موضوعة في القبو.', 'کەلوپەلە کۆنەکان لە ژێرزەمینەکەدان.']),
  w('ev sahibi', 'EV sa-hi-bi', 'صاحب البيت، المؤجِّر', 'خاوەن ماڵ',
    ['Ev sahibi kirayı artırdı.', 'EV sa-hi-Bİ ki-ra-YI ar-tır-DI', 'رفع صاحب البيت الإيجار.', 'خاوەن ماڵەکە کرێکەی زیاد کرد.']),
  w('kiracı', 'ki-ra-CI', 'مستأجِر', 'کرێچی',
    ['Yeni kiracılar yarın taşınıyor.', 'ye-Nİ ki-ra-cı-LAR ya-RIN ta-şı-nı-YOR', 'ينتقل المستأجرون الجدد غداً.', 'کرێچییە نوێیەکان سبەینێ دەگوازنەوە.']),
  {
    ...w('mobilya', 'mo-bil-YA', 'أثاث', 'کەلوپەلی ناوماڵ',
      ['Evin mobilyaları çok eski.', 'e-VİN mo-bil-ya-la-RI ÇOK es-Kİ', 'أثاث البيت قديم جداً.', 'کەلوپەلی ناوماڵەکە زۆر کۆنن.']),
    collocations: ['mobilya mağazası'],
  },
  w('sehpa', 'seh-PA', 'طاولة صغيرة', 'مێزی بچووک',
    ['Kumandayı sehpanın üstüne koydum.', 'ku-man-da-YI seh-pa-NIN üs-tü-NE koy-DUM', 'وضعت جهاز التحكم على الطاولة الصغيرة.', 'ڕیمۆتەکەم لەسەر مێزە بچووکەکە دانا.']),
  w('gardırop', 'gar-dı-ROP', 'خزانة الملابس', 'دۆڵابی جل',
    ['Kışlıkları gardıroba kaldırdım.', 'kış-lık-la-RI gar-dı-ro-BA kal-dır-DIM', 'رفعت الملابس الشتوية إلى الخزانة.', 'جلە زستانییەکانم خستە دۆڵابەکەوە.']),
  w('avize', 'a-vi-ZE', 'ثريّا', 'چلچرا',
    ['Salonda büyük bir avize var.', 'sa-lon-DA bü-YÜK BİR a-vi-ZE VAR', 'في الصالون ثريّا كبيرة.', 'لە هۆڵەکەدا چلچرایەکی گەورە هەیە.']),
  {
    ...w('kalorifer', 'ka-lo-ri-FER', 'التدفئة المركزية', 'گەرمکەرەوەی ناوەندی',
      ['Kalorifer yanmıyor, ev soğuk.', 'ka-lo-ri-FER YAN-mı-yor EV so-ĞUK', 'التدفئة لا تعمل، البيت بارد.', 'گەرمکەرەوەکە کار ناکات، ماڵەکە ساردە.']),
    review: KU_REGIONAL,
  },
  {
    ...w('klima', 'kli-MA', 'مكيّف الهواء', 'فێنککەرەوە',
      ['Klimayı biraz açar mısın?', 'kli-ma-YI bi-RAZ a-ÇAR mı-SIN', 'هل تشغّل المكيّف قليلاً؟', 'فێنککەرەوەکە کەمێک دادەگیرسێنیت؟']),
    collocations: ['klimayı açmak'],
    review: KU_REGIONAL,
  },
  w('vantilatör', 'van-ti-la-TÖR', 'مروحة', 'پانکە',
    ['Vantilatör odayı serinletiyor.', 'van-ti-la-TÖR o-da-YI se-rin-le-ti-YOR', 'المروحة تبرّد الغرفة.', 'پانکەکە ژوورەکە فێنک دەکاتەوە.']),
  w('soba', 'so-BA', 'مدفأة', 'سۆبە',
    ['Köyde evleri sobayla ısıtıyorlar.', 'köy-DE ev-le-Rİ so-bay-LA ı-sı-tı-YOR-lar', 'في القرية يدفّئون البيوت بالمدفأة.', 'لە گوند ماڵەکان بە سۆبە گەرم دەکەنەوە.']),
  {
    ...w('mum', 'MUM', 'شمعة', 'مۆم',
      ['Elektrik kesilince mum yaktık.', 'e-lek-TRİK ke-si-lin-CE MUM yak-TIK', 'عندما انقطعت الكهرباء أشعلنا شمعة.', 'کاتێک کارەبا بڕا مۆممان داگیرساند.']),
    collocations: ['mum yakmak'],
  },
  w('kibrit', 'kib-RİT', 'عود ثقاب', 'شقارتە',
    ['Kibritin var mı?', 'kib-ri-TİN VAR mı', 'هل معك أعواد ثقاب؟', 'شقارتەت پێیە؟']),
  {
    ...w('çakmak', 'çak-MAK', 'ولّاعة', 'فەندەک',
      ['Çakmağımı kaybettim.', 'çak-ma-ğı-MI kay-bet-TİM', 'أضعت ولّاعتي.', 'فەندەکەکەم ون کرد.']),
    review: KU_REGIONAL,
  },
  w('makas', 'ma-KAS', 'مقصّ', 'مقەست',
    ['Makası bana verir misin?', 'ma-ka-SI ba-NA ve-RİR mi-SİN', 'هل تعطيني المقصّ؟', 'مقەستەکەم دەدەیتێ؟']),
  w('iplik', 'ip-LİK', 'خيط', 'دەزوو',
    ['Siyah iplikle dikti.', 'si-YAH ip-lik-LE dik-Tİ', 'خاطه بخيط أسود.', 'بە دەزووی ڕەش دووری.']),
  w('askı', 'as-KI', 'علّاقة ملابس', 'هەڵواسەر',
    ['Ceketini askıya as.', 'ce-ke-ti-Nİ as-kı-YA AS', 'علّق سترتك على العلّاقة.', 'چاکەتەکەت بە هەڵواسەرەکەدا هەڵواسە.']),
  w('sepet', 'se-PET', 'سلّة', 'سەبەتە',
    ['Sepete elma ve armut koydum.', 'se-pe-TE el-MA VE ar-MUT koy-DUM', 'وضعت تفاحاً وكمثرى في السلّة.', 'سێو و هەرمێم خستە سەبەتەکەوە.']),
  w('kapı zili', 'ka-PI zi-li', 'جرس الباب', 'زەنگی دەرگا',
    ['Kapı zili çaldı.', 'ka-PI zi-Lİ çal-DI', 'رنّ جرس الباب.', 'زەنگی دەرگاکە لێیدا.']),
]);

const B1: VocabItem[] = pack('house', 'b1', 'noun', [
  w('pencere pervazı', 'pen-ce-RE per-va-zı', 'عتبة النافذة', 'لێواری پەنجەرە',
    ['Kedi pencere pervazında uyuyor.', 'ke-Dİ pen-ce-RE per-va-zın-DA u-yu-YOR', 'القطة نائمة على عتبة النافذة.', 'پشیلەکە لەسەر لێواری پەنجەرەکە خەوتووە.']),
]);

export const LEX_B01_HOME: VocabItem[] = [...A1, ...A2, ...B1];
