import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  ARTEX_STEP_DURATION_SEC,
  evaluateArtexStep1State,
  type ArtexCutawayMode,
} from '../choreography';
import {
  buildClockworkScoutDrone,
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

  // LEFT: Public Blueprint Rack (.js.map / OpenAPI)
  const rack = new THREE.Group();
  rack.position.set(-4.35, 0, 0.55);
  rack.add(createContactShadow(1.4, 1.0, textures, 0.42));
  const rackBody = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.35, 1.1), palette.slateChassisMat);
  rackBody.position.y = 1.175;
  rack.add(rackBody);
  for (let i = 0; i < 3; i++) {
    const scroll = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 1.75, 14),
      i === 1 ? palette.amberGlowMat : palette.parchmentMat
    );
    scroll.rotation.z = Math.PI / 2;
    scroll.position.set(0, 0.72 + i * 0.62, 0.58);
    rack.add(scroll);
  }
  const rackPlaque = createDispatchPlaque('BLUEPRINT RACK', 'B1 · .js.map/OpenAPI', '#f59e0b', textures, 2.0, 0.44);
  rackPlaque.position.set(0, 0.34, 0.62);
  rack.add(rackPlaque);
  root.add(rack);

  // CENTER: Revolving Brass Keycard Dialer (B3 Spray)
  const dialer = buildRevolvingGateDialer(palette, textures);
  dialer.group.position.set(0.15, 0, 0.45);
  root.add(dialer.group);

  // RIGHT: Employee Door Row (B2 SSO Turnstiles & B3 Lockouts)
  const doorRow = new THREE.Group();
  doorRow.position.set(4.45, 0, 0.45);
  doorRow.add(createContactShadow(1.6, 1.0, textures, 0.42));
  const doorWall = new THREE.Mesh(new THREE.BoxGeometry(2.7, 2.6, 0.9), palette.indigoEnamelMat);
  doorWall.position.y = 1.3;
  doorRow.add(doorWall);
  const doorLamps: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < 3; i++) {
    const dx = -0.82 + i * 0.82;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.64, 1.72, 0.12), palette.slateChassisMat);
    panel.position.set(dx, 1.1, 0.48);
    doorRow.add(panel);
    const lMat = palette.amberGlowMat.clone();
    doorLamps.push(lMat);
    const ind = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), lMat);
    ind.position.set(dx, 2.2, 0.5);
    doorRow.add(ind);
  }
  const doorPlaque = createDispatchPlaque('SSO & LOCKERS', 'B2/B3 · ~2,900/min', '#38bdf8', textures, 2.2, 0.44);
  doorPlaque.position.set(0, 0.34, 0.54);
  doorRow.add(doorPlaque);
  root.add(doorRow);

  // Hovering Clockwork Scout Drone Pair
  const droneA = buildClockworkScoutDrone(palette, palette.amberGlowMat);
  droneA.group.position.set(-4.1, 3.1, 0.65);
  root.add(droneA.group);

  const droneB = buildClockworkScoutDrone(palette, palette.crimsonGlowMat);
  droneB.group.position.set(-2.5, 3.55, 0.9);
  droneB.group.scale.setScalar(0.82);
  root.add(droneB.group);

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
    4.5,
    1.85
  );
  screen.position.set(0.15, 4.35, -6.35);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.15, 2.2, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.45, 1.9, 0.45);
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

      droneA.group.position.x = -4.2 + st.droneSweepProgress * 8.4;
      droneA.group.position.y = 3.05 + Math.sin(timeSec * 3.4) * 0.24;
      droneA.rotorLeft.rotation.y = timeSec * 18;
      droneA.rotorRight.rotation.y = -timeSec * 18;

      droneB.group.position.x = -3.0 + st.droneSweepProgress * 6.8;
      droneB.group.position.y = 3.55 + Math.cos(timeSec * 3.0) * 0.22;
      droneB.rotorLeft.rotation.y = -timeSec * 17;
      droneB.rotorRight.rotation.y = timeSec * 17;

      dialer.drum.rotation.z = -timeSec * st.dialerSpinRate;
      dialer.cutawayDoor.rotation.y = -st.cutawayOpen * 1.3;
      dialer.alarmMat.emissiveIntensity = 0.35 + st.doorAlarmGlow * 1.1;

      doorLamps.forEach((m, idx) => {
        const pulse = Math.sin(timeSec * 6 + idx * 2.1) * 0.5 + 0.5;
        m.color.setHex(st.doorAlarmGlow > 0.45 ? 0xf43f5e : 0xf59e0b);
        m.emissiveIntensity = 0.3 + st.doorAlarmGlow * (0.6 + pulse * 0.6);
      });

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
