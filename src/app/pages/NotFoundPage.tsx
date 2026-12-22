import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { EmptyState } from '@/shared/components/States';
import { SHOWCASE } from '@/shared/showcase';
import { useDocumentTitle } from '@/shared/utilities/hooks';

export default function NotFoundPage() {
  useDocumentTitle('Page not found');
  return (
    <main id="os-main" className="os-page" tabIndex={-1}>
      <EmptyState
        headingLevel={1}
        icon={<Compass size={26} />}
        title="Page not found"
        message="The page you were looking for does not exist or has moved. Pick up where you left off instead."
        action={(
          <>
            <Link to="/" className="os-btn os-btn--primary">Go to OS Academy</Link>
            {SHOWCASE
              ? <Link to="/courses" className="os-btn os-btn--outline">Browse the courses</Link>
              : <Link to="/learning" className="os-btn os-btn--outline">My learning</Link>}
          </>
        )}
      />
    </main>
  );
}
