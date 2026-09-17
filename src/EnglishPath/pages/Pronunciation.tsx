import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { MINIMAL_PAIRS, PHONEMES, STRESS_RULES, type Phoneme } from '@/EnglishPath/content';
import { speak } from '@/EnglishPath/lib/speech';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { Speak } from '@/EnglishPath/components/ui/Speak';

/**
 * The sound system: the 44 phonemes, the pairs that separate them, and the
 * stress rules that decide whether a correct word is understood.
 *
 * The minimal-pair trainer is the part that changes an accent. One of the two
 * words is played at random and the learner picks which they heard — the same
 * drill a speech teacher would run, and the only way to find out whether the
 * difference is actually being heard.
 */
export default function Pronunciation() {
  const groups: Array<{ kind: Phoneme['kind']; title: string; hint: string }> = [
    { kind: 'vowel', title: 'Vowels', hint: 'English has twelve pure vowels where Arabic has six.' },
    { kind: 'diphthong', title: 'Diphthongs', hint: 'Two vowels in one syllable — the mouth has to move.' },
    { kind: 'consonant', title: 'Consonants', hint: 'Four of these do not exist in Arabic: /p/, /v/, /ŋ/ and the English /r/.' },
  ];

  return (
    <div className="grid gap-6">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Pronunciation</p>
          <h1 className="os-page-title">The 44 sounds of English</h1>
          <p className="os-page-desc">
            Tap a sound to hear its words. Each one says what it does with your mouth, and what an
            Arabic speaker is likely to substitute for it.
          </p>
        </div>
      </header>

      {groups.map((group) => (
        <section key={group.kind} className="grid gap-3">
          <div>
            <h2 className="os-card__title">{group.title}</h2>
            <p className="os-card__subtitle">{group.hint}</p>
          </div>
          <div className="ep-sounds">
            {PHONEMES.filter((phoneme) => phoneme.kind === group.kind).map((phoneme) => (
              <SoundTile key={phoneme.id} phoneme={phoneme} />
            ))}
          </div>
        </section>
      ))}

      <MinimalPairTrainer />

      <section className="os-card os-card--pad grid gap-3">
        <div>
          <h2 className="os-card__title">Word stress</h2>
          <p className="os-card__subtitle">
            Put the stress in the wrong place and a correct word stops being understood. These six
            rules cover most of English.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {STRESS_RULES.map((rule) => (
            <div key={rule.id} className="os-list-item flex-col items-start">
              <p style={{ color: 'var(--os-text)' }}>{rule.rule}</p>
              <p className="os-hint flex flex-wrap gap-2">
                {rule.examples.map((example) => (
                  <span key={example} className="inline-flex items-center gap-1">
                    {example}
                    <Speak text={example.replace(/[A-Z]{2,}/g, (match) => match.toLowerCase())} />
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function SoundTile({ phoneme }: { phoneme: Phoneme }) {
  const { settings } = useEnglish();
  const [open, setOpen] = useState(false);

  return (
    <div className="grid gap-2">
      <button
        type="button"
        className="ep-sound"
        aria-expanded={open}
        onClick={() => {
          setOpen((value) => !value);
          speak(phoneme.examples.join(', '), { accent: settings.accent, rate: 0.9 });
        }}
      >
        <span className="ep-sound__symbol">/{phoneme.symbol}/</span>
        <span className="os-hint">{phoneme.examples.slice(0, 2).join(', ')}</span>
      </button>
      {open && (
        <div className="os-card os-card--pad grid gap-2">
          <p style={{ color: 'var(--os-text)' }}>{phoneme.how}</p>
          <p className="os-hint">{phoneme.arabicNote}</p>
          <p className="flex flex-wrap items-center gap-2">
            {phoneme.examples.map((example) => (
              <span key={example} className="inline-flex items-center gap-1">
                <span style={{ color: 'var(--os-text)' }}>{example}</span>
                <Speak text={example} />
              </span>
            ))}
          </p>
          <p className="os-hint">Written as: {phoneme.spellings.join(', ')}</p>
        </div>
      )}
    </div>
  );
}

function MinimalPairTrainer() {
  const { settings, recordAnswer } = useEnglish();
  const [index, setIndex] = useState(0);
  const [target, setTarget] = useState<'a' | 'b'>(() => (Math.random() < 0.5 ? 'a' : 'b'));
  const [result, setResult] = useState<'right' | 'wrong' | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const pair = MINIMAL_PAIRS[index];
  const word = target === 'a' ? pair.a : pair.b;

  const play = () => speak(word, { accent: settings.accent, rate: 0.95 });

  const choose = (side: 'a' | 'b') => {
    if (result) return;
    const right = side === target;
    setResult(right ? 'right' : 'wrong');
    setScore((current) => ({ right: current.right + (right ? 1 : 0), total: current.total + 1 }));
    recordAnswer(right);
  };

  const next = () => {
    setIndex((value) => (value + 1) % MINIMAL_PAIRS.length);
    setTarget(Math.random() < 0.5 ? 'a' : 'b');
    setResult(null);
  };

  return (
    <section className="os-card os-card--pad grid gap-3" aria-label="Minimal pairs">
      <div className="os-card__head">
        <div>
          <h2 className="os-card__title">Which word is it?</h2>
          <p className="os-card__subtitle">
            {pair.contrast} — {pair.why}
          </p>
        </div>
        <span className="os-badge os-badge--muted">{score.right}/{score.total}</span>
      </div>

      <div>
        <button type="button" className="os-btn os-btn--platform os-btn--sm" onClick={play}>
          Play the word
        </button>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {(['a', 'b'] as const).map((side) => {
          const label = side === 'a' ? pair.a : pair.b;
          const ipa = side === 'a' ? pair.ipaA : pair.ipaB;
          const state = result === null ? undefined : side === target ? 'correct' : result === 'wrong' ? 'wrong' : undefined;
          return (
            <button
              key={side}
              type="button"
              className="ep-option"
              data-state={state}
              disabled={result !== null}
              onClick={() => choose(side)}
            >
              <span className="grid">
                <span style={{ fontWeight: 600 }}>{label}</span>
                <span className="ep-ipa">/{ipa}/</span>
              </span>
            </button>
          );
        })}
      </div>

      {result && (
        <div className="ep-feedback" data-state={result === 'right' ? 'correct' : 'wrong'} role="status">
          {result === 'right' ? <Check size={18} aria-hidden /> : <X size={18} aria-hidden />}
          <div className="grid gap-1">
            <strong>{result === 'right' ? 'Correct.' : `It was “${word}”.`}</strong>
            <span className="os-hint">{pair.why}</span>
            <span className="flex gap-2">
              <Speak text={pair.a} label={pair.a} className="os-btn os-btn--ghost os-btn--sm" />
              <Speak text={pair.b} label={pair.b} className="os-btn os-btn--ghost os-btn--sm" />
            </span>
          </div>
        </div>
      )}

      <div>
        <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={next}>
          Next pair
        </button>
      </div>
    </section>
  );
}
