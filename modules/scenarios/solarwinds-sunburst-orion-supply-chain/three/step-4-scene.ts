import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  SUNBURST_STEP_DURATION_SEC,
  evaluateSunburstStep4State,
} from '../choreography';
import {
  alignBeamBetween,
  buildAdfsSignetVault,
  buildCloudReadingRoomGate,
  buildForgeryWorkbench,
  buildFoundryEnvironment,
  createFoundryPbrPalette,
  createFoundryPlaque,
  disposeStepScene,
} from './pbr-foundry-assets';

export function buildSunburstStep4Scene(
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createFoundryPbrPalette(textures, isSoftwareGl);

  root.add(
    buildFoundryEnvironment(
      palette,
      textures,
      16.6,
      10.8,
      'STEP #4 · TEARDROP & AD FS GOLDEN SAML FORGERY',
      'STOLEN SIGNET KEY -> OFFLINE PASS -> ZERO ADFS EID 1200'
    )
  );

  // Left: On-Premises ADFS-01 Signet Vault with TEARDROP Memory Orb & Brass Chief Signet Stamp
  const vaultRig = buildAdfsSignetVault(palette, textures);
  vaultRig.group.position.set(-4.0, 0, 0.2);
  root.add(vaultRig.group);

  const leftPlaque = createFoundryPlaque(
    'ADFS-01 SIGNET VAULT',
    'TEARDROP -> SIGNING KEY',
    '#f59e0b',
    textures,
    2.65,
    0.56
  );
  leftPlaque.position.set(-4.0, 0.44, 1.56);
  leftPlaque.rotation.x = -0.22;
  root.add(leftPlaque);

  // Center: Outside Forgery Press Workbench stamping Golden SAML Pass
  const forgeRig = buildForgeryWorkbench(palette, textures);
  forgeRig.group.position.set(-0.1, 0, 0.2);
  root.add(forgeRig.group);

  // Detach forgedPass to root so it can fly cleanly from the Forgery Desk into the Cloud Reading Room Gate
  root.add(forgeRig.forgedPass);

  const midPlaque = createFoundryPlaque(
    'OFFLINE FORGERY DESK',
    'GOLDEN SAML · MFA BYPASSED',
    '#e11d48',
    textures,
    2.7,
    0.56
  );
  midPlaque.position.set(-0.1, 0.44, 1.56);
  midPlaque.rotation.x = -0.22;
  root.add(midPlaque);

  // Key Exfiltration Beam connecting ADFS-01 Vault -> Outside Forgery Desk
  const keyBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 1, 12),
    palette.amberWaxMat
  );
  alignBeamBetween(
    keyBeam,
    new THREE.Vector3(-4.0, 2.45, 0.45),
    new THREE.Vector3(-0.1, 2.05, 0.45)
  );
  root.add(keyBeam);

  // Right: Cloud Reading Room Gate (Entra ID / Exchange Online) + Empty Front-Gate Ledger (AD FS EID 1200 = 0)
  const cloudRig = buildCloudReadingRoomGate(palette, textures);
  cloudRig.group.position.set(3.8, 0, 0.2);
  root.add(cloudRig.group);

  const rightPlaque = createFoundryPlaque(
    'CLOUD GATE & LEDGER GAP',
    'KQL LEFT-ANTI · 0 EID 1200',
    '#10b981',
    textures,
    2.85,
    0.56
  );
  rightPlaque.position.set(3.8, 0.44, 1.56);
  rightPlaque.rotation.x = -0.22;
  root.add(rightPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.1, 2.25, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.8, 2.35, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0, 4.95, 11.6),
    defaultCameraTarget: new THREE.Vector3(0, 1.9, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.1, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % SUNBURST_STEP_DURATION_SEC) + SUNBURST_STEP_DURATION_SEC) %
          SUNBURST_STEP_DURATION_SEC) /
        SUNBURST_STEP_DURATION_SEC;
      const s = evaluateSunburstStep4State(t, cutawayMode);

      // Phase 1: TEARDROP pulses & lifts Brass Signet Stamp out of ADFS-01 vault toward forgery desk
      vaultRig.vaultDoor.position.y = 1.48 + s.cutawayOpen * 0.96;
      vaultRig.teardropOrb.rotation.y = elapsedSec * 2.8;
      vaultRig.teardropOrb.position.y = 2.35 + Math.sin(elapsedSec * 3.0) * 0.14;

      vaultRig.signetStamp.position.y = 1.4 + s.keyExportProgress * 1.25;
      vaultRig.signetStamp.position.x = s.keyExportProgress * 1.65;
      vaultRig.signetStamp.rotation.y = elapsedSec * 1.8;
      keyBeam.visible = s.keyExportProgress > 0.15;
      if (keyBeam.visible) {
        alignBeamBetween(
          keyBeam,
          new THREE.Vector3(
            -4.0 + vaultRig.signetStamp.position.x,
            vaultRig.signetStamp.position.y,
            0.55
          ),
          new THREE.Vector3(-0.1, 1.98, 0.55)
        );
      }

      // Phase 2: Offline Forgery Press stamps Golden SAML Pass & launches it straight into Cloud Reading Room
      forgeRig.pressLever.rotation.x =
        Math.sin(Math.min(1, s.keyExportProgress * 1.2) * Math.PI) * 0.42;

      forgeRig.forgedPass.position.x = -0.1 + s.forgedPassFly * 3.85;
      forgeRig.forgedPass.position.y =
        1.48 + Math.sin(s.forgedPassFly * Math.PI) * 1.25 + s.forgedPassFly * 0.45;
      forgeRig.forgedPass.position.z = 0.42;
      forgeRig.forgedPass.rotation.y = Math.sin(elapsedSec * 2.2) * 0.22;

      // Phase 3: Emerald Ledger Gap Auditor floods empty AD FS EID 1200 parchment ledger
      const auditPulse =
        0.38 + s.auditGapAlarm * (0.68 + Math.sin(elapsedSec * 6.5) * 0.22);
      palette.emeraldCaliperMat.emissiveIntensity = auditPulse;
      cloudRig.alarmBeacon.scale.setScalar(0.85 + s.auditGapAlarm * 0.42);
      cloudRig.auditorBeam.visible = s.auditGapAlarm > 0.08;

      return {
        glitchIntensity: s.auditGapAlarm * 0.34,
        magicDustIntensity: 0.24 + s.forgedPassFly * 0.36,
        stasisIntensity: s.auditGapAlarm * 0.35,
        brakeReleaseBoost: s.forgedPassFly * 0.32,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
