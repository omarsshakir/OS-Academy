import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 20 — babies, children and growing up: the things a new
 * parent buys (`bebek arabası`, `bebek bezi`, `biberon`, `emzik`, `beşik`),
 * the playground (`salıncak`, `kaydırak`, `oyun parkı`), the stages of life
 * (`çocukluk`, `ergenlik`, `ergen`), and how children behave (`uslu` /
 * `yaramaz`, `şımarık`).
 */

const BABIES: VocabItem[] = [
  ...reviewKurdish(pack('family', 'a1', 'noun', [
    {
      ...w('oyuncak', 'o-yun-CAK', 'لعبة (للأطفال)', 'یاریی منداڵ',
        ['Çocuk yeni oyuncağını çok sevdi.', 'ço-CUK ye-Nİ o-yun-ca-ğı-NI ÇOK sev-Dİ', 'أحبّ الطفل لعبته الجديدة كثيراً.', 'منداڵەکە زۆر حەزی لە یارییە نوێیەکەی کرد.']),
      note: b('مجازياً: «kimsenin oyuncağı değilim» لستُ ألعوبة في يد أحد.', 'مەجازی: «kimsenin oyuncağı değilim».'),
    },
  ]), 'Sorani has no settled single word for "toy"; a descriptive rendering is used'),
  ...pack('family', 'a2', 'noun', [
    w('bebek arabası', 'be-BEK a-ra-ba-sı', 'عربة الأطفال', 'عەرەبانەی منداڵ',
      ['Bebek arabasıyla parkta dolaştık.', 'be-BEK a-ra-ba-sıy-LA park-TA do-laş-TIK', 'تجوّلنا في الحديقة بعربة الطفل.', 'بە عەرەبانەی منداڵەکە لە پارکەکەدا گەڕاین.']),
    w('bebek bezi', 'be-BEK be-zi', 'حفاض', 'پامپەرز',
      ['Marketten bebek bezi almayı unutma.', 'mar-ket-TEN be-BEK be-zi al-ma-YI u-NUT-ma', 'لا تنسَ شراء الحفاضات من السوق.', 'لەبیرت نەچێت لە مارکێتەکە پامپەرز بکڕیت.']),
    {
      ...w('mama', 'ma-MA', 'طعام الأطفال؛ طعام الحيوانات الأليفة', 'خۆراکی منداڵ',
        ['Bebeğin maması hazır mı?', 'be-be-ĞİN ma-ma-SI ha-ZIR mı', 'هل طعام الطفل جاهز؟', 'خۆراکی منداڵەکە ئامادەیە؟']),
      note: b('يُقال لطعام الحيوانات الأليفة أيضاً: «kedi maması».', '«kedi maması» = خۆراکی پشیلە.'),
    },
  ]),
  ...pack('family', 'b1', 'noun', [
    w('biberon', 'bi-be-RON', 'رضّاعة', 'شووشەی شیر',
      ['Biberonları sıcak suyla temizledim.', 'bi-be-ron-la-RI sı-CAK suy-LA te-miz-le-DİM', 'نظّفت الرضّاعات بالماء الساخن.', 'شووشەکانی شیرم بە ئاوی گەرم پاک کردەوە.']),
    {
      ...w('beşik', 'be-ŞİK', 'مهد', 'بێشکە',
        ['Bebek beşikte mışıl mışıl uyuyor.', 'be-BEK be-şik-TE mı-ŞIL mı-şıl u-yu-YOR', 'ينام الطفل في المهد نوماً هانئاً.', 'منداڵەکە لە بێشکەکەدا بە ئارامی دەخەوێت.']),
      note: b('«mışıl mışıl» نوم هادئ عميق.', '«mışıl mışıl» = خەوی ئارام.'),
    },
    w('ninni', 'nin-Nİ', 'تهويدة', 'لایە لایە',
      ['Anneannem bana hep aynı ninniyi söylerdi.', 'an-ne-an-NEM ba-NA HEP ay-NI nin-ni-Yİ söy-ler-Dİ', 'كانت جدّتي تغنّي لي دائماً التهويدة نفسها.', 'داپیرەم هەمیشە هەمان لایە لایەی بۆ دەگوتم.']),
    w('çocukluk', 'ço-cuk-LUK', 'الطفولة', 'منداڵی',
      ['Çocukluğum bir sahil kasabasında geçti.', 'ço-cuk-lu-ĞUM BİR sa-HİL ka-sa-ba-sın-DA geç-Tİ', 'قضيت طفولتي في بلدة ساحلية.', 'منداڵیم لە شارۆچکەیەکی کەنار دەریادا تێپەڕی.']),
  ]),
  ...pack('family', 'b2', 'noun', [
    w('ergenlik', 'er-gen-LİK', 'المراهقة', 'هەرزەکاری',
      ['Ergenlik döneminde gençler kolay kırılabilir.', 'er-gen-LİK dö-ne-min-DE genç-LER ko-LAY kı-rı-la-bi-LİR', 'قد يكون الشباب سريعي التأثّر في فترة المراهقة.', 'لە قۆناغی هەرزەکاریدا گەنجەکان بە ئاسانی دڵیان دەشکێت.']),
    w('ergen', 'er-GEN', 'مراهق', 'هەرزەکار',
      ['Ergen çocuğumla konuşmak bazen çok zor.', 'er-GEN ço-cu-ğum-LA ko-nuş-MAK BA-zen ÇOK ZOR', 'التحدّث مع ابني المراهق صعب جداً أحياناً.', 'قسەکردن لەگەڵ منداڵە هەرزەکارەکەم هەندێک جار زۆر قورسە.']),
  ]),
  ...pack('family', 'b2', 'verb', [
    w('emzirmek', 'em-zir-MEK', 'يُرضع', 'شیر پێدان',
      ['Doktor bebeği ilk altı ay emzirmeyi önerdi.', 'dok-TOR be-be-Ğİ İLK al-TI AY em-zir-me-Yİ ö-ner-Dİ', 'نصح الطبيب بإرضاع الطفل في الأشهر الستة الأولى.', 'دکتۆرەکە ئامۆژگاری کرد منداڵەکە لە شەش مانگی یەکەمدا شیری پێ بدرێت.']),
  ]),
  ...pack('work', 'b1', 'noun', [
    w('doğum izni', 'do-ĞUM iz-ni', 'إجازة الأمومة', 'مۆڵەتی منداڵبوون',
      ['Doğum izni bittikten sonra işe döndü.', 'do-ĞUM iz-ni bit-tik-TEN SON-ra i-ŞE dön-DÜ', 'عادت إلى العمل بعد انتهاء إجازة الأمومة.', 'دوای تەواوبوونی مۆڵەتی منداڵبوون گەڕایەوە سەر کار.']),
  ]),
];

const PLAY_AND_BEHAVIOUR: VocabItem[] = [
  ...pack('places', 'a2', 'noun', [
    w('salıncak', 'sa-lın-CAK', 'أرجوحة', 'جۆلانە',
      ['Çocuklar parkta salıncakta sallanıyor.', 'ço-cuk-LAR park-TA sa-lın-cak-TA sal-la-nı-YOR', 'يتأرجح الأطفال على الأرجوحة في الحديقة.', 'منداڵەکان لە پارکەکەدا لەسەر جۆلانەکە جۆلانێ دەکەن.']),
    w('kaydırak', 'kay-dı-RAK', 'زحليقة', 'خلیسکێنە',
      ['Küçük kız kaydıraktan kayarken gülüyordu.', 'kü-ÇÜK KIZ kay-dı-rak-TAN ka-yar-KEN gü-lü-YOR-du', 'كانت الفتاة الصغيرة تضحك وهي تتزحلق على الزحليقة.', 'کچە بچکۆلەکە کاتی لە خلیسکێنەکە دادەخلیسکا پێدەکەنی.']),
    w('oyun parkı', 'o-YUN par-kı', 'ملعب أطفال', 'یاریگای منداڵان',
      ['Evimizin yanında büyük bir oyun parkı var.', 'e-vi-mi-ZİN ya-nın-DA bü-YÜK BİR o-YUN par-kı VAR', 'بجانب بيتنا ملعب أطفال كبير.', 'لە تەنیشت ماڵەکەمان یاریگایەکی گەورەی منداڵان هەیە.']),
  ]),
  ...pack('personality', 'a2', 'adjective', [
    {
      ...w('uslu', 'us-LU', 'مؤدّب، هادئ (للطفل)', 'ژیر',
        ['Misafirlikte uslu durursan sana dondurma alırım.', 'mi-sa-fir-lik-TE us-LU du-rur-SAN sa-NA don-dur-MA a-lı-RIM', 'إن بقيت مؤدّباً عند الضيوف فسأشتري لك مثلّجات.', 'ئەگەر لە میوانیدا ژیر بیت، بەستەنیت بۆ دەکڕم.']),
      opposite: ['yaramaz'],
      note: b('يُقال للأطفال غالباً: «uslu dur» كُن مؤدّباً.', 'زۆرجار بۆ منداڵ: «uslu dur».'),
    },
  ]),
  ...reviewKurdish([
    ...pack('family', 'b1', 'noun', [
      w('emzik', 'em-ZİK', 'لهّاية', 'مەمکۆڵە',
        ['Bebek emziği olmadan uyumuyor.', 'be-BEK em-zi-Ğİ OL-ma-dan u-YU-mu-yor', 'لا ينام الطفل بلا لهّاية.', 'منداڵەکە بێ مەمکۆڵە ناخەوێت.']),
    ]),
    ...pack('personality', 'b1', 'adjective', [
      w('şımarık', 'şı-ma-RIK', 'مدلّل', 'بەناز',
        ['Çok şımarık bir çocuk, her istediğini alıyor.', 'ÇOK şı-ma-RIK BİR ço-CUK HER is-te-di-ği-Nİ a-lı-YOR', 'إنه طفل مدلّل جداً، يحصل على كل ما يريد.', 'منداڵێکی زۆر بەنازە، هەرچی بیەوێت وەریدەگرێت.']),
    ]),
  ], 'regional Sorani words for "pacifier" and "spoiled"'),
];

export const LEX_B20_CHILDHOOD: VocabItem[] = [...BABIES, ...PLAY_AND_BEHAVIOUR];
