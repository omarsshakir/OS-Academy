import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 18 — getting around beyond bus and taxi (`metrobüs`,
 * `teleferik`, `karavan`, `denizaltı`, `sal`) and a weekend outdoors the
 * Turkish way: the `piknik`, the `mangal`, the `kamp ateşi`, and what goes
 * in the `sırt çantası` (`matara`, `el feneri`, `çakı`, `dürbün`).
 */

const VEHICLES: VocabItem[] = [
  ...pack('transportation', 'a2', 'noun', [
    w('helikopter', 'he-li-kop-TER', 'مروحية', 'هەلیکۆپتەر',
      ['Yaralı helikopterle hastaneye götürüldü.', 'ya-ra-LI he-li-kop-ter-LE has-ta-ne-YE gö-tü-rül-DÜ', 'نُقل الجريح إلى المستشفى بالمروحية.', 'بریندارەکە بە هەلیکۆپتەر گوازرایەوە بۆ نەخۆشخانە.']),
  ]),
  ...pack('transportation', 'b1', 'noun', [
    w('teleferik', 'te-le-fe-RİK', 'تلفريك', 'تەلەفریک',
      ['Uludağ’a teleferikle çıktık.', 'u-LU-da-ğa te-le-fe-rik-LE çık-TIK', 'صعدنا إلى أولوداغ بالتلفريك.', 'بە تەلەفریک چووینە سەر ئولوداغ.']),
    w('kamyonet', 'kam-yo-NET', 'شاحنة صغيرة', 'پیکاپ',
      ['Eşyaları küçük bir kamyonetle taşıdık.', 'eş-ya-la-RI kü-ÇÜK BİR kam-yo-net-LE ta-şı-DIK', 'نقلنا الأغراض بشاحنة صغيرة.', 'کەلوپەلەکانمان بە پیکاپێکی بچووک گواستەوە.']),
    w('karavan', 'ka-ra-VAN', 'بيت متنقّل (كرافان)', 'کاراڤان',
      ['Yazın karavanla sahil boyunca gezdik.', 'YA-zın ka-ra-van-LA sa-HİL bo-yun-CA gez-DİK', 'تجوّلنا على طول الساحل بالكرافان في الصيف.', 'هاوین بە کاراڤان بە درێژایی کەنار گەڕاین.']),
    w('denizaltı', 'de-NİZ-al-tı', 'غوّاصة', 'ژێردەریایی',
      ['Denizaltı saatlerce su altında kalabiliyor.', 'de-NİZ-al-tı sa-at-ler-CE SU al-tın-DA ka-la-bi-li-YOR', 'تستطيع الغوّاصة البقاء تحت الماء ساعات.', 'ژێردەریایی دەتوانێت چەندین کاتژمێر لە ژێر ئاودا بمێنێتەوە.']),
    {
      ...w('yat', 'YAT', 'يخت', 'یەخت',
        ['Bodrum limanında lüks yatlar vardı.', 'BOD-rum li-ma-nın-DA LÜKS yat-LAR var-DI', 'كانت في ميناء بودروم يخوت فاخرة.', 'لە بەندەری بۆدرۆم یەختی لوکس هەبوون.']),
      note: b('لا تخلط بينه وبين الأمر «yat» من «yatmak»: نَم.', 'تێکەڵی مەکە لەگەڵ «yat» = بخەوە.'),
    },
  ]),
  ...pack('sports', 'b1', 'noun', [
    w('kano', 'KA-no', 'زورق الكانو', 'بەلەمی کانۆ',
      ['Gölde kanoyla dolaştık.', 'göl-DE ka-noy-LA do-laş-TIK', 'تجوّلنا في البحيرة بزورق الكانو.', 'بە بەلەمی کانۆ لە دەریاچەکەدا گەڕاین.']),
  ]),
  ...pack('transportation', 'b2', 'noun', [
    w('sal', 'SAL', 'طوف', 'کەلەک',
      ['Nehri tahta bir salla geçtiler.', 'neh-Rİ tah-TA BİR sal-LA geç-ti-LER', 'عبروا النهر على طوف خشبي.', 'بە کەلەکێکی تەختە لە ڕووبارەکە پەڕینەوە.']),
  ]),
  ...pack('transportation', 'c1', 'noun', [
    w('römork', 'rö-MORK', 'مقطورة', 'پاشکۆ',
      ['Traktör arkasına bir römork bağlamıştı.', 'trak-TÖR ar-ka-sı-NA BİR rö-MORK bağ-la-MIŞ-tı', 'كان الجرّار قد ربط مقطورة خلفه.', 'تراکتۆرەکە پاشکۆیەکی بە دواوە بەستبوو.']),
  ]),
  ...reviewKurdish(pack('transportation', 'b1', 'noun', [
    {
      ...w('metrobüs', 'met-ro-BÜS', 'حافلة المسار السريع', 'مێترۆباس',
        ['İstanbul’da işe metrobüsle gidiyorum.', 'is-TAN-bul-da i-ŞE met-ro-büs-LE gi-di-YO-rum', 'أذهب إلى العمل بالمتروبوس في إسطنبول.', 'لە ئەستەنبوڵ بە مێترۆباس دەچمە سەر کار.']),
      note: b('حافلات تسير في مسار مخصّص معزول عن حركة المرور، أشهرها في إسطنبول.', 'پاسی ڕێڕەوی تایبەت؛ بەناوبانگترینیان لە ئەستەنبوڵە.'),
    },
  ]), 'Istanbul-specific transport term; Sorani uses the loanword'),
];

const OUTDOORS: VocabItem[] = [
  ...pack('travel', 'a2', 'noun', [
    w('sırt çantası', 'SIRT çan-ta-sı', 'حقيبة الظهر', 'جانتای پشت',
      ['Sırt çantama su ve harita koydum.', 'SIRT çan-ta-MA SU VE ha-ri-TA koy-DUM', 'وضعت الماء والخريطة في حقيبة ظهري.', 'ئاو و نەخشەم خستە ناو جانتای پشتەکەمەوە.']),
    {
      ...w('fener', 'fe-NER', 'فانوس؛ منارة', 'فانۆس',
        ['Karanlıkta yolu fenerle bulduk.', 'ka-ran-lık-TA yo-LU fe-ner-LE bul-DUK', 'وجدنا الطريق في الظلام بالفانوس.', 'لە تاریکیدا بە فانۆس ڕێگاکەمان دۆزییەوە.']),
      note: b('معنى آخر: «منارة البحر» — «deniz feneri».', 'واتای تر: «deniz feneri» = چرای دەریا.'),
    },
    w('el feneri', 'EL fe-ne-ri', 'مصباح يدوي', 'چرای دەستی',
      ['Elektrik kesilince el fenerini aradım.', 'e-lek-TRİK ke-si-lin-CE EL fe-ne-ri-Nİ a-ra-DIM', 'بحثت عن المصباح اليدوي حين انقطعت الكهرباء.', 'کاتی کارەبا بڕا بەدوای چرای دەستیدا گەڕام.']),
    w('piknik', 'pik-NİK', 'نزهة', 'سەیران',
      ['Pazar günü ormanda piknik yaptık.', 'pa-ZAR gü-NÜ or-man-DA pik-NİK yap-TIK', 'قمنا بنزهة في الغابة يوم الأحد.', 'ڕۆژی یەکشەممە لە دارستانەکەدا سەیرانمان کرد.']),
  ]),
  ...pack('travel', 'b1', 'noun', [
    w('kamp ateşi', 'KAMP a-te-şi', 'نار المخيّم', 'ئاگری کەمپ',
      ['Kamp ateşinin başında şarkı söyledik.', 'KAMP a-te-şi-NİN ba-şın-DA şar-KI söy-le-DİK', 'غنّينا حول نار المخيّم.', 'لە دەوری ئاگری کەمپەکە گۆرانیمان گوت.']),
    w('matara', 'ma-ta-RA', 'مطرة ماء', 'مەتارە',
      ['Yürüyüşe çıkmadan mataramı doldurdum.', 'yü-rü-yü-ŞE çık-ma-DAN ma-ta-ra-MI dol-dur-DUM', 'ملأت مطرتي قبل الخروج في النزهة.', 'پێش دەرچوون بۆ پیاسە مەتارەکەم پڕ کرد.']),
  ]),
  ...pack('food', 'a2', 'noun', [
    {
      ...w('mangal', 'man-GAL', 'منقل، شواية فحم', 'مەنقەڵ',
        ['Hafta sonu bahçede mangal yaktık.', 'haf-TA so-NU bah-çe-DE man-GAL yak-TIK', 'أشعلنا المنقل في الحديقة في عطلة نهاية الأسبوع.', 'کۆتایی هەفتە لە باخچەکەدا مەنقەڵمان داگیرساند.']),
      note: b('«mangal yapmak» يشوي في نزهة، وهي عادة شعبية في عطل نهاية الأسبوع.', '«mangal yapmak» = برژاندن لە سەیراندا.'),
    },
  ]),
  ...pack('tools', 'b1', 'noun', [
    w('çakı', 'ça-KI', 'مطواة، سكّين جيب', 'چەقۆی گیرفان',
      ['Kampa giderken yanıma bir çakı aldım.', 'kam-PA gi-der-KEN ya-nı-MA BİR ça-KI al-DIM', 'أخذت معي مطواة حين ذهبت إلى المخيّم.', 'کاتی چوومە کەمپ چەقۆیەکی گیرفانم لەگەڵ خۆم برد.']),
    w('dürbün', 'dür-BÜN', 'منظار', 'دووربین',
      ['Dürbünle uzaktaki kuşları izledik.', 'dür-bün-LE u-zak-ta-Kİ kuş-la-RI iz-le-DİK', 'راقبنا الطيور البعيدة بالمنظار.', 'بە دووربین سەیری باڵندە دوورەکانمان کرد.']),
  ]),
  ...pack('nature', 'b1', 'noun', [
    w('patika', 'pa-ti-KA', 'درب ضيّق', 'ڕێچکە',
      ['Ormandaki dar patikadan yürüdük.', 'or-man-da-Kİ DAR pa-ti-ka-DAN yü-rü-DÜK', 'مشينا في الدرب الضيّق في الغابة.', 'بە ڕێچکە تەسکەکەی دارستانەکەدا ڕۆیشتین.']),
  ]),
  ...pack('sports', 'b1', 'noun', [
    {
      ...w('doğa yürüyüşü', 'do-ĞA yü-rü-yü-şü', 'رحلة مشي في الطبيعة', 'پیاسەی سروشت',
        ['Her ay arkadaşlarla doğa yürüyüşüne çıkıyoruz.', 'HER AY ar-ka-daş-lar-LA do-ĞA yü-rü-yü-şü-NE çı-kı-YO-ruz', 'نخرج كل شهر مع الأصدقاء في رحلة مشي في الطبيعة.', 'هەموو مانگێک لەگەڵ هاوڕێکان دەچینە پیاسەی سروشت.']),
      note: b('مرادفه الأجنبي «trekking».', 'هاوواتای «trekking».'),
    },
  ]),
  ...reviewKurdish(pack('travel', 'b1', 'noun', [
    w('hamak', 'ha-MAK', 'أرجوحة شبكية', 'جۆلانەی تۆڕ',
      ['Öğleden sonra bahçedeki hamakta uyudum.', 'öğ-le-DEN SON-ra bah-çe-de-Kİ ha-mak-TA u-yu-DUM', 'نمت بعد الظهر في الأرجوحة الشبكية في الحديقة.', 'دوای نیوەڕۆ لە جۆلانە تۆڕەکەی باخچەکەدا نووستم.']),
  ]), 'descriptive Sorani rendering of "hammock"'),
];

export const LEX_B18_VEHICLES_OUTDOORS: VocabItem[] = [...VEHICLES, ...OUTDOORS];
