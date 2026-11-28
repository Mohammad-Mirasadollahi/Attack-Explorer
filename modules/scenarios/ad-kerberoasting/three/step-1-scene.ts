import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import {
  KERB_STEP_DURATION_SEC,
  evaluateKerbStep1State,
} from '../choreography';
import {
  addContactShadow,
  buildHotelGuestCourier,
  buildHotelRoomArchitecture,
  createHotelBrassPlaqueTexture,
  createHotelPbrPalette,
  createHotelTelemetryScreenTexture,
} from './pbr-hotel-assets';

/**
 * Standalone Photorealistic PBR 24s Step #1 Scene (`kerb-step1-spn`):
 * Grand Hotel Lobby Mahogany VIP Suite Bellboard, walking unprivileged Guest Courier,
 * Optical SPN Scanner Bar, Honey-SPN Canary Bell Pedestal & LDAP EID 1644 Watcher Console.
 */
export function buildKerbStep1Scene(
  _materials: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createHotelPbrPalette(textures);

  buildHotelRoomArchitecture(root, palette, 16, 11, 5.8);

  // ── CENTER HERO: MAHOGANY VIP SUITE BELLBOARD DIRECTORY ──
  const boardGroup = new THREE.Group();
  boardGroup.position.set(0, 0, -0.35);
  addContactShadow(boardGroup, palette.contactShadowTex, 4.4, 1.8);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.36, 1.15), palette.mahogany);
  plinth.position.y = 0.18;
  plinth.castShadow = !isSoftwareGl;
  boardGroup.add(plinth);

  const cabinet = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3.6, 0.48), palette.mahogany);
  cabinet.position.y = 2.16;
  cabinet.castShadow = !isSoftwareGl;
  boardGroup.add(cabinet);

  const crown = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.28, 0.66), palette.brass);
  crown.position.y = 4.06;
  boardGroup.add(crown);

  const headerTex = createHotelBrassPlaqueTexture('VIP SUITE BELLBOARD', 'LDAP TCP/389 · PUBLIC SPN DIRECTORY', textures);
  const headerPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.72),
    new THREE.MeshStandardMaterial({ map: headerTex, roughness: 0.38, metalness: 0.42 })
  );
  headerPlaque.position.set(0, 3.45, 0.26);
  boardGroup.add(headerPlaque);

  // 4 Suite plaques (Row 1 is MSSQLSvc/FIN-SQL01 target; Row 3 is Honey-SPN canary)
  const spnEntries = [
    { label: 'HTTP/PORTAL-WEB01', sub: 'svc_web_app', target: false, canary: false },
    { label: 'MSSQLSvc/FIN-SQL01', sub: 'svc_sql_prod · adminCount=1', target: true, canary: false },
    { label: 'CIFS/BACKUP-NAS02', sub: 'svc_backup_ops', target: false, canary: false },
    { label: 'MSSQLSvc/VAULT-TRAP', sub: 'svc_canary_honey (TRAP)', target: false, canary: true },
  ];

  const lampMats: THREE.MeshStandardMaterial[] = [];
  const plaqueGlowMats: THREE.MeshStandardMaterial[] = [];

  spnEntries.forEach((entry, idx) => {
    const rowY = 2.66 - idx * 0.56;
    const rowTex = createHotelBrassPlaqueTexture(entry.label, entry.sub, textures);
    const rowMat = new THREE.MeshStandardMaterial({
      map: rowTex,
      emissive: entry.target ? 0xd97706 : entry.canary ? 0x059669 : 0x000000,
      emissiveIntensity: 0.08,
      roughness: 0.42,
      metalness: 0.32,
    });
    plaqueGlowMats.push(rowMat);
    const rowMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 0.44), rowMat);
    rowMesh.position.set(0.18, rowY, 0.26);
    boardGroup.add(rowMesh);

    const lampMat = new THREE.MeshStandardMaterial({
      color: entry.target ? 0xf59e0b : entry.canary ? 0x10b981 : 0x64748b,
      emissive: entry.target ? 0xd97706 : entry.canary ? 0x059669 : 0x334155,
      emissiveIntensity: 0.22,
      roughness: 0.28,
    });
    lampMats.push(lampMat);
    const indicator = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 14), lampMat);
    indicator.rotation.x = Math.PI / 2;
    indicator.position.set(-1.35, rowY, 0.27);
    boardGroup.add(indicator);
  });

  // Cutaway glass inspection door over bellboard face
  const glassDoorPivot = new THREE.Group();
  glassDoorPivot.position.set(-1.76, 2.0, 0.28);
  const glassFrame = new THREE.Mesh(new THREE.BoxGeometry(3.52, 2.55, 0.06), palette.clearGlass);
  glassFrame.position.set(1.76, -0.1, 0.04);
  glassDoorPivot.add(glassFrame);
  boardGroup.add(glassDoorPivot);

  // Sweeping amber LDAP SPN optical scan beam
  const scanBeam = new THREE.Mesh(
    new THREE.BoxGeometry(3.25, 0.09, 0.12),
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.55,
      roughness: 0.24,
    })
  );
  scanBeam.position.set(0, 2.8, 0.34);
  boardGroup.add(scanBeam);

  root.add(boardGroup);

  // ── LEFT ACTOR: ARTICULATED GUEST WITH REGULAR ROOM BADGE ──
  const guest = buildHotelGuestCourier(palette, isSoftwareGl);
  guest.group.position.set(-4.6, 0, 1.85);
  guest.group.rotation.y = Math.PI * 0.32;
  root.add(guest.group);

  // Floating LDAP query beam from Guest folio toward Bellboard
  const queryBeamMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.52,
    transparent: true,
    opacity: 0.72,
    roughness: 0.22,
  });
  const queryBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.1, 10), queryBeamMat);
  queryBeam.rotation.z = Math.PI / 2 - 0.18;
  queryBeam.position.set(-1.6, 1.75, 0.9);
  root.add(queryBeam);

  // ── RIGHT CONSOLE: LOBBY DIRECTORY WATCHER (EID 1644 + HONEY-SPN CANARY) ──
  const auditStand = new THREE.Group();
  auditStand.position.set(4.1, 0, 0.3);
  addContactShadow(auditStand, palette.contactShadowTex, 2.4, 1.6);

  const standPedestal = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.35, 0.9), palette.mahogany);
  standPedestal.position.y = 0.675;
  standPedestal.castShadow = !isSoftwareGl;
  auditStand.add(standPedestal);

  const screenHousing = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.38, 0.22), palette.charcoalIron);
  screenHousing.position.set(0, 2.15, 0);
  screenHousing.rotation.y = -0.28;
  auditStand.add(screenHousing);

  const watcherTex = createHotelTelemetryScreenTexture(
    'LOBBY AUDIT · EID 1644',
    [
      { text: 'FILTER: (servicePrincipalName=*)', color: '#38bdf8' },
      { text: 'CALLER: CORP\\j.miller', color: '#fde68a' },
      { text: 'HONEY-SPN CANARY: TRIPPED', color: '#34d399' },
    ],
    'EMERALD',
    textures
  );
  const watcherScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.92, 1.18),
    new THREE.MeshStandardMaterial({ map: watcherTex, roughness: 0.34 })
  );
  watcherScreen.position.set(-0.04, 2.15, 0.12);
  watcherScreen.rotation.y = -0.28;
  auditStand.add(watcherScreen);

  const canaryBeaconMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.25,
    roughness: 0.24,
  });
  const canaryBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 14), canaryBeaconMat);
  canaryBeacon.position.set(0, 3.04, 0);
  auditStand.add(canaryBeacon);

  root.add(auditStand);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.3, 4.35, -0.1);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.1, 3.45, 0.3);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.3, 13.0),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.35, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.1, 0),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const tNorm =
        (((timeSec % KERB_STEP_DURATION_SEC) + KERB_STEP_DURATION_SEC) %
          KERB_STEP_DURATION_SEC) /
        KERB_STEP_DURATION_SEC;
      const frame = evaluateKerbStep1State(tNorm, cutawayMode);

      // Guest approaches bellboard smoothly with natural stride
      guest.group.position.x = -4.6 + frame.badgeApproach * 1.95;
      guest.group.position.z = 1.85 - frame.badgeApproach * 0.45;
      const walking = frame.badgeApproach > 0.02 && frame.badgeApproach < 0.97;
      const stride = walking ? Math.sin(timeSec * 8) * 0.4 : 0;
      guest.leftLeg.rotation.x = stride;
      guest.rightLeg.rotation.x = -stride;
      guest.rightArm.rotation.x = -0.15 - frame.ldapScanSweep * 0.55;

      // Cutaway glass cover swings open gently
      glassDoorPivot.rotation.y = -frame.cutawayOpen * 1.18;

      // Optical scan beam sweeps down the 4 SPN plaques
      scanBeam.position.y = 2.86 - frame.ldapScanSweep * 1.98;
      scanBeam.visible = frame.ldapScanSweep > 0.03;
      queryBeam.visible = frame.ldapScanSweep > 0.05 && frame.ldapScanSweep < 0.96;

      // Row 1 (svc_sql_prod) illuminates gold/rose when targeted; Row 3 triggers emerald canary
      plaqueGlowMats[1].emissiveIntensity = 0.08 + frame.targetHighlight * 0.65;
      lampMats[1].emissiveIntensity = 0.2 + frame.targetHighlight * 1.1;
      plaqueGlowMats[3].emissiveIntensity = 0.08 + frame.canaryAuditPulse * 0.58;
      lampMats[3].emissiveIntensity = 0.2 + frame.canaryAuditPulse * 1.05;
      canaryBeaconMat.emissiveIntensity =
        0.22 + frame.canaryAuditPulse * (0.65 + Math.sin(timeSec * 6) * 0.2);

      return {
        glitchIntensity: frame.targetHighlight * 0.3,
        magicDustIntensity: frame.ldapScanSweep * 0.4,
        stasisIntensity: frame.canaryAuditPulse * 0.35,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
