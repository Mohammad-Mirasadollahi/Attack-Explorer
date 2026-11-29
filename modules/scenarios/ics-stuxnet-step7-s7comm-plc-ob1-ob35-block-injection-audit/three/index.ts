import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildStuxnetBriefingPbrScene } from './briefing-centrifuge-scene';
import { buildStuxnetMemoryDiffScene } from './memory-diff-scene';
import { buildStuxnetStep1Scene } from './step-1-scene';
import { buildStuxnetStep2Scene } from './step-2-scene';
import { buildStuxnetStep3Scene } from './step-3-scene';
import { buildStuxnetStep4Scene } from './step-4-scene';

export function buildBespokeStuxnetSectionScene(
  sceneKind: string,
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene | null {
  switch (sceneKind) {
    case 'stuxnet-centrifuge-briefing':
      return buildStuxnetBriefingPbrScene(isSoftwareGl);
    case 'stuxnet-step1-usb':
      return buildStuxnetStep1Scene(isSoftwareGl);
    case 'stuxnet-step2-shim':
      return buildStuxnetStep2Scene(isSoftwareGl);
    case 'stuxnet-step3-inject':
      return buildStuxnetStep3Scene(isSoftwareGl);
    case 'stuxnet-step4-replay':
      return buildStuxnetStep4Scene(isSoftwareGl);
    case 'stuxnet-memory-sramdiff':
      return buildStuxnetMemoryDiffScene(isSoftwareGl);
    default:
      return null;
  }
}

export {
  buildStuxnetBriefingPbrScene,
  buildStuxnetStep1Scene,
  buildStuxnetStep2Scene,
  buildStuxnetStep3Scene,
  buildStuxnetStep4Scene,
  buildStuxnetMemoryDiffScene,
};
