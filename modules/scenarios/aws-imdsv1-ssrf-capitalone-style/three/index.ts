import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { Anime3DSceneKind } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildImdsBriefingPbrScene } from './briefing-concierge-scene';
import {
  buildImdsMemoryDiffScene,
  buildImdsStep1Scene,
  buildImdsStep2Scene,
  buildImdsStep3Scene,
  buildImdsStep4Scene,
} from './step-scene-builders';

export function buildBespokeImdsSectionScene(
  sceneKind: Exclude<Anime3DSceneKind, 'bank-truck-briefing'>,
  materials: AnimeMaterialLibrary,
  isSoftwareGl: boolean
): BespokeSection3DScene {
  switch (sceneKind) {
    case 'imds-concierge-briefing':
      return buildImdsBriefingPbrScene(isSoftwareGl);
    case 'imds-step1-ssrf':
      return buildImdsStep1Scene(materials, isSoftwareGl);
    case 'imds-step2-creds':
      return buildImdsStep2Scene(materials, isSoftwareGl);
    case 'imds-step3-s3sync':
      return buildImdsStep3Scene(materials, isSoftwareGl);
    case 'imds-step4-imdsv2':
      return buildImdsStep4Scene(materials, isSoftwareGl);
    case 'imds-memory-tokendiff':
      return buildImdsMemoryDiffScene(materials, isSoftwareGl);
    default:
      return buildImdsBriefingPbrScene(isSoftwareGl);
  }
}
