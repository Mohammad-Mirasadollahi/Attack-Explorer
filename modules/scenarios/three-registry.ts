import type { ComponentType } from 'react';
import type { Anime3DSceneKind } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from './process-hollowing/three/step-scene-builders';
import { loadWithRetry } from '@/lib/chunk-load-recovery';

/**
 * Lazy 3D entry points for bespoke scenario packages (MOD-17).
 * Overview scenes load the scenario's bespoke Overview component.
 * Section scenes lazy-load the scenario's own bespoke step-scene-builders module
 * so Three.js stays out of the domain barrel and bundle chunks stay small.
 */
export type BespokeSectionSceneFactory = (
  sceneKind: Exclude<Anime3DSceneKind, 'bank-truck-briefing'>,
  materials: AnimeMaterialLibrary,
  isSoftwareGl: boolean
) => BespokeSection3DScene;

export const SCENARIO_OVERVIEW_SCENE_KINDS: Record<string, string> = {
  'process-hollowing': 'bank-truck-briefing',
};

export const SCENARIO_OVERVIEW_3D_LOADERS: Record<
  string,
  () => Promise<ComponentType>
> = {
  'process-hollowing': () =>
    import('./process-hollowing/three/BankScene').then(
      (mod) => mod.ProcessHollowingBankScene
    ),
};

export async function loadBespokeSectionSceneFactory(
  scenarioId?: string
): Promise<BespokeSectionSceneFactory> {
  // The condition is fixed at build time and keeps every scene out of the Worker's code.
  const { THREE_LOADERS } = await (typeof window === 'undefined'
    ? Promise.reject(new Error('3D scenes load only in the browser'))
    : loadWithRetry(() => import('./three-loaders.generated')));
  const loader =
    (scenarioId && THREE_LOADERS[scenarioId]) ||
    THREE_LOADERS['process-hollowing'];
  return loadWithRetry(loader, { retries: 2, baseDelayMs: 350 });
}
