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
  buildSwitchboardHallEnvironment,
  buildWatchtowerLensRig,
  createSwitchboardPbrPalette,
  createSwitchboardTelemetryScreen,
  disposeStepScene,
} from './pbr-switchboard-assets';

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

  // LEFT: Clockwork Press Source (PASTELOADER inside mmc.exe)
  const press = buildClockworkFoldingPress(palette, textures);
  press.group.position.set(-4.1, 0, 0.4);
  press.group.scale.setScalar(0.95);
  root.add(press.group);

  // CENTER: Sealed Courier Surrogate Booth (dllhost.exe PID 7320)
  const booth = buildCourierSurrogateBooth(palette, textures);
  booth.group.position.set(0.15, 0, 0.35);
  booth.group.scale.setScalar(1.08);
  root.add(booth.group);

  // Sliding shared twin-locker payload crate (RwSection mapping bridge)
  const payloadMat = palette.crimsonCoreMat.clone();
  const payloadCrate = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.68, 0.68),
    payloadMat
  );
  payloadCrate.position.set(-3.1, 2.25, 0.38);
  root.add(payloadCrate);

  // Overhead transfer rail linking Press to Courier Booth
  const bridgeRail = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 4.15, 14),
    palette.skySignalMat
  );
  bridgeRail.rotation.z = Math.PI / 2;
  bridgeRail.position.set(-1.95, 2.25, 0.38);
  root.add(bridgeRail);

  // RIGHT: Watchtower Optical Inspection Rig (Sysmon EID 7/10 + MSRC Patch)
  const watchtower = buildWatchtowerLensRig(palette, textures);
  watchtower.group.position.set(4.15, 0, 0.65);
  watchtower.group.rotation.y = -1.25;
  root.add(watchtower.group);

  const inspectBeamMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.56,
  });
  const inspectBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.32, 4.2, 14),
    inspectBeamMat
  );
  inspectBeam.rotation.z = Math.PI / 2;
  inspectBeam.position.set(2.15, 2.55, 0.5);
  inspectBeam.visible = false;
  root.add(inspectBeam);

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
  primaryAnchor.position.set(0.15, 2.72, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.15, 2.85, 0.65);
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
      press.airborneCore.rotation.y = timeSec * 1.6;

      // Phase 1: Shared RwSection payload glides from mmc press into dllhost booth
      payloadCrate.position.x = -3.4 + st.lockerTransferProgress * 3.55;
      payloadCrate.position.y = 2.25 - st.lockerTransferProgress * 0.48;
      payloadCrate.rotation.y = timeSec * 2.1;
      payloadCrate.visible = st.lockerTransferProgress < 0.96;

      // Phase 2: Booth door opens in cutaway, twin locker ignites crimson, radio beacon pulses
      booth.doorPivot.rotation.y = -st.cutawayOpen * 1.38;
      const landed = st.lockerTransferProgress > 0.72;
      booth.lockerMat.color.setHex(landed ? 0xf43f5e : 0x38bdf8);
      booth.lockerMat.emissive.setHex(landed ? 0xe11d48 : 0x0284c7);
      booth.lockerMat.emissiveIntensity = 0.45 + st.beaconPulse * 0.95;
      booth.antennaLampMat.color.setHex(landed ? 0xf43f5e : 0x10b981);
      booth.antennaLampMat.emissive.setHex(landed ? 0xe11d48 : 0x059669);
      booth.antennaLampMat.emissiveIntensity = landed
        ? 0.75 + Math.sin(timeSec * 11) * 0.45
        : 0.4;

      // Phase 3: Watchtower lens locks green detection beam onto compromised booth
      inspectBeam.visible = st.watchtowerSweep > 0.05;
      inspectBeamMat.opacity = 0.24 + st.watchtowerSweep * 0.56;
      watchtower.lensMat.emissiveIntensity = 0.5 + st.watchtowerSweep * 0.95;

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
