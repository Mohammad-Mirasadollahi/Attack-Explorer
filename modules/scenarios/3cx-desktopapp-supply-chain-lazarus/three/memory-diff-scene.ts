import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateThreeCxMemoryDiffState } from '../choreography';
import {
  buildCleanroomEnvironment,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  createContactShadow,
  disposeStepScene,
} from './pbr-cleanroom-assets';

export function buildThreeCxMemoryDiffScene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCleanroomPbrPalette(textures);

  root.add(buildCleanroomEnvironment(palette, textures, 15.0, 10.5));

  // Left Forensic Plinth: Clean Stock Microsoft d3dcompiler_47.dll
  const leftGroup = new THREE.Group();
  leftGroup.position.set(-3.1, 0, 0.2);
  leftGroup.add(createContactShadow(1.6, 1.3, textures, 0.4));
  const leftPlinth = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.9, 2.2),
    palette.conveyorSteelMat
  );
  leftPlinth.position.y = 0.45;
  leftGroup.add(leftPlinth);

  const cleanPrism = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.85, 0),
    palette.frostedGlassMat
  );
  cleanPrism.position.y = 1.95;
  leftGroup.add(cleanPrism);

  const cleanSeal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 0.72, 0.16, 20),
    palette.emeraldSealMat
  );
  cleanSeal.position.y = 0.98;
  leftGroup.add(cleanSeal);

  const leftPlaque = createCleanroomPlaque(
    'CLEAN STOCK PRISM',
    'SIGNED MSFT · CLEAN EOF',
    '#10b981',
    textures,
    2.5,
    0.58
  );
  leftPlaque.position.set(0, 3.35, -1.6);
  leftGroup.add(leftPlaque);
  root.add(leftGroup);

  // Right Forensic Plinth: Trojanized Prism + 0xFEEDFACE Amber Cylinder + Unbacked RWX Core
  const rightGroup = new THREE.Group();
  rightGroup.position.set(2.5, 0, 0.2);
  rightGroup.add(createContactShadow(2.4, 1.4, textures, 0.42));
  const rightPlinth = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.9, 2.2),
    palette.conveyorSteelMat
  );
  rightPlinth.position.y = 0.45;
  rightGroup.add(rightPlinth);

  const amberTrailer = new THREE.Mesh(
    new THREE.CylinderGeometry(0.66, 0.66, 0.56, 20),
    palette.amberCoreMat
  );
  amberTrailer.position.set(-0.95, 1.18, 0);
  rightGroup.add(amberTrailer);

  const dirtyPrism = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.82, 0),
    palette.frostedGlassMat
  );
  dirtyPrism.position.set(-0.95, 2.35, 0);
  rightGroup.add(dirtyPrism);

  // Floating Unbacked MEM_PRIVATE RWX Core (zero pedestal!)
  const floatingCore = new THREE.Group();
  floatingCore.position.set(1.1, 2.15, 0);
  const coreSphere = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.56, 0),
    palette.crimsonMetalMat
  );
  floatingCore.add(coreSphere);
  const coreRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.84, 0.06, 12, 28),
    palette.violetWatchMat
  );
  coreRing.rotation.x = Math.PI / 2;
  floatingCore.add(coreRing);
  rightGroup.add(floatingCore);

  const rightPlaque = createCleanroomPlaque(
    '0xFEEDFACE + UNBACKED RWX',
    '312 KB RC4 + 0x1C948200000',
    '#e11d48',
    textures,
    3.4,
    0.58
  );
  rightPlaque.position.set(0, 3.35, -1.6);
  rightGroup.add(rightPlaque);
  root.add(rightGroup);

  // Rear-cantilevered forensic gantry (zero foreground pillars)
  const gantryRail = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.22, 0.26),
    palette.trimMat
  );
  gantryRail.position.set(0, 4.35, -1.0);
  root.add(gantryRail);

  const scannerCarriage = new THREE.Group();
  scannerCarriage.position.set(0, 4.2, 0.2);
  const cantileverArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.24, 1.35),
    palette.conveyorSteelMat
  );
  cantileverArm.position.set(0, 0.12, -0.58);
  scannerCarriage.add(cantileverArm);
  const laserHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.24, 0.42),
    palette.crimsonMetalMat
  );
  scannerCarriage.add(laserHead);
  const laserCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 3.4),
    palette.crimsonMetalMat
  );
  laserCurtain.position.y = -1.78;
  scannerCarriage.add(laserCurtain);
  root.add(scannerCarriage);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.1, 2.0, 0.2);
  root.add(primaryAnchor);
  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.5, 2.2, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.1, 4.2, 10.4),
    defaultCameraTarget: new THREE.Vector3(0.1, 2.0, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.0, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const s = evaluateThreeCxMemoryDiffState(elapsedSec, cutawayMode);
      scannerCarriage.position.x = s.laserSweepX;
      cleanPrism.rotation.y = elapsedSec * 0.8;
      dirtyPrism.rotation.y = -elapsedSec * 0.9;
      dirtyPrism.position.y = 2.35 + s.cutawayOpen * 0.3;
      palette.amberCoreMat.emissiveIntensity = 0.45 + s.amberTrailerHighlight * 0.75;
      floatingCore.position.y = 1.85 + s.floatingCoreLift * 0.65 + Math.sin(elapsedSec * 3.0) * 0.1;
      floatingCore.rotation.y = elapsedSec * 1.6;
      coreRing.rotation.z = elapsedSec * 2.2;
      return {
        glitchIntensity: s.floatingCoreLift * 0.34,
        magicDustIntensity: 0.22 + s.amberTrailerHighlight * 0.3,
        stasisIntensity: 0.2,
        brakeReleaseBoost: s.floatingCoreLift * 0.28,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
