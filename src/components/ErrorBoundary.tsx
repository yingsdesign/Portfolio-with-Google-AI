import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onResetWork?: () => void;
  onResetHome?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Portfolio view render error:', error, info);
  }

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="relative z-10 min-h-screen bg-[var(--paper)] text-[var(--ink)] flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-lg rounded-2xl border border-[var(--line)] bg-[var(--paper-2)] p-8 space-y-5">
          <p className="font-mono-label text-[13px] uppercase tracking-[0.12em] text-[var(--accent)]">
            View Recovery
          </p>
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)]">
            {this.props.fallbackTitle || 'Something interrupted loading this section.'}
          </h1>
          <p className="text-base text-[var(--muted)] leading-relaxed">
            You can return to the full case study archive or reload the studio showcase.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {this.props.onResetWork && (
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false });
                  this.props.onResetWork?.();
                }}
                className="rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] px-5 py-3 font-mono-label text-[13px] font-medium uppercase tracking-[0.08em] cursor-pointer transition-colors"
              >
                Explore All Work
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                if (this.props.onResetHome) {
                  this.props.onResetHome();
                } else {
                  window.location.assign('/');
                }
              }}
              className="rounded-full border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--paper)] text-[var(--ink)] px-5 py-3 font-mono-label text-[13px] uppercase tracking-[0.08em] cursor-pointer transition-colors"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }
}
