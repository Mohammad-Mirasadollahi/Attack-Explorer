import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateThreeCxStep4State } from '../choreography';
import {
  alignBeamBetween,
  buildBrowserKeycard,
  buildCleanroomEnvironment,
  buildEdrWatchConsole,
  buildGopuramVipVault,
  buildTraderDeskAssembly,
  buildVoipPhoneUnit,
  createCleanroomPbrPalette,
  createCleanroomPlaque,
  disposeStepScene,
} from './pbr-cleanroom-assets';

export function buildThreeCxStep4Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl: boolean
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCleanroomPbrPalette(textures, isSoftwareGl);

  root.add(
    buildCleanroomEnvironment(
      palette,
      textures,
      16.2,
      10.6,
      'STEP #4 · CREDENTIAL SIPHON & SELECTIVE GOPURAM',
      'ICONICSTEALER (PID 7120) · CROWDSTRIKE EDR ALERT',
      '#7c3aed'
    )
  );

  // Wide walnut trading desk with WKS-TRD-14 candlestick monitor on rear-right
  const desk = buildTraderDeskAssembly(palette, textures, 8.8, 3.1, true);
  desk.position.set(0, 0, 0.35);
  root.add(desk);

  // Left of desk: Signed VoIP Phone (genuine EV hologram gleams while ICONICSTEALER runs in-memory!)
  const phone = buildVoipPhoneUnit(palette, textures);
  phone.group.position.set(-2.2, 0.96, 0.58);
  phone.group.rotation.y = 0.16;
  phone.hologramSeal.visible = true;
  phone.hoverRadio.visible = true;
  phone.cipherRibbon.visible = false;
  root.add(phone.group);

  // Right of desk: Chromium Browser Credential Tray + sculpted keycards
  const trayGroup = new THREE.Group();
  trayGroup.position.set(1.85, 0.96, 0.85);
  const trayShell = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.12, 0.95),
    palette.anodizedDarkMat
  );
  trayShell.position.y = 0.06;
  trayGroup.add(trayShell);
  const trayLip = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 0.04, 1.02),
    palette.cyanBeaconMat
  );
  trayLip.position.y = 0.13;
  trayGroup.add(trayLip);
  const trayPlaque = createCleanroomPlaque(
    'CHROME / EDGE VAULT',
    'LOGIN DATA · LOCAL STATE',
    '#38bdf8',
    textures,
    2.05,
    0.42
  );
  trayPlaque.position.set(0, -0.02, 0.68);
  trayPlaque.rotation.x = -0.42;
  trayGroup.add(trayPlaque);
  root.add(trayGroup);

  const keycards: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const kc = buildBrowserKeycard(palette, textures);
    kc.position.set(1.5 + i * 0.36, 1.12, 0.85);
    root.add(kc);
    keycards.push(kc);
  }

  // Elevated Crimson-and-Gold Selective VIP Vault (Gopuram — crypto/finance victims only)
  const vipVault = buildGopuramVipVault(palette, textures);
  vipVault.group.position.set(2.05, 4.15, -0.55);
  vipVault.group.visible = false;
  root.add(vipVault.group);

  // Exact point-to-point crimson VIP tether beam from vault aperture down to phone radio
  const vipTetherBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.065, 1, 14),
    palette.laserCrimsonMat
  );
  vipTetherBeam.visible = false;
  root.add(vipTetherBeam);

  // Rear-Wall CrowdStrike Behavioral EDR Watch Console (centered right of top-left Storyboard HUD)
  const edrWatch = buildEdrWatchConsole(
    palette,
    textures,
    'CROWDSTRIKE BEHAVIORAL EDR',
    'SIGNED VOIP -> CHROME LOGIN DATA'
  );
  edrWatch.group.position.set(0.25, 4.05, -4.92);
  root.add(edrWatch.group);

  const radioWorld = new THREE.Vector3();
  const vaultWorld = new THREE.Vector3();

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.35, 2.45, 0.72);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.05, 4.75, -0.55);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 4.1, 9.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.45, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.5, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const s = evaluateThreeCxStep4State(elapsedSec, cutawayMode);

      phone.lidPivot.rotation.x = -0.82 - s.cutawayOpen * 0.38;
      phone.riggedGear.rotation.y = elapsedSec * 2.1;
      phone.hoverRadio.position.y = 1.72 + Math.sin(elapsedSec * 3.0) * 0.08;

      // Phase 1: Sculpted browser keycards lift along clean parabolic arcs from tray into signed phone
      keycards.forEach((kc, idx) => {
        const p = Math.max(0, Math.min(1, s.keycardSiphon * 1.2 - idx * 0.12));
        const startX = 1.5 + idx * 0.36;
        const startZ = 0.85;
        kc.position.x = startX + (-2.05 - startX) * p;
        kc.position.z = startZ + (0.58 - startZ) * p;
        kc.position.y = 1.12 + Math.sin(p * Math.PI) * 1.42 + p * 0.65;
        kc.rotation.z = p * Math.PI * 0.65;
        kc.rotation.y = p * Math.PI * 0.45;
      });

      // Phase 2: Elevated Crimson Gopuram VIP Vault opens selective tether directly into phone radio
      vipVault.group.visible = s.vipTetherActive > 0.04;
      vipVault.group.scale.setScalar(Math.max(0.01, s.vipTetherActive));
      vipVault.crownRing.rotation.z = elapsedSec * 1.9;

      root.updateMatrixWorld(true);
      if (s.vipTetherActive > 0.1) {
        radioWorld.copy(phone.radioEmitLocal).applyMatrix4(phone.group.matrixWorld);
        root.worldToLocal(radioWorld);
        vaultWorld
          .copy(vipVault.apertureLocal)
          .applyMatrix4(vipVault.group.matrixWorld);
        root.worldToLocal(vaultWorld);
        vipTetherBeam.visible = true;
        alignBeamBetween(
          vipTetherBeam,
          vaultWorld,
          radioWorld,
          0.85 + s.vipTetherActive * 0.55
        );
      } else {
        vipTetherBeam.visible = false;
      }

      // Phase 3: Overhead Behavioral EDR Watch flashes violet-crimson alert
      const pulse = 0.55 + 0.45 * Math.sin(elapsedSec * 8.2);
      edrWatch.frameMat.emissiveIntensity =
        0.28 + s.edrAlertLevel * (0.85 + 0.55 * pulse);
      edrWatch.frameMat.color.setHex(
        s.edrAlertLevel > 0.45 && pulse > 0.5 ? 0xe11d48 : 0x7c3aed
      );
      edrWatch.alertBeacons.forEach((pod) => {
        pod.scale.setScalar(1 + s.edrAlertLevel * pulse * 0.3);
      });

      return {
        glitchIntensity: s.edrAlertLevel * 0.36,
        magicDustIntensity: 0.2 + s.vipTetherActive * 0.42,
        stasisIntensity: s.containmentActive ? 0.34 : 0.06,
        brakeReleaseBoost: s.keycardSiphon * 0.3,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
