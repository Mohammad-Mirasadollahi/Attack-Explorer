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

  // LEFT: Encoded Paper Strip Spool Pedestal (Base64 MemoryStream)
  const spoolGroup = new THREE.Group();
  spoolGroup.position.set(-4.05, 0, 0.45);
  spoolGroup.add(createContactShadow(1.3, 1.0, textures, 0.42));

  const spoolPed = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 1.38, 1.35),
    palette.slateChassisMat
  );
  spoolPed.position.y = 0.69;
  spoolGroup.add(spoolPed);

  const paperSpool = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.56, 0.44, 24),
    palette.parchmentCardMat
  );
  paperSpool.rotation.x = Math.PI / 2;
  paperSpool.position.set(0, 1.98, 0);
  spoolGroup.add(paperSpool);

  const spoolPlaque = createSwitchboardPlaque(
    'ENCODED STRIP SPOOL',
    'Base64 MemoryStream Gadget',
    '#f59e0b',
    textures,
    1.95,
    0.46
  );
  spoolPlaque.position.set(0, 0.69, 0.72);
  spoolGroup.add(spoolPlaque);
  root.add(spoolGroup);

  // Animated parchment ribbon bridge feeding into press rollers
  const ribbonMat = palette.amberGlowMat.clone();
  const feedRibbon = new THREE.Mesh(
    new THREE.BoxGeometry(3.35, 0.08, 0.58),
    ribbonMat
  );
  feedRibbon.position.set(-2.05, 1.72, 0.45);
  root.add(feedRibbon);

  // CENTER: Clockwork Folding Press + Airborne Crimson CLR Engine Core
  const press = buildClockworkFoldingPress(palette, textures);
  press.group.position.set(0.05, 0, 0.45);
  press.group.scale.setScalar(1.16);
  root.add(press.group);

  // RIGHT: Empty Clean Workbench Table proving Zero Disk Artifacts
  const cleanBench = new THREE.Group();
  cleanBench.position.set(4.05, 0, 0.45);
  cleanBench.add(createContactShadow(1.3, 1.0, textures, 0.4));

  const benchBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.08, 1.24, 1.35),
    palette.mahoganyWoodMat
  );
  benchBase.position.y = 0.62;
  cleanBench.add(benchBase);

  const glassDome = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.74, 1.22, 22),
    palette.cabinetGlassMat
  );
  glassDome.position.set(0, 1.85, 0);
  cleanBench.add(glassDome);

  const benchPlaque = createSwitchboardPlaque(
    'CLEAN DISK BENCH',
    'ZERO .EXE DROPPED · ETW 152',
    '#10b981',
    textures,
    1.98,
    0.46
  );
  benchPlaque.position.set(0, 0.62, 0.72);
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
  primaryAnchor.position.set(0.05, 2.72, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.05, 2.05, 0.45);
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

      paperSpool.rotation.y = timeSec * st.rollerSpinRate * 0.7;
      feedRibbon.scale.x = 0.25 + st.stripFeedProgress * 0.75;
      ribbonMat.emissiveIntensity = 0.35 + st.stripFeedProgress * 0.85;

      press.rollerTop.rotation.x = timeSec * st.rollerSpinRate;
      press.rollerBottom.rotation.x = -timeSec * st.rollerSpinRate;

      const coreScale = 0.24 + st.engineAssembleProgress * 0.96;
      press.airborneCore.scale.setScalar(coreScale);
      press.airborneCore.rotation.y = timeSec * 1.85;
      press.airborneCore.rotation.x = Math.sin(timeSec * 1.2) * 0.22;
      press.airborneCore.position.y = 3.0 + st.cutawayOpen * 0.32 + Math.sin(timeSec * 2.8) * 0.14;
      press.coreMat.emissiveIntensity = 0.42 + st.engineAssembleProgress * 1.05;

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
