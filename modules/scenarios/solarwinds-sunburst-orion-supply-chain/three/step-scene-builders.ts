import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { Anime3DSceneKind } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildSunburstBriefingPbrScene } from './briefing-foundry-scene';
import { buildSunburstMemoryDiffScene } from './memory-diff-scene';
import { buildSunburstStep1Scene } from './step-1-scene';
import { buildSunburstStep2Scene } from './step-2-scene';
import { buildSunburstStep3Scene } from './step-3-scene';
import { buildSunburstStep4Scene } from './step-4-scene';

export function buildBespokeSunburstSectionScene(
  sceneKind: Exclude<Anime3DSceneKind, 'bank-truck-briefing'>,
  materials: AnimeMaterialLibrary,
  isSoftwareGl: boolean
): BespokeSection3DScene {
  switch (sceneKind) {
    case 'sunburst-foundry-briefing':
      return buildSunburstBriefingPbrScene(isSoftwareGl);
    case 'sunburst-step1-sunspot':
      return buildSunburstStep1Scene(materials, isSoftwareGl);
    case 'sunburst-step2-sign':
      return buildSunburstStep2Scene(materials, isSoftwareGl);
    case 'sunburst-step3-dga':
      return buildSunburstStep3Scene(materials, isSoftwareGl);
    case 'sunburst-step4-goldensaml':
      return buildSunburstStep4Scene(materials, isSoftwareGl);
    case 'sunburst-memory-ildiff':
      return buildSunburstMemoryDiffScene(materials, isSoftwareGl);
    default:
      return buildSunburstBriefingPbrScene(isSoftwareGl);
  }
}
