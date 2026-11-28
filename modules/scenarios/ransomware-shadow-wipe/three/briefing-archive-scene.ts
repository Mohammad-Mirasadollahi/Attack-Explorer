import * as THREE from 'three';
import type { StandardCutawayMode } from '@/lib/section-3d-registry';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import { disposeStepScene } from '@/components/three/step-stage-primitives';
import {
  LOCKBIT_TIMELINE_DURATION_SEC,
  evaluateLockbitChoreography,
} from '../choreography';
import {
  addArchiveContactShadow,
  buildArchiveVaultArchitecture,
  buildBrassDispatchCapsule,
  buildCrimsonCastPadlock,
  buildHeadOnlyLedgerStack,
  buildSilverMicrofilmReel,
  createArchivePbrPalette,
  createArchivePlaqueTexture,
  createArchiveTelemetryScreenTexture,
} from './pbr-archive-assets';

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(x: number): number {
  const c = clamp01(x);
  return 1 - Math.pow(1 - c, 3);
}

const CLEAN_HEADER_COLOR = new THREE.Color(0xe0f2fe);
const LOCKED_HEADER_COLOR = new THREE.Color(0xdc2626);
const TEMP_COLOR = new THREE.Color();

/**
 * Photorealistic PBR 45s 5-Act Overview Diorama (`lockbit-archive-briefing`):
 * Municipal Records Vault & Archival Backup Reel Room with:
 * - Far-Left: Armored Brass PsExec Service Conduit & SYSTEM Master Breaker
 * - Left-Center: 4 Spinning Silver Microfilm Backup Reels, Twin-Roller Steel Shredder & Green Recovery Lever
 * - Right-Center: 4 Glass Filing Vaults, 4 Parallel Overhead IOCP Stamping Arms, Top-Band Head-Only Ledgers & Cast-Iron Padlocks
 * - Far-Right: Frosted Glass Entrance Door, Articulated Ransom Placard Press & Lobby Monitor
 * - Upper-Center: Protected Ceiling SIEM Audit Vault (WinSec EID 1102 Violet Beacon)
 */
export function buildLockbitBriefingPbrScene(isSoftwareGl: boolean): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createArchivePbrPalette(textures);

  buildArchiveVaultArchitecture(root, palette, 21, 12.6, 6.4);

  // Architectural header plaque mounted cleanly proud of pilasters
  const bannerBacking = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 1.24, 0.12),
    palette.darkIron
  );
  bannerBacking.position.set(0, 5.42, -5.36);
  root.add(bannerBacking);
  const bannerTex = createArchivePlaqueTexture(
    'MUNICIPAL RECORDS VAULT · FS-CORP-01',
    'ARCHIVAL BACKUP REELS · PARALLEL LEDGER WALL · SIEM AUDIT',
    textures
  );
  const banner = new THREE.Mesh(
    new THREE.PlaneGeometry(6.18, 1.08),
    new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.38, metalness: 0.4 })
  );
  banner.position.set(0, 5.42, -5.28);
  root.add(banner);

  // ── STATION 1 (FAR LEFT, x = -7.0): PSEXEC DISPATCH HATCH & SYSTEM MASTER BREAKER ──
  const hatchGroup = new THREE.Group();
  hatchGroup.position.set(-7.0, 0, -0.15);
  addArchiveContactShadow(hatchGroup, palette.contactShadowTex, 2.8, 1.9);

  const hatchCabinet = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.1, 1.15), palette.darkIron);
  hatchCabinet.position.y = 1.55;
  hatchCabinet.castShadow = !isSoftwareGl;
  hatchGroup.add(hatchCabinet);

  const hatchTrim = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.14, 1.24), palette.agedBrass);
  hatchTrim.position.y = 3.14;
  hatchGroup.add(hatchTrim);

  // Overhead horizontal transparent brass pneumatic conduit
  const conduitTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 2.8, 18),
    palette.clearGlass
  );
  conduitTube.rotation.z = Math.PI / 2;
  conduitTube.position.set(-1.35, 2.38, 0.18);
  hatchGroup.add(conduitTube);
  for (const cx of [-2.45, -1.35, -0.35]) {
    const flange = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.036, 10, 18), palette.agedBrass);
    flange.rotation.y = Math.PI / 2;
    flange.position.set(cx, 2.38, 0.18);
    hatchGroup.add(flange);
  }

  const dispatchCapsule = buildBrassDispatchCapsule(palette);
  dispatchCapsule.position.set(-2.3, 2.38, 0.18);
  hatchGroup.add(dispatchCapsule);

  // Heavy Master Breaker Switchboard Lever
  const breakerBox = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.92, 0.22), palette.brushedSteel);
  breakerBox.position.set(0, 1.32, 0.62);
  hatchGroup.add(breakerBox);

  const breakerPivot = new THREE.Group();
  breakerPivot.position.set(0, 1.32, 0.74);
  const leverArm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.62, 12), palette.brushedSteel);
  leverArm.position.y = 0.28;
  breakerPivot.add(leverArm);
  const leverGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.44, 14), palette.crimsonMetal);
  leverGrip.rotation.z = Math.PI / 2;
  leverGrip.position.y = 0.56;
  breakerPivot.add(leverGrip);
  hatchGroup.add(breakerPivot);

  const hatchLampMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.45,
    roughness: 0.25,
  });
  const hatchLamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), hatchLampMat);
  hatchLamp.position.set(0, 3.38, 0.1);
  hatchGroup.add(hatchLamp);

  const hatchPlaqueTex = createArchivePlaqueTexture('ADMIN$ HATCH', 'PSEXESVC · EID 7045', textures);
  const hatchPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.82, 0.48),
    new THREE.MeshStandardMaterial({ map: hatchPlaqueTex, roughness: 0.38, metalness: 0.4 })
  );
  hatchPlaque.position.set(0, 0.48, 0.59);
  hatchGroup.add(hatchPlaque);
  root.add(hatchGroup);

  // ── STATION 2 (LEFT-CENTER, x = -3.0): 4 SILVER BACKUP REELS + TWIN-ROLLER SHREDDER + GREEN LEVER ──
  const backupGroup = new THREE.Group();
  backupGroup.position.set(-3.0, 0, 0.1);
  addArchiveContactShadow(backupGroup, palette.contactShadowTex, 4.6, 2.2);

  // Left Spindle Rack
  const rackFrame = new THREE.Mesh(new THREE.BoxGeometry(2.05, 3.15, 0.92), palette.darkIron);
  rackFrame.position.set(-0.95, 1.575, -0.2);
  rackFrame.castShadow = !isSoftwareGl;
  backupGroup.add(rackFrame);

  const reelStartPos: [number, number][] = [
    [-1.45, 2.48],
    [-0.45, 2.48],
    [-1.45, 1.48],
    [-0.45, 1.48],
  ];
  const reels: THREE.Group[] = [];
  for (const [rx, ry] of reelStartPos) {
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.36, 12), palette.agedBrass);
    spindle.rotation.x = Math.PI / 2;
    spindle.position.set(rx, ry, 0.28);
    backupGroup.add(spindle);

    const reel = buildSilverMicrofilmReel(palette, 0.36);
    reel.position.set(rx, ry, 0.36);
    backupGroup.add(reel);
    reels.push(reel);
  }

  // Right Twin-Roller Industrial Steel Shredder
  const shredderChassis = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.72, 1.18), palette.brushedSteel);
  shredderChassis.position.set(1.12, 0.86, 0.05);
  shredderChassis.castShadow = !isSoftwareGl;
  backupGroup.add(shredderChassis);

  const shredderRollers: THREE.Mesh[] = [];
  for (const rz of [-0.18, 0.18]) {
    const roller = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 1.24, 16),
      palette.shredderBladeSteel
    );
    roller.rotation.z = Math.PI / 2;
    roller.position.set(1.12, 1.74, 0.05 + rz);
    backupGroup.add(roller);
    shredderRollers.push(roller);
  }

  const shredderHoodMat = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    roughness: 0.14,
    clearcoat: 0.9,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  });
  const shredderHood = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.72, 0.88), shredderHoodMat);
  shredderHood.position.set(1.12, 2.08, 0.05);
  backupGroup.add(shredderHood);

  // Silver shredded ribbon heap inside bin window
  const ribbonHeap = new THREE.Group();
  ribbonHeap.position.set(1.12, 0.34, 0.65);
  for (let i = 0; i < 8; i++) {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.32 + (i % 3) * 0.12, 0.1),
      palette.shredderBladeSteel
    );
    strip.position.set(-0.48 + i * 0.14, 0.14, (i % 2) * 0.05);
    strip.rotation.z = ((i % 3) - 1) * 0.34;
    ribbonHeap.add(strip);
  }
  backupGroup.add(ribbonHeap);

  // Green Emergency Recovery Lever (intact vs snapped on floor)
  const recoveryIntact = new THREE.Group();
  recoveryIntact.position.set(-2.12, 1.15, 0.25);
  const recShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.72, 12), palette.emeraldMetal);
  recShaft.position.y = 0.36;
  recoveryIntact.add(recShaft);
  const recKnob = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), palette.emeraldMetal);
  recKnob.position.y = 0.74;
  recoveryIntact.add(recKnob);
  backupGroup.add(recoveryIntact);

  const recoveryBroken = new THREE.Group();
  recoveryBroken.position.set(-2.22, 0.09, 0.72);
  const brokenShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.68, 12), palette.emeraldMetal);
  brokenShaft.rotation.z = Math.PI / 2;
  recoveryBroken.add(brokenShaft);
  recoveryBroken.visible = false;
  backupGroup.add(recoveryBroken);

  const backupLampMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.45,
    roughness: 0.26,
  });
  const backupLamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), backupLampMat);
  backupLamp.position.set(1.12, 2.6, 0.05);
  backupGroup.add(backupLamp);

  const backupPlaqueTex = createArchivePlaqueTexture('VSS BACKUP REELS', 'SHREDDER · BCDEDIT', textures);
  const backupPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 0.48),
    new THREE.MeshStandardMaterial({ map: backupPlaqueTex, roughness: 0.38, metalness: 0.4 })
  );
  backupPlaque.position.set(-0.95, 0.56, 0.28);
  backupGroup.add(backupPlaque);
  root.add(backupGroup);

  // ── STATION 3 (RIGHT-CENTER, x = +2.35): 4 GLASS FILING VAULTS + 4 IOCP STAMP ARMS + PADLOCKS ──
  const vaultsGroup = new THREE.Group();
  vaultsGroup.position.set(2.35, 0, 0.1);
  addArchiveContactShadow(vaultsGroup, palette.contactShadowTex, 4.9, 2.1);

  const vaultPlinth = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.32, 1.48), palette.darkIron);
  vaultPlinth.position.y = 0.16;
  vaultsGroup.add(vaultPlinth);

  const gantryBeam = new THREE.Mesh(new THREE.BoxGeometry(4.62, 0.24, 0.42), palette.agedBrass);
  gantryBeam.position.set(0, 3.88, 0.12);
  vaultsGroup.add(gantryBeam);
  for (const gx of [-2.2, 2.2]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.85, 0.24), palette.darkIron);
    post.position.set(gx, 1.96, -0.52);
    vaultsGroup.add(post);
  }

  const gantryArms: THREE.Group[] = [];
  const ledgerHeaderMats: THREE.MeshStandardMaterial[] = [];
  const padlocks: THREE.Group[] = [];
  const glassDoorMats: THREE.MeshPhysicalMaterial[] = [];

  for (let i = 0; i < 4; i++) {
    const vx = -1.56 + i * 1.04;
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.92, 2.15, 1.15), palette.brushedSteel);
    cabinet.position.set(vx, 1.4, -0.08);
    cabinet.castShadow = !isSoftwareGl;
    vaultsGroup.add(cabinet);

    // Interior recessed dark cavity
    const cavity = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.65, 0.2), palette.darkIron);
    cavity.position.set(vx, 1.44, 0.42);
    vaultsGroup.add(cavity);

    // Head-only ledger stack (82% untouched white lower sheets + 18% crimson top band)
    const ledger = buildHeadOnlyLedgerStack(palette, 0.64, 1.12, 0.44);
    ledger.group.position.set(vx, 0.66, 0.34);
    vaultsGroup.add(ledger.group);
    ledgerHeaderMats.push(ledger.headerMat);

    // Transparent cabinet glass door
    const doorMat = palette.clearGlass.clone();
    glassDoorMats.push(doorMat);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.68, 0.04), doorMat);
    door.position.set(vx, 1.44, 0.56);
    vaultsGroup.add(door);

    // Overhead IOCP pneumatic stamping arm
    const arm = new THREE.Group();
    arm.position.set(vx, 3.55, 0.34);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.85, 12), palette.brushedSteel);
    arm.add(rod);
    const stampDie = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.42), palette.crimsonMetal);
    stampDie.position.y = -0.45;
    arm.add(stampDie);
    vaultsGroup.add(arm);
    gantryArms.push(arm);

    // Forged Crimson Cast-Iron Padlock
    const padlock = buildCrimsonCastPadlock(palette);
    padlock.scale.setScalar(0.78);
    padlock.position.set(vx, 1.35, 0.68);
    vaultsGroup.add(padlock);
    padlocks.push(padlock);
  }

  const vaultsPlaqueTex = createArchivePlaqueTexture('4-LANE LEDGER WALL', 'IOCP HEAD-ONLY · .LOCKBIT', textures);
  const vaultsPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 0.48),
    new THREE.MeshStandardMaterial({ map: vaultsPlaqueTex, roughness: 0.38, metalness: 0.4 })
  );
  vaultsPlaque.position.set(0, 0.38, 0.78);
  vaultsGroup.add(vaultsPlaque);
  root.add(vaultsGroup);

  // ── STATION 4 (FAR RIGHT, x = +6.95): GLASS ENTRANCE + RANSOM PLACARD PRESS + WALL DISPLAY ──
  const entranceGroup = new THREE.Group();
  entranceGroup.position.set(6.95, 0, -0.15);
  addArchiveContactShadow(entranceGroup, palette.contactShadowTex, 2.9, 1.8);

  const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.4, 0.42), palette.walnutWood);
  frameLeft.position.set(-1.05, 1.7, 0);
  entranceGroup.add(frameLeft);
  const frameRight = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.4, 0.42), palette.walnutWood);
  frameRight.position.set(1.05, 1.7, 0);
  entranceGroup.add(frameRight);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.26, 0.48), palette.walnutWood);
  lintel.position.set(0, 3.44, 0);
  entranceGroup.add(lintel);

  const glassDoor = new THREE.Mesh(new THREE.BoxGeometry(1.88, 3.22, 0.08), palette.frostedGlass);
  glassDoor.position.set(0, 1.66, 0);
  entranceGroup.add(glassDoor);

  // Bolted Crimson Extortion Placard (`Restore-My-Files.txt`)
  const placardTex = createArchiveTelemetryScreenTexture(
    'RESTORE-MY-FILES.TXT',
    [
      { text: 'ALL FILES ENCRYPTED (.LOCKBIT)', color: '#fecaca' },
      { text: '4,820 ARCHIVE LEDGERS LOCKED', color: '#fde68a' },
      { text: 'SYSMON EID 11 + EID 13 ALERT', color: '#38bdf8' },
    ],
    'ROSE',
    textures
  );
  const placardGroup = new THREE.Group();
  placardGroup.position.set(0, 1.82, 0.18);
  const placardMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.56, 0.96),
    new THREE.MeshStandardMaterial({ map: placardTex, roughness: 0.34 })
  );
  placardGroup.add(placardMesh);
  entranceGroup.add(placardGroup);

  const pressArm = new THREE.Group();
  pressArm.position.set(1.16, 1.82, 0.38);
  const armBar = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.1, 0.1), palette.agedBrass);
  armBar.position.x = -0.4;
  pressArm.add(armBar);
  entranceGroup.add(pressArm);

  // Overhead Lobby Display (Clean Blue -> Crimson Wallpaper Hijack)
  const monNormalTex = createArchiveTelemetryScreenTexture(
    'FS-CORP-01 · LOBBY STATUS',
    [
      { text: 'SHARE HEALTH: ONLINE', color: '#34d399' },
      { text: 'VSS SNAPSHOTS: 4 INTACT', color: '#7dd3fc' },
    ],
    'SKY',
    textures
  );
  const monRansomTex = createArchiveTelemetryScreenTexture(
    'LOCKBIT 3.0 · WALLPAPER',
    [
      { text: 'HKCU\\Desktop\\Wallpaper HIJACK', color: '#fda4af' },
      { text: 'SYSMON EID 13 REGISTRY ALERT', color: '#fde68a' },
    ],
    'ROSE',
    textures
  );
  const monitorMat = new THREE.MeshStandardMaterial({ map: monNormalTex, roughness: 0.32 });
  const lobbyMonitor = new THREE.Mesh(new THREE.PlaneGeometry(1.96, 0.94), monitorMat);
  lobbyMonitor.position.set(0, 4.18, 0.14);
  entranceGroup.add(lobbyMonitor);
  root.add(entranceGroup);

  // ── PROTECTED CEILING SIEM AUDIT VAULT (UPPER CENTER-RIGHT, x = +0.1, y = 4.3, z = -3.4) ──
  const auditGroup = new THREE.Group();
  auditGroup.position.set(0.1, 4.18, -3.4);
  const auditBox = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.24, 0.65), palette.darkIron);
  auditGroup.add(auditBox);

  const auditNormalTex = createArchiveTelemetryScreenTexture(
    'SIEM COLLECTOR · 10.10.99.10',
    [
      { text: 'APPEND-ONLY AUDIT STREAM', color: '#34d399' },
      { text: 'MONITORING EID 7045 / 1 / 1102', color: '#7dd3fc' },
    ],
    'EMERALD',
    textures
  );
  const auditAlertTex = createArchiveTelemetryScreenTexture(
    'WINSEC EID 1102 · LOG CLEARED',
    [
      { text: 'wevtutil.exe cl Security CAUGHT', color: '#e9d5ff' },
      { text: 'TAMPER WITNESS PRESERVED', color: '#fde68a' },
    ],
    'VIOLET',
    textures
  );
  const auditScreenMat = new THREE.MeshStandardMaterial({ map: auditNormalTex, roughness: 0.3 });
  const auditScreen = new THREE.Mesh(new THREE.PlaneGeometry(2.44, 1.02), auditScreenMat);
  auditScreen.position.z = 0.34;
  auditGroup.add(auditScreen);

  const auditBeaconMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.42,
    roughness: 0.22,
  });
  const auditBeacon = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.34, 16), auditBeaconMat);
  auditBeacon.position.set(0, 0.78, 0.1);
  auditGroup.add(auditBeacon);
  root.add(auditGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.0, 3.65, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(2.85, 3.05, 0.7);
  root.add(secondaryAnchor);

  let showingRansomWall = false;
  let showingAuditAlert = false;

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 5.6, 17.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.3, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.2, 0.15),
    update: (timeSec, _p, _d, cutawayMode: StandardCutawayMode = 'AUTO') => {
      const norm =
        (((timeSec % LOCKBIT_TIMELINE_DURATION_SEC) + LOCKBIT_TIMELINE_DURATION_SEC) %
          LOCKBIT_TIMELINE_DURATION_SEC) /
        LOCKBIT_TIMELINE_DURATION_SEC;
      const f = evaluateLockbitChoreography(norm, cutawayMode);

      // Act 2: PsExec capsule slides into socket & throws SYSTEM master breaker
      dispatchCapsule.position.x = -2.3 + f.capsuleProgress * 1.65;
      breakerPivot.rotation.x = f.breakerDown * 2.05;
      if (f.breakerDown > 0.5) {
        hatchLampMat.color.setHex(0xf59e0b);
        hatchLampMat.emissive.setHex(0xd97706);
        hatchLampMat.emissiveIntensity = 0.85;
      } else {
        hatchLampMat.color.setHex(0x10b981);
        hatchLampMat.emissive.setHex(0x059669);
        hatchLampMat.emissiveIntensity = 0.38;
      }

      // Act 3: 4 silver microfilm reels drop into twin-roller shredder & green lever snaps off
      for (let i = 0; i < 4; i++) {
        const p = f.reelShredProgress[i];
        const reel = reels[i];
        const [sx, sy] = reelStartPos[i];
        if (p < 0.01) {
          reel.visible = true;
          reel.position.set(sx, sy, 0.36);
          reel.scale.setScalar(1);
          reel.rotation.z = timeSec * (1.1 + i * 0.18);
        } else if (p < 0.98) {
          reel.visible = true;
          const arcX = sx + (1.12 - sx) * easeOutCubic(p);
          const arcY = sy + Math.sin(p * Math.PI) * 0.72 - p * (sy - 1.82);
          reel.position.set(arcX, arcY, 0.36 - p * 0.25);
          reel.scale.setScalar(Math.max(0.14, 1 - Math.max(0, (p - 0.56) / 0.44)));
          reel.rotation.z = timeSec * 7.5;
        } else {
          reel.visible = false;
        }
      }

      const shredAngle = timeSec * (1.8 + f.shredderSpin * 6.5);
      shredderRollers[0].rotation.x = shredAngle;
      shredderRollers[1].rotation.x = -shredAngle;
      const hs = Math.max(0.01, f.ribbonHeapLevel);
      ribbonHeap.scale.set(hs, hs, hs);
      shredderHoodMat.opacity = 0.38 - f.cutawayOpen * 0.26;

      const snapped = f.recoveryLeverSnapped > 0.55;
      recoveryIntact.visible = !snapped;
      recoveryIntact.rotation.z = -f.recoveryLeverSnapped * 1.1;
      recoveryBroken.visible = snapped;
      if (f.ribbonHeapLevel > 0.25) {
        backupLampMat.color.setHex(0xdc2626);
        backupLampMat.emissive.setHex(0xb91c1c);
        backupLampMat.emissiveIntensity = 0.82;
      } else {
        backupLampMat.color.setHex(0x10b981);
        backupLampMat.emissive.setHex(0x059669);
        backupLampMat.emissiveIntensity = 0.38;
      }

      // Act 4: 4 parallel IOCP stamping arms scorch ONLY top 18% header band + slam padlocks
      for (let i = 0; i < 4; i++) {
        gantryArms[i].position.y = 3.55 - f.gantryArmPlunge[i] * 1.12;
        TEMP_COLOR.copy(CLEAN_HEADER_COLOR).lerp(LOCKED_HEADER_COLOR, f.ledgerHeaderLocked[i]);
        ledgerHeaderMats[i].color.copy(TEMP_COLOR);
        ledgerHeaderMats[i].emissive.setHex(f.ledgerHeaderLocked[i] > 0.4 ? 0x991b1b : 0x000000);
        ledgerHeaderMats[i].emissiveIntensity = f.ledgerHeaderLocked[i] * 0.45;
        glassDoorMats[i].opacity = 0.28 - f.cutawayOpen * 0.18;

        const ps = Math.max(0.01, easeOutCubic(f.padlockShut[i]));
        padlocks[i].scale.setScalar(0.78 * ps);
        padlocks[i].position.y = 1.85 - easeOutCubic(f.padlockShut[i]) * 0.55;
      }

      // Act 5: Extortion placard bolted + crimson wallpaper flip + violet EID 1102 beacon
      const rs = Math.max(0.01, easeOutCubic(f.ransomPlacardBolted));
      placardGroup.scale.setScalar(rs);
      placardGroup.position.z = 0.85 - easeOutCubic(f.ransomPlacardBolted) * 0.68;
      pressArm.rotation.y = -f.ransomPlacardBolted * 0.68;

      const wantRansom = f.wallpaperCrimson > 0.45;
      if (wantRansom !== showingRansomWall) {
        showingRansomWall = wantRansom;
        monitorMat.map = wantRansom ? monRansomTex : monNormalTex;
        monitorMat.needsUpdate = true;
      }

      if (f.auditWipeAlarmActive !== showingAuditAlert) {
        showingAuditAlert = f.auditWipeAlarmActive;
        auditScreenMat.map = f.auditWipeAlarmActive ? auditAlertTex : auditNormalTex;
        auditScreenMat.needsUpdate = true;
      }
      if (f.auditWipeAlarmActive) {
        auditBeaconMat.color.setHex(0xa855f7);
        auditBeaconMat.emissive.setHex(0x9333ea);
        auditBeaconMat.emissiveIntensity = 0.9 + 0.25 * Math.sin(timeSec * 8);
      } else if (f.auditBeaconLevel > 0.3) {
        auditBeaconMat.color.setHex(0xf59e0b);
        auditBeaconMat.emissive.setHex(0xd97706);
        auditBeaconMat.emissiveIntensity = 0.6;
      } else {
        auditBeaconMat.color.setHex(0x10b981);
        auditBeaconMat.emissive.setHex(0x059669);
        auditBeaconMat.emissiveIntensity = 0.38;
      }

      return {
        glitchIntensity: f.shredderSpin * 0.22 + (f.auditWipeAlarmActive ? 0.28 : 0),
        magicDustIntensity: Math.max(...f.gantryArmPlunge) * 0.35,
        stasisIntensity: 0,
        brakeReleaseBoost: f.breakerDown * 0.25,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
