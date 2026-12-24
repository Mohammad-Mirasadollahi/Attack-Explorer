import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildTwoLocksScene } from './memory-diff-scene';
import { buildWholeWayScene } from './overview-scene';
import { buildDirectorySearchScene } from './step-1-scene';
import { buildServiceDeskScene } from './step-2-scene';
import { buildKeyTrialScene } from './step-3-scene';
import { buildRealDoorScene } from './step-4-scene';

const SCENES: Record<string, (materials: AnimeMaterialLibrary) => BespokeSection3DScene> = {
  'kerberoasting-whole-way': buildWholeWayScene,
  'kerberoasting-card-drawer': buildDirectorySearchScene,
  'kerberoasting-service-desk': buildServiceDeskScene,
  'kerberoasting-key-trial': buildKeyTrialScene,
  'kerberoasting-real-door': buildRealDoorScene,
  'kerberoasting-two-locks': buildTwoLocksScene,
};

export function buildSectionScene(sceneKind: string, materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const build = SCENES[sceneKind];
  if (!build) throw new Error(`Unknown Kerberoasting scene: ${sceneKind}`);
  return build(materials);
}
