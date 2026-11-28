import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateLsassStep3State,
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

export function buildLsassStep3Scene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createVaultPbrPalette(textures);

  root.add(
    buildVaultHallEnvironment(
      palette,
      textures,
      16.5,
      10.5,
      'STEP 03 · INSTANT X-RAY NEGATIVE & MDMP STAGING',
      'MINIDUMPWRITEDUMP -> 48.2 MB DEBUG.DMP (4D 44 4D 50)'
    )
  );

  // Left: Corridor Packing Table + Kraft Envelope + Ejecting MDMP Negative
  const table = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 1.2, 2.0),
    palette.mahoganyWoodMat
  );
  table.position.set(-4.2, 0.6, 0.2);
  table.castShadow = true;
  table.receiveShadow = true;
  root.add(table);

  const tableShadow = createContactShadow(2.0, 1.35, textures, 0.42);
  tableShadow.position.set(-4.2, 0.022, 0.2);
  root.add(tableShadow);

  const kraftSleeve = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.16, 1.15),
    palette.kraftSleeveMat
  );
  kraftSleeve.position.set(-4.85, 1.28, 0.2);
  root.add(kraftSleeve);

  const negativeMat = palette.paperNegativeMat.clone();
  const negative = new THREE.Mesh(
    new THREE.BoxGeometry(1.25, 0.07, 0.9),
    negativeMat
  );
  negative.position.set(-1.3, 2.0, 0.2);
  root.add(negative);

  const mdmpStamp = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.09, 0.24),
    palette.crimsonXrayMat
  );
  mdmpStamp.position.set(0, 0.03, 0);
  negative.add(mdmpStamp);

  // Center: Brass X-Ray Camera Cart flashing into open vault
  const cartRig = buildPhotographerCart(palette);
  cartRig.group.position.set(-0.2, 0, 0.2);
  root.add(cartRig.group);

  const cartShadow = createContactShadow(1.15, 0.9, textures, 0.42);
  cartShadow.position.set(-0.2, 0.022, 0.2);
  root.add(cartShadow);

  const flashLampMat = palette.crimsonXrayMat.clone();
  const flashHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 12),
    flashLampMat
  );
  flashHead.position.set(-0.2, 3.0, 0.2);
  root.add(flashHead);

  // Right: Safe-Deposit Vault
  const vaultRig = buildSafeDepositVault(palette);
  vaultRig.group.position.set(4.2, 0, 0.2);
  vaultRig.group.rotation.y = -Math.PI / 2;
  root.add(vaultRig.group);

  const vaultShadow = createContactShadow(2.1, 2.2, textures, 0.46);
  vaultShadow.position.set(4.2, 0.022, 0.2);
  root.add(vaultShadow);

  const negPlaque = createVaultPlaque(
    'SYSMON EID 11 · DEBUG.DMP',
    'MAGIC BYTES 4D 44 4D 50 (MDMP)',
    '#f43f5e',
    textures,
    3.0,
    0.72
  );
  negPlaque.position.set(-4.0, 3.55, -2.4);
  root.add(negPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.2, 2.0, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-4.2, 1.5, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.6, 11.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 1.9, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(-0.6, 1.9, 0.2),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassStep3State(timeSec, mode);

      vaultRig.cutawayCover.rotation.x = -st.cutawayOpen * 1.25;
      vaultRig.drawerMat.emissiveIntensity = 0.25 + st.flashIntensity * 1.1;

      flashLampMat.emissiveIntensity = 0.3 + st.flashIntensity * 1.6;
      cartRig.xrayConeMat.opacity = st.flashIntensity * 0.45;
      cartRig.xrayCone.visible = st.flashIntensity > 0.05;

      // Eject negative from camera back onto table, then slide into kraft envelope
      negative.visible = st.negativeEject > 0.02;
      const ejectX = -1.2 - st.negativeEject * 1.95 - st.sleeveInsert * 1.7;
      const ejectY = 2.0 - st.negativeEject * 0.65 - st.sleeveInsert * 0.06;
      negative.position.set(ejectX, ejectY, 0.2);
      mdmpStamp.visible = st.mdmpStamped;

      return {
        glitchIntensity: st.flashIntensity * 0.42,
        magicDustIntensity: 0.22 + st.negativeEject * 0.36,
        stasisIntensity: st.sleeveInsert * 0.38,
        brakeReleaseBoost: st.mdmpStamped ? 0.32 : 0.08,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
