import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Languages, Search, Volume2 } from 'lucide-react';
import { PlatformLayout } from '@/shared/layout/PlatformLayout';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { search as searchContent } from '@/EnglishPath/content';
import { useEnglish } from '@/EnglishPath/state/ProgressContext';
import { Sidebar } from './Sidebar';

const TITLES: Record<string, string> = {
  '': 'EnglishPath',
  levels: 'Levels · English',
  lesson: 'Lesson · English',
  vocabulary: 'Vocabulary · English',
  grammar: 'Grammar · English',
  pronunciation: 'Pronunciation · English',
  verbs: 'Irregular verbs · English',
  reading: 'Reading · English',
  review: 'Today’s review · English',
  practice: 'Practice · English',
  progress: 'My progress · English',
  favourites: 'Favourites · English',
  settings: 'Settings · English',
  accounts: 'Accounts · English',
};

/**
 * EnglishPath's frame: the academy's platform layout, EnglishPath's navigation,
 * and a toolbar carrying search, the accent switch and the Arabic toggle —
 * the three controls a learner reaches for on nearly every page.
 */
export function EnglishLayout() {
  const location = useLocation();
  const section = location.pathname.replace(/^\/english\/?/, '').split('/')[0] ?? '';
  useDocumentTitle(TITLES[section] ?? 'EnglishPath');

  return (
    <PlatformLayout
      platform="english"
      label="EnglishPath"
      lang="en"
      visitTitle="EnglishPath"
      sidebar={(close) => <Sidebar onNavigate={close} />}
      toolbar={(
        <>
          <div className="min-w-0 flex-1"><QuickSearch /></div>
          <AccentToggle />
          <ArabicToggle />
        </>
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
        <Outlet />
      </div>
    </PlatformLayout>
  );
}

/** Search across words, grammar and lessons, from any page. */
function QuickSearch() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const box = useRef<HTMLDivElement>(null);
  const results = useMemo(() => searchContent(query, 8), [query]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div className="ep-search" ref={box}>
      <Search size={16} aria-hidden className="ep-search__icon" />
      <input
        className="ep-search__input"
        type="search"
        value={query}
        placeholder="Search words, grammar, lessons…"
        aria-label="Search EnglishPath"
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && results[0]) {
            navigate(results[0].href);
            setOpen(false);
          }
          if (event.key === 'Escape') setOpen(false);
        }}
      />
      {open && results.length > 0 && (
        <div className="ep-search__results" role="listbox">
          {results.map((hit) => (
            <Link
              key={`${hit.kind}-${hit.id}`}
              to={hit.href}
              className="ep-search__hit"
              onClick={() => setOpen(false)}
            >
              <span className="ep-search__hit-title">{hit.title}</span>
              <span className="ep-search__hit-sub">{hit.subtitle}</span>
              <span className="os-badge os-badge--muted">{hit.level.replace('plus', '+').toUpperCase()}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function AccentToggle() {
  const { settings, updateSettings } = useEnglish();
  return (
    <button
      type="button"
      className="os-btn os-btn--outline os-btn--sm"
      aria-label={`Voice: ${settings.accent === 'uk' ? 'British' : 'American'} English. Switch.`}
      onClick={() => updateSettings({ accent: settings.accent === 'uk' ? 'us' : 'uk' })}
    >
      <Volume2 size={14} aria-hidden />
      {settings.accent === 'uk' ? 'British' : 'American'}
    </button>
  );
}

function ArabicToggle() {
  const { settings, updateSettings } = useEnglish();
  return (
    <button
      type="button"
      className="os-btn os-btn--outline os-btn--sm hidden sm:inline-flex"
      aria-pressed={settings.showArabic}
      onClick={() => updateSettings({ showArabic: !settings.showArabic })}
    >
      <Languages size={14} aria-hidden />
      <span lang="ar" dir="rtl">العربية</span>
    </button>
  );
}
