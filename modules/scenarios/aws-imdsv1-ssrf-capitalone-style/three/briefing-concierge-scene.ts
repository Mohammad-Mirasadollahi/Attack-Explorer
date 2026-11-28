import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import { evaluateImdsChoreography } from '../choreography';
import {
  addConciergeContactShadow,
  buildConciergeLobbyArchitecture,
  buildPbrConciergeDesk,
  buildPbrKeycardKiosk,
  buildPbrRooftopVault,
  createConciergePbrPalette,
  createConciergePlaqueTexture,
  createConciergeTelemetryTexture,
} from './pbr-concierge-assets';

/**
 * Photorealistic PBR 45s 5-Act Overview Diorama (`imds-concierge-briefing`):
 * Grand Cloud Hotel Lobby & Rooftop Key-Card Vault:
 * - Left: Walnut & Brass Concierge Reception Desk (EC2 Nginx Reverse Proxy) with sliding crimson Host-header slip
 * - Center: Link-Local Brass Key-Card Dispenser (169.254.169.254 IMDSv1) with cutaway hood, golden STS keycard & emerald IMDSv2 turnstile
 * - Right: Armored Rooftop Safe-Deposit Gallery (Private S3 Bucket) with sliding archive drawers & live CloudTrail status screen
 */
export function buildImdsBriefingPbrScene(isSoftwareGl: boolean): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createConciergePbrPalette(textures);

  buildConciergeLobbyArchitecture(root, palette, 20.6, 12.4, 6.4);

  // Overhead brass architectural plaque proud of rear pilasters
  const headerBack = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.24, 0.12), palette.anodizedBronze);
  headerBack.position.set(0, 5.42, -5.24);
  root.add(headerBack);
  const headerTex = createConciergePlaqueTexture(
    'CLOUD HOTEL CONCIERGE & KEY-CARD VAULT',
    'REVERSE PROXY SSRF · LINK-LOCAL IMDSV1 · S3 LOCKERS · IMDSV2',
    textures
  );
  const headerFace = new THREE.Mesh(
    new THREE.PlaneGeometry(6.98, 1.08),
    new THREE.MeshStandardMaterial({ map: headerTex, roughness: 0.36, metalness: 0.34 })
  );
  headerFace.position.set(0, 5.42, -5.16);
  root.add(headerFace);

  // Station 1 (Left): Concierge Reception Desk
  const desk = buildPbrConciergeDesk(palette, isSoftwareGl);
  desk.group.position.set(-5.35, 0, 0.35);
  addConciergeContactShadow(desk.group, palette.contactShadowTex, 4.1, 2.4);
  const deskPlaqueTex = createConciergePlaqueTexture('CONCIERGE PROXY', 'EC2-WAF-EDGE-01 · NGINX', textures);
  const deskPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 0.48),
    new THREE.MeshStandardMaterial({ map: deskPlaqueTex, roughness: 0.36, metalness: 0.38 })
  );
  deskPlaque.position.set(0, 0.72, 0.8);
  desk.group.add(deskPlaque);
  root.add(desk.group);

  // Brass Intercom Tube linking Concierge Desk -> Keycard Kiosk
  const conduit = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 3.1, 14), palette.brushedBrass);
  conduit.rotation.z = Math.PI / 2;
  conduit.position.set(-2.6, 1.25, 0.15);
  root.add(conduit);

  // Station 2 (Center): Link-Local Brass Keycard Kiosk (IMDSv1 + IMDSv2 Turnstile)
  const kiosk = buildPbrKeycardKiosk(palette, isSoftwareGl);
  kiosk.group.position.set(0.0, 0, 0.25);
  addConciergeContactShadow(kiosk.group, palette.contactShadowTex, 3.4, 2.4);
  const kioskPlaqueTex = createConciergePlaqueTexture('IMDSv1 KIOSK', '169.254.169.254:80', textures);
  const kioskPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 0.46),
    new THREE.MeshStandardMaterial({ map: kioskPlaqueTex, roughness: 0.36, metalness: 0.4 })
  );
  kioskPlaque.position.set(0, 0.82, 0.78);
  kiosk.group.add(kioskPlaque);
  root.add(kiosk.group);

  // Station 3 (Right): Rooftop Safe-Deposit Locker Gallery (S3 Bucket)
  const vault = buildPbrRooftopVault(palette, isSoftwareGl);
  vault.group.position.set(5.45, 0, 0.25);
  addConciergeContactShadow(vault.group, palette.contactShadowTex, 3.9, 2.5);
  root.add(vault.group);

  // Dynamic CloudTrail / GuardDuty telemetry display behind center kiosk
  const idleTex = createConciergeTelemetryTexture(
    'AWS CLOUDTRAIL · S3 VAULT',
    [
      { text: 'ROLE:    ISRM-WAF-Role (EC2)', color: '#7dd3fc' },
      { text: 'BUCKET:  corp-credit-apps-prod', color: '#fde68a' },
      { text: 'STATUS:  MONITORING INGRESS', color: '#34d399' },
    ],
    'SKY',
    textures
  );
  const alertTex = createConciergeTelemetryTexture(
    'GUARDDUTY · OUTSIDEAWS ALERT',
    [
      { text: 'KEY:     ASIA5LABEXAMPLE9Q2W', color: '#fda4af' },
      { text: 'SRC IP:  198.51.100.88 (OFF-VPC)', color: '#fde68a' },
      { text: 'ACTION:  aws s3 sync GetObject', color: '#f87171' },
    ],
    'ROSE',
    textures
  );
  const lockedTex = createConciergeTelemetryTexture(
    'IMDSV2 ENFORCED · HTTP 401',
    [
      { text: 'TOKENS:  HttpTokens=required', color: '#86efac' },
      { text: 'HOP:     PutResponseHopLimit=1', color: '#7dd3fc' },
      { text: 'STS:     PRIOR SESSIONS REVOKED', color: '#fde68a' },
    ],
    'EMERALD',
    textures
  );
  const statusScreenMat = new THREE.MeshStandardMaterial({ map: idleTex, roughness: 0.3, metalness: 0.12 });
  const statusFrame = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.72, 0.16), palette.anodizedBronze);
  statusFrame.position.set(0, 3.55, -5.24);
  root.add(statusFrame);
  const statusFace = new THREE.Mesh(new THREE.PlaneGeometry(3.56, 1.5), statusScreenMat);
  statusFace.position.set(0, 3.55, -5.14);
  root.add(statusFace);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.0, 4.15, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(5.45, 4.35, 0.25);
  root.add(secondaryAnchor);

  let screenMode: 'IDLE' | 'ALERT' | 'LOCKED' = 'IDLE';

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.6, 16.8),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.35, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.2, 0.25),
    update: (elapsedSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const state = evaluateImdsChoreography(elapsedSec, cutawayMode);

      desk.forgedSlip.position.x = -1.15 + state.slipSlideProgress * 2.35;
      desk.forgedSlip.rotation.y = state.slipSlideProgress * 0.25;

      kiosk.cutawayHoodPivot.rotation.x = -state.kioskCutawayOpen * 1.1;

      const cardArc = state.keycardDispenseProgress;
      kiosk.brassKeycard.position.y = 1.74 + Math.sin(cardArc * Math.PI) * 0.68 + cardArc * 0.55;
      kiosk.brassKeycard.position.x = cardArc * 2.45;
      kiosk.brassKeycard.rotation.z = cardArc * 0.18;

      vault.drawers.forEach((d, idx) => {
        const pull = Math.max(0, Math.min(1, state.vaultDrainProgress * 1.35 - idx * 0.18));
        d.position.z = 0.44 + pull * 0.72;
      });

      kiosk.turnstileGate.visible = state.turnstileLockDrop > 0.04;
      kiosk.turnstileGate.position.y = 4.9 - state.turnstileLockDrop * 2.3;

      const nextScreen: 'IDLE' | 'ALERT' | 'LOCKED' = state.imdsLocked
        ? 'LOCKED'
        : state.outsideAlarmIntensity > 0.25 || state.vaultDrainProgress > 0.35
          ? 'ALERT'
          : 'IDLE';
      if (nextScreen !== screenMode) {
        screenMode = nextScreen;
        statusScreenMat.map = nextScreen === 'LOCKED' ? lockedTex : nextScreen === 'ALERT' ? alertTex : idleTex;
        statusScreenMat.needsUpdate = true;
      }

      if (state.imdsLocked) {
        kiosk.radarLampMat.color.setHex(0x10b981);
        kiosk.radarLampMat.emissive.setHex(0x34d399);
        kiosk.radarLampMat.emissiveIntensity = 1.05;
      } else if (state.outsideAlarmIntensity > 0.28) {
        kiosk.radarLampMat.color.setHex(0xf43f5e);
        kiosk.radarLampMat.emissive.setHex(0xe11d48);
        kiosk.radarLampMat.emissiveIntensity = 0.65 + state.outsideAlarmIntensity * 0.8;
      } else {
        kiosk.radarLampMat.color.setHex(0x38bdf8);
        kiosk.radarLampMat.emissive.setHex(0x0ea5e9);
        kiosk.radarLampMat.emissiveIntensity = 0.48;
      }

      return {
        glitchIntensity: state.outsideAlarmIntensity * 0.32,
        magicDustIntensity: 0.18 + state.keycardDispenseProgress * 0.26,
        stasisIntensity: state.turnstileLockDrop * 0.45,
        brakeReleaseBoost: state.vaultDrainProgress * 0.22,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
