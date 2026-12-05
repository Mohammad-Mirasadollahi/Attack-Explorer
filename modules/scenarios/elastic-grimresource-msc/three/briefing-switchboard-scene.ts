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
  buildDirectionalBeamRig,
  buildGildedLedgerFolder,
  buildManagementSwitchboardDesk,
  buildSwitchboardHallEnvironment,
  buildWatchtowerLensRig,
  createSwitchboardPbrPalette,
  createSwitchboardTelemetryScreen,
  disposeStepScene,
} from './pbr-switchboard-assets';

const _aimTarget = new THREE.Vector3();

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

  const ledger = buildGildedLedgerFolder(palette, textures);
  ledger.group.position.set(-5.78, 1.45, 1.1);
  ledger.group.rotation.y = 0.22;
  root.add(ledger.group);

  // CENTER-LEFT: Cracked Help-Glass Prism Tower (apds.dll XSS)
  const prism = buildCrackedHelpPrismTower(palette, textures);
  prism.group.position.set(-2.35, 0, 0.25);
  root.add(prism.group);

  // Directional Amber Beam (Raised Ledger Index Card -> Cracked Prism Core)
  const beamToPrism = buildDirectionalBeamRig(
    new THREE.Vector3(-5.55, 1.78, 1.02),
    new THREE.Vector3(-2.55, 2.28, 0.28),
    0xfbbf24,
    0.045,
    3
  );
  root.add(beamToPrism.group);

  // CENTER: Clockwork Folding Press (DotNetToJScript -> Airborne CLR Engine)
  const press = buildClockworkFoldingPress(palette, textures);
  press.group.position.set(0.85, 0, 0.28);
  root.add(press.group);

  // Directional Refracted Crimson Beam (Cracked Prism -> Clockwork Press Rollers)
  const beamToPress = buildDirectionalBeamRig(
    new THREE.Vector3(-2.1, 2.18, 0.26),
    new THREE.Vector3(-0.08, 1.82, 0.28),
    0xf43f5e,
    0.05,
    3
  );
  root.add(beamToPress.group);

  // RIGHT: Sealed Courier Booth (dllhost.exe + RwSection Twin Locker + Beacon)
  const booth = buildCourierSurrogateBooth(palette, textures);
  booth.group.position.set(4.45, 0, 0.45);
  booth.group.rotation.y = -0.18;
  root.add(booth.group);

  // Overhead Brass Transfer Gantry Rail linking Folding Press -> Courier Booth
  const railSpan = 3.55;
  for (const rz of [0.22, 0.5]) {
    const rail = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, railSpan, 12),
      palette.polishedBrassMat
    );
    rail.rotation.z = Math.PI / 2;
    rail.position.set(2.65, 2.95, rz);
    root.add(rail);
  }

  // Sliding Crimson Twin-Locker Shuttle Crate (RwSection view mapped into dllhost.exe)
  const shuttleGroup = new THREE.Group();
  const shuttleTrolley = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.14, 0.44),
    palette.agedBronzeMat
  );
  shuttleTrolley.position.y = 0.48;
  shuttleGroup.add(shuttleTrolley);

  const shuttleCrateMat = palette.crimsonCoreMat.clone();
  const shuttleCrate = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.58, 0.48),
    shuttleCrateMat
  );
  shuttleCrate.position.y = 0.08;
  shuttleGroup.add(shuttleCrate);

  const shuttleStrap = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.08, 0.52),
    palette.polishedBrassMat
  );
  shuttleStrap.position.y = 0.08;
  shuttleGroup.add(shuttleStrap);
  shuttleGroup.position.set(1.2, 2.48, 0.36);
  shuttleGroup.visible = false;
  root.add(shuttleGroup);

  // Directional Sky-Crimson Transfer Beam along the gantry
  const injectBeam = buildDirectionalBeamRig(
    new THREE.Vector3(1.15, 2.98, 0.36),
    new THREE.Vector3(3.55, 2.28, 0.44),
    0x38bdf8,
    0.04,
    3
  );
  root.add(injectBeam.group);

  // FOREGROUND-RIGHT: Brass Watchtower Optical Lens Rig (Sysmon EID 7/10 + KQL + MSRC Patch)
  const watchtower = buildWatchtowerLensRig(palette, textures, 6.8);
  watchtower.group.position.set(6.75, 0, 2.55);
  root.add(watchtower.group);

  // Rear Telemetry Wall Monitor
  const telemetryWall = createSwitchboardTelemetryScreen(
    'SYSMON EID 7 / ETW 152 · LIVE AUDIT',
    [
      'HOST: mmc.exe (PID 6148) <- sccm-update.msc',
      'XSS:  apds.dll/redirect.html -> jscript.dll',
      'CLR:  BinaryFormatter -> PASTELOADER (256 KB)',
      'INJ:  RwSection -> dllhost.exe (PID 7320)',
    ],
    '#f43f5e',
    textures,
    4.05,
    1.82
  );
  telemetryWall.position.set(1.65, 4.38, -7.02);
  root.add(telemetryWall);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-2.35, 2.85, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.45, 3.15, 0.45);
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

      // Act 1: Ledger opens smoothly on desk & rigged index card rises/glows
      ledger.coverPivot.rotation.z = st.folderOpenProgress * 2.05;
      ledger.indexCard.position.y = 0.128 + st.folderOpenProgress * 0.22;
      ledger.cardMat.emissiveIntensity = 0.28 + st.folderOpenProgress * 1.1;
      desk.cutawayDoor.rotation.y = -st.cutawayOpen * 1.32;
      desk.builtInPrismMat.emissiveIntensity = 0.3 + st.folderOpenProgress * 0.9;

      // Act 2: Amber beam strikes cracked prism -> fractures flare -> crimson beam refracts into press
      beamToPrism.setProgress(Math.min(1, st.prismBeamProgress * 1.6), timeSec);
      prism.prismGroup.rotation.y = timeSec * (0.55 + st.prismBeamProgress * 2.1);
      prism.ringMat.emissiveIntensity = 0.35 + st.prismBeamProgress * 1.05;
      prism.crackMat.emissiveIntensity = 0.35 + st.prismBeamProgress * 1.8;
      prism.chuteGlowMat.emissiveIntensity = 0.35 + st.prismBeamProgress * 1.1;
      prism.chutePulses.forEach((slug, idx) => {
        const p = ((timeSec * 0.85 + idx / 3) % 1 + 1) % 1;
        slug.position.x = -0.48 + p * 0.96;
        slug.visible = st.prismBeamProgress > 0.35;
      });
      beamToPress.setProgress(
        Math.max(0, (st.prismBeamProgress - 0.35) / 0.65),
        timeSec
      );

      // Act 3: Clockwork rollers & meshed gears spin; airborne crimson engine assembles midair
      const spin = 1.2 + st.pressAssembleProgress * 4.8;
      press.rollerTop.rotation.x = timeSec * spin;
      press.rollerBottom.rotation.x = -timeSec * spin;
      press.gearTop.rotation.x = timeSec * spin;
      press.gearBottom.rotation.x = -timeSec * spin;

      const coreScale = 0.22 + st.pressAssembleProgress * 0.88;
      press.airborneCore.scale.setScalar(coreScale);
      press.airborneCore.rotation.y = timeSec * 1.5;
      press.coreHaloA.rotation.z = timeSec * 1.8;
      press.coreHaloB.rotation.x = -timeSec * 1.4;
      press.airborneCore.position.y = 3.12 + Math.sin(timeSec * 2.5) * 0.14;
      press.coreMat.emissiveIntensity = 0.42 + st.pressAssembleProgress * 1.1;
      press.coreSatellites.forEach((fin, idx) => {
        const a = (idx * Math.PI) / 2;
        const radius = 0.92 - st.pressAssembleProgress * 0.36;
        fin.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
      });

      // Act 4: Crimson shuttle glides into Courier Booth -> twin locker ignites & radio waves pulse
      booth.doorPivot.rotation.y = -st.cutawayOpen * 1.38;
      injectBeam.setProgress(st.boothInjectProgress, timeSec);
      shuttleGroup.visible =
        st.boothInjectProgress > 0.04 && st.boothInjectProgress < 0.92;
      shuttleGroup.position.x = 1.15 + st.boothInjectProgress * 3.1;
      shuttleGroup.position.y = 2.48 - st.boothInjectProgress * 0.42;

      const injected = st.boothInjectProgress > 0.56;
      booth.lockerMat.color.setHex(injected ? 0xf43f5e : 0x38bdf8);
      booth.lockerMat.emissive.setHex(injected ? 0xe11d48 : 0x0284c7);
      booth.lockerMat.emissiveIntensity = 0.45 + st.boothInjectProgress * 0.95;
      booth.antennaLampMat.color.setHex(injected ? 0xf43f5e : 0x10b981);
      booth.antennaLampMat.emissive.setHex(injected ? 0xe11d48 : 0x059669);
      booth.antennaLampMat.emissiveIntensity = injected
        ? 0.85 + Math.sin(timeSec * 10) * 0.45
        : 0.4;

      booth.radioWaves.forEach((wave, idx) => {
        const mat = wave.material as THREE.MeshBasicMaterial;
        if (!injected) {
          mat.opacity = 0;
          return;
        }
        const phase = ((timeSec * 0.85 + idx / 3) % 1 + 1) % 1;
        wave.scale.setScalar(0.55 + phase * 3.2);
        wave.position.y = 4.82 + phase * 0.35;
        mat.opacity = (1 - phase) * 0.65;
      });

      // Act 5: Watchtower turret aims accurately from its lens onto the switchboard triad + booth
      const sweepX = THREE.MathUtils.lerp(
        4.45 + Math.sin(timeSec * 1.2) * 1.6,
        1.1,
        st.watchtowerLock
      );
      _aimTarget.set(sweepX, 2.25, 0.35);
      watchtower.turretHead.lookAt(_aimTarget);
      watchtower.beamCone.visible = st.watchtowerLock > 0.04;
      watchtower.beamMat.opacity = 0.14 + st.watchtowerLock * 0.3;
      watchtower.lensMat.emissiveIntensity = 0.45 + st.watchtowerLock * 1.15;

      desk.indicatorMat.color.setHex(
        st.watchtowerLock > 0.5 ? 0xf59e0b : injected ? 0xf43f5e : 0x10b981
      );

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
