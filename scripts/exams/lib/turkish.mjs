/**
 * TurkishPath's examination bank, derived from the TurkishPath curriculum.
 *
 * TurkishPath teaches Turkish to Arabic and Kurdish speakers, so every word and
 * sentence in the course already carries a Turkish form, a pronunciation guide,
 * an Arabic translation and a Kurdish one. That is unusually rich source
 * material for an exam: a single vocabulary item supports a meaning question, a
 * production question, a pronunciation question and a gap-fill drawn from its
 * own example sentence, and none of those four is a rewording of another.
 *
 * Prompts are written in English, matching the academy shell, while everything
 * being tested stays in Turkish and Arabic — the learner is examined on the
 * language, not on their English.
 */
import { Bank, blank, clean, distractors, key, mcq, rng, shuffle } from './kit.mjs';

export function buildTurkish(content, { levels, target }) {
  const {
    VOCABULARY, SENTENCE_PACKS, LESSONS, ALPHABET, NUMBER_SECTIONS, COLLOCATIONS,
  } = content;
  const bank = new Bank('turkish');

  const numbers = (NUMBER_SECTIONS ?? []).flatMap((section) => section.entries ?? []);

  for (const level of levels) {
    const next = rng(`turkish:${level}`);
    const words = VOCABULARY.filter((w) => w.level === level);
    const packs = SENTENCE_PACKS.filter((p) => p.level === level);
    const lessons = LESSONS.filter((l) => l.level === level);

    const poolFor = (word) => {
      const same = words.filter((w) => w.pos === word.pos && w.id !== word.id);
      if (same.length >= 8) return same;
      const broader = VOCABULARY.filter((w) => w.pos === word.pos && w.id !== word.id);
      return broader.length >= 3 ? broader : VOCABULARY.filter((w) => w.id !== word.id);
    };

    /* ---- 1. Turkish -> Arabic --------------------------------------- */
    for (const word of words) {
      const wrong = distractors(word.ar, poolFor(word), {
        valueOf: (w) => w.ar, meaningOf: (w) => w.tr, answerMeaning: word.tr, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'meaning', category: 'vocabulary', difficulty: 'core', next,
        prompt: `What does “${word.tr}” mean?`,
        answer: word.ar, wrong,
        explanation: `“${word.tr}” (${word.pron}) means ${word.ar}.`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 2. Arabic -> Turkish --------------------------------------- */
    for (const word of words) {
      const wrong = distractors(word.tr, poolFor(word), {
        valueOf: (w) => w.tr, meaningOf: (w) => w.ar, answerMeaning: word.ar, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'reverse', category: 'vocabulary', difficulty: 'core', next,
        prompt: `Which Turkish word means “${word.ar}”?`,
        answer: word.tr, wrong,
        explanation: `${word.ar} is “${word.tr}” (${word.pron}).`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 3. the word in its own example ----------------------------- */
    for (const word of words) {
      if (!word.example?.tr) continue;
      const gapped = blank(word.example.tr, word.tr);
      if (!gapped) continue;
      const wrong = distractors(word.tr, poolFor(word), {
        valueOf: (w) => w.tr, meaningOf: (w) => w.ar, answerMeaning: word.ar, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'cloze', category: 'vocabulary', difficulty: 'core', next,
        prompt: 'Choose the word that completes the sentence.',
        passage: gapped,
        answer: word.tr, wrong,
        explanation: `${word.example.tr} — ${word.example.ar}`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 4. pronunciation ------------------------------------------- */
    for (const word of words) {
      if (!word.pron) continue;
      const wrong = distractors(word.pron, poolFor(word).filter((w) => w.pron), {
        valueOf: (w) => w.pron, meaningOf: (w) => w.pron, answerMeaning: word.pron, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'pronunciation', category: 'pronunciation', difficulty: 'core', next,
        prompt: `Where does the stress fall in “${word.tr}”?`,
        answer: word.pron, wrong,
        explanation: `“${word.tr}” is pronounced ${word.pron} — the capitalised syllable carries the stress.`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 5. opposites ----------------------------------------------- */
    for (const word of words) {
      for (const opposite of word.opposite ?? []) {
        const wrong = distractors(opposite, poolFor(word), {
          valueOf: (w) => w.tr, meaningOf: (w) => w.ar, next,
        });
        if (!wrong) continue;
        bank.add(level, mcq({
          kind: 'antonym', category: 'vocabulary', difficulty: 'stretch', next,
          prompt: `What is the opposite of “${word.tr}” (${word.ar})?`,
          answer: opposite, wrong,
          explanation: `The opposite of “${word.tr}” is “${opposite}”.`,
          source: `word:${word.id}`,
        }));
      }
    }

    /* ---- 6. collocations -------------------------------------------- */
    for (const word of words) {
      for (const collocation of (word.collocations ?? []).slice(0, 2)) {
        const others = VOCABULARY.filter(
          (w) => (w.collocations ?? []).length && w.id !== word.id,
        ).flatMap((w) => w.collocations ?? []);
        const wrong = distractors(collocation, others.map((c) => ({ c })), {
          valueOf: (o) => o.c, meaningOf: (o) => o.c, answerMeaning: collocation, next,
        });
        if (!wrong) continue;
        bank.add(level, mcq({
          kind: 'usage', category: 'usage', difficulty: 'stretch', next,
          prompt: `Which phrase is the correct Turkish pairing with “${word.tr}”?`,
          answer: collocation, wrong,
          explanation: `Turkish says “${collocation}”. Fixed pairings like this are what separate fluent Turkish from translated Turkish.`,
          source: `word:${word.id}`,
        }));
      }
    }

    /* ---- 7. usage notes --------------------------------------------- */
    for (const word of words) {
      const note = word.note?.ar;
      if (!note) continue;
      const others = VOCABULARY.filter((w) => w.note?.ar && w.id !== word.id);
      const wrong = distractors(note, others, {
        valueOf: (w) => w.note.ar, meaningOf: (w) => w.note.ar, answerMeaning: note, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'usage', category: 'usage', difficulty: 'stretch', next,
        prompt: `Which note is true of “${word.tr}”?`,
        answer: note, wrong,
        explanation: `${word.tr}: ${note}`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 8. whole sentences, both directions ------------------------ */
    const allSentences = SENTENCE_PACKS.flatMap((p) => p.sentences ?? []);
    for (const pack of packs) {
      for (const sentence of pack.sentences ?? []) {
        const others = allSentences.filter((s) => key(s.tr) !== key(sentence.tr));
        const wrongAr = distractors(sentence.ar, others, {
          valueOf: (s) => s.ar, meaningOf: (s) => s.tr, answerMeaning: sentence.tr, next,
        });
        if (wrongAr) {
          bank.add(level, mcq({
            kind: 'translate', category: 'translation', difficulty: 'core', next,
            prompt: 'What does this sentence mean?',
            passage: sentence.tr,
            answer: sentence.ar, wrong: wrongAr,
            explanation: `${sentence.tr} (${sentence.pron}) — ${sentence.ar}`,
            source: `pack:${pack.id}`,
          }));
        }
        const wrongTr = distractors(sentence.tr, others, {
          valueOf: (s) => s.tr, meaningOf: (s) => s.ar, answerMeaning: sentence.ar, next,
        });
        if (wrongTr) {
          bank.add(level, mcq({
            kind: 'translate', category: 'translation', difficulty: 'stretch', next,
            prompt: 'Which Turkish sentence says this?',
            passage: sentence.ar,
            answer: sentence.tr, wrong: wrongTr,
            explanation: `${sentence.ar} — ${sentence.tr} (${sentence.pron})`,
            source: `pack:${pack.id}`,
          }));
        }
      }
    }

    /* ---- 9. the authored lesson exercises --------------------------- */
    for (const lesson of lessons) {
      for (const exercise of lesson.exercises ?? []) {
        const made = fromExercise(exercise, { VOCABULARY, next, lesson });
        if (made) bank.add(level, made);
      }
    }

    /* ---- 10. the alphabet, where the course teaches it -------------- */
    if (level === 'a1') {
      for (const letter of ALPHABET ?? []) {
        const others = (ALPHABET ?? []).filter((l) => l.id !== letter.id);
        const wrong = distractors(letter.example.tr, others, {
          valueOf: (l) => l.example.tr, meaningOf: (l) => l.example.ar,
          answerMeaning: letter.example.ar, next,
        });
        if (!wrong) continue;
        bank.add(level, mcq({
          kind: 'meaning', category: 'alphabet', difficulty: 'core', next,
          prompt: `Which word begins with the Turkish letter “${letter.upper}${letter.lower}”?`,
          answer: letter.example.tr, wrong,
          explanation: `“${letter.example.tr}” (${letter.example.ar}). The letter ${letter.upper}${letter.lower} is called “${letter.name}” and sounds like ${letter.sound}.`,
          source: `letter:${letter.id}`,
        }));
      }
    }

    /* ---- 11. numbers ------------------------------------------------ */
    if (level === 'a1' || level === 'a2') {
      const slice = level === 'a1'
        ? numbers.filter((n) => ['units', 'teens', 'tens'].includes(n.group))
        : numbers.filter((n) => !['units', 'teens', 'tens'].includes(n.group));
      for (const entry of slice) {
        const others = numbers.filter((n) => n.id !== entry.id);
        const wrong = distractors(entry.tr, others, {
          valueOf: (n) => n.tr, meaningOf: (n) => n.figure, answerMeaning: entry.figure, next,
        });
        if (!wrong) continue;
        bank.add(level, mcq({
          kind: 'number', category: 'numbers', difficulty: 'core', next,
          prompt: `How do you say “${entry.figure}” in Turkish?`,
          answer: entry.tr, wrong,
          explanation: `${entry.figure} = ${entry.tr} (${entry.pron}).`,
          source: `number:${entry.id}`,
        }));
      }
    }

    /* ---- 12. the collocation map ------------------------------------ */
    // COLLOCATIONS is a headword -> phrases record: { karar: ['karar vermek', …] }.
    // The question worth asking is which phrase actually goes with a headword,
    // because the wrong options are the ones a learner would build by
    // translating from Arabic word by word.
    const collocationMap = COLLOCATIONS ?? {};
    const headwords = Object.keys(collocationMap);
    for (const headword of headwords) {
      // Only ask about headwords this level actually teaches.
      const word = words.find((w) => key(w.tr) === key(headword));
      if (!word) continue;
      const mine = collocationMap[headword] ?? [];
      const elsewhere = headwords
        .filter((h) => h !== headword)
        .flatMap((h) => collocationMap[h] ?? []);
      for (const phrase of mine.slice(0, 2)) {
        const wrong = distractors(phrase, elsewhere.map((p) => ({ p })), {
          valueOf: (o) => o.p, meaningOf: (o) => o.p, answerMeaning: phrase, next,
        });
        if (!wrong) continue;
        bank.add(level, mcq({
          kind: 'usage', category: 'usage', difficulty: 'stretch', next,
          prompt: `Which phrase is correct Turkish with “${headword}” (${word.ar})?`,
          answer: phrase, wrong,
          explanation: `Turkish says “${phrase}”. Fixed pairings like this are what separate fluent Turkish from word-by-word translation.`,
          source: `collocation:${headword}`,
        }));
      }
    }
  }

  return bank.finalise(levels, target);
}

/** Convert one authored TurkishPath exercise into an exam question. */
function fromExercise(exercise, { VOCABULARY, next, lesson }) {
  const source = `lesson:${lesson.id}`;
  const why = exercise.explain?.ar ?? '';

  switch (exercise.kind) {
    case 'mcq': {
      const options = exercise.options.map(clean);
      if (new Set(options.map(key)).size !== options.length) return null;
      return {
        kind: 'grammar', category: 'grammar', difficulty: 'core',
        prompt: clean(exercise.prompt?.ar || exercise.prompt?.en || 'Choose the correct answer.'),
        passage: clean(exercise.tr ?? ''),
        options, answer_index: exercise.answer,
        explanation: why, source,
      };
    }
    case 'translate': {
      const options = exercise.options.map(clean);
      if (new Set(options.map(key)).size !== options.length) return null;
      const toTurkish = exercise.direction.endsWith('-tr');
      return {
        kind: 'translate', category: 'translation', difficulty: 'core',
        prompt: toTurkish ? 'Which Turkish sentence says this?' : 'What does this mean?',
        passage: clean(exercise.source),
        options, answer_index: exercise.answer,
        explanation: why, source,
      };
    }
    case 'listening': {
      // The exam is written, so a listening item becomes a reading item: the
      // Turkish that would have been spoken is shown instead.
      const options = exercise.options.map(clean);
      if (new Set(options.map(key)).size !== options.length) return null;
      return {
        kind: 'context', category: 'translation', difficulty: 'core',
        prompt: 'What does this Turkish sentence mean?',
        passage: clean(exercise.audio),
        options, answer_index: exercise.answer,
        explanation: why, source,
      };
    }
    case 'order': {
      const right = clean(exercise.sentence);
      const parts = right.replace(/([.?!])$/, '').split(/\s+/);
      if (parts.length < 4) return null;
      const tail = right.match(/([.?!])$/)?.[1] ?? '';
      const scrambles = new Set();
      for (let i = 0; i < 12 && scrambles.size < 3; i += 1) {
        const candidate = shuffle(parts, next).join(' ');
        if (key(candidate) !== key(right.replace(/([.?!])$/, ''))) scrambles.add(candidate);
      }
      if (scrambles.size < 3) return null;
      return mcq({
        kind: 'order', category: 'grammar', difficulty: 'core', next,
        prompt: 'Which word order makes a correct Turkish sentence?',
        answer: right,
        wrong: [...scrambles].map((s) => `${s}${tail}`),
        explanation: why || `${right} — ${exercise.ar ?? ''}`.trim(),
        source,
      });
    }
    case 'fill': {
      const answer = clean(Array.isArray(exercise.answer) ? exercise.answer[0] : exercise.answer);
      if (!answer || answer.includes(' ')) return null;
      const pool = VOCABULARY.filter((w) => key(w.tr) !== key(answer));
      const wrong = distractors(answer, pool, {
        valueOf: (w) => w.tr, meaningOf: (w) => w.ar, next,
      });
      if (!wrong) return null;
      return mcq({
        kind: 'cloze', category: 'grammar', difficulty: 'core', next,
        prompt: 'Complete the sentence.',
        passage: clean(exercise.sentence ?? exercise.prompt?.ar ?? '').replace(/_{2,}/g, '_____'),
        answer, wrong, explanation: why, source,
      });
    }
    default:
      return null;      // match / speak need the live runner
  }
}
