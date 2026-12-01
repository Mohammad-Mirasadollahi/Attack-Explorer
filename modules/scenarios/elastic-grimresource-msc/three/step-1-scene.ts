import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateGrimStep1State,
  GRIM_STEP_DURATION_SEC,
  type GrimCutawayMode,
} from '../choreography';
import {
  buildGildedLedgerFolder,
  buildManagementSwitchboardDesk,
  buildSwitchboardHallEnvironment,
  createContactShadow,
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

  // LEFT: Mailroom Delivery Tray with Gilded .msc Ledger
  const tray = new THREE.Group();
  tray.position.set(-3.9, 0, 0.55);
  tray.add(createContactShadow(1.3, 1.0, textures, 0.42));

  const trayPedestal = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.18, 1.35),
    palette.slateChassisMat
  );
  trayPedestal.position.y = 0.59;
  tray.add(trayPedestal);

  const trayPlaque = createSwitchboardPlaque(
    'MAILROOM INBOX',
    'Downloads\\sccm-update.msc',
    '#f59e0b',
    textures,
    1.95,
    0.46
  );
  trayPlaque.position.set(0, 0.62, 0.72);
  tray.add(trayPlaque);
  root.add(tray);

  // Sliding Gilded Filing Folder (.msc)
  const ledger = buildGildedLedgerFolder(palette);
  ledger.group.position.set(-3.9, 1.24, 0.55);
  ledger.group.scale.setScalar(1.18);
  root.add(ledger.group);

  // CENTER-RIGHT: Official Brass Management Switchboard Desk (mmc.exe)
  const desk = buildManagementSwitchboardDesk(
    palette,
    textures,
    'SIGNED MMC.EXE DESK',
    'PID 6148 · TRUSTED CREST'
  );
  desk.group.position.set(1.65, 0, 0.35);
  root.add(desk.group);

  // Hovering glowing StringTable index ribbon emerging from opened folder
  const ribbonMat = palette.amberGlowMat.clone();
  const stringTableCard = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.46, 0.08),
    ribbonMat
  );
  stringTableCard.position.set(1.65, 2.85, 0.35);
  root.add(stringTableCard);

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
  primaryAnchor.position.set(1.65, 2.55, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(-3.9, 1.85, 0.55);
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

      // Phase 1: Gilded folder glides from mailroom tray onto switchboard desk
      ledger.group.position.x = -3.9 + st.folderSlideProgress * 5.55;
      ledger.group.position.y =
        1.24 +
        Math.sin(st.folderSlideProgress * Math.PI) * 0.72 +
        st.folderSlideProgress * 0.24;
      ledger.group.position.z = 0.55 - st.folderSlideProgress * 0.08;

      // Phase 2: Cover flips open exposing crafted StringTable index card
      ledger.coverPivot.rotation.z = st.coverFlipProgress * 2.05;
      ledger.cardMat.emissiveIntensity = 0.28 + st.indexCardGlow * 1.05;

      // Phase 3: StringTable card rises & glows amber while desk cutaway reveals internal bus
      stringTableCard.visible = st.indexCardGlow > 0.06;
      stringTableCard.position.y = 2.05 + st.indexCardGlow * 0.92 + Math.sin(timeSec * 3.1) * 0.06;
      stringTableCard.rotation.y = Math.sin(timeSec * 1.4) * 0.22;
      ribbonMat.emissiveIntensity = 0.35 + st.indexCardGlow * 0.95;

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
