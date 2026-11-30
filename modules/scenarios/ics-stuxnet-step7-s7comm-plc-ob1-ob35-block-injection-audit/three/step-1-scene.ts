import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  evaluateStuxnetStep1State,
  STUXNET_STEP_DURATION_SEC,
  type StuxnetCutawayMode,
} from '../choreography';
import {
  buildCentrifugeHallEnvironment,
  buildEngineeringConsole,
  buildUsbThumbDrive,
  createCentrifugePbrPalette,
  createContactShadow,
  createTelemetryScreen,
  createWorkshopPlaque,
  disposeStepScene,
} from './pbr-centrifuge-assets';

export function buildStuxnetStep1Scene(
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createCentrifugePbrPalette(textures, isSoftwareGl);

  root.add(
    buildCentrifugeHallEnvironment(
      palette,
      textures,
      24.0,
      13.6,
      'STEP #1 · AIR-GAP USB ENTRY & SIGNED DRIVER CLOAKING',
      'CVE-2010-2568 .LNK AUTO-EXEC · REALTEK-SIGNED mrxnet.sys / mrxcls.sys',
      '#f59e0b'
    )
  );

  // LEFT: Heavy Air-Gap Steel Security Hatch (no network bridge)
  const airGapDoor = new THREE.Group();
  airGapDoor.position.set(-5.35, 0, -0.45);
  airGapDoor.add(createContactShadow(1.35, 0.85, textures, 0.44));

  const doorFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.35, 3.85, 0.34),
    palette.hazardStripeMat
  );
  doorFrame.position.y = 1.92;
  airGapDoor.add(doorFrame);

  const doorSlab = new THREE.Mesh(
    new THREE.BoxGeometry(1.98, 3.48, 0.42),
    palette.gunmetalMat
  );
  doorSlab.position.y = 1.92;
  airGapDoor.add(doorSlab);

  const airGapPlaque = createWorkshopPlaque(
    'AIR-GAPPED OT ZONE',
    'NO INTERNET · USB ONLY',
    '#f59e0b',
    textures,
    2.1,
    0.48
  );
  airGapPlaque.position.set(0, 2.75, 0.24);
  airGapDoor.add(airGapPlaque);
  root.add(airGapDoor);

  // CENTER: Rugged SIMATIC Engineering Console + Contractor USB Thumb Drive
  const engConsole = buildEngineeringConsole(
    palette,
    textures,
    'ENG-WS01 · EXPLORER.EXE',
    [
      'USB MOUNT: E:\\~WTR4141.tmp',
      'EXPLOIT: CVE-2010-2568 .LNK',
      'DRIVER: mrxnet.sys [REALTEK]',
    ]
  );
  engConsole.group.position.set(-0.65, 0, 0.55);
  root.add(engConsole.group);

  const usbDrive = buildUsbThumbDrive(palette);
  usbDrive.position.set(-2.9, 1.66, 0.72);
  usbDrive.scale.setScalar(1.32);
  root.add(usbDrive);

  // Floating .LNK Trigger Emblem that bursts above USB slot when mounted
  const lnkBadge = new THREE.Group();
  lnkBadge.position.set(-0.95, 2.85, 0.75);
  const lnkCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 0),
    palette.amberUsbMat
  );
  lnkBadge.add(lnkCore);
  const lnkRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.055, 10, 24),
    palette.crimsonAlertMat
  );
  lnkBadge.add(lnkRing);
  root.add(lnkBadge);

  // RIGHT: Kernel Driver Verification Gate with Stolen Realtek Brass Badges (mrxnet.sys / mrxcls.sys)
  const driverGate = new THREE.Group();
  driverGate.position.set(3.75, 0, 0.25);
  driverGate.add(createContactShadow(1.65, 1.15, textures, 0.44));

  const gatePedestal = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.95, 1.55),
    palette.gunmetalMat
  );
  gatePedestal.position.y = 0.48;
  driverGate.add(gatePedestal);

  const gateArch = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 2.15, 0.44),
    palette.siemensTealMat
  );
  gateArch.position.set(0, 2.02, -0.35);
  driverGate.add(gateArch);

  const cloakPlateLeft = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 1.18, 0.16),
    palette.brassShimMat
  );
  cloakPlateLeft.position.set(-0.56, 2.95, 0.18);
  driverGate.add(cloakPlateLeft);

  const cloakPlateRight = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 1.18, 0.16),
    palette.brassShimMat
  );
  cloakPlateRight.position.set(0.56, 2.95, 0.18);
  driverGate.add(cloakPlateRight);

  const gatePlaque = createWorkshopPlaque(
    'REALTEK-SIGNED CLOAK',
    'mrxnet.sys + mrxcls.sys',
    '#10b981',
    textures,
    2.48,
    0.48
  );
  gatePlaque.position.set(0, 0.56, 0.8);
  driverGate.add(gatePlaque);
  root.add(driverGate);

  // Rear Telemetry Monitor (Sysmon EID 6 + EID 11)
  const sysmonScreen = createTelemetryScreen(
    'SYSMON EID 6 / 11 · KERNEL LOAD',
    [
      'LNK PARSE: explorer.exe -> LoadLibraryW',
      'DRIVER: C:\\Windows\\System32\\drivers\\mrxnet.sys',
      'SIGNER: Realtek Semiconductor Corp (STOLEN)',
      'EFFECT: Hides ~WTR*.tmp on USB media',
    ],
    '#f59e0b',
    textures,
    3.6,
    1.76
  );
  sysmonScreen.position.set(-0.65, 3.72, -3.55);
  root.add(sysmonScreen);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-0.95, 1.9, 0.72);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.75, 2.15, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.5, 15.2),
    defaultCameraTarget: new THREE.Vector3(-0.2, 1.95, 0.1),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.0, 2.0, 0.2),
    update(timeSec, _phaseIndex, _isDark, cutawayMode) {
      const tNorm =
        (((timeSec % STUXNET_STEP_DURATION_SEC) + STUXNET_STEP_DURATION_SEC) %
          STUXNET_STEP_DURATION_SEC) /
        STUXNET_STEP_DURATION_SEC;
      const mode: StuxnetCutawayMode =
        cutawayMode === 'OPEN' || cutawayMode === 'SEALED' ? cutawayMode : 'AUTO';
      const st = evaluateStuxnetStep1State(tNorm, mode);

      // Phase 1: Contractor USB drive glides smoothly into the side USB slot
      usbDrive.position.x = -3.1 + st.usbSlideProgress * 1.92;
      usbDrive.position.y = 1.66 + Math.sin(st.usbSlideProgress * Math.PI) * 0.14;

      // Phase 2: .LNK shortcut icon trigger pops and rotates above console
      const popScale = 0.08 + st.lnkPopProgress * 0.92;
      lnkBadge.scale.setScalar(popScale);
      lnkBadge.visible = st.lnkPopProgress > 0.02;
      lnkCore.rotation.y = timeSec * 2.6;
      lnkRing.rotation.x = timeSec * 1.9;

      // Phase 3: Realtek-signed cloaking brass plates lock into the kernel driver gate
      cloakPlateLeft.position.y = 3.15 - st.cloakPlateProgress * 1.15;
      cloakPlateRight.position.y = 3.35 - st.cloakPlateProgress * 1.35;
      cloakPlateLeft.position.z = 0.18 + st.cutawayOpen * 0.34;
      cloakPlateRight.position.z = 0.18 + st.cutawayOpen * 0.34;

      return {
        glitchIntensity: st.lnkPopProgress * 0.28,
        magicDustIntensity: 0.18 + st.cloakPlateProgress * 0.35,
        stasisIntensity: st.cloakPlateProgress * 0.25,
        brakeReleaseBoost: 0.15,
      };
    },
    dispose() {
      disposeStepScene(root, textures);
    },
  };
}
