import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import { evaluateLockbitStep3State } from '../choreography';
import {
  addArchiveContactShadow,
  buildArchiveVaultArchitecture,
  buildCrimsonCastPadlock,
  buildHeadOnlyLedgerStack,
  createArchivePbrPalette,
  createArchivePlaqueTexture,
  createArchiveTelemetryScreenTexture,
} from './pbr-archive-assets';

function easeOutCubic(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - c, 3);
}

const CLEAN_HDR = new THREE.Color(0xe0f2fe);
const LOCKED_HDR = new THREE.Color(0xdc2626);
const TMP_CLR = new THREE.Color();

/**
 * Standalone Photorealistic PBR 24s Step #3 Scene (`lockbit-step3-iocp`):
 * Four-Lane Glass Filing Wall, Four Parallel Overhead Pneumatic IOCP Stamping Arms,
 * Macro Top-Band Head-Only Ledger Stacks (15% Crimson Header vs 85% Untouched White Sheets),
 * and Four Heavy Cast-Iron Crimson Padlocks (`.lockbit` Rename).
 */
export function buildLockbitStep3Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createArchivePbrPalette(textures);

  buildArchiveVaultArchitecture(root, palette, 17, 11.5, 6.0);

  const wallGroup = new THREE.Group();
  wallGroup.position.set(-0.55, 0, 0.2);
  addArchiveContactShadow(wallGroup, palette.contactShadowTex, 7.6, 2.5);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.36, 1.95), palette.darkIron);
  plinth.position.y = 0.18;
  wallGroup.add(plinth);

  // Heavy Overhead Pneumatic Gantry Bridge
  const beam = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.32, 0.56), palette.agedBrass);
  beam.position.set(0, 4.45, 0.16);
  wallGroup.add(beam);
  for (const gx of [-3.55, 3.55]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.26, 4.4, 0.34), palette.darkIron);
    col.position.set(gx, 2.22, -0.6);
    wallGroup.add(col);
  }

  const arms: THREE.Group[] = [];
  const headerMats: THREE.MeshStandardMaterial[] = [];
  const padlocks: THREE.Group[] = [];
  const glassDoors: THREE.MeshPhysicalMaterial[] = [];
  const labels = ['FINANCE', 'HR PAYROLL', 'CAD VAULT', 'LEGAL'];

  for (let i = 0; i < 4; i++) {
    const x = -2.46 + i * 1.64;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.42, 2.55, 1.48), palette.brushedSteel);
    cab.position.set(x, 1.64, -0.06);
    cab.castShadow = !isSoftwareGl;
    wallGroup.add(cab);

    const cavity = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.02, 0.24), palette.darkIron);
    cavity.position.set(x, 1.66, 0.58);
    wallGroup.add(cavity);

    const ledger = buildHeadOnlyLedgerStack(palette, 0.98, 1.56, 0.62);
    ledger.group.position.set(x, 0.72, 0.45);
    wallGroup.add(ledger.group);
    headerMats.push(ledger.headerMat);

    const doorMat = palette.clearGlass.clone();
    glassDoors.push(doorMat);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.22, 2.04, 0.05), doorMat);
    door.position.set(x, 1.66, 0.74);
    wallGroup.add(door);

    const arm = new THREE.Group();
    arm.position.set(x, 4.02, 0.45);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.02, 14), palette.brushedSteel);
    arm.add(shaft);
    const die = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.22, 0.56), palette.crimsonMetal);
    die.position.y = -0.54;
    arm.add(die);
    wallGroup.add(arm);
    arms.push(arm);

    const lock = buildCrimsonCastPadlock(palette);
    lock.position.set(x, 1.5, 0.9);
    wallGroup.add(lock);
    padlocks.push(lock);

    const pTex = createArchivePlaqueTexture(labels[i], '.LOCKBIT LANE', textures);
    const pMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.22, 0.34),
      new THREE.MeshStandardMaterial({ map: pTex, roughness: 0.38, metalness: 0.4 })
    );
    pMesh.position.set(x, 0.44, 0.8);
    wallGroup.add(pMesh);
  }

  root.add(wallGroup);

  // Far-Right Telemetry Screen explaining Intermittent Head-Only Encryption
  const infoTex = createArchiveTelemetryScreenTexture(
    'IOCP 8-THREAD BURST',
    [
      { text: 'ENCRYPTED: TOP 4-64 KB HEADER', color: '#fb7185' },
      { text: 'SKIPPED: LOWER 85% FILE TAIL', color: '#7dd3fc' },
      { text: '4,820 FILES -> .LOCKBIT (11.4s)', color: '#fde68a' },
    ],
    'ROSE',
    textures
  );
  const monFrame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.52, 0.22), palette.darkIron);
  monFrame.position.set(4.95, 2.45, 0.05);
  monFrame.rotation.y = -0.34;
  root.add(monFrame);
  const monScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.38, 1.3),
    new THREE.MeshStandardMaterial({ map: infoTex, roughness: 0.32 })
  );
  monScreen.position.set(4.91, 2.45, 0.17);
  monScreen.rotation.y = -0.34;
  root.add(monScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.2, 4.9, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(1.6, 3.05, 0.5);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.4, 4.0, 11.6),
    defaultCameraTarget: new THREE.Vector3(0.3, 2.1, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.2, 0.3),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const st = evaluateLockbitStep3State(timeSec, cutawayMode);
      for (let i = 0; i < 4; i++) {
        arms[i].position.y = 4.02 - st.armPlunge[i] * 1.18;
        TMP_CLR.copy(CLEAN_HDR).lerp(LOCKED_HDR, st.headerScorched[i]);
        headerMats[i].color.copy(TMP_CLR);
        headerMats[i].emissive.setHex(st.headerScorched[i] > 0.35 ? 0x991b1b : 0x000000);
        headerMats[i].emissiveIntensity = st.headerScorched[i] * 0.48;
        glassDoors[i].opacity = 0.28 - st.cutawayOpen * 0.18;

        const ps = Math.max(0.01, easeOutCubic(st.padlockShut[i]));
        padlocks[i].scale.setScalar(ps);
        padlocks[i].position.y = 2.05 - easeOutCubic(st.padlockShut[i]) * 0.62;
      }

      return {
        glitchIntensity: Math.max(...st.armPlunge) * 0.22,
        magicDustIntensity: Math.max(...st.armPlunge) * 0.42,
        stasisIntensity: 0,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
