import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateGrimStep2State,
  GRIM_STEP_DURATION_SEC,
  type GrimCutawayMode,
} from '../choreography';
import {
  buildCrackedHelpPrismTower,
  buildDirectionalBeamRig,
  buildGildedLedgerFolder,
  buildManagementSwitchboardDesk,
  buildSwitchboardHallEnvironment,
  createContactShadow,
  createEncodedRibbonTexture,
  createSwitchboardPbrPalette,
  createSwitchboardPlaque,
  createSwitchboardTelemetryScreen,
  disposeStepScene,
} from './pbr-switchboard-assets';

export function buildGrimStep2Scene(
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
      'STEP #2 · APDS.DLL HELP-GLASS PRISM & LOCAL ZONE SCRIPT CHUTE',
      'res://apds.dll/redirect.html#target=javascript:... -> mshtml + jscript.dll',
      '#f43f5e'
    )
  );

  // LEFT: Management Switchboard Emitter Desk (MSHTML frame) with opened Gilded Ledger
  const desk = buildManagementSwitchboardDesk(
    palette,
    textures,
    'MSHTML FRAME',
    'res://apds.dll/redirect.html'
  );
  desk.group.position.set(-4.05, 0, 0.4);
  desk.group.rotation.y = 0.22;
  root.add(desk.group);

  const openLedger = buildGildedLedgerFolder(palette, textures);
  openLedger.group.position.set(-3.92, 1.45, 0.56);
  openLedger.group.rotation.y = 0.22;
  openLedger.coverPivot.rotation.z = 2.08;
  openLedger.indexCard.position.y = 0.26;
  root.add(openLedger.group);

  // CENTER: Cracked Triangular Help-Glass Prism Tower (apds.dll XSS)
  const prism = buildCrackedHelpPrismTower(palette, textures);
  prism.group.position.set(0.05, 0, 0.35);
  prism.group.scale.setScalar(1.16);
  root.add(prism.group);

  // Incoming Directional Amber Index Beam (Opened Desk Ledger -> Cracked Prism Core)
  const inBeam = buildDirectionalBeamRig(
    new THREE.Vector3(-3.45, 1.88, 0.52),
    new THREE.Vector3(-0.28, 2.64, 0.35),
    0xfbbf24,
    0.055,
    3
  );
  root.add(inBeam.group);

  // Deflected Directional Crimson XSS Ray (Cracked Prism -> Hidden Brass Script Chute & Reel)
  const outBeam = buildDirectionalBeamRig(
    new THREE.Vector3(0.42, 2.52, 0.35),
    new THREE.Vector3(3.15, 2.15, 0.44),
    0xf43f5e,
    0.06,
    4
  );
  root.add(outBeam.group);

  // RIGHT: Composite Brass Script Chute & Dual-Flange Tape Reel Receiver (jscript.dll + vbscript.dll)
  const receiver = new THREE.Group();
  receiver.position.set(4.05, 0, 0.45);
  receiver.add(createContactShadow(1.42, 1.1, textures, 0.46));

  const recFoot = new THREE.Mesh(
    new THREE.BoxGeometry(2.34, 0.16, 1.48),
    palette.castIronMat
  );
  recFoot.position.y = 0.08;
  receiver.add(recFoot);

  const recBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.16, 1.38, 1.36),
    palette.slateChassisMat
  );
  recBase.position.y = 0.85;
  recBase.castShadow = true;
  recBase.receiveShadow = true;
  receiver.add(recBase);

  const recDeck = new THREE.Mesh(
    new THREE.BoxGeometry(2.24, 0.08, 1.42),
    palette.polishedBrassMat
  );
  recDeck.position.y = 1.56;
  receiver.add(recDeck);

  // Twin vertical brass stanchions holding the horizontal-axle script reel
  for (const rz of [-0.34, 0.34]) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.92, 0.1),
      palette.agedBronzeMat
    );
    post.position.set(0, 2.02, rz);
    receiver.add(post);
  }

  // Properly oriented Reel Assembly spinning smoothly around Z-axis (no coin wobble!)
  const scriptReelPivot = new THREE.Group();
  scriptReelPivot.position.set(0, 2.26, 0);

  const scriptRibbonMat = palette.crimsonCoreMat.clone();
  const reelDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.44, 0.44, 0.42, 24),
    scriptRibbonMat
  );
  reelDrum.rotation.x = Math.PI / 2;
  scriptReelPivot.add(reelDrum);

  // Front & back brass cheek flanges + 4 visible spokes so rotation reads crisply
  for (const fz of [-0.22, 0.22]) {
    const flange = new THREE.Mesh(
      new THREE.TorusGeometry(0.58, 0.042, 10, 28),
      palette.polishedBrassMat
    );
    flange.position.z = fz;
    scriptReelPivot.add(flange);

    for (let s = 0; s < 4; s++) {
      const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(1.12, 0.06, 0.03),
        palette.agedBronzeMat
      );
      spoke.position.z = fz;
      spoke.rotation.z = (s * Math.PI) / 4;
      scriptReelPivot.add(spoke);
    }
  }
  const axle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.78, 14),
    palette.brushedSteelMat
  );
  axle.rotation.x = Math.PI / 2;
  scriptReelPivot.add(axle);
  receiver.add(scriptReelPivot);

  // Angled brass intake script chute feeding into the reel
  const scriptTex = createEncodedRibbonTexture(textures, '#f43f5e', '#3b0d1b', [
    'javascript:eval(atob(...))',
    'jscript.dll + vbscript.dll',
    'LOCAL ZONE (NO wscript.exe)',
  ]);
  const tapeMat = new THREE.MeshStandardMaterial({
    map: scriptTex,
    color: 0xffffff,
    emissive: 0x9f1239,
    emissiveIntensity: 0.45,
    roughness: 0.35,
  });
  const intakeTape = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 0.04, 0.34),
    tapeMat
  );
  intakeTape.position.set(-0.78, 1.98, 0);
  intakeTape.rotation.z = 0.22;
  receiver.add(intakeTape);

  // Sealed bulkhead indicator badge proving zero outside child binary spawned
  const noChildPlaque = createSwitchboardPlaque(
    'IN-PROCESS ONLY',
    'NO wscript.exe / powershell',
    '#10b981',
    textures,
    1.86,
    0.34
  );
  noChildPlaque.position.set(0, 1.24, 0.72);
  receiver.add(noChildPlaque);

  const recPlaque = createSwitchboardPlaque(
    'BRASS SCRIPT CHUTE',
    'jscript.dll + vbscript.dll',
    '#f43f5e',
    textures,
    2.02,
    0.46
  );
  recPlaque.position.set(0, 0.66, 0.72);
  receiver.add(recPlaque);
  root.add(receiver);

  // Rear Telemetry Monitor
  const screen = createSwitchboardTelemetryScreen(
    'SYSMON EID 7 · APDS + JSCRIPT LOAD',
    [
      'PROCESS: mmc.exe (PID 6148)',
      'LOADED:  apds.dll + mshtml.dll',
      'LOADED:  jscript.dll + vbscript.dll',
      'ZONE:    Local Computer (NO wscript.exe)',
    ],
    '#f43f5e',
    textures,
    4.15,
    1.82
  );
  screen.position.set(1.65, 4.42, -6.42);
  root.add(screen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.05, 3.05, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.05, 2.75, 0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.85, 15.4),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.1, 0.35),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.05, 2.35, 0.35),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % GRIM_STEP_DURATION_SEC) + GRIM_STEP_DURATION_SEC) %
          GRIM_STEP_DURATION_SEC) /
        GRIM_STEP_DURATION_SEC;
      const mode: GrimCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateGrimStep2State(tNorm, mode);

      desk.cutawayDoor.rotation.y = -st.cutawayOpen * 1.32;
      openLedger.cardMat.emissiveIntensity = 0.55 + st.beamFireProgress * 0.95;

      // Phase 1: Amber beam travels forward from opened desk ledger into cracked prism
      inBeam.setProgress(st.beamFireProgress, timeSec);

      // Phase 2: Cracked prism fractures flare crimson & deflect ray down brass chute
      prism.prismGroup.rotation.y =
        timeSec * (0.65 + st.prismDeflectProgress * 2.4);
      prism.ringMat.emissiveIntensity = 0.35 + st.prismDeflectProgress * 1.1;
      prism.crackMat.emissiveIntensity = 0.35 + st.prismDeflectProgress * 2.0;
      prism.chuteGlowMat.emissiveIntensity = 0.4 + st.chuteRibbonProgress * 1.1;
      prism.chutePulses.forEach((slug, idx) => {
        const p = ((timeSec * 1.1 + idx / 3) % 1 + 1) % 1;
        slug.position.x = -0.48 + p * 0.96;
        slug.visible = st.prismDeflectProgress > 0.25;
      });

      outBeam.setProgress(st.prismDeflectProgress, timeSec);

      // Phase 3: Brass script reel spins cleanly on its Z axle & tape scrolls continuously
      scriptReelPivot.rotation.z =
        -timeSec * (1.2 + st.chuteRibbonProgress * 4.6);
      scriptRibbonMat.emissiveIntensity = 0.35 + st.chuteRibbonProgress * 1.05;
      scriptTex.offset.x = -(timeSec * (0.4 + st.chuteRibbonProgress * 1.4)) % 1;
      tapeMat.emissiveIntensity = 0.25 + st.chuteRibbonProgress * 0.85;

      return {
        glitchIntensity: st.prismDeflectProgress * 0.36,
        magicDustIntensity: 0.2 + st.chuteRibbonProgress * 0.32,
        stasisIntensity: st.beamFireProgress * 0.24,
        brakeReleaseBoost: st.chuteRibbonProgress * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
