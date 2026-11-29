import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AMSI_STEP_DURATION_SEC,
  evaluateAmsiStep3State,
  type AmsiCutawayMode,
} from '../choreography';
import {
  buildElevatedWatchtower,
  buildSixPinFuseBlock,
  buildWorkshopEnvironment,
  createContactShadow,
  createTelemetryScreen,
  createWorkshopPbrPalette,
  disposeStepScene,
} from './pbr-workshop-assets';

export function buildAmsiStep3Scene(isSoftwareGl = false): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createWorkshopPbrPalette(textures, isSoftwareGl);

  root.add(
    buildWorkshopEnvironment(
      palette,
      textures,
      16.8,
      11.0,
      'STEP #3 · 6-BYTE PROLOGUE PATCH & RX RE-LOCK',
      '4C 8B DC 49 89 5B -> B8 57 00 07 80 C3 (E_INVALIDARG; RET) · MPOAV.DLL BLINDED'
    )
  );

  // CENTER-LEFT: Precision Workbench with Exposed 6-Pin Fuse Rack Cutaway
  const benchGroup = new THREE.Group();
  benchGroup.position.set(-1.35, 0, 0.35);
  benchGroup.add(createContactShadow(3.15, 1.7, textures, 0.44));

  const benchBase = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, 1.18, 2.5),
    palette.gunmetalMat
  );
  benchBase.position.y = 0.59;
  benchGroup.add(benchBase);

  const benchTop = new THREE.Mesh(
    new THREE.BoxGeometry(5.36, 0.16, 2.66),
    palette.anodizedSteelMat
  );
  benchTop.position.y = 1.26;
  benchGroup.add(benchTop);

  // Recessed circuit chamber housing around the 6-pin fuse block
  const chamberBase = new THREE.Mesh(
    new THREE.BoxGeometry(3.55, 0.34, 1.85),
    palette.darkChassisMat
  );
  chamberBase.position.set(0, 1.5, 0);
  benchGroup.add(chamberBase);

  const fuseRig = buildSixPinFuseBlock(palette, false);
  fuseRig.group.position.set(0, 1.78, 0);
  fuseRig.group.scale.setScalar(1.18);
  fuseRig.jumper.visible = true;
  fuseRig.jumper.position.y = 2.0;
  benchGroup.add(fuseRig.group);

  // Hinged Blue Safety Glass Cover (swings shut again at end of Step 3 to restore 0x20 RX)
  const hatchPivot = new THREE.Group();
  hatchPivot.position.set(0, 2.05, -0.92);
  const hatchGlass = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.12, 1.84),
    palette.blueSafetyGlassMat
  );
  hatchGlass.position.set(0, 0.68, 0.92);
  hatchPivot.add(hatchGlass);

  const hatchEdge = new THREE.Mesh(
    new THREE.BoxGeometry(3.54, 0.14, 0.12),
    palette.brushedChromeMat
  );
  hatchEdge.position.set(0, 0.68, 1.84);
  hatchPivot.add(hatchEdge);
  benchGroup.add(hatchPivot);

  root.add(benchGroup);

  // Incoming Contraband Test Pulse Puck bouncing harmlessly off the seated brass jumper
  const pulsePuck = new THREE.Group();
  const puckBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.24, 18),
    palette.crimsonThreatMat
  );
  pulsePuck.add(puckBody);
  const puckRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.045, 10, 20),
    palette.amberRwxMat
  );
  puckRing.rotation.x = Math.PI / 2;
  pulsePuck.add(puckRing);
  pulsePuck.position.set(-5.2, 2.12, 0.55);
  root.add(pulsePuck);

  // Left-side scan pulse emitter pad
  const emitterPad = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 0.24, 1.35),
    palette.darkChassisMat
  );
  emitterPad.position.set(-5.2, 0.12, 0.55);
  root.add(emitterPad);

  // Overhead Copper Alarm Cable climbing from Fuse Rack to Elevated Watchtower
  const wireMat = palette.cyanXrayMat.clone();
  const alarmCableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.42, 1.92, 0.25),
    new THREE.Vector3(2.15, 2.85, -0.05),
    new THREE.Vector3(3.45, 3.15, -0.45),
  ]);
  const alarmCable = new THREE.Mesh(
    new THREE.TubeGeometry(alarmCableCurve, 22, 0.085, 12, false),
    wireMat
  );
  root.add(alarmCable);

  // RIGHT: Elevated Security Watchtower Booth (MpOav.dll / Defender)
  const watchtower = buildElevatedWatchtower(palette, textures);
  watchtower.group.position.set(4.45, 0, -0.55);
  watchtower.group.scale.setScalar(0.86);
  watchtower.group.rotation.y = -0.26;
  root.add(watchtower.group);

  const towerShadow = createContactShadow(1.55, 1.25, textures, 0.38);
  towerShadow.position.set(4.45, 0.02, -0.55);
  root.add(towerShadow);

  // LEFT-BACK TELEMETRY: Exact 6-Byte Patch & Disassembly Screen
  const patchScreen = createTelemetryScreen(
    'MARSHAL.COPY · 0x7FF9C2142840',
    [
      'OLD: 4C 8B DC 49 89 5B',
      'NEW: B8 57 00 07 80 C3',
      'ASM: mov eax, 0x80070057; ret',
      'RELOCK: 0x20 RX (CoW DIRTY)',
    ],
    '#e11d48',
    textures,
    3.1,
    1.55
  );
  patchScreen.position.set(-3.15, 3.35, -2.15);
  patchScreen.rotation.y = 0.14;
  root.add(patchScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.35, 2.05, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.45, 3.1, -0.55);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 3.8, 8.6),
    defaultCameraTarget: new THREE.Vector3(0.4, 2.0, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.0, 0.0),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % AMSI_STEP_DURATION_SEC) + AMSI_STEP_DURATION_SEC) %
          AMSI_STEP_DURATION_SEC) /
        AMSI_STEP_DURATION_SEC;
      const mode: AmsiCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateAmsiStep3State(tNorm, mode);

      // 1) Extract all 6 glowing copper inspection fuses staggered upward
      fuseRig.fuses.forEach((f, idx) => {
        const localExtract = Math.max(
          0,
          Math.min(1, st.fusesExtracted * 1.4 - idx * 0.08)
        );
        f.position.y = 0.42 + localExtract * 1.75;
        f.position.z = -localExtract * 0.65;
        f.rotation.x = localExtract * 0.52;
        f.visible = localExtract < 0.96;
      });

      // 2) Seat solid 6-pin brass short-circuit jumper straight into sockets
      fuseRig.jumper.position.y = 2.0 - st.jumperSeated * 2.0;
      fuseRig.jumper.visible = st.jumperSeated > 0.02;

      // 3) Blue safety glass hatch stays open during swap, then closes again (RX re-lock)
      const openAngle = Math.max(
        st.cutawayLift * 0.88,
        (1 - st.hatchRelocked) * 0.72
      );
      hatchPivot.rotation.x = -openAngle;

      // 4) Overhead copper watchtower alarm wire goes completely dark & silent
      wireMat.emissiveIntensity = 0.06 + st.wirePower * 0.88;
      wireMat.color.setHex(st.wirePower > 0.35 ? 0x06b6d4 : 0x475569);
      watchtower.statusLampMat.emissiveIntensity =
        0.2 + (1 - st.wirePower) * 0.65;

      // 5) Incoming contraband scan pulse bounces back off the brass jumper
      if (st.bounceProgress > 0.01) {
        const arc =
          st.bounceProgress < 0.5
            ? st.bounceProgress * 2
            : (1 - st.bounceProgress) * 2;
        pulsePuck.position.x = -5.2 + arc * 3.15;
        pulsePuck.position.y = 2.12 + Math.sin(st.bounceProgress * Math.PI) * 0.55;
        pulsePuck.visible = true;
      } else {
        pulsePuck.position.set(-5.2, 2.12, 0.55);
        pulsePuck.visible = false;
      }

      return {
        glitchIntensity: st.jumperSeated * 0.35,
        magicDustIntensity: 0.2 + st.bounceProgress * 0.4,
        stasisIntensity: (1 - st.wirePower) * 0.45,
        brakeReleaseBoost: st.hatchRelocked * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
