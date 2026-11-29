import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateSunburstChoreography } from '../choreography';
import {
  alignBeamBetween,
  animateConveyorSlats,
  buildConveyorAssembly,
  buildCopperBlueprintPlate,
  buildDgaRelayDish,
  buildFoundryEnvironment,
  buildFoundryGhostArm,
  buildGoldWaxCrest,
  buildNavigationClockCrate,
  buildRooftopRadioSpire,
  buildWaxSealPressMachine,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstBriefingPbrScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createFoundryPbrPalette(textures, isSoftwareGl);

  root.add(
    buildFoundryEnvironment(
      palette,
      textures,
      19.2,
      11.8,
      'ROYAL FOUNDRY & WAX-SEAL PRESS · SOLARWINDS SUNBURST',
      'SUNSPOT 4.2S SWAP · VALID AUTHENTICODE · 14D DGA · GOLDEN SAML'
    )
  );

  // Zone 1 (Left): Motorized Blueprint Conveyor + Clean & Rigged Plates + Foundry Ghost (Act 1)
  const conveyorRig = buildConveyorAssembly(palette, textures, 4.4, 1.75);
  conveyorRig.group.position.set(-5.3, 0, 0.2);
  root.add(conveyorRig.group);

  const ghostRig = buildFoundryGhostArm(palette);
  ghostRig.group.position.set(-5.1, 1.05, -0.78);
  root.add(ghostRig.group);

  const cleanPlate = buildCopperBlueprintPlate(palette, false, textures, {
    plateLabel: 'InventoryManager.cs',
  });
  cleanPlate.scale.setScalar(0.84);
  cleanPlate.position.set(-5.9, 0.9, 0.2);
  root.add(cleanPlate);

  const poisonedPlate = buildCopperBlueprintPlate(palette, true, textures, {
    plateLabel: 'OrionImprovement.Init()',
  });
  poisonedPlate.scale.setScalar(0.84);
  poisonedPlate.position.set(-4.6, 2.05, -0.25);
  root.add(poisonedPlate);

  const leftPlaque = createFoundryPlaque(
    'BLD-ORION-02 · SUNSPOT',
    '4.2S SWAP · ZERO GIT DIFF',
    '#e11d48',
    textures,
    2.7,
    0.58
  );
  leftPlaque.position.set(-5.3, 0.44, 1.48);
  leftPlaque.rotation.x = -0.22;
  root.add(leftPlaque);

  // Zone 2 (Center): Royal Mint Golden Wax-Seal Press + Cutaway Navigation Clock Crate (Act 2)
  const press = buildWaxSealPressMachine(palette, textures, {
    headerTitle: 'ROYAL WAX-SEAL PRESS',
    headerSub: 'SOLARWINDS AUTHENTICODE',
  });
  press.group.position.set(0, 0, 0.2);
  root.add(press.group);

  const clockCrate = buildNavigationClockCrate(palette, textures);
  clockCrate.group.scale.setScalar(0.76);
  clockCrate.group.position.set(0, 0.78, 0.28);
  root.add(clockCrate.group);

  const centerPlaque = createFoundryPlaque(
    'ROYAL MINT SIGNING',
    'VALID CERT · ~18,000 FLEETS',
    '#f59e0b',
    textures,
    2.8,
    0.58
  );
  centerPlaque.position.set(0, 0.44, 1.56);
  centerPlaque.rotation.x = -0.22;
  root.add(centerPlaque);

  // Emerald Reproducible-Build Verification Caliper Clamp hovering over Mint Press (Act 5)
  const emeraldCaliper = new THREE.Group();
  emeraldCaliper.position.set(0, 4.9, 0.22);
  const caliperBridge = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.28, 0.44),
    palette.emeraldCaliperMat
  );
  emeraldCaliper.add(caliperBridge);
  for (const jx of [-1.52, 1.52]) {
    const jaw = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 1.45, 0.42),
      palette.emeraldCaliperMat
    );
    jaw.position.set(jx, -0.72, 0);
    emeraldCaliper.add(jaw);
  }
  root.add(emeraldCaliper);

  // Zone 3 (Right): Customer Hall Orion Tower + 14d Shutter + Rooftop Radio Spire + DGA Relay + Forged SAML Pass (Acts 3 & 4)
  const spireRig = buildRooftopRadioSpire(palette, textures);
  spireRig.group.position.set(4.8, 0, 0.2);
  root.add(spireRig.group);

  const relayDish = buildDgaRelayDish(palette, textures);
  relayDish.group.scale.setScalar(0.68);
  relayDish.group.position.set(7.6, 0, -0.35);
  root.add(relayDish.group);

  // Exact point-to-point CNAME activation beam from Relay Dish to Spire Emitter
  const cnameBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 1, 12),
    palette.crimsonHookMat
  );
  const beamStart = new THREE.Vector3(7.6 - 0.52, 2.02, -0.35);
  const beamEnd = new THREE.Vector3(4.8, 4.02, 0.2);
  alignBeamBetween(cnameBeam, beamStart, beamEnd);
  root.add(cnameBeam);

  // Floating Forged Golden SAML Pass Card orbiting forward during Act 4
  const goldenSamlPass = new THREE.Group();
  goldenSamlPass.position.set(4.8, 2.3, 1.45);
  const passPlate = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.72, 0.09),
    palette.goldBrassMat
  );
  goldenSamlPass.add(passPlate);
  const passCore = new THREE.Mesh(
    new THREE.BoxGeometry(1.04, 0.58, 0.1),
    palette.crimsonHookMat
  );
  goldenSamlPass.add(passCore);
  const passSeal = buildGoldWaxCrest(palette, 0.17);
  passSeal.rotation.x = Math.PI / 2;
  passSeal.position.set(0.32, -0.1, 0.06);
  goldenSamlPass.add(passSeal);
  root.add(goldenSamlPass);

  const rightPlaque = createFoundryPlaque(
    'ORION-MON-01 · DGA & SAML',
    '14D SLEEP · AVSVMCLOUD',
    '#38bdf8',
    textures,
    2.9,
    0.58
  );
  rightPlaque.position.set(5.2, 0.44, 1.48);
  rightPlaque.rotation.x = -0.22;
  root.add(rightPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 2.3, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.8, 3.2, 0.2);
  root.add(secondaryAnchor);

  const crimsonGear = poisonedPlate.getObjectByName('crimsonHookGear');

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 6.4, 15.8),
    defaultCameraTarget: new THREE.Vector3(0, 2.0, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.2, 0.2),
    update: (elapsedSec) => {
      const s = evaluateSunburstChoreography(elapsedSec);

      // Animate conveyor belt continuously while pipeline is unhardened
      animateConveyorSlats(conveyorRig, s.pipelineHardened ? 0.03 : 0.22, elapsedSec);

      // Act 1: Foundry Ghost hovers, lifts clean plate aside, slides rigged plate onto belt
      ghostRig.group.position.y = 1.05 + Math.sin(elapsedSec * 2.2) * 0.1;
      ghostRig.armPivot.rotation.x = s.plateSwapProgress * (1 - s.pressStampProgress) * 0.42;
      ghostRig.auraRing.rotation.z = elapsedSec * 1.4;

      const swapActive = s.plateSwapProgress * (1 - s.pressStampProgress);
      cleanPlate.position.x = -5.9 - swapActive * 0.85;
      cleanPlate.position.y = 0.9 + swapActive * 0.58;
      poisonedPlate.position.x = -4.6 + s.pressStampProgress * 3.1;
      poisonedPlate.position.y = 2.05 - s.plateSwapProgress * 1.12;
      poisonedPlate.position.z = -0.25 + s.plateSwapProgress * 0.45;
      if (crimsonGear) crimsonGear.rotation.y = elapsedSec * 2.4;

      // Act 2: Royal Mint Wax-Seal Press stamps crate & opens cutaway to reveal crimson gear
      press.ramGroup.position.y = 2.7 - Math.sin(s.pressStampProgress * Math.PI) * 1.12;
      press.waxDisc.scale.setScalar(0.85 + s.pressStampProgress * 0.35);
      press.pressGaugeNeedle.rotation.z = -s.pressStampProgress * 2.1;
      palette.amberWaxMat.emissiveIntensity = 0.4 + s.pressStampProgress * 0.78;

      clockCrate.cutawayDoor.position.x = s.pressStampProgress * 0.92;
      clockCrate.hiddenGear.rotation.z = elapsedSec * 2.2;

      // Act 3: 14-day frosted shutter lifts & rooftop radio spire sends Base32 pulses + CNAME beam
      spireRig.shutterDoor.position.y = 0.98 + s.dormantShutterOpen * 0.92;
      spireRig.waveRings.forEach((ring, idx) => {
        const wavePhase = ((elapsedSec * 0.85 + idx * 0.33) % 1);
        const scale = 0.55 + wavePhase * (0.4 + s.beaconPulseIntensity * 1.15);
        ring.scale.set(scale, scale, 1);
        ring.visible = s.beaconPulseIntensity > 0.06 && !s.pipelineHardened;
      });
      palette.cyanBeaconMat.emissiveIntensity =
        0.3 + s.beaconPulseIntensity * (s.pipelineHardened ? 0.1 : 0.88);
      cnameBeam.visible = s.beaconPulseIntensity > 0.45 && !s.pipelineHardened;

      // Act 4: Forged Golden SAML Pass rises & orbits forward
      goldenSamlPass.visible = s.forgedSealGlow > 0.05 && !s.pipelineHardened;
      goldenSamlPass.rotation.y = Math.sin(elapsedSec * 1.8) * 0.45;
      goldenSamlPass.position.y = 2.25 + s.forgedSealGlow * 0.48;
      goldenSamlPass.scale.setScalar(0.65 + s.forgedSealGlow * 0.4);

      // Act 5: Emerald Verification Caliper clamps down onto Mint Press
      emeraldCaliper.position.y = 5.05 - s.caliperLockProgress * 1.48;
      palette.emeraldCaliperMat.emissiveIntensity =
        0.35 + s.caliperLockProgress * 0.85;

      return {
        glitchIntensity: s.plateSwapProgress * (1 - s.caliperLockProgress) * 0.36,
        magicDustIntensity:
          0.24 + s.beaconPulseIntensity * 0.34 + s.forgedSealGlow * 0.24,
        stasisIntensity: s.pipelineHardened ? 0.68 : 0.18,
        brakeReleaseBoost: s.pressStampProgress * 0.32,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
