import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateStuxnetStep4State,
  STUXNET_STEP_DURATION_SEC,
  type StuxnetCutawayMode,
} from '../choreography';
import {
  buildCentrifugeHallEnvironment,
  buildGoldenBlueprintBinder,
  buildOperatorGaugeBalcony,
  buildSpinningCentrifugeRotor,
  createCentrifugePbrPalette,
  createTelemetryScreen,
  disposeStepScene,
} from './pbr-centrifuge-assets';

export function buildStuxnetStep4Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCentrifugePbrPalette(textures, isSoftwareGl);

  root.add(
    buildCentrifugeHallEnvironment(
      palette,
      textures,
      24.6,
      13.8,
      'STEP #4 · 21-SECOND DB890 REPLAY & CLEAN OFFLINE AUDIT',
      'WINCC READS 1,064 HZ GREEN WHILE ROTOR SHAKES · PASSIVE TAP & GOLDEN DIFF EXPOSE HOOK',
      '#10b981'
    )
  );

  // LEFT: Violent Shaking Silver Centrifuge Rotor in Crimson Resonance Stress
  const rotorRig = buildSpinningCentrifugeRotor(palette, textures);
  rotorRig.group.position.set(-4.35, 0, 0.35);
  root.add(rotorRig.group);

  // CENTER: Clean Offline Golden Blueprint Binder + Passive Copper Audit Laser
  const goldenBinder = buildGoldenBlueprintBinder(palette, textures);
  goldenBinder.position.set(-0.35, 0, 1.35);
  root.add(goldenBinder);

  const auditBeamMat = new THREE.MeshBasicMaterial({
    color: 0xa855f7,
    transparent: true,
    opacity: 0.78,
  });
  const auditBeamLeft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 4.1, 10),
    auditBeamMat
  );
  auditBeamLeft.rotation.z = Math.PI / 2;
  auditBeamLeft.position.set(-2.35, 2.25, 0.85);
  root.add(auditBeamLeft);

  const auditBeamRight = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 4.2, 10),
    auditBeamMat
  );
  auditBeamRight.rotation.z = Math.PI / 2;
  auditBeamRight.position.set(1.85, 2.65, 0.55);
  root.add(auditBeamRight);

  // RIGHT: Elevated Operator Gauge Balcony showing calm 1,064 Hz green dial + spinning 21s tape reels
  const balcony = buildOperatorGaugeBalcony(palette, textures);
  balcony.group.position.set(3.85, 0, -0.35);
  balcony.group.rotation.y = -0.18;
  root.add(balcony.group);

  // Rear Telemetry Monitor comparing WinCC replay vs Passive TAP + Clean Offline STEP 7 Compare
  const auditScreen = createTelemetryScreen(
    'OFFLINE STEP 7 DIFF · PASSIVE TAP',
    [
      'WINCC DISPLAY: 1,064 Hz [DB890 21s LOOP]',
      'PASSIVE TAP: 1,410 Hz -> 2 Hz [MISMATCH!]',
      'GOLDEN OB1: 412B  |  LIVE OB1: 548B (+136B)',
      'VERDICT: BLOCK HIJACKED -> CLEAN REFLASH',
    ],
    '#10b981',
    textures,
    3.85,
    1.85
  );
  auditScreen.position.set(-0.35, 4.05, -3.55);
  root.add(auditScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(3.85, 3.05, -0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-0.35, 1.95, 1.35);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.65, 15.8),
    defaultCameraTarget: new THREE.Vector3(-0.1, 2.25, 0.15),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(-0.1, 2.3, 0.2),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % STUXNET_STEP_DURATION_SEC) + STUXNET_STEP_DURATION_SEC) %
          STUXNET_STEP_DURATION_SEC) /
        STUXNET_STEP_DURATION_SEC;
      const mode: StuxnetCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateStuxnetStep4State(tNorm, mode);

      // Left rotor violently shakes under real stress until clean audit lock begins remediation
      rotorRig.rotorSpinGroup.rotation.y = timeSec * (3.2 + st.rotorRealStress * 4.5);
      const shake = st.rotorRealStress * 0.12;
      rotorRig.group.position.x = -4.35 + Math.sin(timeSec * 40) * shake;
      rotorRig.group.position.z = 0.35 + Math.cos(timeSec * 34) * shake * 0.7;

      const stressRed = st.rotorRealStress > 0.55;
      rotorRig.stressRingMat.color.setHex(stressRed ? 0xf43f5e : 0x10b981);
      rotorRig.stressRingMat.emissive.setHex(stressRed ? 0xe11d48 : 0x059669);
      rotorRig.stressRingMat.emissiveIntensity = 0.4 + st.rotorRealStress * 0.9;
      rotorRig.vfdBarMat.color.setHex(stressRed ? 0xf43f5e : 0x10b981);
      rotorRig.vfdBarMat.emissive.setHex(stressRed ? 0xe11d48 : 0x059669);

      // Right Operator Balcony shows completely calm 1,064 Hz dial while 21s tape reels spin
      balcony.needlePivot.rotation.z = -0.18 + Math.sin(timeSec * 1.4) * 0.012;
      balcony.reelLeft.rotation.y = timeSec * (1.2 + st.replayLoopProgress * 4.2);
      balcony.reelRight.rotation.y = timeSec * (1.2 + st.replayLoopProgress * 4.2);

      // Center Golden Blueprint Binder audit lasers activate to expose the split reality
      const showLaser = st.cleanAuditLock > 0.05 || st.cutawayOpen > 0.45;
      auditBeamLeft.visible = showLaser;
      auditBeamRight.visible = showLaser;
      auditBeamMat.opacity = 0.25 + st.cleanAuditLock * 0.65;

      return {
        glitchIntensity: st.rotorRealStress * 0.35,
        magicDustIntensity: 0.2 + st.cleanAuditLock * 0.4,
        stasisIntensity: st.replayLoopProgress * 0.35,
        brakeReleaseBoost: st.cleanAuditLock * 0.45,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
