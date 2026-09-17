import type { VocabItem } from '@/TurkishPath/types/content';
import { b, needsReview, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 01 — feeling unwell, getting around town, getting from A to B.
 *
 * Three survival domains where the curriculum had the headline word and not the
 * working set: `hastane` but not `şurup` or `bulantı`; `otobüs` but not `dolmuş`,
 * `otogar` or `rötar`; `şehir` but not `belediye`, `karakol` or `çarşı`.
 *
 * Several notes here correct a predictable transfer error from Arabic or
 * Kurdish — medicine is "drunk" in Turkish, a body part is the subject of
 * `ağrımak`, an allergy takes the dative — because those are the sentences a
 * student in a pharmacy actually gets wrong.
 */

const HEALTH: VocabItem[] = [
  ...pack('health', 'a2', 'noun', [
    w('baş ağrısı', 'BAŞ ağ-rı-sı', 'صداع', 'سەرئێشە',
      ['Sabahtan beri baş ağrım var.', 'sa-bah-TAN be-Rİ BAŞ ağ-RIM VAR', 'عندي صداع منذ الصباح.', 'لە بەیانییەوە سەرم دەئێشێت.']),
    {
      ...w('nezle', 'nez-LE', 'زكام', 'هەڵامەت',
        ['Nezle oldum, burnum akıyor.', 'nez-LE ol-DUM bur-NUM a-kı-YOR', 'أُصبت بالزكام، أنفي يسيل.', 'هەڵامەتم گرتووە، لووتم دەتکێت.']),
      collocations: ['nezle olmak'],
    },
    {
      ...w('kan', 'KAN', 'دم', 'خوێن',
        ['Parmağından kan geliyor.', 'par-ma-ğın-DAN KAN ge-li-YOR', 'يخرج الدم من إصبعك.', 'خوێن لە پەنجەت دێت.']),
      collocations: ['kan vermek', 'kan grubu', 'kan tahlili'],
    },
    {
      ...w('alerji', 'a-ler-Jİ', 'حساسية', 'هەستیاری',
        ['Kediye alerjim var.', 'ke-di-YE a-ler-JİM VAR', 'عندي حساسية من القطط.', 'هەستیاریم بە پشیلە هەیە.']),
      note: b(
        'سبب الحساسية يأتي بحالة «-e / -a»: «kediye alerjim var»، لا «kediden».',
        'هۆکارەکە بە «-e / -a» دێت: «kediye alerjim var».',
      ),
    },
    {
      ...w('hap', 'HAP', 'حبّة دواء', 'حەب',
        ['Günde iki hap iç.', 'gün-DE i-Kİ HAP İÇ', 'تناول حبّتين يومياً.', 'ڕۆژانە دوو حەب بخۆ.']),
      note: b(
        'الدواء «يُشرب» في التركية: «hap içmek»، لا «hap yemek» — حتى لو كان حبّة.',
        'لە تورکیدا دەرمان «دەخورێتەوە»: «hap içmek»، نەک «hap yemek».',
      ),
    },
    w('şurup', 'şu-RUP', 'شراب دوائي', 'شەربەتی دەرمان',
      ['Öksürük için şurup aldım.', 'ök-sü-RÜK i-ÇİN şu-RUP al-DIM', 'اشتريت شراباً للسعال.', 'شەربەتی دەرمانم بۆ کۆکە کڕی.']),
  ]),
  ...pack('health', 'b1', 'noun', [
    w('ishal', 'is-HAL', 'إسهال', 'سکچوون',
      ['Çocukta ishal ve ateş var.', 'ço-cuk-TA is-HAL VE a-TEŞ VAR', 'عند الطفل إسهال وحرارة.', 'منداڵەکە سکچوون و تای هەیە.']),
    w('bulantı', 'bu-lan-TI', 'غثيان', 'دڵتێکچوون',
      ['Arabada bulantım oluyor.', 'a-ra-ba-DA bu-lan-TIM o-lu-YOR', 'يصيبني الغثيان في السيارة.', 'لە ئۆتۆمبێلدا دڵم تێکدەچێت.']),
  ]),
  ...pack('health', 'a2', 'verb', [
    {
      ...w('ağrımak', 'ağ-rı-MAK', 'يؤلم', 'ئێشان',
        ['Dişim çok ağrıyor.', 'di-ŞİM ÇOK ağ-rı-YOR', 'سنّي تؤلمني كثيراً.', 'ددانم زۆر دەئێشێت.']),
      note: b(
        'العضو هو الفاعل ويحمل لاحقة الملكية: «dişim ağrıyor» سنّي تؤلم. الخطأ الشائع: «ben dişi ağrıyorum».',
        'ئەندامەکە بکەرە و پاشگری خاوەندارێتی هەیە: «dişim ağrıyor».',
      ),
    },
  ]),
  ...pack('health', 'b1', 'verb', [
    w('kusmak', 'kus-MAK', 'يتقيّأ', 'ڕشانەوە',
      ['Çocuk gece iki kez kustu.', 'ço-CUK ge-CE i-Kİ KEZ kus-TU', 'تقيّأ الطفل مرتين في الليل.', 'منداڵەکە شەو دوو جار ڕشایەوە.']),
  ]),
  ...pack('health', 'a2', 'adjective', [
    w('uykulu', 'uy-ku-LU', 'نعسان', 'خەوئاڵوود',
      ['Bu sabah çok uykuluyum.', 'BU sa-BAH ÇOK uy-ku-LU-yum', 'أنا نعسان جداً هذا الصباح.', 'ئەم بەیانییە زۆر خەوئاڵوودم.']),
  ]),
];

const TOWN: VocabItem[] = [
  ...pack('places', 'a1', 'noun', [
    w('sinema', 'si-NE-ma', 'سينما', 'سینەما',
      ['Cumartesi sinemaya gidelim mi?', 'cu-mar-te-Sİ si-ne-ma-YA gi-de-LİM mi', 'هل نذهب إلى السينما يوم السبت؟', 'شەممە بچین بۆ سینەما؟']),
  ]),
  ...pack('places', 'a2', 'noun', [
    w('kasaba', 'ka-sa-BA', 'بلدة', 'شارۆچکە',
      ['Küçük bir kasabada büyüdüm.', 'kü-ÇÜK BİR ka-sa-ba-DA bü-yü-DÜM', 'نشأت في بلدة صغيرة.', 'لە شارۆچکەیەکی بچووکدا گەورە بووم.']),
    w('tiyatro', 'ti-YAT-ro', 'مسرح', 'شانۆ',
      ['Akşam tiyatroya gideceğiz.', 'ak-ŞAM ti-yat-ro-YA gi-de-ce-ĞİZ', 'سنذهب إلى المسرح مساءً.', 'ئێوارە دەچین بۆ شانۆ.']),
    w('postane', 'pos-ta-NE', 'مكتب البريد', 'پۆستەخانە',
      ['Mektubu postaneden gönderdim.', 'mek-tu-BU pos-ta-ne-DEN gön-der-DİM', 'أرسلت الرسالة من مكتب البريد.', 'نامەکەم لە پۆستەخانەوە نارد.']),
    w('otogar', 'o-to-GAR', 'محطة الحافلات بين المدن', 'گەراجی پاس',
      ['Otobüs otogardan saat onda kalkıyor.', 'o-to-BÜS o-to-gar-DAN sa-AT on-DA kal-kı-YOR', 'تنطلق الحافلة من المحطة في الساعة العاشرة.', 'پاسەکە کاتژمێر دە لە گەراجەکەوە دەڕوات.']),
    w('otopark', 'o-to-PARK', 'موقف سيارات', 'پارکینگ',
      ['Otopark dolu, yer yok.', 'o-to-PARK do-LU YER YOK', 'موقف السيارات ممتلئ، لا مكان.', 'پارکینگەکە پڕە، جێ نییە.']),
    w('alışveriş merkezi', 'a-lış-ve-RİŞ mer-ke-zi', 'مركز تسوّق', 'سەنتەری بازاڕکردن',
      ['Hafta sonu alışveriş merkezi çok kalabalık.', 'haf-TA so-NU a-lış-ve-RİŞ mer-ke-Zİ ÇOK ka-la-ba-LIK', 'مركز التسوّق مزدحم جداً في عطلة نهاية الأسبوع.', 'کۆتایی هەفتە سەنتەری بازاڕکردن زۆر قەرەباڵغە.']),
    {
      ...w('çarşı', 'çar-ŞI', 'السوق، منطقة المحلّات', 'بازاڕ',
        ['Çarşıya inip ekmek alacağım.', 'çar-şı-YA i-NİP ek-MEK a-la-ca-ĞIM', 'سأنزل إلى السوق وأشتري خبزاً.', 'دەچمە بازاڕ و نان دەکڕم.']),
      note: b(
        '«pazar» سوق يُقام في يوم محدّد، أما «çarşı» فمنطقة المحلّات الدائمة في وسط المدينة.',
        '«pazar» بازاڕی ڕۆژێکی دیاریکراوە، «çarşı» ناوچەی دووکانە هەمیشەییەکانی ناوەندی شار.',
      ),
    },
  ]),
  ...pack('places', 'b1', 'noun', [
    w('çay bahçesi', 'ÇAY bah-çe-si', 'مقهى شاي في الهواء الطلق', 'باخچەی چا',
      ['Pazar günleri çay bahçesinde otururuz.', 'pa-ZAR gün-le-Rİ ÇAY bah-çe-sin-DE o-tu-ru-RUZ', 'نجلس في حديقة الشاي أيام الأحد.', 'یەکشەممان لە باخچەی چادا دادەنیشین.']),
    w('pansiyon', 'pan-si-YON', 'نُزُل صغير', 'میوانخانەی بچووک',
      ['Denize yakın bir pansiyonda kaldık.', 'de-ni-ZE ya-KIN BİR pan-si-yon-DA kal-DIK', 'أقمنا في نُزُل صغير قريب من البحر.', 'لە میوانخانەیەکی بچووکی نزیک دەریا ماینەوە.']),
    {
      ...w('belediye', 'be-le-di-YE', 'البلدية', 'شارەوانی',
        ['Belediye parkı yeniledi.', 'be-le-di-YE par-KI ye-ni-le-Dİ', 'جدّدت البلدية الحديقة.', 'شارەوانی پارکەکەی نوێ کردەوە.']),
      collocations: ['belediye başkanı', 'belediye otobüsü'],
    },
    w('benzin istasyonu', 'ben-ZİN is-tas-yo-nu', 'محطة وقود', 'بەنزینخانە',
      ['Yolda bir benzin istasyonunda durduk.', 'yol-DA BİR ben-ZİN is-tas-yo-nun-DA dur-DUK', 'توقّفنا في محطة وقود على الطريق.', 'لە ڕێگادا لە بەنزینخانەیەک وەستاین.']),
    {
      ...w('büfe', 'bü-FE', 'كشك', 'کیۆسک',
        ['Büfeden su ve gazete aldım.', 'bü-fe-DEN SU VE ga-ze-TE al-DIM', 'اشتريت ماءً وجريدة من الكشك.', 'ئاو و ڕۆژنامەم لە کیۆسکەکە کڕی.']),
      review: needsReview('Sorani word for a street kiosk unconfirmed — needs a native reader.'),
    },
  ]),
  ...pack('safety', 'b1', 'noun', [
    w('karakol', 'ka-ra-KOL', 'مخفر الشرطة', 'بنکەی پۆلیس',
      ['Çantamı çaldılar, karakola gittim.', 'çan-ta-MI çal-dı-LAR ka-ra-ko-LA git-TİM', 'سرقوا حقيبتي فذهبت إلى مخفر الشرطة.', 'جانتاکەیان دزی، چووم بۆ بنکەی پۆلیس.']),
    w('itfaiye', 'it-fa-i-YE', 'الإطفاء', 'ئاگرکوژێنەوە',
      ['Yangın var, itfaiyeyi ara!', 'yan-GIN VAR it-fa-i-ye-Yİ A-ra', 'هناك حريق، اتصل بالإطفاء!', 'ئاگر هەیە، پەیوەندی بە ئاگرکوژێنەوە بکە!']),
  ]),
];

const TRANSPORT: VocabItem[] = [
  ...pack('transportation', 'a2', 'noun', [
    w('minibüs', 'mi-ni-BÜS', 'حافلة صغيرة', 'مینیباس',
      ['Köye minibüsle gittik.', 'kö-YE mi-ni-büs-LE git-TİK', 'ذهبنا إلى القرية بالحافلة الصغيرة.', 'بە مینیباس چووین بۆ گوندەکە.']),
    {
      ...w('dolmuş', 'dol-MUŞ', 'سيارة أجرة جماعية', 'تاکسی هاوبەش',
        ['Dolmuş durakta dolunca kalkar.', 'dol-MUŞ du-rak-TA do-lun-CA kal-KAR', 'تنطلق سيارة الأجرة الجماعية حين تمتلئ في الموقف.', 'تاکسی هاوبەش کاتێک لە وێستگەکە پڕ دەبێت دەڕوات.']),
      note: b(
        'اسمها من «dolmak» = يمتلئ: لا تنطلق حتى تمتلئ بالركّاب.',
        'ناوەکەی لە «dolmak» = پڕبوون هاتووە: تا پڕ نەبێت ناڕوات.',
      ),
    },
    w('motosiklet', 'mo-to-sik-LET', 'درّاجة نارية', 'ماتۆڕ',
      ['Motosiklet kullanırken kask tak.', 'mo-to-sik-LET kul-la-nır-KEN KASK TAK', 'ضع الخوذة حين تقود الدرّاجة النارية.', 'کاتی لێخوڕینی ماتۆڕ کڵاوی پاراستن لەسەر بکە.']),
    w('kamyon', 'kam-YON', 'شاحنة', 'بارهەڵگر',
      ['Yol kamyonlarla dolu.', 'YOL kam-yon-lar-LA do-LU', 'الطريق مليء بالشاحنات.', 'ڕێگاکە پڕە لە بارهەڵگر.']),
    w('trafik ışığı', 'tra-FİK ı-şı-ğı', 'إشارة المرور', 'گڵۆپی هاتوچۆ',
      ['Trafik ışığı kırmızıya döndü.', 'tra-FİK ı-şı-ĞI kır-mı-zı-YA dön-DÜ', 'تحوّلت إشارة المرور إلى الأحمر.', 'گڵۆپی هاتوچۆکە سوور بوو.']),
    {
      ...w('sürücü', 'sü-rü-CÜ', 'سائق', 'شۆفێر',
        ['Sürücü emniyet kemerini taktı.', 'sü-rü-CÜ em-ni-YET ke-me-ri-Nİ tak-TI', 'وضع السائق حزام الأمان.', 'شۆفێرەکە پشتێنی سەلامەتی بەست.']),
      collocations: ['sürücü belgesi', 'sürücü koltuğu'],
      note: b(
        '«sürücü» تشمل كل من يقود مركبة وهي اللغة الرسمية، أما «şoför» فلمن يقود مهنةً.',
        '«sürücü» بۆ هەر کەسێکی لێخوڕە، «şoför» بۆ ئەوەی پیشەیەتی.',
      ),
    },
    w('pilot', 'pi-LOT', 'طيّار', 'فڕۆکەوان',
      ['Pilot yolcuları selamladı.', 'pi-LOT yol-cu-la-RI se-lam-la-DI', 'رحّب الطيّار بالركّاب.', 'فڕۆکەوانەکە سڵاوی لە گەشتیاران کرد.']),
  ]),
  ...pack('transportation', 'b1', 'noun', [
    w('feribot', 'fe-ri-BOT', 'عبّارة سيارات', 'فێری',
      ['Arabayla feribota bindik.', 'a-ra-bay-LA fe-ri-bo-TA bin-DİK', 'صعدنا إلى العبّارة بالسيارة.', 'بە ئۆتۆمبێلەکەوە سواری فێرییەکە بووین.']),
    w('otoyol', 'o-to-YOL', 'طريق سريع', 'ڕێگای خێرا',
      ['Otoyolda hız sınırı yüz yirmi.', 'o-to-yol-DA HIZ sı-nı-RI YÜZ yir-Mİ', 'الحدّ الأقصى للسرعة على الطريق السريع مئة وعشرون.', 'سنووری خێرایی لە ڕێگای خێرادا سەد و بیستە.']),
    {
      ...w('rötar', 'rö-TAR', 'تأخّر الرحلة', 'دواکەوتنی گەشت',
        ['Uçak iki saat rötar yaptı.', 'u-ÇAK i-Kİ sa-AT rö-TAR yap-TI', 'تأخّرت الطائرة ساعتين.', 'فڕۆکەکە دوو کاتژمێر دواکەوت.']),
      collocations: ['rötar yapmak'],
    },
    w('kaptan', 'kap-TAN', 'قبطان', 'کاپتن',
      ['Kaptan gemiyi limana yanaştırdı.', 'kap-TAN ge-mi-Yİ li-ma-NA ya-naş-tır-DI', 'أرسى القبطان السفينة في الميناء.', 'کاپتنەکە کەشتییەکەی لە بەندەر نزیک خستەوە.']),
  ]),
  ...pack('transportation', 'a2', 'verb', [
    {
      ...w('park etmek', 'PARK et-mek', 'يركن السيارة', 'پارک کردن',
        ['Buraya park etmek yasak.', 'bu-ra-YA PARK et-MEK ya-SAK', 'الوقوف هنا ممنوع.', 'پارک کردن لێرە قەدەغەیە.']),
      note: b(
        'المكان يأتي عادةً بحالة «-e / -a»: «buraya park etmek»، «otoparka park etmek».',
        'شوێنەکە زۆرجار بە «-e / -a» دێت: «buraya park etmek».',
      ),
    },
  ]),
];

export const LEX_B01_TOWN: VocabItem[] = [...HEALTH, ...TOWN, ...TRANSPORT];
