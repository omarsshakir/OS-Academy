import { lazy, Suspense, type ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { AuthProvider } from '@/shared/auth/AuthProvider';
import { RequireSite } from '@/shared/auth/RequireSite';
import { AppShell } from '@/shared/layout/AppShell';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import { LoadingState } from '@/shared/components/States';
import { PLATFORMS } from '@/shared/platforms';
import { LEGACY_LEGAL_PATHS } from '@/shared/legal/registry';
import { ProgressSyncProvider } from '@/shared/progress/sync';
import HomePage from '@/app/pages/HomePage';
import { legacyRedirectRoutes } from './legacyRedirects';

/*
 * Route-level code splitting. The home page ships in the main bundle so the
 * first screen is fast; each site — and the account pages — is a separate
 * chunk loaded only when its route is visited.
 *
 * One OS Academy account holds every course the learner is enrolled in. It
 * signs in at /login (or a course's own /<site>/login, which returns there),
 * and a course's pages open only when the account holds that course — which
 * the server checks for every page, file and API call.
 */
const LoginPage = lazy(() => import('@/app/pages/LoginPage'));
const SiteLoginPage = lazy(() => import('@/app/pages/SiteLoginPage'));
const SignUpPage = lazy(() => import('@/app/pages/SignUpPage'));
const ForgotPasswordPage = lazy(() => import('@/app/pages/PasswordResetPages').then((m) => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('@/app/pages/PasswordResetPages').then((m) => ({ default: m.ResetPasswordPage })));
const VerifyEmailPage = lazy(() => import('@/app/pages/VerifyEmailPage'));
const LegalCenterPage = lazy(() => import('@/app/pages/legal/LegalCenterPage'));
const LegalDocumentPage = lazy(() => import('@/app/pages/legal/LegalDocumentPage'));
const CoursesPage = lazy(() => import('@/app/pages/CoursesPage'));
const CourseDetailPage = lazy(() => import('@/app/pages/CourseDetailPage'));
const HowItWorksPage = lazy(() => import('@/app/pages/AcademyPages').then((m) => ({ default: m.HowItWorksPage })));
const LearningPathsPage = lazy(() => import('@/app/pages/AcademyPages').then((m) => ({ default: m.LearningPathsPage })));
const AboutPage = lazy(() => import('@/app/pages/AcademyPages').then((m) => ({ default: m.AboutPage })));
const CheckoutPage = lazy(() => import('@/app/pages/CheckoutPages').then((m) => ({ default: m.CheckoutPage })));
const PurchasePage = lazy(() => import('@/app/pages/CheckoutPages').then((m) => ({ default: m.PurchasePage })));
const AdminPaymentsPage = lazy(() => import('@/app/pages/AdminPaymentsPage'));
const AdminDashboardPage = lazy(() => import('@/app/pages/admin/AdminDashboardPage'));
const AdminUsersPage = lazy(() => import('@/app/pages/admin/AdminUsersPage'));
const AdminUserPage = lazy(() => import('@/app/pages/admin/AdminUserPage'));
const AdminCoursesPage = lazy(() => import('@/app/pages/admin/AdminCoursesPage'));
const AdminCoursePage = lazy(() => import('@/app/pages/admin/AdminCoursePage'));
const AdminEnrollmentsPage = lazy(() => import('@/app/pages/admin/AdminEnrollmentsPage'));
const AdminAuditPage = lazy(() => import('@/app/pages/admin/AdminAuditPage'));
const LearningPage = lazy(() => import('@/app/pages/LearningPage'));
const ProfilePage = lazy(() => import('@/app/pages/ProfilePage'));
const SettingsPage = lazy(() => import('@/app/pages/SettingsPage'));
const NotFoundPage = lazy(() => import('@/app/pages/NotFoundPage'));
const ProgrammingApp = lazy(() => import('@/AIGoPath/ProgrammingApp'));
const TurkishApp = lazy(() => import('@/TurkishPath/TurkishApp'));
const KurdishApp = lazy(() => import('@/KurdishPath/KurdishApp'));
const EnglishApp = lazy(() => import('@/EnglishPath/EnglishApp'));

function Page({ children, area }: { children: ReactNode; area: string }) {
  const location = useLocation();
  return (
    <ErrorBoundary resetKey={location.pathname} area={area}>
      <Suspense fallback={<LoadingState label="Loading…" />}>{children}</Suspense>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProgressSyncProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route index element={<HomePage />} />

              <Route path="login" element={<Page area="login"><LoginPage /></Page>} />
              <Route path="signup" element={<Page area="signup"><SignUpPage /></Page>} />
              <Route path="learning" element={<Page area="learning"><LearningPage /></Page>} />
              <Route path="dashboard" element={<Navigate to="/learning" replace />} />
              <Route path="profile" element={<Page area="profile"><ProfilePage /></Page>} />
              <Route path="settings" element={<Page area="settings"><SettingsPage /></Page>} />

              <Route path="courses" element={<Page area="courses"><CoursesPage /></Page>} />
              <Route path="courses/:slug" element={<Page area="course"><CourseDetailPage /></Page>} />
              <Route path="how-it-works" element={<Page area="how-it-works"><HowItWorksPage /></Page>} />
              <Route path="learning-paths" element={<Page area="learning-paths"><LearningPathsPage /></Page>} />
              <Route path="about" element={<Page area="about"><AboutPage /></Page>} />
              <Route path="languages" element={<Navigate to="/courses?category=languages" replace />} />
              <Route path="checkout/:slug" element={<Page area="checkout"><CheckoutPage /></Page>} />
              <Route path="checkout/:slug/:purchaseId" element={<Page area="checkout"><PurchasePage /></Page>} />
              {/* My courses became My Learning (courses) and Profile (purchases). */}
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
              <Route path="admin/payments" element={<Page area="admin-payments"><AdminPaymentsPage /></Page>} />
              {/* The Legal Center. One document per policy, all of them under /legal;
                  the three paths it replaced redirect, because they are linked
                  from outside the application. */}
              <Route path="legal" element={<Page area="legal"><LegalCenterPage /></Page>} />
              <Route path="legal/:slug" element={<Page area="legal"><LegalDocumentPage /></Page>} />
              {LEGACY_LEGAL_PATHS.map(([from, to]) => (
                <Route key={from} path={from.slice(1)} element={<Navigate to={to} replace />} />
              ))}

              {/* Each course's account pages, reachable without a session: the same account, in the course's colours. */}
              {PLATFORMS.flatMap((platform) => [
                <Route
                  key={`${platform.id}-login`}
                  path={`${platform.id}/login`}
                  element={<Page area={`${platform.id}-login`}><SiteLoginPage site={platform.id} /></Page>}
                />,
                <Route
                  key={`${platform.id}-signup`}
                  path={`${platform.id}/signup`}
                  element={<Page area={`${platform.id}-signup`}><SignUpPage site={platform.id} /></Page>}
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


              {legacyRedirectRoutes()}

              <Route path="*" element={<Page area="not-found"><NotFoundPage /></Page>} />
            </Route>
          </Routes>
        </ProgressSyncProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
