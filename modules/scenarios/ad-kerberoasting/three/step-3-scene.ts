import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import {
  KERB_STEP_DURATION_SEC,
  evaluateKerbStep3State,
} from '../choreography';
import {
  addContactShadow,
  buildBrassTumblerWheel,
  buildBronzeVoucher,
  buildMasterKeycard,
  createHotelBrassPlaqueTexture,
  createHotelPbrPalette,
  createHotelTelemetryScreenTexture,
} from './pbr-hotel-assets';

/**
 * Standalone Photorealistic PBR 24s Step #3 Scene (`kerb-step3-crack`):
 * Soundproof Cutaway Concrete Basement Safecracker Workshop with 3 machined brass tumbler wheels,
 * GPU Hashrate Telemetry Dial (1.42 GH/s), zero-alarm DC status meter (EID 4625 = 0),
 * and fracturing bronze voucher releasing the Golden Master Keycard.
 */
export function buildKerbStep3Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHotelPbrPalette(textures);

  // Soundproof concrete basement floor & acoustic walls
  const floor = new THREE.Mesh(new THREE.BoxGeometry(16, 0.28, 11), palette.basementConcrete);
  floor.position.set(0, -0.14, 0);
  floor.receiveShadow = true;
  root.add(floor);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(16, 5.8, 0.35), palette.basementConcrete);
  backWall.position.set(0, 2.9, -5.2);
  backWall.receiveShadow = true;
  root.add(backWall);

  // Structural steel basement ceiling beams & muted acoustic foam baffles
  for (let bx = -6.0; bx <= 6.0; bx += 3.0) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 5.6, 0.44), palette.charcoalIron);
    pillar.position.set(bx, 2.8, -4.92);
    root.add(pillar);
  }

  // ── CENTER HERO: SAFECRACKER WORKBENCH & 3 PRECISION BRASS TUMBLERS ──
  const bench = new THREE.Group();
  bench.position.set(0, 0, -0.1);
  addContactShadow(bench, palette.contactShadowTex, 5.8, 2.6);

  const baseCabinet = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.24, 2.0), palette.charcoalIron);
  baseCabinet.position.y = 0.62;
  baseCabinet.castShadow = !isSoftwareGl;
  baseCabinet.receiveShadow = true;
  bench.add(baseCabinet);

  const worktop = new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.14, 2.18), palette.brushedSteel);
  worktop.position.y = 1.31;
  bench.add(worktop);

  const benchPlaqueTex = createHotelBrassPlaqueTexture('BASEMENT SAFECRACKER', 'OFFLINE RIG · 198.51.100.77', textures);
  const benchPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 0.62),
    new THREE.MeshStandardMaterial({ map: benchPlaqueTex, roughness: 0.4, metalness: 0.38 })
  );
  benchPlaque.position.set(0, 0.62, 1.02);
  bench.add(benchPlaque);

  // Tumbler machine housing
  const rearHousing = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.1, 0.24), palette.darkBronze);
  rearHousing.position.set(0, 2.42, -0.82);
  bench.add(rearHousing);
  for (const sx of [-2.25, 2.25]) {
    const sidePlate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.1, 1.75), palette.charcoalIron);
    sidePlate.position.set(sx, 2.42, 0.02);
    bench.add(sidePlate);
  }

  // 3 Machined Brass Tumbler Wheels + Central Drive Shaft
  const driveShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.4, 14), palette.brushedSteel);
  driveShaft.rotation.z = Math.PI / 2;
  driveShaft.position.set(0, 2.28, -0.08);
  bench.add(driveShaft);

  const tumblers: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const wheel = buildBrassTumblerWheel(palette, 0.56);
    wheel.position.set(-1.32 + i * 1.32, 2.28, -0.05);
    bench.add(wheel);
    tumblers.push(wheel);
  }

  // Hinged acoustic glass cutaway cover
  const coverPivot = new THREE.Group();
  coverPivot.position.set(0, 3.48, -0.82);
  const coverFrame = new THREE.Mesh(new THREE.BoxGeometry(4.68, 0.1, 1.85), palette.brass);
  coverFrame.position.set(0, 0, 0.9);
  coverPivot.add(coverFrame);
  const coverGlass = new THREE.Mesh(new THREE.BoxGeometry(4.36, 0.04, 1.62), palette.clearGlass);
  coverGlass.position.set(0, 0, 0.9);
  coverPivot.add(coverGlass);
  bench.add(coverPivot);

  // Bronze voucher clamped in front vice (fractures apart on crack)
  const voucherLeft = buildBronzeVoucher(palette);
  voucherLeft.position.set(-0.22, 1.48, 0.56);
  bench.add(voucherLeft);
  const voucherRight = buildBronzeVoucher(palette);
  voucherRight.scale.set(0.52, 1, 1);
  voucherRight.position.set(0.22, 1.48, 0.56);
  bench.add(voucherRight);

  // Golden Master Keycard rising triumphantly from cracked seal
  const keycard = buildMasterKeycard(palette);
  keycard.scale.setScalar(1.38);
  keycard.position.set(0, 1.72, 0.58);
  bench.add(keycard);

  root.add(bench);

  // ── LEFT TELEMETRY PANEL: HASHCAT 13100 SPEEDOMETER ──
  const rigPanel = new THREE.Group();
  rigPanel.position.set(-4.35, 0, 0.35);
  addContactShadow(rigPanel, palette.contactShadowTex, 2.1, 1.4);
  const rigStand = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.25, 0.8), palette.charcoalIron);
  rigStand.position.y = 0.625;
  rigPanel.add(rigStand);
  const rigTex = createHotelTelemetryScreenTexture(
    'HASHCAT -m 13100 · GPU',
    [
      { text: 'SPEED: 1.42 GH/s (RC4-HMAC)', color: '#fb7185' },
      { text: 'RULE: best64.rule -> 6s', color: '#fde68a' },
      { text: 'PASS: Winter2024!SQL', color: '#34d399' },
    ],
    'ROSE',
    textures
  );
  const rigScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 1.25),
    new THREE.MeshStandardMaterial({ map: rigTex, roughness: 0.34 })
  );
  rigScreen.position.set(0, 2.08, 0.08);
  rigScreen.rotation.y = 0.28;
  rigPanel.add(rigScreen);
  root.add(rigPanel);

  // ── RIGHT TELEMETRY PANEL: SILENT LOBBY MONITOR (ZERO LOCKOUTS) ──
  const silentPanel = new THREE.Group();
  silentPanel.position.set(4.35, 0, 0.35);
  addContactShadow(silentPanel, palette.contactShadowTex, 2.1, 1.4);
  const silentStand = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.25, 0.8), palette.charcoalIron);
  silentStand.position.y = 0.625;
  silentPanel.add(silentStand);
  const silentTex = createHotelTelemetryScreenTexture(
    'CORP-DC01 LOCKOUT METER',
    [
      { text: 'SECURITY EID 4625: 0 EVENTS', color: '#38bdf8' },
      { text: 'ACCOUNT LOCKOUTS: 0', color: '#a7f3d0' },
      { text: 'TRAFFIC: 100% OFFLINE', color: '#fde68a' },
    ],
    'SKY',
    textures
  );
  const silentScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 1.25),
    new THREE.MeshStandardMaterial({ map: silentTex, roughness: 0.34 })
  );
  silentScreen.position.set(0, 2.08, 0.08);
  silentScreen.rotation.y = -0.28;
  silentPanel.add(silentScreen);
  root.add(silentPanel);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.35, 3.85, -0.1);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(1.55, 3.75, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.4, 13.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.35, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.1, 0),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const tNorm =
        (((timeSec % KERB_STEP_DURATION_SEC) + KERB_STEP_DURATION_SEC) %
          KERB_STEP_DURATION_SEC) /
        KERB_STEP_DURATION_SEC;
      const frame = evaluateKerbStep3State(tNorm, cutawayMode);

      coverPivot.rotation.x = -frame.cutawayOpen * 1.28;

      // Smoothly load voucher into vice, spin tumblers rapidly, then fracture voucher
      const loadY = 2.6 - frame.voucherLoad * 1.12;
      voucherLeft.position.set(-0.18 - frame.sealFracture * 0.42, loadY, 0.58);
      voucherLeft.rotation.z = frame.sealFracture * 0.36;
      voucherRight.position.set(0.24 + frame.sealFracture * 0.46, loadY, 0.58);
      voucherRight.rotation.z = -frame.sealFracture * 0.38;

      tumblers.forEach((wheel, idx) => {
        wheel.rotation.z = frame.tumblerRpm * Math.PI * (10 + idx * 4.5);
      });

      keycard.visible = frame.keycardRise > 0.04;
      keycard.position.y = 1.62 + frame.keycardRise * 1.48;
      keycard.rotation.y = frame.keycardRise * Math.PI * 1.5;

      return {
        glitchIntensity: frame.sealFracture * 0.45,
        magicDustIntensity: frame.tumblerRpm * 0.55,
        stasisIntensity: 0,
        brakeReleaseBoost: frame.keycardRise * 0.45,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
