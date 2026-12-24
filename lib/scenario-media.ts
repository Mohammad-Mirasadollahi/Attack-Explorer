import type { TechnicalBoardDescriptor } from '@/modules/scenarios/process-hollowing/excalidraw';
import type { ScenarioAttributionProfile } from './attack-sources-and-legal';
import type { Section3DDescriptor, Section3DKey } from './section-3d-registry';
import type { ThreatIntelContextData } from './threat-intel-service';

/**
 * Section descriptors, whiteboards, clip list and references of one scenario, as plain data.
 * The browser holds only the scenarios it has opened: the workbench registers them from the prepared
 * JSON file and a scenario page from its own props. Server code and tests import
 * '@/modules/scenarios/all-media.generated', which registers every scenario.
 */
export interface ScenarioMedia {
  sections: Partial<Record<Section3DKey, Section3DDescriptor>>;
  boards: Partial<Record<Section3DKey, TechnicalBoardDescriptor>>;
  clips: Section3DKey[];
  /** Present when the scenario package has a references.ts. */
  attribution?: ScenarioAttributionProfile;
  intel?: ThreatIntelContextData;
}

const store = new Map<string, ScenarioMedia>();

export function registerScenarioMedia(scenarioId: string, media: ScenarioMedia): void {
  store.set(scenarioId, media);
}

export function scenarioMedia(scenarioId: string): ScenarioMedia | undefined {
  return store.get(scenarioId);
}
