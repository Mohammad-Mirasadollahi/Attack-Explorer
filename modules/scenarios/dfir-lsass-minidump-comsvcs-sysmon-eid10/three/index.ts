import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildLsassBriefingPbrScene } from './briefing-vault-scene';
import { buildLsassMemoryDiffScene } from './memory-diff-scene';
import { buildLsassStep1Scene } from './step-1-scene';
import { buildLsassStep2Scene } from './step-2-scene';
import { buildLsassStep3Scene } from './step-3-scene';
import { buildLsassStep4Scene } from './step-4-scene';

export function buildBespokeLsassSectionScene(
  sceneKind: string
): BespokeSection3DScene | null {
  switch (sceneKind) {
    case 'lsass-vault-briefing':
      return buildLsassBriefingPbrScene();
    case 'lsass-step1-sedebug':
      return buildLsassStep1Scene();
    case 'lsass-step2-comsvcs':
      return buildLsassStep2Scene();
    case 'lsass-step3-minidump':
      return buildLsassStep3Scene();
    case 'lsass-step4-sysmon10':
      return buildLsassStep4Scene();
    case 'lsass-memory-ppldiff':
      return buildLsassMemoryDiffScene();
    default:
      return null;
  }
}

export {
  buildLsassBriefingPbrScene,
  buildLsassStep1Scene,
  buildLsassStep2Scene,
  buildLsassStep3Scene,
  buildLsassStep4Scene,
  buildLsassMemoryDiffScene,
};
