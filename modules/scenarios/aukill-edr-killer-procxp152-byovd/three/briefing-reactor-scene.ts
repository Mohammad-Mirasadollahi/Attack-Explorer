import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { evaluateAukillChoreography } from '../choreography';
import {
  buildBrassEmergencyWrench,
  buildPlantVaultBank,
  buildReactorControlPit,
  buildReactorEnvironment,
  buildSapphireWatchtower,
  buildToolLockerAssembly,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
  type WatchtowerRig,
} from './pbr-reactor-assets';

export function buildAukillBriefingPbrScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createReactorPbrPalette(textures, isSoftwareGl);

  root.add(
    buildReactorEnvironment(
      palette,
      textures,
      19.0,
      12.0,
      'SRV-APP-09 · POWER-PLANT CONTROL ROOM & RING 0 PIT',
      'PROCEXP152.SYS · IOCTL 0x8335003C/0004 · HVCI RECALL SHUTTER'
    )
  );

  // Left: Industrial Maintenance Tool Locker (aukill.exe PID 5104)
  const lockerGroup = buildToolLockerAssembly(palette, textures, false);
  lockerGroup.position.set(-6.0, 0, 0.1);
  const lockerPlaque = createReactorPlaque(
    'AUKILL TOOL LOCKER',
    'PROCEXP152.SYS v16.32 · MSFT SIG',
    '#f59e0b',
    textures,
    2.75,
    0.54
  );
  lockerPlaque.position.set(0, 3.6, -1.3);
  lockerGroup.add(lockerPlaque);
  root.add(lockerGroup);

  // Crest-Only DSE Gate Arch between Tool Locker and Reactor Pit
  const dseGate = new THREE.Group();
  dseGate.position.set(-3.45, 0, 0.25);
  for (const dz of [-0.85, 0.85]) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 2.85, 0.24),
      palette.gunmetalMat
    );
    post.position.set(0, 1.42, dz);
    dseGate.add(post);
  }
  const dseHeader = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.3, 1.98),
    palette.darkChassisMat
  );
  dseHeader.position.set(0, 2.92, 0);
  dseGate.add(dseHeader);
  const dseBeam = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 2.6),
    palette.skyLaserMat
  );
  dseBeam.rotation.y = Math.PI / 2;
  dseBeam.position.set(0, 1.42, 0);
  dseGate.add(dseBeam);
  root.add(dseGate);

  // Forged Brass Emergency Wrench (PROCEXP152.SYS)
  const wrench = buildBrassEmergencyWrench(palette);
  wrench.scale.setScalar(1.08);
  wrench.position.set(-5.3, 1.85, 0.45);
  root.add(wrench);

  // Center: Deep Ring 0 Reactor Control Pit + Unguarded Master Dial + Emerald Recall Shutter
  const pitRig = buildReactorControlPit(palette, textures, true);
  pitRig.group.position.set(-0.3, 0, 0.15);
  const pitPlaque = createReactorPlaque(
    'RING 0 REACTOR PIT',
    '\\\\.\\PROCEXP152 · 0x8335003C / 0004',
    '#38bdf8',
    textures,
    3.1,
    0.54
  );
  pitPlaque.position.set(0, 3.75, -2.3);
  pitRig.group.add(pitPlaque);
  root.add(pitRig.group);

  // Right: Three Tall Armored Sapphire Security Watchtowers (PPL EDR Sensors)
  const towers: WatchtowerRig[] = [];
  const towerPositions: [number, number][] = [
    [3.85, -1.25],
    [5.25, 0.05],
    [6.65, 1.35],
  ];
  for (const [tx, tz] of towerPositions) {
    const t = buildSapphireWatchtower(palette, textures);
    t.group.position.set(tx, 0, tz);
    towers.push(t);
    root.add(t.group);
  }

  const watchPlaque = createReactorPlaque(
    'SAPPHIRE WATCHTOWERS',
    'MSMPENG · FALCON · SENTINEL PPL',
    '#38bdf8',
    textures,
    2.95,
    0.54
  );
  watchPlaque.position.set(5.25, 4.05, -1.7);
  root.add(watchPlaque);

  // Plant Data Vault Bank & Crimson Vault-Breaking Ransomware Surge Conduits (Act 4)
  const vaultBank = buildPlantVaultBank(palette, textures);
  vaultBank.scale.setScalar(0.82);
  vaultBank.position.set(7.55, 0, -2.65);
  root.add(vaultBank);

  const surgeGroup = new THREE.Group();
  const surgeRails: THREE.Mesh[] = [];
  for (const sz of [1.55, 1.95]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.16, 0.16),
      palette.crimsonSurgeMat
    );
    rail.position.set(2.9, 0.24, sz);
    surgeRails.push(rail);
    surgeGroup.add(rail);
  }
  const surgePulseOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 14),
    palette.crimsonSurgeMat
  );
  surgePulseOrb.position.set(0.6, 0.36, 1.75);
  surgeGroup.add(surgePulseOrb);
  root.add(surgeGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.3, 1.9, 0.15);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(5.25, 2.35, 0.05);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 6.8, 16.4),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.0, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.1, 0.2),
    update: (elapsedSec) => {
      const s = evaluateAukillChoreography(elapsedSec);

      // Act 1: Brass wrench glides from locker through DSE gate into Ring 0 Reactor Pit
      // Act 5: Ejected back out when Emerald HVCI Recall Shutter locks down
      const wrenchTargetX = s.hvciBlocked
        ? -4.65
        : -5.3 + s.wrenchDropProgress * 5.0;
      wrench.position.x = wrenchTargetX;
      wrench.position.y = s.hvciBlocked
        ? 1.95
        : 1.85 + Math.sin(s.wrenchDropProgress * Math.PI) * 0.95 - s.pitDomeOpen * 0.42;
      wrench.position.z = s.hvciBlocked ? 0.55 : 0.45 - s.wrenchDropProgress * 0.3;
      wrench.rotation.z = s.hvciBlocked ? -0.45 : s.dialTurnProgress * Math.PI * 1.25;
      wrench.rotation.y = s.dialTurnProgress * Math.PI * 0.75;

      // Act 2: Cutaway glass dome lifts above reactor pit and 6-spoke brass master wheel rotates
      pitRig.pitDome.position.y = 1.42 + s.pitDomeOpen * 1.38;
      pitRig.masterDial.rotation.y = s.dialTurnProgress * Math.PI * 1.5;
      pitRig.coreRingMat.emissiveIntensity = s.hvciBlocked
        ? 0.25
        : 0.45 + s.dialTurnProgress * 0.95;
      pitRig.coreRingMat.color.setHex(
        s.hvciBlocked ? 0x10b981 : s.dialTurnProgress > 0.3 ? 0xf59e0b : 0x38bdf8
      );

      // Act 3: Three armored sapphire security watchtowers flip dark in sequence, then relight in Act 5
      towers.forEach((tw, idx) => {
        const threshold = idx * 0.32;
        const offProgress = s.hvciBlocked
          ? 0
          : Math.max(0, Math.min(1, (s.towerShutdownProgress - threshold) / 0.34));
        tw.breakerLever.rotation.x = offProgress * 1.55;
        tw.orbMat.emissiveIntensity = 0.92 * (1 - offProgress) + 0.05;
        tw.orbMat.color.setHex(offProgress > 0.6 ? 0x1e293b : 0x38bdf8);
        tw.glassMat.emissiveIntensity = 0.48 * (1 - offProgress) + 0.03;
        tw.glassMat.color.setHex(offProgress > 0.6 ? 0x0f172a : 0x38bdf8);
        tw.ledMat.color.setHex(offProgress > 0.5 ? 0xe11d48 : 0x38bdf8);
        tw.ledMat.emissive.setHex(offProgress > 0.5 ? 0xbe123c : 0x0284c7);
        tw.radarHead.rotation.y = elapsedSec * (1.2 * (1 - offProgress));
      });

      // Act 4: Crimson vault-breaking ransomware surge races through darkened turbine hall
      const surgeActive = s.surgePulseIntensity > 0.05 && !s.hvciBlocked;
      surgeGroup.visible = surgeActive;
      for (const rail of surgeRails) {
        rail.scale.set(0.25 + s.surgePulseIntensity * 0.78, 1, 1);
      }
      surgePulseOrb.position.x = 0.4 + ((elapsedSec * 3.8) % 6.2);
      palette.crimsonSurgeMat.emissiveIntensity = 0.35 + s.surgePulseIntensity * 1.05;

      // Act 5: Heavy emerald factory-recall shutter slams down across reactor pit rails
      pitRig.recallShutter.position.y = 4.18 - s.recallShutterDrop * 2.98;
      palette.emeraldShutterMat.emissiveIntensity = 0.32 + s.recallShutterDrop * 0.85;

      return {
        glitchIntensity: s.towerShutdownProgress * (1 - s.recallShutterDrop) * 0.4,
        magicDustIntensity: 0.22 + s.surgePulseIntensity * 0.38,
        stasisIntensity: s.hvciBlocked ? 0.65 : 0.18,
        brakeReleaseBoost: s.dialTurnProgress * 0.32,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
