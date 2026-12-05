import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateGrimStep1State,
  GRIM_STEP_DURATION_SEC,
  type GrimCutawayMode,
} from '../choreography';
import {
  buildDirectionalBeamRig,
  buildGildedLedgerFolder,
  buildManagementSwitchboardDesk,
  buildSwitchboardHallEnvironment,
  createContactShadow,
  createStringTableCardTexture,
  createSwitchboardPbrPalette,
  createSwitchboardPlaque,
  createSwitchboardTelemetryScreen,
  disposeStepScene,
} from './pbr-switchboard-assets';

export function buildGrimStep1Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createSwitchboardPbrPalette(textures, isSoftwareGl);

  root.add(
    buildSwitchboardHallEnvironment(
      palette,
      textures,
      23.6,
      13.6,
      'STEP #1 · WEAPONIZED .MSC LEDGER & SIGNED MMC.EXE LAUNCH',
      'sccm-update.msc -> System32\\mmc.exe (PID 6148) -> StringTable res://apds.dll',
      '#f59e0b'
    )
  );

  // LEFT: Mailroom Inbox Tray Pedestal (Downloads folder with Zone.Identifier = 3)
  const tray = new THREE.Group();
  tray.position.set(-3.9, 0, 0.55);
  tray.add(createContactShadow(1.38, 1.05, textures, 0.44));

  const trayFoot = new THREE.Mesh(
    new THREE.BoxGeometry(2.26, 0.14, 1.48),
    palette.castIronMat
  );
  trayFoot.position.y = 0.07;
  tray.add(trayFoot);

  const trayPedestal = new THREE.Mesh(
    new THREE.BoxGeometry(2.12, 1.08, 1.36),
    palette.mahoganyWoodMat
  );
  trayPedestal.position.y = 0.68;
  trayPedestal.castShadow = true;
  trayPedestal.receiveShadow = true;
  tray.add(trayPedestal);

  // Brass-rimmed Mailroom Inbox Basket atop pedestal
  const basketBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.76, 0.06, 1.18),
    palette.agedBronzeMat
  );
  basketBase.position.y = 1.25;
  tray.add(basketBase);

  for (const [bx, by, bz, bw, bh, bd] of [
    [0, 1.36, -0.56, 1.78, 0.22, 0.06],
    [-0.86, 1.36, 0, 0.06, 0.22, 1.18],
    [0.86, 1.36, 0, 0.06, 0.22, 1.18],
  ]) {
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(bw, bh, bd),
      palette.polishedBrassMat
    );
    wall.position.set(bx, by, bz);
    tray.add(wall);
  }

  // Stacked ordinary paper folders inside inbox tray
  for (let i = 0; i < 3; i++) {
    const doc = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.035, 0.92),
      palette.parchmentCardMat
    );
    doc.position.set(-0.04 + i * 0.03, 1.3 + i * 0.04, -0.02);
    doc.rotation.y = (i - 1) * 0.04;
    tray.add(doc);
  }

  // Zone.Identifier = 3 amber archival tag clipped to front lip
  const zoneTag = createSwitchboardPlaque(
    'ZONE.IDENTIFIER = 3',
    'Sysmon EID 15 · Downloads',
    '#f59e0b',
    textures,
    1.56,
    0.32
  );
  zoneTag.position.set(0, 1.48, 0.62);
  tray.add(zoneTag);

  const trayPlaque = createSwitchboardPlaque(
    'MAILROOM INBOX TRAY',
    'Downloads\\sccm-update.msc',
    '#f59e0b',
    textures,
    1.95,
    0.46
  );
  trayPlaque.position.set(0, 0.66, 0.72);
  tray.add(trayPlaque);
  root.add(tray);

  // Sliding Gilded Administrative Filing Ledger (.msc) resting flush in tray -> glides onto desk blotter
  const ledger = buildGildedLedgerFolder(palette, textures);
  ledger.group.position.set(-3.9, 1.42, 0.55);
  ledger.group.scale.setScalar(1.14);
  root.add(ledger.group);

  // Directional delivery arc guide beam (Mailroom -> Management Desk)
  const deliveryBeam = buildDirectionalBeamRig(
    new THREE.Vector3(-2.95, 1.62, 0.52),
    new THREE.Vector3(0.42, 1.62, 0.45),
    0xf59e0b,
    0.032,
    3
  );
  root.add(deliveryBeam.group);

  // CENTER-RIGHT: Official Brass Management Switchboard Desk (mmc.exe PID 6148)
  const desk = buildManagementSwitchboardDesk(
    palette,
    textures,
    'SIGNED MMC.EXE DESK',
    'PID 6148 · TRUSTED CREST'
  );
  desk.group.position.set(1.65, 0, 0.35);
  root.add(desk.group);

  // Hovering readable StringTable index card emerging from opened folder
  const cardTex = createStringTableCardTexture(textures);
  const ribbonMat = new THREE.MeshStandardMaterial({
    map: cardTex,
    color: 0xffffff,
    emissive: 0xd97706,
    emissiveIntensity: 0.45,
    roughness: 0.32,
    metalness: 0.1,
  });
  const stringTableCard = new THREE.Group();
  const cardFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.76, 0.92, 0.06),
    palette.polishedBrassMat
  );
  stringTableCard.add(cardFrame);
  const cardFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.68, 0.84),
    ribbonMat
  );
  cardFace.position.z = 0.035;
  stringTableCard.add(cardFace);
  stringTableCard.position.set(1.65, 2.75, 0.52);
  root.add(stringTableCard);

  // Preliminary amber targeting ray from rising StringTable card -> desk's built-in side glass prism
  const prismTargetBeam = buildDirectionalBeamRig(
    new THREE.Vector3(2.15, 2.55, 0.45),
    new THREE.Vector3(2.91, 1.72, 0.25),
    0xfbbf24,
    0.032,
    2
  );
  root.add(prismTargetBeam.group);

  // Rear Telemetry Monitor
  const screen = createSwitchboardTelemetryScreen(
    'SYSMON EID 1 & 15 · MMC LAUNCH',
    [
      'PARENT: explorer.exe (PID 4412)',
      'CHILD:  System32\\mmc.exe (PID 6148)',
      'ARG:    Downloads\\sccm-update.msc',
      'XML:    StringTable -> res://apds.dll',
    ],
    '#f59e0b',
    textures,
    4.1,
    1.82
  );
  screen.position.set(1.65, 4.42, -6.42);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(1.65, 2.75, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-3.9, 1.95, 0.55);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.1, 4.75, 15.2),
    defaultCameraTarget: new THREE.Vector3(-0.2, 2.0, 0.25),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.1, 0.3),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % GRIM_STEP_DURATION_SEC) + GRIM_STEP_DURATION_SEC) %
          GRIM_STEP_DURATION_SEC) /
        GRIM_STEP_DURATION_SEC;
      const mode: GrimCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateGrimStep1State(tNorm, mode);

      // Phase 1: Gilded folder glides cleanly from mailroom inbox onto desk blotter (flush at y=1.45)
      deliveryBeam.setProgress(st.folderSlideProgress, timeSec);
      ledger.group.position.x = -3.9 + st.folderSlideProgress * 5.55;
      ledger.group.position.y =
        1.42 +
        Math.sin(st.folderSlideProgress * Math.PI) * 0.68 +
        st.folderSlideProgress * 0.03;
      ledger.group.position.z = 0.55 - st.folderSlideProgress * 0.04;

      // Phase 2: Cover flips open exposing crafted StringTable index card
      ledger.coverPivot.rotation.z = st.coverFlipProgress * 2.15;
      ledger.indexCard.position.y = 0.128 + st.indexCardGlow * 0.14;
      ledger.cardMat.emissiveIntensity = 0.28 + st.indexCardGlow * 1.1;

      // Phase 3: Readable StringTable card rises & aims amber glimmer at desk's built-in glass prism
      stringTableCard.visible = st.indexCardGlow > 0.05;
      stringTableCard.position.y =
        2.08 + st.indexCardGlow * 0.72 + Math.sin(timeSec * 3.0) * 0.05;
      stringTableCard.rotation.y = Math.sin(timeSec * 1.2) * 0.14;
      ribbonMat.emissiveIntensity = 0.35 + st.indexCardGlow * 0.85;
      prismTargetBeam.setProgress(st.indexCardGlow, timeSec);
      desk.builtInPrismMat.emissiveIntensity = 0.25 + st.indexCardGlow * 1.35;

      desk.cutawayDoor.rotation.y = -st.cutawayOpen * 1.32;
      desk.indicatorMat.color.setHex(st.indexCardGlow > 0.5 ? 0xf59e0b : 0x10b981);

      return {
        glitchIntensity: st.indexCardGlow * 0.22,
        magicDustIntensity: 0.18 + st.coverFlipProgress * 0.28,
        stasisIntensity: 0.12,
        brakeReleaseBoost: st.folderSlideProgress * 0.25,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
