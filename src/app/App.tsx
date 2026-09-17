import { lazy, Suspense, type ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { AuthProvider } from '@/shared/auth/AuthProvider';
import { RequireSite } from '@/shared/auth/RequireSite';
import { AppShell } from '@/shared/layout/AppShell';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import { LoadingState } from '@/shared/components/States';
import { PLATFORMS } from '@/shared/platforms';
import { ProgressSyncProvider } from '@/shared/progress/sync';
import HomePage from '@/app/pages/HomePage';
import { legacyRedirectRoutes } from './legacyRedirects';

/*
 * Route-level code splitting. The home page ships in the main bundle so the
 * first screen is fast; each site — and the account pages — is a separate
 * chunk loaded only when its route is visited.
 *
 * AIGoPath, TurkishPath and KurdishPath each have their own accounts: every
 * site has its own sign-in page (/<site>/login), and its pages open only with
 * that site's session.
 */
const LoginPage = lazy(() => import('@/app/pages/LoginPage'));
const SiteLoginPage = lazy(() => import('@/app/pages/SiteLoginPage'));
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
              <Route path="learning" element={<Page area="learning"><LearningPage /></Page>} />
              <Route path="dashboard" element={<Navigate to="/learning" replace />} />
              <Route path="profile" element={<Page area="profile"><ProfilePage /></Page>} />
              <Route path="settings" element={<Page area="settings"><SettingsPage /></Page>} />

              {/* Each site's own sign-in page, reachable without a session. */}
              {PLATFORMS.map((platform) => (
                <Route
                  key={`${platform.id}-login`}
                  path={`${platform.id}/login`}
                  element={<Page area={`${platform.id}-login`}><SiteLoginPage site={platform.id} /></Page>}
                />
              ))}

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

              {/* The single-account admin console now manages AIGoPath's accounts. */}
              <Route path="admin" element={<Navigate to="/programming/accounts" replace />} />

              {legacyRedirectRoutes()}

              <Route path="*" element={<Page area="not-found"><NotFoundPage /></Page>} />
            </Route>
          </Routes>
        </ProgressSyncProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
