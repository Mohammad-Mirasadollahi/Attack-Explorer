import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  SUNBURST_STEP_DURATION_SEC,
  evaluateSunburstMemoryDiffState,
} from '../choreography';
import {
  buildCopperBlueprintPlate,
  buildEmeraldCaliperGantry,
  buildFoundryEnvironment,
  createContactShadow,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstMemoryDiffScene(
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
      16.2,
      10.8,
      'MEMORY FORENSICS · CLEAN MSIL VS SUNBURST HOOK',
      'IDENTICAL GOLD WAX SEALS · EMERALD CALIPER EXPOSES CRIMSON GEAR'
    )
  );

  // Left Inspection Bay: Clean Baseline BusinessLayer.dll (960 KB, 0x7FF8D4100000) + Matching Gold Wax Crest
  const leftGroup = new THREE.Group();
  leftGroup.position.set(-3.2, 0, 0.2);
  leftGroup.add(createContactShadow(1.8, 1.35, textures, 0.44));

  const leftBench = new THREE.Mesh(
    new THREE.BoxGeometry(3.25, 0.96, 2.3),
    palette.castIronMat
  );
  leftBench.position.y = 0.48;
  leftBench.castShadow = true;
  leftBench.receiveShadow = true;
  leftGroup.add(leftBench);

  const leftTrim = new THREE.Mesh(
    new THREE.BoxGeometry(3.34, 0.08, 2.38),
    palette.emeraldCaliperMat
  );
  leftTrim.position.y = 0.98;
  leftGroup.add(leftTrim);

  const cleanPlate = buildCopperBlueprintPlate(palette, false, textures, {
    withWaxCrest: true,
    plateLabel: 'Clean RefreshInternal()',
  });
  cleanPlate.scale.setScalar(1.22);
  cleanPlate.position.set(0, 1.06, -0.04);
  leftGroup.add(cleanPlate);

  // SLSA-3 Verified Hash Verification Badge (0x000001A420190000)
  const slsaBadge = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    palette.emeraldCaliperMat
  );
  slsaBadge.position.set(-1.12, 1.56, -0.62);
  leftGroup.add(slsaBadge);

  // Front bench plaque mounted proud of bench lip so zero text clips into slab
  const leftPlaque = createFoundryPlaque(
    'CLEAN PLATE · 960 KB',
    '0x7FF8D4100000 · VALID SEAL',
    '#10b981',
    textures,
    2.95,
    0.58
  );
  leftPlaque.position.set(0, 0.6, 1.34);
  leftPlaque.rotation.x = -0.18;
  leftGroup.add(leftPlaque);
  root.add(leftGroup);

  // Right Inspection Bay: Trojanized Signed BusinessLayer.dll (1,024 KB, 0x7FF8D4220000) + Matching Gold Wax Crest + Crimson Gear + TEARDROP RWX Core
  const rightGroup = new THREE.Group();
  rightGroup.position.set(3.2, 0, 0.2);
  rightGroup.add(createContactShadow(1.8, 1.35, textures, 0.44));

  const rightBench = new THREE.Mesh(
    new THREE.BoxGeometry(3.25, 0.96, 2.3),
    palette.castIronMat
  );
  rightBench.position.y = 0.48;
  rightBench.castShadow = true;
  rightBench.receiveShadow = true;
  rightGroup.add(rightBench);

  const rightTrim = new THREE.Mesh(
    new THREE.BoxGeometry(3.34, 0.08, 2.38),
    palette.crimsonHookMat
  );
  rightTrim.position.y = 0.98;
  rightGroup.add(rightTrim);

  const trojanPlate = buildCopperBlueprintPlate(palette, true, textures, {
    withWaxCrest: true,
    plateLabel: 'OrionImprovement.Init()',
  });
  trojanPlate.scale.setScalar(1.22);
  trojanPlate.position.set(0, 1.06, -0.04);
  rightGroup.add(trojanPlate);

  // Warning ring orbiting the sculpted crimson gear
  const injectedRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.54, 0.045, 12, 28),
    palette.crimsonHookMat
  );
  injectedRing.rotation.x = Math.PI / 2;
  injectedRing.position.set(0.49, 1.48, 0.06);
  rightGroup.add(injectedRing);

  // Floating unbacked TEARDROP RWX Memory Core (0x000001A420140000 · 256 KB RWX)
  const teardropCore = new THREE.Group();
  teardropCore.position.set(1.12, 1.78, -0.62);
  const coreCube = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.26, 0),
    palette.crimsonHookMat
  );
  teardropCore.add(coreCube);
  const coreHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.028, 10, 22),
    palette.amberWaxMat
  );
  coreHalo.rotation.x = Math.PI / 3;
  teardropCore.add(coreHalo);
  rightGroup.add(teardropCore);

  const rightPlaque = createFoundryPlaque(
    'RIGGED PLATE · 1,024 KB',
    '0x000001A420100000 · +HOOK',
    '#e11d48',
    textures,
    2.95,
    0.58
  );
  rightPlaque.position.set(0, 0.6, 1.34);
  rightPlaque.rotation.x = -0.18;
  rightGroup.add(rightPlaque);
  root.add(rightGroup);

  // Overhead Rear-Cantilevered Emerald Verification Caliper Gantry (SLSA-3 & YARA MSIL Diff)
  const gantryRig = buildEmeraldCaliperGantry(palette, 9.8);
  root.add(gantryRig.group);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.2, 2.05, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.2, 2.05, 0.2);
  root.add(secondaryAnchor);

  const crimsonGear = trojanPlate.getObjectByName('crimsonHookGear');

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.75, 11.4),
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

      // Emerald Caliper starts over left clean plate (-3.2), sweeps right in Phase 2, and locks over the right rigged plate (+3.2) in Phase 3
      gantryRig.carriage.position.x = -3.2 + s.caliperSweepProgress * 6.4;

      cleanPlate.position.y = 1.06 + s.cleanPlateGlow * 0.14;
      slsaBadge.rotation.y = elapsedSec * 1.6;

      trojanPlate.position.y = 1.06 + s.cutawayOpen * 0.22;
      if (crimsonGear) crimsonGear.rotation.y = elapsedSec * 2.8;

      injectedRing.rotation.z = elapsedSec * 2.2;
      injectedRing.scale.setScalar(0.86 + s.injectedHookAlarm * 0.34);

      teardropCore.rotation.y = elapsedSec * 2.4;
      teardropCore.position.y = 1.72 + Math.sin(elapsedSec * 2.8) * 0.1 + s.injectedHookAlarm * 0.22;
      teardropCore.scale.setScalar(0.65 + s.injectedHookAlarm * 0.45);

      palette.crimsonHookMat.emissiveIntensity = 0.35 + s.injectedHookAlarm * 0.92;
      palette.emeraldCaliperMat.emissiveIntensity = 0.42 + s.caliperSweepProgress * 0.65;

      return {
        glitchIntensity: s.injectedHookAlarm * 0.36,
        magicDustIntensity: 0.22 + s.caliperSweepProgress * 0.34,
        stasisIntensity: 0.2,
        brakeReleaseBoost: s.injectedHookAlarm * 0.28,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
