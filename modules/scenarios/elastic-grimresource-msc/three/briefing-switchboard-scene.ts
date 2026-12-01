import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateGrimBriefingState,
  type GrimCutawayMode,
} from '../choreography';
import {
  buildClockworkFoldingPress,
  buildCourierSurrogateBooth,
  buildCrackedHelpPrismTower,
  buildGildedLedgerFolder,
  buildManagementSwitchboardDesk,
  buildSwitchboardHallEnvironment,
  buildWatchtowerLensRig,
  createSwitchboardPbrPalette,
  createSwitchboardTelemetryScreen,
  disposeStepScene,
} from './pbr-switchboard-assets';

export function buildGrimBriefingPbrScene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createSwitchboardPbrPalette(textures, isSoftwareGl);

  root.add(
    buildSwitchboardHallEnvironment(
      palette,
      textures,
      26.4,
      14.8,
      'MANAGEMENT SWITCHBOARD HALL · 5-ACT AUDIT FILM',
      '.MSC LEDGER -> APDS.DLL PRISM -> DOTNETTOJSCRIPT PRESS -> DLLHOST.EXE',
      '#f59e0b'
    )
  );

  // FAR-LEFT: Official Management Switchboard Desk (mmc.exe) + Gilded Ledger (.msc)
  const desk = buildManagementSwitchboardDesk(palette, textures);
  desk.group.position.set(-5.85, 0, 0.95);
  desk.group.rotation.y = 0.22;
  root.add(desk.group);

  const ledger = buildGildedLedgerFolder(palette);
  ledger.group.position.set(-5.7, 1.46, 1.15);
  ledger.group.rotation.y = 0.22;
  root.add(ledger.group);

  // CENTER-LEFT: Cracked Help-Glass Prism Tower (apds.dll XSS)
  const prism = buildCrackedHelpPrismTower(palette, textures);
  prism.group.position.set(-2.35, 0, 0.25);
  root.add(prism.group);

  // Amber light beam from Ledger to Prism
  const amberBeamMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.78,
  });
  const beamToPrism = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 3.55, 10),
    amberBeamMat
  );
  beamToPrism.rotation.z = Math.PI / 2 - 0.16;
  beamToPrism.position.set(-4.05, 1.98, 0.65);
  root.add(beamToPrism);

  // CENTER: Clockwork Folding Press (DotNetToJScript -> Airborne CLR Engine)
  const press = buildClockworkFoldingPress(palette, textures);
  press.group.position.set(0.85, 0, 0.28);
  root.add(press.group);

  // Crimson deflected beam from Prism into Clockwork Press
  const crimsonBeamMat = new THREE.MeshBasicMaterial({
    color: 0xf43f5e,
    transparent: true,
    opacity: 0.8,
  });
  const beamToPress = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 3.1, 10),
    crimsonBeamMat
  );
  beamToPress.rotation.z = Math.PI / 2 + 0.12;
  beamToPress.position.set(-0.75, 2.02, 0.26);
  root.add(beamToPress);

  // RIGHT: Sealed Courier Booth (dllhost.exe + RwSection Twin Locker + Beacon)
  const booth = buildCourierSurrogateBooth(palette, textures);
  booth.group.position.set(4.45, 0, 0.45);
  booth.group.rotation.y = -0.18;
  root.add(booth.group);

  // Transfer conduit from Press into Courier Booth
  const injectConduitMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.72,
  });
  const injectConduit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 3.45, 12),
    injectConduitMat
  );
  injectConduit.rotation.z = Math.PI / 2 + 0.24;
  injectConduit.position.set(2.65, 2.48, 0.36);
  root.add(injectConduit);

  // FOREGROUND-RIGHT: Watchtower Lens Rig (Sysmon EID 7 + KQL + MSRC Patch)
  const watchtower = buildWatchtowerLensRig(palette, textures);
  watchtower.group.position.set(6.75, 0, 2.55);
  watchtower.group.rotation.y = -0.82;
  root.add(watchtower.group);

  const scanBeamMat = new THREE.MeshBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.52,
  });
  const scanBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.26, 7.6, 12),
    scanBeamMat
  );
  scanBeam.rotation.z = Math.PI / 2 + 0.08;
  scanBeam.position.set(3.2, 2.38, 1.45);
  scanBeam.visible = false;
  root.add(scanBeam);

  // Rear Telemetry Wall Monitor
  const telemetryWall = createSwitchboardTelemetryScreen(
    'SYSMON EID 7 / ETW 152 · LIVE AUDIT',
    [
      'HOST: mmc.exe (PID 6148) <- sccm-update.msc',
      'XSS:  apds.dll/redirect.html -> jscript.dll',
      'CLR:  BinaryFormatter -> PASTELOADER (RAM)',
      'INJ:  RwSection -> dllhost.exe (PID 7320)',
    ],
    '#f43f5e',
    textures,
    3.95,
    1.8
  );
  telemetryWall.position.set(1.65, 4.38, -7.02);
  root.add(telemetryWall);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.35, 2.65, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.45, 2.95, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.45, 5.25, 16.0),
    defaultCameraTarget: new THREE.Vector3(0.35, 2.15, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.5, 2.3, 0.3),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const mode: GrimCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateGrimBriefingState(timeSec, mode);

      // Act 1: Ledger opens on desk & index card glows
      ledger.coverPivot.rotation.z = st.folderOpenProgress * 1.95;
      ledger.cardMat.emissiveIntensity = 0.25 + st.folderOpenProgress * 0.95;
      desk.cutawayDoor.rotation.y = -st.cutawayOpen * 1.3;

      // Act 2: Amber beam strikes prism -> crimson beam deflects into press
      beamToPrism.visible = st.prismBeamProgress > 0.05;
      amberBeamMat.opacity = 0.35 + st.prismBeamProgress * 0.55;
      prism.prismMesh.rotation.y = timeSec * (0.6 + st.prismBeamProgress * 2.2);
      prism.ringMat.emissiveIntensity = 0.35 + st.prismBeamProgress * 0.95;
      beamToPress.visible = st.prismBeamProgress > 0.45;
      crimsonBeamMat.opacity = 0.3 + st.prismBeamProgress * 0.62;

      // Act 3: Clockwork rollers spin and airborne crimson CLR engine assembles
      const spin = 1.2 + st.pressAssembleProgress * 5.0;
      press.rollerTop.rotation.x = timeSec * spin;
      press.rollerBottom.rotation.x = -timeSec * spin;
      const coreScale = 0.22 + st.pressAssembleProgress * 0.92;
      press.airborneCore.scale.setScalar(coreScale);
      press.airborneCore.rotation.y = timeSec * 1.65;
      press.airborneCore.position.y = 2.95 + Math.sin(timeSec * 2.6) * 0.14;
      press.coreMat.emissiveIntensity = 0.4 + st.pressAssembleProgress * 0.95;

      // Act 4: Courier Booth cutaway opens, twin locker glows crimson, beacon activates
      booth.doorPivot.rotation.y = -st.cutawayOpen * 1.38;
      injectConduit.visible = st.boothInjectProgress > 0.08;
      injectConduitMat.opacity = 0.25 + st.boothInjectProgress * 0.65;
      const injected = st.boothInjectProgress > 0.52;
      booth.lockerMat.color.setHex(injected ? 0xf43f5e : 0x38bdf8);
      booth.lockerMat.emissive.setHex(injected ? 0xe11d48 : 0x0284c7);
      booth.lockerMat.emissiveIntensity = 0.45 + st.boothInjectProgress * 0.85;
      booth.antennaLampMat.color.setHex(injected ? 0xf43f5e : 0x10b981);
      booth.antennaLampMat.emissive.setHex(injected ? 0xe11d48 : 0x059669);
      booth.antennaLampMat.emissiveIntensity = injected
        ? 0.75 + Math.sin(timeSec * 10) * 0.45
        : 0.4;

      // Act 5: Watchtower lens locks onto the switchboard prism + press triad
      watchtower.turretHead.rotation.y = Math.sin(timeSec * 1.4) * 0.22 * (1 - st.watchtowerLock);
      scanBeam.visible = st.watchtowerLock > 0.04;
      scanBeamMat.opacity = 0.2 + st.watchtowerLock * 0.55;
      desk.indicatorMat.color.setHex(st.watchtowerLock > 0.5 ? 0xf59e0b : injected ? 0xf43f5e : 0x10b981);

      return {
        glitchIntensity: injected ? 0.34 : 0.08,
        magicDustIntensity: 0.22 + st.pressAssembleProgress * 0.35,
        stasisIntensity: st.prismBeamProgress * 0.28,
        brakeReleaseBoost: st.watchtowerLock * 0.42,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
