import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateStuxnetBriefingState,
  type StuxnetCutawayMode,
} from '../choreography';
import {
  buildBrassSplitterShim,
  buildCentrifugeHallEnvironment,
  buildEngineeringConsole,
  buildGoldenBlueprintBinder,
  buildOperatorGaugeBalcony,
  buildS7ControllerCabinet,
  buildSpinningCentrifugeRotor,
  buildUsbThumbDrive,
  createCentrifugePbrPalette,
  createTelemetryScreen,
  disposeStepScene,
} from './pbr-centrifuge-assets';

export function buildStuxnetBriefingPbrScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCentrifugePbrPalette(textures, isSoftwareGl);

  root.add(
    buildCentrifugeHallEnvironment(
      palette,
      textures,
      26.4,
      14.8,
      'INDUSTRIAL CENTRIFUGE HALL · 5-ACT AUDIT FILM',
      'USB AIR-GAP -> s7otbxdx.dll SHIM -> S7-315 OB1/OB35 -> 21s DB890 REPLAY',
      '#0f766e'
    )
  );

  // LEFT: Air-Gapped Engineering Console + Contractor USB Thumb Drive
  const engConsole = buildEngineeringConsole(palette, textures);
  engConsole.group.position.set(-6.1, 0, 1.05);
  engConsole.group.rotation.y = 0.24;
  root.add(engConsole.group);

  const usbDrive = buildUsbThumbDrive(palette);
  usbDrive.position.set(-4.8, 1.68, 1.38);
  root.add(usbDrive);

  // CENTER-LEFT: Copper Trunk Cable + Hollow Brass Splitter Shim (s7otbxdx.dll)
  const cableMat = palette.copperCableMat.clone();
  const trunkCable = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 4.1, 16),
    cableMat
  );
  trunkCable.rotation.z = Math.PI / 2;
  trunkCable.position.set(-2.95, 1.92, 0.32);
  root.add(trunkCable);

  const shimRig = buildBrassSplitterShim(palette);
  shimRig.group.position.set(-2.95, 3.15, 0.32);
  root.add(shimRig.group);

  // CENTER: S7-315 Controller Cabinet with Cutaway Door & OB1/OB35/DB890 SRAM Cards
  const s7Cabinet = buildS7ControllerCabinet(palette, textures);
  s7Cabinet.group.position.set(-0.35, 0, 0.18);
  root.add(s7Cabinet.group);

  // S7comm copper wire to centrifuge rotor
  const rotorCable = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 3.2, 14),
    palette.copperCableMat
  );
  rotorCable.rotation.z = Math.PI / 2;
  rotorCable.position.set(1.95, 1.42, 0.18);
  root.add(rotorCable);

  // CENTER-RIGHT: Tall Spinning Silver Centrifuge Rotor Cascade Column
  const rotorRig = buildSpinningCentrifugeRotor(palette, textures);
  rotorRig.group.position.set(3.55, 0, 0.22);
  root.add(rotorRig.group);

  // FAR-RIGHT: Elevated Operator Gauge Balcony + 21-Second Magnetic Tape Reel
  const balcony = buildOperatorGaugeBalcony(palette, textures);
  balcony.group.position.set(6.75, 0, -0.85);
  balcony.group.rotation.y = -0.26;
  root.add(balcony.group);

  // FOREGROUND-LEFT: Clean Offline Golden Blueprint Binder + Audit Laser
  const goldenBinder = buildGoldenBlueprintBinder(palette, textures);
  goldenBinder.position.set(-3.05, 0, 3.45);
  root.add(goldenBinder);

  const auditLaserMat = new THREE.MeshBasicMaterial({
    color: 0xa855f7,
    transparent: true,
    opacity: 0.72,
  });
  const auditLaser = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 3.9, 10),
    auditLaserMat
  );
  auditLaser.rotation.z = Math.PI / 2;
  auditLaser.position.set(-1.35, 2.18, 1.82);
  auditLaser.visible = false;
  root.add(auditLaser);

  // Rear Telemetry Monitor showing live S7comm & rotor mismatch
  const hallTelemetry = createTelemetryScreen(
    'S7COMM · TCP/102 LIVE AUDIT',
    [
      'SHIM: s7otbxdx.dll -> s7otbxsx.dll',
      'PLC: OB1 (+136B) / OB35 / DB890',
      'ROTOR: 1,064 -> 1,410 -> 2 Hz',
      'WINCC: 1,064 Hz (21s REPLAY)',
    ],
    '#f43f5e',
    textures,
    3.55,
    1.78
  );
  hallTelemetry.position.set(-4.35, 3.95, -4.45);
  root.add(hallTelemetry);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.35, 2.35, 0.18);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.55, 2.75, 0.22);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.4, 5.2, 15.8),
    defaultCameraTarget: new THREE.Vector3(0.35, 2.2, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.3, 0.2),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: StuxnetCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateStuxnetBriefingState(timeSec, mode);

      // Act 1: USB drive slides into the engineering console
      usbDrive.position.x = -4.25 - st.usbInsertProgress * 1.48;
      usbDrive.position.y = 1.66;
      usbDrive.position.z = 1.32 - st.usbInsertProgress * 0.12;

      // Act 2: Hollow brass splitter shim drops & clamps onto copper trunk cable
      shimRig.group.position.y = 3.25 - st.shimDropProgress * 1.33;
      shimRig.ringMat.emissiveIntensity = 0.25 + st.shimDropProgress * 0.95;

      // Cabinet glass cutaway door swings open to expose OB1/OB35/DB890 SRAM cards
      s7Cabinet.doorPivot.rotation.y = -st.cutawayOpen * 1.38;
      const injectAlert = st.rotorHz > 1120 || st.rotorHz < 950;
      s7Cabinet.ob1Mat.color.setHex(injectAlert ? 0xf43f5e : 0x10b981);
      s7Cabinet.ob1Mat.emissive.setHex(injectAlert ? 0xe11d48 : 0x059669);
      s7Cabinet.ob35Mat.emissiveIntensity = injectAlert ? 1.05 : 0.45;
      s7Cabinet.db890Mat.emissiveIntensity = st.replayLoopActive ? 1.15 : 0.35;

      // Act 3: Centrifuge rotor spins proportionally to Hz & shakes under overspeed/stall
      const angularRate = Math.max(0.4, (st.rotorHz / 1064) * 5.2);
      rotorRig.rotorSpinGroup.rotation.y = timeSec * angularRate;
      const shakeMag = st.rotorShake * 0.095;
      rotorRig.group.position.x = 3.55 + Math.sin(timeSec * 36) * shakeMag;
      rotorRig.group.position.z = 0.22 + Math.cos(timeSec * 31) * shakeMag * 0.7;

      const stressColor = injectAlert ? 0xf43f5e : 0x10b981;
      rotorRig.stressRingMat.color.setHex(stressColor);
      rotorRig.stressRingMat.emissive.setHex(stressColor);
      rotorRig.stressRingMat.emissiveIntensity = injectAlert ? 1.15 : 0.55;
      rotorRig.vfdBarMat.color.setHex(stressColor);
      rotorRig.vfdBarMat.emissive.setHex(stressColor);

      // Act 4: Operator Balcony gauges stay suspiciously calm while 21s tape reels spin
      balcony.needlePivot.rotation.z = -0.18 + Math.sin(timeSec * 1.5) * 0.015;
      if (st.replayLoopActive) {
        balcony.reelLeft.rotation.y = timeSec * 3.8;
        balcony.reelRight.rotation.y = timeSec * 3.8;
      }

      // Act 5: Golden offline blueprint audit laser sweeps S7-315 SRAM
      auditLaser.visible = st.auditLaserSweep > 0.02;
      if (auditLaser.visible) {
        auditLaser.position.y = 1.7 + Math.sin(st.auditLaserSweep * Math.PI) * 1.05;
        auditLaserMat.opacity = 0.35 + Math.sin(timeSec * 12) * 0.25;
      }

      return {
        glitchIntensity: injectAlert ? 0.38 : 0.08,
        magicDustIntensity: 0.2 + st.shimDropProgress * 0.3,
        stasisIntensity: st.replayLoopActive ? 0.35 : 0.05,
        brakeReleaseBoost: st.auditLaserSweep * 0.45,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
