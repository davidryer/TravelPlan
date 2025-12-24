import React from 'react';

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
  error?: Error;
};

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Never silently fail — log for debugging.
    // eslint-disable-next-line no-console
    console.error('TravelPlan render error:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="tp-root">
        <div className="tp-shell">
          <header className="tp-topbar">
            <div className="tp-topbar__title">TravelPlan</div>
          </header>
          <main className="tp-main">
            <section className="tp-error">
              <div className="tp-error__title">Something went wrong.</div>
              <div className="tp-error__subtitle">
                The app hit an unexpected rendering error. Your data is not modified.
              </div>
              <div className="tp-error__actions">
                <button
                  className="tp-button"
                  type="button"
                  onClick={() => window.location.reload()}
                >
                  Reload
                </button>
              </div>
              {this.state.error ? (
                <pre className="tp-error__details">{String(this.state.error.stack ?? this.state.error.message)}</pre>
              ) : null}
            </section>
          </main>
        </div>
      </div>
    );
  }
}

