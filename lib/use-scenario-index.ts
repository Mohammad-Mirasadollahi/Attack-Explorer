'use client';

import { useEffect, useState } from 'react';
import type { AttackLibraryItem } from './attack-library-service';
import { SCENARIO_DATA_REVISION } from './scenario-catalog';

const cache = new Map<string, unknown>();

/** Loads one shared index file the first time it is wanted; null until then. */
function useIndexFile<T>(name: string, wanted: boolean): T | null {
  const [value, setValue] = useState<T | null>((cache.get(name) as T) ?? null);
  useEffect(() => {
    if (!wanted || value) return;
    let active = true;
    fetch(`/scenario-data/${name}?v=${SCENARIO_DATA_REVISION}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${name}: ${r.status}`))))
      .then((data: T) => {
        cache.set(name, data);
        if (active) setValue(data);
      })
      // The catalog fields still match without the index, so a failed load only narrows the search.
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [name, wanted, value]);
  return value;
}

/** Overview, step titles and log sources of every scenario, for the library dialog. */
export const useLibraryItems = (wanted: boolean) =>
  useIndexFile<{ items: AttackLibraryItem[] }>('_library.json', wanted)?.items ?? null;

/** Searchable text of every scenario, by id. */
export const useScenarioSearchText = (wanted: boolean) =>
  useIndexFile<Record<string, string>>('_search.json', wanted);
