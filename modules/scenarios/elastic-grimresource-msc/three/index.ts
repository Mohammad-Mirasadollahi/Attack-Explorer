import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildGrimBriefingPbrScene } from './briefing-switchboard-scene';
import { buildGrimMemoryDiffScene } from './memory-diff-scene';
import { buildGrimStep1Scene } from './step-1-scene';
import { buildGrimStep2Scene } from './step-2-scene';
import { buildGrimStep3Scene } from './step-3-scene';
import { buildGrimStep4Scene } from './step-4-scene';

export function buildBespokeGrimResourceSectionScene(
  sceneKind: string,
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene | null {
  switch (sceneKind) {
    case 'grim-switchboard-briefing':
      return buildGrimBriefingPbrScene(isSoftwareGl);
    case 'grim-step1-msc':
      return buildGrimStep1Scene(isSoftwareGl);
    case 'grim-step2-prism':
      return buildGrimStep2Scene(isSoftwareGl);
    case 'grim-step3-press':
      return buildGrimStep3Scene(isSoftwareGl);
    case 'grim-step4-booth':
      return buildGrimStep4Scene(isSoftwareGl);
    case 'grim-memory-clrdiff':
      return buildGrimMemoryDiffScene(isSoftwareGl);
    default:
      return null;
  }
}

export {
  buildGrimBriefingPbrScene,
  buildGrimStep1Scene,
  buildGrimStep2Scene,
  buildGrimStep3Scene,
  buildGrimStep4Scene,
  buildGrimMemoryDiffScene,
};
