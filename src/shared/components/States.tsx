import type { ReactNode } from 'react';
import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react';

/**
 * The academy's loading, error and empty states.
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

