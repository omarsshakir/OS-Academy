/**
 * The wording of generated exam questions, per site.
 *
 * A question has two halves: the thing being tested, which is always in the
 * language being learned, and the instruction around it, which should be in a
 * language the candidate already reads.
 *
 * EnglishPath teaches English to Arabic speakers and its whole interface is in
 * English, so its instructions stay English. TurkishPath and KurdishPath are
 * Arabic-first — their navigation, lessons and exercises are written in Arabic,
 * and the exercises this bank is partly derived from already carry Arabic
 * prompts. Generating English instructions for them produced a bank that was
 * half Arabic and half English, which is why these exist.
 *
 * Only the instruction is translated. Nothing here touches a Turkish word, a
 * Kurdish sentence or an Arabic gloss — those come from the curriculum and are
 * passed through untouched.
 */

// English quotes for English instructions. Arabic instructions use Arabic
// guillemets: curly quotes are not bidi-mirrored characters, so inside
// right-to-left text the opening quote lands where the closing one should be
// (”küçülmek“). « and » are mirrored, and are also what Arabic typography uses.
const q = (value) => `“${value}”`;
// The quoted value is wrapped in Unicode isolates (FSI … PDI), so a Turkish or
// Kurdish sentence quoted inside an Arabic instruction keeps its own direction:
// without them the bidi algorithm hands a trailing full stop to the Arabic
// around it, and «Merdivenden indik.» renders as «.Merdivenden indik». The
// isolates are invisible, and are what TurkishPath's own authors already do
// with explicit marks around suffixes like -ler in its explanations.
const g = (value) => `«⁨${value}⁩»`;

/* ------------------------------------------------------------------ */
/* EnglishPath — English instructions                                  */
/* ------------------------------------------------------------------ */
export const EN = {
  meaning: (word) => `What does ${q(word)} mean?`,
  reverse: (gloss) => `Which English word means ${q(gloss)}?`,
  cloze: () => 'Choose the word that completes the sentence.',
  complete: () => 'Complete the sentence.',
  pronunciation: (word) => `How is ${q(word)} pronounced?`,
  partOfSpeech: (word) => `In the sentence below, what part of speech is ${q(word)}?`,
  noteTrue: (word) => `Which note is true of ${q(word)}?`,
  forms: (word) => `Which forms belong to ${q(word)}?`,
  correctSentence: () => 'Which sentence is correct?',
  findMistake: () => 'Which sentence contains a mistake?',
  describesRule: (title) => `Which statement describes ${q(title)}?`,
  pastSimple: (verb) => `What is the past simple of ${q(verb)}?`,
  pastParticiple: (verb) => `What is the past participle of ${q(verb)}?`,
  inReading: (title, word) => `In ${q(title)}, what does ${q(word)} mean?`,
  containsSound: (symbol) => `Which word contains the sound /${symbol}/?`,
  wordOrder: () => 'Which word order is correct?',
};

/* ------------------------------------------------------------------ */
/* TurkishPath — Arabic instructions                                   */
/* ------------------------------------------------------------------ */
export const TR = {
  meaning: (word) => `ما معنى ${g(word)}؟`,
  reverse: (gloss) => `ما الكلمة التركية التي تعني ${g(gloss)}؟`,
  cloze: () => 'اختر الكلمة التي تكمل الجملة.',
  complete: () => 'أكمل الجملة.',
  stress: (word) => `أين تقع النبرة في ${g(word)}؟`,
  opposite: (word, gloss) => `ما عكس ${g(word)} (${gloss})؟`,
  collocation: (word) => `أي عبارة تركية صحيحة مع ${g(word)}؟`,
  pairing: (headword, gloss) => `أي عبارة تركية صحيحة مع ${g(headword)} (${gloss})؟`,
  noteTrue: (word) => `أي ملاحظة صحيحة عن ${g(word)}؟`,
  sentenceMeaning: () => 'ما معنى هذه الجملة؟',
  whichSentence: () => 'أي جملة تركية تعبّر عن هذا؟',
  turkishSentenceMeaning: () => 'ما معنى هذه الجملة التركية؟',
  letterWord: (upper, lower) => `أي كلمة تبدأ بالحرف التركي ${g(upper + lower)}؟`,
  number: (figure) => `كيف تقول ${g(figure)} بالتركية؟`,
  wordOrder: () => 'أي ترتيب للكلمات يكوّن جملة تركية صحيحة؟',
  chooseAnswer: () => 'اختر الإجابة الصحيحة.',
  // explanation fragments
  isPronounced: (word, pron) => `${g(word)} تُنطق ${pron} — المقطع المكتوب بحروف كبيرة يحمل النبرة.`,
  meansThat: (word, pron, gloss) => `${g(word)} (${pron}) تعني ${gloss}.`,
  glossIs: (gloss, word, pron) => `${gloss} هي ${g(word)} (${pron}).`,
  oppositeIs: (word, opposite) => `عكس ${g(word)} هو ${g(opposite)}.`,
  collocationNote: (phrase) =>
    `تقول التركية ${g(phrase)}. هذه التلازمات الثابتة هي ما يفرّق التركية السليمة عن الترجمة الحرفية.`,
  letterNote: (word, gloss, upper, lower, name, sound) =>
    `${g(word)} (${gloss}). الحرف ${upper}${lower} اسمه ${g(name)} ويُنطق ${sound}.`,
  numberIs: (figure, word, pron) => `${figure} = ${word} (${pron}).`,
  correctAnswerIs: (answer) => `الإجابة الصحيحة هي ${g(answer)}.`,
  orderIs: (sentence) => `الترتيب الصحيح هو: ${sentence}`,
};

/* ------------------------------------------------------------------ */
/* KurdishPath — Arabic instructions                                   */
/* ------------------------------------------------------------------ */
export const KU = {
  meaning: (word) => `ما معنى ${g(word)}؟`,
  reverse: (gloss) => `ما الكلمة الكردية التي تعني ${g(gloss)}؟`,
  toEnglish: (word) => `ما مقابل ${g(word)} بالإنجليزية؟`,
  cloze: () => 'اختر الكلمة التي تكمل الجملة.',
  sentenceMeaning: () => 'ما معنى هذه الجملة؟',
  transliteration: (word) => `كيف تُكتب ${g(word)} بالحروف اللاتينية؟`,
  wordClass: (word, gloss) => `إلى أي قسم من الكلام تنتمي ${g(word)} (${gloss})؟`,
  number: (figure) => `كيف تقول ${g(figure)} بالكردية؟`,
  letterWord: (letter) => `أي كلمة تحتوي على الحرف الكردي ${g(letter)}؟`,
  saysWhat: () => 'ماذا يقول هذا؟',
  // explanation fragments
  meansThat: (word, pron, gloss, english) =>
    `${g(word)} (${pron}) تعني ${gloss} — ${g(english)} بالإنجليزية.`,
  glossIs: (gloss, word, pron) => `${gloss} هي ${g(word)} (${pron}).`,
  equalsEnglish: (word, english, gloss) => `${g(word)} = ${english} (${gloss}).`,
  transliterationIs: (word, pron, gloss) =>
    `${g(word)} تُكتب ${pron} بالحروف اللاتينية (${gloss}).`,
  wordClassIs: (word, klass) => `${g(word)} هي ${klass}.`,
  numberIs: (figure, word, pron) => `${figure} = ${word}${pron ? ` (${pron})` : ''}.`,
  letterNote: (letter, name, word) =>
    `الحرف ${letter}${name ? ` (${name})` : ''} يظهر في ${g(word)}.`,
};

/**
 * Kurdish word classes, in Arabic. The source data tags them in English; the
 * options a candidate chooses between should be in the language they read.
 */
export const KU_WORD_CLASS = {
  noun: 'اسم',
  verb: 'فعل',
  adjective: 'صفة',
  adverb: 'ظرف',
  pronoun: 'ضمير',
  preposition: 'حرف جر',
  conjunction: 'حرف عطف',
  'question-word': 'أداة استفهام',
  interjection: 'أداة تعجب',
};
