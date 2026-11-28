import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateLsassStep4State,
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

export function buildLsassStep4Scene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createVaultPbrPalette(textures);

  root.add(
    buildVaultHallEnvironment(
      palette,
      textures,
      16.5,
      10.5,
      'STEP 04 · GLASS GUARD BOOTH & PPL BLAST SHIELD',
      'SYSMON EID 10 CALLTRACE -> CONTAINMENT + RUNASPPL'
    )
  );

  // Caught photographer cart on left
  const cartRig = buildPhotographerCart(palette);
  cartRig.group.position.set(-3.4, 0, 0.35);
  root.add(cartRig.group);

  const cartShadow = createContactShadow(1.15, 0.9, textures, 0.42);
  cartShadow.position.set(-3.4, 0.022, 0.35);
  root.add(cartShadow);

  // Vault on right with dropping cyan RunAsPPL blast shield
  const vaultRig = buildSafeDepositVault(palette);
  vaultRig.group.position.set(4.0, 0, 0.35);
  vaultRig.group.rotation.y = -Math.PI / 2;
  root.add(vaultRig.group);

  const vaultShadow = createContactShadow(2.1, 2.2, textures, 0.46);
  vaultShadow.position.set(4.0, 0.022, 0.35);
  root.add(vaultShadow);

  const pplShieldMat = palette.cyanPplMat.clone();
  pplShieldMat.transparent = true;
  pplShieldMat.opacity = 0.78;
  const pplShield = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 3.6, 3.2),
    pplShieldMat
  );
  pplShield.position.set(2.35, 5.4, 0.35);
  root.add(pplShield);

  // Elevated Rear Glass Guard Booth (Sysmon EID 10)
  const booth = new THREE.Group();
  booth.position.set(0.2, 3.35, -3.1);

  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.28, 1.9),
    palette.vaultSteelMat
  );
  booth.add(deck);

  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 1.55, 1.55),
    palette.frostedGlassMat
  );
  glass.position.y = 0.92;
  booth.add(glass);

  const beaconMat = palette.violetBoothMat.clone();
  const beacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.34, 16, 12),
    beaconMat
  );
  beacon.position.y = 1.95;
  booth.add(beacon);

  // CallTrace spotlight aimed from booth onto caught cart
  const traceMat = new THREE.MeshStandardMaterial({
    color: 0x7c3aed,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.95,
    transparent: true,
    opacity: 0.0,
    roughness: 0.2,
  });
  const traceCone = new THREE.Mesh(
    new THREE.ConeGeometry(1.4, 5.4, 20, 1, true),
    traceMat
  );
  traceCone.position.set(-1.8, -1.65, 1.7);
  traceCone.rotation.set(0.55, 0, -0.52);
  booth.add(traceCone);
  root.add(booth);

  const boothPlaque = createVaultPlaque(
    'SYSMON EID 10 · 0x1010',
    'CALLTRACE: COMSVCS + DBGCORE',
    '#7c3aed',
    textures,
    3.1,
    0.72
  );
  boothPlaque.position.set(-4.0, 4.15, -2.6);
  root.add(boothPlaque);

  const shieldPlaque = createVaultPlaque(
    'RUNASPPL + CRED GUARD',
    'STATUS_ACCESS_DENIED ENFORCED',
    '#10b981',
    textures,
    3.1,
    0.72
  );
  shieldPlaque.position.set(4.1, 4.15, -2.6);
  root.add(shieldPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.2, 3.35, -3.1);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.0, 2.0, 0.35);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.8, 11.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.2, -0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.2, 0.0),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassStep4State(timeSec, mode);

      beaconMat.emissiveIntensity = 0.3 + st.boothAlarm * 1.25;
      traceMat.opacity = st.callTraceBeam * 0.36;
      traceCone.visible = st.callTraceBeam > 0.04;

      // Drop RunAsPPL blast shield cleanly in front of vault
      pplShield.position.y = 5.4 - st.pplShieldDrop * 3.55;
      pplShieldMat.emissiveIntensity = 0.4 + st.pplShieldDrop * 0.85;

      vaultRig.cutawayCover.rotation.x = -st.cutawayOpen * 0.85 * (1 - st.pplShieldDrop * 0.65);

      return {
        glitchIntensity: st.boothAlarm * 0.3,
        magicDustIntensity: 0.2 + st.callTraceBeam * 0.38,
        stasisIntensity: st.pplShieldDrop * 0.48,
        brakeReleaseBoost: st.pplShieldDrop * 0.34,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
