import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_STEP_DURATION_SEC,
  evaluateLog4shellMemoryDiffState,
} from '../choreography';
import {
  buildCopperLoggingPress,
  buildMailroomEnvironment,
  createContactShadow,
  createMailroomPbrPalette,
  createMailroomPlaque,
  disposeStepScene,
} from './pbr-mailroom-assets';

export function buildLog4shellMemoryDiffScene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures);

  root.add(
    buildMailroomEnvironment(
      palette,
      textures,
      17.5,
      11.0,
      'MEMORY FORENSICS · LOG4J 2.14.1 VS. 2.17.1+ LITERAL RUNTIME',
      '0x7F9A11200000 JNDILOOKUP ACTIVE VS. 0x7F9A11640000 LITERAL LOGGING'
    )
  );

  // Left: vulnerable Log4j 2.14.1 spinning lookup press
  const vulnPress = buildCopperLoggingPress(palette);
  vulnPress.group.position.set(-3.6, 0, 0.2);
  root.add(vulnPress.group);
  const leftShadow = createContactShadow(1.9, 1.3, textures);
  leftShadow.position.set(-3.6, 0.022, 0.2);
  root.add(leftShadow);

  // Right: hardened Log4j 2.17.1+ literal-ink shielded press
  const patchedPress = buildCopperLoggingPress(palette);
  patchedPress.group.position.set(3.6, 0, 0.2);
  patchedPress.literalShield.visible = true;
  root.add(patchedPress.group);
  const rightShadow = createContactShadow(1.9, 1.3, textures);
  rightShadow.position.set(3.6, 0.022, 0.2);
  root.add(rightShadow);

  // Rear-mounted SBOM classpath audit beam gantry starting centered at x=0 at t=0
  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(10.8, 0.16, 0.2),
    palette.steelFrameMat
  );
  rail.position.set(0, 4.65, -2.1);
  root.add(rail);

  const scanCarriage = new THREE.Group();
  scanCarriage.position.set(0, 4.65, -2.1);
  const emitter = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.28, 0.44),
    palette.skyCameraMat
  );
  scanCarriage.add(emitter);
  const scanSheetMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
  });
  const scanSheet = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 4.5),
    scanSheetMat
  );
  scanSheet.position.set(0, -2.28, 2.2);
  scanCarriage.add(scanSheet);
  root.add(scanCarriage);

  const leftPlaque = createMailroomPlaque(
    '0x7F9A11200000 · 2.14.1',
    'JndiLookup=ENABLED (VULN)',
    '#e11d48',
    textures,
    3.0,
    0.66
  );
  leftPlaque.position.set(-3.6, 0.42, 2.25);
  leftPlaque.rotation.x = -0.35;
  root.add(leftPlaque);

  const rightPlaque = createMailroomPlaque(
    '0x7F9A11640000 · 2.17.1+',
    'LITERAL LOGGING + AIRLOCK',
    '#10b981',
    textures,
    3.0,
    0.66
  );
  rightPlaque.position.set(3.6, 0.42, 2.25);
  rightPlaque.rotation.x = -0.35;
  root.add(rightPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.6, 2.6, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.6, 2.6, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 5.2, 15.2),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.55, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.4, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((elapsedSec % LOG4SHELL_STEP_DURATION_SEC) + LOG4SHELL_STEP_DURATION_SEC) %
        LOG4SHELL_STEP_DURATION_SEC /
        LOG4SHELL_STEP_DURATION_SEC;
      const st = evaluateLog4shellMemoryDiffState(tNorm, cutawayMode);

      vulnPress.cutawayHatch.rotation.x = -st.cutawayOpen * 0.94;
      vulnPress.gears.forEach((g, idx) => {
        g.rotation.z =
          elapsedSec * (1.8 + st.vulnLookupSpin * 2.5) * (idx % 2 === 0 ? 1 : -1);
      });

      // Starts strictly centered at x=0 when sbomBeamSweep === 0
      scanCarriage.position.x = Math.sin(st.sbomBeamSweep * Math.PI * 1.5) * 3.4;
      scanSheetMat.opacity = 0.16 + st.sbomBeamSweep * 0.26;
      palette.emeraldAirlockMat.emissiveIntensity = 0.48 + st.patchedShieldPulse * 0.65;

      return {
        glitchIntensity: st.vulnLookupSpin * 0.28,
        magicDustIntensity: 0.22 + st.sbomBeamSweep * 0.28,
        stasisIntensity: st.patchedShieldPulse * 0.45,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
