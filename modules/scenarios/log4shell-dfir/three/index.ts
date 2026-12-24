import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildMemoryScene } from './memory-diff-scene';
import { buildOverviewScene } from './overview-scene';
import { buildStep1Scene } from './step-1-scene';
import { buildStep2Scene } from './step-2-scene';
import { buildStep3Scene } from './step-3-scene';
import { buildStep4Scene } from './step-4-scene';

const SCENES: Record<string, (materials: AnimeMaterialLibrary) => BespokeSection3DScene> = {
  'log4shell-house-in-one-cut': buildOverviewScene,
  'log4shell-guard-compares-sign': buildStep1Scene,
  'log4shell-clerk-obeys-note': buildStep2Scene,
  'log4shell-red-box-delivery': buildStep3Scene,
  'log4shell-line-unplugged': buildStep4Scene,
  'log4shell-two-tool-cases': buildMemoryScene,
};

export function buildSectionScene(sceneKind: string, materials: AnimeMaterialLibrary): BespokeSection3DScene {
  const build = SCENES[sceneKind];
  if (!build) throw new Error(`log4shell-dfir has no 3D scene "${sceneKind}"`);
  return build(materials);
}
