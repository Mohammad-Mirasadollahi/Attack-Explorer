import fs from 'node:fs';
import path from 'node:path';
import type { AttackLibraryItem } from './attack-library-service';
import type { PreparedScenarioFile } from './load-prepared-scenario';
import { registerScenarioMedia } from './scenario-media';

/**
 * Prepared scenario data for pages that are rendered at build time.
 * The page code then holds no scenario text, so the Worker does not grow with the catalog.
 */
const read = <T>(name: string): T | null => {
  const file = path.join(process.cwd(), 'public/scenario-data', name);
  return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, 'utf8')) as T) : null;
};

export function readPreparedScenario(scenarioId: string): PreparedScenarioFile | null {
  if (!/^[a-z0-9-]+$/.test(scenarioId)) return null;
  const file = read<PreparedScenarioFile>(`${scenarioId}.json`);
  if (file) registerScenarioMedia(scenarioId, file.media);
  return file;
}

export function readLibraryItems(): AttackLibraryItem[] {
  return read<{ items: AttackLibraryItem[] }>('_library.json')?.items ?? [];
}
