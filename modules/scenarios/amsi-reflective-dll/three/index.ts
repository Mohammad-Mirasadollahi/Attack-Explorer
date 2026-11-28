import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildAmsiBriefingPbrScene } from './briefing-workshop-scene';
import { buildAmsiMemoryDiffScene } from './memory-diff-scene';
import { buildAmsiStep1Scene } from './step-1-scene';
import { buildAmsiStep2Scene } from './step-2-scene';
import { buildAmsiStep3Scene } from './step-3-scene';
import { buildAmsiStep4Scene } from './step-4-scene';

export function buildBespokeAmsiSectionScene(
  sceneKind: string
): BespokeSection3DScene | null {
  switch (sceneKind) {
    case 'amsi-xray-briefing':
      return buildAmsiBriefingPbrScene();
    case 'amsi-step1-lookup':
      return buildAmsiStep1Scene();
    case 'amsi-step2-protect':
      return buildAmsiStep2Scene();
    case 'amsi-step3-patch':
      return buildAmsiStep3Scene();
    case 'amsi-step4-reflective':
      return buildAmsiStep4Scene();
    case 'amsi-memory-diff':
      return buildAmsiMemoryDiffScene();
    default:
      return null;
  }
}

export {
  buildAmsiBriefingPbrScene,
  buildAmsiStep1Scene,
  buildAmsiStep2Scene,
  buildAmsiStep3Scene,
  buildAmsiStep4Scene,
  buildAmsiMemoryDiffScene,
};
