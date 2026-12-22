import { lazy, Suspense, type ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { AuthProvider } from '@/shared/auth/AuthProvider';
import { RequireSite } from '@/shared/auth/RequireSite';
import { AppShell } from '@/shared/layout/AppShell';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import { LoadingState } from '@/shared/components/States';
import { PLATFORMS } from '@/shared/platforms';
import { SHOWCASE } from '@/shared/showcase';
import { ProgressSyncProvider } from '@/shared/progress/sync';
import HomePage from '@/app/pages/HomePage';
import { legacyRedirectRoutes } from './legacyRedirects';

/*
 * Route-level code splitting. The home page ships in the main bundle so the
 * first screen is fast; each site — and the account pages — is a separate
 * chunk loaded only when its route is visited.
 *
 * One OS Academy account holds every course it has been given. It signs in at
 * /login (or a course's own /<site>/login, which returns there), and a
 * course's pages open only when the account holds that course — which the
 * server checks for every page, file and API call. Accounts are made by the
 * administrator; there is no sign-up page.
 *
 * The GitHub Pages showcase (src/shared/showcase.ts) keeps only the public
 * pages; every route that needs an account shows StudentAreaPage instead.
 * Each lazy() below is marked pure so that a page no route uses is dropped
 * from the build, with its chunk: the showcase ships no course application.
 */
const LoginPage = /*#__PURE__*/ lazy(() => import('@/app/pages/LoginPage'));
const SiteLoginPage = /*#__PURE__*/ lazy(() => import('@/app/pages/SiteLoginPage'));
const ForgotPasswordPage = /*#__PURE__*/ lazy(() => import('@/app/pages/PasswordResetPages').then((m) => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = /*#__PURE__*/ lazy(() => import('@/app/pages/PasswordResetPages').then((m) => ({ default: m.ResetPasswordPage })));
const VerifyEmailPage = /*#__PURE__*/ lazy(() => import('@/app/pages/VerifyEmailPage'));
const CoursesPage = /*#__PURE__*/ lazy(() => import('@/app/pages/CoursesPage'));
const CourseDetailPage = /*#__PURE__*/ lazy(() => import('@/app/pages/CourseDetailPage'));
const HowItWorksPage = /*#__PURE__*/ lazy(() => import('@/app/pages/AcademyPages').then((m) => ({ default: m.HowItWorksPage })));
const LearningPathsPage = /*#__PURE__*/ lazy(() => import('@/app/pages/AcademyPages').then((m) => ({ default: m.LearningPathsPage })));
const AboutPage = /*#__PURE__*/ lazy(() => import('@/app/pages/AcademyPages').then((m) => ({ default: m.AboutPage })));
const AdminDashboardPage = /*#__PURE__*/ lazy(() => import('@/app/pages/admin/AdminDashboardPage'));
const AdminUsersPage = /*#__PURE__*/ lazy(() => import('@/app/pages/admin/AdminUsersPage'));
const AdminUserPage = /*#__PURE__*/ lazy(() => import('@/app/pages/admin/AdminUserPage'));
const AdminCoursesPage = /*#__PURE__*/ lazy(() => import('@/app/pages/admin/AdminCoursesPage'));
const AdminCoursePage = /*#__PURE__*/ lazy(() => import('@/app/pages/admin/AdminCoursePage'));
const AdminEnrollmentsPage = /*#__PURE__*/ lazy(() => import('@/app/pages/admin/AdminEnrollmentsPage'));
const AdminAuditPage = /*#__PURE__*/ lazy(() => import('@/app/pages/admin/AdminAuditPage'));
const LearningPage = /*#__PURE__*/ lazy(() => import('@/app/pages/LearningPage'));
const ProfilePage = /*#__PURE__*/ lazy(() => import('@/app/pages/ProfilePage'));
const SettingsPage = /*#__PURE__*/ lazy(() => import('@/app/pages/SettingsPage'));
const NotFoundPage = /*#__PURE__*/ lazy(() => import('@/app/pages/NotFoundPage'));
const StudentAreaPage = /*#__PURE__*/ lazy(() => import('@/app/pages/StudentAreaPage'));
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
 * The showcase's answer to every route that needs an account: signing in
 * (academy-wide and each course's), My Learning, the account pages, the
 * administration console and every course's own pages.
 */
function studentAreaRoutes() {
  const paths = [
    'login', 'learning', 'dashboard', 'profile', 'settings', 'my-courses', 'security', 'admin/*',
    ...PLATFORMS.map((platform) => `${platform.id}/*`),
  ];
  return paths.map((path) => (
    <Route key={path} path={path} element={<Page area="student-area"><StudentAreaPage /></Page>} />
  ));
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProgressSyncProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route index element={<HomePage />} />

              <Route path="courses" element={<Page area="courses"><CoursesPage /></Page>} />
              <Route path="courses/:slug" element={<Page area="course"><CourseDetailPage /></Page>} />
              <Route path="how-it-works" element={<Page area="how-it-works"><HowItWorksPage /></Page>} />
              <Route path="learning-paths" element={<Page area="learning-paths"><LearningPathsPage /></Page>} />
              <Route path="about" element={<Page area="about"><AboutPage /></Page>} />
              <Route path="languages" element={<Navigate to="/courses?category=languages" replace />} />

              {SHOWCASE ? studentAreaRoutes() : (
                <>
                  <Route path="login" element={<Page area="login"><LoginPage /></Page>} />
                  <Route path="learning" element={<Page area="learning"><LearningPage /></Page>} />
                  <Route path="dashboard" element={<Navigate to="/learning" replace />} />
                  <Route path="profile" element={<Page area="profile"><ProfilePage /></Page>} />
                  <Route path="settings" element={<Page area="settings"><SettingsPage /></Page>} />
                  <Route path="my-courses" element={<Navigate to="/learning" replace />} />
                  <Route path="security" element={<Navigate to="/settings#security" replace />} />

                  {/* Administration. The server refuses these pages to anyone but an administrator. */}
                  <Route path="admin" element={<Page area="admin"><AdminDashboardPage /></Page>} />
                  <Route path="admin/users" element={<Page area="admin-users"><AdminUsersPage /></Page>} />
                  <Route path="admin/users/:id" element={<Page area="admin-user"><AdminUserPage /></Page>} />
                  <Route path="admin/courses" element={<Page area="admin-courses"><AdminCoursesPage /></Page>} />
                  <Route path="admin/courses/:slug" element={<Page area="admin-course"><AdminCoursePage /></Page>} />
                  <Route path="admin/enrollments" element={<Page area="admin-enrollments"><AdminEnrollmentsPage /></Page>} />
                  <Route path="admin/audit" element={<Page area="admin-audit"><AdminAuditPage /></Page>} />

                  {/* Each course's account pages, reachable without a session: the same account, in the course's colours. */}
                  {PLATFORMS.flatMap((platform) => [
                    <Route
                      key={`${platform.id}-login`}
                      path={`${platform.id}/login`}
                      element={<Page area={`${platform.id}-login`}><SiteLoginPage site={platform.id} /></Page>}
                    />,
                    <Route
                      key={`${platform.id}-forgot`}
                      path={`${platform.id}/forgot-password`}
                      element={<Page area={`${platform.id}-forgot`}><ForgotPasswordPage site={platform.id} /></Page>}
                    />,
                    <Route
                      key={`${platform.id}-reset`}
                      path={`${platform.id}/reset-password`}
                      element={<Page area={`${platform.id}-reset`}><ResetPasswordPage site={platform.id} /></Page>}
                    />,
                    <Route
                      key={`${platform.id}-verify`}
                      path={`${platform.id}/verify-email`}
                      element={<Page area={`${platform.id}-verify`}><VerifyEmailPage site={platform.id} /></Page>}
                    />,
                  ])}

                  <Route
                    path="programming/*"
                    element={<RequireSite site="programming"><Page area="programming"><ProgrammingApp /></Page></RequireSite>}
                  />
                  <Route
                    path="turkish/*"
                    element={<RequireSite site="turkish"><Page area="turkish"><TurkishApp /></Page></RequireSite>}
                  />
                  <Route
                    path="kurdish/*"
                    element={<RequireSite site="kurdish"><Page area="kurdish"><KurdishApp /></Page></RequireSite>}
                  />
                  <Route
                    path="english/*"
                    element={<RequireSite site="english"><Page area="english"><EnglishApp /></Page></RequireSite>}
                  />
                </>
              )}

              {legacyRedirectRoutes()}

              <Route path="*" element={<Page area="not-found"><NotFoundPage /></Page>} />
            </Route>
          </Routes>
        </ProgressSyncProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
