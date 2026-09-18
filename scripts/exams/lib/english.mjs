/**
 * EnglishPath's examination bank, derived from the EnglishPath curriculum.
 *
 * Sources, in the order they contribute: the word list (with IPA, Arabic gloss
 * and a natural example sentence), the grammar topics (with their examples and
 * the mistakes Arabic-speaking learners actually make), the lesson exercises a
 * teacher already authored, the irregular verbs, the phoneme inventory and
 * minimal pairs, and the reading texts with their comprehension questions.
 *
 * Levels thin on vocabulary (C1 and C1+ carry 68 and 46 words) lean harder on
 * grammar, the authored exercises and the supplementary set in `english-extra`,
 * which is where hand-written advanced items live.
 */
import {
  Bank, blank, clean, distractors, key, mcq, nearestByLength, rng, shuffle,
} from './kit.mjs';
import { EXTRA_ENGLISH } from './english-extra.mjs';
import { EXTRA_ENGLISH_ADVANCED } from './english-advanced.mjs';

// The two hand-written sets are one pool; they are separate files only
// because the C1+ set is large.
const AUTHORED = [...EXTRA_ENGLISH, ...EXTRA_ENGLISH_ADVANCED];

const POS_LABEL = {
  noun: 'noun', verb: 'verb', adjective: 'adjective', adverb: 'adverb',
  preposition: 'preposition', pronoun: 'pronoun', determiner: 'determiner',
  conjunction: 'conjunction', phrase: 'phrase', number: 'number',
  exclamation: 'exclamation',
};

export function buildEnglish(content, { levels, target }) {
  const {
    WORDS, GRAMMAR, LESSONS, IRREGULAR_VERBS, PHONEMES, MINIMAL_PAIRS, READINGS,
  } = content;
  const bank = new Bank('english');

  for (const level of levels) {
    const next = rng(`english:${level}`);
    const words = WORDS.filter((w) => w.level === level);
    const grammar = GRAMMAR.filter((g) => g.level === level);
    const lessons = LESSONS.filter((l) => l.level === level);
    const verbs = IRREGULAR_VERBS.filter((v) => v.level === level);
    const readings = READINGS.filter((r) => r.level === level);

    // Distractor pools. Same level first; widened to the neighbouring levels
    // when a level is too small to supply three unrelated words of one class.
    const near = WORDS.filter((w) => w.level === level);
    const wide = WORDS;
    const poolFor = (word) => {
      const same = near.filter((w) => w.pos === word.pos && w.id !== word.id);
      if (same.length >= 8) return same;
      const broader = wide.filter((w) => w.pos === word.pos && w.id !== word.id);
      return broader.length >= 3 ? broader : wide.filter((w) => w.id !== word.id);
    };

    /* ---- 1. word -> meaning ---------------------------------------- */
    for (const word of words) {
      const wrong = distractors(word.ar, poolFor(word), {
        valueOf: (w) => w.ar, meaningOf: (w) => w.en, answerMeaning: word.en, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'meaning', category: 'vocabulary', difficulty: 'core', next,
        prompt: `What does “${word.en}” mean?`,
        answer: word.ar, wrong,
        explanation: `“${word.en}” (${word.ipa}) means ${word.ar}. For example: ${word.example}`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 2. meaning -> word ---------------------------------------- */
    for (const word of words) {
      const wrong = distractors(word.en, poolFor(word), {
        valueOf: (w) => w.en, meaningOf: (w) => w.ar, answerMeaning: word.ar, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'reverse', category: 'vocabulary', difficulty: 'core', next,
        prompt: `Which English word means “${word.ar}”?`,
        answer: word.en, wrong,
        explanation: `${word.ar} is “${word.en}” (${word.ipa}). For example: ${word.example}`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 3. the word in its own sentence ---------------------------- */
    for (const word of words) {
      if (word.pos === 'phrase') continue;         // a phrase gaps badly
      const gapped = blank(word.example, word.en);
      if (!gapped) continue;
      const wrong = distractors(word.en, poolFor(word), {
        valueOf: (w) => w.en, meaningOf: (w) => w.ar, answerMeaning: word.ar, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'cloze', category: 'vocabulary', difficulty: 'core', next,
        prompt: 'Choose the word that completes the sentence.',
        passage: gapped,
        answer: word.en, wrong,
        explanation: `${word.example} — “${word.en}” means ${word.ar}.`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 4. pronunciation ------------------------------------------- */
    for (const word of words) {
      if (!word.ipa) continue;
      const wrong = distractors(word.ipa, poolFor(word).filter((w) => w.ipa), {
        valueOf: (w) => w.ipa, meaningOf: (w) => w.ipa, answerMeaning: word.ipa, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'pronunciation', category: 'pronunciation', difficulty: 'core', next,
        prompt: `How is “${word.en}” pronounced?`,
        answer: `/${word.ipa}/`, wrong: wrong.map((w) => `/${w}/`),
        explanation: `“${word.en}” is /${word.ipa}/.`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 5. part of speech ------------------------------------------ */
    const posSeen = new Set();
    for (const word of words) {
      const label = POS_LABEL[word.pos];
      if (!label) continue;
      // One per (pos, topic) pair: asking "is it a noun?" of 200 nouns would
      // be 200 near-identical questions.
      const bucket = `${word.pos}:${word.topic}`;
      if (posSeen.has(bucket)) continue;
      posSeen.add(bucket);
      const others = nearestByLength(
        label, [...new Set(Object.values(POS_LABEL))].filter((p) => p !== label), 3, next);
      if (others.length < 3) continue;
      bank.add(level, mcq({
        kind: 'usage', category: 'grammar', difficulty: 'core', next,
        prompt: `In the sentence below, what part of speech is “${word.en}”?`,
        passage: word.example,
        answer: label, wrong: others,
        explanation: `“${word.en}” is a ${label} here. ${word.ar}`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 6. usage notes --------------------------------------------- */
    for (const word of words) {
      if (!word.note) continue;
      const others = words.filter((w) => w.note && w.id !== word.id);
      const wrong = distractors(word.note, others, {
        valueOf: (w) => w.note, meaningOf: (w) => w.note, answerMeaning: word.note, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'usage', category: 'usage', difficulty: 'stretch', next,
        prompt: `Which note is true of “${word.en}”?`,
        answer: word.note, wrong,
        explanation: `${word.en}: ${word.note}`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 7. word forms ---------------------------------------------- */
    for (const word of words) {
      if (!word.forms) continue;
      const others = WORDS.filter((w) => w.forms && w.id !== word.id);
      const wrong = distractors(word.forms, others, {
        valueOf: (w) => w.forms, meaningOf: (w) => w.forms, answerMeaning: word.forms, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'forms', category: 'grammar', difficulty: 'stretch', next,
        prompt: `Which forms belong to “${word.en}”?`,
        answer: word.forms, wrong,
        explanation: `${word.en} → ${word.forms}`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 8. grammar: the mistake and its fix ------------------------ */
    const allMistakes = GRAMMAR.flatMap((t) => (t.mistakes ?? []).map((m) => ({ ...m, topic: t })));
    for (const topic of grammar) {
      for (const mistake of topic.mistakes ?? []) {
        const others = allMistakes.filter((m) => key(m.right) !== key(mistake.right));
        const wrong = distractors(mistake.right, others, {
          valueOf: (m) => m.wrong, meaningOf: (m) => m.wrong, answerMeaning: mistake.right, next,
        });
        if (!wrong) continue;
        // The learner's own error is always one of the options, which is what
        // makes this question worth asking.
        const options = [mistake.wrong, ...wrong.slice(0, 2)];
        bank.add(level, mcq({
          kind: 'correct-sentence', category: 'grammar', difficulty: 'core', next,
          prompt: 'Which sentence is correct?',
          answer: mistake.right, wrong: options,
          explanation: `“${mistake.right}” is right. ${mistake.why}`,
          source: `grammar:${topic.id}`,
        }));

        bank.add(level, mcq({
          kind: 'error', category: 'grammar', difficulty: 'stretch', next,
          prompt: 'Which sentence contains a mistake?',
          answer: mistake.wrong,
          wrong: [mistake.right, ...shuffle(
            allMistakes.filter((m) => key(m.right) !== key(mistake.right)), next,
          ).slice(0, 2).map((m) => m.right)],
          explanation: `“${mistake.wrong}” is wrong — ${mistake.why} The correct form is “${mistake.right}”.`,
          source: `grammar:${topic.id}`,
        }));
      }
    }

    /* ---- 9. grammar: what the rule is ------------------------------- */
    for (const topic of grammar) {
      const others = GRAMMAR.filter((t) => t.id !== topic.id);
      const wrong = distractors(topic.summary, others, {
        valueOf: (t) => t.summary, meaningOf: (t) => t.summary, answerMeaning: topic.summary, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'grammar', category: 'grammar', difficulty: 'core', next,
        prompt: `Which statement describes “${topic.title}”?`,
        answer: topic.summary, wrong,
        explanation: `${topic.title}: ${topic.summary}`,
        source: `grammar:${topic.id}`,
      }));
    }

    /* ---- 10. grammar examples as cloze ------------------------------ */
    for (const topic of grammar) {
      for (const example of topic.examples ?? []) {
        const words_ = clean(example.en).split(/\s+/).filter((w) => /^[\p{L}']+$/u.test(w));
        if (words_.length < 4) continue;
        // Blank the longest word: the most contentful, and the least likely to
        // be guessable from the sentence frame alone.
        const targetWord = words_.slice().sort((a, b) => b.length - a.length)[0];
        if (targetWord.length < 4) continue;
        const gapped = blank(example.en, targetWord);
        if (!gapped) continue;
        const pool = WORDS.filter((w) => key(w.en) !== key(targetWord));
        const wrong = distractors(targetWord, pool, {
          valueOf: (w) => w.en, meaningOf: (w) => w.ar, next,
        });
        if (!wrong) continue;
        bank.add(level, mcq({
          kind: 'grammar', category: 'grammar', difficulty: 'core', next,
          prompt: 'Complete the sentence.',
          passage: gapped,
          answer: targetWord, wrong,
          explanation: `${clean(example.en)}${example.note ? ` — ${example.note}` : ''}`,
          source: `grammar:${topic.id}`,
        }));
      }
    }

    /* ---- 11. the authored lesson exercises -------------------------- */
    for (const lesson of lessons) {
      for (const exercise of lesson.exercises ?? []) {
        const made = fromExercise(exercise, { WORDS, next, lesson });
        if (made) bank.add(level, made);
      }
    }

    /* ---- 12. irregular verbs ---------------------------------------- */
    for (const verb of verbs) {
      const others = IRREGULAR_VERBS.filter((v) => v.base !== verb.base);
      const wrongPast = distractors(verb.past, others, {
        valueOf: (v) => v.past, meaningOf: (v) => v.past, answerMeaning: verb.past, next,
      });
      if (wrongPast) {
        bank.add(level, mcq({
          kind: 'forms', category: 'grammar', difficulty: 'core', next,
          prompt: `What is the past simple of “${verb.base}”?`,
          answer: verb.past, wrong: wrongPast,
          explanation: `${verb.base} → ${verb.past} → ${verb.participle}. ${verb.example}`,
          source: `verb:${verb.base}`,
        }));
      }
      const wrongPart = distractors(verb.participle, others, {
        valueOf: (v) => v.participle, meaningOf: (v) => v.participle,
        answerMeaning: verb.participle, next,
      });
      if (wrongPart) {
        bank.add(level, mcq({
          kind: 'forms', category: 'grammar', difficulty: 'stretch', next,
          prompt: `What is the past participle of “${verb.base}”?`,
          answer: verb.participle, wrong: wrongPart,
          explanation: `${verb.base} → ${verb.past} → ${verb.participle}. ${verb.example}`,
          source: `verb:${verb.base}`,
        }));
      }
    }

    /* ---- 13. reading comprehension ---------------------------------- */
    for (const reading of readings) {
      const passage = reading.paragraphs.join('\n\n');
      for (const question of reading.questions ?? []) {
        const options = question.options.map(clean);
        if (new Set(options.map(key)).size !== options.length) continue;
        bank.add(level, {
          kind: 'reading', category: 'reading', difficulty: 'core',
          prompt: clean(question.q),
          passage,
          options,
          answer_index: question.answer,
          explanation: `From “${reading.title}”.`,
          source: `reading:${reading.id}`,
        });
      }
      for (const entry of reading.glossary ?? []) {
        const pool = WORDS.filter((w) => key(w.en) !== key(entry.en));
        const wrong = distractors(entry.ar, pool, {
          valueOf: (w) => w.ar, meaningOf: (w) => w.en, answerMeaning: entry.en, next,
        });
        if (!wrong) continue;
        bank.add(level, mcq({
          kind: 'context', category: 'reading', difficulty: 'stretch', next,
          prompt: `In “${reading.title}”, what does “${entry.en}” mean?`,
          answer: entry.ar, wrong,
          explanation: `${entry.en}: ${entry.ar}${entry.note ? ` — ${entry.note}` : ''}`,
          source: `reading:${reading.id}`,
        }));
      }
    }

    /* ---- 14. sounds, for the levels that teach them ----------------- */
    if (level === 'a1' || level === 'a2') {
      const half = level === 'a1' ? PHONEMES.slice(0, 22) : PHONEMES.slice(22);
      for (const phoneme of half) {
        const others = PHONEMES.filter((p) => p.id !== phoneme.id);
        const wrong = distractors(phoneme.examples[0] ?? '', others, {
          valueOf: (p) => p.examples[0] ?? '', meaningOf: (p) => p.symbol,
          answerMeaning: phoneme.symbol, next,
        });
        if (!wrong || !phoneme.examples[0]) continue;
        bank.add(level, mcq({
          kind: 'pronunciation', category: 'pronunciation', difficulty: 'core', next,
          prompt: `Which word contains the sound /${phoneme.symbol}/?`,
          answer: phoneme.examples[0], wrong,
          explanation: `/${phoneme.symbol}/ — ${phoneme.how} Examples: ${phoneme.examples.join(', ')}.`,
          source: `phoneme:${phoneme.id}`,
        }));
      }
      const pairs = level === 'a1' ? MINIMAL_PAIRS.slice(0, 12) : MINIMAL_PAIRS.slice(12);
      for (const pair of pairs) {
        const others = MINIMAL_PAIRS.filter((p) => p.id !== pair.id);
        const wrong = distractors(`/${pair.ipaA}/`, others, {
          valueOf: (p) => `/${p.ipaA}/`, meaningOf: (p) => p.ipaA,
          answerMeaning: pair.ipaA, next,
        });
        if (!wrong) continue;
        bank.add(level, mcq({
          kind: 'pronunciation', category: 'pronunciation', difficulty: 'stretch', next,
          prompt: `How is “${pair.a}” pronounced?`,
          answer: `/${pair.ipaA}/`, wrong,
          explanation: `“${pair.a}” is /${pair.ipaA}/, not “${pair.b}” /${pair.ipaB}/. ${pair.why}`,
          source: `pair:${pair.id}`,
        }));
      }
    }

    /* ---- 15. the hand-written supplement ---------------------------- */
    for (const item of AUTHORED.filter((q) => q.level === level)) {
      bank.add(level, mcq({
        kind: item.kind, category: item.category, difficulty: 'stretch', next,
        prompt: item.prompt,
        passage: item.passage ?? '',
        answer: item.answer, wrong: item.wrong,
        explanation: item.why,
        source: item.source ?? 'authored',
      }));
    }
  }

  return bank.finalise(levels, target);
}

/** Turn one authored lesson exercise into an exam question where it fits. */
function fromExercise(exercise, { WORDS, next, lesson }) {
  const source = `lesson:${lesson.id}`;
  switch (exercise.kind) {
    case 'mcq': {
      const options = exercise.options.map(clean);
      if (new Set(options.map(key)).size !== options.length) return null;
      return {
        kind: 'grammar', category: 'grammar', difficulty: 'core',
        prompt: clean(exercise.prompt), passage: '',
        options, answer_index: exercise.answer,
        explanation: exercise.why || `The correct answer is “${options[exercise.answer]}”.`,
        source,
      };
    }
    case 'fill': {
      const answer = clean(exercise.answer[0]);
      if (!answer || answer.includes(' ')) return null;
      // A punctuation answer cannot become a fair multiple-choice question:
      // word distractors are nonsense beside it, and punctuation distractors
      // are often ALSO right (a colon, a dash and a semicolon can all join the
      // same two clauses). The lesson keeps the exercise; the exam skips it.
      if (!/\p{L}/u.test(answer)) return null;
      const pool = WORDS.filter((w) => key(w.en) !== key(answer));
      const wrong = distractors(answer, pool, {
        valueOf: (w) => w.en, meaningOf: (w) => w.ar, next,
      });
      if (!wrong) return null;
      const sentence = clean(exercise.prompt).replace(/_{2,}/g, '_____');
      return mcq({
        kind: 'cloze', category: 'grammar', difficulty: 'core', next,
        prompt: 'Complete the sentence.',
        passage: sentence,
        answer, wrong,
        explanation: exercise.why || sentence.replace('_____', `“${answer}”`),
        source,
      });
    }
    case 'translate': {
      const answer = clean(exercise.answer[0]);
      if (!answer) return null;
      return null;   // free text: no defensible distractors, so it is skipped
    }
    case 'order': {
      // "Which is the correct order?" — the scrambles are made from the real
      // sentence, so every wrong option is the learner's own likely error.
      const right = clean(exercise.answer);
      const parts = right.replace(/([.?!])$/, '').split(/\s+/);
      if (parts.length < 4) return null;
      const scrambles = new Set();
      for (let i = 0; i < 12 && scrambles.size < 3; i += 1) {
        const candidate = shuffle(parts, next).join(' ');
        if (key(candidate) !== key(right.replace(/([.?!])$/, ''))) scrambles.add(candidate);
      }
      if (scrambles.size < 3) return null;
      return mcq({
        kind: 'order', category: 'grammar', difficulty: 'core', next,
        prompt: 'Which word order is correct?',
        answer: right, wrong: [...scrambles].map((s) => `${s}${right.match(/([.?!])$/)?.[1] ?? ''}`),
        explanation: exercise.why ?? `The correct order is: ${right}`, source,
      });
    }
    default:
      return null;      // match / listen / speak need the live runner
  }
}
