import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateStuxnetStep2State,
  STUXNET_STEP_DURATION_SEC,
  type StuxnetCutawayMode,
} from '../choreography';
import {
  buildBrassSplitterShim,
  buildCentrifugeHallEnvironment,
  buildEngineeringConsole,
  createCentrifugePbrPalette,
  createContactShadow,
  createTelemetryScreen,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-centrifuge-assets';

export function buildStuxnetStep2Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCentrifugePbrPalette(textures, isSoftwareGl);

  root.add(
    buildCentrifugeHallEnvironment(
      palette,
      textures,
      24.2,
      13.6,
      'STEP #2 · s7otbxdx.dll PROXY SHIM & s7otbxsx.dll REDIRECT',
      'UNSIGNED 109-EXPORT PROXY INTERCEPTS ALL STEP 7 READ/WRITE BLOCK CALLS',
      '#f59e0b'
    )
  );

  // LEFT: SIMATIC STEP 7 Engineering Console emitting S7 block commands
  const engConsole = buildEngineeringConsole(
    palette,
    textures,
    'S7TGTOPX.EXE · STEP 7',
    [
      'LOAD: s7otbxdx.dll [UNSIGNED!]',
      'REAL: s7otbxsx.dll [SIEMENS AG]',
      'HOOK: s7blk_read / s7blk_write',
    ]
  );
  engConsole.group.position.set(-4.85, 0, 0.55);
  root.add(engConsole.group);

  // CENTER: Precision Cable Junction Bench showing original Siemens connector & hollow brass splitter shim
  const bench = new THREE.Group();
  bench.position.set(0.35, 0, 0.45);
  bench.add(createContactShadow(3.15, 1.55, textures, 0.46));

  const benchBase = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, 1.18, 2.2),
    palette.gunmetalMat
  );
  benchBase.position.y = 0.59;
  bench.add(benchBase);

  const benchTop = new THREE.Mesh(
    new THREE.BoxGeometry(5.38, 0.14, 2.36),
    palette.anodizedSteelMat
  );
  benchTop.position.y = 1.24;
  bench.add(benchTop);

  // Left fixed copper conduit from STEP 7 console
  const leftPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 1.65, 18),
    palette.copperCableMat
  );
  leftPipe.rotation.z = Math.PI / 2;
  leftPipe.position.set(-1.75, 1.92, 0);
  bench.add(leftPipe);

  // Right original Siemens connector (unbolts & shifts rightward to become s7otbxsx.dll)
  const realConnectorGroup = new THREE.Group();
  realConnectorGroup.position.set(0.55, 1.92, 0);

  const realSleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 1.05, 18),
    palette.siemensTealMat
  );
  realSleeve.rotation.z = Math.PI / 2;
  realConnectorGroup.add(realSleeve);

  const rightPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 1.25, 18),
    palette.copperCableMat
  );
  rightPipe.rotation.z = Math.PI / 2;
  rightPipe.position.x = 1.1;
  realConnectorGroup.add(rightPipe);

  const realPlaque = createWorkshopPlaque(
    's7otbxsx.dll',
    'ORIGINAL SIEMENS DLL',
    '#0f766e',
    textures,
    1.72,
    0.4
  );
  realPlaque.position.set(0.1, 0.65, 0.35);
  realConnectorGroup.add(realPlaque);
  bench.add(realConnectorGroup);

  // Hollow Brass Splitter Shim (s7otbxdx.dll) dropping into the opened gap
  const shimRig = buildBrassSplitterShim(palette);
  shimRig.group.position.set(-0.28, 3.55, 0);
  shimRig.group.scale.setScalar(1.18);
  bench.add(shimRig.group);

  // Cutaway glass inspection hood over the splice junction
  const hoodPivot = new THREE.Group();
  hoodPivot.position.set(0, 1.32, -1.05);
  const hoodGlass = new THREE.Mesh(
    new THREE.BoxGeometry(3.85, 1.55, 2.05),
    palette.cabinetGlassMat
  );
  hoodGlass.position.set(0, 0.78, 1.02);
  hoodPivot.add(hoodGlass);
  bench.add(hoodPivot);

  const benchPlaque = createWorkshopPlaque(
    'INLINE PROXY SHIM',
    's7otbxdx.dll -> s7otbxsx.dll',
    '#f59e0b',
    textures,
    2.55,
    0.48
  );
  benchPlaque.position.set(0, 0.62, 1.13);
  bench.add(benchPlaque);
  root.add(bench);

  // Traveling inspection pulse orb showing read/write spoofing through the brass shim
  const pulseOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 16, 16),
    palette.crimsonAlertMat
  );
  pulseOrb.position.set(-2.2, 1.92, 0.45);
  root.add(pulseOrb);

  // RIGHT: Sysmon EID 7 Unsigned Image Load Monitor
  const sysmonScreen = createTelemetryScreen(
    'SYSMON EID 7 · UNSIGNED PROXY',
    [
      'PROC: S7tgtopx.exe (STEP 7)',
      'LOADED: s7otbxdx.dll [Signed: false]',
      'RENAMED: s7otbxsx.dll [Siemens AG]',
      'EXPORT: 109 forwarded + 16 hooked',
    ],
    '#f59e0b',
    textures,
    3.5,
    1.78
  );
  sysmonScreen.position.set(4.95, 2.92, -1.55);
  sysmonScreen.rotation.y = -0.22;
  root.add(sysmonScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0.08, 2.15, 0.45);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.95, 2.92, -1.55);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 4.35, 13.4),
    defaultCameraTarget: new THREE.Vector3(0.45, 1.95, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.35, 2.05, 0.4),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % STUXNET_STEP_DURATION_SEC) + STUXNET_STEP_DURATION_SEC) %
          STUXNET_STEP_DURATION_SEC) /
        STUXNET_STEP_DURATION_SEC;
      const mode: StuxnetCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateStuxnetStep2State(tNorm, mode);

      // Phase 1: Original Siemens connector unbolts and slides right to s7otbxsx.dll
      realConnectorGroup.position.x = 0.25 + st.cableUnboltProgress * 0.92;

      // Phase 2: Hollow brass splitter shim drops smoothly into the opened gap
      shimRig.group.position.y = 3.55 - st.shimClampProgress * 1.63;
      shimRig.ringMat.emissiveIntensity = 0.22 + st.shimClampProgress * 0.95;

      // Cutaway hood lifts to show the inline splice
      hoodPivot.rotation.x = -st.cutawayOpen * 0.88;

      // Phase 3: Intercept pulse travels across left pipe -> shim -> right pipe
      if (st.interceptPulse > 0.02) {
        pulseOrb.visible = true;
        pulseOrb.position.x = -2.2 + st.interceptPulse * 4.8;
        pulseOrb.position.y = 1.92 + Math.sin(st.interceptPulse * Math.PI) * 0.36;
      } else {
        pulseOrb.visible = false;
      }

      return {
        glitchIntensity: st.shimClampProgress * 0.32,
        magicDustIntensity: 0.2 + st.interceptPulse * 0.38,
        stasisIntensity: 0.12,
        brakeReleaseBoost: st.shimClampProgress * 0.25,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
