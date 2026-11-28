import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateLsassStep2State,
  type LsassCutawayMode,
} from '../choreography';
import {
  buildPhotographerCart,
  buildSafeDepositVault,
  buildVaultHallEnvironment,
  createContactShadow,
  createVaultPbrPalette,
  createVaultPlaque,
  disposeStepScene,
} from './pbr-vault-assets';

export function buildLsassStep2Scene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createVaultPbrPalette(textures);

  root.add(
    buildVaultHallEnvironment(
      palette,
      textures,
      16.5,
      10.5,
      'STEP 02 · CERTIFIED PHOTOGRAPHER & 0x1010 APERTURE',
      'RUNDLL32 -> COMSVCS.DLL,#24 -> OPENPROCESS(0x1010)'
    )
  );

  // Brass floor rail guiding the photographer cart
  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(8.5, 0.06, 1.4),
    palette.brushedBrassMat
  );
  rail.position.set(-1.0, 0.03, 0.2);
  root.add(rail);

  const cartRig = buildPhotographerCart(palette);
  cartRig.group.position.set(-4.4, 0, 0.2);
  root.add(cartRig.group);

  const cartShadow = createContactShadow(1.15, 0.9, textures, 0.42);
  cartShadow.position.set(-4.4, 0.022, 0.2);
  root.add(cartShadow);

  const vaultRig = buildSafeDepositVault(palette);
  vaultRig.group.position.set(3.8, 0, 0.2);
  vaultRig.group.rotation.y = -Math.PI / 2;
  root.add(vaultRig.group);

  const vaultShadow = createContactShadow(2.1, 2.2, textures, 0.46);
  vaultShadow.position.set(3.8, 0.022, 0.2);
  root.add(vaultShadow);

  const cartPlaque = createVaultPlaque(
    'SIGNED PROXY CAMERA',
    'COMSVCS.DLL ORDINAL #24 · 0x1010',
    '#f59e0b',
    textures,
    2.9,
    0.72
  );
  cartPlaque.position.set(-3.4, 3.85, -2.4);
  root.add(cartPlaque);

  const vaultPlaque = createVaultPlaque(
    'UNSHIELDED VAULT (PPL=0)',
    'PROCESS_VM_READ GRANTED',
    '#e11d48',
    textures,
    2.9,
    0.72
  );
  vaultPlaque.position.set(3.6, 4.15, -2.4);
  root.add(vaultPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.2, 2.0, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.8, 2.0, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.6, 11.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.0, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.0, 0.2),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassStep2State(timeSec, mode);

      const cx = -4.4 + st.cartRoll * 3.8;
      cartRig.group.position.x = cx;
      cartShadow.position.x = cx;

      cartRig.irisRing.scale.setScalar(1 + st.apertureOpen * 0.42);
      cartRig.xrayConeMat.opacity = st.xrayConeActive * 0.44;
      cartRig.xrayCone.visible = st.xrayConeActive > 0.03;

      vaultRig.cutawayCover.rotation.x = -st.cutawayOpen * 1.25;
      vaultRig.wheel.rotation.z = timeSec * 0.8;
      vaultRig.drawerMat.emissiveIntensity = 0.2 + st.xrayConeActive * 0.95;

      return {
        glitchIntensity: st.xrayConeActive * 0.36,
        magicDustIntensity: 0.2 + st.apertureOpen * 0.34,
        stasisIntensity: st.xrayConeActive * 0.35,
        brakeReleaseBoost: st.cartRoll * 0.24,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
