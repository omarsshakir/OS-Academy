import type { VocabItem } from '@/TurkishPath/types/content';
import { b, pack, reviewKurdish, w } from '../shared/helpers';

/**
 * Lexicon batch 05 — the practical words the A2–B1 core left out: minor
 * ailments and first aid, kitchen utensils and actions, household odds and
 * ends, and the parts of a car a learner meets at a driving school or a
 * rental desk.
 *
 * Kitchen-tool and injury vocabulary varies by region in Sorani; those
 * renderings are marked for review rather than presented as settled.
 */

const BODY: VocabItem[] = [
  ...pack('health', 'a2', 'verb', [
    w('öksürmek', 'ök-sür-MEK', 'يسعل', 'کۆکین',
      ['Bütün gece öksürdüm.', 'bü-TÜN ge-CE ök-sür-DÜM', 'سعلتُ طوال الليل.', 'هەموو شەو کۆکیم.']),
  ]),
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('kaşımak', 'ka-şı-MAK', 'يحكّ (الجلد)', 'خوراندن',
        ['Sivrisinek ısırığını kaşıma, kızarır.', 'siv-ri-si-NEK ı-sı-rı-ğı-NI ka-ŞI-ma kı-za-RIR', 'لا تحكّ لسعة البعوضة، ستحمرّ.', 'شوێنی گەزینی مێشوولەکە مەخورێنە، سوور دەبێتەوە.']),
      note: b('«kaşımak» يحكّ (متعدٍّ)؛ أما «kaşınmak» فهو الشعور بالحكّة.', '«kaşımak» خوراندن؛ «kaşınmak» خوران.'),
    },
    w('titremek', 'tit-re-MEK', 'يرتجف', 'لەرزین',
      ['Soğuktan titriyordu.', 'so-ğuk-TAN tit-ri-YOR-du', 'كان يرتجف من البرد.', 'لە سەرمادا دەلەرزی.']),
  ]),
  ...reviewKurdish(pack('health', 'b2', 'verb', [
    {
      ...w('incinmek', 'in-cin-MEK', 'يتأذّى، يُجرح', 'ئازار پێگەیشتن',
        ['Düşünce kolum incindi.', 'dü-şün-CE ko-LUM in-cin-Dİ', 'تأذّت ذراعي حين وقعت.', 'کاتی کەوتم باڵم ئازاری پێگەیشت.']),
      note: b('يُستعمل معنوياً أيضاً: «sözlerine incindim» جرحتني كلماتك.', 'بە واتای دڵشکانیش: «sözlerine incindim».'),
    },
    w('burkmak', 'burk-MAK', 'يلوي المفصل، يُصاب بالتواء', 'وەرگەڕانی جومگە',
      ['Merdivenden inerken ayağımı burktum.', 'mer-di-ven-DEN i-ner-KEN a-ya-ğı-MI burk-TUM', 'لويتُ قدمي وأنا أنزل الدرج.', 'کاتی لە پلیکانەکان دادەبەزیم پێم وەرگەڕا.']),
  ]), 'Sorani wording for injury and sprain varies by region'),
  ...pack('health', 'b1', 'noun', [
    w('kaşıntı', 'ka-şın-TI', 'حكّة', 'خوران',
      ['Sırtımda bir kaşıntı var.', 'sır-tım-DA BİR ka-şın-TI VAR', 'عندي حكّة في ظهري.', 'پشتم دەخورێت.']),
    w('merhem', 'mer-HEM', 'مرهم', 'مەرهەم',
      ['Yanığa bu merhemi sür.', 'ya-nı-ĞA BU mer-he-Mİ SÜR', 'ادهن الحرق بهذا المرهم.', 'ئەم مەرهەمە لە سووتاوییەکە بدە.']),
    w('termometre', 'ter-mo-MET-re', 'ميزان الحرارة', 'گەرمیپێو',
      ['Termometre otuz sekiz dereceyi gösteriyor.', 'ter-mo-MET-re o-TUZ se-KİZ de-re-ce-Yİ gös-te-ri-YOR', 'يشير ميزان الحرارة إلى ثمانٍ وثلاثين درجة.', 'گەرمیپێوەکە سی و هەشت پلە نیشان دەدات.']),
    {
      ...w('acil servis', 'a-CİL ser-vis', 'قسم الطوارئ', 'بەشی فریاکەوتن',
        ['Onu hemen acil servise götürdüler.', 'o-NU he-MEN a-CİL ser-vi-SE gö-tür-dü-LER', 'نقلوه فوراً إلى قسم الطوارئ.', 'دەستبەجێ گەیاندیانە بەشی فریاکەوتن.']),
      note: b('يُختصر في الكلام إلى «acil»: «acile gittik» ذهبنا إلى الطوارئ.', 'بە کورتی «acil»: «acile gittik».'),
    },
  ]),
  ...pack('health', 'b2', 'noun', [
    w('kabızlık', 'ka-bız-LIK', 'إمساك', 'قەبزی',
      ['Lifli yiyecekler kabızlığa iyi gelir.', 'lif-Lİ yi-ye-cek-LER ka-bız-lı-ĞA i-Yİ ge-LİR', 'الأطعمة الغنية بالألياف تفيد في الإمساك.', 'خواردنی ڕیشاڵدار بۆ قەبزی باشە.']),
    w('morluk', 'mor-LUK', 'كدمة', 'شینبوونەوە',
      ['Kolundaki morluk ne zaman oldu?', 'ko-lun-da-Kİ mor-LUK NE za-MAN ol-DU', 'متى أصابتك هذه الكدمة على ذراعك؟', 'ئەو شینبوونەوەیەی سەر باڵت کەی دروست بوو؟']),
    w('sargı', 'sar-GI', 'ضمادة', 'باندێج',
      ['Sargıyı her gün değiştirmeniz gerekiyor.', 'sar-gı-YI HER GÜN de-ğiş-tir-me-NİZ ge-re-ki-YOR', 'يجب تغيير الضمادة كل يوم.', 'پێویستە هەموو ڕۆژێک باندێجەکە بگۆڕن.']),
  ]),
];

const KITCHEN: VocabItem[] = [
  ...pack('food', 'b1', 'verb', [
    {
      ...w('süzmek', 'süz-MEK', 'يصفّي', 'پاڵاوتن',
        ['Makarnayı süzüp üstüne sos dök.', 'ma-kar-na-YI sü-ZÜP üs-tü-NE SOS DÖK', 'صفِّ المعكرونة وصبّ عليها الصلصة.', 'ماکارۆنییەکە بپاڵێوە و سۆسەکەی بەسەردا بکە.']),
      note: b('معنى آخر: «يتفحّص بنظره» — «beni baştan aşağı süzdü» تفحّصني من رأسي إلى قدمي.', 'واتای تر: بە چاو پشکنین — «beni baştan aşağı süzdü».'),
    },
  ]),
  ...reviewKurdish(pack('food', 'b1', 'verb', [
    w('rendelemek', 'ren-de-le-MEK', 'يبشر', 'ڕەندەکردن',
      ['Salata için bir havuç rendele.', 'sa-la-TA i-ÇİN BİR ha-VUÇ ren-de-LE', 'ابشر جزرة للسلطة.', 'گێزەرێک بۆ زەڵاتەکە ڕەندە بکە.']),
  ]), 'kitchen-tool vocabulary varies by region in Sorani'),
  ...pack('verbs', 'b1', 'verb', [
    {
      ...w('ezmek', 'ez-MEK', 'يهرس، يسحق', 'پلیشاندنەوە',
        ['Patatesleri çatalla ez.', 'pa-ta-tes-le-Rİ ça-tal-LA EZ', 'اهرس البطاطس بالشوكة.', 'پەتاتەکان بە چەتاڵ بپلیشێنەوە.']),
      note: b('معنى آخر: «يدهس» بالسيارة.', 'واتای تر: پێدادان بە ئۆتۆمبێل.'),
    },
  ]),
  ...pack('house', 'a2', 'noun', [
    {
      ...w('kapak', 'ka-PAK', 'غطاء', 'سەرقاپاغ',
        ['Tencerenin kapağını kapat, su çabuk ısınsın.', 'ten-ce-re-NİN ka-pa-ğı-NI ka-PAT SU ça-BUK ı-sın-SIN', 'أغلق غطاء القدر لكي يسخن الماء بسرعة.', 'سەرقاپاغی مەنجەڵەکە دابخە با ئاوەکە زوو گەرم ببێت.']),
      note: b('يعني أيضاً غلاف الكتاب أو المجلة: «kitabın kapağı».', 'بەرگی کتێبیش: «kitabın kapağı».'),
    },
  ]),
  ...pack('house', 'b1', 'noun', [
    w('süzgeç', 'süz-GEÇ', 'مصفاة', 'پاڵێو',
      ['Pirinci süzgeçte yıka.', 'pi-rin-Cİ süz-geç-TE yı-KA', 'اغسل الأرز في المصفاة.', 'برنجەکە لە پاڵێودا بشۆ.']),
    {
      ...w('cezve', 'cez-VE', 'ركوة القهوة، كنكة', 'قاوەجۆش',
        ['Cezveye iki fincan su koydum.', 'cez-ve-YE i-Kİ fin-CAN SU koy-DUM', 'وضعت في الركوة ماء فنجانين.', 'ئاوی دوو فنجانم کردە ناو قاوەجۆشەکە.']),
      note: b('إناء صغير بمقبض طويل تُطبخ فيه القهوة التركية.', 'قاپێکی بچووک بە دەسکی درێژ بۆ لێنانی قاوەی تورکی.'),
    },
    {
      ...w('önlük', 'ön-LÜK', 'مريلة', 'پێشبەند',
        ['Yemek yaparken önlüğünü giy.', 'ye-MEK ya-par-KEN ön-lü-ğü-NÜ GİY', 'ارتدِ مريلتك وأنت تطبخ.', 'کاتی چێشت لێدەنێیت پێشبەندەکەت ببەستە.']),
      note: b('يعني أيضاً مريول المدرسة: «okul önlüğü».', 'بەرگی قوتابخانەش: «okul önlüğü».'),
    },
    w('kesme tahtası', 'kes-ME tah-ta-sı', 'لوح التقطيع', 'تەختەی بڕین',
      ['Soğanı kesme tahtasında doğra.', 'so-ğa-NI kes-ME tah-ta-sın-DA doğ-RA', 'قطّع البصل على لوح التقطيع.', 'پیازەکە لەسەر تەختەی بڕین ورد بکە.']),
  ]),
  ...reviewKurdish(pack('house', 'b1', 'noun', [
    w('kepçe', 'kep-ÇE', 'مغرفة', 'چەمچە',
      ['Çorbayı kepçeyle tabaklara koy.', 'çor-ba-YI kep-çey-LE ta-bak-la-RA KOY', 'اسكب الحساء في الأطباق بالمغرفة.', 'شۆربایەکە بە چەمچە بکە ناو قاپەکان.']),
    w('rende', 'ren-DE', 'مبشرة', 'ڕەندە',
      ['Rende çekmecenin içinde.', 'ren-DE çek-me-ce-NİN i-çin-DE', 'المبشرة في الدرج.', 'ڕەندەکە لە ناو دەرجەکەدایە.']),
    w('sürahi', 'sü-ra-Hİ', 'إبريق، دورق', 'سوراحی',
      ['Masaya bir sürahi su getirdi.', 'ma-sa-YA BİR sü-ra-Hİ SU ge-tir-Dİ', 'أحضر إبريق ماء إلى المائدة.', 'سوراحییەک ئاوی هێنایە سەر مێزەکە.']),
    w('mandal', 'man-DAL', 'ملقط الغسيل', 'گیرەی جل',
      ['Çamaşırları mandalla ipe astım.', 'ça-ma-şır-la-RI man-dal-LA i-PE as-TIM', 'علّقت الغسيل على الحبل بالملاقط.', 'جلەکانم بە گیرە بە پەتەکەوە هەڵواسی.']),
  ]), 'kitchen-tool and household vocabulary varies by region in Sorani'),
];

const HOUSEHOLD: VocabItem[] = [
  ...pack('house', 'a2', 'noun', [
    w('yorgan', 'yor-GAN', 'لحاف', 'لێفە',
      ['Kışın kalın bir yorgan kullanırız.', 'KI-şın ka-LIN BİR yor-GAN kul-la-nı-RIZ', 'نستعمل لحافاً سميكاً في الشتاء.', 'لە زستاندا لێفەیەکی ئەستوور بەکاردێنین.']),
    w('zil', 'ZİL', 'جرس', 'زەنگ',
      ['Kapının zili çaldı.', 'ka-pı-NIN zi-Lİ çal-DI', 'رنّ جرس الباب.', 'زەنگی دەرگاکە لێیدا.']),
  ]),
  ...pack('verbs', 'b1', 'verb', [
    w('kazmak', 'kaz-MAK', 'يحفر', 'هەڵکەندن',
      ['Köpek bahçede çukur kazıyor.', 'kö-PEK bah-çe-DE çu-KUR ka-zı-YOR', 'الكلب يحفر حفرة في الحديقة.', 'سەگەکە لە باخچەکەدا چاڵ هەڵدەکەنێت.']),
    w('delmek', 'del-MEK', 'يثقب', 'کون کردن',
      ['Duvarı delmek için matkap lazım.', 'du-va-RI del-MEK i-ÇİN mat-KAP la-ZIM', 'نحتاج مثقاباً لثقب الجدار.', 'بۆ کونکردنی دیوارەکە دریل پێویستە.']),
  ]),
  ...pack('tools', 'a2', 'noun', [
    {
      ...w('bant', 'BANT', 'شريط لاصق', 'شریتی لکێنەر',
        ['Kutuyu bantla kapattım.', 'ku-tu-YU bant-LA ka-pat-TIM', 'أغلقت الصندوق بالشريط اللاصق.', 'سندووقەکەم بە شریتی لکێنەر داخست.']),
      note: b('يعني أيضاً شريط التسجيل: «ses bandı».', 'شریتی تۆمارکردنیش: «ses bandı».'),
    },
    {
      ...w('cam', 'CAM', 'زجاج؛ زجاج النافذة', 'شووشە',
        ['Top camı kırdı.', 'TOP ca-MI kır-DI', 'كسرت الكرةُ الزجاج.', 'تۆپەکە شووشەکەی شکاند.']),
      note: b('يُطلق على زجاج النافذة وعلى النافذة نفسها: «camı aç» افتح النافذة.', '«camı aç» = پەنجەرەکە بکەرەوە.'),
    },
  ]),
  ...pack('tools', 'b1', 'noun', [
    w('yapıştırıcı', 'ya-pış-tı-rı-CI', 'غراء، لاصق', 'چەسپ',
      ['Kırık vazoyu yapıştırıcıyla onardım.', 'kı-RIK va-zo-YU ya-pış-tı-rı-cıy-LA o-nar-DIM', 'أصلحت المزهرية المكسورة بالغراء.', 'گوڵدانە شکاوەکەم بە چەسپ چاک کردەوە.']),
  ]),
  ...pack('clothing', 'a2', 'noun', [
    {
      ...w('cep', 'CEP', 'جيب', 'گیرفان',
        ['Bu ceketin cepleri çok derin.', 'BU ce-ke-TİN cep-le-Rİ ÇOK de-RİN', 'جيوب هذه السترة عميقة جداً.', 'گیرفانەکانی ئەم چاکەتە زۆر قووڵن.']),
      note: b('«cep telefonu» الهاتف المحمول.', '«cep telefonu» مۆبایل.'),
    },
  ]),
  ...pack('clothing', 'b1', 'noun', [
    {
      ...w('yaka', 'ya-KA', 'ياقة', 'یەخە',
        ['Gömleğin yakası kirlenmiş.', 'göm-le-ĞİN ya-ka-SI kir-len-MİŞ', 'اتّسخت ياقة القميص.', 'یەخەی کراسەکە پیس بووە.']),
      note: b('يعني أيضاً «جانب، ضفّة»: «Anadolu Yakası» الجانب الآسيوي من إسطنبول.', '«Anadolu Yakası» = لای ئاسیایی ئەستەنبوڵ.'),
    },
  ]),
];

const CAR: VocabItem[] = [
  ...pack('transportation', 'a2', 'noun', [
    w('ehliyet', 'eh-li-YET', 'رخصة القيادة', 'مۆڵەتی شۆفێری',
      ['Ehliyetimi geçen ay aldım.', 'eh-li-ye-ti-Mİ ge-ÇEN AY al-DIM', 'حصلت على رخصة القيادة الشهر الماضي.', 'مانگی ڕابردوو مۆڵەتی شۆفێریم وەرگرت.']),
  ]),
  ...pack('transportation', 'b1', 'noun', [
    w('direksiyon', 'di-rek-si-YON', 'مقود السيارة', 'سوکان',
      ['Direksiyonu iki elinle tut.', 'di-rek-si-yo-NU i-Kİ e-lin-LE TUT', 'أمسك المقود بكلتا يديك.', 'سوکانەکە بە هەردوو دەستت بگرە.']),
    w('fren', 'FREN', 'فرامل، مكابح', 'بریک',
      ['Kedi yola çıkınca frene bastım.', 'ke-Dİ yo-LA çı-kın-CA fre-NE bas-TIM', 'ضغطت على الفرامل حين خرجت القطة إلى الطريق.', 'کاتی پشیلەکە هاتە سەر ڕێگا پێم نا بە بریکدا.']),
    w('vites', 'Vİ-tes', 'ناقل الحركة، الغيار', 'گێڕ',
      ['Yokuşta vitesi düşür.', 'yo-kuş-TA vi-te-Sİ dü-ŞÜR', 'انقل إلى غيار أخفض في الطلعة.', 'لە سەرەوژوورەکەدا گێڕەکە دابەزێنە.']),
    {
      ...w('far', 'FAR', 'مصباح السيارة الأمامي', 'لایتی پێشەوە',
        ['Hava kararınca farları yak.', 'ha-VA ka-ra-rın-CA far-la-RI YAK', 'أضئ المصابيح الأمامية حين يحلّ الظلام.', 'کاتی تاریک بوو لایتەکانی پێشەوە هەڵبکە.']),
      note: b('يعني أيضاً «ظلّ الجفون» في التجميل: «göz farı».', 'سێبەری پێڵووش: «göz farı».'),
    },
    w('plaka', 'PLA-ka', 'لوحة أرقام السيارة', 'ژمارەی ئۆتۆمبێل',
      ['Arabanın plakasını not aldım.', 'a-ra-ba-NIN pla-ka-sı-NI NOT al-DIM', 'دوّنت رقم لوحة السيارة.', 'ژمارەی ئۆتۆمبێلەکەم نووسی.']),
    {
      ...w('lastik', 'las-TİK', 'إطار السيارة؛ مطّاط', 'تایە؛ لاستیک',
        ['Yolda arabanın lastiği patladı.', 'yol-DA a-ra-ba-NIN las-ti-Ğİ pat-la-DI', 'انفجر إطار السيارة في الطريق.', 'لە ڕێگادا تایەی ئۆتۆمبێلەکە تەقی.']),
      note: b('المادة نفسها «مطّاط»: «lastik eldiven» قفاز مطّاطي.', 'ماددەکەش: «lastik eldiven».'),
    },
    w('yaya geçidi', 'ya-YA ge-çi-di', 'ممرّ المشاة', 'پەڕینەوەی پیادە',
      ['Karşıya yaya geçidinden geçin.', 'KAR-şı-ya ya-YA ge-çi-din-DEN GE-çin', 'اعبروا إلى الجهة المقابلة من ممرّ المشاة.', 'لە شوێنی پەڕینەوەی پیادەوە بپەڕنەوە بۆ ئەوبەر.']),
  ]),
  ...pack('transportation', 'b2', 'noun', [
    {
      ...w('şerit', 'şe-RİT', 'مسار (في الطريق)؛ شريط', 'هێڵی ڕێگا',
        ['Sağ şeritten gidin.', 'SAĞ şe-rit-TEN Gİ-din', 'سيروا في المسار الأيمن.', 'لە هێڵی ڕاستەوە بڕۆن.']),
      note: b('يعني أيضاً «شريط» عموماً: «şerit metre» شريط القياس.', 'شریتیش بە گشتی: «şerit metre».'),
    },
  ]),
];

export const LEX_B05_BODY_HOME: VocabItem[] = [...BODY, ...KITCHEN, ...HOUSEHOLD, ...CAR];
