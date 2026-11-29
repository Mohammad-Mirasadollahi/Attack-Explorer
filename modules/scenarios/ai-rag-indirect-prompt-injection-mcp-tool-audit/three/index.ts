import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { Anime3DSceneKind } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { buildRagMcpBriefingScene } from './scene-builders';
import {
  buildRagMcpMemoryDiffScene,
  buildRagMcpStep1Scene,
  buildRagMcpStep2Scene,
  buildRagMcpStep3Scene,
  buildRagMcpStep4Scene,
} from './step-scene-builders';

export function buildBespokeRagMcpSectionScene(
  sceneKind: Exclude<Anime3DSceneKind, 'bank-truck-briefing'>,
  materials: AnimeMaterialLibrary,
  isSoftwareGl: boolean
): BespokeSection3DScene {
  switch (sceneKind) {
    case 'ragmcp-library-briefing':
      return buildRagMcpBriefingScene(isSoftwareGl);
    case 'ragmcp-step1-poison':
      return buildRagMcpStep1Scene(materials, isSoftwareGl);
    case 'ragmcp-step2-retrieve':
      return buildRagMcpStep2Scene(materials, isSoftwareGl);
    case 'ragmcp-step3-mcptool':
      return buildRagMcpStep3Scene(materials, isSoftwareGl);
    case 'ragmcp-step4-guardrail':
      return buildRagMcpStep4Scene(materials, isSoftwareGl);
    case 'ragmcp-memory-ctxdiff':
      return buildRagMcpMemoryDiffScene(materials, isSoftwareGl);
    default:
      return buildRagMcpBriefingScene(isSoftwareGl);
  }
}
