import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AUKILL_STEP_DURATION_SEC,
  evaluateAukillStep2State,
} from '../choreography';
import {
  buildBrassEmergencyWrench,
  buildReactorControlPit,
  buildReactorEnvironment,
  createContactShadow,
  createMonitorDisplay,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
} from './pbr-reactor-assets';

export function buildAukillStep2Scene(
  _materials?: AnimeMaterialLibrary,
  isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createReactorPbrPalette(textures, isSoftwareGl);

  root.add(
    buildReactorEnvironment(
      palette,
      textures,
      15.5,
      10.8,
      'STEP #2 · IOCTL 0x8335003C PPL BYPASS',
      '\\\\.\\PROCEXP152 · KERNEL ZWOPENPROCESS -> HANDLE 0x03A4'
    )
  );

  // Left: User-Mode AuKill Socket Pedestal (PID 5104)
  const callerGroup = new THREE.Group();
  callerGroup.position.set(-4.2, 0, 0.25);
  callerGroup.add(createContactShadow(1.3, 1.05, textures, 0.4));

  const callerPed = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 1.25, 1.35),
    palette.gunmetalMat
  );
  callerPed.position.y = 0.62;
  callerPed.castShadow = true;
  callerGroup.add(callerPed);

  const callerScreen = createMonitorDisplay(
    'AUKILL.EXE · PID 5104',
    ['OPEN: \\\\.\\PROCEXP152', 'IOCTL: 0x8335003C', 'TARGET: PID 2188', 'CALLER ACL: NONE'],
    '#f59e0b',
    textures,
    1.55,
    0.92
  );
  callerScreen.position.set(0, 1.78, 0.15);
  callerGroup.add(callerScreen);
  root.add(callerGroup);

  // Center: Deep Ring 0 Reactor Pit with Unguarded 6-Spoke Brass Master Dial & Cutaway Glass Dome
  const pitRig = buildReactorControlPit(palette, textures, false);
  pitRig.group.position.set(0, 0, 0.2);
  const busPlaque = createReactorPlaque(
    'UNGUARDED MASTER DIAL',
    '\\\\.\\PROCEXP152 · IOCTL 0x8335003C',
    '#f59e0b',
    textures,
    3.1,
    0.54
  );
  busPlaque.position.set(0, 3.65, -2.0);
  pitRig.group.add(busPlaque);
  root.add(pitRig.group);

  // Forged Brass Emergency Wrench latching onto the central master dial hub
  const wrench = buildBrassEmergencyWrench(palette);
  wrench.scale.setScalar(1.18);
  wrench.position.set(-3.2, 1.62, 0.2);
  root.add(wrench);

  // Right: Armored PPL Blast Bulkhead (MsMpEng.exe PID 2188) + Glowing Crimson Master Override Key (0x03A4)
  const handleGroup = new THREE.Group();
  handleGroup.position.set(4.1, 0, 0.25);
  handleGroup.add(createContactShadow(1.45, 1.15, textures, 0.42));

  const pplBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.15, 1.5),
    palette.gunmetalMat
  );
  pplBase.position.y = 0.58;
  pplBase.castShadow = true;
  handleGroup.add(pplBase);

  const pplArmorPlate = new THREE.Mesh(
    new THREE.BoxGeometry(2.22, 0.26, 1.62),
    palette.sapphireGlassMat
  );
  pplArmorPlate.position.y = 1.24;
  handleGroup.add(pplArmorPlate);

  // Glowing Crimson Master Override Key (Handle 0x000003A4) emerging past PPL armor
  const overrideKey = new THREE.Group();
  overrideKey.position.set(0, 1.65, 0);

  const keyBow = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.085, 12, 24),
    palette.crimsonSurgeMat
  );
  keyBow.position.y = 0.35;
  overrideKey.add(keyBow);

  const keyBlade = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.72, 0.12),
    palette.amberIndicatorMat
  );
  keyBlade.position.y = -0.22;
  overrideKey.add(keyBlade);

  for (const ty of [-0.3, -0.48]) {
    const tooth = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.08, 0.12),
      palette.amberIndicatorMat
    );
    tooth.position.set(0.16, ty, 0);
    overrideKey.add(tooth);
  }

  const keyAura = new THREE.Mesh(
    new THREE.TorusGeometry(0.76, 0.055, 10, 28),
    palette.crimsonSurgeMat
  );
  keyAura.rotation.x = Math.PI / 2;
  overrideKey.add(keyAura);
  handleGroup.add(overrideKey);

  const keyPlaque = createReactorPlaque(
    'HANDLE 0x000003A4',
    'PROCESS_ALL_ACCESS · PPL BYPASSED',
    '#e11d48',
    textures,
    2.95,
    0.54
  );
  keyPlaque.position.set(0, 3.55, -1.65);
  handleGroup.add(keyPlaque);
  root.add(handleGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 1.8, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(4.1, 2.0, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.1, 4.7, 11.4),
    defaultCameraTarget: new THREE.Vector3(0.1, 1.8, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.1, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AUKILL_STEP_DURATION_SEC) + AUKILL_STEP_DURATION_SEC) %
          AUKILL_STEP_DURATION_SEC) /
        AUKILL_STEP_DURATION_SEC;
      const s = evaluateAukillStep2State(t, cutawayMode);

      pitRig.pitDome.position.y = 1.42 + s.cutawayOpen * 1.32;
      wrench.position.x = -3.2 + s.socketConnectProgress * 2.3;
      wrench.rotation.y = s.dialRotation * Math.PI;
      pitRig.masterDial.rotation.y = s.dialRotation * Math.PI * 1.5;
      pitRig.coreRingMat.emissiveIntensity = 0.4 + s.dialRotation * 0.95;

      overrideKey.position.y =
        1.48 + s.handleGrantGlow * 0.95 + Math.sin(elapsedSec * 2.8) * 0.08;
      overrideKey.rotation.y = elapsedSec * 1.65;
      palette.crimsonSurgeMat.emissiveIntensity = 0.35 + s.handleGrantGlow * 0.95;

      return {
        glitchIntensity: s.handleGrantGlow * 0.38,
        magicDustIntensity: 0.22 + s.dialRotation * 0.34,
        stasisIntensity: 0.18,
        brakeReleaseBoost: s.handleGrantGlow * 0.34,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
