import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AUKILL_STEP_DURATION_SEC,
  evaluateAukillMemoryDiffState,
} from '../choreography';
import {
  buildBrassEmergencyWrench,
  buildReactorEnvironment,
  createContactShadow,
  createMonitorDisplay,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
} from './pbr-reactor-assets';

export function buildAukillMemoryDiffScene(
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createReactorPbrPalette(textures, isSoftwareGl);

  root.add(
    buildReactorEnvironment(
      palette,
      textures,
      15.8,
      11.0,
      'MEMORY FORENSICS · RING 0 BYOVD VS HVCI BLOCKLIST',
      '0xFFFFF80541200000 LOADED (PPL OFF) VS 0xFFFFF80109A00000 (0xC0000428)'
    )
  );

  // Left Plinth: Vulnerable Open Ring 0 Reactor Shaft with Loaded PROCEXP152.SYS
  const leftGroup = new THREE.Group();
  leftGroup.position.set(-3.35, 0, 0.25);
  leftGroup.add(createContactShadow(1.9, 1.55, textures, 0.45));

  const leftBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.72, 1.9, 0.56, 24),
    palette.darkConcreteMat
  );
  leftBase.position.y = 0.28;
  leftGroup.add(leftBase);

  const leftShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(1.52, 1.65, 0.52, 24),
    palette.gunmetalMat
  );
  leftShaft.position.y = 0.82;
  leftShaft.castShadow = true;
  leftGroup.add(leftShaft);

  const leftWell = new THREE.Mesh(
    new THREE.CylinderGeometry(1.22, 1.22, 0.45, 24),
    palette.darkChassisMat
  );
  leftWell.position.y = 0.88;
  leftGroup.add(leftWell);

  const leftRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.16, 0.085, 10, 28),
    palette.crimsonSurgeMat
  );
  leftRing.rotation.x = Math.PI / 2;
  leftRing.position.y = 1.12;
  leftGroup.add(leftRing);

  const leftWrench = buildBrassEmergencyWrench(palette);
  leftWrench.scale.setScalar(1.06);
  leftWrench.position.set(0, 1.72, 0);
  leftWrench.rotation.z = 0.42;
  leftGroup.add(leftWrench);

  const leftMonitor = createMonitorDisplay(
    'RING 0 BREACHED (DSE ONLY)',
    ['0xFFFFF80541200000 R-X 48K', 'HEX: 3C 00 35 83 04 00 35 83', '0xFFFFC28910440000 PPL OFF', 'RESULT: EDR BLINDED'],
    '#e11d48',
    textures,
    2.1,
    1.1
  );
  leftMonitor.position.set(0, 2.98, -1.75);
  leftGroup.add(leftMonitor);

  const leftPlaque = createReactorPlaque(
    'VULNERABLE RING 0 SHAFT',
    'PROCEXP152.SYS LOADED · PPL BYPASSED',
    '#e11d48',
    textures,
    3.05,
    0.54
  );
  leftPlaque.position.set(0, 3.88, -1.65);
  leftGroup.add(leftPlaque);
  root.add(leftGroup);

  // Right Plinth: Hardened Sealed HVCI Recall Shaft Blocking Load Pre-Ring-0
  const rightGroup = new THREE.Group();
  rightGroup.position.set(3.35, 0, 0.25);
  rightGroup.add(createContactShadow(1.9, 1.55, textures, 0.45));

  const rightBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.72, 1.9, 0.56, 24),
    palette.darkConcreteMat
  );
  rightBase.position.y = 0.28;
  rightGroup.add(rightBase);

  const rightShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(1.52, 1.65, 0.52, 24),
    palette.gunmetalMat
  );
  rightShaft.position.y = 0.82;
  rightShaft.castShadow = true;
  rightGroup.add(rightShaft);

  // Heavy Emerald HVCI Recall Cap locked tight across the shaft mouth
  const sealedCap = new THREE.Mesh(
    new THREE.CylinderGeometry(1.48, 1.54, 0.36, 24),
    palette.emeraldShutterMat
  );
  sealedCap.position.y = 1.26;
  sealedCap.castShadow = true;
  rightGroup.add(sealedCap);

  const lockCollar = new THREE.Mesh(
    new THREE.TorusGeometry(1.52, 0.08, 10, 28),
    palette.hazardStripeMat
  );
  lockCollar.rotation.x = Math.PI / 2;
  lockCollar.position.y = 1.12;
  rightGroup.add(lockCollar);

  // Bright Armored Sapphire Watchtower Turret standing intact above the sealed shaft
  const turretBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.52, 0.32, 16),
    palette.brushedSteelMat
  );
  turretBase.position.y = 1.62;
  rightGroup.add(turretBase);

  const rightBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 18, 16),
    palette.sapphireBeaconMat
  );
  rightBeacon.position.y = 2.08;
  rightGroup.add(rightBeacon);

  const beaconHalo = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.04, 8, 24),
    palette.sapphireBeaconMat
  );
  beaconHalo.rotation.x = Math.PI / 2;
  beaconHalo.position.y = 2.08;
  rightGroup.add(beaconHalo);

  const rightMonitor = createMonitorDisplay(
    'HVCI VTL1 SEALED',
    ['0xFFFFF80109A00000 R-- 32K', 'HEX: HVCI_BLOCK_0xC00', 'ERR: 0xC0000428 EID 3077', 'RESULT: PPL EDR ARMED'],
    '#10b981',
    textures,
    2.1,
    1.1
  );
  rightMonitor.position.set(0, 2.98, -1.75);
  rightGroup.add(rightMonitor);

  const rightPlaque = createReactorPlaque(
    'HVCI + DRIVER BLOCKLIST',
    'STATUS_INVALID_IMAGE_HASH · EID 3077',
    '#10b981',
    textures,
    3.05,
    0.54
  );
  rightPlaque.position.set(0, 3.88, -1.65);
  rightGroup.add(rightPlaque);
  root.add(rightGroup);

  // Overhead Rear-Cantilevered Golden Forensic Inspection Gantry
  const gantryRail = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.24, 0.3),
    palette.gunmetalMat
  );
  gantryRail.position.set(0, 4.45, -0.95);
  root.add(gantryRail);

  for (const gx of [-5.2, 5.2]) {
    const stanchion = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 4.5, 0.34),
      palette.gunmetalMat
    );
    stanchion.position.set(gx, 2.25, -0.95);
    root.add(stanchion);
  }

  const scannerCarriage = new THREE.Group();
  scannerCarriage.position.set(0, 4.3, 0.25);

  const arm = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.24, 1.45),
    palette.brassWrenchMat
  );
  arm.position.set(0, 0.12, -0.58);
  scannerCarriage.add(arm);

  const head = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.26, 0.48),
    palette.amberIndicatorMat
  );
  scannerCarriage.add(head);

  const laserMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.32,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const laserCurtain = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 3.6), laserMat);
  laserCurtain.position.y = -1.92;
  laserCurtain.renderOrder = 4;
  scannerCarriage.add(laserCurtain);
  root.add(scannerCarriage);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.35, 1.9, 0.25);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.35, 1.9, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.7, 11.4),
    defaultCameraTarget: new THREE.Vector3(0, 1.9, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.0, 0.25),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AUKILL_STEP_DURATION_SEC) + AUKILL_STEP_DURATION_SEC) %
          AUKILL_STEP_DURATION_SEC) /
        AUKILL_STEP_DURATION_SEC;
      const s = evaluateAukillMemoryDiffState(t, cutawayMode);

      scannerCarriage.position.x =
        Math.sin(s.forensicSweepProgress * Math.PI * 1.5) * 3.35;
      leftWrench.rotation.y = elapsedSec * 1.35;
      leftWrench.position.y = 1.72 + s.cutawayOpen * 0.28;
      palette.crimsonSurgeMat.emissiveIntensity = 0.35 + s.leftBypassGlow * 0.9;
      palette.emeraldShutterMat.emissiveIntensity = 0.3 + s.rightBlockGlow * 0.78;
      rightBeacon.position.y = 2.08 + Math.sin(elapsedSec * 2.4) * 0.08;
      beaconHalo.rotation.z = elapsedSec * 1.6;

      return {
        glitchIntensity: s.leftBypassGlow * 0.34,
        magicDustIntensity: 0.22 + s.forensicSweepProgress * 0.34,
        stasisIntensity: 0.2 + s.rightBlockGlow * 0.35,
        brakeReleaseBoost: s.rightBlockGlow * 0.26,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
