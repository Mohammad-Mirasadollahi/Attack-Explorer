'use client';

import React from 'react';
import { AlertTriangle, RefreshCw, RotateCcw } from 'lucide-react';
import { isChunkLoadError } from '@/lib/chunk-load-recovery';

interface ChunkSafeErrorBoundaryProps {
  label: string;
  children: React.ReactNode;
  minHeightClass?: string;
}

interface ChunkSafeErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
  retryKey: number;
}

/**
 * Local error boundary for lazily-loaded heavy surfaces (Three.js 3D stages
 * and Excalidraw whiteboards) so a transient dynamic chunk failure stays
 * isolated and offers one-click retry or page refresh instead of crashing
 * the entire workbench.
 */
export class ChunkSafeErrorBoundary extends React.Component<
  ChunkSafeErrorBoundaryProps,
  ChunkSafeErrorBoundaryState
> {
  constructor(props: ChunkSafeErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      isChunkError: false,
      retryKey: 0,
    };
  }

  static getDerivedStateFromError(
    error: unknown
  ): Partial<ChunkSafeErrorBoundaryState> {
    return {
      hasError: true,
      isChunkError: isChunkLoadError(error),
    };
  }

  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(
        `[ChunkSafeErrorBoundary] Recovered from error in ${this.props.label}:`,
        error
      );
    }
  }

  private handleRetry = () => {
    this.setState((prev) => ({
      hasError: false,
      isChunkError: false,
      retryKey: prev.retryKey + 1,
    }));
  };

  private handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          className={`w-full ${
            this.props.minHeightClass ?? 'min-h-[360px]'
          } rounded-xl border-2 border-slate-800/80 dark:border-slate-700 bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 text-center`}
          role="alert"
        >
          <div className="max-w-md space-y-3 rounded-xl border border-amber-400/50 bg-slate-900/95 p-5 shadow-lg">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-amber-400">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{this.props.label}</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {this.state.isChunkError
                ? 'A lazy-loaded asset bundle was updated or temporarily unavailable. Retry loading this module or refresh the page.'
                : 'This interactive surface encountered a temporary rendering issue.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={this.handleRetry}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 px-3.5 py-2 font-mono text-xs font-extrabold text-slate-950 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry Module</span>
              </button>
              {this.state.isChunkError && (
                <button
                  type="button"
                  onClick={this.handleReload}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-800 hover:bg-slate-700 px-3.5 py-2 font-mono text-xs font-bold text-slate-100 transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reload Page</span>
                </button>
              )}
            </div>
          </div>
        </div>
      );
    }

    return (
      <React.Fragment key={this.state.retryKey}>
        {this.props.children}
      </React.Fragment>
    );
  }
}
