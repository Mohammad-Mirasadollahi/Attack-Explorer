import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { Anime3DSceneKind } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildAukillBriefingPbrScene } from './briefing-reactor-scene';
import { buildAukillMemoryDiffScene } from './memory-diff-scene';
import { buildAukillStep1Scene } from './step-1-scene';
import { buildAukillStep2Scene } from './step-2-scene';
import { buildAukillStep3Scene } from './step-3-scene';
import { buildAukillStep4Scene } from './step-4-scene';

export function buildBespokeAukillSectionScene(
  sceneKind: Exclude<Anime3DSceneKind, 'bank-truck-briefing'>,
  materials: AnimeMaterialLibrary,
  isSoftwareGl: boolean
): BespokeSection3DScene {
  switch (sceneKind) {
    case 'aukill-reactor-briefing':
      return buildAukillBriefingPbrScene(isSoftwareGl);
    case 'aukill-step1-drop':
      return buildAukillStep1Scene(materials, isSoftwareGl);
    case 'aukill-step2-ioctl':
      return buildAukillStep2Scene(materials, isSoftwareGl);
    case 'aukill-step3-killloop':
      return buildAukillStep3Scene(materials, isSoftwareGl);
    case 'aukill-step4-hvci':
      return buildAukillStep4Scene(materials, isSoftwareGl);
    case 'aukill-memory-ringdiff':
      return buildAukillMemoryDiffScene(materials, isSoftwareGl);
    default:
      return buildAukillBriefingPbrScene(isSoftwareGl);
  }
}
