import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_STEP_DURATION_SEC,
  evaluateAmsiStep4State,
  type AmsiCutawayMode,
} from '../choreography';
import {
  buildPadlockedWarehouseDoorAndScale,
  buildPneumaticAirTube,
  buildReflectiveHoverDrone,
  buildWorkshopEnvironment,
  createContactShadow,
  createTelemetryScreen,
  createWorkshopPbrPalette,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiStep4Scene(isSoftwareGl = false): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createWorkshopPbrPalette(textures, isSoftwareGl);

  root.add(
    buildWorkshopEnvironment(
      palette,
      textures,
      24.4,
      13.6,
      'STEP #4 · ZERO-DISK HTTPS PULL & REFLECTIVE RAM LOAD',
      '198.51.100.74:443 (184 KB) -> 0x000001E4A2100000 RWX · 0.00 KG SCALE · CLR ETW 152',
      '#a855f7'
    )
  );

  // LEFT BAY: Padlocked Steel Warehouse Receiving Door + Digital 0.00 KG Floor Scale
  const doorAndScale = buildPadlockedWarehouseDoorAndScale(palette, textures);
  doorAndScale.position.set(-4.55, 0, -0.1);
  doorAndScale.rotation.y = 0.14;
  root.add(doorAndScale);

  const scaleShadow = createContactShadow(2.25, 1.55, textures, 0.44);
  scaleShadow.position.set(-4.55, 0.02, 0.2);
  root.add(scaleShadow);

  // CENTER BAY: Overhead Pneumatic Glass Air-Tube + Magnetic Levitation Ring + Assembling Drone
  const levCenterX = 0.65;

  const airTube = buildPneumaticAirTube(palette);
  airTube.position.set(levCenterX, 4.12, 0.15);
  airTube.scale.y = 0.68;
  root.add(airTube);

  const tubePlaque = createWorkshopPlaque(
    'TLS 1.3 · 198.51.100.74',
    'WebClient.DownloadData · 184 KB',
    '#a855f7',
    textures,
    2.65,
    0.54
  );
  tubePlaque.position.set(levCenterX, 0.44, 2.28);
  tubePlaque.rotation.x = -0.25;
  root.add(tubePlaque);

  // Descending pressurized HTTPS byte-array capsule (4D 5A stage2.bin)
  const capsule = new THREE.Group();
  const capBody = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.25, 0.58, 8, 16),
    palette.violetUvMat
  );
  capsule.add(capBody);
  const capRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.045, 10, 18),
    palette.brassJumperMat
  );
  capRing.rotation.x = Math.PI / 2;
  capsule.add(capRing);
  capsule.position.set(levCenterX, 4.65, 0.15);
  root.add(capsule);

  // Grounded Magnetic Levitation Emitter Ring (clean empty center -> zero floor contact)
  const levBase = new THREE.Mesh(
    new THREE.CylinderGeometry(2.05, 2.25, 0.24, 32),
    palette.gunmetalMat
  );
  levBase.position.set(levCenterX, 0.12, 0.15);
  levBase.receiveShadow = true;
  root.add(levBase);

  const levGlowRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.78, 0.08, 12, 36),
    palette.violetUvMat
  );
  levGlowRing.rotation.x = Math.PI / 2;
  levGlowRing.position.set(levCenterX, 0.3, 0.15);
  root.add(levGlowRing);

  const midAirRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, 0.055, 10, 32),
    palette.cyanXrayMat
  );
  midAirRing.rotation.x = Math.PI / 2;
  midAirRing.position.set(levCenterX, 1.36, 0.15);
  root.add(midAirRing);

  const levShadow = createContactShadow(2.45, 2.45, textures, 0.46);
  levShadow.position.set(levCenterX, 0.02, 0.15);
  root.add(levShadow);

  // Hovering Reconnaissance Drone assembling mid-air above the empty levitation floor
  const droneRig = buildReflectiveHoverDrone(palette);
  droneRig.group.position.set(levCenterX, 2.15, 0.15);
  root.add(droneRig.group);

  // Clean symmetric cutaway glass containment ring (lifts cleanly upward in cutaway mode)
  const containmentCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(1.94, 1.94, 0.72, 28, 1, true),
    palette.frostedGlassMat
  );
  containmentCollar.position.set(levCenterX, 0.74, 0.15);
  root.add(containmentCollar);

  // FAR-RIGHT BAY: .NET Runtime ETW EID 152 Optical Sensor Pylon + Unobstructed Alert Display
  const sensorPylon = new THREE.Group();
  sensorPylon.position.set(5.2, 0, -0.15);
  sensorPylon.add(createContactShadow(1.15, 1.15, textures, 0.42));

  const pylonFoot = new THREE.Mesh(
    new THREE.BoxGeometry(1.38, 0.2, 1.38),
    palette.hazardStripeMat
  );
  pylonFoot.position.y = 0.1;
  sensorPylon.add(pylonFoot);

  const pylonBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 3.25, 1.12),
    palette.gunmetalMat
  );
  pylonBody.position.y = 1.72;
  sensorPylon.add(pylonBody);

  const sensorLens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.34, 0.26, 18),
    palette.emeraldSafeMat
  );
  sensorLens.rotation.z = Math.PI / 2;
  sensorLens.position.set(-0.64, 2.32, 0);
  sensorPylon.add(sensorLens);

  const pylonPlaque = createWorkshopPlaque(
    'CLR ETW EID 152',
    'OPTICAL CATCH BEAM',
    '#10b981',
    textures,
    1.8,
    0.46
  );
  pylonPlaque.position.set(0, 1.35, 0.6);
  sensorPylon.add(pylonPlaque);
  root.add(sensorPylon);

  const etwScreen = createTelemetryScreen(
    'CLR ETW EID 152 · SYSMON 3',
    [
      'TLS: 198.51.100.74:443 (184KB)',
      'BASE: 0x000001E4A2100000 RWX',
      'PATH: "" (EMPTY / MEMORY-ONLY)',
      'DISK: 0 BYTES (NO SYSMON 11)',
    ],
    '#10b981',
    textures,
    3.25,
    1.62
  );
  etwScreen.position.set(4.55, 3.68, -2.45);
  etwScreen.rotation.y = -0.22;
  root.add(etwScreen);

  // Emerald optical catch beam illuminating the untethered mid-air drone
  const etwBeamMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const etwBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.38, 3.9, 14),
    etwBeamMat
  );
  etwBeam.rotation.z = Math.PI / 2;
  etwBeam.position.set(2.85, 2.3, 0.0);
  root.add(etwBeam);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(levCenterX, 2.95, 0.15);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-4.55, 1.3, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 4.4, 13.2),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.1, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(levCenterX, 2.2, 0.15),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const mode: AmsiCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateAmsiStep4State(tNorm, mode);

      // 1) Pneumatic capsule drops straight down glass air-tube into mid-air
      capsule.position.y = 4.65 - st.capsuleDrop * 2.15;
      capsule.visible = st.droneAssembly < 0.32;

      // 2) Hovering drone parts converge and snap together cleanly mid-air
      const droneScale = 0.28 + st.droneAssembly * 0.84;
      droneRig.group.scale.setScalar(droneScale);
      droneRig.group.position.y =
        st.droneHoverY + Math.sin(timeSec * 3.2) * 0.08;
      droneRig.group.rotation.y = st.droneSpinRad;
      droneRig.gearRing.rotation.z = -st.droneSpinRad * 1.4;

      const spread = (1 - st.droneAssembly) * 0.65;
      droneRig.parts.forEach((arm, idx) => {
        const a = (idx * Math.PI) / 2 + Math.PI / 4;
        arm.position.set(Math.cos(a) * spread, spread * 0.4, Math.sin(a) * spread);
      });

      // 3) Containment glass collar retracts cleanly in cutaway mode
      containmentCollar.position.y = 0.74 - st.cutawayLift * 0.34;
      containmentCollar.visible = st.cutawayLift < 0.85;

      // 4) Emerald CLR ETW EID 152 optical beam locks onto the untethered drone
      etwBeamMat.opacity = st.clrEtwLock * 0.38;
      etwBeam.visible = st.clrEtwLock > 0.04;

      return {
        glitchIntensity: st.droneAssembly * 0.28,
        magicDustIntensity: 0.22 + st.droneAssembly * 0.38,
        stasisIntensity: st.clrEtwLock * 0.45,
        brakeReleaseBoost: st.clrEtwLock * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
