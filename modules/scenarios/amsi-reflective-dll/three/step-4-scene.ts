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
      16.8,
      11.0,
      'STEP #4 · ZERO-DISK HTTPS PULL & REFLECTIVE RAM LOAD',
      '198.51.100.74:443 (184 KB) -> 0x000001E4A2100000 RWX · 0.00 KG SCALE · CLR ETW 152'
    )
  );

  // LEFT BAY: Padlocked Steel Warehouse Receiving Door + Digital 0.00 KG Floor Scale
  const doorAndScale = buildPadlockedWarehouseDoorAndScale(palette, textures);
  doorAndScale.position.set(-3.85, 0, -0.15);
  doorAndScale.rotation.y = 0.14;
  root.add(doorAndScale);

  const scaleShadow = createContactShadow(2.1, 1.45, textures, 0.4);
  scaleShadow.position.set(-3.85, 0.02, 0.15);
  root.add(scaleShadow);

  // CENTER-RIGHT BAY: Overhead Pneumatic Glass Air-Tube + Magnetic Levitation Ring + Assembling Drone
  const levCenterX = 1.15;

  const airTube = buildPneumaticAirTube(palette);
  airTube.position.set(levCenterX, 3.62, 0.1);
  root.add(airTube);

  // Descending pressurized HTTPS data capsule (WebClient.DownloadData 184 KB)
  const capsule = new THREE.Group();
  const capBody = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.24, 0.56, 8, 16),
    palette.violetUvMat
  );
  capsule.add(capBody);
  const capRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.27, 0.04, 10, 18),
    palette.brassJumperMat
  );
  capRing.rotation.x = Math.PI / 2;
  capsule.add(capRing);
  capsule.position.set(levCenterX, 4.9, 0.1);
  root.add(capsule);

  // Magnetic levitation ring floating cleanly above empty floor
  const levBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.95, 2.15, 0.24, 32),
    palette.gunmetalMat
  );
  levBase.position.set(levCenterX, 0.12, 0.1);
  levBase.receiveShadow = true;
  root.add(levBase);

  const levGlowRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.68, 0.075, 12, 36),
    palette.violetUvMat
  );
  levGlowRing.rotation.x = Math.PI / 2;
  levGlowRing.position.set(levCenterX, 0.3, 0.1);
  root.add(levGlowRing);

  // Mid-air hovering projection ring
  const midAirRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.055, 10, 32),
    palette.cyanXrayMat
  );
  midAirRing.rotation.x = Math.PI / 2;
  midAirRing.position.set(levCenterX, 1.38, 0.1);
  root.add(midAirRing);

  const levShadow = createContactShadow(2.35, 2.35, textures, 0.42);
  levShadow.position.set(levCenterX, 0.02, 0.1);
  root.add(levShadow);

  // 10-Part Hovering Reconnaissance Drone assembling mid-air
  const droneRig = buildReflectiveHoverDrone(palette);
  droneRig.group.position.set(levCenterX, 2.15, 0.1);
  root.add(droneRig.group);

  // Transparent cutaway containment shroud
  const domePivot = new THREE.Group();
  domePivot.position.set(levCenterX, 0.3, -1.85);
  const domeShell = new THREE.Mesh(
    new THREE.CylinderGeometry(1.88, 1.88, 2.75, 24, 1, true, 0, Math.PI),
    palette.frostedGlassMat
  );
  domeShell.position.set(0, 1.4, 1.95);
  domePivot.add(domeShell);
  root.add(domePivot);

  // FAR-RIGHT BAY: .NET Runtime ETW EID 152 Optical Sensor Pylon + Alert Display
  const sensorPylon = new THREE.Group();
  sensorPylon.position.set(5.25, 0, -0.45);
  sensorPylon.add(createContactShadow(1.05, 1.05, textures, 0.38));

  const pylonBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 3.3, 1.1),
    palette.gunmetalMat
  );
  pylonBody.position.y = 1.65;
  sensorPylon.add(pylonBody);

  const sensorLens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.24, 18),
    palette.emeraldSafeMat
  );
  sensorLens.rotation.z = Math.PI / 2;
  sensorLens.position.set(-0.62, 2.35, 0);
  sensorPylon.add(sensorLens);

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
    2.95,
    1.52
  );
  etwScreen.position.set(-0.25, 3.85, -1.35);
  etwScreen.rotation.y = -0.24;
  sensorPylon.add(etwScreen);
  root.add(sensorPylon);

  // Emerald optical catch beam illuminating the untethered mid-air drone
  const etwBeamMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const etwBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.36, 3.45, 14),
    etwBeamMat
  );
  etwBeam.rotation.z = Math.PI / 2;
  etwBeam.position.set(3.05, 2.32, -0.18);
  root.add(etwBeam);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(levCenterX, 2.2, 0.1);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-3.85, 1.3, 0.3);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.4, 4.1, 9.6),
    defaultCameraTarget: new THREE.Vector3(0.1, 2.1, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(levCenterX, 2.2, 0.1),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const mode: AmsiCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateAmsiStep4State(tNorm, mode);

      // 1) Pneumatic capsule drops straight down glass air-tube into mid-air
      capsule.position.y = 4.95 - st.capsuleDrop * 2.55;
      capsule.visible = st.droneAssembly < 0.32;

      // 2) Hovering drone parts converge and snap together cleanly mid-air
      const droneScale = 0.25 + st.droneAssembly * 0.85;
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

      // 3) Cutaway glass shroud lifts backward
      domePivot.rotation.x = -st.cutawayLift * 0.78;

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
