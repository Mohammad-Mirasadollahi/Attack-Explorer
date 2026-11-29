import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_STEP_DURATION_SEC,
  evaluateAmsiMemoryDiffState,
  type AmsiCutawayMode,
} from '../choreography';
import {
  buildReflectiveHoverDrone,
  buildSixPinFuseBlock,
  buildWorkshopEnvironment,
  createContactShadow,
  createTelemetryScreen,
  createWorkshopPbrPalette,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiMemoryDiffScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createWorkshopPbrPalette(textures, isSoftwareGl);

  root.add(
    buildWorkshopEnvironment(
      palette,
      textures,
      24.4,
      13.6,
      'MEMORY FORENSICS · CLEAN DISK VS. DIRTY COW RAM & UNBACKED PE',
      '0x7FF9C2142840 (B8 57 00 07 80 C3) · 0x000001E4A2100000 (184 KB RWX · FILEOBJECT NULL)',
      '#10b981'
    )
  );

  // Overhead steel rail track guiding the sweeping crimson comparison laser carriage
  const railBeam = new THREE.Mesh(
    new THREE.BoxGeometry(12.8, 0.2, 0.28),
    palette.gunmetalMat
  );
  railBeam.position.set(0, 4.58, -0.35);
  root.add(railBeam);

  for (const sx of [-6.25, 6.25]) {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 4.6, 0.28),
      palette.gunmetalMat
    );
    leg.position.set(sx, 2.3, -0.35);
    root.add(leg);
  }

  // LEFT PEDESTAL: Clean On-Disk System32\amsi.dll Vault Cassette (6 Intact Copper Fuses)
  const leftPedestal = new THREE.Group();
  leftPedestal.position.set(-4.35, 0, 0.25);
  leftPedestal.add(createContactShadow(2.25, 1.7, textures, 0.46));

  const leftBase = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 1.18, 2.55),
    palette.gunmetalMat
  );
  leftBase.position.y = 0.59;
  leftPedestal.add(leftBase);

  const leftCap = new THREE.Mesh(
    new THREE.BoxGeometry(3.74, 0.14, 2.68),
    palette.anodizedSteelMat
  );
  leftCap.position.y = 1.24;
  leftPedestal.add(leftCap);

  const cleanRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.4, 0.06, 12, 32),
    palette.emeraldSafeMat
  );
  cleanRing.rotation.x = Math.PI / 2;
  cleanRing.position.y = 1.34;
  leftPedestal.add(cleanRing);

  const cleanFuses = buildSixPinFuseBlock(palette, false, textures);
  cleanFuses.group.position.set(0, 1.52, 0);
  cleanFuses.group.scale.setScalar(1.06);
  leftPedestal.add(cleanFuses.group);

  const leftScreen = createTelemetryScreen(
    '1 · CLEAN ON-DISK RX',
    [
      'C:\\Windows\\System32\\amsi.dll',
      'HEX: 4C 8B DC 49 89 5B',
      'MEM_IMAGE · SHARED (RX 0x20)',
      'VERDICT: 6 INTACT FUSES',
    ],
    '#10b981',
    textures,
    3.15,
    1.55
  );
  leftScreen.position.set(0, 3.15, -2.35);
  leftPedestal.add(leftScreen);
  root.add(leftPedestal);

  // CENTER PEDESTAL: Dirty Copy-on-Write Patched Page (Engraved 6-Pin Brass Jumper)
  const centerPedestal = new THREE.Group();
  centerPedestal.position.set(0.0, 0, 0.25);
  centerPedestal.add(createContactShadow(2.25, 1.7, textures, 0.46));

  const centerBase = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 1.18, 2.55),
    palette.gunmetalMat
  );
  centerBase.position.y = 0.59;
  centerPedestal.add(centerBase);

  const centerCap = new THREE.Mesh(
    new THREE.BoxGeometry(3.74, 0.14, 2.68),
    palette.anodizedSteelMat
  );
  centerCap.position.y = 1.24;
  centerPedestal.add(centerCap);

  const dirtyBeaconMat = palette.amberRwxMat.clone();
  const dirtyRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.4, 0.065, 12, 32),
    dirtyBeaconMat
  );
  dirtyRing.rotation.x = Math.PI / 2;
  dirtyRing.position.y = 1.34;
  centerPedestal.add(dirtyRing);

  const patchedFuses = buildSixPinFuseBlock(palette, true, textures);
  patchedFuses.group.position.set(0, 1.52, 0);
  patchedFuses.group.scale.setScalar(1.06);
  centerPedestal.add(patchedFuses.group);

  const centerScreen = createTelemetryScreen(
    '2 · DIRTY COW PRIVATE RAM',
    [
      'VA: 0x7FF9C2142840 (PID 5412)',
      'HEX: B8 57 00 07 80 C3',
      'ASM: mov eax, E_INVALIDARG; ret',
      'VERDICT: RESTORED RX · DIRTY',
    ],
    '#f59e0b',
    textures,
    3.15,
    1.55
  );
  centerScreen.position.set(0, 3.15, -2.35);
  centerPedestal.add(centerScreen);
  root.add(centerPedestal);

  // RIGHT PEDESTAL: Unbacked MEM_PRIVATE RWX Reflective Drone (FileObject = NULL)
  const rightPedestal = new THREE.Group();
  rightPedestal.position.set(4.35, 0, 0.25);
  rightPedestal.add(createContactShadow(2.25, 1.7, textures, 0.46));

  const rightBase = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 1.18, 2.55),
    palette.darkChassisMat
  );
  rightBase.position.y = 0.59;
  rightPedestal.add(rightBase);

  const rightCap = new THREE.Mesh(
    new THREE.BoxGeometry(3.74, 0.14, 2.68),
    palette.gunmetalMat
  );
  rightCap.position.y = 1.24;
  rightPedestal.add(rightCap);

  const unbackedRingMat = palette.crimsonThreatMat.clone();
  const unbackedRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.4, 0.065, 12, 32),
    unbackedRingMat
  );
  unbackedRing.rotation.x = Math.PI / 2;
  unbackedRing.position.y = 1.34;
  rightPedestal.add(unbackedRing);

  const hoverDrone = buildReflectiveHoverDrone(palette);
  hoverDrone.group.scale.setScalar(0.86);
  hoverDrone.group.position.set(0, 2.3, 0);
  rightPedestal.add(hoverDrone.group);

  const rightScreen = createTelemetryScreen(
    '3 · UNBACKED MEM_PRIVATE RWX',
    [
      'VA: 0x000001E4A2100000 (184KB)',
      'HEX: 4D 5A 90 00 (MZ/PE)',
      'HEAP: 0x000001E4A2150000 (96KB)',
      'VERDICT: FILEOBJECT = NULL',
    ],
    '#e11d48',
    textures,
    3.15,
    1.55
  );
  rightScreen.position.set(0, 3.15, -2.35);
  rightPedestal.add(rightScreen);
  root.add(rightPedestal);

  // Sweeping Forensic Crimson Comparison Laser Carriage suspended from overhead rail (x=0 at t=0)
  const scannerGantry = new THREE.Group();
  const trolley = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.34, 0.46),
    palette.anodizedSteelMat
  );
  trolley.position.set(0, 4.54, -0.35);
  scannerGantry.add(trolley);

  const gantryArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.22, 2.7),
    palette.anodizedSteelMat
  );
  gantryArm.position.set(0, 4.35, 0.22);
  scannerGantry.add(gantryArm);

  const laserEmitter = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.16, 2.48),
    palette.crimsonThreatMat
  );
  laserEmitter.position.set(0, 4.18, 0.25);
  scannerGantry.add(laserEmitter);

  const scanBeamMat = new THREE.MeshBasicMaterial({
    color: 0xe11d48,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
  });
  const scanSheet = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 3.35, 2.62),
    scanBeamMat
  );
  scanSheet.position.set(0, 2.44, 0.25);
  scannerGantry.add(scanSheet);
  root.add(scannerGantry);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.8, 1.85, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.35, 2.95, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.7, 14.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 1.95, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.0, 0.25),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const mode: AmsiCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateAmsiMemoryDiffState(tNorm, mode);

      scannerGantry.position.x = st.scannerX;
      dirtyBeaconMat.emissiveIntensity = 0.26 + st.dirtyHighlight * 0.98;
      unbackedRingMat.emissiveIntensity = 0.26 + st.unbackedHighlight * 0.98;

      hoverDrone.group.rotation.y = st.droneSpinRad;
      hoverDrone.gearRing.rotation.z = -st.droneSpinRad * 1.4;
      hoverDrone.group.position.y = 2.3 + Math.sin(timeSec * 3.0) * 0.1;

      return {
        glitchIntensity: Math.max(st.dirtyHighlight, st.unbackedHighlight) * 0.34,
        magicDustIntensity: 0.22 + st.unbackedHighlight * 0.36,
        stasisIntensity: st.dirtyHighlight * 0.35,
        brakeReleaseBoost: st.unbackedHighlight * 0.28,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
