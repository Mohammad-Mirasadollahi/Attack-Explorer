import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildDnsTunnelBriefingPbrScene } from './briefing-harbor-scene';
import { buildDnstunMemoryDiffScene } from './memory-diff-scene';
import { buildDnstunStep1Scene } from './step-1-scene';
import { buildDnstunStep2Scene } from './step-2-scene';
import { buildDnstunStep3Scene } from './step-3-scene';
import { buildDnstunStep4Scene } from './step-4-scene';

export function buildBespokeDnsTunnelSectionScene(
  sceneKind: string,
  _materials?: unknown,
  isSoftwareGl = false
): BespokeSection3DScene {
  switch (sceneKind) {
    case 'dnstun-lighthouse-briefing':
      return buildDnsTunnelBriefingPbrScene(isSoftwareGl);
    case 'dnstun-step1-chunk':
      return buildDnstunStep1Scene(isSoftwareGl);
    case 'dnstun-step2-sysmon22':
      return buildDnstunStep2Scene(isSoftwareGl);
    case 'dnstun-step3-txtbeacon':
      return buildDnstunStep3Scene(isSoftwareGl);
    case 'dnstun-step4-rpz':
      return buildDnstunStep4Scene(isSoftwareGl);
    case 'dnstun-memory-entropydiff':
      return buildDnstunMemoryDiffScene(isSoftwareGl);
    default:
      return buildDnsTunnelBriefingPbrScene(isSoftwareGl);
  }
}

export {
  buildDnsTunnelBriefingPbrScene,
  buildDnstunStep1Scene,
  buildDnstunStep2Scene,
  buildDnstunStep3Scene,
  buildDnstunStep4Scene,
  buildDnstunMemoryDiffScene,
};
