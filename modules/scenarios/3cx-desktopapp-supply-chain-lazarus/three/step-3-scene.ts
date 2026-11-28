import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateThreeCxStep3State } from '../choreography';
import {
  buildCleanroomEnvironment,
  buildIconGalleryWall,
  buildVoipPhoneUnit,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  createContactShadow,
  disposeStepScene,
} from './pbr-cleanroom-assets';

export function buildThreeCxStep3Scene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCleanroomPbrPalette(textures);

  root.add(buildCleanroomEnvironment(palette, textures, 15.0, 10.5));

  // Left: Trader Desk + Active VoIP Phone Radio
  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.88, 2.0),
    palette.walnutDeskMat
  );
  desk.position.set(-3.4, 0.44, 0.9);
  desk.castShadow = true;
  root.add(desk);
  root.add(createContactShadow(1.8, 1.2, textures, 0.38));

  const phone = buildVoipPhoneUnit(palette, textures);
  phone.group.position.set(-3.4, 0.9, 0.9);
  phone.hologramSeal.visible = true;
  root.add(phone.group);

  // Center-Back: Public Icon Gallery Wall (GitHub IconStorages)
  const gallery = buildIconGalleryWall(palette, textures);
  gallery.group.position.set(0.6, 0, -1.2);
  root.add(gallery.group);

  // Cyan laser scan beam from phone radio to tile #4
  const scanBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.075, 4.2, 10),
    palette.cyanBeaconMat
  );
  scanBeam.position.set(-1.5, 2.35, -0.05);
  scanBeam.rotation.set(0.55, 0.3, -1.25);
  root.add(scanBeam);

  // Right: Lookalike CDN C2 Relay Dish
  const c2Group = new THREE.Group();
  c2Group.position.set(4.5, 0, 0.6);
  c2Group.add(createContactShadow(1.3, 1.3, textures, 0.38));
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.28, 2.2, 14),
    palette.conveyorSteelMat
  );
  mast.position.y = 1.1;
  c2Group.add(mast);
  const dish = new THREE.Mesh(
    new THREE.ConeGeometry(0.95, 0.45, 20, 1, true),
    palette.crimsonMetalMat
  );
  dish.position.set(0, 2.45, 0);
  dish.rotation.z = Math.PI * 0.35;
  c2Group.add(dish);
  const c2Plaque = createCleanroomPlaque(
    'DECODED C2 RELAY',
    'AKAMAITECHCLOUDSERVICES',
    '#e11d48',
    textures,
    2.4,
    0.55
  );
  c2Plaque.position.set(0, 3.65, -0.4);
  c2Group.add(c2Plaque);
  root.add(c2Group);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.6, 2.2, -0.8);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.5, 2.5, 0.6);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 3.8, 9.2),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.2, -0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.2, -0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const s = evaluateThreeCxStep3State(elapsedSec, cutawayMode);
      phone.lidPivot.rotation.x = -s.cutawayOpen * 1.1;
      phone.riggedGear.rotation.y = elapsedSec * 3.0;
      phone.hoverRadio.position.y = 1.65 + Math.sin(elapsedSec * 3.0) * 0.08;
      scanBeam.visible = s.scanBeamActive > 0.05;
      scanBeam.scale.set(1, Math.max(0.05, s.scanBeamActive), 1);
      gallery.tile4Pivot.rotation.x = -s.tileTilt * 0.28;
      gallery.crimsonStrip.position.y = -0.42 - s.stripPeeled * 0.62;
      gallery.crimsonStrip.position.z = 0.07 + s.stripPeeled * 0.42;
      dish.rotation.y = elapsedSec * (0.6 + s.c2DishLocked * 1.8);
      palette.crimsonMetalMat.emissiveIntensity = 0.25 + s.c2DishLocked * 0.7;
      return {
        glitchIntensity: s.c2DishLocked * 0.28,
        magicDustIntensity: 0.2 + s.scanBeamActive * 0.35,
        stasisIntensity: 0,
        brakeReleaseBoost: s.stripPeeled * 0.32,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
