/**
 * KurdishPath's examination bank, derived from the KurdishPath content files.
 *
 * KurdishPath is the one site of the three whose curriculum carries no CEFR
 * ladder. Its words (2,725 of them) are tagged `difficulty` (beginner /
 * intermediate / advanced) and `topic`, and its grammar is a flat list of
 * topics (thirty of them). An
 * examination organised by A1…C1+ therefore needs a mapping, and inventing one
 * badly would put "goat" in C1 and "constitution" in A1.
 *
 * The mapping used here, and why:
 *
 *   beginner     -> A1, A2      804 words
 *   intermediate -> B1, B2    1,170 words
 *   advanced     -> C1, C1+     605 words
 *
 * The three difficulty bands are the only real difficulty signal the content
 * carries, so they set the coarse level. Splitting each band into two is done
 * by dealing the words out topic by topic, alternating between the two levels,
 * rather than by taking the first half of the list: the word ids are clustered
 * by topic (everything about food sits together), so a positional split would
 * put all the food in A1 and all the animals in A2. Dealing by topic gives each
 * level a spread of subject matter at a consistent difficulty, which is what a
 * CEFR level is supposed to mean.
 *
 * PROVISIONAL — READ THIS BEFORE TREATING THESE LEVELS AS CEFR
 *
 * This is NOT a CEFR classification. CEFR levels are defined by what a learner
 * can do, and KurdishPath's content carries no such judgement; all that exists
 * is a three-way difficulty tag. What this mapping actually produces is:
 *
 *   three genuine difficulty tiers, presented as six levels.
 *
 * Across the bands the ordering is sound — an audit of the assigned words
 * gives "I / dog / book / to speak" at A1-A2, "cabbage / photographer /
 * customs" at B1-B2 and "income / infection / to legislate / to prosecute" at
 * C1-C1+. Within a band it is arbitrary: A1 and A2 are two halves of the same
 * beginner pool, so they are not distinguishable from one another in
 * difficulty, and the same is true of B1/B2 and C1/C1+. A learner who passes
 * A1 and then sits A2 is sitting a paper of the same difficulty on different
 * words.
 *
 * That is a deliberate, documented stand-in for an editorial decision the
 * KurdishPath curriculum has not made, not a claim about the learner's CEFR
 * level. It is deterministic so it can be audited, and isolated in
 * `assignLevels` so it can be replaced: when KurdishPath gains real level
 * tags, delete this function and read the tag.
 *
 * What editorial review would need to settle:
 *   - which beginner words are A1 and which are A2 (and likewise B1/B2, C1/C1+)
 *   - whether the three bands themselves sit at the right CEFR heights
 *   - whether the grammar topics, currently dealt across the six levels in
 *     their taught order, belong where they land
 */
import {
  Bank, blank, clean, distractors, key, mcq, nearestByLength, rng,
} from './kit.mjs';
import { KU, KU_WORD_CLASS } from './strings.mjs';

const BANDS = {
  beginner: ['a1', 'a2'],
  intermediate: ['b1', 'b2'],
  advanced: ['c1', 'c1plus'],
};

/**
 * Give every word a CEFR level. Deterministic: same input, same output.
 */
export function assignLevels(words) {
  const out = new Map();
  for (const [band, levels] of Object.entries(BANDS)) {
    const inBand = words.filter((w) => w.difficulty === band);
    // Group by topic, then deal each topic's words alternately between the
    // band's two levels, so both levels get every topic.
    const byTopic = new Map();
    for (const word of inBand) {
      const topic = word.topic || word.category || 'general';
      if (!byTopic.has(topic)) byTopic.set(topic, []);
      byTopic.get(topic).push(word);
    }
    let flip = 0;
    for (const topic of [...byTopic.keys()].sort()) {
      const list = byTopic.get(topic).sort((a, b) => a.id.localeCompare(b.id));
      list.forEach((word, index) => {
        out.set(word.id, levels[(index + flip) % 2]);
      });
      // Offset the next topic so a topic with an odd count does not bias every
      // subsequent topic towards the same level.
      flip = (flip + list.length) % 2;
    }
  }
  return out;
}

export function buildKurdish(data, { levels, target }) {
  const { vocabulary, alphabet, grammar, numbers, listening } = data;
  const bank = new Bank('kurdish');
  const levelOf = assignLevels(vocabulary);

  // Grammar and the number/listening packs carry no difficulty of their own.
  // Grammar topics are dealt across the six levels in their taught order, so
  // the early topics (pronouns, nouns) sit at A1/A2 and the later ones
  // (passive, subordination) at B2/C1+, which matches how the site teaches.
  const grammarLevel = new Map();
  grammar.forEach((topic, index) => {
    grammarLevel.set(topic.id, levels[Math.min(levels.length - 1,
      Math.floor((index / Math.max(1, grammar.length)) * levels.length))]);
  });

  for (const level of levels) {
    const next = rng(`kurdish:${level}`);
    const words = vocabulary.filter((w) => levelOf.get(w.id) === level);
    const topics = grammar.filter((t) => grammarLevel.get(t.id) === level);

    const poolFor = (word) => {
      const same = words.filter((w) => w.category === word.category && w.id !== word.id);
      if (same.length >= 8) return same;
      const broader = vocabulary.filter(
        (w) => w.category === word.category && w.id !== word.id);
      return broader.length >= 3 ? broader : vocabulary.filter((w) => w.id !== word.id);
    };

    /* ---- 1. Kurdish -> Arabic --------------------------------------- */
    for (const word of words) {
      const wrong = distractors(word.arabic, poolFor(word), {
        valueOf: (w) => w.arabic, meaningOf: (w) => w.kurdish, answerMeaning: word.kurdish, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'meaning', category: 'vocabulary', difficulty: 'core', next,
        prompt: KU.meaning(word.kurdish),
        answer: word.arabic, wrong,
        explanation: KU.meansThat(word.kurdish, word.pronunciation, word.arabic, word.english),
        source: `word:${word.id}`,
      }));
    }

    /* ---- 2. Arabic -> Kurdish --------------------------------------- */
    for (const word of words) {
      const wrong = distractors(word.kurdish, poolFor(word), {
        valueOf: (w) => w.kurdish, meaningOf: (w) => w.arabic, answerMeaning: word.arabic, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'reverse', category: 'vocabulary', difficulty: 'core', next,
        prompt: KU.reverse(word.arabic),
        answer: word.kurdish, wrong,
        explanation: KU.glossIs(word.arabic, word.kurdish, word.pronunciation),
        source: `word:${word.id}`,
      }));
    }

    /* ---- 3. Kurdish -> English -------------------------------------- */
    for (const word of words) {
      const wrong = distractors(word.english, poolFor(word), {
        valueOf: (w) => w.english, meaningOf: (w) => w.kurdish, answerMeaning: word.kurdish, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'translate', category: 'translation', difficulty: 'core', next,
        prompt: KU.toEnglish(word.kurdish),
        answer: word.english, wrong,
        explanation: KU.equalsEnglish(word.kurdish, word.english, word.arabic),
        source: `word:${word.id}`,
      }));
    }

    /* ---- 4. the word in its own example ----------------------------- */
    for (const word of words) {
      const example = word.example?.kurdish;
      if (!example) continue;
      const gapped = blank(example, word.kurdish);
      if (!gapped) continue;
      const wrong = distractors(word.kurdish, poolFor(word), {
        valueOf: (w) => w.kurdish, meaningOf: (w) => w.arabic, answerMeaning: word.arabic, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'cloze', category: 'vocabulary', difficulty: 'core', next,
        prompt: KU.cloze(),
        passage: gapped,
        answer: word.kurdish, wrong,
        explanation: `${example} — ${word.example.arabic}`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 5. the example sentence as a whole ------------------------- */
    const allExamples = vocabulary.filter((w) => w.example?.kurdish);
    for (const word of words) {
      const example = word.example;
      if (!example?.kurdish || !example.arabic) continue;
      const others = allExamples.filter((w) => w.id !== word.id);
      const wrong = distractors(example.arabic, others, {
        valueOf: (w) => w.example.arabic, meaningOf: (w) => w.example.kurdish,
        answerMeaning: example.kurdish, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'context', category: 'translation', difficulty: 'stretch', next,
        prompt: KU.sentenceMeaning(),
        passage: example.kurdish,
        answer: example.arabic, wrong,
        explanation: `${example.kurdish} — ${example.arabic}`,
        source: `word:${word.id}`,
      }));
    }

    /* ---- 6. pronunciation ------------------------------------------- */
    for (const word of words) {
      if (!word.pronunciation) continue;
      const wrong = distractors(word.pronunciation, poolFor(word).filter((w) => w.pronunciation), {
        valueOf: (w) => w.pronunciation, meaningOf: (w) => w.pronunciation,
        answerMeaning: word.pronunciation, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'pronunciation', category: 'pronunciation', difficulty: 'core', next,
        prompt: KU.transliteration(word.kurdish),
        answer: word.pronunciation, wrong,
        explanation: KU.transliterationIs(word.kurdish, word.pronunciation, word.arabic),
        source: `word:${word.id}`,
      }));
    }

    /* ---- 7. word class ---------------------------------------------- */
    const classSeen = new Set();
    const CLASSES = ['noun', 'verb', 'adjective', 'adverb', 'pronoun',
                     'preposition', 'conjunction', 'question-word', 'interjection'];
    for (const word of words) {
      if (!CLASSES.includes(word.category)) continue;
      const bucket = `${word.category}:${word.topic ?? ''}`;
      if (classSeen.has(bucket)) continue;
      classSeen.add(bucket);
      // Chosen by the length of the ARABIC label the candidate will read.
      const others = nearestByLength(
        KU_WORD_CLASS[word.category],
        CLASSES.filter((c) => c !== word.category).map((c) => KU_WORD_CLASS[c]), 3, next,
      ).map((label) => Object.keys(KU_WORD_CLASS).find((c) => KU_WORD_CLASS[c] === label));
      if (others.length < 3) continue;
      bank.add(level, mcq({
        kind: 'usage', category: 'grammar', difficulty: 'core', next,
        prompt: KU.wordClass(word.kurdish, word.arabic),
        answer: KU_WORD_CLASS[word.category], wrong: others.map((cls) => KU_WORD_CLASS[cls]),
        explanation: KU.wordClassIs(word.kurdish, KU_WORD_CLASS[word.category]),
        source: `word:${word.id}`,
      }));
    }

    /* ---- 8. the grammar lessons' own exercises ---------------------- */
    for (const topic of topics) {
      for (const exercise of topic.exercises ?? []) {
        const made = fromGrammarExercise(exercise, topic);
        if (made) bank.add(level, made);
      }

      // The lesson's worked examples become translation questions.
      for (const example of topic.lesson?.examples ?? []) {
        const kurdish = example.kurdish ?? example.ku ?? example.text;
        const arabic = example.arabic ?? example.ar ?? example.translation;
        if (!kurdish || !arabic) continue;
        const others = (grammar.flatMap((t) => t.lesson?.examples ?? []))
          .filter((e) => (e.arabic ?? e.ar ?? e.translation)
                      && key(e.kurdish ?? e.ku ?? e.text ?? '') !== key(kurdish));
        const wrong = distractors(arabic, others, {
          valueOf: (e) => e.arabic ?? e.ar ?? e.translation,
          meaningOf: (e) => e.kurdish ?? e.ku ?? e.text, next,
        });
        if (!wrong) continue;
        bank.add(level, mcq({
          kind: 'grammar', category: 'grammar', difficulty: 'core', next,
          prompt: KU.sentenceMeaning(),
          passage: kurdish,
          answer: arabic, wrong,
          explanation: `${kurdish} — ${arabic} (${topic.title})`,
          source: `grammar:${topic.id}`,
        }));
      }
    }

    /* ---- 9. numbers ------------------------------------------------- */
    if (level === 'a1' || level === 'a2') {
      const entries = numbers.filter((n) => n.kurdish && (n.figure ?? n.value ?? n.number));
      const slice = entries.filter((_, i) => (i % 2 === 0) === (level === 'a1'));
      for (const entry of slice) {
        const figure = String(entry.figure ?? entry.value ?? entry.number);
        const others = entries.filter((n) => n !== entry);
        const wrong = distractors(entry.kurdish, others, {
          valueOf: (n) => n.kurdish, meaningOf: (n) => String(n.figure ?? n.value ?? n.number), next,
        });
        if (!wrong) continue;
        bank.add(level, mcq({
          kind: 'number', category: 'numbers', difficulty: 'core', next,
          prompt: KU.number(figure),
          answer: entry.kurdish, wrong,
          explanation: KU.numberIs(figure, entry.kurdish, entry.pronunciation),
          source: `number:${entry.id ?? figure}`,
        }));
      }
    }

    /* ---- 10. the alphabet ------------------------------------------- */
    if (level === 'a1') {
      for (const letter of alphabet) {
        const example = letter.example?.kurdish ?? letter.exampleWord ?? letter.example;
        if (!example || typeof example !== 'string') continue;
        const others = alphabet.filter((l) => l !== letter);
        const wrong = distractors(example, others, {
          valueOf: (l) => l.example?.kurdish ?? l.exampleWord ?? l.example,
          meaningOf: (l) => l.letter ?? l.character ?? l.id, next,
        });
        if (!wrong) continue;
        bank.add(level, mcq({
          kind: 'meaning', category: 'alphabet', difficulty: 'core', next,
          prompt: KU.letterWord(letter.letter ?? letter.character),
          answer: example, wrong,
          explanation: KU.letterNote(letter.letter ?? letter.character, letter.name, example),
          source: `letter:${letter.id ?? letter.letter}`,
        }));
      }
    }

    /* ---- 11. listening packs, read rather than heard ---------------- */
    for (const item of listening.filter((_, i) => i % levels.length === levels.indexOf(level))) {
      const kurdish = item.kurdish ?? item.text;
      const arabic = item.arabic ?? item.translation;
      if (!kurdish || !arabic) continue;
      const others = listening.filter(
        (o) => (o.arabic ?? o.translation) && key(o.kurdish ?? o.text ?? '') !== key(kurdish));
      const wrong = distractors(arabic, others, {
        valueOf: (o) => o.arabic ?? o.translation,
        meaningOf: (o) => o.kurdish ?? o.text, next,
      });
      if (!wrong) continue;
      bank.add(level, mcq({
        kind: 'listening', category: 'listening', difficulty: 'stretch', next,
        prompt: KU.saysWhat(),
        passage: kurdish,
        answer: arabic, wrong,
        explanation: `${kurdish} — ${arabic}`,
        source: `listening:${item.id ?? key(kurdish).slice(0, 24)}`,
      }));
    }
  }

  return bank.finalise(levels, target);
}

/** KurdishPath's grammar exercises are already multiple choice; reuse them. */
function fromGrammarExercise(exercise, topic) {
  if (exercise.type !== 'choiceExercise') return null;
  const options = (exercise.options ?? []).map((o) => clean(o.label));
  if (options.length < 3) return null;
  if (new Set(options.map(key)).size !== options.length) return null;
  const answerIndex = (exercise.options ?? [])
    .findIndex((o) => o.id === exercise.correctOptionId);
  if (answerIndex < 0) return null;
  return {
    kind: 'grammar', category: 'grammar', difficulty: 'core',
    prompt: clean(exercise.prompt),
    passage: '',
    options,
    answer_index: answerIndex,
    explanation: clean(exercise.explanation ?? ''),
    source: `grammar:${topic.id}`,
  };
}
