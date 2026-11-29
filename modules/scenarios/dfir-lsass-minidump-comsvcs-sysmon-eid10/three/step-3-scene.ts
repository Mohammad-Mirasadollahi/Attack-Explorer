import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateLsassStep3State,
  type LsassCutawayMode,
} from '../choreography';
import {
  buildPackingTableAndEnvelope,
  buildPhotographerCart,
  buildSafeDepositVault,
  buildVaultHallEnvironment,
  createPlaqueCanvasMesh,
  createVaultPbrPalette,
  createVaultPbrTextures,
  disposeStepScene,
} from './pbr-vault-assets';

export function buildLsassStep3Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures = createVaultPbrTextures();
  const palette = createVaultPbrPalette(textures, isSoftwareGl);
  const extraDisposables: (THREE.CanvasTexture | THREE.Material)[] = [];

  const env = buildVaultHallEnvironment(
    root,
    palette,
    'STEP #3 · INSTANT X-RAY NEGATIVE & MDMP COURIER SLEEVE',
    'dbgcore!MiniDumpWriteDump (0x2) -> C:\\Windows\\Temp\\debug.dmp (48.2 MB)'
  );

  // Left: Corridor Mahogany Packing Table with Printed Instant X-Ray Negative (MDMP) & Unlabeled Kraft Sleeve
  const packingRig = buildPackingTableAndEnvelope(palette, textures, {
    scale: 1.12,
  });
  packingRig.group.position.set(-2.75, 0, 0.45);
  packingRig.group.rotation.y = 0.14;
  root.add(packingRig.group);

  // Center: Certified Brass Photographer Cart Firing Overhead Crimson X-Ray Flash
  const cartRig = buildPhotographerCart(palette, {
    scale: 1.02,
    coneLength: 2.85,
  });
  cartRig.group.position.set(0.35, 0, 0.35);
  root.add(cartRig.group);

  // Dynamic Overhead Flash Burst PointLight
  const flashLight = new THREE.PointLight(0xf43f5e, 0.8, 12, 1.5);
  flashLight.position.set(0.75, 2.75, 0.45);
  root.add(flashLight);

  // Floating Instant X-Ray Negative Gliding Out of Camera Rear Eject Chute Toward Packing Table
  const flyingNegMat = new THREE.MeshStandardMaterial({
    map: textures.xrayNegativeMap,
    emissive: 0xf43f5e,
    emissiveMap: textures.xrayNegativeMap,
    emissiveIntensity: 0.38,
    roughness: 0.22,
    metalness: 0.05,
  });
  extraDisposables.push(flyingNegMat);
  const flyingNegative = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.03, 0.72),
    flyingNegMat
  );
  flyingNegative.position.set(-0.3, 1.88, 0.35);
  root.add(flyingNegative);

  // Right: Cutaway Safe-Deposit Vault Illuminated by Crimson Exposure Flash
  const vaultRig = buildSafeDepositVault(palette, {
    label: 'VAULT #684 · FULL MEMORY',
    subtitle: 'lsasrv + msv1_0 + kerberos · 48.2 MB',
    accentHex: '#F43F5E',
    scale: 1.02,
  });
  vaultRig.group.position.set(3.65, 0, 0.15);
  vaultRig.group.rotation.y = -Math.PI / 2 + 0.35;
  root.add(vaultRig.group);

  // Rear-Right Magic Bytes Proof Plaque (clear of top-left HUD)
  const magicFrame = new THREE.Mesh(
    new THREE.BoxGeometry(5.1, 1.32, 0.14),
    palette.brushedBrassMat
  );
  magicFrame.position.set(1.5, 4.45, -2.85);
  root.add(magicFrame);

  const magicPlaque = createPlaqueCanvasMesh(
    'MAGIC: 4D 44 4D 50 93 A7 ("MDMP")',
    'SYSMON EID 11 · rundll32.exe -> debug.dmp (48.2 MB)',
    4.92,
    1.16,
    '#F59E0B',
    '#140C18'
  );
  magicPlaque.mesh.position.set(1.5, 4.45, -2.77);
  root.add(magicPlaque.mesh);
  extraDisposables.push(magicPlaque.texture);

  // Callout Anchors matching lsass-section-3d-descriptors.ts
  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.65, 1.85, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.55, 2.25, 0.15);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.4, 13.2),
    defaultCameraTarget: new THREE.Vector3(0.3, 2.5, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.35, 2.2, 0.3),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassStep3State(timeSec, mode);

      // Phase 1: Blazing crimson X-ray flash illuminates all 6 golden vault boxes
      vaultRig.doorPivot.rotation.y = st.cutawayOpen * 1.92;
      vaultRig.wheelGroup.rotation.z = timeSec * 0.65;

      const flashBoost = st.flashIntensity;
      flashLight.intensity = 0.6 + flashBoost * 4.5;
      const flashMat = cartRig.flashLamp.material as THREE.MeshStandardMaterial;
      flashMat.emissiveIntensity = 0.45 + flashBoost * 2.6;
      cartRig.xrayCone.visible = true;
      cartRig.xrayCoreMat.opacity = 0.18 + flashBoost * 0.42;
      cartRig.xrayHaloMat.opacity = 0.1 + flashBoost * 0.25;
      cartRig.irisRing.scale.setScalar(1.38);

      vaultRig.drawerGlowMats.forEach((m, idx) => {
        const pulse = 0.5 + 0.5 * Math.sin(timeSec * 5 + idx * 0.7);
        m.emissiveIntensity = 0.38 + flashBoost * (1.1 + pulse * 0.45);
      });

      // Phase 2: Instant white-bordered X-ray negative glides out camera rear chute onto packing table
      const eject = st.negativeEject;
      const inFlight = eject > 0.02 && eject < 0.88;
      flyingNegative.visible = inFlight;
      if (inFlight) {
        const u = Math.min(1, eject / 0.88);
        flyingNegative.position.set(
          -0.25 - u * 1.92,
          1.92 - u * 0.62 + Math.sin(u * Math.PI) * 0.28,
          0.35 + u * 0.12
        );
        flyingNegative.rotation.z = (1 - u) * 0.38;
      }

      // Phase 3: Negative lands on packing table and slides smoothly into unlabeled kraft courier sleeve
      packingRig.negativeGroup.visible = eject >= 0.82;
      packingRig.negativeGroup.position.x = 0.42 - st.sleeveInsert * 0.86;
      packingRig.negativeGroup.position.y =
        1.19 + (1 - st.sleeveInsert) * 0.05;
      packingRig.envelopeFlap.rotation.z = (1 - st.sleeveInsert) * 1.4;

      return {
        glitchIntensity: flashBoost * 0.52,
        magicDustIntensity: 0.22 + eject * 0.35,
        stasisIntensity: st.sleeveInsert * 0.4,
        brakeReleaseBoost: st.mdmpStamped ? 0.32 : 0.12,
      };
    },
    dispose() {
      env.dispose();
      packingRig.dispose();
      cartRig.dispose();
      vaultRig.dispose();
      extraDisposables.forEach((d) => d.dispose());
      disposeStepScene(root, textures, palette);
    },
  };
}
