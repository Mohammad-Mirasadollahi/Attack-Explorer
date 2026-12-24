import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildMemoryScene } from './memory-diff-scene';
import { buildOverviewScene } from './overview-scene';
import { buildStep1Scene } from './step-1-scene';
import { buildStep2Scene } from './step-2-scene';
import { buildStep3Scene } from './step-3-scene';
import { buildStep4Scene } from './step-4-scene';

const SCENES: Record<string, (materials: AnimeMaterialLibrary) => BespokeSection3DScene> = {
  'dnstun-card-round-trip': buildOverviewScene,
  'dnstun-coding-press': buildStep1Scene,
  'dnstun-register-bypassed': buildStep2Scene,
  'dnstun-belt-and-frame': buildStep3Scene,
  'dnstun-address-refused': buildStep4Scene,
  'dnstun-key-on-card': buildMemoryScene,
};

export function buildSectionScene(sceneKind: string, materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const build = SCENES[sceneKind];
  if (!build) throw new Error(`dns-tunneling-exfil has no 3D scene "${sceneKind}"`);
  return build(materials);
}
