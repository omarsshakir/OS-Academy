import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, w } from '../shared/helpers';

/**
 * Lexicon batch 02 — landscape, administrative geography and the environment.
 *
 * `il` and `ilçe` are the two words every form in Turkey asks for, and neither
 * was in the curriculum. `yayla` is here because it names something both
 * Turkish and Kurdish village life share — the high summer pasture — and Sorani
 * has the exact word for it.
 */

const LAND: VocabItem[] = [
  ...pack('geography', 'a2', 'noun', [
    w('okyanus', 'ok-ya-NUS', 'محيط', 'زەریا',
      ['Pasifik dünyanın en büyük okyanusu.', 'pa-si-FİK dün-ya-NIN EN bü-YÜK ok-ya-nu-SU', 'المحيط الهادئ أكبر محيط في العالم.', 'زەریای هێمن گەورەترین زەریای جیهانە.']),
    w('çöl', 'ÇÖL', 'صحراء', 'بیابان',
      ['Çölde gündüz sıcak, gece soğuk.', 'çöl-DE gün-DÜZ sı-CAK ge-CE so-ĞUK', 'في الصحراء يكون النهار حارّاً والليل بارداً.', 'لە بیاباندا ڕۆژ گەرمە و شەو سارد.']),
    w('başkent', 'baş-KENT', 'عاصمة', 'پایتەخت',
      ['Türkiye’nin başkenti Ankara’dır.', 'tür-ki-YE-nin baş-ken-Tİ AN-ka-ra-dır', 'عاصمة تركيا أنقرة.', 'پایتەختی تورکیا ئەنقەرەیە.']),
  ]),
  ...pack('geography', 'b1', 'noun', [
    w('kıta', 'kı-TA', 'قارّة', 'کیشوەر',
      ['Asya en kalabalık kıtadır.', 'AS-ya EN ka-la-ba-LIK kı-TA-dır', 'آسيا أكثر القارّات سكّاناً.', 'ئاسیا پڕدانیشتووانترین کیشوەرە.']),
    w('vadi', 'va-Dİ', 'وادٍ', 'دۆڵ',
      ['Köy iki dağın arasındaki vadide.', 'KÖY i-Kİ da-ĞIN a-ra-sın-da-Kİ va-di-DE', 'القرية في الوادي بين جبلين.', 'گوندەکە لە دۆڵی نێوان دوو شاخدایە.']),
    w('ova', 'o-VA', 'سهل', 'دەشت',
      ['Bu ovada buğday yetişiyor.', 'BU o-va-DA buğ-DAY ye-ti-şi-YOR', 'يُزرع القمح في هذا السهل.', 'گەنم لەم دەشتەدا دەڕوێت.']),
    {
      ...w('yayla', 'yay-LA', 'مصيف جبلي، مرعى صيفي مرتفع', 'هەوار',
        ['Yazın yaylaya çıkıyoruz.', 'ya-ZIN yay-la-YA çı-kı-YO-ruz', 'نصعد إلى المصيف الجبلي في الصيف.', 'هاوینان دەچینە هەوار.']),
      note: b('في الريف التركي: مرعى صيفي مرتفع يصعد إليه الناس بمواشيهم، وهو ما يسمّيه الكرد «هەوار».', 'لە لادێی تورکیدا: لەوەڕگای هاوینەی بەرز، هەمان «هەوار»ی کوردی.'),
    },
    w('şelale', 'şe-la-LE', 'شلّال', 'تاڤگە',
      ['Şelalenin sesi çok güzel.', 'şe-la-le-NİN se-Sİ ÇOK gü-ZEL', 'صوت الشلّال جميل جداً.', 'دەنگی تاڤگەکە زۆر خۆشە.']),
    w('mağara', 'ma-ğa-RA', 'كهف، مغارة', 'ئەشکەوت',
      ['Mağaranın içi çok karanlık.', 'ma-ğa-ra-NIN i-Çİ ÇOK ka-ran-LIK', 'داخل الكهف مظلم جداً.', 'ناوی ئەشکەوتەکە زۆر تاریکە.']),
    w('volkan', 'vol-KAN', 'بركان', 'گڕکان',
      ['Volkan yüz yıldır sönmüş.', 'vol-KAN YÜZ yıl-DIR sön-MÜŞ', 'البركان خامد منذ مئة عام.', 'گڕکانەکە سەد ساڵە کوژاوەتەوە.']),
    w('bölge', 'böl-GE', 'منطقة، إقليم', 'ناوچە',
      ['Bu bölgede çok yağış olur.', 'BU böl-ge-DE ÇOK ya-ĞIŞ o-LUR', 'تهطل أمطار كثيرة في هذه المنطقة.', 'لەم ناوچەیەدا بارانێکی زۆر دەبارێت.']),
    {
      ...w('il', 'İL', 'محافظة', 'پارێزگا',
        ['Türkiye’de seksen bir il var.', 'tür-ki-YE-de sek-SEN BİR İL VAR', 'في تركيا إحدى وثمانون محافظة.', 'لە تورکیا هەشتا و یەک پارێزگا هەیە.']),
      note: b('التقسيم الإداري: «il» محافظة، وتحتها «ilçe» قضاء. وتسأل عنهما كل استمارة رسمية.', 'دابەشکردنی کارگێڕی: il پارێزگا، ilçe قەزا.'),
    },
    w('ilçe', 'il-ÇE', 'قضاء', 'قەزا',
      ['Hangi ilçede oturuyorsun?', 'HAN-gi il-çe-DE o-tu-ru-YOR-sun', 'في أيّ قضاء تسكن؟', 'لە چ قەزایەک دەژیت؟']),
  ]),
];

const ENVIRONMENT: VocabItem[] = pack('environment', 'b1', 'noun', [
  w('küresel ısınma', 'kü-re-SEL ı-sın-ma', 'الاحتباس الحراري', 'گەرمبوونی گۆی زەوی',
    ['Küresel ısınma buzulları eritiyor.', 'kü-re-SEL ı-sın-MA bu-zul-la-RI e-ri-ti-YOR', 'الاحتباس الحراري يذيب الأنهار الجليدية.', 'گەرمبوونی گۆی زەوی سەهۆڵبەندەکان دەتوێنێتەوە.']),
  w('güneş enerjisi', 'gü-NEŞ e-ner-ji-si', 'الطاقة الشمسية', 'وزەی خۆر',
    ['Evimizin elektriğini güneş enerjisinden alıyoruz.', 'e-vi-mi-ZİN e-lek-tri-ği-Nİ gü-NEŞ e-ner-ji-sin-DEN a-lı-YO-ruz', 'نحصل على كهرباء بيتنا من الطاقة الشمسية.', 'کارەبای ماڵەکەمان لە وزەی خۆرەوە وەردەگرین.']),
]);

export const LEX_B02_WORLD: VocabItem[] = [...LAND, ...ENVIRONMENT];
