import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import { evaluateLockbitStep4State } from '../choreography';
import {
  addArchiveContactShadow,
  buildArchiveVaultArchitecture,
  createArchivePbrPalette,
  createArchivePlaqueTexture,
  createArchiveTelemetryScreenTexture,
} from './pbr-archive-assets';

function easeOutCubic(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - c, 3);
}

/**
 * Standalone Photorealistic PBR 24s Step #4 Scene (`lockbit-step4-ransomnote`):
 * Frosted Glass Archive Entrance Door, Mechanical Brass Placard Press (`Restore-My-Files.txt`),
 * Overhead Lobby Display flipping to Crimson Wallpaper (Sysmon EID 13), and
 * Protected Ceiling SIEM Audit Vault flaring Violet on `wevtutil cl Security` (WinSec EID 1102).
 */
export function buildLockbitStep4Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createArchivePbrPalette(textures);

  buildArchiveVaultArchitecture(root, palette, 16, 11, 6.0);

  // Center-Left Hero: Frosted Glass Archive Entrance & Mechanical Brass Placard Press
  const doorGroup = new THREE.Group();
  doorGroup.position.set(-1.35, 0, 0.35);
  addArchiveContactShadow(doorGroup, palette.contactShadowTex, 4.2, 2.0);

  for (const dx of [-1.45, 1.45]) {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.85, 0.52), palette.walnutWood);
    jamb.position.set(dx, 1.925, 0);
    jamb.castShadow = !isSoftwareGl;
    doorGroup.add(jamb);
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.32, 0.58), palette.walnutWood);
  lintel.position.set(0, 3.92, 0);
  doorGroup.add(lintel);

  const glassPane = new THREE.Mesh(new THREE.BoxGeometry(2.62, 3.68, 0.1), palette.frostedGlass);
  glassPane.position.set(0, 1.88, 0);
  doorGroup.add(glassPane);

  // Bolted Crimson Ransom Placard (`Restore-My-Files.txt`)
  const placardTex = createArchiveTelemetryScreenTexture(
    'RESTORE-MY-FILES.TXT',
    [
      { text: 'LOCKBIT 3.0 EXTORTION DEMAND', color: '#fecaca' },
      { text: 'ALL SHARES LOCKED (.LOCKBIT)', color: '#fde68a' },
      { text: 'SYSMON EID 11 FILE CREATE', color: '#38bdf8' },
    ],
    'ROSE',
    textures
  );
  const placardGroup = new THREE.Group();
  placardGroup.position.set(0, 2.05, 0.22);
  const placardBack = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.34, 0.08), palette.darkIron);
  placardGroup.add(placardBack);
  const placardFace = new THREE.Mesh(
    new THREE.PlaneGeometry(2.14, 1.22),
    new THREE.MeshStandardMaterial({ map: placardTex, roughness: 0.32 })
  );
  placardFace.position.z = 0.05;
  placardGroup.add(placardFace);
  doorGroup.add(placardGroup);

  // Articulated Brass Press Arm
  const pressArm = new THREE.Group();
  pressArm.position.set(1.62, 2.05, 0.55);
  const armBar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 0.14), palette.agedBrass);
  armBar.position.x = -0.52;
  pressArm.add(armBar);
  doorGroup.add(pressArm);

  // Overhead Lobby Welcome Screen (Clean Blue -> Crimson Wallpaper Hijack)
  const wallNormalTex = createArchiveTelemetryScreenTexture(
    'MUNICIPAL ARCHIVE LOBBY',
    [
      { text: 'DESKTOP WALLPAPER: CORPORATE', color: '#7dd3fc' },
      { text: 'REGISTRY INTEGRITY: CLEAN', color: '#34d399' },
    ],
    'SKY',
    textures
  );
  const wallHijackTex = createArchiveTelemetryScreenTexture(
    'WALLPAPER HIJACK · EID 13',
    [
      { text: 'HKCU\\Control Panel\\Desktop', color: '#fda4af' },
      { text: 'Wallpaper = lb3_wall.bmp', color: '#fde68a' },
    ],
    'ROSE',
    textures
  );
  const wallMat = new THREE.MeshStandardMaterial({ map: wallNormalTex, roughness: 0.32 });
  const lobbyFrame = new THREE.Mesh(new THREE.BoxGeometry(2.74, 1.26, 0.2), palette.darkIron);
  lobbyFrame.position.set(0, 4.82, 0.08);
  doorGroup.add(lobbyFrame);
  const lobbyScreen = new THREE.Mesh(new THREE.PlaneGeometry(2.54, 1.08), wallMat);
  lobbyScreen.position.set(0, 4.82, 0.2);
  doorGroup.add(lobbyScreen);
  root.add(doorGroup);

  // Right Station: Protected SIEM Audit Vault + Violet EID 1102 Beacon
  const auditGroup = new THREE.Group();
  auditGroup.position.set(3.55, 0, -0.1);
  addArchiveContactShadow(auditGroup, palette.contactShadowTex, 3.2, 1.9);

  const vaultTower = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.55, 1.35), palette.darkIron);
  vaultTower.position.y = 1.775;
  vaultTower.castShadow = !isSoftwareGl;
  auditGroup.add(vaultTower);

  const auditCleanTex = createArchiveTelemetryScreenTexture(
    'REMOTE SIEM · 10.10.99.10',
    [
      { text: 'APPEND-ONLY AUDIT STREAM', color: '#34d399' },
      { text: 'SECURITY LOG PROTECTED', color: '#7dd3fc' },
    ],
    'EMERALD',
    textures
  );
  const audit1102Tex = createArchiveTelemetryScreenTexture(
    'WINSEC EID 1102 · ALERT!',
    [
      { text: 'wevtutil.exe cl Security', color: '#e9d5ff' },
      { text: 'AUDIT LOG CLEARED WITNESS', color: '#fde68a' },
      { text: 'FORENSIC TRAIL PRESERVED', color: '#34d399' },
    ],
    'VIOLET',
    textures
  );
  const auditMat = new THREE.MeshStandardMaterial({ map: auditCleanTex, roughness: 0.3 });
  const auditScreen = new THREE.Mesh(new THREE.PlaneGeometry(2.44, 1.32), auditMat);
  auditScreen.position.set(0, 2.38, 0.7);
  auditGroup.add(auditScreen);

  const auditPlaqueTex = createArchivePlaqueTexture('AUDIT WITNESS VAULT', 'WINSEC EID 1102', textures);
  const auditPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 0.48),
    new THREE.MeshStandardMaterial({ map: auditPlaqueTex, roughness: 0.38, metalness: 0.4 })
  );
  auditPlaque.position.set(0, 0.84, 0.7);
  auditGroup.add(auditPlaque);

  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.4,
    roughness: 0.22,
  });
  const beaconDome = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.5, 18), beaconMat);
  beaconDome.position.set(0, 3.84, 0);
  auditGroup.add(beaconDome);

  // Tamper striker trying to smash the audit vault & recoiling into violet flare
  const striker = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 1.15), palette.crimsonMetal);
  striker.position.set(-1.65, 2.35, 0.65);
  auditGroup.add(striker);
  root.add(auditGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.35, 3.65, 0.4);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.55, 4.42, 0.1);
  root.add(secondaryAnchor);

  let showingWallpaper = false;
  let showing1102 = false;

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.4, 4.1, 11.4),
    defaultCameraTarget: new THREE.Vector3(0.6, 2.3, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(1.0, 2.4, 0.2),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const st = evaluateLockbitStep4State(timeSec, cutawayMode);
      const ps = Math.max(0.01, easeOutCubic(st.placardBolted));
      placardGroup.scale.setScalar(ps);
      placardGroup.position.z = 0.92 - easeOutCubic(st.placardBolted) * 0.7;
      pressArm.rotation.y = -st.pressArmSwing * 0.72;

      if (st.wallpaperFlipped !== showingWallpaper) {
        showingWallpaper = st.wallpaperFlipped;
        wallMat.map = showingWallpaper ? wallHijackTex : wallNormalTex;
        wallMat.needsUpdate = true;
      }

      striker.position.x = -2.1 + st.wipeStrikeProgress * 0.68;

      if (st.eid1102Active !== showing1102) {
        showing1102 = st.eid1102Active;
        auditMat.map = showing1102 ? audit1102Tex : auditCleanTex;
        auditMat.needsUpdate = true;
      }
      if (st.eid1102Active) {
        beaconMat.color.setHex(0xa855f7);
        beaconMat.emissive.setHex(0x9333ea);
        beaconMat.emissiveIntensity = 0.92 + 0.25 * Math.sin(timeSec * 8.5);
      } else {
        beaconMat.color.setHex(0x10b981);
        beaconMat.emissive.setHex(0x059669);
        beaconMat.emissiveIntensity = 0.4;
      }

      return {
        glitchIntensity: st.eid1102Active ? 0.28 : 0,
        magicDustIntensity: st.auditVioletFlare * 0.35,
        stasisIntensity: 0,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
