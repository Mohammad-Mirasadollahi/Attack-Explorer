import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateStuxnetMemoryDiffState,
  STUXNET_STEP_DURATION_SEC,
  type StuxnetCutawayMode,
} from '../choreography';
import {
  buildBrassSplitterShim,
  buildCentrifugeHallEnvironment,
  buildGoldenBlueprintBinder,
  createCentrifugePbrPalette,
  createContactShadow,
  createTelemetryScreen,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-centrifuge-assets';

export function buildStuxnetMemoryDiffScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCentrifugePbrPalette(textures, isSoftwareGl);

  root.add(
    buildCentrifugeHallEnvironment(
      palette,
      textures,
      25.2,
      13.8,
      'FORENSIC SRAM DIFF · GOLDEN BACKUP vs TAMPERED S7-315 & SHIM',
      'OB1 412B -> 548B (UC FC1874) · OB35 + DB890 INJECTED · UNSIGNED s7otbxdx.dll',
      '#a855f7'
    )
  );

  // PEDESTAL 1 (LEFT): Clean Offline Golden STEP 7 Backup
  const leftPedestal = new THREE.Group();
  leftPedestal.position.set(-4.35, 0, 0.45);
  leftPedestal.add(createContactShadow(1.65, 1.25, textures, 0.44));

  const leftBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 1.15, 1.85),
    palette.gunmetalMat
  );
  leftBase.position.y = 0.58;
  leftPedestal.add(leftBase);

  const goldenBinder = buildGoldenBlueprintBinder(palette, textures);
  goldenBinder.position.set(0, 1.15, -0.15);
  goldenBinder.scale.setScalar(0.86);
  leftPedestal.add(goldenBinder);

  const leftPlaque = createWorkshopPlaque(
    'OFFLINE GOLDEN BACKUP',
    'OB1: 412B · OB35: EMPTY',
    '#10b981',
    textures,
    2.55,
    0.5
  );
  leftPlaque.position.set(0, 0.58, 0.96);
  leftPedestal.add(leftPlaque);
  root.add(leftPedestal);

  // PEDESTAL 2 (CENTER): Live Tampered S7-315 SRAM Rack (OB1 548B, OB35, DB890)
  const centerPedestal = new THREE.Group();
  centerPedestal.position.set(0.0, 0, 0.45);
  centerPedestal.add(createContactShadow(1.75, 1.25, textures, 0.46));

  const centerBase = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 1.15, 1.85),
    palette.gunmetalMat
  );
  centerBase.position.y = 0.58;
  centerPedestal.add(centerBase);

  const ob1TamperedMat = palette.crimsonAlertMat.clone();
  const ob35TamperedMat = palette.crimsonAlertMat.clone();
  const db890TamperedMat = palette.amberUsbMat.clone();

  const ob1Block = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 1.42, 0.86),
    ob1TamperedMat
  );
  ob1Block.position.set(-0.88, 1.9, 0);
  centerPedestal.add(ob1Block);

  const ob35Block = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 1.26, 0.86),
    ob35TamperedMat
  );
  ob35Block.position.set(0, 1.82, 0);
  centerPedestal.add(ob35Block);

  const db890Block = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 1.18, 0.86),
    db890TamperedMat
  );
  db890Block.position.set(0.88, 1.78, 0);
  centerPedestal.add(db890Block);

  const centerPlaque = createWorkshopPlaque(
    'LIVE S7-315 SRAM',
    'OB1 548B (UC FC1874) + DB890',
    '#e11d48',
    textures,
    2.78,
    0.5
  );
  centerPlaque.position.set(0, 0.58, 0.96);
  centerPedestal.add(centerPlaque);
  root.add(centerPedestal);

  // PEDESTAL 3 (RIGHT): Engineering Host Proxy Shim (s7otbxdx.dll -> s7otbxsx.dll)
  const rightPedestal = new THREE.Group();
  rightPedestal.position.set(4.35, 0, 0.45);
  rightPedestal.add(createContactShadow(1.65, 1.25, textures, 0.44));

  const rightBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 1.15, 1.85),
    palette.gunmetalMat
  );
  rightBase.position.y = 0.58;
  rightPedestal.add(rightBase);

  const shimRig = buildBrassSplitterShim(palette);
  shimRig.group.position.set(0, 1.95, 0);
  shimRig.group.scale.setScalar(1.28);
  rightPedestal.add(shimRig.group);

  const rightPlaque = createWorkshopPlaque(
    'HOST PROXY SHIM',
    's7otbxdx.dll -> s7otbxsx.dll',
    '#f59e0b',
    textures,
    2.55,
    0.5
  );
  rightPlaque.position.set(0, 0.58, 0.96);
  rightPedestal.add(rightPlaque);
  root.add(rightPedestal);

  // Overhead Forensic Comparison Laser Carriage (starts centered at x=0 for clean t=0 framing)
  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.16, 0.24),
    palette.anodizedSteelMat
  );
  rail.position.set(0, 3.68, 0.45);
  root.add(rail);

  const scannerCarriage = new THREE.Group();
  scannerCarriage.position.set(0, 3.62, 0.45);
  const carriageHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.34, 0.48),
    palette.violetAuditMat
  );
  scannerCarriage.add(carriageHead);

  const laserCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 2.35),
    new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.62,
      side: THREE.DoubleSide,
    })
  );
  laserCurtain.position.y = -1.28;
  scannerCarriage.add(laserCurtain);
  root.add(scannerCarriage);

  // Rear Forensic Diff Telemetry Wall
  const diffScreen = createTelemetryScreen(
    'FORENSIC BLOCK & DLL DIFF MATRIX',
    [
      'OB1:   412B [CLEAN] -> 548B [+UC FC1874]',
      'OB35:  EMPTY        -> 100ms WATCHDOG',
      'DB890: NONE         -> 21s REPLAY BUFFER',
      'HOST:  s7otbxdx.dll [UNSIGNED PROXY SHIM]',
    ],
    '#a855f7',
    textures,
    4.25,
    1.85
  );
  diffScreen.position.set(-2.25, 4.45, -3.55);
  root.add(diffScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 2.15, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.35, 2.05, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.5, 14.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.05, 0.35),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.1, 0.4),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % STUXNET_STEP_DURATION_SEC) + STUXNET_STEP_DURATION_SEC) %
          STUXNET_STEP_DURATION_SEC) /
        STUXNET_STEP_DURATION_SEC;
      const mode: StuxnetCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateStuxnetMemoryDiffState(tNorm, mode);

      // Sweep overhead comparison scanner carriage across all 3 pedestals
      scannerCarriage.position.x = st.scannerX;

      // Pulse mismatch intensity on tampered S7-315 SRAM blocks
      ob1TamperedMat.emissiveIntensity = 0.45 + st.plcMismatchGlow * 0.95;
      ob35TamperedMat.emissiveIntensity = 0.45 + st.plcMismatchGlow * 0.95;
      db890TamperedMat.emissiveIntensity = 0.4 + st.plcMismatchGlow * 0.85;
      ob1Block.position.y = 1.9 + st.cutawayOpen * 0.24;
      ob35Block.position.y = 1.82 + st.cutawayOpen * 0.18;

      // Highlight brass proxy shim mismatch
      shimRig.ringMat.emissiveIntensity = 0.3 + st.shimMismatchGlow * 1.05;
      shimRig.group.rotation.y = timeSec * 0.45;

      return {
        glitchIntensity: st.plcMismatchGlow * 0.32,
        magicDustIntensity: 0.22 + st.shimMismatchGlow * 0.35,
        stasisIntensity: 0.15,
        brakeReleaseBoost: st.shimMismatchGlow * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
