import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 14 — verbs of dealing with people and one's own body:
 * calling, answering and comparing (`çağırmak`, `yanıtlamak`, `kıyaslamak`),
 * the finer shades of feeling (`imrenmek` / `kıskanmak`, `çekinmek`,
 * `ürkmek`, `iç çekmek`), and touch and rest (`okşamak`, `yaslanmak`,
 * `uyuklamak`, `horlamak`).
 */

const COMMUNICATE: VocabItem[] = [
  ...pack('verbs', 'a2', 'verb', [
    {
      ...w('çağırmak', 'ça-ğır-MAK', 'ينادي؛ يدعو', 'بانگکردن',
        ['Garsonu çağırır mısın?', 'gar-so-NU ça-ğı-RIR mı-sın', 'هل تنادي النادل؟', 'دەتوانیت بانگی گارسۆنەکە بکەیت؟']),
      note: b('معنى آخر: «يدعو إلى مناسبة» — «bizi düğüne çağırdılar» دعونا إلى العرس.', 'واتای تر: بانگهێشتکردن — «bizi düğüne çağırdılar».'),
    },
    w('kontrol etmek', 'kont-ROL et-mek', 'يتحقّق، يفحص', 'پشکنین',
      ['Çıkmadan önce kapıyı kilitlediğini kontrol et.', 'çık-ma-DAN ÖN-ce ka-pı-YI ki-lit-le-di-ği-Nİ kont-ROL ET', 'تحقّق من أنك أقفلت الباب قبل أن تخرج.', 'پێش ئەوەی بچیتە دەرەوە دڵنیابە دەرگاکەت قفڵ کردووە.']),
  ]),
  ...pack('school', 'a2', 'verb', [
    {
      ...w('tekrarlamak', 'tek-rar-la-MAK', 'يكرّر؛ يراجع', 'دووبارەکردنەوە',
        ['Lütfen soruyu tekrarlar mısınız?', 'LÜT-fen so-ru-YU tek-rar-LAR mı-sı-nız', 'هل يمكنكم تكرار السؤال من فضلكم؟', 'تکایە پرسیارەکە دووبارە دەکەنەوە؟']),
      note: b('معنى آخر: «يراجع الدروس» — «sınavdan önce konuları tekrarladım».', 'واتای تر: پێداچوونەوەی وانە.'),
    },
  ]),
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('yanıtlamak', 'ya-nıt-la-MAK', 'يجيب، يردّ على', 'وەڵامدانەوە',
        ['Bütün mesajları akşama kadar yanıtladım.', 'bü-TÜN me-saj-la-RI ak-şa-MA ka-DAR ya-nıt-la-DIM', 'رددت على كل الرسائل حتى المساء.', 'تا ئێوارە وەڵامی هەموو نامەکانم دایەوە.']),
      note: b('مرادف «cevaplamak» وأميل إلى الرسمية.', 'هاوواتای «cevaplamak»ە.'),
    },
    {
      ...w('dilemek', 'di-le-MEK', 'يتمنّى؛ يطلب', 'هیواخواستن',
        ['Size başarılar dilerim.', 'si-ZE ba-şa-rı-LAR di-le-RİM', 'أتمنّى لكم النجاح.', 'هیوای سەرکەوتنتان بۆ دەخوازم.']),
      note: b('ومنه «özür dilemek» يعتذر.', '«özür dilemek» = داوای لێبوردن کردن.'),
    },
  ]),
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('kıyaslamak', 'kı-yas-la-MAK', 'يقارن', 'بەراوردکردن',
        ['Kendini başkalarıyla kıyaslama.', 'ken-di-Nİ baş-ka-la-rıy-LA kı-yas-LA-ma', 'لا تقارن نفسك بالآخرين.', 'خۆت بە کەسانی تر بەراورد مەکە.']),
      note: b('مرادف «karşılaştırmak».', 'هاوواتای «karşılaştırmak»ە.'),
    },
    {
      ...w('ummak', 'um-MAK', 'يأمل؛ يتوقّع', 'چاوەڕوان بوون',
        ['Bu kadar kalabalık olacağını ummuyordum.', 'BU ka-DAR ka-la-ba-LIK o-la-ca-ğı-NI UM-mu-yor-dum', 'لم أكن أتوقّع أن يكون مزدحماً إلى هذا الحدّ.', 'چاوەڕوان نەبووم ئەوەندە قەرەباڵغ بێت.']),
      note: b('ومنه «umut» الأمل.', '«umut» = هیوا.'),
    },
  ]),
  ...pack('verbs', 'c1', 'verb', [
    {
      ...w('arzulamak', 'ar-zu-la-MAK', 'يرغب في', 'ئارەزووکردن',
        ['Herkes huzurlu bir hayat arzular.', 'her-KES hu-zur-LU BİR ha-YAT ar-zu-LAR', 'الجميع يرغب في حياة هادئة.', 'هەموو کەس ئارەزووی ژیانێکی ئارام دەکات.']),
      note: b('أدبي؛ وفي الكلام «istemek».', 'ئەدەبییە؛ لە قسەدا «istemek».'),
    },
  ]),
];

const FEEL: VocabItem[] = [
  ...pack('emotions', 'b1', 'verb', [
    {
      ...w('hayran olmak', 'hay-RAN ol-mak', 'يُعجب بـ', 'سەرسام بوون',
        ['Onun cesaretine hayran oldum.', 'o-NUN ce-sa-re-ti-NE hay-RAN ol-DUM', 'أُعجبت بشجاعته.', 'سەرسامی ئازایەتییەکەی بووم.']),
      note: b('المُعجَب به بحالة «-e / -a»؛ ومنه «hayranı» معجب به.', 'بە «-e / -a».'),
    },
    {
      ...w('çekinmek', 'çe-kin-MEK', 'يتحرّج؛ يتجنّب', 'شەرمکردن',
        ['Sormaktan çekinme, istediğin zaman ara.', 'sor-mak-TAN çe-KİN-me is-te-di-ĞİN za-MAN A-ra', 'لا تتحرّج من السؤال، اتّصل متى شئت.', 'شەرم مەکە لە پرسیارکردن، هەر کاتێک ویستت پەیوەندی بکە.']),
      note: b('ما يُتحرَّج منه بحالة «-den / -dan».', 'بە «-den / -dan».'),
    },
    w('kahkaha atmak', 'kah-ka-HA at-mak', 'يقهقه', 'قاقا لێدان',
      ['Şakasına herkes kahkaha attı.', 'şa-ka-sı-NA her-KES kah-ka-HA at-TI', 'قهقه الجميع لنكتته.', 'هەمووان بە گاڵتەکەی قاقایان لێدا.']),
  ]),
  ...pack('emotions', 'b2', 'verb', [
    w('iğrenmek', 'iğ-ren-MEK', 'يشمئزّ', 'قێزکردنەوە',
      ['Yerdeki çöplerden iğrendim.', 'yer-de-Kİ çöp-ler-DEN iğ-ren-DİM', 'اشمأززت من القمامة على الأرض.', 'قێزم لە زبڵەکانی سەر زەوی کردەوە.']),
    {
      ...w('ürkmek', 'ürk-MEK', 'يجفل، يفزع', 'ڕەوینەوە',
        ['At gürültüden ürktü.', 'AT gü-rül-tü-DEN ürk-TÜ', 'جفل الحصان من الضجيج.', 'ئەسپەکە لە ژاوەژاوەکە ڕەویەوە.']),
      note: b('يكثر للحيوانات؛ ومنه «ürkek» جفول، خجول.', '«ürkek» = ترسنۆک.'),
    },
    w('iç çekmek', 'İÇ çek-mek', 'يتنهّد', 'ئاه هەڵکێشان',
      ['Eski fotoğraflara bakıp derin derin iç çekti.', 'es-Kİ fo-toğ-raf-la-RA ba-KIP de-RİN de-rin İÇ çek-Tİ', 'نظر إلى الصور القديمة وتنهّد بعمق.', 'سەیری وێنە کۆنەکانی کرد و ئاهێکی قووڵی هەڵکێشا.']),
  ]),
];

const BODY: VocabItem[] = pack('verbs', 'b1', 'verb', [
  w('horlamak', 'hor-la-MAK', 'يشخر', 'پرخەکردن',
    ['Babam öyle horluyor ki kimse uyuyamıyor.', 'ba-BAM öy-LE hor-lu-YOR ki KİM-se u-yu-YA-mı-yor', 'يشخر أبي بشدّة حتى لا يستطيع أحد النوم.', 'باوکم ئەوەندە پرخە دەکات کەس ناتوانێت بخەوێت.']),
  w('yaslanmak', 'yas-lan-MAK', 'يستند، يتّكئ', 'پاڵدانەوە',
    ['Duvara yaslanıp bir süre dinlendi.', 'du-va-RA yas-la-NIP BİR sü-RE din-len-Dİ', 'استند إلى الجدار واستراح قليلاً.', 'پاڵی دایە دیوارەکە و ماوەیەک پشووی دا.']),
  {
    ...w('tutunmak', 'tu-tun-MAK', 'يتمسّك، يتشبّث', 'خۆگرتن',
      ['Otobüste düşmemek için tutamağa tutundum.', 'o-to-büs-TE DÜŞ-me-mek i-ÇİN tu-ta-ma-ĞA tu-tun-DUM', 'تمسّكت بالمقبض في الحافلة كي لا أسقط.', 'لە پاسەکەدا دەستم بە دەسکەکەوە گرت بۆ ئەوەی نەکەوم.']),
    note: b('مجازياً: «hayata tutunmak» يتشبّث بالحياة.', 'مەجازی: «hayata tutunmak».'),
  },
  w('okşamak', 'ok-şa-MAK', 'يمسح بحنان', 'دەست پێدا هێنان',
    ['Kız kedinin başını okşadı.', 'KIZ ke-di-NİN ba-şı-NI ok-şa-DI', 'مسحت الفتاة على رأس القطة بحنان.', 'کچەکە دەستی بە سەری پشیلەکەدا هێنا.']),
  w('tekmelemek', 'tek-me-le-MEK', 'يركل', 'شەق لێدان',
    ['Kapıyı sinirle tekmeledi.', 'ka-pı-YI si-nir-LE tek-me-le-Dİ', 'ركل الباب بغضب.', 'بە تووڕەییەوە شەقی لە دەرگاکە دا.']),
  w('ovmak', 'ov-MAK', 'يفرك', 'سووین',
    ['Soğuktan ellerini ovuyordu.', 'so-ğuk-TAN el-le-ri-Nİ o-vu-YOR-du', 'كان يفرك يديه من البرد.', 'لە سەرمادا دەستەکانی دەسووی.']),
  w('serpmek', 'serp-MEK', 'يرشّ، ينثر', 'پرژاندن',
    ['Çiftçi tarlaya tohum serpti.', 'çift-Çİ tar-la-YA to-HUM serp-Tİ', 'نثر المزارع البذور في الحقل.', 'جووتیارەکە تۆوی بەسەر کێڵگەکەدا پرژاند.']),
]);

const REVIEW: VocabItem[] = reviewKurdish([
  ...pack('verbs', 'b2', 'verb', [
    {
      ...w('özenmek', 'ö-zen-MEK', 'يعتني، يتأنّق في', 'بایەخپێدان',
        ['Misafirler için sofraya çok özendik.', 'mi-sa-fir-LER i-ÇİN sof-ra-YA ÇOK ö-zen-DİK', 'اعتنينا كثيراً بإعداد المائدة للضيوف.', 'بۆ میوانەکان بایەخێکی زۆرمان بە سفرەکە دا.']),
      note: b('ما يُعتنى به بحالة «-e / -a»؛ ومنه «özenli» متقن.', 'بە «-e / -a»؛ «özenli» = بە وردی.'),
    },
    w('uyuklamak', 'u-yuk-la-MAK', 'يغفو وهو جالس', 'خەوەنووچکە کردن',
      ['Dedem televizyonun karşısında uyukluyor.', 'de-DEM te-le-viz-yo-NUN kar-şı-sın-DA u-yuk-lu-YOR', 'يغفو جدّي أمام التلفاز.', 'باپیرم لەبەردەم تەلەفزیۆنەکە خەوەنووچکە دەکات.']),
    w('çimdiklemek', 'çim-dik-le-MEK', 'يقرص', 'قورنجک گرتن',
      ['Rüya görmediğimden emin olmak için kendimi çimdikledim.', 'rü-YA GÖR-me-di-ğim-DEN e-MİN ol-MAK i-ÇİN ken-di-Mİ çim-dik-le-DİM', 'قرصت نفسي لأتأكّد أنني لا أحلم.', 'قورنجکم لە خۆم گرت بۆ ئەوەی دڵنیابم خەون نابینم.']),
    w('tokat atmak', 'to-KAT at-mak', 'يصفع', 'شەقەزللە لێدان',
      ['Filmde kadın adama tokat attı.', 'film-DE ka-DIN a-da-MA to-KAT at-TI', 'صفعت المرأة الرجل في الفيلم.', 'لە فیلمەکەدا ئافرەتەکە شەقەزللەیەکی لە پیاوەکە دا.']),
  ]),
  ...pack('emotions', 'b2', 'verb', [
    {
      ...w('hıçkırmak', 'hıç-kır-MAK', 'يشهق باكياً؛ يُصاب بالفواق', 'هەنسکدان',
        ['Çocuk hıçkıra hıçkıra ağlıyordu.', 'ço-CUK hıç-kı-RA hıç-kı-RA ağ-lı-YOR-du', 'كان الطفل يبكي وهو يشهق.', 'منداڵەکە بە هەنسکەوە دەگریا.']),
      note: b('معنى آخر: «يُصاب بالفواق (الحازوقة)».', 'واتای تر: هەنسکی بێئیرادە.'),
    },
  ]),
  ...pack('emotions', 'c1', 'verb', [
    {
      ...w('imrenmek', 'im-ren-MEK', 'يغبط', 'ئیرەیی پاک بردن',
        ['Onların mutluluğuna imreniyorum.', 'on-la-RIN mut-lu-lu-ğu-NA im-re-ni-YO-rum', 'أغبطهم على سعادتهم.', 'ئیرەیی بە بەختەوەرییەکەیان دەبەم.']),
      note: b('غبطة بلا حسد، بخلاف «kıskanmak» يحسد، يغار.', 'بێ ئیرەیی خراپ؛ جیاوازە لە «kıskanmak».'),
    },
  ]),
], 'Sorani wording for these verbs of manner and feeling varies by region');

export const LEX_B14_VERBS_PEOPLE: VocabItem[] = [...COMMUNICATE, ...FEEL, ...BODY, ...REVIEW];
