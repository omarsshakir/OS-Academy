import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorState } from './States';

/**
 * Keeps a failure in one platform from taking the whole academy down.
 *
 * The most common cause in practice is a lazily-loaded platform bundle that
 * fails to download: an interrupted connection, a deploy that replaced the
 * hashed files, or a private bundle refused because the session expired.
 */
interface Props {
  children: ReactNode;
  /** Changing this value clears the error, e.g. on navigation. */
  resetKey?: string;
  area?: string;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[OS Academy] ${this.props.area ?? 'page'} failed to render`, error, info.componentStack);
  }

  componentDidUpdate(previous: Props) {
    if (this.state.error && previous.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const chunkFailure = /dynamically imported module|Failed to fetch|Loading chunk|Importing a module script failed/i
      .test(error.message);

    return (
      <ErrorState
        title={chunkFailure ? 'This part of OS Academy could not be loaded' : 'Something went wrong on this page'}
        message={chunkFailure
          ? 'The download was interrupted, the app was updated, or your session ended. Reloading usually fixes it.'
          : 'The rest of OS Academy still works. Reload to try this page again.'}
        onRetry={() => window.location.reload()}
      />
    );
  }
}
