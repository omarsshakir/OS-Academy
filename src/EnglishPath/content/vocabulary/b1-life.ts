import { words } from '../helpers';

/**
 * B1 vocabulary, part two: personality, opinion, everyday problems and the
 * phrasal verbs that make speech sound spoken rather than written.
 */

export const B1_PERSONALITY = words('b1', 'people', [
  ['generous', 'ˈdʒen.ər.əs', 'adj', 'كريم', 'He is generous with his time.'],
  ['selfish', 'ˈsel.fɪʃ', 'adj', 'أناني', 'It was a selfish decision.'],
  ['reliable', 'rɪˈlaɪ.ə.bəl', 'adj', 'موثوق', 'She is the most reliable person on the team.'],
  ['stubborn', 'ˈstʌb.ən', 'adj', 'عنيد', 'He is too stubborn to ask for help.'],
  ['ambitious', 'æmˈbɪʃ.əs', 'adj', 'طموح', 'They are ambitious but realistic.'],
  ['sensible', 'ˈsen.sə.bəl', 'adj', 'عاقل', 'That was a sensible choice.', 'Sensible = wise. Sensitive = easily hurt.'],
  ['sensitive', 'ˈsen.sɪ.tɪv', 'adj', 'حساس', 'He is sensitive about his accent.'],
  ['cheerful', 'ˈtʃɪə.fəl', 'adj', 'مرح', 'She was cheerful all morning.'],
  ['strict', 'strɪkt', 'adj', 'صارم', 'Our teacher was strict but fair.'],
  ['shy', 'ʃaɪ', 'adj', 'خجول', 'He was shy at first.'],
  ['brave', 'breɪv', 'adj', 'شجاع', 'It was a brave thing to say.'],
  ['fair', 'feə', 'adj', 'عادل', 'That does not seem fair.'],
  ['attitude', 'ˈæt.ɪ.tʃuːd', 'n', 'موقف / سلوك', 'His attitude changed completely.'],
  ['behaviour', 'bɪˈheɪ.vjə', 'n', 'سلوك', 'The behaviour of the crowd was calm.', 'American spelling: behavior.'],
  ['sense of humour', 'sens əv ˈhjuː.mə', 'phr', 'حس الفكاهة', 'She has a dry sense of humour.'],
]);

export const B1_OPINION = words('b1', 'communication', [
  ['opinion', 'əˈpɪn.jən', 'n', 'رأي', 'In my opinion, the first plan was better.'],
  ['argument', 'ˈɑː.ɡjə.mənt', 'n', 'حجة / جدال', 'That is a strong argument.', 'Both a quarrel and a reason.'],
  ['reason', 'ˈriː.zən', 'n', 'سبب', 'Give me one good reason.'],
  ['advice', 'ədˈvaɪs', 'n', 'نصيحة', 'That is good advice.', 'Uncountable. The verb is advise /ədˈvaɪz/.'],
  ['suggestion', 'səˈdʒes.tʃən', 'n', 'اقتراح', 'Can I make a suggestion?'],
  ['decision', 'dɪˈsɪʒ.ən', 'n', 'قرار', 'It was a difficult decision.', 'make a decision, not "take" it, in most English.'],
  ['agree', 'əˈɡriː', 'v', 'يوافق', 'I agree with you.', 'agree with a person, agree on a plan.'],
  ['disagree', 'ˌdɪs.əˈɡriː', 'v', 'يختلف', 'They disagreed about the price.'],
  ['admit', 'ədˈmɪt', 'v', 'يعترف', 'He admitted that he was wrong.'],
  ['suggest', 'səˈdʒest', 'v', 'يقترح', 'I suggest leaving early.', 'suggest doing, or suggest that we do — never "suggest me".'],
  ['complain', 'kəmˈpleɪn', 'v', 'يشتكي', 'She complained about the noise.'],
  ['apologise', 'əˈpɒl.ə.dʒaɪz', 'v', 'يعتذر', 'He apologised for the delay.', 'apologise for something, to someone.'],
  ['persuade', 'pəˈsweɪd', 'v', 'يقنع', 'They persuaded him to stay.'],
  ['mention', 'ˈmen.ʃən', 'v', 'يذكر', 'She did not mention the cost.'],
  ['point out', 'pɔɪnt aʊt', 'phr', 'يشير إلى', 'He pointed out a mistake in the total.'],
  ['as far as I know', 'əz fɑːr əz aɪ nəʊ', 'phr', 'على حد علمي', 'As far as I know, the office is closed.'],
]);

export const B1_PROBLEMS = words('b1', 'core', [
  ['problem', 'ˈprɒb.ləm', 'n', 'مشكلة', 'We found the problem in an hour.'],
  ['solution', 'səˈluː.ʃən', 'n', 'حل', 'The simplest solution is usually right.'],
  ['issue', 'ˈɪʃ.uː', 'n', 'مسألة', 'There is an issue with the booking.'],
  ['risk', 'rɪsk', 'n', 'مخاطرة', 'It is worth the risk.'],
  ['avoid', 'əˈvɔɪd', 'v', 'يتجنّب', 'Avoid travelling at rush hour.', 'avoid + -ing.'],
  ['solve', 'sɒlv', 'v', 'يحل', 'We solved it by restarting everything.'],
  ['fix', 'fɪks', 'v', 'يصلح', 'Can you fix it, or should we replace it?'],
  ['replace', 'rɪˈpleɪs', 'v', 'يستبدل', 'They replaced the whole unit.'],
  ['cancel', 'ˈkæn.səl', 'v', 'يلغي', 'The flight was cancelled.'],
  ['refuse', 'rɪˈfjuːz', 'v', 'يرفض', 'She refused to sign.'],
  ['accept', 'əkˈsept', 'v', 'يقبل', 'He accepted the offer.'],
  ['deserve', 'dɪˈzɜːv', 'v', 'يستحق', 'They deserve an apology.'],
  ['depend on', 'dɪˈpend ɒn', 'phr', 'يعتمد على', 'It depends on the weather.', 'Always with on.'],
  ['look after', 'lʊk ˈɑːf.tə', 'phr', 'يعتني بـ', 'Who looks after the children?'],
  ['give up', 'ɡɪv ʌp', 'phr', 'يستسلم / يقلع عن', 'He gave up smoking two years ago.'],
  ['find out', 'faɪnd aʊt', 'phr', 'يكتشف', 'I found out later that it was free.'],
  ['put off', 'pʊt ɒf', 'phr', 'يؤجّل', 'They put the meeting off until Monday.'],
  ['turn down', 'tɜːn daʊn', 'phr', 'يرفض / يخفض', 'She turned down the offer.'],
]);

export const B1_CITY_LIFE = words('b1', 'city', [
  ['traffic', 'ˈtræf.ɪk', 'n', 'حركة المرور', 'The traffic was terrible this morning.', 'Uncountable.'],
  ['rush hour', 'ˈrʌʃ aʊə', 'n', 'ساعة الذروة', 'Avoid the motorway at rush hour.'],
  ['public transport', 'ˌpʌb.lɪk ˈtræn.spɔːt', 'n', 'النقل العام', 'Public transport here is cheap and frequent.'],
  ['suburb', 'ˈsʌb.ɜːb', 'n', 'ضاحية', 'They moved to a suburb outside the city.'],
  ['council', 'ˈkaʊn.səl', 'n', 'مجلس بلدي', 'The council repaired the road.'],
  ['facility', 'fəˈsɪl.ə.ti', 'n', 'مرفق', 'The building has good facilities.'],
  ['accommodation', 'əˌkɒm.əˈdeɪ.ʃən', 'n', 'سكن', 'Accommodation near the centre is expensive.', 'Uncountable in British English.'],
  ['landmark', 'ˈlænd.mɑːk', 'n', 'معلم', 'The bridge is the city’s best-known landmark.'],
  ['crowd', 'kraʊd', 'n', 'حشد', 'A crowd gathered outside.'],
  ['queue', 'kjuː', 'n', 'طابور', 'There was a queue around the block.', 'Said /kjuː/. American English: line.'],
  ['commute', 'kəˈmjuːt', 'v', 'يتنقل للعمل', 'She commutes an hour each way.'],
]);

export const B1_LIFE_WORDS = [...B1_PERSONALITY, ...B1_OPINION, ...B1_PROBLEMS, ...B1_CITY_LIFE];
