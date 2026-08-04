import { Component, ErrorInfo, ReactNode } from 'react';
import { Heart, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Captured UI Error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-rose-50 flex items-center justify-center p-4 text-center text-rose-950 font-sans">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-rose-200 max-w-sm">
            <Heart className="w-12 h-12 text-rose-500 mx-auto mb-3 fill-rose-100" />
            <h2 className="text-lg font-bold font-serif mb-2">Oops! Something got cozy-tangled</h2>
            <p className="text-xs text-rose-700 mb-4">
              Don't worry! Click below to refresh your cozy Little Universe.
            </p>
            <button
              onClick={this.handleReset}
              className="px-4 py-2 bg-rose-500 text-white rounded-xl text-xs font-bold shadow-md hover:bg-rose-600 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
