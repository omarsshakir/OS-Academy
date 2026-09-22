import { useEffect, useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { PROGRESS_APPLIED_EVENT } from '@/shared/progress/sync';
import { RequireSite } from '@/shared/auth/RequireSite';
import SiteAccountsPage from '@/shared/accounts/SiteAccountsPage';
import ExamsPage from '@/shared/exams/ExamsPage';
import ExamSitting from '@/shared/exams/ExamSitting';
import ExamBankPage from '@/shared/exams/ExamBankPage';
import { ProgressProvider } from '@/EnglishPath/state/ProgressContext';
import { EnglishLayout } from '@/EnglishPath/components/layout/EnglishLayout';
import Dashboard from '@/EnglishPath/pages/Dashboard';
import Levels, { LevelDetail } from '@/EnglishPath/pages/Levels';
import Lesson from '@/EnglishPath/pages/Lesson';
import Vocabulary from '@/EnglishPath/pages/Vocabulary';
import Grammar, { GrammarDetail } from '@/EnglishPath/pages/Grammar';
import Pronunciation from '@/EnglishPath/pages/Pronunciation';
import Verbs from '@/EnglishPath/pages/Verbs';
import Reading, { ReadingDetail } from '@/EnglishPath/pages/Reading';
import Review from '@/EnglishPath/pages/Review';
import Practice from '@/EnglishPath/pages/Practice';
import Progress from '@/EnglishPath/pages/Progress';
import Favourites from '@/EnglishPath/pages/Favourites';
import Settings from '@/EnglishPath/pages/Settings';

/**
 * EnglishPath inside OS Academy, mounted at /english. It opens for an account
 * enrolled in the English course (the server checks every page and file).
 *
 * When the account sync replaces this device's English progress, the provider
 * is remounted so it reads the new copy instead of saving its stale one over
 * it — the same guard TurkishPath uses.
 */
export default function EnglishApp() {
  const [epoch, setEpoch] = useState(0);

  useEffect(() => {
    const onApplied = (event: Event) => {
      if ((event as CustomEvent<{ platform: string }>).detail.platform === 'english') {
        setEpoch((value) => value + 1);
      }
    };
    window.addEventListener(PROGRESS_APPLIED_EVENT, onApplied);
    return () => window.removeEventListener(PROGRESS_APPLIED_EVENT, onApplied);
  }, []);

  return (
    <ProgressProvider key={epoch}>
      <Routes>
        <Route element={<EnglishLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Navigate to="/english" replace />} />

          <Route path="levels" element={<Levels />} />
          <Route path="levels/:levelId" element={<LevelDetail />} />
          <Route path="lesson/:lessonId" element={<Lesson />} />

          <Route path="vocabulary" element={<Vocabulary />} />
          <Route path="grammar" element={<Grammar />} />
          <Route path="grammar/:topicId" element={<GrammarDetail />} />
          <Route path="pronunciation" element={<Pronunciation />} />
          <Route path="verbs" element={<Verbs />} />
          <Route path="reading" element={<Reading />} />
          <Route path="reading/:textId" element={<ReadingDetail />} />

          <Route path="review" element={<Review />} />
          <Route path="practice" element={<Navigate to="/english/practice/vocabulary" replace />} />
          <Route path="practice/:mode" element={<Practice />} />

          <Route path="exams" element={<ExamsPage site="english" />} />
          <Route path="exams/:attemptId" element={<ExamSitting site="english" />} />

          <Route path="progress" element={<Progress />} />
          <Route path="favourites" element={<Favourites />} />
          <Route path="favorites" element={<Navigate to="/english/favourites" replace />} />
          <Route path="settings" element={<Settings />} />

          <Route
            path="accounts"
            element={(
              <RequireSite site="english" admin>
                <SiteAccountsPage site="english" />
              </RequireSite>
            )}
          />
          <Route
            path="exam-bank"
            element={(
              <RequireSite site="english" admin>
                <ExamBankPage site="english" />
              </RequireSite>
            )}
          />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ProgressProvider>
  );
}

function NotFound() {
  return (
    <div className="os-card os-card--pad text-center">
      <p className="os-eyebrow">EnglishPath</p>
      <h1 className="os-page-title">That page is not here</h1>
      <p className="os-page-desc">The address may be old, or the page may have moved.</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <Link to="/english" className="os-btn os-btn--platform os-btn--sm">Dashboard</Link>
        <Link to="/english/levels" className="os-btn os-btn--outline os-btn--sm">The levels</Link>
      </div>
    </div>
  );
}
