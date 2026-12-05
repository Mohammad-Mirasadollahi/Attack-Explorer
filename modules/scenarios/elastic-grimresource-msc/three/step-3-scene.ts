import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateGrimStep3State,
  GRIM_STEP_DURATION_SEC,
  type GrimCutawayMode,
} from '../choreography';
import {
  buildClockworkFoldingPress,
  buildSwitchboardHallEnvironment,
  createContactShadow,
  createEncodedRibbonTexture,
  createSwitchboardPbrPalette,
  createSwitchboardPlaque,
  createSwitchboardTelemetryScreen,
  disposeStepScene,
} from './pbr-switchboard-assets';

export function buildGrimStep3Scene(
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
      'STEP #3 · DOTNETTOJSCRIPT FOLDING PRESS & ZERO-DISK CLR ENGINE',
      'BinaryFormatter.Deserialize_2 -> clr.dll + PASTELOADER IN RAM (ETW EID 152)',
      '#a855f7'
    )
  );

  // LEFT: Encoded Paper Strip Spool Pedestal (Base64 MemoryStream) with true Z-axle spoked spool
  const spoolGroup = new THREE.Group();
  spoolGroup.position.set(-4.05, 0, 0.45);
  spoolGroup.add(createContactShadow(1.38, 1.05, textures, 0.44));

  const spoolFoot = new THREE.Mesh(
    new THREE.BoxGeometry(2.24, 0.16, 1.48),
    palette.castIronMat
  );
  spoolFoot.position.y = 0.08;
  spoolGroup.add(spoolFoot);

  const spoolPed = new THREE.Mesh(
    new THREE.BoxGeometry(2.08, 1.24, 1.36),
    palette.slateChassisMat
  );
  spoolPed.position.y = 0.78;
  spoolPed.castShadow = true;
  spoolPed.receiveShadow = true;
  spoolGroup.add(spoolPed);

  const spoolDeck = new THREE.Mesh(
    new THREE.BoxGeometry(2.14, 0.08, 1.42),
    palette.polishedBrassMat
  );
  spoolDeck.position.y = 1.44;
  spoolGroup.add(spoolDeck);

  // Twin brass fork brackets holding the spinning paper spool
  for (const fz of [-0.34, 0.34]) {
    const fork = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.86, 0.08),
      palette.agedBronzeMat
    );
    fork.position.set(0, 1.88, fz);
    spoolGroup.add(fork);
  }

  const paperSpoolPivot = new THREE.Group();
  paperSpoolPivot.position.set(0, 2.08, 0);

  const paperRoll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.46, 0.48, 24),
    palette.parchmentCardMat
  );
  paperRoll.rotation.x = Math.PI / 2;
  paperSpoolPivot.add(paperRoll);

  for (const fz of [-0.26, 0.26]) {
    const flange = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.038, 10, 28),
      palette.polishedBrassMat
    );
    flange.position.z = fz;
    paperSpoolPivot.add(flange);

    for (let s = 0; s < 4; s++) {
      const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(1.08, 0.055, 0.025),
        palette.agedBronzeMat
      );
      spoke.position.z = fz;
      spoke.rotation.z = (s * Math.PI) / 4;
      paperSpoolPivot.add(spoke);
    }
  }
  const spoolAxle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.8, 14),
    palette.brushedSteelMat
  );
  spoolAxle.rotation.x = Math.PI / 2;
  paperSpoolPivot.add(spoolAxle);
  spoolGroup.add(paperSpoolPivot);

  const spoolPlaque = createSwitchboardPlaque(
    'ENCODED STRIP SPOOL',
    'Base64 MemoryStream Gadget',
    '#f59e0b',
    textures,
    1.95,
    0.46
  );
  spoolPlaque.position.set(0, 0.72, 0.72);
  spoolGroup.add(spoolPlaque);
  root.add(spoolGroup);

  // Continuous scrolling Base64 parchment ribbon anchored at spool exit -> feeding into press roller nip
  const ribbonTex = createEncodedRibbonTexture(textures);
  ribbonTex.repeat.set(2.4, 1);
  const ribbonMat = new THREE.MeshStandardMaterial({
    map: ribbonTex,
    color: 0xffffff,
    emissive: 0xd97706,
    emissiveIntensity: 0.36,
    roughness: 0.42,
  });
  const ribbonPivot = new THREE.Group();
  ribbonPivot.position.set(-3.65, 2.02, 0.45);
  const ribbonGeo = new THREE.BoxGeometry(3.12, 0.045, 0.5);
  ribbonGeo.translate(1.56, 0, 0); // anchored at left exit so scaling extends forward to press!
  const feedRibbon = new THREE.Mesh(ribbonGeo, ribbonMat);
  ribbonPivot.add(feedRibbon);
  root.add(ribbonPivot);

  // Brass guide roller supporting the incoming encoded ribbon
  const guideRoller = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 0.64, 16),
    palette.polishedBrassMat
  );
  guideRoller.rotation.x = Math.PI / 2;
  guideRoller.position.set(-2.1, 1.92, 0.45);
  root.add(guideRoller);

  // CENTER: Clockwork Folding Press + Airborne Crimson CLR Engine Core
  const press = buildClockworkFoldingPress(palette, textures);
  press.group.position.set(0.05, 0, 0.45);
  press.group.scale.setScalar(1.16);
  root.add(press.group);

  // Rising glowing telemetry thread from rollers up to the airborne crimson engine
  const riseEnergyMat = new THREE.MeshBasicMaterial({
    color: 0xf43f5e,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  });
  const riseColumn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.56, 1.25, 16, 1, true),
    riseEnergyMat
  );
  riseColumn.position.set(0.05, 2.86, 0.45);
  root.add(riseColumn);

  // RIGHT: Empty Glass-Domed Inspection Workbench proving Zero Disk Artifacts
  const cleanBench = new THREE.Group();
  cleanBench.position.set(4.05, 0, 0.45);
  cleanBench.add(createContactShadow(1.38, 1.05, textures, 0.42));

  const benchFoot = new THREE.Mesh(
    new THREE.BoxGeometry(2.22, 0.14, 1.46),
    palette.castIronMat
  );
  benchFoot.position.y = 0.07;
  cleanBench.add(benchFoot);

  const benchBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.08, 1.14, 1.36),
    palette.mahoganyWoodMat
  );
  benchBase.position.y = 0.71;
  benchBase.castShadow = true;
  benchBase.receiveShadow = true;
  cleanBench.add(benchBase);

  const benchTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.18, 0.1, 1.44),
    palette.darkWalnutMat
  );
  benchTop.position.y = 1.33;
  cleanBench.add(benchTop);

  // Brass platen ring + emerald zero-file verification disc on the empty workbench
  const platenRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.76, 0.048, 10, 28),
    palette.polishedBrassMat
  );
  platenRim.rotation.x = Math.PI / 2;
  platenRim.position.y = 1.41;
  cleanBench.add(platenRim);

  const emptyDiscMat = palette.emeraldLensMat.clone();
  const emptyDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 0.7, 0.04, 24),
    emptyDiscMat
  );
  emptyDisc.position.y = 1.4;
  cleanBench.add(emptyDisc);

  // Authentic bell-jar Glass Cloche Dome (cylinder + hemispherical dome + brass finial!)
  const clocheCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.72, 0.74, 0.88, 24, 1, true),
    palette.cabinetGlassMat
  );
  clocheCyl.position.y = 1.86;
  clocheCyl.renderOrder = 3;
  cleanBench.add(clocheCyl);

  const clocheCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.72, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    palette.cabinetGlassMat
  );
  clocheCap.position.y = 2.3;
  clocheCap.renderOrder = 3;
  cleanBench.add(clocheCap);

  const finial = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 14, 14),
    palette.polishedBrassMat
  );
  finial.position.y = 3.06;
  cleanBench.add(finial);

  const benchPlaque = createSwitchboardPlaque(
    'EMPTY GLASS BENCH',
    'ZERO .EXE ON DISK · ETW 152',
    '#10b981',
    textures,
    2.02,
    0.46
  );
  benchPlaque.position.set(0, 0.68, 0.72);
  cleanBench.add(benchPlaque);
  root.add(cleanBench);

  // Rear Telemetry Screen
  const screen = createSwitchboardTelemetryScreen(
    '.NET RUNTIME ETW EID 152 · IN-RAM CLR',
    [
      'HOST:   mmc.exe (PID 6148) + clr.dll',
      'GADGET: BinaryFormatter::Deserialize_2',
      'LOAD:   PasteLoader (Dynamic / 256 KB)',
      'DISK:   <EMPTY PATH — ZERO FILE WRITE>',
    ],
    '#a855f7',
    textures,
    4.15,
    1.82
  );
  screen.position.set(1.65, 4.42, -6.42);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.05, 3.05, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.05, 2.35, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.85, 15.6),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.15, 0.4),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.05, 2.8, 0.45),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % GRIM_STEP_DURATION_SEC) + GRIM_STEP_DURATION_SEC) %
          GRIM_STEP_DURATION_SEC) /
        GRIM_STEP_DURATION_SEC;
      const mode: GrimCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateGrimStep3State(tNorm, mode);

      // Phase 1: Spool unwinds cleanly around Z axle & sprocketed Base64 ribbon feeds straight into rollers
      paperSpoolPivot.rotation.z = -timeSec * st.rollerSpinRate * 0.55;
      guideRoller.rotation.z = -timeSec * st.rollerSpinRate * 1.1;
      feedRibbon.scale.x = 0.22 + st.stripFeedProgress * 0.78;
      ribbonTex.offset.x = -(timeSec * (0.35 + st.stripFeedProgress * 0.9)) % 1;
      ribbonMat.emissiveIntensity = 0.25 + st.stripFeedProgress * 0.75;

      // Phase 2: Press rollers + meshed brass cogwheels spin & airborne crimson engine assembles midair
      press.rollerTop.rotation.x = timeSec * st.rollerSpinRate;
      press.rollerBottom.rotation.x = -timeSec * st.rollerSpinRate;
      press.gearTop.rotation.x = timeSec * st.rollerSpinRate;
      press.gearBottom.rotation.x = -timeSec * st.rollerSpinRate;

      const coreScale = 0.24 + st.engineAssembleProgress * 0.92;
      press.airborneCore.scale.setScalar(coreScale);
      press.airborneCore.rotation.y = timeSec * 1.65;
      press.coreHaloA.rotation.z = timeSec * 1.9;
      press.coreHaloB.rotation.x = -timeSec * 1.4;
      press.airborneCore.position.y =
        3.15 + st.cutawayOpen * 0.28 + Math.sin(timeSec * 2.6) * 0.12;
      press.coreMat.emissiveIntensity = 0.42 + st.engineAssembleProgress * 1.15;
      press.coreSatellites.forEach((fin, idx) => {
        const a = (idx * Math.PI) / 2;
        const radius = 0.95 - st.engineAssembleProgress * 0.38;
        fin.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
      });
      riseEnergyMat.opacity = 0.1 + st.engineAssembleProgress * 0.34;

      // Phase 3: Empty glass-domed bench pulses steady emerald verifying zero disk write
      emptyDiscMat.emissiveIntensity =
        0.55 + Math.sin(timeSec * 2.4) * 0.2 + st.engineAssembleProgress * 0.35;

      return {
        glitchIntensity: st.engineAssembleProgress * 0.34,
        magicDustIntensity: 0.22 + st.engineAssembleProgress * 0.38,
        stasisIntensity: st.stripFeedProgress * 0.22,
        brakeReleaseBoost: st.engineAssembleProgress * 0.28,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
