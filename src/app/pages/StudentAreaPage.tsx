import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { EmptyState } from '@/shared/components/States';
import { useDocumentTitle } from '@/shared/utilities/hooks';

/**
 * What the GitHub Pages showcase shows wherever the real site would need an
 * account: signing in, a course's lessons, My Learning, the administration
 * console. Those run on the academy's own server, which GitHub Pages cannot
 * host, so this says so plainly instead of drawing a page that cannot work.
 */
export default function StudentAreaPage() {
  useDocumentTitle('Student area');
  return (
    <main id="os-main" className="os-page" tabIndex={-1}>
      <EmptyState
        headingLevel={1}
        icon={<GraduationCap size={26} />}
        title="The student area isn't part of this site"
        message="This is OS Academy's public showcase. Signing in, lessons, examinations and progress run on the academy's own server, where the academy administrator provides each student's account and assigns their courses."
        action={(
          <>
            <Link to="/courses" className="os-btn os-btn--primary">Browse the courses</Link>
            <Link to="/" className="os-btn os-btn--outline">Go to OS Academy</Link>
          </>
        )}
      />
    </main>
  );
}
