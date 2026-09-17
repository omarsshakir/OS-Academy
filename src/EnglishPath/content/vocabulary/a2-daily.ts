import { words } from '../helpers';

/**
 * A2 vocabulary, part one: the words that turn a beginner's sentences into an
 * adult's — shopping, money, health, the house, and the verbs of an ordinary
 * week.
 */

export const A2_SHOPPING = words('a2', 'money', [
  ['shopping', 'ˈʃɒp.ɪŋ', 'n', 'تسوّق', 'I do the shopping on Saturdays.', 'go shopping, do the shopping.'],
  ['customer', 'ˈkʌs.tə.mə', 'n', 'زبون', 'The shop was full of customers.'],
  ['receipt', 'rɪˈsiːt', 'n', 'إيصال', 'Keep the receipt in case you return it.', 'The p is silent.'],
  ['change', 'tʃeɪndʒ', 'n', 'فكة / باقي', 'Here is your change.', 'Also a verb: to change money.'],
  ['cash', 'kæʃ', 'n', 'نقد', 'Do you take cash or only cards?'],
  ['card', 'kɑːd', 'n', 'بطاقة', 'I paid by card.'],
  ['discount', 'ˈdɪs.kaʊnt', 'n', 'خصم', 'There is a ten per cent discount today.'],
  ['sale', 'seɪl', 'n', 'تخفيضات', 'These shoes were in the sale.'],
  ['size', 'saɪz', 'n', 'مقاس', 'Do you have this in a larger size?'],
  ['try on', 'traɪ ɒn', 'phr', 'يقيس (ملابس)', 'Can I try this on?'],
  ['return', 'rɪˈtɜːn', 'v', 'يُرجع', 'I returned the jacket because it was too small.'],
  ['afford', 'əˈfɔːd', 'v', 'يقدر على الشراء', 'We cannot afford a new car this year.', 'Nearly always with can / cannot.'],
  ['borrow', 'ˈbɒr.əʊ', 'v', 'يستعير', 'Can I borrow your charger?', 'You borrow from someone; they lend to you.'],
  ['lend', 'lend', 'v', 'يُقرض', 'Could you lend me your charger?', 'You lend to someone; they borrow from you.'],
  ['spend', 'spend', 'v', 'ينفق', 'We spent too much at the weekend.', 'spend money on something, spend time doing something.'],
  ['save', 'seɪv', 'v', 'يوفّر', 'She is saving for a flat.'],
  ['cost', 'kɒst', 'v', 'يكلّف', 'How much does it cost?'],
  ['bill', 'bɪl', 'n', 'فاتورة', 'Could we have the bill, please?'],
  ['worth', 'wɜːθ', 'adj', 'يستحق', 'The trip was worth the money.', 'worth + noun or -ing: worth seeing.'],
]);

export const A2_HEALTH = words('a2', 'health', [
  ['health', 'helθ', 'n', 'صحة', 'Walking is good for your health.'],
  ['appointment', 'əˈpɔɪnt.mənt', 'n', 'موعد', 'I have an appointment at four.', 'make / cancel an appointment.'],
  ['chemist', 'ˈkem.ɪst', 'n', 'صيدلية', 'The chemist is open until nine.', 'American English: drugstore, pharmacy.'],
  ['headache', 'ˈhed.eɪk', 'n', 'صداع', 'I have a headache.', 'Also: toothache, stomachache, backache.'],
  ['fever', 'ˈfiː.və', 'n', 'حمّى', 'The child has a fever.'],
  ['cough', 'kɒf', 'n', 'سعال', 'That cough sounds bad.', 'Rhymes with "off".'],
  ['injury', 'ˈɪn.dʒər.i', 'n', 'إصابة', 'He came back after a knee injury.'],
  ['treatment', 'ˈtriːt.mənt', 'n', 'علاج', 'The treatment lasts three weeks.'],
  ['hurt', 'hɜːt', 'v', 'يؤلم', 'My shoulder hurts when I lift things.'],
  ['recover', 'rɪˈkʌv.ə', 'v', 'يتعافى', 'She recovered quickly.'],
  ['exercise', 'ˈek.sə.saɪz', 'n', 'تمرين', 'Half an hour of exercise a day is enough.'],
  ['healthy', 'ˈhel.θi', 'adj', 'صحي', 'They eat a healthy diet.'],
  ['dangerous', 'ˈdeɪn.dʒər.əs', 'adj', 'خطير', 'That road is dangerous at night.'],
  ['safe', 'seɪf', 'adj', 'آمن', 'The neighbourhood is safe.'],
]);

export const A2_HOUSE = words('a2', 'home', [
  ['furniture', 'ˈfɜː.nɪ.tʃə', 'n', 'أثاث', 'We need furniture for the living room.', 'Uncountable: a piece of furniture.'],
  ['sofa', 'ˈsəʊ.fə', 'n', 'أريكة', 'The sofa is too big for this room.'],
  ['cupboard', 'ˈkʌb.əd', 'n', 'خزانة', 'The plates are in the cupboard.', 'Said /ˈkʌbəd/ — the p is silent.'],
  ['fridge', 'frɪdʒ', 'n', 'ثلاجة', 'There is milk in the fridge.', 'Short for refrigerator.'],
  ['oven', 'ˈʌv.ən', 'n', 'فرن', 'Put it in the oven for twenty minutes.'],
  ['washing machine', 'ˈwɒʃ.ɪŋ məˌʃiːn', 'n', 'غسالة', 'The washing machine is broken again.'],
  ['rent', 'rent', 'n', 'إيجار', 'The rent is due on the first.', 'Also a verb: to rent a flat.'],
  ['landlord', 'ˈlænd.lɔːd', 'n', 'مالك العقار', 'I called the landlord about the heating.'],
  ['neighbourhood', 'ˈneɪ.bə.hʊd', 'n', 'حي', 'It is a quiet neighbourhood.'],
  ['tidy', 'ˈtaɪ.di', 'adj', 'مرتّب', 'Her desk is always tidy.', 'Also a verb: to tidy up.'],
  ['messy', 'ˈmes.i', 'adj', 'فوضوي', 'The kitchen was messy after the party.'],
  ['comfortable', 'ˈkʌmf.tə.bəl', 'adj', 'مريح', 'This chair is very comfortable.', 'Often said with three syllables: /ˈkʌmf.tə.bəl/.'],
  ['move', 'muːv', 'v', 'ينتقل', 'They moved to Ankara last year.', 'move house, move in, move out.'],
  ['share', 'ʃeə', 'v', 'يتشارك', 'I share a flat with two friends.'],
  ['repair', 'rɪˈpeə', 'v', 'يصلح', 'Someone came to repair the boiler.'],
]);

export const A2_ROUTINE = words('a2', 'core', [
  ['wake up', 'weɪk ʌp', 'phr', 'يستيقظ', 'I wake up at six every day.'],
  ['get up', 'ɡet ʌp', 'phr', 'ينهض', 'He gets up as soon as the alarm rings.'],
  ['get dressed', 'ɡet drest', 'phr', 'يرتدي ملابسه', 'She got dressed and left.'],
  ['have a shower', 'hæv ə ˈʃaʊ.ə', 'phr', 'يستحم', 'I have a shower before breakfast.'],
  ['leave home', 'liːv həʊm', 'phr', 'يغادر البيت', 'We leave home at half past seven.'],
  ['finish', 'ˈfɪn.ɪʃ', 'v', 'ينهي', 'I finish work at five.', 'finish + -ing: finish reading.'],
  ['relax', 'rɪˈlæks', 'v', 'يسترخي', 'We relax on Sunday afternoons.'],
  ['cook', 'kʊk', 'v', 'يطبخ', 'He cooks better than I do.'],
  ['wash', 'wɒʃ', 'v', 'يغسل', 'Wash your hands before you eat.'],
  ['tidy up', 'ˈtaɪ.di ʌp', 'phr', 'يرتّب', 'Can you tidy up before they come?'],
  ['go to bed', 'ɡəʊ tə bed', 'phr', 'يذهب للنوم', 'I go to bed around eleven.'],
  ['stay up', 'steɪ ʌp', 'phr', 'يسهر', 'We stayed up to watch the match.'],
  ['fall asleep', 'fɔːl əˈsliːp', 'phr', 'يغفو', 'He fell asleep on the sofa.'],
  ['be late for', 'bi leɪt fə', 'phr', 'يتأخر عن', 'I was late for the meeting.'],
  ['on time', 'ɒn taɪm', 'phr', 'في الموعد', 'The train left on time.', 'On time = punctual; in time = early enough.'],
  ['in time', 'ɪn taɪm', 'phr', 'في الوقت المناسب', 'We arrived in time to see the start.'],
  ['as soon as', 'əz suːn əz', 'phr', 'حالما', 'Call me as soon as you land.'],
  ['once a week', 'wʌns ə wiːk', 'phr', 'مرة في الأسبوع', 'We meet once a week.', 'twice a week, three times a week.'],
]);

export const A2_FOOD_EXTRA = words('a2', 'food', [
  ['recipe', 'ˈres.ɪ.pi', 'n', 'وصفة', 'She gave me the recipe.', 'Three syllables: /ˈres.ɪ.pi/.'],
  ['ingredient', 'ɪnˈɡriː.di.ənt', 'n', 'مكوّن', 'The ingredients are on the packet.'],
  ['flour', 'flaʊə', 'n', 'طحين', 'Add two cups of flour.', 'Sounds like "flower".'],
  ['oil', 'ɔɪl', 'n', 'زيت', 'Heat the oil in a pan.'],
  ['pepper', 'ˈpep.ə', 'n', 'فلفل', 'Salt and pepper, please.'],
  ['taste', 'teɪst', 'v', 'يتذوق', 'Taste it before you add salt.', 'Also a noun: a good taste.'],
  ['boil', 'bɔɪl', 'v', 'يغلي', 'Boil the water first.'],
  ['fry', 'fraɪ', 'v', 'يقلي', 'Fry the onions for five minutes.'],
  ['bake', 'beɪk', 'v', 'يخبز', 'She bakes bread every Friday.'],
  ['order', 'ˈɔː.də', 'v', 'يطلب', 'We ordered two pizzas.'],
  ['book a table', 'bʊk ə ˈteɪ.bəl', 'phr', 'يحجز طاولة', 'I booked a table for eight.', 'British English; American: make a reservation.'],
  ['starter', 'ˈstɑː.tə', 'n', 'مقبلات', 'We shared a starter.'],
  ['main course', 'meɪn kɔːs', 'n', 'الطبق الرئيسي', 'For the main course I had fish.'],
  ['dessert', 'dɪˈzɜːt', 'n', 'حلوى', 'There is ice cream for dessert.', 'Two s: desert /ˈdez.ət/ is sand.'],
  ['vegetarian', 'ˌvedʒ.ɪˈteə.ri.ən', 'adj', 'نباتي', 'Do you have a vegetarian option?'],
]);

export const A2_DAILY_WORDS = [
  ...A2_SHOPPING, ...A2_HEALTH, ...A2_HOUSE, ...A2_ROUTINE, ...A2_FOOD_EXTRA,
];
