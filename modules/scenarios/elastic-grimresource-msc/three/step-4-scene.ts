import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateGrimStep4State,
  GRIM_STEP_DURATION_SEC,
  type GrimCutawayMode,
} from '../choreography';
import {
  buildClockworkFoldingPress,
  buildCourierSurrogateBooth,
  buildDirectionalBeamRig,
  buildSwitchboardHallEnvironment,
  buildWatchtowerLensRig,
  createSwitchboardPbrPalette,
  createSwitchboardTelemetryScreen,
  disposeStepScene,
} from './pbr-switchboard-assets';

const _boothAim = new THREE.Vector3();

export function buildGrimStep4Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createSwitchboardPbrPalette(textures, isSoftwareGl);

  root.add(
    buildSwitchboardHallEnvironment(
      palette,
      textures,
      24.2,
      13.8,
      'STEP #4 · RWSECTION COURIER BOOTH INJECTION & WATCHTOWER HUNT',
      'mmc.exe -> NtMapViewOfSection -> dllhost.exe (PID 7320) · KQL & CVE-2024-43572',
      '#10b981'
    )
  );

  // LEFT: Clockwork Press Source (PASTELOADER inside mmc.exe PID 6148)
  const press = buildClockworkFoldingPress(palette, textures);
  press.group.position.set(-4.1, 0, 0.4);
  press.group.scale.setScalar(0.96);
  root.add(press.group);

  // CENTER: Sealed Courier Surrogate Booth (dllhost.exe PID 7320)
  const booth = buildCourierSurrogateBooth(palette, textures);
  booth.group.position.set(0.15, 0, 0.35);
  booth.group.scale.setScalar(1.06);
  root.add(booth.group);

  // Overhead Brass Transfer Gantry Bridge linking Press -> Courier Booth
  for (const rz of [0.22, 0.54]) {
    const rail = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 4.35, 14),
      palette.polishedBrassMat
    );
    rail.rotation.z = Math.PI / 2;
    rail.position.set(-1.95, 2.92, rz);
    root.add(rail);
  }
  for (const sx of [-3.35, -0.75]) {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.075, 2.92, 12),
      palette.castIronMat
    );
    post.position.set(sx, 1.46, 0.22);
    root.add(post);
  }

  // Forward-flowing RwSection signal beam along bridge
  const transferBeam = buildDirectionalBeamRig(
    new THREE.Vector3(-3.35, 2.72, 0.38),
    new THREE.Vector3(-0.75, 2.38, 0.38),
    0xf43f5e,
    0.042,
    3
  );
  root.add(transferBeam.group);

  // Composite Sliding Crimson Twin-Lock Payload Crate suspended from rolling trolley
  const payloadGroup = new THREE.Group();
  const trolley = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.16, 0.48),
    palette.agedBronzeMat
  );
  trolley.position.y = 0.56;
  payloadGroup.add(trolley);

  for (const hx of [-0.18, 0.18]) {
    const hanger = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.32, 8),
      palette.brushedSteelMat
    );
    hanger.position.set(hx, 0.38, 0);
    payloadGroup.add(hanger);
  }

  const payloadMat = palette.crimsonCoreMat.clone();
  const crateBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.64, 0.56),
    payloadMat
  );
  crateBody.position.y = 0.04;
  payloadGroup.add(crateBody);

  for (const bx of [-0.26, 0.26]) {
    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.68, 0.6),
      palette.polishedBrassMat
    );
    strap.position.set(bx, 0.04, 0);
    payloadGroup.add(strap);
  }
  payloadGroup.position.set(-3.35, 2.36, 0.38);
  root.add(payloadGroup);

  // RIGHT: Brass Watchtower Optical Inspection Rig (Sysmon EID 7/10 + KQL + MSRC Patch)
  const watchtower = buildWatchtowerLensRig(palette, textures, 4.4);
  watchtower.group.position.set(4.15, 0, 0.65);
  root.add(watchtower.group);

  // Rear Telemetry Screen
  const screen = createSwitchboardTelemetryScreen(
    'SYSMON EID 10 & KQL HUNT · CONTAINED',
    [
      'SRC:   mmc.exe (6148) -> dllhost.exe (7320)',
      'MAP:   NtMapViewOfSection (RwSection 312 KB)',
      'TRIAD: apds.dll + jscript.dll + clr.dll HIT',
      'FIX:   MSRC CVE-2024-43572 + BLOCK .MSC',
    ],
    '#10b981',
    textures,
    4.2,
    1.82
  );
  screen.position.set(1.65, 4.42, -6.52);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.15, 2.95, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.15, 2.95, 0.65);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.95, 15.8),
    defaultCameraTarget: new THREE.Vector3(0.05, 2.2, 0.35),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.15, 2.5, 0.35),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % GRIM_STEP_DURATION_SEC) + GRIM_STEP_DURATION_SEC) %
          GRIM_STEP_DURATION_SEC) /
        GRIM_STEP_DURATION_SEC;
      const mode: GrimCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateGrimStep4State(tNorm, mode);

      press.rollerTop.rotation.x = timeSec * 3.4;
      press.rollerBottom.rotation.x = -timeSec * 3.4;
      press.gearTop.rotation.x = timeSec * 3.4;
      press.gearBottom.rotation.x = -timeSec * 3.4;
      press.airborneCore.rotation.y = timeSec * 1.6;
      press.coreHaloA.rotation.z = timeSec * 1.9;
      press.coreHaloB.rotation.x = -timeSec * 1.4;

      // Phase 1: Shared RwSection crimson crate glides along overhead gantry bridge into dllhost booth
      transferBeam.setProgress(st.lockerTransferProgress, timeSec);
      payloadGroup.position.x = -3.35 + st.lockerTransferProgress * 3.45;
      payloadGroup.position.y = 2.36 - st.lockerTransferProgress * 0.24;
      payloadGroup.visible = st.lockerTransferProgress < 0.94;
      payloadMat.emissiveIntensity = 0.55 + st.lockerTransferProgress * 0.75;

      // Phase 2: Booth door opens in cutaway, real twin locker ignites crimson, roof radio mast pulses
      booth.doorPivot.rotation.y = -st.cutawayOpen * 1.38;
      const landed = st.lockerTransferProgress > 0.72;
      booth.lockerMat.color.setHex(landed ? 0xf43f5e : 0x38bdf8);
      booth.lockerMat.emissive.setHex(landed ? 0xe11d48 : 0x0284c7);
      booth.lockerMat.emissiveIntensity = 0.45 + st.beaconPulse * 0.95;
      booth.antennaLampMat.color.setHex(landed ? 0xf43f5e : 0x10b981);
      booth.antennaLampMat.emissive.setHex(landed ? 0xe11d48 : 0x059669);
      booth.antennaLampMat.emissiveIntensity = landed
        ? 0.85 + Math.sin(timeSec * 11) * 0.45
        : 0.4;

      booth.radioWaves.forEach((wave, idx) => {
        const mat = wave.material as THREE.MeshBasicMaterial;
        if (!landed) {
          mat.opacity = 0;
          return;
        }
        const phase = ((timeSec * 0.95 + idx / 3) % 1 + 1) % 1;
        wave.scale.setScalar(0.55 + phase * 3.4);
        wave.position.y = 4.82 + phase * 0.38;
        mat.opacity = (1 - phase) * 0.72;
      });

      // Phase 3: Watchtower optical turret sweeps & locks emerald beam squarely onto compromised booth
      const sweepY = THREE.MathUtils.lerp(
        2.9 + Math.sin(timeSec * 1.5) * 0.6,
        2.15,
        st.watchtowerSweep
      );
      _boothAim.set(0.15, sweepY, 0.35);
      watchtower.turretHead.lookAt(_boothAim);
      watchtower.beamCone.visible = st.watchtowerSweep > 0.05;
      watchtower.beamMat.opacity = 0.16 + st.watchtowerSweep * 0.32;
      watchtower.lensMat.emissiveIntensity = 0.5 + st.watchtowerSweep * 1.15;

      return {
        glitchIntensity: landed ? 0.32 : 0.1,
        magicDustIntensity: 0.2 + st.beaconPulse * 0.34,
        stasisIntensity: st.watchtowerSweep * 0.28,
        brakeReleaseBoost: st.watchtowerSweep * 0.42,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
