import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateThreeCxMemoryDiffState } from '../choreography';
import {
  buildCleanroomEnvironment,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  createContactShadow,
  createFeedfaceCylinderMesh,
  disposeStepScene,
} from './pbr-cleanroom-assets';

export function buildThreeCxMemoryDiffScene(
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
      16.2,
      10.4,
      'MEMORY FORENSICS · PE OVERLAY & UNBACKED RWX DIFF',
      'CLEAN d3dcompiler_47.dll VS. COMPROMISED PID 7120',
      '#e11d48'
    )
  );

  // Full-width stainless-steel forensic inspection bench
  const benchGroup = new THREE.Group();
  benchGroup.position.set(0, 0, 0.2);
  benchGroup.add(createContactShadow(5.8, 1.85, textures, 0.42));

  const benchSlab = new THREE.Mesh(
    new THREE.BoxGeometry(11.0, 0.26, 3.2),
    palette.conveyorSteelMat
  );
  benchSlab.position.y = 0.85;
  benchSlab.castShadow = true;
  benchSlab.receiveShadow = true;
  benchGroup.add(benchSlab);

  for (const sx of [-4.8, 0.0, 4.8]) {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.76, 2.7),
      palette.trimMat
    );
    leg.position.set(sx, 0.38, 0);
    benchGroup.add(leg);
  }

  // Dark anodized recessed inspection bays (left baseline vs right compromised)
  const leftBay = new THREE.Mesh(
    new THREE.BoxGeometry(4.3, 0.06, 2.45),
    palette.anodizedDarkMat
  );
  leftBay.position.set(-2.95, 1.0, 0);
  benchGroup.add(leftBay);

  const rightBay = new THREE.Mesh(
    new THREE.BoxGeometry(5.3, 0.06, 2.45),
    palette.anodizedDarkMat
  );
  rightBay.position.set(2.35, 1.0, 0);
  benchGroup.add(rightBay);

  // Central brushed-brass forensic divider bar
  const divider = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.14, 2.7),
    palette.goldBrassMat
  );
  divider.position.set(-0.55, 1.04, 0);
  benchGroup.add(divider);
  root.add(benchGroup);

  // -------------------------------------------------------------------------
  // LEFT BAY: CLEAN SIGNED MICROSOFT d3dcompiler_47.dll (ZERO OVERLAY / ZERO RWX)
  // -------------------------------------------------------------------------
  const cleanPad = new THREE.Mesh(
    new THREE.CylinderGeometry(0.86, 0.94, 0.16, 24),
    palette.emeraldSealMat
  );
  cleanPad.position.set(-2.95, 1.11, 0.15);
  root.add(cleanPad);

  const cleanPrism = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.82, 0),
    palette.frostedGlassMat
  );
  cleanPrism.position.set(-2.95, 1.98, 0.15);
  cleanPrism.renderOrder = 3;
  root.add(cleanPrism);

  // Clean inner verified emerald core showing authentic Direct3D code signature
  const cleanHeart = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.32, 0),
    palette.emeraldSealMat
  );
  cleanHeart.position.set(-2.95, 1.98, 0.15);
  root.add(cleanHeart);

  const leftPlaque = createCleanroomPlaque(
    'CLEAN BASELINE (MS SIGNED)',
    'd3dcompiler_47.dll · EOF 0B · NO RWX',
    '#10b981',
    textures,
    3.35,
    0.56
  );
  leftPlaque.position.set(-2.85, 0.62, 1.94);
  leftPlaque.rotation.x = -0.18;
  root.add(leftPlaque);

  // -------------------------------------------------------------------------
  // RIGHT BAY A: TAMPERED d3dcompiler_47.dll @ 0x7FF8A1000000 (+ 0xFEEDFACE 312KB RC4)
  // -------------------------------------------------------------------------
  const dirtyPedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.84, 0.92, 0.14, 24),
    palette.trimMat
  );
  dirtyPedestal.position.set(0.95, 1.1, 0.15);
  root.add(dirtyPedestal);

  // Printed amber cylinder tucked directly underneath the oversized frosted prism
  const amberBlock = createFeedfaceCylinderMesh(palette, textures);
  amberBlock.position.set(0.95, 1.48, 0.15);
  root.add(amberBlock);

  const amberGlowRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.76, 0.045, 10, 32),
    palette.amberCoreMat
  );
  amberGlowRing.rotation.x = Math.PI / 2;
  amberGlowRing.position.set(0.95, 1.48, 0.15);
  root.add(amberGlowRing);

  const dirtyPrism = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.82, 0),
    palette.frostedGlassMat
  );
  dirtyPrism.position.set(0.95, 2.52, 0.15);
  dirtyPrism.renderOrder = 3;
  root.add(dirtyPrism);

  // -------------------------------------------------------------------------
  // RIGHT BAY B: UNBACKED MEM_PRIVATE RWX CORES (ZERO PEDESTAL — FLOATING IN RAM!)
  // -------------------------------------------------------------------------
  // Explicit dashed empty-pedestal floor ring proving NO file/disk backing beneath the floating cores
  const emptyDiskRing = new THREE.Group();
  emptyDiskRing.position.set(3.25, 1.06, 0.15);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const dash = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.035, 0.08),
      palette.crimsonMetalMat
    );
    dash.position.set(Math.cos(a) * 0.72, 0, Math.sin(a) * 0.72);
    dash.rotation.y = -a;
    emptyDiskRing.add(dash);
  }
  root.add(emptyDiskRing);

  // Dual stacked unbacked RWX cores:
  // 1) Lower core: 0x000001C948200000 (SmoothOperator 312 KB loader)
  // 2) Upper core: 0x000001C948280000 (ICONICSTEALER & Selective Gopuram 228 KB)
  const floatingCoreGroup = new THREE.Group();
  floatingCoreGroup.position.set(3.25, 2.25, 0.15);

  const loaderCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.46, 0),
    palette.cyanBeaconMat
  );
  loaderCore.position.y = -0.32;
  floatingCoreGroup.add(loaderCore);

  const loaderRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.036, 10, 28),
    palette.crimsonMetalMat
  );
  loaderRing.rotation.x = Math.PI / 2;
  loaderRing.position.y = -0.32;
  floatingCoreGroup.add(loaderRing);

  const stealerCore = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.42, 0),
    palette.crimsonMetalMat
  );
  stealerCore.position.y = 0.54;
  floatingCoreGroup.add(stealerCore);

  const stealerCrown = new THREE.Mesh(
    new THREE.TorusGeometry(0.58, 0.034, 10, 28),
    palette.goldBrassMat
  );
  stealerCrown.rotation.x = Math.PI / 2;
  stealerCrown.position.y = 0.54;
  floatingCoreGroup.add(stealerCrown);

  root.add(floatingCoreGroup);

  const rightPlaque = createCleanroomPlaque(
    'COMPROMISED PID 7120 (RWX)',
    '0xFEEDFACE + UNBACKED 0x1C948200000',
    '#e11d48',
    textures,
    4.15,
    0.56
  );
  rightPlaque.position.set(2.15, 0.62, 1.94);
  rightPlaque.rotation.x = -0.18;
  root.add(rightPlaque);

  // Rear-cantilevered forensic overhead laser gantry (zero front columns, starts cleanly at x = 0)
  const rearRail = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.2, 0.28),
    palette.conveyorSteelMat
  );
  rearRail.position.set(0, 4.18, -1.65);
  root.add(rearRail);

  for (const sx of [-5.1, 5.1]) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 4.28, 0.28),
      palette.trimMat
    );
    post.position.set(sx, 2.14, -1.65);
    root.add(post);
  }

  const scanHead = new THREE.Group();
  scanHead.position.set(0, 4.18, -1.65);

  const carriage = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.34, 0.48),
    palette.anodizedDarkMat
  );
  scanHead.add(carriage);

  const cantileverArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.16, 1.85),
    palette.conveyorSteelMat
  );
  cantileverArm.position.set(0, -0.06, 0.92);
  scanHead.add(cantileverArm);

  const emitterHead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.12, 0.26, 16),
    palette.crimsonMetalMat
  );
  emitterHead.position.set(0, -0.22, 1.8);
  scanHead.add(emitterHead);

  const laserCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(0.08, 3.05),
    new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.46,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  laserCurtain.position.set(0, -1.74, 1.8);
  scanHead.add(laserCurtain);

  const laserCrossPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 3.05),
    new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  laserCrossPlane.rotation.y = Math.PI / 2;
  laserCrossPlane.position.set(0, -1.74, 1.8);
  scanHead.add(laserCrossPlane);

  root.add(scanHead);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.95, 3.15, 0.15);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.35, 3.45, 0.15);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.1, 4.45, 11.4),
    defaultCameraTarget: new THREE.Vector3(0.1, 1.95, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(1.4, 2.2, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const s = evaluateThreeCxMemoryDiffState(elapsedSec, cutawayMode);

      // Sweeping forensic comparison laser (starts at x=0 for top-left HUD safety)
      scanHead.position.x = s.laserSweepX;

      // Left clean prism rotates smoothly & serenely
      cleanPrism.rotation.y = elapsedSec * 0.55;
      cleanHeart.rotation.y = -elapsedSec * 0.8;

      // Right tampered prism lifts slightly along cutaway seam to reveal glowing 0xFEEDFACE cylinder
      dirtyPrism.rotation.y = elapsedSec * 0.65;
      dirtyPrism.position.y = 2.48 + s.cutawayOpen * 0.34;
      amberBlock.rotation.y = elapsedSec * 0.45;
      amberGlowRing.scale.setScalar(
        0.95 + s.amberTrailerHighlight * (0.22 + 0.08 * Math.sin(elapsedSec * 6))
      );
      palette.amberCoreMat.emissiveIntensity =
        0.48 + s.amberTrailerHighlight * 0.72;

      // Two unbacked MEM_PRIVATE RWX cores hover freely above empty dashed disk ring
      floatingCoreGroup.position.y =
        2.15 + s.floatingCoreLift * 0.52 + Math.sin(elapsedSec * 2.8) * 0.1;
      loaderCore.rotation.y = elapsedSec * 1.4;
      loaderRing.rotation.z = elapsedSec * 2.2;
      stealerCore.rotation.y = -elapsedSec * 1.6;
      stealerCrown.rotation.z = -elapsedSec * 2.0;

      return {
        glitchIntensity: s.floatingCoreLift * 0.34,
        magicDustIntensity: 0.22 + s.amberTrailerHighlight * 0.4,
        stasisIntensity: 0.1,
        brakeReleaseBoost: s.floatingCoreLift * 0.34,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
