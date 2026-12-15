import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class FirebaseErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let friendly = 'An unexpected error occurred while syncing your progress.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; operationType?: string };
      if (parsed?.error) {
        if (parsed.error.includes('Quota exceeded')) {
          friendly =
            'Daily Firestore free-tier quota was reached. Quota resets at midnight Pacific time; your local progress remains safe on this device.';
        } else {
          friendly = `Cloud sync could not complete (${parsed.operationType ?? 'operation'}): ${parsed.error}`;
        }
      }
    } catch {
      if (error.message) friendly = error.message;
    }
    return { hasError: true, message: friendly };
  }

  componentDidCatch(error: Error): void {
    console.error('Application ErrorBoundary caught:', error);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-[#B91C1C]" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold text-[#0F172A]">
                Something went wrong
              </h1>
              <p className="text-xs text-[#475569]">1Step2Home Recovery</p>
            </div>
          </div>

          <p className="text-sm text-[#334155] leading-relaxed">{this.state.message}</p>

          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false, message: '' });
              window.location.reload();
            }}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] transition-colors"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Reload 1Step2Home</span>
          </button>
        </div>
      </div>
    );
  }
}
