import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHUNK_RELOAD_STORAGE_KEY,
  isChunkLoadError,
  loadWithRetry,
  shouldAttemptChunkReload,
  type StorageLike,
} from './chunk-load-recovery';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

test('isChunkLoadError identifies Webpack and dynamic module failures accurately', () => {
  const webpackErr = new Error('Loading chunk _app-pages-browser_foo failed.');
  webpackErr.name = 'ChunkLoadError';
  assert.equal(isChunkLoadError(webpackErr), true);

  assert.equal(
    isChunkLoadError(new Error('Loading CSS chunk 42 failed.')),
    true
  );
  assert.equal(
    isChunkLoadError(
      new Error('Failed to fetch dynamically imported module: /_next/a.js')
    ),
    true
  );
  assert.equal(
    isChunkLoadError('ChunkLoadError: Loading chunk xyz failed'),
    true
  );

  assert.equal(isChunkLoadError(new TypeError('Cannot read properties')), false);
  assert.equal(isChunkLoadError(null), false);
  assert.equal(isChunkLoadError(undefined), false);
});

test('loadWithRetry retries transient ChunkLoadError and resolves when subsequent attempt succeeds', async () => {
  let calls = 0;
  const delays: number[] = [];

  const result = await loadWithRetry(
    async () => {
      calls += 1;
      if (calls < 3) {
        const err = new Error('Loading chunk scenario_three failed.');
        err.name = 'ChunkLoadError';
        throw err;
      }
      return 'factory-ok';
    },
    {
      retries: 2,
      baseDelayMs: 100,
      wait: async (ms) => {
        delays.push(ms);
      },
    }
  );

  assert.equal(result, 'factory-ok');
  assert.equal(calls, 3);
  assert.deepEqual(delays, [100, 200]);
});

test('loadWithRetry does not retry non-chunk runtime errors', async () => {
  let calls = 0;
  await assert.rejects(
    () =>
      loadWithRetry(
        async () => {
          calls += 1;
          throw new RangeError('Invalid scene descriptor');
        },
        {
          retries: 3,
          baseDelayMs: 50,
          wait: async () => {},
        }
      ),
    /Invalid scene descriptor/
  );
  assert.equal(calls, 1);
});

test('shouldAttemptChunkReload enforces single-shot cooldown and handles storage errors safely', () => {
  const storage = createMemoryStorage();

  assert.equal(shouldAttemptChunkReload(storage, 100_000, 30_000), true);
  assert.equal(storage.getItem(CHUNK_RELOAD_STORAGE_KEY), '100000');

  // Within cooldown window -> block reload to prevent infinite loops
  assert.equal(shouldAttemptChunkReload(storage, 110_000, 30_000), false);

  // After cooldown window -> allow reload again
  assert.equal(shouldAttemptChunkReload(storage, 131_000, 30_000), true);

  // Null or throwing storage never crashes and fails closed
  assert.equal(shouldAttemptChunkReload(null, 200_000, 30_000), false);
  const throwingStorage: StorageLike = {
    getItem: () => {
      throw new Error('SecurityError');
    },
    setItem: () => {
      throw new Error('SecurityError');
    },
  };
  assert.equal(shouldAttemptChunkReload(throwingStorage, 200_000, 30_000), false);
});
