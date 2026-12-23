import { Link, useLocation } from 'react-router-dom';
import { ExternalLink, GraduationCap } from 'lucide-react';
import { EmptyState } from '@/shared/components/States';
import { fullPlatformUrl } from '@/shared/showcase';
import { useDocumentTitle } from '@/shared/utilities/hooks';

/**
 * What the GitHub Pages showcase shows wherever the real site would open the
 * platform itself: a course's lessons, its examinations, My Learning and
 * Settings. Those need the OS Academy server (it draws, times and grades the
 * examinations), which GitHub Pages cannot host, so this says so plainly and
 * links to the same page on the full platform when there is a public one
 * (VITE_APP_URL) — instead of drawing a page that cannot work.
 */
export default function FullPlatformPage() {
  useDocumentTitle('Full platform');
  const { pathname, search } = useLocation();
  const target = fullPlatformUrl(`${pathname}${search}`);
  return (
    <main id="os-main" className="os-page" tabIndex={-1}>
      <EmptyState
        headingLevel={1}
        icon={<GraduationCap size={26} />}
        title="This page runs on the full platform"
        message={target
          ? 'This is the OS Academy showcase. Lessons and examinations are open to everyone, with no sign-in, on the full OS Academy platform.'
          : 'This is the OS Academy showcase. Lessons and examinations run on the OS Academy server, which this site cannot host, and the full platform is not published at a public address yet.'}
        action={(
          <>
            {target && (
              <a href={target} className="os-btn os-btn--primary">
                <ExternalLink size={16} aria-hidden /> Open it on the full platform
              </a>
            )}
            <Link to="/courses" className={target ? 'os-btn os-btn--outline' : 'os-btn os-btn--primary'}>Browse the courses</Link>
            <Link to="/" className="os-btn os-btn--outline">Go to OS Academy</Link>
          </>
        )}
      />
    </main>
  );
}
