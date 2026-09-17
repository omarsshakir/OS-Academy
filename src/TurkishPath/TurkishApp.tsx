import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from '@/TurkishPath/router';
import { SettingsProvider } from '@/TurkishPath/state/SettingsContext';
import { ProgressProvider } from '@/TurkishPath/state/ProgressContext';
import { ContentProvider } from '@/TurkishPath/state/ContentContext';
import { TurkishLayout } from '@/TurkishPath/components/layout/TurkishLayout';
import { SummaryPublisher } from '@/TurkishPath/components/layout/SummaryPublisher';
import { PROGRESS_APPLIED_EVENT } from '@/shared/progress/sync';
import { RequireSite } from '@/shared/auth/RequireSite';
import SiteAccountsPage from '@/shared/accounts/SiteAccountsPage';
import ExamsPage from '@/shared/exams/ExamsPage';
import ExamSitting from '@/shared/exams/ExamSitting';
import ExamBankPage from '@/shared/exams/ExamBankPage';

import Dashboard from '@/TurkishPath/pages/Dashboard';
import Alphabet from '@/TurkishPath/pages/Alphabet';
import Numbers from '@/TurkishPath/pages/Numbers';
import Vocabulary from '@/TurkishPath/pages/Vocabulary';
import Grammar from '@/TurkishPath/pages/Grammar';
import Sentences from '@/TurkishPath/pages/Sentences';
import Conversations from '@/TurkishPath/pages/Conversations';
import Connections from '@/TurkishPath/pages/Connections';
import Syllables from '@/TurkishPath/pages/Syllables';
import Themes from '@/TurkishPath/pages/Themes';
import ThemeDetail from '@/TurkishPath/pages/ThemeDetail';
import ConnectionPractice from '@/TurkishPath/pages/ConnectionPractice';
import NumberPractice from '@/TurkishPath/pages/NumberPractice';
import ArabicOrigin from '@/TurkishPath/pages/ArabicOrigin';
import OriginPractice from '@/TurkishPath/pages/OriginPractice';
import Lesson from '@/TurkishPath/pages/Lesson';
import Levels from '@/TurkishPath/pages/Levels';
import LevelDetail from '@/TurkishPath/pages/LevelDetail';
import Progress from '@/TurkishPath/pages/Progress';
import Review from '@/TurkishPath/pages/Review';
import Favorites from '@/TurkishPath/pages/Favorites';
import Settings from '@/TurkishPath/pages/Settings';
import SearchPage from '@/TurkishPath/pages/SearchPage';
import NotFound from '@/TurkishPath/pages/NotFound';
import { GrammarPractice, VocabularyPractice } from '@/TurkishPath/pages/Practice';
import Listening from '@/TurkishPath/pages/Listening';
import Speaking from '@/TurkishPath/pages/Speaking';
import Admin from '@/TurkishPath/pages/Admin';

/**
 * TurkishPath inside OS Academy, mounted at /turkish. It has its own accounts:
 * its pages open only with a TurkishPath session (/turkish/login).
 *
 * Every page, provider and route of the original app is here unchanged; only
 * the frame (now the OS Academy shell) and the URL prefix are new. When the
 * account sync replaces Turkish progress on this device, the providers are
 * remounted so they reload it instead of saving their stale copy over it.
 */
export default function TurkishApp() {
  const [epoch, setEpoch] = useState(0);

  useEffect(() => {
    const onApplied = (event: Event) => {
      if ((event as CustomEvent<{ platform: string }>).detail.platform === 'turkish') {
        setEpoch((value) => value + 1);
      }
    };
    window.addEventListener(PROGRESS_APPLIED_EVENT, onApplied);
    return () => window.removeEventListener(PROGRESS_APPLIED_EVENT, onApplied);
  }, []);

  return (
    <SettingsProvider key={epoch}>
      <ProgressProvider>
        <ContentProvider>
          <SummaryPublisher />
          <Routes>
            <Route element={<TurkishLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Navigate to="/" replace />} />

              <Route path="alphabet" element={<Alphabet />} />
              <Route path="numbers" element={<Numbers />} />
              <Route path="vocabulary" element={<Vocabulary />} />
              <Route path="grammar" element={<Grammar />} />
              <Route path="sentences" element={<Sentences />} />
              <Route path="conversations" element={<Conversations />} />
              <Route path="connections" element={<Connections />} />
              <Route path="arabic-origin" element={<ArabicOrigin />} />
              <Route path="syllables" element={<Syllables />} />
              <Route path="themes" element={<Themes />} />
              <Route path="themes/:themeId" element={<ThemeDetail />} />
              <Route path="lesson/:lessonId" element={<Lesson />} />

              <Route path="levels" element={<Levels />} />
              <Route path="levels/:levelId" element={<LevelDetail />} />

              <Route path="practice/vocabulary" element={<VocabularyPractice />} />
              <Route path="practice/grammar" element={<GrammarPractice />} />
              <Route path="practice/listening" element={<Listening />} />
              <Route path="practice/speaking" element={<Speaking />} />
              <Route path="practice/connections" element={<ConnectionPractice />} />
              <Route path="practice/numbers" element={<NumberPractice />} />
              <Route path="practice/origin" element={<OriginPractice />} />
              {/* Kept so old links and bookmarks still resolve. */}
              <Route path="practice/pronunciation" element={<Speaking />} />

              <Route path="exams" element={<ExamsPage site="turkish" />} />
              <Route path="exams/:attemptId" element={<ExamSitting site="turkish" />} />

              <Route path="review" element={<Review />} />
              <Route path="progress" element={<Progress />} />
              <Route path="favorites" element={<Favorites />} />
              <Route path="settings" element={<Settings />} />
              <Route path="search" element={<SearchPage />} />
              <Route path="admin" element={<Admin />} />
              {/* TurkishPath's own accounts, for its administrators. */}
              <Route
                path="accounts"
                element={<RequireSite site="turkish" admin><SiteAccountsPage site="turkish" /></RequireSite>}
              />
              <Route
                path="exam-bank"
                element={<RequireSite site="turkish" admin><ExamBankPage site="turkish" /></RequireSite>}
              />

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </ContentProvider>
      </ProgressProvider>
    </SettingsProvider>
  );
}
