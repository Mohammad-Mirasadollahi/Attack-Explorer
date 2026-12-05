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
  createEnvelopeTexture,
  createGearGeometry,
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

  // LEFT CHAMBER: Clean Single-Operator Baseline (Steady Faceted Emerald Crystal + Brass Gimbal)
  const cleanChamber = buildSignalDisplayChamber(
    palette,
    textures,
    'CLEAN BASELINE',
    '0x10000B000 · MFA OK',
    '#10b981'
  );
  cleanChamber.group.position.set(-4.1, 0, 0.45);
  const cleanCoreMat = palette.emeraldGlowMat.clone();
  const cleanCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), cleanCoreMat);
  cleanChamber.interior.add(cleanCrystal);
  const cleanGimbalOuter = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.04, 10, 26), palette.brassMat);
  cleanChamber.interior.add(cleanGimbalOuter);
  const cleanGimbalInner = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.032, 8, 22), palette.emeraldGlowMat);
  cleanGimbalInner.rotation.y = Math.PI / 2;
  cleanChamber.interior.add(cleanGimbalInner);
  root.add(cleanChamber.group);

  // CENTER CHAMBER: Held Tier T4 Generic Noise (Amber Holding Tray + Floating Generic Slip + Amber Ring)
  const holdChamber = buildSignalDisplayChamber(
    palette,
    textures,
    'T4 HOLD NOISE',
    '0x20000T400 · NO PAGE',
    '#f59e0b'
  );
  holdChamber.group.position.set(0.0, 0, 0.45);
  const holdTray = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.16, 0.92), palette.bronzeMat);
  holdTray.position.y = -0.52;
  holdChamber.interior.add(holdTray);
  const holdSlipTex = createEnvelopeTexture('T4 · HOLD', '"claude" / 404', '#f59e0b', textures);
  const holdSlip = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 0.12, 0.72),
    new THREE.MeshStandardMaterial({ map: holdSlipTex, roughness: 0.65, metalness: 0.05 })
  );
  holdSlip.position.y = -0.05;
  holdChamber.interior.add(holdSlip);
  const holdRingMat = palette.amberGlowMat.clone();
  const holdRing = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.046, 10, 26), holdRingMat);
  holdRing.rotation.x = Math.PI / 2;
  holdChamber.interior.add(holdRing);
  root.add(holdChamber.group);

  // RIGHT CHAMBER: Correlated Tier T1 Chain Lock (3 Meshed Spinning Crimson Extruded Gears + Lockdown Cage)
  const lockChamber = buildSignalDisplayChamber(
    palette,
    textures,
    'T1 CHAIN LOCK',
    '0x30000T100 · B1-B6+T3',
    '#f43f5e'
  );
  lockChamber.group.position.set(4.1, 0, 0.45);
  const lockCoreMat = palette.crimsonGlowMat.clone();
  const gearMain = new THREE.Mesh(createGearGeometry(0.46, 0.37, 14, 0.14, 0.12), lockCoreMat);
  gearMain.position.set(-0.22, -0.1, 0);
  lockChamber.interior.add(gearMain);

  const gearTop = new THREE.Mesh(createGearGeometry(0.32, 0.25, 10, 0.14, 0.08), palette.amberGlowMat);
  gearTop.position.set(0.36, 0.32, 0.04);
  lockChamber.interior.add(gearTop);

  const gearSky = new THREE.Mesh(createGearGeometry(0.3, 0.23, 10, 0.14, 0.08), palette.skyGlowMat);
  gearSky.position.set(0.38, -0.36, -0.04);
  lockChamber.interior.add(gearSky);

  const lockCageRing = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.045, 10, 28), lockCoreMat);
  lockChamber.interior.add(lockCageRing);
  root.add(lockChamber.group);

  // Dual-Rail Overhead Brass Optical Gantry Bridge Spanning All 3 Chambers
  const gantryGroup = new THREE.Group();
  [-0.22, 0.22].forEach((dz) => {
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 12.2, 12), palette.brassMat);
    beam.rotation.z = Math.PI / 2;
    beam.position.set(0, 4.3, 0.45 + dz);
    gantryGroup.add(beam);
  });
  [-6.0, 6.0].forEach((gx) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.45, 0.66), palette.bronzeMat);
    pillar.position.set(gx, 2.225, 0.45);
    gantryGroup.add(pillar);
  });
  root.add(gantryGroup);

  // Wheeled Overhead Brass Optical Scanner Carriage + Soft Additive Scan Beam Cone
  const scannerCarriage = new THREE.Group();
  scannerCarriage.position.set(0, 4.22, 0.45);
  const carriageBody = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.34, 0.78), palette.brassMat);
  scannerCarriage.add(carriageBody);
  const lensHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.24, 16), palette.slateChassisMat);
  lensHousing.position.y = -0.26;
  scannerCarriage.add(lensHousing);

  const laserMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const laserCone = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.92, 2.95, 20, 1, true), laserMat);
  laserCone.position.y = -1.85;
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
    5.0,
    1.9
  );
  screen.position.set(0.0, 4.75, -6.4);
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

      // Left chamber: steady balanced human baseline crystal
      cleanCrystal.rotation.y = timeSec * 0.85;
      cleanGimbalOuter.rotation.x = timeSec * 0.55;
      cleanGimbalInner.rotation.z = -timeSec * 0.65;

      // Center chamber: held amber generic envelope bobbing gently inside tray
      holdSlip.position.y = -0.06 + Math.sin(timeSec * 1.8) * 0.08;
      holdSlip.rotation.y = Math.sin(timeSec * 0.9) * 0.25;
      holdRing.rotation.z = timeSec * 1.1;
      holdRingMat.emissiveIntensity = 0.4 + st.t4HoldGlow * 0.95;

      // Right chamber: interlocked crimson + amber + sky behavioral gears spinning tightly!
      const speed = 1.6 + st.t1ChainLockGlow * 2.2;
      gearMain.rotation.z = timeSec * speed;
      gearTop.rotation.z = -timeSec * speed * 1.35;
      gearSky.rotation.z = -timeSec * speed * 1.35;
      lockCageRing.rotation.y = timeSec * 1.4;
      lockCoreMat.emissiveIntensity = 0.45 + st.t1ChainLockGlow * 1.35;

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
