import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildLsassBriefingVaultScene } from './briefing-vault-scene';
import { buildLsassStep1Scene } from './step-1-scene';
import { buildLsassStep2Scene } from './step-2-scene';
import { buildLsassStep3Scene } from './step-3-scene';
import { buildLsassStep4Scene } from './step-4-scene';
import { buildLsassMemoryDiffScene } from './memory-diff-scene';

export function buildBespokeLsassSectionScene(
  sceneKind: string,
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  switch (sceneKind) {
    case 'lsass-vault-briefing':
      return buildLsassBriefingVaultScene(isSoftwareGl);
    case 'lsass-step1-sedebug':
      return buildLsassStep1Scene(isSoftwareGl);
    case 'lsass-step2-comsvcs':
      return buildLsassStep2Scene(isSoftwareGl);
    case 'lsass-step3-minidump':
      return buildLsassStep3Scene(isSoftwareGl);
    case 'lsass-step4-sysmon10':
      return buildLsassStep4Scene(isSoftwareGl);
    case 'lsass-memory-ppldiff':
      return buildLsassMemoryDiffScene(isSoftwareGl);
    default:
      return buildLsassBriefingVaultScene(isSoftwareGl);
  }
}
