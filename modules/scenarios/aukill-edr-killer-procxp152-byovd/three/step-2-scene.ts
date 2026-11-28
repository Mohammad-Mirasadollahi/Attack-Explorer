import * as THREE from 'three';
import type { AnimeMaterialLibrary } from '@/components/three/anime-toon-materials';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  AUKILL_STEP_DURATION_SEC,
  evaluateAukillStep2State,
} from '../choreography';
import {
  buildBrassEmergencyWrench,
  buildReactorEnvironment,
  createContactShadow,
  createReactorPbrPalette,
  createReactorPlaque,
  disposeStepScene,
} from './pbr-reactor-assets';

export function buildAukillStep2Scene(
  _materials?: AnimeMaterialLibrary,
  _isSoftwareGl = false
): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createReactorPbrPalette(textures);

  root.add(
    buildReactorEnvironment(
      palette,
      textures,
      15.0,
      10.5,
      'STEP #2 · IOCTL 0x8335003C PPL BYPASS',
      'ZWOPENPROCESS · HANDLE 0x03A4 GRANTED'
    )
  );

  // Center Master Reactor Bus & Unguarded Dial
  const busGroup = new THREE.Group();
  busGroup.position.set(0, 0, 0.2);
  busGroup.add(createContactShadow(2.4, 1.7, textures, 0.44));

  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(2.1, 2.3, 1.0, 24),
    palette.gunmetalMat
  );
  pedestal.position.y = 0.5;
  busGroup.add(pedestal);

  const dialWheel = new THREE.Group();
  dialWheel.position.set(0, 1.28, 0);
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.12, 12, 26),
    palette.brassWrenchMat
  );
  rim.rotation.x = Math.PI / 2;
  dialWheel.add(rim);
  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(1.85, 0.12, 0.14),
      palette.brassWrenchMat
    );
    spoke.rotation.y = (i * Math.PI) / 4;
    dialWheel.add(spoke);
  }
  busGroup.add(dialWheel);

  const dome = new THREE.Mesh(
    new THREE.CylinderGeometry(1.85, 1.85, 0.9, 24),
    palette.frostedGlassMat
  );
  dome.position.y = 1.48;
  busGroup.add(dome);

  const busPlaque = createReactorPlaque(
    'UNGUARDED IOCTL DIAL',
    '\\\\.\\PROCEXP152 · 0x8335003C',
    '#f59e0b',
    textures,
    2.9,
    0.54
  );
  busPlaque.position.set(0, 3.6, -1.8);
  busGroup.add(busPlaque);
  root.add(busGroup);

  // Left: Brass Coupler Wrench latching onto the dial
  const wrench = buildBrassEmergencyWrench(palette);
  wrench.scale.setScalar(1.2);
  wrench.position.set(-3.2, 1.55, 0.2);
  root.add(wrench);

  // Right: Glowing Crimson Master Override Handle (0x03A4) popping out
  const handleGroup = new THREE.Group();
  handleGroup.position.set(3.2, 1.45, 0.2);
  handleGroup.add(createContactShadow(1.3, 1.1, textures, 0.36));

  const slotBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.9, 1.6),
    palette.steelConsoleMat
  );
  slotBase.position.y = -1.0;
  handleGroup.add(slotBase);

  const overrideKey = new THREE.Group();
  const keyCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.55, 0),
    palette.crimsonSurgeMat
  );
  overrideKey.add(keyCore);
  const keyRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.78, 0.06, 12, 26),
    palette.amberIndicatorMat
  );
  keyRing.rotation.x = Math.PI / 2;
  overrideKey.add(keyRing);
  handleGroup.add(overrideKey);

  const keyPlaque = createReactorPlaque(
    'HANDLE 0x03A4',
    'PROCESS_ALL_ACCESS · PPL BYPASS',
    '#e11d48',
    textures,
    2.7,
    0.54
  );
  keyPlaque.position.set(0, 2.15, -1.6);
  handleGroup.add(keyPlaque);
  root.add(handleGroup);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(0, 1.8, 0.2);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.2, 1.9, 0.2);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.1, 4.6, 10.6),
    defaultCameraTarget: new THREE.Vector3(0.2, 1.8, 0.2),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 1.9, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const t =
        (((elapsedSec % AUKILL_STEP_DURATION_SEC) + AUKILL_STEP_DURATION_SEC) %
          AUKILL_STEP_DURATION_SEC) /
        AUKILL_STEP_DURATION_SEC;
      const s = evaluateAukillStep2State(t, cutawayMode);

      dome.position.y = 1.48 + s.cutawayOpen * 1.2;
      wrench.position.x = -3.2 + s.socketConnectProgress * 2.25;
      dialWheel.rotation.y = s.dialRotation * Math.PI * 1.5;

      overrideKey.position.y = -0.35 + s.handleGrantGlow * 1.05 + Math.sin(elapsedSec * 2.8) * 0.08;
      overrideKey.rotation.y = elapsedSec * 1.8;
      palette.crimsonSurgeMat.emissiveIntensity = 0.3 + s.handleGrantGlow * 0.9;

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
