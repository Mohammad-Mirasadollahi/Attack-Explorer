import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildMemoryScene } from './memory-diff-scene';
import { buildOverviewScene } from './overview-scene';
import { buildStep1Scene } from './step-1-scene';
import { buildStep2Scene } from './step-2-scene';
import { buildStep3Scene } from './step-3-scene';
import { buildStep4Scene } from './step-4-scene';

const SCENES: Record<string, (materials: AnimeMaterialLibrary) => BespokeSection3DScene> = {
  'dcsync-copy-at-the-counter': buildOverviewScene,
  'dcsync-marks-left-on-the-board': buildStep1Scene,
  'dcsync-order-card-on-the-belt': buildStep2Scene,
  'dcsync-two-half-cards': buildStep3Scene,
  'dcsync-two-pattern-plates': buildStep4Scene,
  'dcsync-same-template-two-cases': buildMemoryScene,
};

export function buildSectionScene(sceneKind: string, materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const build = SCENES[sceneKind];
  if (!build) throw new Error(`dfir-dcsync-drsuapi-replication-eid4662 has no 3D scene "${sceneKind}"`);
  return build(materials);
}
