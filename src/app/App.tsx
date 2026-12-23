import { lazy, Suspense, type ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { AppShell } from '@/shared/layout/AppShell';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import { LoadingState } from '@/shared/components/States';
import { PLATFORMS } from '@/shared/platforms';
import { SHOWCASE } from '@/shared/showcase';
import HomePage from '@/app/pages/HomePage';
import { legacyRedirectRoutes } from './legacyRedirects';

/*
 * Route-level code splitting. The home page ships in the main bundle so the
 * first screen is fast; each site is a separate chunk loaded only when its
 * route is visited.
 *
 * Every course is open to every visitor: there is no account, sign-in,
 * enrolment or administration, and no route for any of them. Progress is kept
 * in the visitor's own browser; the server is needed only to draw, time and
 * grade the examinations.
 *
 * The GitHub Pages showcase (src/shared/showcase.ts) keeps only the academy
 * pages; every route that needs the platform itself shows FullPlatformPage
 * instead. Each lazy() below is marked pure so that a page no route uses is
 * dropped from the build, with its chunk: the showcase ships no course
 * application.
 */
const CoursesPage = /*#__PURE__*/ lazy(() => import('@/app/pages/CoursesPage'));
const CourseDetailPage = /*#__PURE__*/ lazy(() => import('@/app/pages/CourseDetailPage'));
const HowItWorksPage = /*#__PURE__*/ lazy(() => import('@/app/pages/AcademyPages').then((m) => ({ default: m.HowItWorksPage })));
const LearningPathsPage = /*#__PURE__*/ lazy(() => import('@/app/pages/AcademyPages').then((m) => ({ default: m.LearningPathsPage })));
const AboutPage = /*#__PURE__*/ lazy(() => import('@/app/pages/AcademyPages').then((m) => ({ default: m.AboutPage })));
const LearningPage = /*#__PURE__*/ lazy(() => import('@/app/pages/LearningPage'));
const SettingsPage = /*#__PURE__*/ lazy(() => import('@/app/pages/SettingsPage'));
const NotFoundPage = /*#__PURE__*/ lazy(() => import('@/app/pages/NotFoundPage'));
const FullPlatformPage = /*#__PURE__*/ lazy(() => import('@/app/pages/FullPlatformPage'));
const ProgrammingApp = /*#__PURE__*/ lazy(() => import('@/AIGoPath/ProgrammingApp'));
const TurkishApp = /*#__PURE__*/ lazy(() => import('@/TurkishPath/TurkishApp'));
const KurdishApp = /*#__PURE__*/ lazy(() => import('@/KurdishPath/KurdishApp'));
const EnglishApp = /*#__PURE__*/ lazy(() => import('@/EnglishPath/EnglishApp'));

function Page({ children, area }: { children: ReactNode; area: string }) {
  const location = useLocation();
  return (
    <ErrorBoundary resetKey={location.pathname} area={area}>
      <Suspense fallback={<LoadingState label="Loading…" />}>{children}</Suspense>
    </ErrorBoundary>
  );
}

/**
 * The showcase's answer to every route that needs the platform itself: every
 * course's pages, My Learning and Settings.
 */
function fullPlatformRoutes() {
  const paths = ['learning', 'dashboard', 'my-courses', 'settings', ...PLATFORMS.map((platform) => `${platform.id}/*`)];
  return paths.map((path) => (
    <Route key={path} path={path} element={<Page area="full-platform"><FullPlatformPage /></Page>} />
  ));
}

export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />

          <Route path="courses" element={<Page area="courses"><CoursesPage /></Page>} />
          <Route path="courses/:slug" element={<Page area="course"><CourseDetailPage /></Page>} />
          <Route path="how-it-works" element={<Page area="how-it-works"><HowItWorksPage /></Page>} />
          <Route path="learning-paths" element={<Page area="learning-paths"><LearningPathsPage /></Page>} />
          <Route path="about" element={<Page area="about"><AboutPage /></Page>} />
          <Route path="languages" element={<Navigate to="/courses?category=languages" replace />} />

          {SHOWCASE ? fullPlatformRoutes() : (
            <>
              <Route path="learning" element={<Page area="learning"><LearningPage /></Page>} />
              <Route path="dashboard" element={<Navigate to="/learning" replace />} />
              <Route path="my-courses" element={<Navigate to="/learning" replace />} />
              <Route path="settings" element={<Page area="settings"><SettingsPage /></Page>} />

              {/* Every course is open: no sign-in, no enrolment, no gate. */}
              <Route path="programming/*" element={<Page area="programming"><ProgrammingApp /></Page>} />
              <Route path="turkish/*" element={<Page area="turkish"><TurkishApp /></Page>} />
              <Route path="kurdish/*" element={<Page area="kurdish"><KurdishApp /></Page>} />
              <Route path="english/*" element={<Page area="english"><EnglishApp /></Page>} />
            </>
          )}

          {legacyRedirectRoutes()}

          <Route path="*" element={<Page area="not-found"><NotFoundPage /></Page>} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}
