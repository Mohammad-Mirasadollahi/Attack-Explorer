import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildLog4shellBriefingPbrScene } from './briefing-mailroom-scene';
import { buildLog4shellMemoryDiffScene } from './memory-diff-scene';
import { buildLog4shellStep1Scene } from './step-1-scene';
import { buildLog4shellStep2Scene } from './step-2-scene';
import { buildLog4shellStep3Scene } from './step-3-scene';
import { buildLog4shellStep4Scene } from './step-4-scene';

export function buildBespokeLog4shellSectionScene(
  sceneKind: string,
  _materials?: unknown,
  isSoftwareGl = false
): BespokeSection3DScene {
  switch (sceneKind) {
    case 'log4j-mailroom-briefing':
      return buildLog4shellBriefingPbrScene(isSoftwareGl);
    case 'log4j-step1-ingress':
      return buildLog4shellStep1Scene(isSoftwareGl);
    case 'log4j-step2-lookup':
      return buildLog4shellStep2Scene(isSoftwareGl);
    case 'log4j-step3-egress':
      return buildLog4shellStep3Scene(isSoftwareGl);
    case 'log4j-step4-airlock':
      return buildLog4shellStep4Scene(isSoftwareGl);
    case 'log4j-memory-classdiff':
      return buildLog4shellMemoryDiffScene(isSoftwareGl);
    default:
      return buildLog4shellBriefingPbrScene(isSoftwareGl);
  }
}

export {
  buildLog4shellBriefingPbrScene,
  buildLog4shellStep1Scene,
  buildLog4shellStep2Scene,
  buildLog4shellStep3Scene,
  buildLog4shellStep4Scene,
  buildLog4shellMemoryDiffScene,
};
