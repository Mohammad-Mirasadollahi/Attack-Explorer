import type { Anime3DSceneKind } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildLockbitBriefingPbrScene } from './briefing-archive-scene';
import { buildLockbitStep1Scene } from './step-1-scene';
import { buildLockbitStep2Scene } from './step-2-scene';
import { buildLockbitStep3Scene } from './step-3-scene';
import { buildLockbitStep4Scene } from './step-4-scene';

export function buildBespokeLockbitSectionScene(
  sceneKind: Anime3DSceneKind,
  materials: AnimeMaterialLibrary,
  isSoftwareGl: boolean
): BespokeSection3DScene {
  switch (sceneKind) {
    case 'lockbit-archive-briefing':
      return buildLockbitBriefingPbrScene(isSoftwareGl);
    case 'lockbit-step1-psexec':
      return buildLockbitStep1Scene(materials, isSoftwareGl);
    case 'lockbit-step2-vsswipe':
      return buildLockbitStep2Scene(materials, isSoftwareGl);
    case 'lockbit-step3-iocp':
      return buildLockbitStep3Scene(materials, isSoftwareGl);
    case 'lockbit-step4-ransomnote':
      return buildLockbitStep4Scene(materials, isSoftwareGl);
    default:
      return buildLockbitBriefingPbrScene(isSoftwareGl);
  }
}
