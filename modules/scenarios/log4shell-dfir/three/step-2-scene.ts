import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_STEP_DURATION_SEC,
  evaluateLog4shellStep2State,
} from '../choreography';
import {
  buildCopperLoggingPress,
  buildMailroomEnvironment,
  createContactShadow,
  createMailroomPbrPalette,
  createMailroomPlaque,
  disposeStepScene,
} from './pbr-mailroom-assets';

export function buildLog4shellStep2Scene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures);

  root.add(
    buildMailroomEnvironment(
      palette,
      textures,
      15.5,
      10.5,
      'STEP 02 · OVER-HELPFUL COPPER LOGGING PRESS',
      'MESSAGEPATTERNCONVERTER -> JNDILOOKUP (FORMATMSGNOLOOKUPS=FALSE)'
    )
  );

  const press = buildCopperLoggingPress(palette);
  press.group.scale.setScalar(1.24);
  press.group.position.set(0, 0, 0.2);
  root.add(press.group);

  const shadow = createContactShadow(2.4, 1.5, textures);
  shadow.position.set(0, 0.022, 0.2);
  root.add(shadow);

  // Rear-mounted SBOM inventory scanner halo
  const sbomRingMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.2,
  });
  const sbomRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.35, 0.07, 10, 32),
    sbomRingMat
  );
  sbomRing.rotation.x = Math.PI / 2;
  sbomRing.position.set(0, 1.6, 0.2);
  root.add(sbomRing);

  const plaque = createMailroomPlaque(
    'LOG4J-CORE-2.14.1.JAR',
    'JndiLookup.lookup() + SBOM AUDIT',
    '#e11d48',
    textures,
    3.4,
    0.7
  );
  plaque.position.set(0, 0.42, 2.55);
  plaque.rotation.x = -0.35;
  root.add(plaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-1.1, 2.6, 0.35);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(1.4, 2.2, 0.35);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.0, 4.4, 13.0),
    defaultCameraTarget: new THREE.Vector3(0.0, 2.45, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0, 2.4, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((elapsedSec % LOG4SHELL_STEP_DURATION_SEC) + LOG4SHELL_STEP_DURATION_SEC) %
        LOG4SHELL_STEP_DURATION_SEC /
        LOG4SHELL_STEP_DURATION_SEC;
      const st = evaluateLog4shellStep2State(tNorm, cutawayMode);

      press.cutawayHatch.rotation.x = -st.cutawayOpen * 0.98;
      const spin = 1.2 + st.gearSpinBoost * 2.5 + st.jndiDispatchLevel * 2.0;
      press.gears.forEach((g, idx) => {
        g.rotation.z = elapsedSec * spin * (idx % 2 === 0 ? 1 : -1);
      });

      sbomRing.position.y = 1.2 + st.sbomScanPulse * 2.1;
      sbomRingMat.opacity = 0.08 + st.sbomScanPulse * 0.65;

      return {
        glitchIntensity: st.jndiDispatchLevel * 0.38,
        magicDustIntensity: 0.22 + st.jndiDispatchLevel * 0.32,
        stasisIntensity: st.sbomScanPulse * 0.3,
        brakeReleaseBoost: st.gearSpinBoost * 0.25,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
