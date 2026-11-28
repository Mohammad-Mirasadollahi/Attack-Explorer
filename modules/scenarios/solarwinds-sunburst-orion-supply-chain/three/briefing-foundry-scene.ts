import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateSunburstChoreography } from '../choreography';
import {
  buildCopperBlueprintPlate,
  buildFoundryEnvironment,
  buildWaxSealPressMachine,
  createContactShadow,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstBriefingPbrScene(
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createFoundryPbrPalette(textures);

  root.add(buildFoundryEnvironment(palette, textures, 18.0, 11.5));

  // Zone 1 (Left): Build Conveyor + Clean & Poisoned Copper Blueprint Plates (SUNSPOT)
  const conveyorBase = new THREE.Group();
  conveyorBase.position.set(-4.8, 0, 0.2);
  conveyorBase.add(createContactShadow(2.2, 1.15, textures, 0.42));
  const bed = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.72, 1.8),
    palette.castIronMat
  );
  bed.position.y = 0.36;
  conveyorBase.add(bed);
  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(3.7, 0.08, 1.55),
    palette.conveyorBeltMat
  );
  belt.position.y = 0.75;
  conveyorBase.add(belt);
  const swapPlaque = createFoundryPlaque(
    'SUNSPOT BUILD BENCH',
    'MSBUILD SWAP · CLEAN RESTORE',
    '#e11d48',
    textures,
    2.8,
    0.54
  );
  swapPlaque.position.set(0, 3.5, -1.6);
  conveyorBase.add(swapPlaque);
  root.add(conveyorBase);

  const cleanPlate = buildCopperBlueprintPlate(palette, false);
  cleanPlate.position.set(-5.3, 0.88, 0.2);
  root.add(cleanPlate);

  const poisonedPlate = buildCopperBlueprintPlate(palette, true);
  poisonedPlate.position.set(-4.4, 2.2, -0.5);
  root.add(poisonedPlate);

  // Zone 2 (Center): Authentic Wax Seal Signing Press
  const press = buildWaxSealPressMachine(palette, textures);
  press.group.position.set(0, 0, 0.2);
  root.add(press.group);

  // Zone 3 (Right): Dormant Customer Tower + Radio Beacon + Golden SAML Seal + Emerald Caliper
  const towerGroup = new THREE.Group();
  towerGroup.position.set(4.9, 0, 0.2);
  towerGroup.add(createContactShadow(2.0, 1.4, textures, 0.44));

  const towerChassis = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 2.8, 1.9),
    palette.slateSteelMat
  );
  towerChassis.position.y = 1.4;
  towerChassis.castShadow = true;
  towerGroup.add(towerChassis);

  const shutterDoor = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 1.3, 0.14),
    palette.frostedGlassMat
  );
  shutterDoor.position.set(0, 1.55, 0.98);
  towerGroup.add(shutterDoor);

  const beaconMast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.12, 1.2, 12),
    palette.castIronMat
  );
  beaconMast.position.set(0, 3.35, 0);
  towerGroup.add(beaconMast);

  const beaconOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 16, 16),
    palette.cyanBeaconMat
  );
  beaconOrb.position.set(0, 4.02, 0);
  towerGroup.add(beaconOrb);

  const beaconRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.045, 12, 28),
    palette.cyanBeaconMat
  );
  beaconRing.rotation.x = Math.PI / 2;
  beaconRing.position.set(0, 4.02, 0);
  towerGroup.add(beaconRing);

  const goldenSamlSeal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.38, 0),
    palette.goldBrassMat
  );
  goldenSamlSeal.position.set(-0.6, 2.25, 1.35);
  towerGroup.add(goldenSamlSeal);

  // Emerald Reproducible Build Caliper Clamp (Act 5)
  const emeraldCaliper = new THREE.Group();
  emeraldCaliper.position.set(0, 3.25, 0.35);
  const caliperBridge = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.28, 0.42),
    palette.emeraldCaliperMat
  );
  emeraldCaliper.add(caliperBridge);
  for (const jx of [-1.45, 1.45]) {
    const jaw = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 1.35, 0.42),
      palette.emeraldCaliperMat
    );
    jaw.position.set(jx, -0.68, 0);
    emeraldCaliper.add(jaw);
  }
  towerGroup.add(emeraldCaliper);

  const towerPlaque = createFoundryPlaque(
    'ORION TOWER & SAML',
    '14-DAY SLEEP · AVSVMCLOUD',
    '#38bdf8',
    textures,
    2.8,
    0.54
  );
  towerPlaque.position.set(0, 3.5, -1.6);
  towerGroup.add(towerPlaque);
  root.add(towerGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 2.0, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.9, 2.5, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 6.2, 15.6),
    defaultCameraTarget: new THREE.Vector3(0, 2.0, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.2, 0.2),
    update: (elapsedSec) => {
      const s = evaluateSunburstChoreography(elapsedSec);

      // Act 1: SUNSPOT swaps poisoned copper plate onto the build conveyor
      cleanPlate.position.x = -5.3 - s.plateSwapProgress * 1.1;
      cleanPlate.position.y = 0.88 + s.plateSwapProgress * 0.55;
      poisonedPlate.position.x = -4.4 + s.pressStampProgress * 4.4;
      poisonedPlate.position.y = 2.2 - s.plateSwapProgress * 1.32;
      poisonedPlate.position.z = -0.5 + s.plateSwapProgress * 0.7;

      // Act 2: Wax Signing Press stamps authentic certificate onto poisoned assembly
      press.ramGroup.position.y = 2.52 - Math.sin(s.pressStampProgress * Math.PI) * 1.45;
      press.waxDisc.scale.setScalar(0.85 + s.pressStampProgress * 0.45);
      palette.amberWaxMat.emissiveIntensity = 0.4 + s.pressStampProgress * 0.8;

      // Act 3: Dormant shutter lifts & DGA beacon radiates
      shutterDoor.position.y = 1.55 + s.dormantShutterOpen * 0.88;
      const ringScale = 0.65 + s.beaconPulseIntensity * 1.15;
      beaconRing.scale.set(ringScale, ringScale, 1);
      beaconRing.rotation.z = elapsedSec * 1.8;
      palette.cyanBeaconMat.emissiveIntensity = 0.35 + s.beaconPulseIntensity * 0.85;

      // Act 4: Forged Golden SAML seal orbits forward
      goldenSamlSeal.visible = s.forgedSealGlow > 0.05;
      goldenSamlSeal.rotation.y = elapsedSec * 2.2;
      goldenSamlSeal.scale.setScalar(0.6 + s.forgedSealGlow * 0.55);

      // Act 5: Emerald Reproducible Build Caliper clamps down
      emeraldCaliper.position.y = 4.55 - s.caliperLockProgress * 1.45;
      palette.emeraldCaliperMat.emissiveIntensity = 0.35 + s.caliperLockProgress * 0.85;

      return {
        glitchIntensity: s.plateSwapProgress * (1 - s.caliperLockProgress) * 0.36,
        magicDustIntensity: 0.24 + s.beaconPulseIntensity * 0.36 + s.forgedSealGlow * 0.25,
        stasisIntensity: s.pipelineHardened ? 0.65 : 0.18,
        brakeReleaseBoost: s.pressStampProgress * 0.32,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
