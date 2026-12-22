import React, { ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  private handlePopState = () => {
    if (this.state.hasError) {
      this.setState({ hasError: false, error: null });
    }
  };

  public componentDidMount() {
    window.addEventListener('popstate', this.handlePopState);
  }

  public componentWillUnmount() {
    window.removeEventListener('popstate', this.handlePopState);
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAFAF7] p-4">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] p-8 text-center">
            <h2 className="text-2xl font-serif font-bold text-[#D63E3E] mb-4">Something went wrong</h2>
            <p className="text-[#5A5A65] mb-6">We encountered an unexpected error. Please try refreshing the page.</p>
            <div className="flex items-center justify-center gap-3">
              <button
                className="px-6 py-2 bg-[#1A1A1F] text-white rounded-xl font-medium hover:bg-black transition-colors"
                onClick={() => window.location.reload()}
              >
                Refresh Page
              </button>
              <button
                className="px-6 py-2 bg-gray-100 text-gray-800 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.href = '/dashboard';
                }}
              >
                Go to Dashboard
              </button>
            </div>
            {this.state.error && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg text-left overflow-auto text-xs text-gray-500 font-mono">
                {this.state.error.message}
              </div>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
