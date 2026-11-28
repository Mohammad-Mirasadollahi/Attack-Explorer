'use client';

import { useEffect } from 'react';
import {
  isChunkLoadError,
  shouldAttemptChunkReload,
} from '@/lib/chunk-load-recovery';

/**
 * Listens for stale Webpack / Next.js dynamic chunk errors (for example after
 * a rebuild or deployment swap while a tab is open) and performs at most one
 * guarded page reload within a 30s cooldown window to load fresh asset hashes.
 */
export function ChunkRecoveryGuard() {
  useEffect(() => {
    const attemptRecovery = () => {
      if (typeof window === 'undefined') return false;
      const canReload = shouldAttemptChunkReload(
        window.sessionStorage,
        Date.now()
      );
      if (canReload) {
        window.location.reload();
        return true;
      }
      return false;
    };

    const onError = (event: ErrorEvent) => {
      if (isChunkLoadError(event.error ?? event.message)) {
        attemptRecovery();
      }
    };

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (isChunkLoadError(event.reason)) {
        if (attemptRecovery()) {
          event.preventDefault();
        }
      }
    };

    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onUnhandledRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onUnhandledRejection);
    };
  }, []);

  return null;
}
