import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildArtexBriefingPbrScene } from './briefing-dispatch-scene';
import { buildArtexMemoryDiffScene } from './memory-diff-scene';
import { buildArtexStep1Scene } from './step-1-scene';
import { buildArtexStep2Scene } from './step-2-scene';
import { buildArtexStep3Scene } from './step-3-scene';
import { buildArtexStep4Scene } from './step-4-scene';

export function buildBespokeArtexSectionScene(
  sceneKind: string,
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene | null {
  switch (sceneKind) {
    case 'artex-dispatch-briefing':
      return buildArtexBriefingPbrScene(isSoftwareGl);
    case 'artex-step1-swarm':
      return buildArtexStep1Scene(isSoftwareGl);
    case 'artex-step2-vaultsp':
      return buildArtexStep2Scene(isSoftwareGl);
    case 'artex-step3-hatch':
      return buildArtexStep3Scene(isSoftwareGl);
    case 'artex-step4-eightgate':
      return buildArtexStep4Scene(isSoftwareGl);
    case 'artex-memory-tierdiff':
      return buildArtexMemoryDiffScene(isSoftwareGl);
    default:
      return null;
  }
}

export {
  buildArtexBriefingPbrScene,
  buildArtexStep1Scene,
  buildArtexStep2Scene,
  buildArtexStep3Scene,
  buildArtexStep4Scene,
  buildArtexMemoryDiffScene,
};
