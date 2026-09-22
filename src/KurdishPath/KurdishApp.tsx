import { useEffect, useRef, useState } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  BookOpen, Brain, ClipboardCheck, Hash, Headphones, Home, Layers, Library, Timer,
  TrendingUp, Type, Users,
} from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { RequireSite } from '@/shared/auth/RequireSite';
import SiteAccountsPage from '@/shared/accounts/SiteAccountsPage';
import ExamsPage from '@/shared/exams/ExamsPage';
import ExamSitting from '@/shared/exams/ExamSitting';
import ExamBankPage from '@/shared/exams/ExamBankPage';
import { PlatformLayout } from '@/shared/layout/PlatformLayout';
import { NavGroup, NavItem, PlatformIdentity } from '@/shared/layout/SidebarNav';
import { LegacyPage, type LegacyRender } from '@/shared/legacy/LegacyPage';
import { useDocumentTitle } from '@/shared/utilities/hooks';
import { PROGRESS_APPLIED_EVENT } from '@/shared/progress/sync';
import { kurdishSummary } from '@/shared/progress/summaries';
import { useStorageVersion } from '@/shared/progress/useStorageVersion';
import {
  initModal, initSpotlight, initToasts,
  renderAlphabetDetailPage, renderAlphabetPage, renderGrammarPage, renderGrammarTopicPage,
  renderHomePage, renderListeningActivityPage, renderListeningPage, renderNumbersGamePage,
  renderNumbersPage, renderNumbersTopicPage, renderVocabularyPage,
  type KurdishRender,
} from './legacy/index.js';
import KurdishProgressPage from './pages/KurdishProgressPage';

import './legacy/styles/reset.css';
import './legacy/styles/tokens.css';
import './legacy/styles/base.css';
import './legacy/styles/layout.css';
import './legacy/styles/components.css';
import './legacy/styles/animations.css';
import './legacy/styles/pages/alphabet.css';
import './legacy/styles/pages/vocabulary.css';
import './legacy/styles/pages/grammar.css';
import './legacy/styles/pages/listening.css';
import './legacy/styles/pages/numbers.css';
import './legacy/styles/defaults.scoped.css';

/**
 * KurdishPath inside OS Academy, mounted at /kurdish. Its pages open only for
 * an account enrolled in the Kurdish course (the server checks every page
 * and file); signing in is at /kurdish/login or /login.
 *
 * Every page is KurdishPath's own renderer, unchanged: the React layer only
 * replaces its hash router and navbar with OS Academy routes and the shared
 * sidebar. The interface stays Arabic-first and right-to-left.
 */

const adapt = (render: KurdishRender): LegacyRender => (container, context) => render(container, context.params);

const PAGES = {
  home: adapt(renderHomePage),
  alphabet: adapt(renderAlphabetPage),
  letter: adapt(renderAlphabetDetailPage),
  vocabulary: adapt(renderVocabularyPage),
  grammar: adapt(renderGrammarPage),
  grammarTopic: adapt(renderGrammarTopicPage),
  listening: adapt(renderListeningPage),
  listeningActivity: adapt(renderListeningActivityPage),
  numbers: adapt(renderNumbersPage),
  numbersTopic: adapt(renderNumbersTopicPage),
  numbersGame: adapt(renderNumbersGamePage),
};

const SECTIONS = new Set(['alphabet', 'vocabulary', 'grammar', 'numbers', 'listening']);

function KurdishPage({ page, title }: { page: LegacyRender; title: string }) {
  const params = useParams();
  const location = useLocation();
  useDocumentTitle(title);
  return <LegacyPage key={location.pathname} render={page} params={params} />;
}

function KurdishSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { isAdmin } = useSiteAuth('kurdish');
  const version = useStorageVersion((key) => key?.startsWith('skk:v1:') ?? false);
  const [percent, setPercent] = useState(() => kurdishSummary().percent);
  useEffect(() => {
    setPercent(kurdishSummary().percent);
  }, [version]);

  return (
    <>
      <PlatformIdentity
        platform="kurdish"
        name="KurdishPath"
        subtitle="تعلّم الكردية السورانية"
        to="/kurdish"
        onNavigate={onNavigate}
      />
      <NavGroup title="تعلّم">
        <NavItem to="/kurdish" end icon={<Home size={17} />} label="الرئيسية" onNavigate={onNavigate} />
        <NavItem to="/kurdish/alphabet" icon={<Type size={17} />} label="الأبجدية" onNavigate={onNavigate} />
        <NavItem to="/kurdish/vocabulary" icon={<BookOpen size={17} />} label="المفردات" onNavigate={onNavigate} />
        <NavItem to="/kurdish/grammar" icon={<Layers size={17} />} label="القواعد والتمارين" onNavigate={onNavigate} />
        <NavItem to="/kurdish/numbers" icon={<Hash size={17} />} label="الأرقام" onNavigate={onNavigate} />
        <NavItem to="/kurdish/listening" icon={<Headphones size={17} />} label="الاستماع" onNavigate={onNavigate} />
      </NavGroup>
      <NavGroup title="ألعاب تدريبية">
        <NavItem to="/kurdish/numbers/game/memory-games" icon={<Brain size={17} />} label="لعبة الذاكرة" onNavigate={onNavigate} />
        <NavItem to="/kurdish/numbers/game/timed-quiz" icon={<Timer size={17} />} label="اختبار محدد بوقت" onNavigate={onNavigate} />
      </NavGroup>
      <NavGroup title="الامتحانات">
        <NavItem to="/kurdish/exams" icon={<ClipboardCheck size={17} />} label="الامتحانات" onNavigate={onNavigate} />
      </NavGroup>
      <NavGroup title="تقدّمي">
        <NavItem
          to="/kurdish/progress"
          icon={<TrendingUp size={17} />}
          label="التقدّم"
          meta={percent === null ? undefined : `${percent}%`}
          onNavigate={onNavigate}
        />
      </NavGroup>
      {isAdmin && (
        <NavGroup title="الإدارة">
          <NavItem to="/kurdish/accounts" icon={<Users size={17} />} label="الحسابات" onNavigate={onNavigate} />
          <NavItem to="/kurdish/exam-bank" icon={<Library size={17} />} label="بنوك الأسئلة" onNavigate={onNavigate} />
        </NavGroup>
      )}
    </>
  );
}

function KurdishLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const toastRoot = useRef<HTMLDivElement>(null);
  const modalRoot = useRef<HTMLDivElement>(null);

  const first = location.pathname.replace(/^\/kurdish\/?/, '').split('/')[0];
  const section = SECTIONS.has(first) ? first : undefined;
  // The accounts page is an academy screen, not a KurdishPath page: KurdishPath's
  // element styles must not reach its forms and tables.
  // Shared academy screens do not take KurdishPath's element styling.
  const academyScreen = first === 'accounts' || first === 'exams' || first === 'exam-bank';
  // Of those, the ones whose text is English and must be read left to right.
  const englishScreen = first === 'accounts' || first === 'exam-bank';

  // KurdishPath's old hash URLs (#/alphabet/be) still resolve.
  useEffect(() => {
    if (location.hash.startsWith('#/')) {
      navigate(`/kurdish${location.hash.slice(1)}`, { replace: true });
    }
  }, [location.hash, navigate]);

  useEffect(() => {
    if (toastRoot.current) initToasts(toastRoot.current);
    if (modalRoot.current) initModal(modalRoot.current);
    initSpotlight();
  }, []);

  return (
    <PlatformLayout
      platform="kurdish"
      label="KurdishPath"
      dir="rtl"
      lang="ar"
      visitTitle="KurdishPath"
      contentClassName={academyScreen ? 'os-academy-screen' : 'ku-scope'}
      // The accounts console is a shared academy screen written in English.
      // Left in KurdishPath's rtl frame its sentences are reordered by the
      // bidi algorithm ("questions in the bank 300", a full stop leading the
      // line), so that one box is marked ltr/en while the chrome stays rtl.
      //
      // The examinations are NOT in that group: their interface and their
      // questions are both Arabic, so they keep the site's own direction and
      // set it themselves.
      contentAttributes={englishScreen
        ? { 'data-section': section, dir: 'ltr', lang: 'en' }
        : { 'data-section': section }}
      sidebar={(close) => <KurdishSidebar onNavigate={close} />}
    >
      <Outlet />
      <div ref={toastRoot} id="toast-root" className="toast-root" aria-live="polite" aria-atomic="true" />
      <div ref={modalRoot} id="modal-root" />
    </PlatformLayout>
  );
}

function KurdishNotFound() {
  useDocumentTitle('الصفحة غير موجودة · Kurdish');
  return (
    <div className="page">
      <div className="empty-state">
        <h2>الصفحة غير موجودة</h2>
        <p style={{ marginTop: 'var(--space-4)' }}>
          <a className="btn btn-secondary" href="/kurdish">العودة إلى الرئيسية</a>
        </p>
      </div>
    </div>
  );
}

export default function KurdishApp() {
  const [epoch, setEpoch] = useState(0);

  // When the account sync replaces Kurdish progress, re-render the pages so
  // favourites and exercise results reflect it.
  useEffect(() => {
    const onApplied = (event: Event) => {
      if ((event as CustomEvent<{ platform: string }>).detail.platform === 'kurdish') {
        setEpoch((value) => value + 1);
      }
    };
    window.addEventListener(PROGRESS_APPLIED_EVENT, onApplied);
    return () => window.removeEventListener(PROGRESS_APPLIED_EVENT, onApplied);
  }, []);

  return (
    <Routes key={epoch}>
      <Route element={<KurdishLayout />}>
        <Route index element={<KurdishPage page={PAGES.home} title="KurdishPath" />} />
        <Route path="dashboard" element={<Navigate to="/kurdish/progress" replace />} />
        <Route path="progress" element={<KurdishProgressPage />} />
        <Route path="alphabet" element={<KurdishPage page={PAGES.alphabet} title="الأبجدية · Kurdish" />} />
        <Route path="alphabet/:letterId" element={<KurdishPage page={PAGES.letter} title="الأبجدية · Kurdish" />} />
        <Route path="vocabulary" element={<KurdishPage page={PAGES.vocabulary} title="المفردات · Kurdish" />} />
        <Route path="grammar" element={<KurdishPage page={PAGES.grammar} title="القواعد · Kurdish" />} />
        <Route path="grammar/:topicId" element={<KurdishPage page={PAGES.grammarTopic} title="القواعد · Kurdish" />} />
        <Route path="listening" element={<KurdishPage page={PAGES.listening} title="الاستماع · Kurdish" />} />
        <Route path="listening/:group/:activityId" element={<KurdishPage page={PAGES.listeningActivity} title="الاستماع · Kurdish" />} />
        <Route path="numbers" element={<KurdishPage page={PAGES.numbers} title="الأرقام · Kurdish" />} />
        <Route path="numbers/game/:gameId" element={<KurdishPage page={PAGES.numbersGame} title="ألعاب الأرقام · Kurdish" />} />
        <Route path="numbers/:topicId" element={<KurdishPage page={PAGES.numbersTopic} title="الأرقام · Kurdish" />} />
        <Route path="exams" element={<ExamsPage site="kurdish" />} />
        <Route path="exams/:attemptId" element={<ExamSitting site="kurdish" />} />
        <Route
          path="accounts"
          element={<RequireSite site="kurdish" admin><SiteAccountsPage site="kurdish" /></RequireSite>}
        />
        <Route
          path="exam-bank"
          element={<RequireSite site="kurdish" admin><ExamBankPage site="kurdish" /></RequireSite>}
        />
        <Route path="*" element={<KurdishNotFound />} />
      </Route>
    </Routes>
  );
}
