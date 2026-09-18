/**
 * Shared machinery for building the language examination banks.
 *
 * The banks are derived from the curricula the three sites already teach, so
 * every fact in a question — a translation, an example sentence, an IPA
 * transcription, a grammar rule — is content that has already been through
 * that site's content validator. Nothing here invents language.
 *
 * Two things in this file decide whether the banks are any good.
 *
 * **Distractors.** A multiple-choice question is only as good as its wrong
 * answers. Picking three random words gives a question a learner can answer
 * without knowing anything ("two of these are obviously not verbs"). Picking
 * near-synonyms gives a question with two defensible answers, which is worse.
 * `distractors()` therefore draws from the same part of speech and level as
 * the answer, and rejects any candidate whose meaning collides with it.
 *
 * **Determinism.** Everything random here runs off a seeded generator keyed to
 * the site and level, so regenerating a bank produces byte-identical output.
 * That matters because question ids are stable identities: an attempt sat last
 * week names its questions by id, and a regeneration that shuffled them would
 * silently repoint a sat paper at different questions.
 */

/* ------------------------------------------------------------------ */
/* deterministic randomness                                            */
/* ------------------------------------------------------------------ */

/** mulberry32 — small, fast, and good enough for choosing distractors. */
export function rng(seedText) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedText.length; i += 1) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  let a = h >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(list, next) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const pick = (list, next) => list[Math.floor(next() * list.length)];

/* ------------------------------------------------------------------ */
/* text helpers                                                        */
/* ------------------------------------------------------------------ */

export const clean = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

/** A comparison key: case, punctuation and diacritics-insensitive enough to
 *  catch "the same question asked twice" without collapsing real differences. */
export const key = (value) =>
  clean(value).toLowerCase().replace(/[.,!?;:'"()[\]—–-]/g, '').replace(/\s+/g, ' ');

/** Blank one word out of a sentence, keeping surrounding punctuation. */
export function blank(sentence, word, gap = '_____') {
  const text = clean(sentence);
  if (!text || !word) return null;
  // Word-boundary match that tolerates a capitalised sentence-initial form.
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(^|[^\\p{L}\\p{N}'-])(${escaped})([^\\p{L}\\p{N}'-]|$)`, 'iu');
  if (!re.test(text)) return null;
  return text.replace(re, (_m, before, _hit, after) => `${before}${gap}${after}`);
}

/* ------------------------------------------------------------------ */
/* distractors                                                         */
/* ------------------------------------------------------------------ */

/**
 * Three wrong answers that are plausible but unambiguously wrong.
 *
 * @param answer         the correct option's text
 * @param candidates     the pool to draw from
 * @param valueOf        how to read the option text off a candidate
 * @param meaningOf      how to read a CANDIDATE's meaning; never called on
 *                       `answer`, which is a plain string, not a candidate
 * @param answerMeaning  the answer's own meaning, so a candidate that means
 *                       the same thing can be rejected
 * @param next           seeded random
 * @param count          how many to return (default 3)
 *
 * Returns null when the pool cannot supply enough distinct, non-colliding
 * options — the caller then drops the question rather than shipping a
 * two-option or ambiguous one.
 */
export function distractors(answer, candidates,
                            { valueOf, meaningOf, answerMeaning, next, count = 3 }) {
  const seen = new Set([key(answer)]);
  const answerKey = answerMeaning == null ? null : key(answerMeaning);
  const meanings = new Set(answerKey ? [answerKey] : []);
  const out = [];

  /** A candidate's meaning, tolerating entries that simply do not carry one. */
  const meaningKey = (candidate) => {
    if (!meaningOf) return null;
    try {
      const value = meaningOf(candidate);
      return value == null ? null : key(value);
    } catch {
      return null;
    }
  };

  // Length matters. "How do you say 10 in Turkish?" with the answer "on" and
  // three long phrases beside it can be answered by anyone who can count
  // characters, without knowing a word of Turkish. So candidates of a similar
  // length to the answer are offered first, and the rest are only a fallback —
  // a preference, never a hard filter, so a question is not lost for want of a
  // same-length distractor.
  const answerLength = clean(answer).length;
  const similar = (value) => {
    const d = Math.abs(value.length - answerLength);
    return d <= 4 || (value.length >= answerLength * 0.5 && value.length <= answerLength * 2);
  };

  const pool = shuffle(candidates, next);
  const take = (wantSimilar) => {
    for (const candidate of pool) {
      if (out.length >= count) return;
      const value = clean(valueOf(candidate));
      if (!value) continue;
      if (similar(value) !== wantSimilar) continue;
      const k = key(value);
      if (seen.has(k)) continue;
      // Two options that mean the same thing make the question unanswerable.
      if (meaningOf) {
        const m = meaningKey(candidate);
        if (!m || meanings.has(m)) continue;
        meanings.add(m);
      }
      seen.add(k);
      out.push(value);
    }
  };
  take(true);
  take(false);

  return out.length === count ? out : null;
}

/**
 * The `count` labels from a CLOSED set whose length is nearest the answer's.
 *
 * Only for sets whose members are mutually exclusive by definition — word
 * classes, number words — where any member is a correct-looking but plainly
 * wrong option. Picking by length there cannot create a second right answer,
 * and it stops "noun" standing out among "conjunction", "preposition" and
 * "determiner". For open vocabulary, `distractors()` above is used instead,
 * because matching length there risks choosing a near-synonym.
 */
export function nearestByLength(answer, labels, count, next) {
  const target = clean(answer).length;
  return shuffle(labels, next)
    .map((label, order) => ({ label, order, gap: Math.abs(clean(label).length - target) }))
    .sort((a, b) => a.gap - b.gap || a.order - b.order)
    .slice(0, count)
    .map((entry) => entry.label);
}

/**
 * Assemble a finished question: shuffle the options and record where the
 * answer landed. Options are shuffled per question with the same seeded
 * generator, so the correct answer is not always in the same position —
 * a bank whose answer is always option A is not an exam.
 */
export function mcq({ answer, wrong, next, ...rest }) {
  const options = shuffle([clean(answer), ...wrong.map(clean)], next);
  const answerIndex = options.indexOf(clean(answer));
  if (answerIndex < 0) return null;
  if (new Set(options.map(key)).size !== options.length) return null;
  return { ...rest, options, answer_index: answerIndex };
}

/* ------------------------------------------------------------------ */
/* the bank builder                                                    */
/* ------------------------------------------------------------------ */

const PREFIX = { turkish: 'TR', kurdish: 'KU', english: 'EN' };
const LEVEL_CODE = { a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2', c1: 'C1', c1plus: 'CPLUS' };

/**
 * Collects questions for one site, rejecting duplicates and near-duplicates,
 * then numbers them.
 *
 * A "near-duplicate" here is a question whose prompt and correct answer match
 * one already accepted. That is the case that actually happens when deriving
 * from curriculum — the same word reached through two different templates —
 * and it is the one requirement 21 is about.
 */
export class Bank {
  constructor(site) {
    this.site = site;
    this.byLevel = new Map();
    this.rejected = { duplicate: 0, ambiguous: 0, incomplete: 0 };
  }

  /** Accept a question if it is well-formed and not already present. */
  add(level, question) {
    if (!question) { this.rejected.incomplete += 1; return false; }
    const { prompt, options, answer_index: answerIndex } = question;
    if (!prompt || !Array.isArray(options) || options.length < 3) {
      this.rejected.incomplete += 1;
      return false;
    }
    if (answerIndex == null || answerIndex < 0 || answerIndex >= options.length) {
      this.rejected.incomplete += 1;
      return false;
    }
    if (new Set(options.map(key)).size !== options.length) {
      this.rejected.ambiguous += 1;
      return false;
    }

    const bucket = this.#bucket(level);
    // Identity is the prompt plus the correct answer: the same prompt with a
    // different answer is a different question, and must not be silently kept
    // either — that would be two questions contradicting each other.
    const fingerprint = `${key(prompt)}|${key(options[answerIndex])}`;
    const promptOnly = key(`${question.passage ?? ''}|${prompt}`);
    if (bucket.seen.has(fingerprint) || bucket.prompts.has(promptOnly)) {
      this.rejected.duplicate += 1;
      return false;
    }
    bucket.seen.add(fingerprint);
    bucket.prompts.add(promptOnly);
    bucket.items.push(question);
    return true;
  }

  #bucket(level) {
    if (!this.byLevel.has(level)) {
      this.byLevel.set(level, { items: [], seen: new Set(), prompts: new Set() });
    }
    return this.byLevel.get(level);
  }

  count(level) {
    return this.byLevel.get(level)?.items.length ?? 0;
  }

  /**
   * Trim each level to `target` and assign stable ids.
   *
   * Trimming is not "take the first 300": that would take every question of
   * whichever kind was generated first. It interleaves the kinds so the kept
   * set keeps the mix — which is what makes a drawn paper varied.
   */
  finalise(levels, target) {
    const out = [];
    for (const level of levels) {
      const bucket = this.byLevel.get(level);
      if (!bucket) continue;
      const kept = interleave(bucket.items, target);
      kept.forEach((question, index) => {
        // Emitted in one fixed shape, with every optional field defaulted, so
        // the seeder and the admin console never have to guess whether a key
        // is present.
        out.push({
          qid: `${PREFIX[this.site]}-${LEVEL_CODE[level]}-${String(index + 1).padStart(3, '0')}`,
          site: this.site,
          level,
          kind: question.kind,
          category: question.category ?? 'vocabulary',
          difficulty: question.difficulty ?? 'core',
          prompt: clean(question.prompt),
          passage: clean(question.passage ?? ''),
          options: question.options.map((option) => clean(option)),
          answer_index: question.answer_index,
          explanation: clean(question.explanation ?? ''),
          source: question.source ?? '',
        });
      });
    }
    return out;
  }
}

/** Round-robin across kinds, so a trimmed bank keeps every question type. */
function interleave(items, limit) {
  const byKind = new Map();
  for (const item of items) {
    if (!byKind.has(item.kind)) byKind.set(item.kind, []);
    byKind.get(item.kind).push(item);
  }
  const lists = [...byKind.values()];
  const out = [];
  let round = 0;
  while (out.length < limit) {
    let took = false;
    for (const list of lists) {
      if (out.length >= limit) break;
      if (list.length > round) { out.push(list[round]); took = true; }
    }
    if (!took) break;
    round += 1;
  }
  return out;
}
