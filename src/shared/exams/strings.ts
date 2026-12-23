/**
 * The examination interface's own words.
 *
 * The exam pages are shared by three sites that do not speak the same language
 * to their learners. EnglishPath's interface is English throughout.
 * TurkishPath and KurdishPath are Arabic-first: their navigation, lessons and
 * exercises are Arabic, and so are the exam questions themselves. An English
 * interface wrapped around Arabic questions was the one place the academy
 * changed language mid-page.
 *
 * This is deliberately a plain record rather than an i18n framework. The
 * project has no translation library and does not need one for two languages
 * and one screen: TurkishPath already does the same thing with its
 * `{ ar, ku }` bilingual objects, and this follows that convention rather than
 * introducing a second system beside it.
 *
 * `lang` comes from the site that mounts the pages, so a site decides its own
 * language exactly as it does for the rest of its interface.
 */

export type ExamLang = 'en' | 'ar';

export interface ExamStrings {
  /* the hall */
  eyebrow: (language: string) => string;
  hallTitle: string;
  hallIntro: (size: number, bank: number, minutes: number, pass: number) => string;
  chooseLevel: string;
  inBank: (n: number) => string;
  notReady: (n: number) => string;
  notAttempted: string;
  bestOf: (pct: number, attempts: number) => string;
  start: string;
  sitAgain: string;
  starting: string;
  passedBadge: string;
  inProgress: string;
  continueExam: string;
  finishFirst: string;
  levelNotReady: string;
  howItWorks: string;
  ruleRandom: (size: number) => string;
  ruleTimer: (minutes: number) => string;
  ruleFree: string;
  /** Papers and results belong to this browser: there are no accounts. */
  ruleBrowser: string;
  /** The papers run in the browser, so they measure, they do not certify. */
  rulePractice: string;
  yourAttempts: string;
  /* sitting */
  questionOf: (at: number, total: number) => string;
  answeredLeft: (answered: number, left: number) => string;
  saving: string;
  submit: string;
  submitting: string;
  flag: string;
  flagged: string;
  previous: string;
  next: string;
  yourPaper: string;
  legendAnswered: string;
  legendUnanswered: string;
  legendFlagged: string;
  unansweredCount: (n: number) => string;
  flaggedCount: (n: number) => string;
  goToFirstUnanswered: string;
  goToQuestion: string;
  answerOptions: string;
  questionsAnswered: string;
  timeRemaining: string;
  underAMinute: string;
  /* confirm */
  confirmTitle: string;
  confirmAnswered: (answered: number, total: number) => string;
  confirmBlank: (n: number) => string;
  confirmFinal: string;
  keepWorking: string;
  submitExam: string;
  /* result */
  resultEyebrow: (language: string, level: string) => string;
  resultTitle: string;
  expiredNotice: string;
  passed: string;
  notPassed: string;
  yourScore: string;
  correct: string;
  incorrect: string;
  unanswered: string;
  passMark: string;
  backToHall: string;
  everyQuestion: string;
  questionN: (n: number) => string;
  notAnswered: string;
  correctAnswer: string;
  yourAnswer: string;
  openingHall: string;
  openingPaper: string;
  hallFailed: string;
  examFailed: string;
  startFailed: string;
  saveFailed: string;
  submitFailed: string;
  badAddress: string;
  timeRanOut: string;
  bestResultIn: (code: string) => string;
  paperLabel: string;
  /** The level names, in the site's language. The engine names them in English. */
  levelName: Record<string, string>;
  /** Question categories, for the eyebrow above each question. */
  category: (id: string) => string;
}

const en: ExamStrings = {
  eyebrow: (language) => `${language} examinations`,
  hallTitle: 'Test what you know',
  hallIntro: (size, bank, minutes, pass) =>
    `Each paper is ${size} questions drawn at random from that level’s bank of ${bank}`
    + `${minutes > 0 ? `, with ${minutes} minutes to finish` : ''}.`
    + ` You need ${pass}% to pass. No two papers are the same.`,
  chooseLevel: 'Choose a level',
  inBank: (n) => `${n} questions in the bank`,
  notReady: (n) => `${n} questions — not ready yet`,
  notAttempted: 'Not attempted yet',
  bestOf: (pct, attempts) => `Best ${pct}% · ${attempts} attempt${attempts === 1 ? '' : 's'}`,
  start: 'Start exam',
  sitAgain: 'Sit again',
  starting: 'Starting…',
  passedBadge: 'Passed',
  inProgress: 'In progress',
  continueExam: 'Continue',
  finishFirst: 'Finish the paper you have open first',
  levelNotReady: 'This level does not have enough questions yet',
  howItWorks: 'How the exam works',
  ruleRandom: (size) =>
    `Your ${size} questions are chosen at random, then shuffled. Two people sitting the same `
    + 'level get different papers in a different order.',
  ruleTimer: (minutes) =>
    `You have ${minutes} minutes. The clock keeps running if you close the tab, but your `
    + 'answers are saved in this browser as you go, and you can carry on where you left off.',
  ruleFree:
    'You can move between questions freely and change any answer until you hand the paper in. '
    + 'Nothing is marked, and no answer is revealed, until you submit.',
  ruleBrowser:
    'No sign-in is needed. Your papers and results are kept for this browser only, '
    + 'so another browser or device starts afresh.',
  rulePractice:
    'These are practice examinations. They run entirely in your browser, so they show you '
    + 'where you stand; they are not an official certificate.',
  yourAttempts: 'Your attempts in this browser',

  questionOf: (at, total) => `Question ${at} / ${total}`,
  answeredLeft: (answered, left) => `${answered} answered · ${left} left`,
  saving: 'saving…',
  submit: 'Submit',
  submitting: 'Submitting…',
  flag: 'Flag for review',
  flagged: 'Flagged for review',
  previous: 'Previous',
  next: 'Next',
  yourPaper: 'Your paper',
  legendAnswered: 'Answered',
  legendUnanswered: 'Not answered',
  legendFlagged: 'Flagged',
  unansweredCount: (n) => `${n} question${n === 1 ? '' : 's'} unanswered.`,
  flaggedCount: (n) => `${n} flagged for review.`,
  goToFirstUnanswered: 'Go to the first unanswered',
  goToQuestion: 'Go to question',
  answerOptions: 'Answer options',
  questionsAnswered: 'Questions answered',
  timeRemaining: ' remaining',
  underAMinute: ' remaining — less than a minute',

  confirmTitle: 'Hand in your paper?',
  confirmAnswered: (answered, total) => `You have answered ${answered} of ${total} questions.`,
  confirmBlank: (n) => `${n} question${n === 1 ? ' is' : 's are'} still blank and will be marked as wrong.`,
  confirmFinal: 'Once you submit you cannot change your answers.',
  keepWorking: 'Keep working',
  submitExam: 'Submit exam',

  resultEyebrow: (language, level) => `${language} examination · ${level}`,
  resultTitle: 'Your result',
  expiredNotice:
    'Time ran out, so the paper was handed in automatically. It has been marked on the answers you gave.',
  passed: 'Passed',
  notPassed: 'Not passed',
  yourScore: 'Your score',
  correct: 'Correct',
  incorrect: 'Incorrect',
  unanswered: 'Unanswered',
  passMark: 'Pass mark',
  backToHall: 'Back to the exam hall',
  everyQuestion: 'Every question',
  questionN: (n) => `Question ${n}`,
  notAnswered: 'Not answered',
  correctAnswer: ' — correct answer',
  yourAnswer: ' — your answer',
  openingHall: 'Opening the exam hall…',
  openingPaper: 'Opening your paper…',
  hallFailed: 'The exam hall could not be loaded.',
  examFailed: 'This exam could not be opened.',
  startFailed: 'The exam could not be started.',
  saveFailed: 'That answer could not be saved.',
  submitFailed: 'The exam could not be submitted.',
  badAddress: 'That exam address is not valid.',
  timeRanOut: 'Time ran out',
  bestResultIn: (code) => `Best result in ${code}`,
  paperLabel: 'Paper',
  levelName: {
    a1: 'Beginner', a2: 'Elementary', b1: 'Intermediate',
    b2: 'Upper intermediate', c1: 'Advanced', c1plus: 'Mastery',
  },
  category: (id) => (({
    vocabulary: 'Vocabulary', grammar: 'Grammar', reading: 'Reading',
    pronunciation: 'Pronunciation', usage: 'Usage', translation: 'Translation',
    numbers: 'Numbers', listening: 'Listening', alphabet: 'Alphabet',
  }) as Record<string, string>)[id] ?? id,
};

const ar: ExamStrings = {
  eyebrow: (language) => `امتحانات ${language}`,
  hallTitle: 'اختبر ما تعرفه',
  hallIntro: (size, bank, minutes, pass) =>
    `كل ورقة امتحان تتكوّن من ${size} سؤالاً تُختار عشوائياً من بنك المستوى البالغ ${bank} سؤالاً`
    + `${minutes > 0 ? `، ولديك ${minutes} دقيقة لإنهائها` : ''}.`
    + ` تحتاج إلى ${pass}% للنجاح. ولا تتشابه ورقتان أبداً.`,
  chooseLevel: 'اختر المستوى',
  inBank: (n) => `${n} سؤالاً في البنك`,
  notReady: (n) => `${n} سؤالاً — غير جاهز بعد`,
  notAttempted: 'لم تُجرَّب بعد',
  bestOf: (pct, attempts) => `أفضل نتيجة ${pct}% · ${attempts} محاولة`,
  start: 'ابدأ الامتحان',
  sitAgain: 'أعد المحاولة',
  starting: 'جارٍ البدء…',
  passedBadge: 'ناجح',
  inProgress: 'قيد التقدّم',
  continueExam: 'متابعة',
  finishFirst: 'أنهِ الورقة المفتوحة أولاً',
  levelNotReady: 'هذا المستوى لا يحتوي على أسئلة كافية بعد',
  howItWorks: 'كيف يجري الامتحان',
  ruleRandom: (size) =>
    `تُختار أسئلتك الـ${size} عشوائياً ثم يُعاد ترتيبها. الشخصان اللذان يجلسان للمستوى نفسه `
    + 'يحصلان على ورقتين مختلفتين وبترتيب مختلف.',
  ruleTimer: (minutes) =>
    `لديك ${minutes} دقيقة. يستمر الوقت حتى لو أغلقت الصفحة، لكن إجاباتك `
    + 'تُحفظ في هذا المتصفّح أولاً بأول، ويمكنك المتابعة من حيث توقّفت.',
  ruleFree:
    'يمكنك التنقّل بين الأسئلة بحرّية وتغيير أي إجابة حتى تسلّم الورقة. لا يُصحَّح شيء، '
    + 'ولا تُكشف أي إجابة، قبل التسليم.',
  ruleBrowser:
    'لا حاجة إلى تسجيل الدخول. تُحفظ أوراقك ونتائجك في هذا المتصفّح فقط، '
    + 'ويبدأ أي متصفّح أو جهاز آخر من جديد.',
  rulePractice:
    'هذه امتحانات تدريبية تعمل بالكامل في متصفّحك، فهي تُريك مستواك، '
    + 'وليست شهادة رسمية.',
  yourAttempts: 'محاولاتك في هذا المتصفّح',

  questionOf: (at, total) => `السؤال ${at} / ${total}`,
  answeredLeft: (answered, left) => `${answered} مُجاب · ${left} متبقٍّ`,
  saving: 'جارٍ الحفظ…',
  submit: 'تسليم',
  submitting: 'جارٍ التسليم…',
  flag: 'ضع علامة للمراجعة',
  flagged: 'معلَّم للمراجعة',
  previous: 'السابق',
  next: 'التالي',
  yourPaper: 'ورقتك',
  legendAnswered: 'مُجاب',
  legendUnanswered: 'غير مُجاب',
  legendFlagged: 'معلَّم',
  unansweredCount: (n) => `${n} سؤالاً بلا إجابة.`,
  flaggedCount: (n) => `${n} معلَّم للمراجعة.`,
  goToFirstUnanswered: 'اذهب إلى أول سؤال بلا إجابة',
  goToQuestion: 'الانتقال إلى سؤال',
  answerOptions: 'خيارات الإجابة',
  questionsAnswered: 'الأسئلة المُجابة',
  timeRemaining: ' متبقٍّ',
  underAMinute: ' متبقٍّ — أقل من دقيقة',

  confirmTitle: 'هل تسلّم ورقتك؟',
  confirmAnswered: (answered, total) => `أجبت عن ${answered} من ${total} سؤالاً.`,
  confirmBlank: (n) => `${n} سؤالاً ما زال بلا إجابة وسيُحتسب خطأً.`,
  confirmFinal: 'بعد التسليم لا يمكنك تغيير إجاباتك.',
  keepWorking: 'أكمل العمل',
  submitExam: 'سلّم الامتحان',

  resultEyebrow: (language, level) => `امتحان ${language} · ${level}`,
  resultTitle: 'نتيجتك',
  expiredNotice:
    'انتهى الوقت فسُلّمت الورقة تلقائياً، وصُحِّحت على أساس الإجابات التي قدّمتها.',
  passed: 'ناجح',
  notPassed: 'غير ناجح',
  yourScore: 'درجتك',
  correct: 'صحيحة',
  incorrect: 'خاطئة',
  unanswered: 'بلا إجابة',
  passMark: 'درجة النجاح',
  backToHall: 'العودة إلى قاعة الامتحان',
  everyQuestion: 'كل الأسئلة',
  questionN: (n) => `السؤال ${n}`,
  notAnswered: 'بلا إجابة',
  correctAnswer: ' — الإجابة الصحيحة',
  yourAnswer: ' — إجابتك',
  openingHall: 'جارٍ فتح قاعة الامتحان…',
  openingPaper: 'جارٍ فتح ورقتك…',
  hallFailed: 'تعذّر تحميل قاعة الامتحان.',
  examFailed: 'تعذّر فتح هذا الامتحان.',
  startFailed: 'تعذّر بدء الامتحان.',
  saveFailed: 'تعذّر حفظ هذه الإجابة.',
  submitFailed: 'تعذّر تسليم الامتحان.',
  badAddress: 'عنوان الامتحان غير صالح.',
  timeRanOut: 'انتهى الوقت',
  bestResultIn: (code) => `أفضل نتيجة في ${code}`,
  paperLabel: 'ورقة',
  levelName: {
    a1: 'مبتدئ', a2: 'أساسي', b1: 'متوسط',
    b2: 'فوق المتوسط', c1: 'متقدّم', c1plus: 'إتقان',
  },
  category: (id) => (({
    vocabulary: 'المفردات', grammar: 'القواعد', reading: 'القراءة',
    pronunciation: 'النطق', usage: 'الاستعمال', translation: 'الترجمة',
    numbers: 'الأرقام', listening: 'الاستماع', alphabet: 'الأبجدية',
  }) as Record<string, string>)[id] ?? id,
};

const TABLE: Record<ExamLang, ExamStrings> = { en, ar };

/** The language each site speaks to its learners in. */
export const SITE_LANG: Record<string, ExamLang> = {
  english: 'en',
  turkish: 'ar',
  kurdish: 'ar',
};

export const strings = (lang: ExamLang): ExamStrings => TABLE[lang] ?? en;

/** What the site's language calls the language being examined. */
export const LANGUAGE_NAME: Record<ExamLang, Record<string, string>> = {
  en: { english: 'English', turkish: 'Turkish', kurdish: 'Kurdish' },
  ar: { english: 'الإنجليزية', turkish: 'التركية', kurdish: 'الكردية' },
};
