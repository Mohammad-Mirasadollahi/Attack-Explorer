import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import { evaluateLockbitStep2State } from '../choreography';
import {
  addArchiveContactShadow,
  buildArchiveVaultArchitecture,
  buildSilverMicrofilmReel,
  createArchivePbrPalette,
  createArchivePlaqueTexture,
  createArchiveTelemetryScreenTexture,
} from './pbr-archive-assets';

function easeOutCubic(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - c, 3);
}

/**
 * Standalone Photorealistic PBR 24s Step #2 Scene (`lockbit-step2-vsswipe`):
 * Four Silver Archival Microfilm Backup Reels feeding into Twin-Roller Steel Shredder,
 * Overflowing Silver Ribbon Catch Bin, Snapping Green Recovery Lever (`bcdedit`), and Sysmon EID 1 Monitor.
 */
export function buildLockbitStep2Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createArchivePbrPalette(textures);

  buildArchiveVaultArchitecture(root, palette, 16, 11, 5.8);

  // Left: Archival Silver Backup Reel Rack + Green Emergency Recovery Lever
  const rackGroup = new THREE.Group();
  rackGroup.position.set(-2.85, 0, 0.15);
  addArchiveContactShadow(rackGroup, palette.contactShadowTex, 3.4, 1.9);

  const rackBody = new THREE.Mesh(new THREE.BoxGeometry(2.65, 3.45, 1.05), palette.darkIron);
  rackBody.position.y = 1.725;
  rackBody.castShadow = !isSoftwareGl;
  rackGroup.add(rackBody);

  const rackCrown = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.16, 1.18), palette.agedBrass);
  rackCrown.position.y = 3.5;
  rackGroup.add(rackCrown);

  const reelStarts: [number, number][] = [
    [-0.68, 2.66],
    [0.68, 2.66],
    [-0.68, 1.56],
    [0.68, 1.56],
  ];
  const reels: THREE.Group[] = [];
  for (const [rx, ry] of reelStarts) {
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.42, 14), palette.agedBrass);
    spindle.rotation.x = Math.PI / 2;
    spindle.position.set(rx, ry, 0.58);
    rackGroup.add(spindle);

    const reel = buildSilverMicrofilmReel(palette, 0.46);
    reel.position.set(-2.85 + rx, ry, 0.8);
    root.add(reel);
    reels.push(reel);
  }

  // Green Emergency Recovery Lever (bcdedit recoveryenabled No)
  const leverMount = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.65, 0.32), palette.brushedSteel);
  leverMount.position.set(-1.55, 1.25, 0.15);
  rackGroup.add(leverMount);

  const intactLever = new THREE.Group();
  intactLever.position.set(-1.72, 1.25, 0.15);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.96, 14), palette.emeraldMetal);
  shaft.position.y = 0.48;
  intactLever.add(shaft);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), palette.emeraldMetal);
  ball.position.y = 0.98;
  intactLever.add(ball);
  rackGroup.add(intactLever);

  const snappedLever = new THREE.Group();
  snappedLever.position.set(-2.15, 0.14, 0.85);
  const snappedShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.88, 14), palette.emeraldMetal);
  snappedShaft.rotation.z = Math.PI / 2;
  snappedLever.add(snappedShaft);
  const snappedBall = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), palette.emeraldMetal);
  snappedBall.position.x = -0.45;
  snappedLever.add(snappedBall);
  snappedLever.visible = false;
  rackGroup.add(snappedLever);

  const rackPlaqueTex = createArchivePlaqueTexture('VSS BACKUP RACK', '4 ARCHIVAL SNAPSHOTS', textures);
  const rackPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.15, 0.5),
    new THREE.MeshStandardMaterial({ map: rackPlaqueTex, roughness: 0.38, metalness: 0.4 })
  );
  rackPlaque.position.set(0, 0.56, 0.55);
  rackGroup.add(rackPlaque);
  root.add(rackGroup);

  // Center-Right Hero: Twin-Roller Industrial Steel Shredder
  const shredGroup = new THREE.Group();
  shredGroup.position.set(1.45, 0, 0.25);
  addArchiveContactShadow(shredGroup, palette.contactShadowTex, 3.2, 2.2);

  const shredBody = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.95, 1.48), palette.brushedSteel);
  shredBody.position.y = 0.975;
  shredBody.castShadow = !isSoftwareGl;
  shredGroup.add(shredBody);

  const rollers: THREE.Group[] = [];
  for (const rz of [-0.24, 0.24]) {
    const rGroup = new THREE.Group();
    rGroup.position.set(0, 2.02, rz);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.9, 18), palette.shredderBladeSteel);
    core.rotation.z = Math.PI / 2;
    rGroup.add(core);
    for (let t = -3; t <= 3; t++) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.52, 0.12), palette.darkIron);
      tooth.position.x = t * 0.25;
      rGroup.add(tooth);
    }
    shredGroup.add(rGroup);
    rollers.push(rGroup);
  }

  const hoodMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    roughness: 0.14,
    clearcoat: 0.9,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  const hood = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.92, 1.18), hoodMat);
  hood.position.set(0, 2.42, 0);
  shredGroup.add(hood);

  // Shredded silver confetti heap
  const confettiHeap = new THREE.Group();
  confettiHeap.position.set(0, 0.35, 0.78);
  for (let i = 0; i < 10; i++) {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.4 + (i % 3) * 0.15, 0.12),
      palette.shredderBladeSteel
    );
    strip.position.set(-0.72 + i * 0.16, 0.18, (i % 2) * 0.08);
    strip.rotation.z = ((i % 3) - 1) * 0.38;
    confettiHeap.add(strip);
  }
  shredGroup.add(confettiHeap);

  const vssLampMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.42,
    roughness: 0.24,
  });
  const vssLamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 14), vssLampMat);
  vssLamp.position.set(0, 3.08, 0);
  shredGroup.add(vssLamp);

  const shredPlaqueTex = createArchivePlaqueTexture('STEEL SHREDDER', 'VSSADMIN DELETE SHADOWS', textures);
  const shredPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.05, 0.48),
    new THREE.MeshStandardMaterial({ map: shredPlaqueTex, roughness: 0.38, metalness: 0.4 })
  );
  shredPlaque.position.set(0, 1.18, 0.76);
  shredGroup.add(shredPlaque);
  root.add(shredGroup);

  // Far-Right: Sysmon EID 1 + EID 7036 Telemetry Console
  const screenTex = createArchiveTelemetryScreenTexture(
    'SYSMON EID 1 · RECOVERY WIPE',
    [
      { text: 'vssadmin delete shadows /all', color: '#fb7185' },
      { text: 'bcdedit recoveryenabled No', color: '#fde68a' },
      { text: 'SYSTEM EID 7036: VSS STOPPED', color: '#38bdf8' },
    ],
    'ROSE',
    textures
  );
  const monFrame = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.54, 0.22), palette.darkIron);
  monFrame.position.set(4.55, 2.35, -0.3);
  monFrame.rotation.y = -0.32;
  root.add(monFrame);
  const monScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.42, 1.32),
    new THREE.MeshStandardMaterial({ map: screenTex, roughness: 0.32 })
  );
  monScreen.position.set(4.51, 2.35, -0.18);
  monScreen.rotation.y = -0.32;
  root.add(monScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.85, 4.0, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(1.45, 3.65, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(-0.1, 4.1, 11.4),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.0, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(1.45, 2.0, 0.25),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const st = evaluateLockbitStep2State(timeSec, cutawayMode);
      for (let i = 0; i < 4; i++) {
        const p = st.reelProgress[i];
        const [rx, ry] = reelStarts[i];
        const sx = -2.85 + rx;
        const reel = reels[i];
        if (p < 0.01) {
          reel.visible = true;
          reel.position.set(sx, ry, 0.8);
          reel.scale.setScalar(1);
          reel.rotation.z = timeSec * (1.2 + i * 0.2);
        } else if (p < 0.98) {
          reel.visible = true;
          const ax = sx + (1.45 - sx) * easeOutCubic(p);
          const ay = ry + Math.sin(p * Math.PI) * 1.05 - p * (ry - 2.15);
          reel.position.set(ax, ay, 0.8 - p * 0.55);
          reel.scale.setScalar(Math.max(0.14, 1 - Math.max(0, (p - 0.58) / 0.42)));
          reel.rotation.z = timeSec * 8.2;
        } else {
          reel.visible = false;
        }
      }

      const ang = timeSec * (2.2 + st.shredderSpin * 7.2);
      rollers[0].rotation.x = ang;
      rollers[1].rotation.x = -ang;
      const hs = Math.max(0.01, st.ribbonHeapLevel);
      confettiHeap.scale.set(hs, hs, hs);
      hoodMat.opacity = 0.36 - st.cutawayOpen * 0.26;

      intactLever.visible = !st.leverSnapped;
      intactLever.rotation.z = -st.leverStrain * 0.85;
      snappedLever.visible = st.leverSnapped;
      snappedLever.position.y = 0.85 - easeOutCubic(st.leverFallProgress) * 0.72;

      if (st.vssStopped) {
        vssLampMat.color.setHex(0xdc2626);
        vssLampMat.emissive.setHex(0xb91c1c);
        vssLampMat.emissiveIntensity = 0.85;
      } else {
        vssLampMat.color.setHex(0x10b981);
        vssLampMat.emissive.setHex(0x059669);
        vssLampMat.emissiveIntensity = 0.4;
      }

      return {
        glitchIntensity: st.shredderSpin * 0.26,
        magicDustIntensity: st.shredderSpin * 0.35,
        stasisIntensity: 0,
        brakeReleaseBoost: st.leverSnapped ? 0.32 : 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
