import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_STEP_DURATION_SEC,
  evaluateAmsiMemoryDiffState,
  type AmsiCutawayMode,
} from '../choreography';
import {
  buildReflectiveHoverDrone,
  buildSixPinFuseBlock,
  buildWorkshopEnvironment,
  createContactShadow,
  createWorkshopPbrPalette,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiMemoryDiffScene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createWorkshopPbrPalette(textures);

  root.add(
    buildWorkshopEnvironment(
      palette,
      textures,
      17.5,
      11,
      'MEMORY FORENSICS · CLEAN RX VS. DIRTY PATCH & UNBACKED RAM',
      'WORKING-SET COPY-ON-WRITE DIFF + UNBACKED CLR REGION'
    )
  );

  // Left Pedestal: Clean Factory amsi.dll RX Page (6 Intact Copper Fuses)
  const leftPedestal = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 1.3, 2.8),
    palette.anodizedSteelMat
  );
  leftPedestal.position.set(-4.1, 0.65, 0);
  leftPedestal.castShadow = true;
  leftPedestal.receiveShadow = true;
  root.add(leftPedestal);

  const leftShadow = createContactShadow(2.3, 1.75, textures, 0.42);
  leftShadow.position.set(-4.1, 0.022, 0);
  root.add(leftShadow);

  const cleanFuses = buildSixPinFuseBlock(palette, false);
  cleanFuses.group.position.set(-4.1, 1.48, 0);
  root.add(cleanFuses.group);

  const leftPlaque = createWorkshopPlaque(
    'CLEAN SHARED RX PAGE',
    'INTACT 6-PIN CIRCUIT · DISK BACKED',
    '#10b981',
    textures,
    3.1,
    0.72
  );
  leftPlaque.position.set(-4.1, 3.25, -2.4);
  root.add(leftPlaque);

  // Center Pedestal: Dirty Copy-on-Write Patched Page (Brass Jumper Inserted)
  const centerPedestal = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 1.3, 2.8),
    palette.anodizedSteelMat
  );
  centerPedestal.position.set(0.0, 0.65, 0);
  centerPedestal.castShadow = true;
  centerPedestal.receiveShadow = true;
  root.add(centerPedestal);

  const centerShadow = createContactShadow(2.3, 1.75, textures, 0.42);
  centerShadow.position.set(0.0, 0.022, 0);
  root.add(centerShadow);

  const patchedFuses = buildSixPinFuseBlock(palette, true);
  patchedFuses.group.position.set(0.0, 1.48, 0);
  root.add(patchedFuses.group);

  const dirtyBeaconMat = palette.amberRwxMat.clone();
  const dirtyRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.45, 0.07, 12, 32),
    dirtyBeaconMat
  );
  dirtyRing.rotation.x = Math.PI / 2;
  dirtyRing.position.set(0.0, 1.34, 0);
  root.add(dirtyRing);

  const centerPlaque = createWorkshopPlaque(
    'DIRTY PRIVATE COW PAGE',
    'BRASS JUMPER · B8 57 00 07 80 C3',
    '#f59e0b',
    textures,
    3.1,
    0.72
  );
  centerPlaque.position.set(0.0, 3.25, -2.4);
  root.add(centerPlaque);

  // Right Pedestal: Unbacked RWX Hovering Drone
  const rightPedestal = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 1.3, 2.8),
    palette.darkChassisMat
  );
  rightPedestal.position.set(4.1, 0.65, 0);
  rightPedestal.castShadow = true;
  rightPedestal.receiveShadow = true;
  root.add(rightPedestal);

  const rightShadow = createContactShadow(2.3, 1.75, textures, 0.42);
  rightShadow.position.set(4.1, 0.022, 0);
  root.add(rightShadow);

  const hoverDrone = buildReflectiveHoverDrone(palette);
  hoverDrone.scale.setScalar(0.85);
  hoverDrone.position.set(4.1, 2.35, 0);
  root.add(hoverDrone);

  const unbackedRingMat = palette.crimsonThreatMat.clone();
  const unbackedRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.35, 0.07, 12, 32),
    unbackedRingMat
  );
  unbackedRing.rotation.x = Math.PI / 2;
  unbackedRing.position.set(4.1, 1.34, 0);
  root.add(unbackedRing);

  const rightPlaque = createWorkshopPlaque(
    'UNBACKED RWX MEMORY',
    'NO FILE ON DISK · HOVERING DRONE',
    '#e11d48',
    textures,
    3.1,
    0.72
  );
  rightPlaque.position.set(4.1, 3.25, -2.4);
  root.add(rightPlaque);

  // Rear-mounted forensic X-Ray scanner gantry (starts centered at x=0)
  const scannerGantry = new THREE.Group();
  const gantryColumn = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 4.3, 0.32),
    palette.anodizedSteelMat
  );
  gantryColumn.position.set(0, 2.15, -2.05);
  scannerGantry.add(gantryColumn);

  const gantryArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.24, 3.4),
    palette.anodizedSteelMat
  );
  gantryArm.position.set(0, 4.2, -0.5);
  scannerGantry.add(gantryArm);

  const scanBeamMat = new THREE.MeshStandardMaterial({
    color: 0x06b6d4,
    emissive: 0x06b6d4,
    emissiveIntensity: 0.72,
    transparent: true,
    opacity: 0.28,
    roughness: 0.2,
  });
  const scanSheet = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 3.5, 2.9),
    scanBeamMat
  );
  scanSheet.position.set(0, 2.4, 0);
  scannerGantry.add(scanSheet);
  root.add(scannerGantry);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.0, 1.9, 0);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.1, 2.2, 0);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.8, 11.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 1.9, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.0, 0.0),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const mode: AmsiCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateAmsiMemoryDiffState(tNorm, mode);

      scannerGantry.position.x = st.scannerX;
      dirtyBeaconMat.emissiveIntensity = 0.28 + st.dirtyHighlight * 0.95;
      unbackedRingMat.emissiveIntensity = 0.28 + st.unbackedHighlight * 0.95;

      hoverDrone.rotation.y = st.droneSpinRad;
      hoverDrone.position.y = 2.32 + Math.sin(timeSec * 3.0) * 0.1;

      return {
        glitchIntensity: Math.max(st.dirtyHighlight, st.unbackedHighlight) * 0.34,
        magicDustIntensity: 0.22 + st.unbackedHighlight * 0.36,
        stasisIntensity: st.dirtyHighlight * 0.35,
        brakeReleaseBoost: st.unbackedHighlight * 0.28,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
