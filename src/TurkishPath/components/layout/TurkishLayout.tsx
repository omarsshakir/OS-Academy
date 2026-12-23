import { Outlet, useLocation } from '@/TurkishPath/router';
import { PlatformLayout } from '@/shared/layout/PlatformLayout';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { LanguageToggle } from '@/TurkishPath/components/learn/Translation';
import { GlobalSearch } from './GlobalSearch';
import { Sidebar } from './Sidebar';

/** Browser titles for TurkishPath's sections. */
const TITLES: Record<string, string> = {
  '': 'TurkishPath',
  alphabet: 'Alfabe · Turkish',
  syllables: 'Heceler · Turkish',
  numbers: 'Sayılar · Turkish',
  vocabulary: 'Kelimeler · Turkish',
  themes: 'Konu Başlıkları · Turkish',
  grammar: 'Dilbilgisi · Turkish',
  sentences: 'Cümleler · Turkish',
  conversations: 'Konuşmalar · Turkish',
  connections: 'Arapça Bağlantılar · Turkish',
  'arabic-origin': 'Arapça Kökenliler · Turkish',
  lesson: 'Ders · Turkish',
  levels: 'Seviyeler · Turkish',
  practice: 'Alıştırma · Turkish',
  review: 'Bugünün Tekrarı · Turkish',
  progress: 'İlerlemem · Turkish',
  favorites: 'Favoriler · Turkish',
  settings: 'Ayarlar · Turkish',
  search: 'Arama · Turkish',
  teacher: 'Öğretmen Araçları · Turkish',
};

/**
 * TurkishPath's frame inside the OS Academy shell: the shared platform layout,
 * TurkishPath's navigation in the sidebar, and its search and translation
 * language switch in the platform toolbar.
 */
export function TurkishLayout() {
  const location = useLocation();
  const section = location.pathname.replace(/^\/turkish\/?/, '').split('/')[0] ?? '';
  useDocumentTitle(TITLES[section] ?? 'TurkishPath');

  return (
    <PlatformLayout
      platform="turkish"
      label="TurkishPath"
      scopeClassName="tp-scope"
      lang="tr"
      visitTitle="TurkishPath"
      sidebar={(close) => <Sidebar onNavigate={close} />}
      toolbar={(
        <>
          <div className="min-w-0 flex-1">
            <GlobalSearch />
          </div>
          <LanguageToggle className="hidden sm:inline-flex" />
        </>
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
        <Outlet />
      </div>
    </PlatformLayout>
  );
}
