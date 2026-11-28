import type { Anime3DSceneKind } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildKerbBriefingPbrScene } from './briefing-hotel-scene';
import { buildKerbStep1Scene } from './step-1-scene';
import { buildKerbStep2Scene } from './step-2-scene';
import { buildKerbStep3Scene } from './step-3-scene';
import { buildKerbStep4Scene } from './step-4-scene';
import { buildKerbMemoryDiffScene } from './memory-diff-scene';

export function buildBespokeKerbSectionScene(
  sceneKind: Exclude<Anime3DSceneKind, 'bank-truck-briefing'>,
  materials: AnimeMaterialLibrary,
  isSoftwareGl: boolean
): BespokeSection3DScene {
  switch (sceneKind) {
    case 'kerb-lobby-briefing':
      return buildKerbBriefingPbrScene(isSoftwareGl);
    case 'kerb-step1-spn':
      return buildKerbStep1Scene(materials, isSoftwareGl);
    case 'kerb-step2-tgs':
      return buildKerbStep2Scene(materials, isSoftwareGl);
    case 'kerb-step3-crack':
      return buildKerbStep3Scene(materials, isSoftwareGl);
    case 'kerb-step4-pth':
      return buildKerbStep4Scene(materials, isSoftwareGl);
    case 'kerb-memory-rc4diff':
      return buildKerbMemoryDiffScene(materials, isSoftwareGl);
    default:
      return buildKerbBriefingPbrScene(isSoftwareGl);
  }
}
