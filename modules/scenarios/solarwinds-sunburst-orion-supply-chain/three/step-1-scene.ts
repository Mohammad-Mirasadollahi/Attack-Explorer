import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  SUNBURST_STEP_DURATION_SEC,
  evaluateSunburstStep1State,
} from '../choreography';
import {
  animateConveyorSlats,
  buildConveyorAssembly,
  buildCopperBlueprintPlate,
  buildFoundryEnvironment,
  buildFoundryGhostArm,
  createContactShadow,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstStep1Scene(
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createFoundryPbrPalette(textures, isSoftwareGl);

  root.add(
    buildFoundryEnvironment(
      palette,
      textures,
      16.4,
      10.8,
      'STEP #1 · SUNSPOT MSBUILD SOURCE SWAP',
      'TASKHOSTSVC.EXE PID 3912 · 4.2S SWAP · ZERO GIT DIFF'
    )
  );

  // Motorized Steel Blueprint Conveyor running across BLD-ORION-02
  const conveyorRig = buildConveyorAssembly(palette, textures, 9.8, 1.95);
  conveyorRig.group.position.set(0, 0, 0.2);
  root.add(conveyorRig.group);

  // Left: Untouched Git Source Rack (Clean Plates)
  const sourceRack = new THREE.Group();
  sourceRack.position.set(-4.1, 0, -1.25);
  sourceRack.add(createContactShadow(1.1, 0.75, textures, 0.36));

  const rackFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 2.15, 0.9),
    palette.castIronMat
  );
  rackFrame.position.y = 1.08;
  rackFrame.castShadow = true;
  sourceRack.add(rackFrame);

  for (let i = 0; i < 3; i++) {
    const slotPlate = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.08, 0.68),
      palette.copperPlateMat
    );
    slotPlate.position.set(0, 0.52 + i * 0.52, 0.08);
    sourceRack.add(slotPlate);
  }

  const gitLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 14, 14),
    palette.emeraldCaliperMat
  );
  gitLed.position.set(0, 2.28, 0.28);
  sourceRack.add(gitLed);

  const rackPlaque = createFoundryPlaque(
    'GIT SOURCE RACK',
    'ZERO COMMITS · ZERO DIFF',
    '#10b981',
    textures,
    2.45,
    0.54
  );
  rackPlaque.position.set(-3.7, 0.44, 1.54);
  rackPlaque.rotation.x = -0.22;
  root.add(sourceRack);
  root.add(rackPlaque);

  // Center: Rear-cantilevered MsBuild.exe Automated Steel Roller Press
  const hoodGroup = new THREE.Group();
  hoodGroup.position.set(0, 0, 0.2);

  for (const sx of [-1.75, 1.75]) {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 3.5, 0.42),
      palette.slateSteelMat
    );
    leg.position.set(sx, 1.75, -0.96);
    leg.castShadow = true;
    hoodGroup.add(leg);
  }

  const hoodTop = new THREE.Mesh(
    new THREE.BoxGeometry(3.9, 0.48, 2.25),
    palette.castIronMat
  );
  hoodTop.position.set(0, 3.45, -0.02);
  hoodTop.castShadow = true;
  hoodGroup.add(hoodTop);

  // Spinning steel compiler rollers inside the press housing
  const rollers: THREE.Mesh[] = [];
  for (const rx of [-0.95, 0.95]) {
    const roller = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 1.72, 20),
      palette.slateSteelMat
    );
    roller.rotation.x = Math.PI / 2;
    roller.position.set(rx, 1.38, 0);
    hoodGroup.add(roller);
    rollers.push(roller);

    const endCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 1.84, 14),
      palette.goldBrassMat
    );
    endCap.rotation.x = Math.PI / 2;
    endCap.position.set(rx, 1.38, 0);
    hoodGroup.add(endCap);
  }

  // Frosted Glass Cutaway Visor
  const hoodVisor = new THREE.Mesh(
    new THREE.BoxGeometry(3.45, 1.48, 0.1),
    palette.frostedGlassMat
  );
  hoodVisor.position.set(0, 2.15, 1.02);
  hoodGroup.add(hoodVisor);

  const hoodPlaque = createFoundryPlaque(
    'MSBUILD.EXE ROLLER PRESS',
    'ORION CORE · INVENTORYMANAGER.CS',
    '#f59e0b',
    textures,
    3.1,
    0.54
  );
  hoodPlaque.position.set(0, 3.48, 1.16);
  hoodGroup.add(hoodPlaque);
  root.add(hoodGroup);

  // Translucent Crimson Foundry Ghost hovering behind the compiler rollers (SUNSPOT PID 3912)
  const ghostRig = buildFoundryGhostArm(palette);
  ghostRig.group.position.set(-0.2, 1.45, -0.95);
  root.add(ghostRig.group);

  // Clean InventoryManager.cs brass blueprint plate
  const cleanPlate = buildCopperBlueprintPlate(palette, false, textures, {
    plateLabel: 'InventoryManager.cs',
  });
  cleanPlate.position.set(-3.4, 0.9, 0.2);
  root.add(cleanPlate);

  // Rigged brass blueprint plate with glowing 10-tooth crimson gear (OrionImprovementBusinessLayer)
  const ghostPlate = buildCopperBlueprintPlate(palette, true, textures, {
    plateLabel: 'OrionImprovement.Init()',
  });
  ghostPlate.position.set(0, 2.38, 0.2);
  root.add(ghostPlate);

  // Right: Sysmon EID 11 Watchdog Console (monitors non-VCS .cs writes)
  const watchPlaque = createFoundryPlaque(
    'SYSMON EID 11 WATCH',
    '4.2S .CS SWAP -> COMPILED DLL',
    '#e11d48',
    textures,
    2.8,
    0.54
  );
  watchPlaque.position.set(3.7, 0.44, 1.54);
  watchPlaque.rotation.x = -0.22;
  root.add(watchPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.2, 2.55, -0.3);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.4, 2.1, 0.2);
  root.add(secondaryAnchor);

  const crimsonGear = ghostPlate.getObjectByName('crimsonHookGear');

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.9, 11.4),
    defaultCameraTarget: new THREE.Vector3(0, 1.85, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % SUNBURST_STEP_DURATION_SEC) + SUNBURST_STEP_DURATION_SEC) %
          SUNBURST_STEP_DURATION_SEC) /
        SUNBURST_STEP_DURATION_SEC;
      const s = evaluateSunburstStep1State(t, cutawayMode);

      animateConveyorSlats(conveyorRig, 0.22, elapsedSec);
      for (const r of rollers) {
        r.rotation.y = elapsedSec * 3.2;
      }

      hoodVisor.position.y = 2.15 + s.cutawayOpen * 0.96;

      // Foundry Ghost swoops down to swap plates during Phase 2, then retracts
      const swapPeak = s.ghostPlateSwap * (1 - s.cleanRestoreProgress);
      ghostRig.group.position.y = 1.48 + Math.sin(elapsedSec * 2.6) * 0.08 - swapPeak * 0.22;
      ghostRig.armPivot.rotation.x = 0.12 + swapPeak * 0.48;
      ghostRig.auraRing.rotation.z = elapsedSec * 1.9;

      // Clean plate glides onto press, gets lifted forward aside during swap, then restores cleanly onto rack/bed
      cleanPlate.position.x = -3.4 + s.conveyorAdvance * 3.4 - s.cleanRestoreProgress * 3.1;
      cleanPlate.position.z = 0.2 + swapPeak * 1.05;
      cleanPlate.position.y = 0.9 + swapPeak * 0.28;

      // Rigged plate lowers into rollers during swap, then exits right as compiled DLL
      ghostPlate.position.y = 2.38 - s.ghostPlateSwap * 1.48;
      ghostPlate.position.x = s.cleanRestoreProgress * 3.55;
      if (crimsonGear) crimsonGear.rotation.y = elapsedSec * 3.0;

      palette.crimsonHookMat.emissiveIntensity = 0.35 + s.ghostPlateSwap * 0.85;

      return {
        glitchIntensity: s.ghostPlateSwap * 0.4,
        magicDustIntensity: 0.22 + s.ghostPlateSwap * 0.34,
        stasisIntensity: s.cleanRestoreProgress * 0.42,
        brakeReleaseBoost: s.conveyorAdvance * 0.25,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
