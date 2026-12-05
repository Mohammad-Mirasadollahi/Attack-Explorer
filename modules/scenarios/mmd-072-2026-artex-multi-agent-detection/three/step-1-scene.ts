import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  ARTEX_STEP_DURATION_SEC,
  evaluateArtexStep1State,
  type ArtexCutawayMode,
} from '../choreography';
import {
  buildBlueprintScrollRack,
  buildClockworkScoutDrone,
  buildDirectionalBeamRig,
  buildDispatchHubEnvironment,
  buildRevolvingGateDialer,
  createContactShadow,
  createDispatchPbrPalette,
  createDispatchPlaque,
  createDispatchTelemetryScreen,
  disposeStepScene,
} from './pbr-dispatch-assets';

export function buildArtexStep1Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createDispatchPbrPalette(textures, isSoftwareGl);

  root.add(
    buildDispatchHubEnvironment(
      palette,
      textures,
      23.6,
      13.6,
      'STEP #1 · B1/B2/B3 AUTONOMOUS RECON & ~1s DISTRIBUTED SPRAY',
      '.js.map -> OpenAPI -> >=60 SSO Routes / 120s -> Rotating ~1s Password Spray',
      '#f59e0b'
    )
  );

  // LEFT: Slatted Blueprint Scroll Rack (.js.map / env.js / OpenAPI)
  const rack = buildBlueprintScrollRack(palette, textures);
  rack.group.position.set(-4.45, 0, 0.55);
  root.add(rack.group);

  // CENTER: Cutaway Revolving Brass Keycard Dialer (Rules B2 & B3 Spray)
  const dialer = buildRevolvingGateDialer(palette, textures);
  dialer.group.position.set(0.15, 0, 0.45);
  root.add(dialer.group);

  // RIGHT: Recessed Employee SSO Turnstile & Locker Bank (B2/B3)
  const doorRow = new THREE.Group();
  doorRow.position.set(4.55, 0, 0.45);
  doorRow.add(createContactShadow(1.75, 1.05, textures, 0.42));

  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.75, 0.96), palette.indigoEnamelMat);
  doorFrame.position.y = 1.375;
  doorRow.add(doorFrame);
  const topCrown = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.14, 1.06), palette.brassMat);
  topCrown.position.y = 2.8;
  doorRow.add(topCrown);

  const doorLamps: THREE.MeshStandardMaterial[] = [];
  const turnstileArms: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const dx = -0.92 + i * 0.92;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.72, 0.1), palette.slateChassisMat);
    panel.position.set(dx, 1.24, 0.49);
    doorRow.add(panel);
    // Brass locker handle + card reader pad
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.24, 0.08), palette.brassMat);
    handle.position.set(dx + 0.24, 1.22, 0.57);
    doorRow.add(handle);
    const reader = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.06), palette.bronzeMat);
    reader.position.set(dx - 0.22, 1.32, 0.56);
    doorRow.add(reader);
    // Mechanical turnstile gate bar projecting forward
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.56, 8), palette.steelMat);
    arm.rotation.z = Math.PI / 2;
    arm.position.set(dx, 0.92, 0.74);
    doorRow.add(arm);
    turnstileArms.push(arm);

    const lMat = palette.amberGlowMat.clone();
    doorLamps.push(lMat);
    const ind = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), lMat);
    ind.position.set(dx, 2.34, 0.53);
    doorRow.add(ind);
  }
  const doorPlaque = createDispatchPlaque('SSO & LOCKERS', 'B2/B3 · ~2,900/min', '#38bdf8', textures, 2.3, 0.44);
  doorPlaque.position.set(0, 0.34, 0.56);
  doorRow.add(doorPlaque);
  root.add(doorRow);

  // Twin Clockwork Scout Drones with optical downward scan cones
  const droneA = buildClockworkScoutDrone(palette, palette.amberGlowMat);
  droneA.group.position.set(-4.3, 3.35, 0.65);
  root.add(droneA.group);

  const droneB = buildClockworkScoutDrone(palette, palette.crimsonGlowMat);
  droneB.group.position.set(-2.6, 3.8, 0.95);
  droneB.group.scale.setScalar(0.84);
  root.add(droneB.group);

  // Directional signal beams: Blueprint Rack -> Keycard Dialer -> SSO Locker Bank
  const beamB1ToDialer = buildDirectionalBeamRig(
    new THREE.Vector3(-3.2, 1.75, 0.55),
    new THREE.Vector3(-1.15, 2.0, 0.45),
    0xf59e0b,
    3,
    0.044
  );
  root.add(beamB1ToDialer.group);

  const beamDialerToDoors = buildDirectionalBeamRig(
    new THREE.Vector3(1.35, 2.0, 0.45),
    new THREE.Vector3(3.0, 1.75, 0.45),
    0xf43f5e,
    4,
    0.048
  );
  root.add(beamDialerToDoors.group);

  const screen = createDispatchTelemetryScreen(
    'ZEEK SUMSTATS + SURICATA 7 · B1 / B2 / B3',
    [
      'B1: app.bundle.js.map -> openapi.json -> /admin/export',
      'B2: 64 /sso/* routes in 92s | JWT alg:none',
      'B3: 1.02s median spray | 327 accts / 2,900 fail/min',
      'CLASS A/B: X-ARTX-KEY · ArtExVerify/1.0',
    ],
    '#f59e0b',
    textures,
    4.7,
    1.9
  );
  screen.position.set(0.15, 4.35, -6.35);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-4.4, 2.55, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.15, 2.55, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.8, 15.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.0, 0.35),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.15, 2.1, 0.4),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % ARTEX_STEP_DURATION_SEC) + ARTEX_STEP_DURATION_SEC) %
          ARTEX_STEP_DURATION_SEC) /
        ARTEX_STEP_DURATION_SEC;
      const mode: ArtexCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateArtexStep1State(tNorm, mode);

      droneA.group.position.x = -4.3 + st.droneSweepProgress * 8.6;
      droneA.group.position.y = 3.3 + Math.sin(timeSec * 3.4) * 0.22;
      droneA.rotorLeft.rotation.y = timeSec * 18;
      droneA.rotorRight.rotation.y = -timeSec * 18;
      droneA.scanCone.rotation.z = Math.sin(timeSec * 2.4) * 0.14;

      droneB.group.position.x = -3.0 + st.droneSweepProgress * 7.0;
      droneB.group.position.y = 3.78 + Math.cos(timeSec * 3.0) * 0.2;
      droneB.rotorLeft.rotation.y = -timeSec * 17;
      droneB.rotorRight.rotation.y = timeSec * 17;

      // Active blueprint scroll gently pulses forward when scanned
      rack.unrolledSheet.position.z = 0.64 + Math.sin(timeSec * 2.5) * 0.04 * (1 - st.doorAlarmGlow * 0.4);

      dialer.drum.rotation.z = -timeSec * st.dialerSpinRate;
      dialer.innerGearA.rotation.z = timeSec * st.dialerSpinRate * 0.9;
      dialer.innerGearB.rotation.z = -timeSec * st.dialerSpinRate * 1.1;
      dialer.cutawayDoorPivot.rotation.y = -st.cutawayOpen * 1.48;
      dialer.alarmMat.emissiveIntensity = 0.38 + st.doorAlarmGlow * 1.15;

      // Steady ~1-second spray cadence ticking across the 3 locker lamps + rattling turnstiles
      const tickSlot = Math.floor(timeSec) % 3;
      doorLamps.forEach((m, idx) => {
        const isTick = idx === tickSlot;
        const isSpray = st.doorAlarmGlow > 0.35;
        m.color.setHex(isSpray ? 0xf43f5e : isTick ? 0x38bdf8 : 0xf59e0b);
        m.emissiveIntensity = 0.28 + (isTick ? 0.85 : 0.15) + st.doorAlarmGlow * 0.65;
      });
      turnstileArms.forEach((arm, idx) => {
        const rattle = st.phaseIndex >= 1 ? Math.sin(timeSec * 12 + idx * 2) * 0.22 : 0;
        arm.rotation.y = rattle;
      });

      beamB1ToDialer.update(timeSec, 0.35 + st.droneSweepProgress * 0.65, 0.72);
      beamDialerToDoors.update(timeSec, st.phaseIndex >= 1 ? 0.55 + st.doorAlarmGlow * 0.45 : 0.18, 1.05);

      return {
        glitchIntensity: st.doorAlarmGlow * 0.24,
        magicDustIntensity: 0.2 + st.droneSweepProgress * 0.26,
        stasisIntensity: 0.1,
        brakeReleaseBoost: st.doorAlarmGlow * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
