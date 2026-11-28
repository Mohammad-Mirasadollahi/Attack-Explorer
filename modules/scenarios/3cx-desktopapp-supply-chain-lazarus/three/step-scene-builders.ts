import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { Anime3DSceneKind } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildThreeCxBriefingPbrScene } from './briefing-cleanroom-scene';
import { buildThreeCxMemoryDiffScene } from './memory-diff-scene';
import { buildThreeCxStep1Scene } from './step-1-scene';
import { buildThreeCxStep2Scene } from './step-2-scene';
import { buildThreeCxStep3Scene } from './step-3-scene';
import { buildThreeCxStep4Scene } from './step-4-scene';

export function buildBespokeThreeCxSectionScene(
  sceneKind: Exclude<Anime3DSceneKind, 'bank-truck-briefing'>,
  materials: AnimeMaterialLibrary,
  isSoftwareGl: boolean
): BespokeSection3DScene {
  switch (sceneKind) {
    case 'threecx-cleanroom-briefing':
      return buildThreeCxBriefingPbrScene(isSoftwareGl);
    case 'threecx-step1-buildsign':
      return buildThreeCxStep1Scene(materials, isSoftwareGl);
    case 'threecx-step2-feedface':
      return buildThreeCxStep2Scene(materials, isSoftwareGl);
    case 'threecx-step3-icondrop':
      return buildThreeCxStep3Scene(materials, isSoftwareGl);
    case 'threecx-step4-gopuram':
      return buildThreeCxStep4Scene(materials, isSoftwareGl);
    case 'threecx-memory-diff':
      return buildThreeCxMemoryDiffScene(materials, isSoftwareGl);
    default:
      return buildThreeCxBriefingPbrScene(isSoftwareGl);
  }
}
