import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import {
  KERB_STEP_DURATION_SEC,
  evaluateKerbMemoryDiffState,
} from '../choreography';
import {
  addContactShadow,
  buildBrassTumblerWheel,
  buildBronzeVoucher,
  buildHotelRoomArchitecture,
  createHotelBrassPlaqueTexture,
  createHotelPbrPalette,
  createHotelTelemetryScreenTexture,
} from './pbr-hotel-assets';

/**
 * Standalone Photorealistic PBR 24s Memory Forensics Scene (`kerb-memory-rc4diff`):
 * Side-by-side LSASS Kerberos Ticket Cache Comparison Hall:
 * Left: Exposed RC4-HMAC (0x17) Basement Tumbler Bench (cracked in 6s at 1.42 GH/s)
 * Right: Hardened AES-256 (0x12) + 120-Char Auto-Rotated gMSA Emerald Vault
 * Center (starting at x = 0 clear of top-left HUD!): Sweeping Overhead Brass Audit Gantry.
 */
export function buildKerbMemoryDiffScene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHotelPbrPalette(textures);

  buildHotelRoomArchitecture(root, palette, 18, 12, 6.2);

  // Center brass floor divider inlay
  const divider = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 8.6), palette.brass);
  divider.position.set(0, 0.02, 0.2);
  root.add(divider);

  // ── LEFT CHAMBER (x = -3.8): WEAK RC4-HMAC (0x17) BENCH ──
  const leftGroup = new THREE.Group();
  leftGroup.position.set(-3.8, 0, 0.0);
  addContactShadow(leftGroup, palette.contactShadowTex, 4.6, 2.4);

  const leftBase = new THREE.Mesh(new THREE.BoxGeometry(4.1, 1.22, 1.85), palette.basementConcrete);
  leftBase.position.y = 0.61;
  leftBase.castShadow = !isSoftwareGl;
  leftGroup.add(leftBase);

  const leftTop = new THREE.Mesh(new THREE.BoxGeometry(4.28, 0.12, 1.98), palette.brushedSteel);
  leftTop.position.y = 1.28;
  leftGroup.add(leftTop);

  const leftPlaqueTex = createHotelBrassPlaqueTexture('WEAK SEAL · RC4 0x17', '0x7FF9B4100000 · CRACKED 6s', textures);
  const leftPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.65, 0.62),
    new THREE.MeshStandardMaterial({ map: leftPlaqueTex, roughness: 0.4, metalness: 0.38 })
  );
  leftPlaque.position.set(0, 0.62, 0.95);
  leftGroup.add(leftPlaque);

  const leftTumblers: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const wheel = buildBrassTumblerWheel(palette, 0.44);
    wheel.position.set(-1.12 + i * 1.12, 2.1, -0.1);
    leftGroup.add(wheel);
    leftTumblers.push(wheel);
  }

  const weakVoucher = buildBronzeVoucher(palette);
  weakVoucher.scale.setScalar(1.15);
  weakVoucher.position.set(0, 1.44, 0.56);
  leftGroup.add(weakVoucher);

  const leftScreenTex = createHotelTelemetryScreenTexture(
    'LSASS CACHE · RC4 (0x17)',
    [
      { text: 'ETYPE: 0x17 (UNSALTED MD4)', color: '#fb7185' },
      { text: 'GPU SPEED: 1.42 GH/s', color: '#fde68a' },
      { text: 'STATUS: COMPROMISED', color: '#f43f5e' },
    ],
    'ROSE',
    textures
  );
  const leftScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.85, 1.42),
    new THREE.MeshStandardMaterial({ map: leftScreenTex, roughness: 0.34 })
  );
  leftScreen.position.set(0, 3.65, -0.75);
  leftGroup.add(leftScreen);

  root.add(leftGroup);

  // ── RIGHT CHAMBER (x = +3.8): HARDENED AES-256 (0x12) + 120-CHAR gMSA VAULT ──
  const rightGroup = new THREE.Group();
  rightGroup.position.set(3.8, 0, 0.0);
  addContactShadow(rightGroup, palette.contactShadowTex, 4.6, 2.4);

  const rightBase = new THREE.Mesh(new THREE.BoxGeometry(4.1, 1.22, 1.85), palette.mahogany);
  rightBase.position.y = 0.61;
  rightBase.castShadow = !isSoftwareGl;
  rightGroup.add(rightBase);

  const rightTop = new THREE.Mesh(new THREE.BoxGeometry(4.28, 0.14, 1.98), palette.greenMarble);
  rightTop.position.y = 1.29;
  rightGroup.add(rightTop);

  const rightPlaqueTex = createHotelBrassPlaqueTexture('HARDENED · AES-256 0x12', '0x7FF9B4200000 · 120-CHAR gMSA', textures);
  const rightPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.65, 0.62),
    new THREE.MeshStandardMaterial({ map: rightPlaqueTex, roughness: 0.38, metalness: 0.42 })
  );
  rightPlaque.position.set(0, 0.62, 0.95);
  rightGroup.add(rightPlaque);

  // Armored cylindrical emerald vault core with solid steel lock rings (impenetrable)
  const vaultCylinder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.96, 1.45, 24),
    palette.brushedSteel
  );
  vaultCylinder.position.set(0, 2.08, -0.04);
  rightGroup.add(vaultCylinder);

  const emeraldCoreMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.45,
    roughness: 0.2,
    metalness: 0.35,
  });
  const emeraldCoreRing = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.09, 14, 28), emeraldCoreMat);
  emeraldCoreRing.rotation.x = Math.PI / 2;
  emeraldCoreRing.position.set(0, 2.1, -0.04);
  rightGroup.add(emeraldCoreRing);

  const shieldFront = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.68, 0.1), palette.emeraldShieldGlass);
  shieldFront.position.set(0, 2.18, 0.78);
  rightGroup.add(shieldFront);

  const rightScreenTex = createHotelTelemetryScreenTexture(
    'LSASS CACHE · AES-256 (0x12)',
    [
      { text: 'ETYPE: 0x12 (SALTED PBKDF2)', color: '#34d399' },
      { text: 'SECRET: 120-CHAR AUTO gMSA', color: '#a7f3d0' },
      { text: 'STATUS: CRACK-RESISTANT', color: '#38bdf8' },
    ],
    'EMERALD',
    textures
  );
  const rightScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.85, 1.42),
    new THREE.MeshStandardMaterial({ map: rightScreenTex, roughness: 0.34 })
  );
  rightScreen.position.set(0, 3.65, -0.75);
  rightGroup.add(rightScreen);

  root.add(rightGroup);

  // ── OVERHEAD BRASS AUDIT GANTRY RAIL (Carriage starts centered at x = 0, clear of top-left HUD!) ──
  const railBeam = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.16, 0.22), palette.brass);
  railBeam.position.set(0, 4.95, 0.45);
  root.add(railBeam);

  const scannerCarriage = new THREE.Group();
  scannerCarriage.position.set(0, 4.78, 0.45);
  const carriageBody = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.32, 0.46), palette.darkBronze);
  scannerCarriage.add(carriageBody);
  const scannerBeamMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xd97706,
    emissiveIntensity: 0.48,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
  });
  const scannerBeam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.2, 1.65), scannerBeamMat);
  scannerBeam.position.y = -2.25;
  scannerCarriage.add(scannerBeam);
  root.add(scannerCarriage);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.8, 4.65, 0.1);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.8, 4.65, 0.1);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.1, 15.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.35, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.2, 0),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const tNorm =
        (((timeSec % KERB_STEP_DURATION_SEC) + KERB_STEP_DURATION_SEC) %
          KERB_STEP_DURATION_SEC) /
        KERB_STEP_DURATION_SEC;
      const frame = evaluateKerbMemoryDiffState(tNorm, cutawayMode);

      // Left weak RC4 tumblers spin relentlessly; voucher trembles
      leftTumblers.forEach((wheel, idx) => {
        wheel.rotation.z = timeSec * (2.6 + idx * 1.1) * (0.4 + frame.rc4CrackIntensity * 0.9);
      });
      weakVoucher.rotation.y = Math.sin(timeSec * 5) * 0.06 * frame.rc4CrackIntensity;

      // Overhead audit carriage starts centered (x = 0 at t=0), sweeps left to RC4, then across to AES-256
      const sweepX =
        frame.auditSweepProgress < 0.35
          ? -3.8 * (frame.auditSweepProgress / 0.35)
          : -3.8 + 7.6 * ((frame.auditSweepProgress - 0.35) / 0.65);
      scannerCarriage.position.x = sweepX;

      // Right AES-256 emerald core pulses smoothly; cutaway raises front glass slightly
      emeraldCoreMat.emissiveIntensity = 0.38 + frame.aesVaultPulse * 0.65;
      emeraldCoreRing.rotation.z = timeSec * 0.8;
      shieldFront.position.y = 2.18 + frame.cutawayOpen * 0.45;

      return {
        glitchIntensity: frame.rc4CrackIntensity * 0.35,
        magicDustIntensity: frame.auditSweepProgress * 0.4,
        stasisIntensity: frame.aesVaultPulse * 0.45,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
