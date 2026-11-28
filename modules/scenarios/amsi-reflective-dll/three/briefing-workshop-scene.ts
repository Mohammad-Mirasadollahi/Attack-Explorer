import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_TIMELINE_DURATION_SEC,
  evaluateAmsiChoreography,
} from '../choreography';
import {
  buildReflectiveHoverDrone,
  buildSixPinFuseBlock,
  buildWorkshopEnvironment,
  createContactShadow,
  createWorkshopPbrPalette,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiBriefingPbrScene(
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createWorkshopPbrPalette(textures);

  root.add(buildWorkshopEnvironment(palette, textures, 18.0, 11.5));

  // Left: X-Ray Inspection Chamber + 6-Pin Side Circuit Box + Watchtower Wire
  const xrayGroup = new THREE.Group();
  xrayGroup.position.set(-3.4, 0, 0.2);
  xrayGroup.add(createContactShadow(2.8, 1.5, textures, 0.44));

  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, 0.72, 1.75),
    palette.conveyorBeltMat
  );
  belt.position.y = 0.36;
  xrayGroup.add(belt);

  // Rear-backed X-ray arch so camera always sees inside the chamber
  const chamberBack = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 2.35, 0.24),
    palette.anodizedSteelMat
  );
  chamberBack.position.set(0, 1.85, -0.78);
  xrayGroup.add(chamberBack);

  const chamberRoof = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.3, 1.85),
    palette.anodizedSteelMat
  );
  chamberRoof.position.set(0, 2.95, 0);
  xrayGroup.add(chamberRoof);

  const hatchPivot = new THREE.Group();
  hatchPivot.position.set(-1.15, 1.75, 0.92);
  const glassHatch = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 1.45, 0.12),
    palette.frostedGlassMat
  );
  glassHatch.position.x = 1.15;
  hatchPivot.add(glassHatch);
  xrayGroup.add(hatchPivot);

  const dropGate = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 1.55, 1.55),
    palette.crimsonThreatMat
  );
  dropGate.position.set(1.25, 2.3, 0);
  xrayGroup.add(dropGate);

  const fuseRig = buildSixPinFuseBlock(palette, false);
  fuseRig.group.position.set(0, 1.15, 0.15);
  fuseRig.jumper.visible = true;
  xrayGroup.add(fuseRig.group);

  // Violet UV Hinge Sensor Beacon (EtwTiLogProtectVM)
  const uvBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 16, 16),
    palette.violetUvMat
  );
  uvBeacon.position.set(-1.18, 3.25, 0.85);
  xrayGroup.add(uvBeacon);

  const xrayPlaque = createWorkshopPlaque(
    'AMSISCANBUFFER X-RAY',
    '6-PIN FUSE BLOCK · ETW-TI',
    '#06b6d4',
    textures,
    2.9,
    0.54
  );
  xrayPlaque.position.set(0, 3.75, -1.6);
  xrayGroup.add(xrayPlaque);
  root.add(xrayGroup);

  // Parcels riding the X-Ray belt
  const greenCrate = new THREE.Mesh(
    new THREE.BoxGeometry(0.74, 0.56, 0.74),
    palette.emeraldSafeMat
  );
  greenCrate.position.set(-6.0, 1.02, 0.2);
  root.add(greenCrate);

  const redCanister = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.72, 16),
    palette.crimsonThreatMat
  );
  redCanister.position.set(-5.8, 1.08, 0.2);
  root.add(redCanister);

  // Overhead Watchtower Wire & Elevated Security Booth
  const watchWire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 6.2, 12),
    palette.cyanXrayMat
  );
  watchWire.rotation.z = Math.PI / 2;
  watchWire.position.set(-0.2, 4.15, -0.2);
  root.add(watchWire);

  // Right: Zero-Kilogram Warehouse Floor Scale + Pneumatic Ceiling Air-Tube + Hovering Drone
  const levGroup = new THREE.Group();
  levGroup.position.set(3.8, 0, 0.2);
  levGroup.add(createContactShadow(2.2, 1.6, textures, 0.42));

  const floorScale = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.22, 2.4),
    palette.anodizedSteelMat
  );
  floorScale.position.y = 0.11;
  levGroup.add(floorScale);

  const scaleReadout = createWorkshopPlaque(
    'FLOOR SCALE: 0.0 KG',
    'NTFS UNTOUCHED · 0 SYSMON 11',
    '#10b981',
    textures,
    2.7,
    0.52
  );
  scaleReadout.position.set(0, 0.7, -1.45);
  levGroup.add(scaleReadout);

  const airTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 2.2, 18),
    palette.frostedGlassMat
  );
  airTube.position.set(0, 4.55, 0);
  levGroup.add(airTube);

  const levRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.35, 0.08, 12, 32),
    palette.violetUvMat
  );
  levRing.rotation.x = Math.PI / 2;
  levRing.position.set(0, 1.35, 0);
  levGroup.add(levRing);

  const drone = buildReflectiveHoverDrone(palette);
  drone.position.set(0, 2.2, 0);
  levGroup.add(drone);

  const levPlaque = createWorkshopPlaque(
    'REFLECTIVE RAM RING',
    'UNBACKED MEM_PRIVATE RWX',
    '#a855f7',
    textures,
    2.9,
    0.54
  );
  levPlaque.position.set(0, 3.75, -1.6);
  levGroup.add(levPlaque);
  root.add(levGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.4, 2.0, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.8, 2.2, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 5.6, 15.2),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.0, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.1, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AMSI_TIMELINE_DURATION_SEC) + AMSI_TIMELINE_DURATION_SEC) %
          AMSI_TIMELINE_DURATION_SEC) /
        AMSI_TIMELINE_DURATION_SEC;
      const s = evaluateAmsiChoreography(t, cutawayMode);

      greenCrate.visible = s.greenCrateVisible;
      greenCrate.position.x = s.greenCrateX;
      redCanister.visible = s.redCanisterVisible;
      redCanister.position.x = s.redCanisterX;
      dropGate.position.y = 2.55 - s.dropGateClosed * 1.15;

      hatchPivot.rotation.y = -s.hatchOpenRad;
      chamberRoof.position.y = 2.95 + s.cutawayAmount * 0.65;

      fuseRig.fuses.forEach((f) => {
        f.visible = s.copperFusesExtracted < 0.92;
        f.position.y = 0.36 + s.copperFusesExtracted * 0.95;
      });
      fuseRig.jumper.visible = s.brassJumperInserted > 0.04;
      fuseRig.jumper.position.y = (1 - s.brassJumperInserted) * 0.95;

      palette.cyanXrayMat.emissiveIntensity = 0.1 + s.watchtowerWireLive * 0.8;
      palette.violetUvMat.emissiveIntensity = 0.25 + s.uvHingeBeacon * 0.95;
      uvBeacon.scale.setScalar(0.85 + s.uvHingeBeacon * 0.4);

      drone.visible = s.airTubeDropProgress > 0.05;
      drone.position.y =
        3.9 - s.airTubeDropProgress * (3.9 - s.droneHoverY);
      drone.rotation.y = s.droneSpinRad;
      drone.scale.setScalar(0.55 + s.droneAssemblyProgress * 0.55);

      return {
        glitchIntensity: s.xrayAlertLevel * 0.38 + s.skipPulseActive * 0.32,
        magicDustIntensity: 0.22 + s.droneAssemblyProgress * 0.38,
        stasisIntensity: s.uvHingeBeacon * 0.45,
        brakeReleaseBoost: s.brassJumperInserted * 0.3,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
