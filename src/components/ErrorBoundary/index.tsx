import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    this.setState({ error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex flex-col items-center justify-center min-h-dvh p-5 bg-white dark:bg-gray-800 font-sans">
          <div className="w-full max-w-2xl p-10 rounded-lg shadow-lg text-center bg-white dark:bg-gray-700">
            {/* Title */}
            <h1 className="text-2xl font-bold text-danger mb-5">
              Something went wrong
            </h1>

            {/* Message */}
            <p className="text-gray-text text-base leading-relaxed mb-8">
              We're sorry, but something unexpected happened. Please try refreshing the page.
            </p>

            {/* Buttons */}
            <div className="flex justify-center gap-3">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-primary text-white rounded-md font-medium text-base cursor-pointer hover:bg-primary-dark transition-colors"
              >
                Refresh Page
              </button>
              <button
                onClick={() =>
                  this.setState({ hasError: false, error: undefined, errorInfo: undefined })
                }
                className="px-6 py-3 bg-gray-600 text-white rounded-md font-medium text-base cursor-pointer hover:bg-gray-700 transition-colors"
              >
                Try Again
              </button>
            </div>

            {/* Dev Mode Details */}
            {process.env.NODE_ENV === "development" && this.state.error && (
              <details className="mt-6 text-left bg-gray-bg p-4 rounded border border-gray-300 dark:border-gray-600">
                <summary className="cursor-pointer font-bold text-sm">
                  Error Details (Development Mode)
                </summary>
                <pre className="mt-3 text-xs text-danger overflow-auto whitespace-pre-wrap max-h-64 font-mono">
                  {this.state.error.toString()}
                  {"\n"}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;