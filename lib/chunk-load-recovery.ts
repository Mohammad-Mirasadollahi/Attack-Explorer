export const CHUNK_RELOAD_STORAGE_KEY = 'ae:chunk-reload-ts';
export const DEFAULT_CHUNK_RELOAD_COOLDOWN_MS = 30_000;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/**
 * Returns true when an error represents a stale or failed Webpack / Next.js
 * dynamic chunk or CSS chunk load.
 */
export function isChunkLoadError(error: unknown): boolean {
  if (!error) return false;
  if (typeof error === 'string') {
    return matchesChunkErrorPattern(error);
  }
  if (typeof error === 'object') {
    const candidate = error as {
      name?: unknown;
      message?: unknown;
      type?: unknown;
    };
    if (
      typeof candidate.name === 'string' &&
      candidate.name === 'ChunkLoadError'
    ) {
      return true;
    }
    if (
      typeof candidate.message === 'string' &&
      matchesChunkErrorPattern(candidate.message)
    ) {
      return true;
    }
  }
  return false;
}

function matchesChunkErrorPattern(text: string): boolean {
  return (
    /ChunkLoadError/i.test(text) ||
    /Loading (?:CSS )?chunk [^\s]+ failed/i.test(text) ||
    /Failed to fetch dynamically imported module/i.test(text) ||
    /Importing a module script failed/i.test(text)
  );
}

/**
 * Retries a dynamic module loader when it fails with a transient ChunkLoadError.
 * Non-chunk errors fail immediately so real code exceptions are not masked.
 */
export async function loadWithRetry<T>(
  loader: () => Promise<T>,
  options: {
    retries?: number;
    baseDelayMs?: number;
    wait?: (ms: number) => Promise<void>;
  } = {}
): Promise<T> {
  const retries = Math.max(0, options.retries ?? 2);
  const baseDelayMs = Math.max(0, options.baseDelayMs ?? 350);
  const wait =
    options.wait ??
    ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));

  let attempt = 0;
  while (true) {
    try {
      return await loader();
    } catch (error) {
      if (!isChunkLoadError(error) || attempt >= retries) {
        throw error;
      }
      attempt += 1;
      const delayMs = baseDelayMs * attempt;
      if (delayMs > 0) {
        await wait(delayMs);
      }
    }
  }
}

/**
 * Guards automatic page reloads on stale chunk hashes so the app recovers once
 * without ever entering an infinite reload loop.
 */
export function shouldAttemptChunkReload(
  storage: StorageLike | null | undefined,
  nowMs: number,
  cooldownMs: number = DEFAULT_CHUNK_RELOAD_COOLDOWN_MS
): boolean {
  if (!storage) return false;
  try {
    const raw = storage.getItem(CHUNK_RELOAD_STORAGE_KEY);
    if (raw) {
      const lastTs = Number(raw);
      if (Number.isFinite(lastTs) && nowMs - lastTs < cooldownMs) {
        return false;
      }
    }
    storage.setItem(CHUNK_RELOAD_STORAGE_KEY, String(nowMs));
    return true;
  } catch {
    return false;
  }
}
