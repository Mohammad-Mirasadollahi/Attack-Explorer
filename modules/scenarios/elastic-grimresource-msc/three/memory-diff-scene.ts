import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateGrimMemoryDiffState,
  GRIM_STEP_DURATION_SEC,
  type GrimCutawayMode,
} from '../choreography';
import {
  buildSwitchboardHallEnvironment,
  createContactShadow,
  createSwitchboardPbrPalette,
  createSwitchboardPlaque,
  createSwitchboardTelemetryScreen,
  disposeStepScene,
} from './pbr-switchboard-assets';

export function buildGrimMemoryDiffScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createSwitchboardPbrPalette(textures, isSoftwareGl);

  root.add(
    buildSwitchboardHallEnvironment(
      palette,
      textures,
      25.2,
      13.8,
      'MEMORY FORENSICS · CLEAN MMC vs DYNAMIC CLR & DLLHOST RWSECTION',
      'SIGNED SEC_IMAGE (R-X) vs UNBACKED PASTELOADER (256 KB) & RWSECTION (312 KB)',
      '#a855f7'
    )
  );

  // PEDESTAL 1 (LEFT): Clean Signed mmc.exe Baseline (SEC_IMAGE only)
  const leftPedestal = new THREE.Group();
  leftPedestal.position.set(-4.0, 0, 0.45);
  leftPedestal.add(createContactShadow(1.6, 1.2, textures, 0.44));

  const leftBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.72, 1.15, 1.82),
    palette.slateChassisMat
  );
  leftBase.position.y = 0.58;
  leftPedestal.add(leftBase);

  const cleanChamber = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 1.64, 1.06),
    palette.cabinetGlassMat
  );
  cleanChamber.position.set(0, 1.98, 0);
  leftPedestal.add(cleanChamber);

  const cleanSlab = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 1.18, 0.62),
    palette.emeraldLensMat
  );
  cleanSlab.position.set(0, 1.86, 0);
  leftPedestal.add(cleanSlab);

  const leftPlaque = createSwitchboardPlaque(
    'CLEAN MMC BASELINE',
    'SIGNED SEC_IMAGE · NO CLR',
    '#10b981',
    textures,
    2.52,
    0.5
  );
  leftPlaque.position.set(0, 0.58, 0.94);
  leftPedestal.add(leftPlaque);
  root.add(leftPedestal);

  // PEDESTAL 2 (CENTER): Compromised mmc.exe RAM (Unbacked Dynamic CLR PASTELOADER)
  const centerPedestal = new THREE.Group();
  centerPedestal.position.set(0.0, 0, 0.45);
  centerPedestal.add(createContactShadow(1.7, 1.2, textures, 0.46));

  const centerBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.96, 1.15, 1.82),
    palette.slateChassisMat
  );
  centerBase.position.y = 0.58;
  centerPedestal.add(centerBase);

  const clrChamber = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 1.68, 1.08),
    palette.cabinetGlassMat
  );
  clrChamber.position.set(0, 2.0, 0);
  centerPedestal.add(clrChamber);

  const clrMat = palette.crimsonCoreMat.clone();
  const clrOcta = new THREE.Mesh(new THREE.OctahedronGeometry(0.56, 0), clrMat);
  clrOcta.position.set(0, 2.02, 0);
  centerPedestal.add(clrOcta);

  const centerPlaque = createSwitchboardPlaque(
    'UNBACKED CLR IN MMC',
    'PASTELOADER · 0x1E422010000',
    '#e11d48',
    textures,
    2.76,
    0.5
  );
  centerPlaque.position.set(0, 0.58, 0.94);
  centerPedestal.add(centerPlaque);
  root.add(centerPedestal);

  // PEDESTAL 3 (RIGHT): Target dllhost.exe PID 7320 (Shared RwSection Cobalt Strike)
  const rightPedestal = new THREE.Group();
  rightPedestal.position.set(4.0, 0, 0.45);
  rightPedestal.add(createContactShadow(1.6, 1.2, textures, 0.44));

  const rightBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.72, 1.15, 1.82),
    palette.slateChassisMat
  );
  rightBase.position.y = 0.58;
  rightPedestal.add(rightBase);

  const secChamber = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 1.64, 1.06),
    palette.cabinetGlassMat
  );
  secChamber.position.set(0, 1.98, 0);
  rightPedestal.add(secChamber);

  const secMat = palette.amberGlowMat.clone();
  const secVault = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.18, 0.68), secMat);
  secVault.position.set(0, 1.92, 0);
  rightPedestal.add(secVault);

  const rightPlaque = createSwitchboardPlaque(
    'DLLHOST RWSECTION',
    'BEACON 312 KB · 0x21908400000',
    '#f59e0b',
    textures,
    2.52,
    0.5
  );
  rightPlaque.position.set(0, 0.58, 0.94);
  rightPedestal.add(rightPlaque);
  root.add(rightPedestal);

  // Overhead Forensic Comparison Scanner Carriage (starts centered at x=0)
  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.16, 0.24),
    palette.polishedBrassMat
  );
  rail.position.set(0, 3.68, 0.45);
  root.add(rail);

  const scannerCarriage = new THREE.Group();
  scannerCarriage.position.set(0, 3.62, 0.45);
  const carriageHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.34, 0.48),
    palette.violetScanMat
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
  const diffScreen = createSwitchboardTelemetryScreen(
    'MEMORY DIFF · PE-SIEVE & ETW 152',
    [
      'CLEAN:  mmc.exe SEC_IMAGE (R-X / NO CLR)',
      'MMC:    0x1E422010000 PASTELOADER (UNBACKED)',
      'DLLHST: 0x21908400000 RWSECTION (312 KB)',
      'PROOF:  apds.dll + jscript.dll + clr.dll',
    ],
    '#a855f7',
    textures,
    4.35,
    1.84
  );
  diffScreen.position.set(1.65, 4.42, -6.52);
  root.add(diffScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 2.25, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.0, 2.15, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.65, 16.0),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.05, 0.35),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.1, 0.4),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % GRIM_STEP_DURATION_SEC) + GRIM_STEP_DURATION_SEC) %
          GRIM_STEP_DURATION_SEC) /
        GRIM_STEP_DURATION_SEC;
      const mode: GrimCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateGrimMemoryDiffState(tNorm, mode);

      scannerCarriage.position.x = st.scannerX;

      clrOcta.rotation.y = timeSec * 1.4;
      clrOcta.position.y = 2.02 + st.cutawayOpen * 0.22 + Math.sin(timeSec * 2.5) * 0.08;
      clrMat.emissiveIntensity = 0.45 + st.clrMismatchGlow * 1.0;

      secVault.rotation.y = Math.sin(timeSec * 0.8) * 0.25;
      secVault.position.y = 1.92 + st.cutawayOpen * 0.18;
      secMat.emissiveIntensity = 0.42 + st.sectionMismatchGlow * 0.95;

      return {
        glitchIntensity: st.clrMismatchGlow * 0.34,
        magicDustIntensity: 0.22 + st.sectionMismatchGlow * 0.35,
        stasisIntensity: 0.16,
        brakeReleaseBoost: st.sectionMismatchGlow * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
