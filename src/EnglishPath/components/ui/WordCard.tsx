import { Check, Star } from 'lucide-react';
import type { Word } from '@/EnglishPath/content';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { Speak } from './Speak';

/**
 * One vocabulary entry: the word, how it sounds, what it means, and a sentence
 * that shows it doing its job.
 *
 * The two toggles are the learner's own: "known" feeds the review deck, and
 * the star keeps a word on the favourites page. Both are theirs to set — the
 * site never decides on its own that a word has been learned.
 */
export function WordCard({ word, compact = false }: { word: Word; compact?: boolean }) {
  const { progress, settings, learnWord, toggleFavourite } = useEnglish();
  const known = progress.learnedWords.includes(word.id);
  const starred = progress.favourites.includes(word.id);

  return (
    <article className="ep-word" data-word={word.id}>
      <div>
        <div className="ep-word__head">
          <span className="ep-word__en">{word.en}</span>
          <span className="ep-ipa">/{word.ipa}/</span>
          <span className="os-badge os-badge--muted">{word.pos}</span>
          <Speak text={word.en} />
        </div>
        {settings.showArabic && <div className="ep-word__ar" lang="ar" dir="rtl">{word.ar}</div>}
      </div>

      <div className="flex items-start gap-1">
        <button
          type="button"
          className="os-btn os-btn--ghost os-btn--sm"
          aria-pressed={starred}
          aria-label={starred ? `Remove ${word.en} from favourites` : `Add ${word.en} to favourites`}
          onClick={() => toggleFavourite(word.id)}
          style={starred ? { color: 'var(--os-english-2)' } : undefined}
        >
          <Star size={15} aria-hidden fill={starred ? 'currentColor' : 'none'} />
        </button>
        <button
          type="button"
          className={`os-btn os-btn--sm ${known ? 'os-btn--platform' : 'os-btn--outline'}`}
          aria-pressed={known}
          onClick={() => learnWord(word.id, !known)}
        >
          <Check size={14} aria-hidden />
          {known ? 'Known' : 'I know this'}
        </button>
      </div>

      {!compact && (
        <p className="ep-word__example">
          {word.example} <Speak text={word.example} label="" />
        </p>
      )}
      {!compact && word.forms && <p className="ep-word__note">{word.forms}</p>}
      {!compact && word.note && <p className="ep-word__note">{word.note}</p>}
    </article>
  );
}
