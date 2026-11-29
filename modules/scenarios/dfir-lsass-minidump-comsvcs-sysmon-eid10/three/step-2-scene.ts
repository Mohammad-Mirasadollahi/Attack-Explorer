import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateLsassStep2State,
  type LsassCutawayMode,
} from '../choreography';
import {
  buildInsiderFigure,
  buildPhotographerCart,
  buildSafeDepositVault,
  buildVaultHallEnvironment,
  createPlaqueCanvasMesh,
  createVaultPbrPalette,
  createVaultPbrTextures,
  disposeStepScene,
} from './pbr-vault-assets';

export function buildLsassStep2Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures = createVaultPbrTextures();
  const palette = createVaultPbrPalette(textures, isSoftwareGl);
  const extraDisposables: (THREE.CanvasTexture | THREE.Material)[] = [];

  const env = buildVaultHallEnvironment(
    root,
    palette,
    'STEP #2 · CERTIFIED PHOTOGRAPHER & OPENPROCESS (0x1010)',
    'rundll32.exe (PID 5412) · comsvcs.dll,#24 -> lsass.exe (PID 684 · PPL = 0)'
  );

  // Brass Floor Trolley Track Leading Straight to Vault #684
  for (const rz of [-0.08, 0.78]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(7.6, 0.04, 0.065),
      palette.brushedBrassMat
    );
    rail.position.set(-0.6, 0.03, rz);
    root.add(rail);
  }

  // Covert Insider Pushing/Directing the Certified Bank Camera Cart
  const insider = buildInsiderFigure(palette);
  insider.position.set(-4.35, 0, 0.35);
  insider.rotation.y = Math.PI / 2;
  root.add(insider);

  // Center-Left: Certified Brass-Framed Vault Photographer Cart
  const cartRig = buildPhotographerCart(palette, {
    scale: 1.06,
    coneLength: 3.35,
  });
  cartRig.group.position.set(-3.1, 0, 0.35);
  root.add(cartRig.group);

  // Right: Unshielded Circular Steel Safe-Deposit Vault (lsass.exe PID 684 · PPL=0)
  const vaultRig = buildSafeDepositVault(palette, {
    label: 'VAULT #684 · lsass.exe',
    subtitle: 'PPL = 0 · 0x00007FF7A8100000',
    accentHex: '#F43F5E',
    scale: 1.04,
  });
  vaultRig.group.position.set(3.4, 0, 0.15);
  vaultRig.group.rotation.y = -Math.PI / 2 + 0.35;
  root.add(vaultRig.group);

  // Rear-Right Architectural Telemetry Plaque (strictly clear of top-left HUD!)
  const telemetryFrame = new THREE.Mesh(
    new THREE.BoxGeometry(5.1, 1.38, 0.14),
    palette.brushedBrassMat
  );
  telemetryFrame.position.set(1.45, 4.45, -2.85);
  root.add(telemetryFrame);

  const telemetryPlaque = createPlaqueCanvasMesh(
    'OpenProcess(0x1010, FALSE, 684)',
    'PROCESS_QUERY_LIMITED_INFO | VM_READ · SYSMON EID 10',
    4.92,
    1.22,
    '#F43F5E',
    '#160918'
  );
  telemetryPlaque.mesh.position.set(1.45, 4.45, -2.77);
  root.add(telemetryPlaque.mesh);
  extraDisposables.push(telemetryPlaque.texture);

  // Callout Anchors matching lsass-section-3d-descriptors.ts
  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.35, 2.5, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.35, 2.25, 0.15);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.3, 4.4, 13.6),
    defaultCameraTarget: new THREE.Vector3(0.35, 2.55, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(1.1, 2.1, 0.3),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: LsassCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateLsassStep2State(timeSec, mode);

      // Phase 1: Certified photographer cart rolls smoothly along brass rails into position
      const cartX = -3.1 + st.cartRoll * 2.55;
      cartRig.group.position.x = cartX;
      insider.position.x = cartX - 1.35;
      primaryAnchor.position.set(cartX + 0.35, 2.55, 0.35);
      cartRig.wheels.forEach((w) => {
        w.rotation.z = -st.cartRoll * Math.PI * 5;
      });

      // Phase 2: Brass aperture iris ring twists wide open (0x1010) & vault cutaway swings open
      cartRig.irisRing.scale.setScalar(1 + st.apertureOpen * 0.48);
      cartRig.irisRing.rotation.x = st.apertureOpen * Math.PI;
      vaultRig.doorPivot.rotation.y = st.cutawayOpen * 1.9;
      vaultRig.wheelGroup.rotation.z = timeSec * 0.7;

      // Phase 3: Crimson X-ray cone penetrates unshielded vault glass into all 6 golden drawers
      const showCone = st.xrayConeActive > 0.03;
      cartRig.xrayCone.visible = showCone;
      cartRig.xrayCoreMat.opacity = st.xrayConeActive * 0.46;
      cartRig.xrayHaloMat.opacity = st.xrayConeActive * 0.24;

      const flashMat = cartRig.flashLamp.material as THREE.MeshStandardMaterial;
      flashMat.emissiveIntensity = 0.3 + st.xrayConeActive * 1.4;

      vaultRig.drawerGlowMats.forEach((m, idx) => {
        const pulse = 0.5 + 0.5 * Math.sin(timeSec * 4.2 + idx * 0.65);
        m.emissiveIntensity = 0.3 + st.xrayConeActive * (0.75 + pulse * 0.45);
      });

      return {
        glitchIntensity: st.xrayConeActive * 0.48,
        magicDustIntensity: 0.2 + st.apertureOpen * 0.32,
        stasisIntensity: 0.1,
        brakeReleaseBoost: st.xrayConeActive * 0.38,
      };
    },
    dispose() {
      env.dispose();
      cartRig.dispose();
      vaultRig.dispose();
      extraDisposables.forEach((d) => d.dispose());
      disposeStepScene(root, textures, palette);
    },
  };
}
