import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import {
  KERB_STEP_DURATION_SEC,
  evaluateKerbStep4State,
} from '../choreography';
import {
  addContactShadow,
  buildHotelRoomArchitecture,
  buildMasterKeycard,
  createHotelBrassPlaqueTexture,
  createHotelPbrPalette,
  createHotelTelemetryScreenTexture,
} from './pbr-hotel-assets';

/**
 * Standalone Photorealistic PBR 24s Step #4 Scene (`kerb-step4-pth`):
 * Penthouse Corridor with Courier Keycard Pedestal, Gliding Golden Master Keycard (Pass-the-Hash),
 * Swinging Mahogany Finance Suite Door (FIN-SQL01), EID 4624/7045 Alarm Lamp,
 * and Descending Armored Emerald AES-256 gMSA Vault Shield.
 */
export function buildKerbStep4Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHotelPbrPalette(textures);

  buildHotelRoomArchitecture(root, palette, 16, 11, 5.8);

  // ── LEFT STATION: STOLEN HASH ORIGIN PEDESTAL (WKS-OPS-12) ──
  const originGroup = new THREE.Group();
  originGroup.position.set(-4.1, 0, 0.25);
  addContactShadow(originGroup, palette.contactShadowTex, 2.2, 1.6);

  const originStand = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.5, 1.05), palette.mahogany);
  originStand.position.y = 0.75;
  originStand.castShadow = !isSoftwareGl;
  originGroup.add(originStand);

  const originTop = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.14, 1.22), palette.greenMarble);
  originTop.position.y = 1.56;
  originGroup.add(originTop);

  const originPlaqueTex = createHotelBrassPlaqueTexture('WKS-OPS-12', 'PASS-THE-HASH · SMB/445', textures);
  const originPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.48, 0.44),
    new THREE.MeshStandardMaterial({ map: originPlaqueTex, roughness: 0.38, metalness: 0.42 })
  );
  originPlaque.position.set(0, 0.82, 0.54);
  originGroup.add(originPlaque);

  root.add(originGroup);

  // Brass travel guide rail showing keycard corridor path
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 5.6, 10), palette.brass);
  rail.rotation.z = Math.PI / 2;
  rail.position.set(-1.15, 2.15, 0.35);
  root.add(rail);

  // Gliding Golden Master Keycard
  const keycard = buildMasterKeycard(palette);
  keycard.scale.setScalar(1.32);
  keycard.position.set(-4.1, 2.15, 0.35);
  root.add(keycard);

  // ── RIGHT-CENTER HERO: RESTRICTED FINANCE PENTHOUSE SUITE DOOR (FIN-SQL01) ──
  const doorGroup = new THREE.Group();
  doorGroup.position.set(2.35, 0, -0.1);
  addContactShadow(doorGroup, palette.contactShadowTex, 3.6, 2.0);

  const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 4.1, 0.56), palette.mahogany);
  jambL.position.set(-1.26, 2.05, 0);
  doorGroup.add(jambL);
  const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.36, 4.1, 0.56), palette.mahogany);
  jambR.position.set(1.26, 2.05, 0);
  doorGroup.add(jambR);
  const header = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.48, 0.68), palette.mahogany);
  header.position.set(0, 4.2, 0.04);
  doorGroup.add(header);
  const crown = new THREE.Mesh(new THREE.BoxGeometry(3.18, 0.14, 0.74), palette.brass);
  crown.position.set(0, 4.48, 0.06);
  doorGroup.add(crown);

  const suitePlaqueTex = createHotelBrassPlaqueTexture('FINANCE SUITE', 'FIN-SQL01 · RESTRICTED', textures);
  const suitePlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 0.48),
    new THREE.MeshStandardMaterial({ map: suitePlaqueTex, roughness: 0.36, metalness: 0.42 })
  );
  suitePlaque.position.set(0, 4.2, 0.4);
  doorGroup.add(suitePlaque);

  // Hinged oak-and-brass door leaf
  const leafPivot = new THREE.Group();
  leafPivot.position.set(-1.08, 0, 0);
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(2.14, 3.92, 0.18), palette.mahogany);
  leaf.position.set(1.07, 1.96, 0);
  leaf.castShadow = !isSoftwareGl;
  leafPivot.add(leaf);
  const panelInset = new THREE.Mesh(new THREE.BoxGeometry(1.68, 3.12, 0.21), palette.darkBronze);
  panelInset.position.set(1.07, 1.96, 0);
  leafPivot.add(panelInset);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.36, 12), palette.brass);
  handle.position.set(1.88, 1.78, 0.18);
  leafPivot.add(handle);
  doorGroup.add(leafPivot);

  // Interior service module glowing crimson when SqlHealthDiag (EID 7045) installs
  const serviceMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    emissive: 0xbe123c,
    emissiveIntensity: 0.15,
    roughness: 0.32,
  });
  const serviceBox = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.35, 0.65), serviceMat);
  serviceBox.position.set(0.25, 1.3, -1.15);
  doorGroup.add(serviceBox);

  // Wall-mounted keycard reader & crimson/emerald status lamp
  const readerBox = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.56, 0.16), palette.charcoalIron);
  readerBox.position.set(-1.28, 2.08, 0.34);
  doorGroup.add(readerBox);

  const statusLampMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.4,
    roughness: 0.25,
  });
  const statusLamp = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 14), statusLampMat);
  statusLamp.position.set(-1.28, 3.1, 0.36);
  doorGroup.add(statusLamp);

  // Hydraulic Armored Emerald AES-256 gMSA Shield descending across doorway
  const emeraldShield = new THREE.Group();
  emeraldShield.position.set(0, 5.5, 0.44);
  const shieldFrame = new THREE.Mesh(new THREE.BoxGeometry(2.38, 3.78, 0.16), palette.brushedSteel);
  emeraldShield.add(shieldFrame);
  const shieldPane = new THREE.Mesh(new THREE.BoxGeometry(2.14, 3.52, 0.2), palette.emeraldShieldGlass);
  emeraldShield.add(shieldPane);
  const shieldTex = createHotelTelemetryScreenTexture(
    'AES-256 gMSA VAULT LOCK',
    [
      { text: 'ETYPE: 0x12 AES-256 ONLY', color: '#34d399' },
      { text: 'SECRET: 120-CHAR gMSA', color: '#a7f3d0' },
      { text: 'NTLM PTH: BLOCKED', color: '#fde68a' },
    ],
    'EMERALD',
    textures
  );
  const shieldBadge = new THREE.Mesh(
    new THREE.PlaneGeometry(1.86, 0.96),
    new THREE.MeshStandardMaterial({ map: shieldTex, roughness: 0.34 })
  );
  shieldBadge.position.set(0, 0.08, 0.14);
  emeraldShield.add(shieldBadge);
  doorGroup.add(emeraldShield);

  root.add(doorGroup);

  // ── FAR-RIGHT TELEMETRY CONSOLE: EID 4624 + 7045 ALARM ──
  const siemStand = new THREE.Group();
  siemStand.position.set(5.35, 0, 0.45);
  addContactShadow(siemStand, palette.contactShadowTex, 2.0, 1.4);
  const siemBase = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 0.78), palette.charcoalIron);
  siemBase.position.y = 0.6;
  siemStand.add(siemBase);
  const siemTex = createHotelTelemetryScreenTexture(
    'FIN-SQL01 · EID 4624/7045',
    [
      { text: 'LOGON TYPE 3 · NTLM PTH', color: '#fb7185' },
      { text: 'SERVICE: SqlHealthDiag', color: '#fde68a' },
      { text: 'FIX: AES-256 + AUTH SILO', color: '#34d399' },
    ],
    'AMBER',
    textures
  );
  const siemScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.05, 1.22),
    new THREE.MeshStandardMaterial({ map: siemTex, roughness: 0.34 })
  );
  siemScreen.position.set(0, 2.05, 0.08);
  siemScreen.rotation.y = -0.32;
  siemStand.add(siemScreen);
  root.add(siemStand);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.3, 3.65, 0.3);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.35, 4.8, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.5, 13.8),
    defaultCameraTarget: new THREE.Vector3(0.1, 2.35, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.3, 2.2, 0.2),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const tNorm =
        (((timeSec % KERB_STEP_DURATION_SEC) + KERB_STEP_DURATION_SEC) %
          KERB_STEP_DURATION_SEC) /
        KERB_STEP_DURATION_SEC;
      const frame = evaluateKerbStep4State(tNorm, cutawayMode);

      // Master keycard glides smoothly along corridor to card reader
      keycard.visible = frame.emeraldShieldDrop < 0.45;
      keycard.position.set(
        -4.1 + frame.keycardGlide * 5.05,
        2.15 + Math.sin(frame.keycardGlide * Math.PI) * 0.65,
        0.35
      );
      keycard.rotation.y = frame.keycardGlide * Math.PI * 0.4;

      // Door swings open during breach, then closes cleanly as emerald shield lowers
      const openAngle = frame.doorBreach * (1 - frame.emeraldShieldDrop * 0.95);
      leafPivot.rotation.y = -openAngle * 1.15;
      serviceMat.emissiveIntensity =
        0.15 + frame.serviceInstall * (1 - frame.emeraldShieldDrop * 0.7) * 0.95;

      // Lamp turns crimson during breach, then solid emerald under AES-256 gMSA defense
      if (frame.doorBreach > 0.2 && frame.emeraldShieldDrop < 0.45) {
        statusLampMat.color.setHex(0xe11d48);
        statusLampMat.emissive.setHex(0xf43f5e);
        statusLampMat.emissiveIntensity = 0.95 + Math.sin(timeSec * 8) * 0.15;
      } else {
        statusLampMat.color.setHex(0x10b981);
        statusLampMat.emissive.setHex(0x10b981);
        statusLampMat.emissiveIntensity = 0.4 + frame.emeraldShieldDrop * 0.55;
      }

      emeraldShield.visible = frame.emeraldShieldDrop > 0.04;
      emeraldShield.position.y = 5.45 - frame.emeraldShieldDrop * 3.45;

      return {
        glitchIntensity: frame.doorBreach * (1 - frame.emeraldShieldDrop) * 0.45,
        magicDustIntensity: frame.keycardGlide * 0.35,
        stasisIntensity: frame.emeraldShieldDrop * 0.45,
        brakeReleaseBoost: frame.keycardGlide * 0.35,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
