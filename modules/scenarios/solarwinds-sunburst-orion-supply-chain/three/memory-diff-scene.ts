import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  SUNBURST_STEP_DURATION_SEC,
  evaluateSunburstMemoryDiffState,
} from '../choreography';
import {
  buildCopperBlueprintPlate,
  buildFoundryEnvironment,
  createContactShadow,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstMemoryDiffScene(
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
      'MEMORY FORENSICS · MSIL BYTECODE CALIPER DIFF',
      'CLEAN SOURCE VS TROJANIZED BUSINESSLAYER.DLL'
    )
  );

  // Left Plinth: Clean Git Repository Blueprint Plate
  const leftGroup = new THREE.Group();
  leftGroup.position.set(-3.1, 0, 0.2);
  leftGroup.add(createContactShadow(1.7, 1.3, textures, 0.42));

  const leftPlinth = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 0.9, 2.2),
    palette.castIronMat
  );
  leftPlinth.position.y = 0.45;
  leftGroup.add(leftPlinth);

  const cleanPlate = buildCopperBlueprintPlate(palette, false);
  cleanPlate.scale.setScalar(1.25);
  cleanPlate.position.y = 1.08;
  leftGroup.add(cleanPlate);

  const leftSeal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.48, 0.14, 18),
    palette.emeraldCaliperMat
  );
  leftSeal.position.set(0, 1.65, -0.45);
  leftGroup.add(leftSeal);

  const leftPlaque = createFoundryPlaque(
    'CLEAN GIT SOURCE PLATE',
    'NO EXTRA MSIL HOOKS',
    '#10b981',
    textures,
    2.7,
    0.56
  );
  leftPlaque.position.set(0, 3.35, -1.55);
  leftGroup.add(leftPlaque);
  root.add(leftGroup);

  // Right Plinth: Trojanized Signed BusinessLayer.dll with Injected SUNBURST Hook
  const rightGroup = new THREE.Group();
  rightGroup.position.set(3.1, 0, 0.2);
  rightGroup.add(createContactShadow(1.7, 1.3, textures, 0.42));

  const rightPlinth = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 0.9, 2.2),
    palette.castIronMat
  );
  rightPlinth.position.y = 0.45;
  rightGroup.add(rightPlinth);

  const trojanPlate = buildCopperBlueprintPlate(palette, true);
  trojanPlate.scale.setScalar(1.25);
  trojanPlate.position.y = 1.08;
  rightGroup.add(trojanPlate);

  const injectedRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.06, 12, 26),
    palette.crimsonHookMat
  );
  injectedRing.rotation.x = Math.PI / 2;
  injectedRing.position.set(0.35, 1.48, 0.16);
  rightGroup.add(injectedRing);

  const rightPlaque = createFoundryPlaque(
    'SIGNED TROJAN ASSEMBLY',
    'ORIONIMPROVEMENTBUSINESSLAYER',
    '#e11d48',
    textures,
    2.9,
    0.56
  );
  rightPlaque.position.set(0, 3.35, -1.55);
  rightGroup.add(rightPlaque);
  root.add(rightGroup);

  // Rear-cantilevered Golden Caliper Gantry (starts centered at x=0 to keep top-left HUD clean)
  const gantryRail = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.24, 0.28),
    palette.slateSteelMat
  );
  gantryRail.position.set(0, 4.3, -1.0);
  root.add(gantryRail);

  const scannerCarriage = new THREE.Group();
  scannerCarriage.position.set(0, 4.15, 0.2);
  const arm = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.24, 1.35),
    palette.goldBrassMat
  );
  arm.position.set(0, 0.12, -0.58);
  scannerCarriage.add(arm);
  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.26, 0.44),
    palette.emeraldCaliperMat
  );
  scannerCarriage.add(head);
  const laserCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 3.25),
    palette.amberWaxMat
  );
  laserCurtain.position.y = -1.72;
  scannerCarriage.add(laserCurtain);
  root.add(scannerCarriage);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.1, 1.8, 0.2);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.1, 1.8, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.4, 10.6),
    defaultCameraTarget: new THREE.Vector3(0, 1.9, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.0, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % SUNBURST_STEP_DURATION_SEC) + SUNBURST_STEP_DURATION_SEC) %
          SUNBURST_STEP_DURATION_SEC) /
        SUNBURST_STEP_DURATION_SEC;
      const s = evaluateSunburstMemoryDiffState(t, cutawayMode);

      // Starts centered at x=0, sweeps smoothly across clean & trojanized plates
      scannerCarriage.position.x = Math.sin(s.caliperSweepProgress * Math.PI * 1.5) * 3.1;
      cleanPlate.position.y = 1.08 + s.cleanPlateGlow * 0.2;
      trojanPlate.position.y = 1.08 + s.cutawayOpen * 0.28;
      injectedRing.rotation.z = elapsedSec * 2.2;
      injectedRing.scale.setScalar(0.85 + s.injectedHookAlarm * 0.38);
      palette.crimsonHookMat.emissiveIntensity = 0.35 + s.injectedHookAlarm * 0.85;

      return {
        glitchIntensity: s.injectedHookAlarm * 0.36,
        magicDustIntensity: 0.22 + s.caliperSweepProgress * 0.32,
        stasisIntensity: 0.2,
        brakeReleaseBoost: s.injectedHookAlarm * 0.28,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
