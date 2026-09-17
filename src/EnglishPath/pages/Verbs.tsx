import { useMemo, useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { IRREGULAR_VERBS, VERB_PATTERNS } from '@/EnglishPath/content';
import { isCorrect, shuffle } from '@/EnglishPath/lib/answers';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { Speak } from '@/EnglishPath/components/ui/Speak';

/**
 * The irregular verbs — as a table you can search, and as a drill.
 *
 * They are grouped by the change they make rather than by alphabet, because
 * "bring/brought, think/thought, buy/bought" is one thing to remember and
 * three separate things when the list is alphabetical.
 */
export default function Verbs() {
  const [query, setQuery] = useState('');
  const [grouped, setGrouped] = useState(true);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return IRREGULAR_VERBS;
    return IRREGULAR_VERBS.filter((verb) => (
      verb.base.includes(needle) || verb.past.includes(needle)
      || verb.participle.includes(needle) || verb.ar.includes(needle)
    ));
  }, [query]);

  return (
    <div className="grid gap-5">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Irregular verbs</p>
          <h1 className="os-page-title">{IRREGULAR_VERBS.length} verbs that refuse to add -ed</h1>
          <p className="os-page-desc">
            Grouped by the shape of the change, which is how they are actually remembered. The drill
            below asks for the past and the participle.
          </p>
        </div>
      </header>

      <VerbDrill />

      <section className="os-card os-card--pad grid gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="ep-search flex-1" style={{ minWidth: '14rem' }}>
            <Search size={16} aria-hidden className="ep-search__icon" />
            <input
              className="ep-search__input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a verb…"
              aria-label="Search the verb list"
            />
          </div>
          <button
            type="button"
            className="os-btn os-btn--outline os-btn--sm"
            aria-pressed={grouped}
            onClick={() => setGrouped((value) => !value)}
          >
            {grouped ? 'Grouped by pattern' : 'One list'}
          </button>
        </div>

        {grouped && !query ? (
          VERB_PATTERNS.map((group) => (
            <div key={group.pattern} className="grid gap-2">
              <h2 className="os-card__title" style={{ fontSize: '0.95rem' }}>
                {group.pattern} <span className="os-hint">({group.verbs.length})</span>
              </h2>
              <VerbTable verbs={group.verbs} />
            </div>
          ))
        ) : (
          <VerbTable verbs={filtered} />
        )}
      </section>
    </div>
  );
}

function VerbTable({ verbs }: { verbs: typeof IRREGULAR_VERBS }) {
  return (
    <div className="ep-table-wrap">
      <table className="ep-table">
        <thead>
          <tr>
            <th scope="col">Base</th>
            <th scope="col">Past</th>
            <th scope="col">Participle</th>
            <th scope="col">Arabic</th>
            <th scope="col">Example</th>
          </tr>
        </thead>
        <tbody>
          {verbs.map((verb) => (
            <tr key={verb.base}>
              <td>
                <span className="inline-flex items-center gap-1">
                  <strong style={{ color: 'var(--os-text)' }}>{verb.base}</strong>
                  <Speak text={`${verb.base}, ${verb.past}, ${verb.participle}`} />
                </span>
              </td>
              <td>{verb.past}</td>
              <td>{verb.participle}</td>
              <td lang="ar" dir="rtl">{verb.ar}</td>
              <td className="os-hint">{verb.example}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Ten verbs at a time: type the past and the participle. */
function VerbDrill() {
  const { recordAnswer } = useEnglish();
  const [deck, setDeck] = useState(() => shuffle(IRREGULAR_VERBS).slice(0, 10));
  const [index, setIndex] = useState(0);
  const [past, setPast] = useState('');
  const [participle, setParticiple] = useState('');
  const [result, setResult] = useState<'right' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);

  const verb = deck[index];
  const finished = index >= deck.length;

  if (finished) {
    return (
      <section className="os-card os-card--pad text-center">
        <p className="os-eyebrow">Drill finished</p>
        <p className="os-page-title" style={{ fontSize: '2rem' }}>{score} / {deck.length}</p>
        <button
          type="button"
          className="os-btn os-btn--platform os-btn--sm mt-3"
          onClick={() => {
            setDeck(shuffle(IRREGULAR_VERBS).slice(0, 10));
            setIndex(0);
            setScore(0);
            setResult(null);
            setPast('');
            setParticiple('');
          }}
        >
          Another ten
        </button>
      </section>
    );
  }

  const check = () => {
    if (result) return;
    const right = isCorrect(past, verb.past.split(' / ')) && isCorrect(participle, [verb.participle]);
    setResult(right ? 'right' : 'wrong');
    if (right) setScore((value) => value + 1);
    recordAnswer(right);
  };

  const next = () => {
    setIndex((value) => value + 1);
    setPast('');
    setParticiple('');
    setResult(null);
  };

  return (
    <section className="os-card os-card--pad grid gap-3" aria-label="Verb drill">
      <div className="os-card__head">
        <div>
          <h2 className="os-card__title">Quick drill</h2>
          <p className="os-card__subtitle">Verb {index + 1} of {deck.length}</p>
        </div>
        <span className="os-badge os-badge--muted">{score} right</span>
      </div>

      <p className="flex flex-wrap items-baseline gap-2">
        <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--os-text)' }}>{verb.base}</span>
        <span className="os-hint" lang="ar" dir="rtl">{verb.ar}</span>
        <Speak text={verb.base} />
      </p>

      <form
        className="grid gap-3 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          check();
        }}
      >
        <div className="os-field content-start">
          <label className="os-label" htmlFor="verb-past">Past simple</label>
          <input id="verb-past" className="os-input" value={past} disabled={result !== null} autoComplete="off" spellCheck={false} onChange={(event) => setPast(event.target.value)} />
        </div>
        <div className="os-field content-start">
          <label className="os-label" htmlFor="verb-participle">Past participle</label>
          <input id="verb-participle" className="os-input" value={participle} disabled={result !== null} autoComplete="off" spellCheck={false} onChange={(event) => setParticiple(event.target.value)} />
        </div>
        {result === null && (
          <div className="sm:col-span-2">
            <button type="submit" className="os-btn os-btn--platform os-btn--sm" disabled={!past.trim() || !participle.trim()}>
              Check
            </button>
          </div>
        )}
      </form>

      {result && (
        <>
          <div className="ep-feedback" data-state={result === 'right' ? 'correct' : 'wrong'} role="status">
            {result === 'right' ? <Check size={18} aria-hidden /> : <X size={18} aria-hidden />}
            <div className="grid gap-1">
              <strong>{verb.base} · {verb.past} · {verb.participle}</strong>
              <span className="os-hint">{verb.pattern} — {verb.example}</span>
            </div>
          </div>
          <div>
            <button type="button" className="os-btn os-btn--outline os-btn--sm" onClick={next} autoFocus>
              Next verb
            </button>
          </div>
        </>
      )}
    </section>
  );
}
