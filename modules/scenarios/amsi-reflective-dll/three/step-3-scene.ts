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
  createWorkshopPlaque,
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
      24.4,
      13.6,
      'STEP #3 · 6-BYTE PROLOGUE PATCH & RX RE-LOCK',
      '4C 8B DC 49 89 5B -> B8 57 00 07 80 C3 (E_INVALIDARG; RET) · MPOAV.DLL BLINDED',
      '#e11d48'
    )
  );

  // FAR-LEFT: Grounded Scan Pulse Emitter Stanchion (fires test pulse straight at brass jumper)
  const emitterGroup = new THREE.Group();
  emitterGroup.position.set(-4.65, 0, 0.42);
  emitterGroup.add(createContactShadow(1.05, 1.05, textures, 0.4));

  const emitterBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.22, 1.36),
    palette.hazardStripeMat
  );
  emitterBase.position.y = 0.11;
  emitterGroup.add(emitterBase);

  const emitterColumn = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 1.85, 0.68),
    palette.gunmetalMat
  );
  emitterColumn.position.y = 1.14;
  emitterGroup.add(emitterColumn);

  const emitterBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.34, 0.72, 18),
    palette.anodizedSteelMat
  );
  emitterBarrel.rotation.z = -Math.PI / 2;
  emitterBarrel.position.set(0.44, 2.08, 0);
  emitterGroup.add(emitterBarrel);

  const emitterMuzzle = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.055, 10, 22),
    palette.crimsonThreatMat
  );
  emitterMuzzle.rotation.y = Math.PI / 2;
  emitterMuzzle.position.set(0.8, 2.08, 0);
  emitterGroup.add(emitterMuzzle);

  const emitterPlaque = createWorkshopPlaque(
    'AMSI TEST PULSE',
    'BOUNCES -> E_INVALIDARG',
    '#e11d48',
    textures,
    2.1,
    0.5
  );
  emitterPlaque.position.set(0.1, 1.18, 0.42);
  emitterGroup.add(emitterPlaque);
  root.add(emitterGroup);

  // CENTER-LEFT: Precision Workbench with Exposed 6-Pin Fuse Rack Cutaway
  const benchGroup = new THREE.Group();
  benchGroup.position.set(-0.95, 0, 0.35);
  benchGroup.add(createContactShadow(3.25, 1.75, textures, 0.48));

  const benchBase = new THREE.Mesh(
    new THREE.BoxGeometry(5.35, 1.2, 2.55),
    palette.gunmetalMat
  );
  benchBase.position.y = 0.6;
  benchGroup.add(benchBase);

  const benchTop = new THREE.Mesh(
    new THREE.BoxGeometry(5.52, 0.16, 2.7),
    palette.anodizedSteelMat
  );
  benchTop.position.y = 1.28;
  benchGroup.add(benchTop);

  // Recessed circuit chamber housing around the 6-pin fuse block
  const chamberBase = new THREE.Mesh(
    new THREE.BoxGeometry(3.75, 0.36, 1.92),
    palette.darkChassisMat
  );
  chamberBase.position.set(0, 1.54, 0);
  benchGroup.add(chamberBase);

  // Silkscreened 4C 8B DC 49 89 5B bed + engraved B8 57 00 07 80 C3 brass jumper
  const fuseRig = buildSixPinFuseBlock(palette, false, textures);
  fuseRig.group.position.set(0, 1.82, 0);
  fuseRig.group.scale.setScalar(1.22);
  fuseRig.jumper.visible = true;
  fuseRig.jumper.position.y = 2.0;
  benchGroup.add(fuseRig.group);

  // Hinged Blue Safety Glass Cover (swings shut again at end of Step 3 to restore 0x20 RX)
  const hatchPivot = new THREE.Group();
  hatchPivot.position.set(0, 2.12, -0.96);
  const hatchGlass = new THREE.Mesh(
    new THREE.BoxGeometry(3.68, 0.12, 1.92),
    palette.blueSafetyGlassMat
  );
  hatchGlass.position.set(0, 0.72, 0.96);
  hatchPivot.add(hatchGlass);

  const hatchEdge = new THREE.Mesh(
    new THREE.BoxGeometry(3.74, 0.14, 0.12),
    palette.brushedChromeMat
  );
  hatchEdge.position.set(0, 0.72, 1.92);
  hatchPivot.add(hatchEdge);
  benchGroup.add(hatchPivot);
  root.add(benchGroup);

  // Incoming Contraband Test Pulse Puck firing from muzzle and ricocheting off seated brass jumper
  const pulsePuck = new THREE.Group();
  const puckBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 16, 16),
    palette.crimsonThreatMat
  );
  pulsePuck.add(puckBody);
  const puckRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.36, 0.05, 10, 22),
    palette.amberRwxMat
  );
  puckRing.rotation.x = Math.PI / 2;
  pulsePuck.add(puckRing);
  pulsePuck.position.set(-3.85, 2.08, 0.42);
  root.add(pulsePuck);

  // Overhead Copper Alarm Cable climbing from Fuse Rack to Elevated Watchtower
  const wireMat = palette.cyanXrayMat.clone();
  const alarmCableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.85, 1.96, 0.25),
    new THREE.Vector3(2.35, 2.95, -0.05),
    new THREE.Vector3(3.45, 3.2, -0.45),
  ]);
  const alarmCable = new THREE.Mesh(
    new THREE.TubeGeometry(alarmCableCurve, 24, 0.09, 12, false),
    wireMat
  );
  root.add(alarmCable);

  // RIGHT: Elevated Security Watchtower Booth (MpOav.dll / Defender)
  const watchtower = buildElevatedWatchtower(palette, textures);
  watchtower.group.position.set(4.35, 0, -0.45);
  watchtower.group.scale.setScalar(0.88);
  watchtower.group.rotation.y = -0.26;
  root.add(watchtower.group);

  const towerShadow = createContactShadow(1.65, 1.35, textures, 0.42);
  towerShadow.position.set(4.35, 0.02, -0.45);
  root.add(towerShadow);

  // CENTER-BACK TELEMETRY: Exact 6-Byte Patch & Disassembly Screen (clear of top-left HUD and glass hatch)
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
    3.35,
    1.65
  );
  patchScreen.position.set(1.15, 3.55, -2.65);
  root.add(patchScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.95, 2.1, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.35, 3.2, -0.45);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.4, 13.5),
    defaultCameraTarget: new THREE.Vector3(0.1, 2.05, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.05, 0.0),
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
        f.position.y = 0.44 + localExtract * 1.75;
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

      // 5) Incoming contraband scan pulse fires out of stanchion muzzle & bounces back off jumper
      if (st.bounceProgress > 0.01) {
        const arc =
          st.bounceProgress < 0.5
            ? st.bounceProgress * 2
            : (1 - st.bounceProgress) * 2;
        pulsePuck.position.x = -3.85 + arc * 2.0;
        pulsePuck.position.y = 2.08 + Math.sin(st.bounceProgress * Math.PI) * 0.5;
        pulsePuck.visible = true;
      } else {
        pulsePuck.position.set(-3.85, 2.08, 0.42);
        pulsePuck.visible = false;
      }

      return {
        glitchIntensity: st.jumperSeated * 0.35,
        magicDustIntensity: 0.22 + st.bounceProgress * 0.4,
        stasisIntensity: (1 - st.wirePower) * 0.45,
        brakeReleaseBoost: st.hatchRelocked * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
