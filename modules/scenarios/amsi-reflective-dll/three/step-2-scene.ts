import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_STEP_DURATION_SEC,
  evaluateAmsiStep2State,
} from '../choreography';
import {
  buildSixPinFuseBlock,
  buildWorkshopEnvironment,
  createContactShadow,
  createWorkshopPbrPalette,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiStep2Scene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createWorkshopPbrPalette(textures);

  root.add(
    buildWorkshopEnvironment(
      palette,
      textures,
      15.0,
      10.5,
      'STEP #2 · VIRTUALPROTECT 0x20 -> 0x40 RWX',
      'COPY-ON-WRITE FORK · KERNEL ETWTILOGPROTECTVM'
    )
  );

  // Center: Bolted Blue Glass Safety Hatch & Copy-on-Write Memory Cavity
  const cabinetGroup = new THREE.Group();
  cabinetGroup.position.set(0, 0, 0.2);
  cabinetGroup.add(createContactShadow(2.4, 1.5, textures, 0.44));

  const housing = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 2.5, 1.8),
    palette.anodizedSteelMat
  );
  housing.position.y = 1.25;
  cabinetGroup.add(housing);

  const fuseRig = buildSixPinFuseBlock(palette, false);
  fuseRig.group.position.set(0, 1.15, 0.35);
  cabinetGroup.add(fuseRig.group);

  const hatchPivot = new THREE.Group();
  hatchPivot.position.set(-1.55, 1.35, 0.94);
  const glassHatch = new THREE.Mesh(
    new THREE.BoxGeometry(3.1, 1.65, 0.14),
    palette.frostedGlassMat
  );
  glassHatch.position.x = 1.55;
  hatchPivot.add(glassHatch);
  cabinetGroup.add(hatchPivot);

  // Brass Hex Bolt Wrench turning on right edge
  const wrench = new THREE.Group();
  wrench.position.set(1.75, 1.35, 1.15);
  const handle = new THREE.Mesh(
    new THREE.BoxGeometry(1.25, 0.18, 0.18),
    palette.brassJumperMat
  );
  handle.position.x = 0.52;
  wrench.add(handle);
  const socket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.24, 6),
    palette.brassJumperMat
  );
  socket.rotation.x = Math.PI / 2;
  wrench.add(socket);
  cabinetGroup.add(wrench);

  // Violet UV Hinge Sensor Beacon (Ring 0 EtwTiLogProtectVM)
  const uvBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 16, 16),
    palette.violetUvMat
  );
  uvBeacon.position.set(-1.75, 2.95, 0.88);
  cabinetGroup.add(uvBeacon);

  const plaque = createWorkshopPlaque(
    'VIRTUALPROTECT (0x20 -> 0x40)',
    'RING 0 ETWTILOGPROTECTVM',
    '#a855f7',
    textures,
    3.1,
    0.56
  );
  plaque.position.set(0, 3.65, -1.5);
  cabinetGroup.add(plaque);
  root.add(cabinetGroup);

  // Amber Copy-on-Write Private Fork Slab sliding out to the right
  const cowSlab = new THREE.Mesh(
    new THREE.BoxGeometry(2.0, 0.42, 1.2),
    palette.amberRwxMat
  );
  cowSlab.position.set(0.8, 0.65, 0.3);
  root.add(cowSlab);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 1.8, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-1.75, 2.95, 0.88);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.4, 4.3, 10.4),
    defaultCameraTarget: new THREE.Vector3(0, 1.85, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.0, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const s = evaluateAmsiStep2State(t, cutawayMode);

      wrench.rotation.z = s.wrenchAngle;
      hatchPivot.rotation.y = -s.hatchOpenRad;
      cowSlab.position.x = 0.8 + s.cowForkSlide * 2.4;
      palette.amberRwxMat.emissiveIntensity = 0.25 + s.rwxGlow * 0.9;
      palette.violetUvMat.emissiveIntensity = 0.25 + s.ring0Beacon * 0.95;
      uvBeacon.scale.setScalar(0.85 + s.ring0Beacon * 0.45);
      housing.position.y = 1.25 + s.cutawayLift * 0.12;

      return {
        glitchIntensity: s.rwxGlow * 0.36,
        magicDustIntensity: 0.22 + s.ring0Beacon * 0.38,
        stasisIntensity: s.ring0Beacon * 0.42,
        brakeReleaseBoost: s.cowForkSlide * 0.3,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
