import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  ARTEX_STEP_DURATION_SEC,
  evaluateArtexMemoryDiffState,
  type ArtexCutawayMode,
} from '../choreography';
import {
  buildDispatchHubEnvironment,
  buildSignalDisplayChamber,
  createDispatchPbrPalette,
  createDispatchTelemetryScreen,
  disposeStepScene,
} from './pbr-dispatch-assets';

export function buildArtexMemoryDiffScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createDispatchPbrPalette(textures, isSoftwareGl);

  root.add(
    buildDispatchHubEnvironment(
      palette,
      textures,
      24.4,
      13.8,
      'SIGNAL & TELEMETRY DIFF · BASELINE VS. T4 HOLD VS. T1 CHAIN',
      'Left: Clean Baseline · Center: Held T4 Generic Noise · Right: Confirmed T1 Behavioral Lock',
      '#10b981'
    )
  );

  // LEFT: Clean Single-Operator Baseline Chamber (Emerald)
  const cleanChamber = buildSignalDisplayChamber(
    palette,
    textures,
    'CLEAN BASELINE',
    'HUMAN API · MFA OK',
    '#10b981',
    palette.emeraldGlowMat
  );
  cleanChamber.group.position.set(-4.1, 0, 0.45);
  root.add(cleanChamber.group);

  // CENTER: Uncorrelated Noisy T4 Generic Strings (Amber HOLD)
  const holdChamber = buildSignalDisplayChamber(
    palette,
    textures,
    'T4 HOLD NOISE',
    'GENERIC · NO PAGE',
    '#f59e0b',
    palette.amberGlowMat
  );
  holdChamber.group.position.set(0.0, 0, 0.45);
  root.add(holdChamber.group);

  // RIGHT: Correlated T1/T2 Behavioral Chain (Crimson Lock)
  const lockChamber = buildSignalDisplayChamber(
    palette,
    textures,
    'T1 CHAIN LOCK',
    'B1-B6 + T3 CONFIRMED',
    '#f43f5e',
    palette.crimsonGlowMat
  );
  lockChamber.group.position.set(4.1, 0, 0.45);
  root.add(lockChamber.group);

  // Sweeping Overhead Brass Scanner Carriage
  const scannerCarriage = new THREE.Group();
  scannerCarriage.position.set(0, 4.15, 0.45);
  const carriageBody = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.36, 0.8), palette.brassMat);
  scannerCarriage.add(carriageBody);
  const laserMat = palette.skyGlowMat.clone();
  const laserCone = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.48, 2.8, 16, 1, true), laserMat);
  laserCone.position.y = -1.55;
  scannerCarriage.add(laserCone);
  root.add(scannerCarriage);

  const screen = createDispatchTelemetryScreen(
    'MMD-072-2026 TRIAGE COMPARISON (G4 / G5 / G7)',
    [
      'LEFT  (CLEAN): Known API paths · Interactive MFA · 0 SP adds',
      'MID   (T4):    Lone "claude"/"verify" string -> HOLD / Enrich',
      'RIGHT (T1):    B1-B6 + T3 xcai.pro + zzartx01.php -> CONTAIN',
      'POLICY (G8):   90-day IP Alert Decay · 1-year Retro Hunt',
    ],
    '#38bdf8',
    textures,
    4.8,
    1.85
  );
  screen.position.set(0.0, 4.5, -6.4);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.0, 2.05, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.1, 2.05, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.75, 16.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.0, 0.35),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.05, 0.45),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % ARTEX_STEP_DURATION_SEC) + ARTEX_STEP_DURATION_SEC) %
          ARTEX_STEP_DURATION_SEC) /
        ARTEX_STEP_DURATION_SEC;
      const mode: ArtexCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateArtexMemoryDiffState(tNorm, mode);

      scannerCarriage.position.x = st.scannerX;
      laserMat.color.setHex(
        st.phaseIndex === 0 ? 0x10b981 : st.phaseIndex === 1 ? 0xf59e0b : 0xf43f5e
      );

      cleanChamber.core.rotation.y = timeSec * 0.9;
      cleanChamber.halo.rotation.x = timeSec * 0.7;

      holdChamber.core.rotation.y = -timeSec * 1.4;
      holdChamber.halo.rotation.z = timeSec * 1.2;
      holdChamber.coreMat.emissiveIntensity = 0.4 + st.t4HoldGlow * 0.9;

      lockChamber.core.rotation.y = timeSec * 2.4;
      lockChamber.halo.rotation.x = -timeSec * 2.0;
      lockChamber.coreMat.emissiveIntensity = 0.45 + st.t1ChainLockGlow * 1.25;

      return {
        glitchIntensity: st.t1ChainLockGlow * 0.24,
        magicDustIntensity: 0.2 + st.t4HoldGlow * 0.25,
        stasisIntensity: 0.14,
        brakeReleaseBoost: st.t1ChainLockGlow * 0.2,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
