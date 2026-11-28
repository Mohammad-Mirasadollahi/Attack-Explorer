import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  SUNBURST_STEP_DURATION_SEC,
  evaluateSunburstStep1State,
} from '../choreography';
import {
  buildCopperBlueprintPlate,
  buildFoundryEnvironment,
  createContactShadow,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstStep1Scene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createFoundryPbrPalette(textures);

  root.add(
    buildFoundryEnvironment(
      palette,
      textures,
      15.0,
      10.5,
      'STEP #1 · SUNSPOT MSBUILD INTERCEPT',
      '1000MS POLL · IN-FLIGHT SWAP · CLEAN RESTORE'
    )
  );

  // Center Conveyor Assembly Table
  const table = new THREE.Group();
  table.position.set(0, 0, 0.2);
  table.add(createContactShadow(4.2, 1.35, textures, 0.44));

  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(8.2, 0.78, 2.2),
    palette.castIronMat
  );
  deck.position.y = 0.39;
  deck.castShadow = true;
  table.add(deck);

  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(7.9, 0.08, 1.8),
    palette.conveyorBeltMat
  );
  belt.position.y = 0.82;
  table.add(belt);
  root.add(table);

  // Rear-cantilevered Compiler Hood with frosted cutaway visor
  const hoodGroup = new THREE.Group();
  hoodGroup.position.set(0, 0, 0.2);
  for (const sx of [-1.6, 1.6]) {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 3.4, 0.34),
      palette.slateSteelMat
    );
    leg.position.set(sx, 1.7, -0.92);
    hoodGroup.add(leg);
  }
  const hoodTop = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 0.4, 2.1),
    palette.castIronMat
  );
  hoodTop.position.set(0, 3.35, -0.05);
  hoodGroup.add(hoodTop);

  const hoodVisor = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 1.45, 0.14),
    palette.frostedGlassMat
  );
  hoodVisor.position.set(0, 2.1, 0.96);
  hoodGroup.add(hoodVisor);

  const hoodPlaque = createFoundryPlaque(
    'MSBUILD COMPILER HOOD',
    'InventoryManager.cs',
    '#f59e0b',
    textures,
    2.8,
    0.52
  );
  hoodPlaque.position.set(0, 3.36, 1.04);
  hoodGroup.add(hoodPlaque);
  root.add(hoodGroup);

  // Clean plate entering from left & Ghost poisoned plate swapping from above
  const cleanPlate = buildCopperBlueprintPlate(palette, false);
  cleanPlate.position.set(-3.0, 0.96, 0.2);
  root.add(cleanPlate);

  const ghostPlate = buildCopperBlueprintPlate(palette, true);
  ghostPlate.position.set(0, 2.55, 0.2);
  root.add(ghostPlate);

  // Rear ghost robotic arm holding the poisoned plate
  const swapArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 1.2, 0.24),
    palette.crimsonHookMat
  );
  swapArm.position.set(0, 3.1, -0.2);
  root.add(swapArm);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 1.9, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.2, 1.3, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.6, 10.6),
    defaultCameraTarget: new THREE.Vector3(0, 1.8, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % SUNBURST_STEP_DURATION_SEC) + SUNBURST_STEP_DURATION_SEC) %
          SUNBURST_STEP_DURATION_SEC) /
        SUNBURST_STEP_DURATION_SEC;
      const s = evaluateSunburstStep1State(t, cutawayMode);

      hoodVisor.position.y = 2.1 + s.cutawayOpen * 0.95;

      // Clean plate moves under hood, gets sidetracked, then restores at end
      cleanPlate.position.x = -3.0 + s.conveyorAdvance * 3.0;
      cleanPlate.position.z = 0.2 + s.ghostPlateSwap * (1 - s.cleanRestoreProgress) * 1.15;

      // Poisoned plate drops directly onto the compiler bed during swap, exits right as compiled DLL
      ghostPlate.position.y = 2.55 - s.ghostPlateSwap * 1.59;
      ghostPlate.position.x = s.cleanRestoreProgress * 3.1;
      swapArm.position.y = 3.1 - s.ghostPlateSwap * 0.65 + s.cleanRestoreProgress * 0.65;
      palette.crimsonHookMat.emissiveIntensity = 0.35 + s.ghostPlateSwap * 0.85;

      return {
        glitchIntensity: s.ghostPlateSwap * 0.42,
        magicDustIntensity: 0.2 + s.ghostPlateSwap * 0.34,
        stasisIntensity: s.cleanRestoreProgress * 0.4,
        brakeReleaseBoost: s.conveyorAdvance * 0.25,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
