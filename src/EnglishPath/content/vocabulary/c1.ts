import { words } from '../helpers';

/**
 * C1 vocabulary: precision. At this level the learner already has a word for
 * most things — what is missing is the *right* word, and the collocation that
 * makes it sound chosen rather than translated.
 */

export const C1_ACADEMIC = words('c1', 'academic', [
  ['acknowledge', 'əkˈnɒl.ɪdʒ', 'v', 'يقرّ بـ', 'The author acknowledges the limits of the study.'],
  ['address an issue', 'əˈdres ən ˈɪʃ.uː', 'phr', 'يعالج قضية', 'The paper addresses three separate issues.', 'A formal alternative to "deal with".'],
  ['advocate', 'ˈæd.və.keɪt', 'v', 'يدعو إلى', 'She advocates a slower approach.', 'Verb: -cate. Noun: ˈæd.və.kət.'],
  ['attribute', 'əˈtrɪb.juːt', 'v', 'يعزو', 'The rise is attributed to lower interest rates.', 'attribute something to something.'],
  ['constitute', 'ˈkɒn.stɪ.tʃuːt', 'v', 'يشكّل', 'These three factors constitute the whole argument.'],
  ['derive', 'dɪˈraɪv', 'v', 'يستمد', 'The figures derive from two separate surveys.'],
  ['emerge', 'ɪˈmɜːdʒ', 'v', 'يبرز', 'A clear pattern emerged after six months.'],
  ['entail', 'ɪnˈteɪl', 'v', 'يستلزم', 'The role entails a great deal of travel.'],
  ['illustrate', 'ˈɪl.ə.streɪt', 'v', 'يوضّح', 'The case illustrates the wider problem.'],
  ['imply', 'ɪmˈplaɪ', 'v', 'يلمّح', 'The findings imply a change of policy.', 'The writer implies; the reader infers.'],
  ['infer', 'ɪnˈfɜː', 'v', 'يستنتج', 'From this we can infer a seasonal effect.'],
  ['undermine', 'ˌʌn.dəˈmaɪn', 'v', 'يقوّض', 'The error undermines the whole conclusion.'],
  ['warrant', 'ˈwɒr.ənt', 'v', 'يستدعي', 'The result warrants further study.'],
  ['substantiate', 'səbˈstæn.ʃi.eɪt', 'v', 'يدعم بالأدلة', 'None of the claims were substantiated.'],
  ['scrutiny', 'ˈskruː.tɪ.ni', 'n', 'تدقيق', 'The figures did not survive close scrutiny.'],
  ['premise', 'ˈprem.ɪs', 'n', 'مقدمة منطقية', 'The argument rests on a false premise.'],
  ['paradigm', 'ˈpær.ə.daɪm', 'n', 'نموذج', 'The paper proposes a new paradigm.'],
  ['nuance', 'ˈnjuː.ɑːns', 'n', 'فارق دقيق', 'The translation loses the nuance of the original.'],
  ['caveat', 'ˈkæv.i.æt', 'n', 'تحفّظ', 'One caveat: the sample was small.'],
  ['consensus', 'kənˈsen.səs', 'n', 'إجماع', 'There is no consensus on the cause.'],
]);

export const C1_NUANCE = words('c1', 'communication', [
  ['arguably', 'ˈɑː.ɡju.ə.bli', 'adv', 'يمكن القول', 'It is arguably the best translation available.'],
  ['ostensibly', 'ɒsˈten.sə.bli', 'adv', 'ظاهريًا', 'The meeting was ostensibly about the budget.'],
  ['inevitably', 'ɪnˈev.ɪ.tə.bli', 'adv', 'حتمًا', 'Inevitably, the cost rose.'],
  ['notably', 'ˈnəʊ.tə.bli', 'adv', 'وبشكل لافت', 'Two regions, notably the south, saw no change.'],
  ['albeit', 'ɔːlˈbiː.ɪt', 'conj', 'وإن كان', 'The plan worked, albeit slowly.'],
  ['hence', 'hens', 'adv', 'ومن ثم', 'The data were incomplete; hence the caution.'],
  ['whereby', 'weəˈbaɪ', 'adv', 'حيث بموجبه', 'A system whereby staff rotate every six months.'],
  ['insofar as', 'ˌɪn.səʊˈfɑːr əz', 'phr', 'بقدر ما', 'The rule applies insofar as the contract allows.'],
  ['tentative', 'ˈten.tə.tɪv', 'adj', 'مبدئي', 'These are tentative conclusions.'],
  ['plausible', 'ˈplɔː.zə.bəl', 'adj', 'معقول', 'That is a plausible explanation.'],
  ['ambiguous', 'æmˈbɪɡ.ju.əs', 'adj', 'غامض / محتمل معنيين', 'The wording is ambiguous.'],
  ['compelling', 'kəmˈpel.ɪŋ', 'adj', 'مقنع بقوة', 'The evidence is compelling.'],
  ['marginal', 'ˈmɑː.dʒɪ.nəl', 'adj', 'هامشي', 'The improvement was marginal.'],
  ['profound', 'prəˈfaʊnd', 'adj', 'عميق', 'The change had a profound effect on the region.'],
  ['subtle', 'ˈsʌt.əl', 'adj', 'دقيق / خفي', 'There is a subtle difference between the two words.', 'The b is silent.'],
  ['prevalent', 'ˈprev.əl.ənt', 'adj', 'سائد', 'The practice is prevalent in the industry.'],
  ['arbitrary', 'ˈɑː.bɪ.trər.i', 'adj', 'اعتباطي', 'The cut-off point is entirely arbitrary.'],
  ['redundant', 'rɪˈdʌn.dənt', 'adj', 'زائد عن الحاجة', 'Half the sentence is redundant.', 'In UK employment: made redundant = laid off.'],
]);

export const C1_COLLOCATIONS = words('c1', 'business', [
  ['draw a distinction', 'drɔː ə dɪˈstɪŋk.ʃən', 'phr', 'يميّز بين', 'He draws a distinction between cause and correlation.'],
  ['raise concerns', 'reɪz kənˈsɜːnz', 'phr', 'يثير مخاوف', 'The audit raised serious concerns.'],
  ['meet a deadline', 'miːt ə ˈded.laɪn', 'phr', 'يلتزم بالموعد', 'We met the deadline without overtime.'],
  ['reach a consensus', 'riːtʃ ə kənˈsen.səs', 'phr', 'يصل إلى إجماع', 'The committee failed to reach a consensus.'],
  ['take into account', 'teɪk ˈɪn.tuː əˈkaʊnt', 'phr', 'يأخذ بالحسبان', 'The model takes inflation into account.'],
  ['bear in mind', 'beər ɪn maɪnd', 'phr', 'يضع في الاعتبار', 'Bear in mind that the figures are provisional.'],
  ['carry weight', 'ˈkær.i weɪt', 'phr', 'له وزن / تأثير', 'Her opinion carries weight on the board.'],
  ['set a precedent', 'set ə ˈpres.ɪ.dənt', 'phr', 'يرسي سابقة', 'The ruling sets a precedent.'],
  ['pose a risk', 'pəʊz ə rɪsk', 'phr', 'يشكّل خطرًا', 'The delay poses a risk to the whole schedule.'],
  ['gain traction', 'ɡeɪn ˈtræk.ʃən', 'phr', 'يكتسب زخمًا', 'The idea gained traction after the report.'],
  ['strike a balance', 'straɪk ə ˈbæl.əns', 'phr', 'يوازن', 'We tried to strike a balance between speed and accuracy.'],
  ['come under pressure', 'kʌm ˈʌn.də ˈpreʃ.ə', 'phr', 'يتعرض لضغط', 'The minister came under pressure to resign.'],
  ['in the long run', 'ɪn ðə lɒŋ rʌn', 'phr', 'على المدى البعيد', 'In the long run, the cheaper option costs more.'],
  ['by and large', 'baɪ ənd lɑːdʒ', 'phr', 'عمومًا', 'By and large, the changes were welcomed.'],
  ['to a lesser extent', 'tuː ə ˈles.ər ɪkˈstent', 'phr', 'بدرجة أقل', 'Prices rose in Ankara and, to a lesser extent, in Izmir.'],
]);

export const C1_SOCIETY = words('c1', 'society', [
  ['legislation', 'ˌledʒ.ɪˈsleɪ.ʃən', 'n', 'تشريع', 'The legislation takes effect in April.', 'Uncountable: a piece of legislation.'],
  ['bureaucracy', 'bjʊəˈrɒk.rə.si', 'n', 'بيروقراطية', 'The bureaucracy delayed the permit for a year.'],
  ['infrastructure', 'ˈɪn.frəˌstrʌk.tʃə', 'n', 'بنية تحتية', 'Infrastructure spending doubled.'],
  ['sanction', 'ˈsæŋk.ʃən', 'n', 'عقوبة', 'The sanctions were lifted in June.', 'As a verb it can also mean "to approve" — context decides.'],
  ['incentive', 'ɪnˈsen.tɪv', 'n', 'حافز', 'Tax incentives encouraged small firms.'],
  ['deterrent', 'dɪˈter.ənt', 'n', 'رادع', 'Fines are a weak deterrent.'],
  ['disparity', 'dɪˈspær.ə.ti', 'n', 'تفاوت', 'The disparity between regions has widened.'],
  ['welfare', 'ˈwel.feə', 'n', 'رعاية اجتماعية', 'Welfare spending accounts for a third of the budget.'],
  ['migration', 'maɪˈɡreɪ.ʃən', 'n', 'هجرة', 'Internal migration reshaped the city.'],
  ['sustainability', 'səˌsteɪ.nəˈbɪl.ə.ti', 'n', 'استدامة', 'Sustainability is now written into the contract.'],
  ['implement', 'ˈɪm.plɪ.ment', 'v', 'ينفّذ', 'The policy was implemented in stages.'],
  ['allocate', 'ˈæl.ə.keɪt', 'v', 'يخصّص', 'Funds were allocated to the three poorest districts.'],
  ['mitigate', 'ˈmɪt.ɪ.ɡeɪt', 'v', 'يخفّف', 'The plan mitigates the worst of the risk.'],
  ['exacerbate', 'ɪɡˈzæs.ə.beɪt', 'v', 'يفاقم', 'The subsidy exacerbated the shortage.'],
  ['overhaul', 'ˈəʊ.və.hɔːl', 'v', 'يعيد هيكلة', 'They overhauled the whole system in a year.'],
]);

export const C1_WORDS = [...C1_ACADEMIC, ...C1_NUANCE, ...C1_COLLOCATIONS, ...C1_SOCIETY];
