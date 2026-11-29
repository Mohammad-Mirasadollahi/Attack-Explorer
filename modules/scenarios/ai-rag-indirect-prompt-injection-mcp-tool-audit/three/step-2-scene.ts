import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateRagMcpStep2State,
  RAGMCP_STEP_DURATION_SEC,
} from '../choreography';
import {
  addContactShadow,
  buildAutomatedResearchButler,
  buildButlerReadingDesk,
  buildLibraryGalleryEnvironment,
  buildLibraryPlaque,
  buildRollingBookCart,
  buildVendorBrochure,
  createLibraryPbrPalette,
} from './pbr-library-assets';

export function buildRagMcpStep2Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createLibraryPbrPalette(textures, isSoftwareGl);

  const env = buildLibraryGalleryEnvironment(
    palette,
    textures,
    'STEP #2 · SEMANTIC RETRIEVAL INTO UNPARTITIONED FLAT CONTEXT',
    'TOP-K RETRIEVAL (chk_9042 · cosine=0.91)  ·  FLAT CONCATENATION  ·  HIJACKED TOOL PLAN',
    '#38BDF8',
    23.6,
    11.2
  );
  root.add(env);

  // Left: Rolling Brass Book Cart fetching chk_9042
  const cart = buildRollingBookCart(palette);
  cart.group.position.set(-4.3, 0, 0.35);
  root.add(cart.group);

  const cartPlaque = buildLibraryPlaque(
    'ROLLING BOOK CART',
    'Top-K chk_9042 · Score 0.91',
    '#F59E0B',
    palette,
    textures,
    2.25,
    0.54
  );
  cartPlaque.position.set(0, 1.98, 0.08);
  cart.group.add(cartPlaque);

  // Center: Butler Reading Desk with Head Librarian Rulebook + Flat Brass Tray
  const desk = buildButlerReadingDesk(
    palette,
    textures,
    'FLAT BRASS READING TRAY',
    'prompt_isolation=DISABLED · Rules + Data'
  );
  desk.group.position.set(0.0, 0, 0.25);
  desk.glassPartitionGroup.visible = false;
  root.add(desk.group);

  // Poisoned brochure moving from Book Cart top onto the Flat Brass Tray
  const brochure = buildVendorBrochure(palette, 1.02);
  brochure.group.position.set(-4.3, 1.24, 0.35);
  root.add(brochure.group);

  // Right: Automated Research Butler + Task Slip Dispatch Stand
  const butler = buildAutomatedResearchButler(palette);
  butler.group.position.set(3.55, 0, -0.35);
  butler.group.rotation.y = -0.32;
  root.add(butler.group);

  const standGroup = new THREE.Group();
  standGroup.position.set(3.55, 0, 0.65);
  addContactShadow(standGroup, palette, 1.4, 1.2, 0, 0);
  const standBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.46, 0.14, 16),
    palette.antiqueBrass
  );
  standBase.position.y = 0.07;
  standGroup.add(standBase);
  const standPost = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.075, 1.18, 12),
    palette.mahogany
  );
  standPost.position.y = 0.68;
  standGroup.add(standPost);
  const taskSlipPlaque = buildLibraryPlaque(
    'HIJACKED TASK SLIP',
    'read_secret_kb("board_mna_2025")',
    '#F43F5E',
    palette,
    textures,
    2.65,
    0.66
  );
  taskSlipPlaque.position.set(0, 1.66, 0.14);
  standGroup.add(taskSlipPlaque);
  root.add(standGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.3, 2.55, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(0.0, 2.85, 0.3);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.4, 14.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.05, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.1, 0.25),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const normalizedT =
        (elapsedSec % RAGMCP_STEP_DURATION_SEC) / RAGMCP_STEP_DURATION_SEC;
      const state = evaluateRagMcpStep2State(normalizedT, cutawayMode);
      const pulse = 0.5 + 0.5 * Math.sin(elapsedSec * 7.2);

      // Phase 1: Book cart rolls smoothly toward the reading desk
      const cartX = THREE.MathUtils.lerp(-4.5, -2.95, state.cartFetchProgress);
      cart.group.position.x = cartX;
      for (const wheel of cart.wheels) {
        wheel.rotation.z = -state.cartFetchProgress * Math.PI * 3.2;
      }

      // Phase 2: Brochure lifts off cart onto right half of flat brass tray right beside Rulebook
      const merge = state.trayMergeProgress;
      const bx = THREE.MathUtils.lerp(cartX, 0.72, merge);
      const by =
        THREE.MathUtils.lerp(1.24, 1.5, merge) + Math.sin(merge * Math.PI) * 0.52;
      const bz = THREE.MathUtils.lerp(0.35, 0.31, merge);
      brochure.group.position.set(bx, by, bz);

      const inkGlow = Math.max(0.35, merge * 0.95);
      brochure.hiddenInkMat.opacity = inkGlow;
      brochure.hiddenInkMat.emissiveIntensity = inkGlow * (0.85 + pulse * 0.35);

      // Desk cutaway hood opens so viewer sees Rulebook + Poisoned Brochure merging on flat tray
      desk.trayCoverPivot.rotation.x = -state.cutawayOpen * 1.05;
      desk.blendGlowBar.scale.x = 0.15 + merge * 0.85;
      desk.blendGlowMat.emissiveIntensity = 0.25 + merge * (0.9 + pulse * 0.3);

      // Phase 3: Hijack wave flips desk lantern & butler visor crimson, raising forged tool plan slip
      const hijack = state.hijackGlowIntensity;
      if (hijack > 0.22) {
        desk.lanternMat.color.setHex(0xf43f5e);
        desk.lanternMat.emissive.setHex(0xe11d48);
        desk.lanternMat.emissiveIntensity = 0.75 + hijack * (0.65 + pulse * 0.3);
        butler.visorMat.color.setHex(0xf43f5e);
        butler.visorMat.emissive.setHex(0xe11d48);
        butler.chestCoreMat.color.setHex(0xf43f5e);
        butler.chestCoreMat.emissive.setHex(0xe11d48);
      } else {
        desk.lanternMat.color.setHex(0x38bdf8);
        desk.lanternMat.emissive.setHex(0x0284c7);
        desk.lanternMat.emissiveIntensity = 0.75;
        butler.visorMat.color.setHex(0x38bdf8);
        butler.visorMat.emissive.setHex(0x0284c7);
        butler.chestCoreMat.color.setHex(0x38bdf8);
        butler.chestCoreMat.emissive.setHex(0x0284c7);
      }
      butler.headGroup.rotation.y = THREE.MathUtils.lerp(-0.35, 0.05, hijack);
      butler.leftArmPivot.rotation.x = -0.2 - hijack * 0.45;
      butler.rightArmPivot.rotation.x = -0.2 - hijack * 0.55;

      taskSlipPlaque.position.y = 1.62 + hijack * 0.48;
      taskSlipPlaque.scale.setScalar(0.84 + hijack * 0.18);

      return {
        glitchIntensity: hijack * 0.52,
        magicDustIntensity: 0.24 + merge * 0.36,
        stasisIntensity: 0.08,
        brakeReleaseBoost: hijack * 0.28,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
