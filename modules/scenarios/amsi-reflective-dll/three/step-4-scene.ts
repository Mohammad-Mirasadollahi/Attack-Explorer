import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_STEP_DURATION_SEC,
  evaluateAmsiStep4State,
  type AmsiCutawayMode,
} from '../choreography';
import {
  buildReflectiveHoverDrone,
  buildWorkshopEnvironment,
  createContactShadow,
  createWorkshopPbrPalette,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiStep4Scene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createWorkshopPbrPalette(textures);

  root.add(
    buildWorkshopEnvironment(
      palette,
      textures,
      16,
      10.5,
      'STEP 04 · ZERO-FLOOR LEVITATION DRONE',
      'MEMORY-ONLY REFLECTIVE CLR LOAD · 0.0 KG ON FLOOR'
    )
  );

  // Overhead pneumatic air-tube drop chute (mounted high/rear)
  const chuteTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.46, 2.4, 18),
    palette.frostedGlassMat
  );
  chuteTube.position.set(-2.4, 4.8, -0.4);
  root.add(chuteTube);

  const chuteCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.5, 0.08, 12, 24),
    palette.anodizedSteelMat
  );
  chuteCollar.rotation.x = Math.PI / 2;
  chuteCollar.position.set(-2.4, 3.62, -0.4);
  root.add(chuteCollar);

  // Dropping air-capsule carrying raw byte stream
  const capsule = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.24, 0.56, 8, 14),
    palette.violetUvMat
  );
  capsule.position.set(-2.4, 4.9, -0.4);
  root.add(capsule);

  // Zero-floor magnetic levitation ring (reads 0.0 kg disk writes)
  const levBase = new THREE.Mesh(
    new THREE.CylinderGeometry(2.35, 2.55, 0.34, 32),
    palette.anodizedSteelMat
  );
  levBase.position.set(0.4, 0.17, 0);
  levBase.receiveShadow = true;
  root.add(levBase);

  const levGlowRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.95, 0.08, 12, 36),
    palette.violetUvMat
  );
  levGlowRing.rotation.x = Math.PI / 2;
  levGlowRing.position.set(0.4, 0.36, 0);
  root.add(levGlowRing);

  const levShadow = createContactShadow(2.75, 2.75, textures, 0.42);
  levShadow.position.set(0.4, 0.022, 0);
  root.add(levShadow);

  // Reflective Hover Drone assembling mid-air
  const drone = buildReflectiveHoverDrone(palette);
  drone.position.set(0.4, 2.1, 0);
  root.add(drone);

  // Transparent cutaway dome enclosing levitation zone
  const domePivot = new THREE.Group();
  domePivot.position.set(0.4, 0.35, -2.2);
  const domeShell = new THREE.Mesh(
    new THREE.CylinderGeometry(2.15, 2.15, 3.1, 24, 1, true, 0, Math.PI),
    palette.frostedGlassMat
  );
  domeShell.position.set(0, 1.55, 2.2);
  domePivot.add(domeShell);
  root.add(domePivot);

  // Right-side CLR / ETW optical sensor pylon catching the mid-air load
  const sensorPylon = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 3.6, 1.15),
    palette.darkChassisMat
  );
  sensorPylon.position.set(5.1, 1.8, -0.6);
  sensorPylon.castShadow = true;
  root.add(sensorPylon);

  const pylonShadow = createContactShadow(0.9, 0.9, textures, 0.36);
  pylonShadow.position.set(5.1, 0.022, -0.6);
  root.add(pylonShadow);

  const sensorLens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.24, 18),
    palette.emeraldSafeMat
  );
  sensorLens.rotation.z = Math.PI / 2;
  sensorLens.position.set(4.45, 2.45, -0.6);
  root.add(sensorLens);

  const etwBeamMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.0,
    roughness: 0.2,
  });
  const etwBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.38, 4.1, 14),
    etwBeamMat
  );
  etwBeam.rotation.z = Math.PI / 2;
  etwBeam.position.set(2.45, 2.42, -0.3);
  root.add(etwBeam);

  // Plaques
  const scalePlaque = createWorkshopPlaque(
    'FLOOR SCALE: 0.0 KG',
    'ZERO DISK WRITES · PURE RAM EXECUTION',
    '#a855f7',
    textures,
    2.8,
    0.72
  );
  scalePlaque.position.set(-4.2, 3.25, -2.5);
  root.add(scalePlaque);

  const etwPlaque = createWorkshopPlaque(
    'RUNTIME ASSEMBLY SENSOR',
    'CLR ETW + MEMORY-BACKING AUDIT',
    '#10b981',
    textures,
    2.8,
    0.72
  );
  etwPlaque.position.set(4.5, 4.05, -2.5);
  root.add(etwPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.4, 2.1, 0);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(5.1, 2.4, -0.6);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.4, 4.6, 10.8),
    defaultCameraTarget: new THREE.Vector3(0.4, 2.1, -0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.2, 0.0),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const mode: AmsiCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateAmsiStep4State(tNorm, mode);

      // Capsule drops from chute toward levitation center
      capsule.position.y = 4.9 - st.capsuleDrop * 2.55;
      capsule.position.x = -2.4 + Math.max(0, st.capsuleDrop - 0.5) * 5.6;
      capsule.visible = st.droneAssembly < 0.35;

      // Drone scales & rises into steady hover
      const droneScale = 0.22 + st.droneAssembly * 0.92;
      drone.scale.setScalar(droneScale);
      drone.position.y = st.droneHoverY + Math.sin(timeSec * 3.2) * 0.08;
      drone.rotation.y = st.droneSpinRad;

      // Cutaway glass dome lifts backward
      domePivot.rotation.x = -st.cutawayLift * 0.78;

      // CLR ETW optical lock beam illuminates drone
      etwBeamMat.opacity = st.clrEtwLock * 0.42;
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
