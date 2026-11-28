import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateLsassMemoryPplDiffState,
  type LsassCutawayMode,
} from '../choreography';
import {
  buildSafeDepositVault,
  buildVaultHallEnvironment,
  createContactShadow,
  createVaultPbrPalette,
  createVaultPlaque,
  disposeStepScene,
} from './pbr-vault-assets';

export function buildLsassMemoryDiffScene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createVaultPbrPalette(textures);

  root.add(
    buildVaultHallEnvironment(
      palette,
      textures,
      17.5,
      11.0,
      'MEMORY FORENSICS · PPL=0 EXPOSED VS. RUNASPPL HARDENED',
      '0x00007FF7A8100000 LOGONSESSIONLIST ACCESS COMPARISON'
    )
  );

  // Left: Unshielded Vault (PPL=0) penetrated by crimson X-ray beam
  const leftVault = buildSafeDepositVault(palette);
  leftVault.group.position.set(-3.6, 0, 0.2);
  root.add(leftVault.group);

  const leftShadow = createContactShadow(2.1, 1.8, textures, 0.44);
  leftShadow.position.set(-3.6, 0.022, 0.2);
  root.add(leftShadow);

  const exposedBeamMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    emissive: 0xe11d48,
    emissiveIntensity: 0.9,
    transparent: true,
    opacity: 0.34,
    roughness: 0.2,
  });
  const exposedCone = new THREE.Mesh(
    new THREE.ConeGeometry(1.1, 2.2, 20, 1, true),
    exposedBeamMat
  );
  exposedCone.rotation.x = -Math.PI / 2;
  exposedCone.position.set(-3.6, 1.9, 2.35);
  root.add(exposedCone);

  const leftPlaque = createVaultPlaque(
    'UNSHIELDED · PPL = 0',
    '0x1010 READS LOGONSESSIONLIST',
    '#e11d48',
    textures,
    3.2,
    0.72
  );
  leftPlaque.position.set(-3.6, 4.35, -1.8);
  root.add(leftPlaque);

  // Right: Hardened Vault (RunAsPPL = 1 + Credential Guard) with cyan blast shield
  const rightVault = buildSafeDepositVault(palette);
  rightVault.group.position.set(3.6, 0, 0.2);
  root.add(rightVault.group);

  const rightShadow = createContactShadow(2.1, 1.8, textures, 0.44);
  rightShadow.position.set(3.6, 0.022, 0.2);
  root.add(rightShadow);

  const shieldMat = palette.cyanPplMat.clone();
  shieldMat.transparent = true;
  shieldMat.opacity = 0.72;
  const pplBarrier = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 3.8, 0.24),
    shieldMat
  );
  pplBarrier.position.set(3.6, 1.9, 1.68);
  root.add(pplBarrier);

  const repelRingMat = palette.emeraldSecureMat.clone();
  const repelRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.07, 12, 30),
    repelRingMat
  );
  repelRing.position.set(3.6, 1.9, 1.86);
  root.add(repelRing);

  const rightPlaque = createVaultPlaque(
    'HARDENED · RUNASPPL = 1',
    'STATUS_ACCESS_DENIED + VBS',
    '#38bdf8',
    textures,
    3.2,
    0.72
  );
  rightPlaque.position.set(3.6, 4.35, -1.8);
  root.add(rightPlaque);

  // Rear-mounted Golden Audit Gantry (starts centered at x=0)
  const gantry = new THREE.Group();
  const rearPost = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 4.5, 0.34),
    palette.brushedBrassMat
  );
  rearPost.position.set(0, 2.25, -2.2);
  gantry.add(rearPost);

  const boom = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.24, 4.0),
    palette.brushedBrassMat
  );
  boom.position.set(0, 4.35, -0.3);
  gantry.add(boom);

  const sweepMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xfacc15,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.26,
    roughness: 0.2,
  });
  const sweepPlane = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 3.8, 3.2),
    sweepMat
  );
  sweepPlane.position.set(0, 2.3, 0.2);
  gantry.add(sweepPlane);
  root.add(gantry);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.6, 2.0, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.6, 2.0, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.0, 12.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.0, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.1, 0.2),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassMemoryPplDiffState(timeSec, mode);

      gantry.position.x = st.auditSweepX;
      leftVault.cutawayCover.rotation.x = -st.cutawayOpen * 1.25;
      rightVault.cutawayCover.rotation.x = -st.cutawayOpen * 0.4;
      leftVault.drawerMat.emissiveIntensity = 0.65;
      rightVault.drawerMat.emissiveIntensity = 0.15;

      shieldMat.emissiveIntensity = 0.45 + st.shieldRepelPulse * 0.85;
      repelRing.scale.setScalar(0.85 + st.shieldRepelPulse * 0.4);
      repelRingMat.emissiveIntensity = 0.35 + st.shieldRepelPulse * 0.95;

      return {
        glitchIntensity: 0.22 + (1 - st.shieldRepelPulse) * 0.16,
        magicDustIntensity: 0.22 + st.shieldRepelPulse * 0.38,
        stasisIntensity: st.shieldRepelPulse * 0.42,
        brakeReleaseBoost: st.shieldRepelPulse * 0.32,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
