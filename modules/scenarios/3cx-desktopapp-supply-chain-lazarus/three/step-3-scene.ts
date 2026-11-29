import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateThreeCxStep3State } from '../choreography';
import {
  alignBeamBetween,
  buildCleanroomEnvironment,
  buildIconGalleryWall,
  buildTraderDeskAssembly,
  buildVoipPhoneUnit,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  createContactShadow,
  disposeStepScene,
} from './pbr-cleanroom-assets';

function buildParabolicC2Dish(
  palette: ReturnType<typeof createCleanroomPbrPalette>,
  textures: THREE.Texture[]
): {
  group: THREE.Group;
  dishPivot: THREE.Group;
  feedTipLocal: THREE.Vector3;
  beaconTip: THREE.Mesh;
} {
  const group = new THREE.Group();
  group.add(createContactShadow(1.05, 0.95, textures, 0.42));

  // Heavy industrial steel plinth & pedestal column
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.78, 0.9, 0.24, 16),
    palette.anodizedDarkMat
  );
  plinth.position.y = 0.12;
  group.add(plinth);

  const column = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.22, 1.32, 14),
    palette.conveyorSteelMat
  );
  column.position.y = 0.88;
  column.castShadow = true;
  group.add(column);

  // Gimbal azimuth yoke
  const yokeBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.14, 0.3),
    palette.trimMat
  );
  yokeBase.position.y = 1.56;
  group.add(yokeBase);

  for (const sx of [-0.3, 0.3]) {
    const ear = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.44, 0.24),
      palette.trimMat
    );
    ear.position.set(sx, 1.78, 0);
    group.add(ear);
  }

  // Elevation-pivoting true parabolic reflector dish (LatheGeometry) + tripod LNB feed horn
  const dishPivot = new THREE.Group();
  dishPivot.position.set(0, 1.92, 0);

  const dishProfile: THREE.Vector2[] = [];
  for (let i = 0; i <= 10; i++) {
    const r = (i / 10) * 0.95;
    const y = 0.42 * r * r;
    dishProfile.push(new THREE.Vector2(r, y));
  }
  const dishGeo = new THREE.LatheGeometry(dishProfile, 28);
  const dishMat = palette.conveyorSteelMat.clone();
  dishMat.side = THREE.DoubleSide;
  const reflector = new THREE.Mesh(dishGeo, dishMat);
  reflector.rotation.z = Math.PI / 2;
  reflector.position.x = 0.18;
  reflector.castShadow = true;
  dishPivot.add(reflector);

  // Crimson machined rim ring around dish perimeter
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.04, 10, 32),
    palette.crimsonMetalMat
  );
  rim.rotation.y = Math.PI / 2;
  rim.position.x = -0.2;
  dishPivot.add(rim);

  // 3 tripod struts supporting the central LNB feed horn
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.96, 8),
      palette.anodizedDarkMat
    );
    strut.position.set(-0.36, Math.sin(a) * 0.42, Math.cos(a) * 0.42);
    strut.rotation.z = Math.PI / 2 + Math.sin(a) * 0.45;
    strut.rotation.y = -Math.cos(a) * 0.45;
    dishPivot.add(strut);
  }

  const lnbBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.14, 0.28, 14),
    palette.anodizedDarkMat
  );
  lnbBody.rotation.z = Math.PI / 2;
  lnbBody.position.set(-0.62, 0, 0);
  dishPivot.add(lnbBody);

  const beaconTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 14, 14),
    palette.crimsonMetalMat
  );
  beaconTip.position.set(-0.78, 0, 0);
  dishPivot.add(beaconTip);

  group.add(dishPivot);

  const plaque = createCleanroomPlaque(
    'akamaitechcloudservices',
    'DECODED C2 · TLS 443',
    '#e11d48',
    textures,
    2.5,
    0.56
  );
  plaque.position.set(0, 0.56, 0.96);
  plaque.rotation.x = -0.22;
  group.add(plaque);

  return {
    group,
    dishPivot,
    feedTipLocal: new THREE.Vector3(-0.78, 0, 0),
    beaconTip,
  };
}

export function buildThreeCxStep3Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl: boolean
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCleanroomPbrPalette(textures, isSoftwareGl);

  root.add(
    buildCleanroomEnvironment(
      palette,
      textures,
      16.6,
      10.6,
      'STEP #3 · PUBLIC ICON GALLERY DEAD-DROP',
      'raw.githubusercontent.com/IconStorages/icon12.ico',
      '#0284c7'
    )
  );

  // Left: Compact walnut desk with active desk phone & hovering cyan micro-radio
  const desk = buildTraderDeskAssembly(palette, textures, 3.0, 2.1, false);
  desk.position.set(-3.35, 0, 0.85);
  root.add(desk);

  const phone = buildVoipPhoneUnit(palette, textures);
  phone.group.position.set(-3.35, 0.96, 0.85);
  phone.group.rotation.y = 0.28;
  phone.hologramSeal.visible = true;
  phone.hoverRadio.visible = true;
  phone.cipherRibbon.visible = false;
  root.add(phone.group);

  // Center-Back: Architectural Public Art-Gallery Wall with 6 illustrated framed .ico tiles
  const gallery = buildIconGalleryWall(palette, textures);
  gallery.group.position.set(0.0, 0, -1.95);
  root.add(gallery.group);

  // Right: Motorized Parabolic C2 Relay Dish (resolved akamaitechcloudservices[.]com)
  const c2Dish = buildParabolicC2Dish(palette, textures);
  c2Dish.group.position.set(3.65, 0, 0.65);
  root.add(c2Dish.group);

  // Exact point-to-point laser beams (computed via alignBeamBetween each frame)
  const scanBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.05, 1, 12),
    palette.laserCyanMat
  );
  scanBeam.visible = false;
  root.add(scanBeam);

  const c2LockBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.056, 1, 12),
    palette.laserCrimsonMat
  );
  c2LockBeam.visible = false;
  root.add(c2LockBeam);

  // Zero-GC vectors
  const radioWorld = new THREE.Vector3();
  const tile4World = new THREE.Vector3();
  const dishTipWorld = new THREE.Vector3();

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.0, 4.45, -1.9);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-1.1, 0.72, -1.35);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 3.85, 11.4),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.25, -0.25),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.15, 2.2, -1.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const s = evaluateThreeCxStep3State(elapsedSec, cutawayMode);

      phone.lidPivot.rotation.x = -0.88 - s.cutawayOpen * 0.34;
      phone.riggedGear.rotation.y = elapsedSec * 1.8;
      phone.hoverRadio.position.y = 1.74 + Math.sin(elapsedSec * 3.1) * 0.07;

      // Phase 2: Tile #4 (icon12.ico) tilts forward and peels its hidden crimson Base64 trailer strip
      gallery.tile4Pivot.rotation.x = -s.tileTilt * 0.34;
      gallery.crimsonStrip.position.y = -0.44 - s.stripPeeled * 0.52;
      gallery.crimsonStrip.position.z = 0.04 + s.stripPeeled * 0.44;
      gallery.crimsonStrip.rotation.x = s.stripPeeled * 0.38;

      // Phase 3: Parabolic C2 dish smoothly tracks & locks onto phone radio
      c2Dish.dishPivot.rotation.y = -0.25 + s.c2DishLocked * 0.3;
      c2Dish.dishPivot.rotation.z = s.c2DishLocked * 0.14;
      c2Dish.beaconTip.scale.setScalar(
        0.95 + s.c2DishLocked * (0.35 + 0.18 * Math.sin(elapsedSec * 7))
      );

      // Update matrices and align both beams cleanly to exact endpoints
      root.updateMatrixWorld(true);
      radioWorld.copy(phone.radioEmitLocal).applyMatrix4(phone.group.matrixWorld);
      root.worldToLocal(radioWorld);

      if (s.scanBeamActive > 0.05) {
        tile4World
          .copy(gallery.tile4TargetLocal)
          .applyMatrix4(gallery.group.matrixWorld);
        root.worldToLocal(tile4World);
        scanBeam.visible = true;
        alignBeamBetween(scanBeam, radioWorld, tile4World, 0.8 + s.scanBeamActive * 0.4);
      } else {
        scanBeam.visible = false;
      }

      if (s.c2DishLocked > 0.08) {
        dishTipWorld
          .copy(c2Dish.feedTipLocal)
          .applyMatrix4(c2Dish.dishPivot.matrixWorld);
        root.worldToLocal(dishTipWorld);
        c2LockBeam.visible = true;
        alignBeamBetween(c2LockBeam, radioWorld, dishTipWorld, 0.85 + s.c2DishLocked * 0.5);
      } else {
        c2LockBeam.visible = false;
      }

      return {
        glitchIntensity: s.stripPeeled * 0.25,
        magicDustIntensity: 0.2 + s.scanBeamActive * 0.34,
        stasisIntensity: 0.1,
        brakeReleaseBoost: s.c2DishLocked * 0.38,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
