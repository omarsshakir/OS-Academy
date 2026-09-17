import type { MinimalPair, Phoneme } from './types';

/**
 * The 44 sounds of English, and the pairs that separate them.
 *
 * The notes are written for an Arabic speaker: Arabic has three short vowels
 * where English has twelve, and it has no /p/, /v/, /ŋ/ or /tʃ/ as native
 * sounds. Nearly every "accent" problem is one of these gaps, so each sound
 * says which Arabic sound the learner is likely to substitute and what that
 * substitution does to the word.
 */
export const PHONEMES: Phoneme[] = [
  /* ---- short vowels ---- */
  { id: 'i-short', symbol: 'ɪ', kind: 'vowel', how: 'Short and relaxed, tongue high but loose — halfway between Arabic كسرة and a schwa.', arabicNote: 'Arabic speakers often stretch it into /iː/, turning "ship" into "sheep" and "live" into "leave".', examples: ['ship', 'sit', 'busy', 'women'], spellings: ['i', 'y', 'ui', 'o'] },
  { id: 'e-short', symbol: 'e', kind: 'vowel', how: 'Mouth slightly open, tongue forward — close to فتحة before a light consonant.', arabicNote: 'Usually easy; the trap is writing it, since it can be spelled ea (bread) or a (many).', examples: ['bed', 'head', 'many', 'said'], spellings: ['e', 'ea', 'a', 'ai'] },
  { id: 'ae', symbol: 'æ', kind: 'vowel', how: 'Jaw low, tongue flat and forward — wider than فتحة, almost a smile.', arabicNote: 'Often replaced by /e/, so "man" sounds like "men" and "bad" like "bed". Drop the jaw further.', examples: ['cat', 'man', 'happy', 'back'], spellings: ['a'] },
  { id: 'schwa', symbol: 'ə', kind: 'vowel', how: 'The weak, unstressed vowel — the mouth does almost nothing.', arabicNote: 'The single most important English sound. Arabic gives every syllable its full value; English swallows the unstressed ones. Say "about" as /əˈbaʊt/, not /aːbaʊt/.', examples: ['about', 'teacher', 'today', 'water'], spellings: ['a', 'e', 'o', 'u', 'er'] },
  { id: 'u-short', symbol: 'ʊ', kind: 'vowel', how: 'Short, lips slightly rounded, tongue back and relaxed.', arabicNote: 'Not the long ضمة. "Full" and "fool" are different words.', examples: ['book', 'put', 'could', 'woman'], spellings: ['oo', 'u', 'ou', 'o'] },
  { id: 'wedge', symbol: 'ʌ', kind: 'vowel', how: 'Central and open, mouth relaxed — the vowel in "cup".', arabicNote: 'Often replaced by /a/ or /ɒ/. "Cup" is not "cap" and not "cop".', examples: ['cup', 'love', 'come', 'young'], spellings: ['u', 'o', 'ou', 'oo'] },
  { id: 'o-short', symbol: 'ɒ', kind: 'vowel', how: 'Short, back, lips rounded — British "hot".', arabicNote: 'Close to a short ضمة with the lips rounded; in American English this is closer to /ɑː/.', examples: ['hot', 'stop', 'what', 'because'], spellings: ['o', 'a', 'au'] },

  /* ---- long vowels ---- */
  { id: 'i-long', symbol: 'iː', kind: 'vowel', how: 'Long, tongue high and forward, lips spread.', arabicNote: 'The same as Arabic ي in "فيل" — this one is already yours.', examples: ['see', 'eat', 'people', 'machine'], spellings: ['ee', 'ea', 'e', 'ie', 'i'] },
  { id: 'er-long', symbol: 'ɜː', kind: 'vowel', how: 'Long and central, mouth neutral, no r sound in British English.', arabicNote: 'Arabic has nothing like it. Hold the mouth still and say a long, flat sound: "bird", "work".', examples: ['bird', 'work', 'learn', 'nurse'], spellings: ['ir', 'or', 'ear', 'ur'] },
  { id: 'a-long', symbol: 'ɑː', kind: 'vowel', how: 'Long, open, tongue back — the vowel of "car".', arabicNote: 'Close to Arabic ا in "باب", but longer and further back.', examples: ['car', 'father', 'class', 'half'], spellings: ['ar', 'a', 'al', 'au'] },
  { id: 'o-long', symbol: 'ɔː', kind: 'vowel', how: 'Long, lips firmly rounded, tongue back.', arabicNote: 'Rounder than Arabic و; "port" and "pot" differ by length and rounding.', examples: ['door', 'four', 'water', 'thought'], spellings: ['or', 'our', 'aw', 'ough', 'a'] },
  { id: 'u-long', symbol: 'uː', kind: 'vowel', how: 'Long, lips tightly rounded and pushed forward.', arabicNote: 'The same as Arabic و in "نور".', examples: ['food', 'blue', 'school', 'through'], spellings: ['oo', 'ue', 'ou', 'u'] },

  /* ---- diphthongs ---- */
  { id: 'ei', symbol: 'eɪ', kind: 'diphthong', how: 'Starts at /e/ and glides up to /ɪ/.', arabicNote: 'Arabic speakers often flatten it to a long /eː/ — "name" must move, not sit still.', examples: ['name', 'day', 'eight', 'great'], spellings: ['a_e', 'ai', 'ay', 'ei'] },
  { id: 'ai', symbol: 'aɪ', kind: 'diphthong', how: 'Starts open at /a/ and glides to /ɪ/.', arabicNote: 'Very close to Arabic "أي" in "بيت" (colloquial).', examples: ['time', 'my', 'high', 'buy'], spellings: ['i_e', 'y', 'igh', 'uy'] },
  { id: 'oi', symbol: 'ɔɪ', kind: 'diphthong', how: 'Rounded start, gliding to /ɪ/.', arabicNote: 'Straightforward; keep the glide audible.', examples: ['boy', 'noise', 'point', 'enjoy'], spellings: ['oy', 'oi'] },
  { id: 'ou', symbol: 'əʊ', kind: 'diphthong', how: 'Starts at a schwa and rounds towards /ʊ/.', arabicNote: 'Not a long /oː/. "Go" glides; "جو" does not.', examples: ['go', 'home', 'know', 'boat'], spellings: ['o_e', 'oa', 'ow', 'o'] },
  { id: 'au', symbol: 'aʊ', kind: 'diphthong', how: 'Open start, gliding to a rounded /ʊ/.', arabicNote: 'Similar to Arabic "أو" in "لو", but wider at the start.', examples: ['now', 'house', 'about', 'down'], spellings: ['ow', 'ou'] },
  { id: 'ia', symbol: 'ɪə', kind: 'diphthong', how: 'From /ɪ/ into a schwa.', arabicNote: 'Do not add an r at the end in British English: "here" ends on a schwa.', examples: ['here', 'year', 'near', 'idea'], spellings: ['ere', 'ear', 'eer', 'ea'] },
  { id: 'ea', symbol: 'eə', kind: 'diphthong', how: 'From /e/ into a schwa.', arabicNote: 'Common in "where", "air", "care" — again with no r in British English.', examples: ['where', 'air', 'care', 'their'], spellings: ['are', 'air', 'ear', 'eir'] },
  { id: 'ua', symbol: 'ʊə', kind: 'diphthong', how: 'From /ʊ/ into a schwa; many speakers now say /ɔː/ instead.', arabicNote: 'Rare and shrinking — "sure" and "tour" are often just /ʃɔː/, /tɔː/.', examples: ['tour', 'sure', 'pure', 'cure'], spellings: ['our', 'ure'] },

  /* ---- consonants ---- */
  { id: 'p', symbol: 'p', kind: 'consonant', how: 'Both lips, no voice, with a puff of air at the start of a word.', arabicNote: 'Arabic has no /p/. Saying "b" instead turns "pen" into "Ben" and "copy" into "cobby". Hold a paper in front of your mouth: it should move.', examples: ['pen', 'happy', 'stop', 'people'], spellings: ['p', 'pp'] },
  { id: 'b', symbol: 'b', kind: 'consonant', how: 'Both lips, with voice.', arabicNote: 'Same as Arabic ب.', examples: ['book', 'about', 'job'], spellings: ['b', 'bb'] },
  { id: 't', symbol: 't', kind: 'consonant', how: 'Tongue tip on the ridge behind the teeth, no voice, with a puff of air.', arabicNote: 'English /t/ is further forward and lighter than Arabic ط; use ت, not ط.', examples: ['ten', 'water', 'late'], spellings: ['t', 'tt', 'ed'] },
  { id: 'd', symbol: 'd', kind: 'consonant', how: 'Same place as /t/, with voice.', arabicNote: 'Use د, not ض.', examples: ['day', 'idea', 'red'], spellings: ['d', 'dd', 'ed'] },
  { id: 'k', symbol: 'k', kind: 'consonant', how: 'Back of the tongue against the soft palate, no voice.', arabicNote: 'Use ك, not ق.', examples: ['car', 'school', 'back'], spellings: ['c', 'k', 'ck', 'ch'] },
  { id: 'g', symbol: 'ɡ', kind: 'consonant', how: 'Same place as /k/, with voice.', arabicNote: 'The Egyptian ج or Iraqi گ.', examples: ['go', 'bigger', 'bag'], spellings: ['g', 'gg', 'gu'] },
  { id: 'ch', symbol: 'tʃ', kind: 'consonant', how: 'A /t/ released into a /ʃ/, no voice.', arabicNote: 'Not in Modern Standard Arabic, but present in Iraqi and Gulf dialects as چ.', examples: ['chair', 'teacher', 'watch'], spellings: ['ch', 'tch', 't'] },
  { id: 'j', symbol: 'dʒ', kind: 'consonant', how: 'A /d/ released into /ʒ/, with voice.', arabicNote: 'The Levantine ج.', examples: ['job', 'age', 'bridge'], spellings: ['j', 'g', 'dge'] },
  { id: 'f', symbol: 'f', kind: 'consonant', how: 'Top teeth on the bottom lip, no voice.', arabicNote: 'Same as Arabic ف.', examples: ['food', 'coffee', 'laugh'], spellings: ['f', 'ff', 'ph', 'gh'] },
  { id: 'v', symbol: 'v', kind: 'consonant', how: 'Top teeth on the bottom lip, with voice.', arabicNote: 'Arabic has no /v/. Replacing it with /f/ turns "very" into "ferry" and "leave" into "leaf".', examples: ['very', 'love', 'seven'], spellings: ['v', 'f (of)'] },
  { id: 'th-un', symbol: 'θ', kind: 'consonant', how: 'Tongue tip between the teeth, no voice.', arabicNote: 'The same as Arabic ث — you already have it; the difficulty is only knowing when "th" is this one.', examples: ['think', 'three', 'month'], spellings: ['th'] },
  { id: 'th-v', symbol: 'ð', kind: 'consonant', how: 'Tongue between the teeth, with voice.', arabicNote: 'The same as Arabic ذ. It appears in the commonest words: the, this, that, they, mother.', examples: ['the', 'mother', 'with'], spellings: ['th'] },
  { id: 's', symbol: 's', kind: 'consonant', how: 'Air hissing over the tongue tip, no voice.', arabicNote: 'Use س, not ص.', examples: ['see', 'city', 'class'], spellings: ['s', 'ss', 'c', 'sc'] },
  { id: 'z', symbol: 'z', kind: 'consonant', how: 'Same as /s/, with voice.', arabicNote: 'Same as ز. Remember that plural -s is often /z/: dogs, cars, names.', examples: ['zero', 'is', 'busy'], spellings: ['z', 's', 'ss'] },
  { id: 'sh', symbol: 'ʃ', kind: 'consonant', how: 'Tongue slightly back, lips a little rounded, no voice.', arabicNote: 'Same as ش.', examples: ['she', 'station', 'fish'], spellings: ['sh', 'ti', 'ci', 's'] },
  { id: 'zh', symbol: 'ʒ', kind: 'consonant', how: 'The voiced pair of /ʃ/.', arabicNote: 'The Levantine ج without the d. Rare: measure, decision, television.', examples: ['measure', 'vision', 'usually'], spellings: ['s', 'si', 'ge'] },
  { id: 'm', symbol: 'm', kind: 'consonant', how: 'Lips closed, air through the nose.', arabicNote: 'Same as م.', examples: ['man', 'summer', 'time'], spellings: ['m', 'mm'] },
  { id: 'n', symbol: 'n', kind: 'consonant', how: 'Tongue on the ridge, air through the nose.', arabicNote: 'Same as ن.', examples: ['no', 'dinner', 'ten'], spellings: ['n', 'nn', 'kn'] },
  { id: 'ng', symbol: 'ŋ', kind: 'consonant', how: 'Back of the tongue up, air through the nose — one sound, no /g/ after it.', arabicNote: 'Not an Arabic sound. In "singing" there is no hard g at the end; in "thing" the tongue never touches the front.', examples: ['sing', 'thing', 'English'], spellings: ['ng', 'n (before k)'] },
  { id: 'h', symbol: 'h', kind: 'consonant', how: 'A light breath — the throat stays open.', arabicNote: 'Arabic هـ, not ح. English /h/ is much softer.', examples: ['house', 'behind', 'who'], spellings: ['h', 'wh'] },
  { id: 'l', symbol: 'l', kind: 'consonant', how: 'Tongue tip on the ridge, air over the sides. Darker at the end of a word.', arabicNote: 'Same as ل, but the final "dark l" in "full", "cold" is heavier than Arabic ever goes.', examples: ['look', 'yellow', 'full'], spellings: ['l', 'll'] },
  { id: 'r', symbol: 'r', kind: 'consonant', how: 'Tongue curled back and not touching anything — no tap, no roll.', arabicNote: 'This is the hardest consonant for Arabic speakers: ر is tapped, English /r/ never touches. And in British English, r is only pronounced before a vowel: "car" has none, "car alarm" does.', examples: ['red', 'around', 'very'], spellings: ['r', 'rr', 'wr'] },
  { id: 'w', symbol: 'w', kind: 'consonant', how: 'Lips rounded and then released.', arabicNote: 'Same as و.', examples: ['water', 'away', 'quick'], spellings: ['w', 'wh', 'u'] },
  { id: 'y', symbol: 'j', kind: 'consonant', how: 'Tongue high and forward, gliding into the vowel.', arabicNote: 'Same as ي. Note the IPA symbol is j, not y.', examples: ['yes', 'young', 'university'], spellings: ['y', 'i', 'u'] },
];

export const MINIMAL_PAIRS: MinimalPair[] = [
  { id: 'ship-sheep', a: 'ship', b: 'sheep', ipaA: 'ʃɪp', ipaB: 'ʃiːp', contrast: 'ɪ vs iː', why: 'Length and tension: the short one is relaxed, the long one is tight and smiling.' },
  { id: 'live-leave', a: 'live', b: 'leave', ipaA: 'lɪv', ipaB: 'liːv', contrast: 'ɪ vs iː', why: '"I live here" and "I leave here" are different lives.' },
  { id: 'bit-beat', a: 'bit', b: 'beat', ipaA: 'bɪt', ipaB: 'biːt', contrast: 'ɪ vs iː', why: 'Same contrast, this time after a stop.' },
  { id: 'man-men', a: 'man', b: 'men', ipaA: 'mæn', ipaB: 'men', contrast: 'æ vs e', why: 'Singular or plural — the whole difference is the jaw.' },
  { id: 'bad-bed', a: 'bad', b: 'bed', ipaA: 'bæd', ipaB: 'bed', contrast: 'æ vs e', why: 'Drop the jaw for æ.' },
  { id: 'cup-cap', a: 'cup', b: 'cap', ipaA: 'kʌp', ipaB: 'kæp', contrast: 'ʌ vs æ', why: 'Central and relaxed against front and wide.' },
  { id: 'full-fool', a: 'full', b: 'fool', ipaA: 'fʊl', ipaB: 'fuːl', contrast: 'ʊ vs uː', why: 'Short and loose against long and tight.' },
  { id: 'pen-ben', a: 'pen', b: 'Ben', ipaA: 'pen', ipaB: 'ben', contrast: 'p vs b', why: 'The English /p/ carries a puff of air; /b/ does not.' },
  { id: 'pair-bear', a: 'pair', b: 'bear', ipaA: 'peə', ipaB: 'beə', contrast: 'p vs b', why: 'Practise with a paper in front of your mouth.' },
  { id: 'very-ferry', a: 'very', b: 'ferry', ipaA: 'ˈver.i', ipaB: 'ˈfer.i', contrast: 'v vs f', why: 'Voice on or off, with the teeth in the same place.' },
  { id: 'vote-boat', a: 'vote', b: 'boat', ipaA: 'vəʊt', ipaB: 'bəʊt', contrast: 'v vs b', why: 'Teeth on the lip for /v/; lips together for /b/.' },
  { id: 'think-sink', a: 'think', b: 'sink', ipaA: 'θɪŋk', ipaB: 'sɪŋk', contrast: 'θ vs s', why: 'Tongue between the teeth, or behind them.' },
  { id: 'they-day', a: 'they', b: 'day', ipaA: 'ðeɪ', ipaB: 'deɪ', contrast: 'ð vs d', why: 'A soft buzz between the teeth against a hard stop.' },
  { id: 'thin-tin', a: 'thin', b: 'tin', ipaA: 'θɪn', ipaB: 'tɪn', contrast: 'θ vs t', why: 'Air keeps flowing for θ; it stops for t.' },
  { id: 'sing-sin', a: 'sing', b: 'sin', ipaA: 'sɪŋ', ipaB: 'sɪn', contrast: 'ŋ vs n', why: 'Back of the tongue, or the tip.' },
  { id: 'right-light', a: 'right', b: 'light', ipaA: 'raɪt', ipaB: 'laɪt', contrast: 'r vs l', why: 'For /r/ the tongue touches nothing at all.' },
  { id: 'work-walk', a: 'work', b: 'walk', ipaA: 'wɜːk', ipaB: 'wɔːk', contrast: 'ɜː vs ɔː', why: 'Flat and central against round and back.' },
  { id: 'cart-cut', a: 'cart', b: 'cut', ipaA: 'kɑːt', ipaB: 'kʌt', contrast: 'ɑː vs ʌ', why: 'Long and open against short and central.' },
  { id: 'hat-hot', a: 'hat', b: 'hot', ipaA: 'hæt', ipaB: 'hɒt', contrast: 'æ vs ɒ', why: 'Lips spread against lips rounded.' },
  { id: 'coat-caught', a: 'coat', b: 'caught', ipaA: 'kəʊt', ipaB: 'kɔːt', contrast: 'əʊ vs ɔː', why: 'A glide against a steady long vowel.' },
  { id: 'chair-share', a: 'chair', b: 'share', ipaA: 'tʃeə', ipaB: 'ʃeə', contrast: 'tʃ vs ʃ', why: 'With the stop, or without it.' },
  { id: 'wine-vine', a: 'wine', b: 'vine', ipaA: 'waɪn', ipaB: 'vaɪn', contrast: 'w vs v', why: 'Lips only, or teeth on the lip.' },
  { id: 'heart-art', a: 'heart', b: 'art', ipaA: 'hɑːt', ipaB: 'ɑːt', contrast: 'h vs nothing', why: 'English /h/ is light, but dropping it changes the word.' },
  { id: 'price-prize', a: 'price', b: 'prize', ipaA: 'praɪs', ipaB: 'praɪz', contrast: 's vs z', why: 'The final consonant also lengthens the vowel before it.' },
];

/** Word stress, the thing that most often makes correct words unintelligible. */
export const STRESS_RULES = [
  {
    id: 'two-syllable-nouns',
    rule: 'Most two-syllable nouns and adjectives are stressed on the first syllable.',
    examples: ['TAble', 'CIty', 'HAPpy', 'MORning'],
  },
  {
    id: 'two-syllable-verbs',
    rule: 'Many two-syllable verbs are stressed on the second.',
    examples: ['beGIN', 'forGET', 'aRRIVE', 'reLAX'],
  },
  {
    id: 'noun-verb-pairs',
    rule: 'When a word is both a noun and a verb, the noun takes the first syllable and the verb the second.',
    examples: ['a PREsent / to preSENT', 'a REcord / to reCORD', 'an INcrease / to inCREASE'],
  },
  {
    id: 'suffix-tion',
    rule: 'Words ending in -tion, -sion, -ic, -ical, -ity take the stress just before the ending.',
    examples: ['staTION', 'deCIsion', 'fanTAStic', 'univerSIty'],
  },
  {
    id: 'compound-nouns',
    rule: 'Compound nouns are stressed on the first part.',
    examples: ['BOOKshop', 'AIRport', 'FOOTball', 'BUS stop'],
  },
  {
    id: 'weak-forms',
    rule: 'Grammar words are unstressed and shrink to a schwa in ordinary speech.',
    examples: ['a cup of tea → ə kʌp əv tiː', 'I can go → aɪ kən ɡəʊ', 'fish and chips → fɪʃ ən tʃɪps'],
  },
];
