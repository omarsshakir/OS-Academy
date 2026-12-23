import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Inbox, RefreshCw, ServerOff } from 'lucide-react';

/**
 * The academy's loading, error, empty and offline states.
 * Content-shaped and quiet — never a blank screen, never a raw error.
 */

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="os-state" role="status" aria-live="polite">
      <span className="os-spinner" aria-hidden />
      <p className="os-state__text">{label}</p>
    </div>
  );
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  action,
}: {
  title?: string;
  message?: ReactNode;
  onRetry?: () => void;
  action?: ReactNode;
}) {
  return (
    <div className="os-state os-state--error" role="alert">
      <span className="os-state__icon" aria-hidden>
        <AlertTriangle size={26} />
      </span>
      <h1 className="os-state__title">{title}</h1>
      {message && <div className="os-state__text">{message}</div>}
      {(onRetry || action) && (
        <div className="os-state__actions">
          {onRetry && (
            <button type="button" className="os-btn os-btn--primary" onClick={onRetry}>
              <RefreshCw size={16} aria-hidden />
              Try again
            </button>
          )}
          {action}
        </div>
      )}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  message,
  action,
  headingLevel = 2,
}: {
  icon?: ReactNode;
  title: string;
  message?: ReactNode;
  action?: ReactNode;
  headingLevel?: 1 | 2 | 3;
}) {
  const Heading = `h${headingLevel}` as 'h1' | 'h2' | 'h3';
  return (
    <div className="os-state">
      <span className="os-state__icon" aria-hidden>
        {icon ?? <Inbox size={26} />}
      </span>
      <Heading className="os-state__title">{title}</Heading>
      {message && <div className="os-state__text">{message}</div>}
      {action && <div className="os-state__actions">{action}</div>}
    </div>
  );
}

/**
 * Shown when a page needs the backend and it does not answer. Every symptom
 * of a stopped server otherwise reads as a broken lesson or examination.
 */
export function ServerOfflineState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="os-state os-state--error" role="alert">
      <span className="os-state__icon" aria-hidden>
        <ServerOff size={26} />
      </span>
      {import.meta.env.DEV ? (
        <>
          <h1 className="os-state__title">The OS Academy server is not running</h1>
          <div className="os-state__text">
            <p>
              The examinations and the full courses need the backend. Start it with{' '}
              <code>start-os-academy.bat</code> (or <code>npm run dev</code>), then try again.
            </p>
          </div>
        </>
      ) : (
        <>
          <h1 className="os-state__title">OS Academy is temporarily unavailable</h1>
          <div className="os-state__text">
            <p>We could not reach our servers. Your progress is safe — please try again in a moment.</p>
          </div>
        </>
      )}
      <div className="os-state__actions">
        {onRetry && (
          <button type="button" className="os-btn os-btn--primary" onClick={() => onRetry()}>
            <RefreshCw size={16} aria-hidden />
            Try again
          </button>
        )}
        <Link to="/" className="os-btn os-btn--outline">Home</Link>
      </div>
    </div>
  );
}
