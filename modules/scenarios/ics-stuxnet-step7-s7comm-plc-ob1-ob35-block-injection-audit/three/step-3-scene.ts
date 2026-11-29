import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateStuxnetStep3State,
  STUXNET_STEP_DURATION_SEC,
  type StuxnetCutawayMode,
} from '../choreography';
import {
  buildCentrifugeHallEnvironment,
  buildS7ControllerCabinet,
  buildSpinningCentrifugeRotor,
  createCentrifugePbrPalette,
  createContactShadow,
  createTelemetryScreen,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-centrifuge-assets';

export function buildStuxnetStep3Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCentrifugePbrPalette(textures, isSoftwareGl);

  root.add(
    buildCentrifugeHallEnvironment(
      palette,
      textures,
      24.4,
      13.6,
      'STEP #3 · S7COMM TCP/102 OB1 / OB35 BLOCK INJECTION',
      'DOWNLOAD BLOCK -> UC FC1874 · VFD SPEED SWEEP 1,064 -> 1,410 -> 2 HZ',
      '#e11d48'
    )
  );

  // LEFT: S7comm TCP/102 Packet Conduit Feeding Glowing Logic Cards into S7-315
  const conduitBase = new THREE.Group();
  conduitBase.position.set(-4.8, 0, 0.35);
  conduitBase.add(createContactShadow(1.2, 1.0, textures, 0.42));

  const conduitPedestal = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 1.65, 1.15),
    palette.gunmetalMat
  );
  conduitPedestal.position.y = 0.82;
  conduitBase.add(conduitPedestal);

  const conduitPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 2.85, 16),
    palette.copperCableMat
  );
  conduitPipe.rotation.z = Math.PI / 2;
  conduitPipe.position.set(1.85, 1.95, 0);
  conduitBase.add(conduitPipe);

  const conduitPlaque = createWorkshopPlaque(
    'S7COMM TCP/102',
    'FUNC 0x1A/0x1B/0x1C',
    '#e11d48',
    textures,
    2.1,
    0.46
  );
  conduitPlaque.position.set(0, 0.92, 0.62);
  conduitBase.add(conduitPlaque);
  root.add(conduitBase);

  // Glowing injected OB1/OB35 punched brass rule card sliding along conduit into S7-315
  const injectedCard = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.82, 0.22),
    palette.crimsonAlertMat
  );
  injectedCard.position.set(-4.1, 2.35, 0.35);
  root.add(injectedCard);

  // CENTER-LEFT: S7-315 Controller Cabinet with Openable Glass Cutaway
  const s7Cabinet = buildS7ControllerCabinet(palette, textures);
  s7Cabinet.group.position.set(-1.35, 0, 0.35);
  root.add(s7Cabinet.group);

  // Profibus copper drive bus linking S7-315 cabinet to Centrifuge VFD
  const profibusWire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.1, 3.1, 14),
    palette.copperCableMat
  );
  profibusWire.rotation.z = Math.PI / 2;
  profibusWire.position.set(1.15, 1.15, 0.35);
  root.add(profibusWire);

  // RIGHT: Tall Spinning Silver Centrifuge Rotor Cascade Column
  const rotorRig = buildSpinningCentrifugeRotor(palette, textures);
  rotorRig.group.position.set(3.45, 0, 0.35);
  root.add(rotorRig.group);

  // Rear Telemetry Monitor (Suricata SID 2011892 + Frequency Sweep)
  const suricataScreen = createTelemetryScreen(
    'SURICATA SID 2011892 · S7COMM',
    [
      'TCP/102: Download Block -> OB1 / OB35',
      'PROLOGUE: UC FC1874 (+136 BYTES)',
      'PHASE A: 1,410 Hz OVERSPEED (15 MIN)',
      'PHASE B: 2 Hz CRASH-STOP (50 MIN)',
    ],
    '#e11d48',
    textures,
    3.65,
    1.8
  );
  suricataScreen.position.set(0.25, 3.92, -3.55);
  root.add(suricataScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.35, 2.35, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.45, 2.75, 0.35);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.15, 4.45, 13.8),
    defaultCameraTarget: new THREE.Vector3(0.35, 2.15, 0.25),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.2, 0.3),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % STUXNET_STEP_DURATION_SEC) + STUXNET_STEP_DURATION_SEC) %
          STUXNET_STEP_DURATION_SEC) /
        STUXNET_STEP_DURATION_SEC;
      const mode: StuxnetCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateStuxnetStep3State(tNorm, mode);

      // Phase 1: Injected OB1/OB35 card slides from conduit into S7-315 cabinet
      injectedCard.position.x = -4.25 + st.packetDropProgress * 2.72;
      injectedCard.position.y =
        2.32 + Math.sin(st.packetDropProgress * Math.PI) * 0.42;
      injectedCard.visible = st.packetDropProgress < 0.96;

      s7Cabinet.doorPivot.rotation.y = -st.cutawayOpen * 1.42;
      const tampered = st.packetDropProgress > 0.72;
      s7Cabinet.ob1Mat.color.setHex(tampered ? 0xf43f5e : 0x10b981);
      s7Cabinet.ob1Mat.emissive.setHex(tampered ? 0xe11d48 : 0x059669);
      s7Cabinet.ob35Mat.emissiveIntensity = tampered ? 1.15 : 0.42;

      // Phase 2 & 3: Rotor spins proportionally to Hz, shakes & glows crimson under overspeed/stall
      const angularRate = Math.max(0.35, (st.rotorHz / 1064) * 5.6);
      rotorRig.rotorSpinGroup.rotation.y = timeSec * angularRate;

      const shake = st.rotorShake * 0.11;
      rotorRig.group.position.x = 3.45 + Math.sin(timeSec * 38) * shake;
      rotorRig.group.position.z = 0.35 + Math.cos(timeSec * 33) * shake * 0.75;

      const stressed = st.stressGlow > 0.25;
      rotorRig.stressRingMat.color.setHex(stressed ? 0xf43f5e : 0x10b981);
      rotorRig.stressRingMat.emissive.setHex(stressed ? 0xe11d48 : 0x059669);
      rotorRig.stressRingMat.emissiveIntensity = 0.45 + st.stressGlow * 0.95;
      rotorRig.vfdBarMat.color.setHex(stressed ? 0xf43f5e : 0x10b981);
      rotorRig.vfdBarMat.emissive.setHex(stressed ? 0xe11d48 : 0x059669);

      return {
        glitchIntensity: st.stressGlow * 0.42,
        magicDustIntensity: 0.2 + st.packetDropProgress * 0.35,
        stasisIntensity: 0.1,
        brakeReleaseBoost: st.stressGlow * 0.3,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
