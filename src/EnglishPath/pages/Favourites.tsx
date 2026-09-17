import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { WORD_BY_ID } from '@/EnglishPath/content';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { WordCard } from '@/EnglishPath/components/ui/WordCard';

/** The words the learner starred, and the ones they marked as hard. */
export default function Favourites() {
  const { progress } = useEnglish();
  const starred = progress.favourites.map((id) => WORD_BY_ID[id]).filter(Boolean);
  const hard = progress.difficult.map((id) => WORD_BY_ID[id]).filter(Boolean);

  return (
    <div className="grid gap-5">
      <header className="os-page-header">
        <div>
          <p className="os-eyebrow">Favourites</p>
          <h1 className="os-page-title">{starred.length} words you kept</h1>
          <p className="os-page-desc">
            Star a word anywhere on the site and it lands here — a short list of your own, separate
            from the review deck.
          </p>
        </div>
      </header>

      {starred.length === 0 ? (
        <div className="os-card os-card--pad text-center">
          <Star size={26} aria-hidden style={{ color: 'var(--os-english-2)', margin: '0 auto' }} />
          <p className="os-page-desc mt-2">Nothing starred yet.</p>
          <Link to="/english/vocabulary" className="os-btn os-btn--platform os-btn--sm mt-3">
            Open the word list
          </Link>
        </div>
      ) : (
        <div className="grid gap-2">
          {starred.map((word) => <WordCard key={word.id} word={word} />)}
        </div>
      )}

      {hard.length > 0 && (
        <section className="grid gap-2">
          <h2 className="os-card__title">Marked as hard</h2>
          {hard.map((word) => <WordCard key={word.id} word={word} />)}
        </section>
      )}
    </div>
  );
}
