import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_STEP_DURATION_SEC,
  evaluateLog4shellStep4State,
} from '../choreography';
import {
  buildCopperLoggingPress,
  buildMailroomEnvironment,
  buildPneumaticTubeAndAirlock,
  createContactShadow,
  createMailroomPbrPalette,
  createMailroomPlaque,
  disposeStepScene,
} from './pbr-mailroom-assets';

export function buildLog4shellStep4Scene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures);

  root.add(
    buildMailroomEnvironment(
      palette,
      textures,
      16.5,
      10.8,
      'STEP 04 · EMERALD AIRLOCK VALVE & LOG4J 2.17.1+ LITERAL PRESS',
      'CISA ED 22-02 · DENY 389/636/1389/1099 · REMOVE LOOKUPS · ROTATE SECRETS'
    )
  );

  const press = buildCopperLoggingPress(palette);
  press.group.position.set(-3.2, 0, 0.2);
  root.add(press.group);
  const pressShadow = createContactShadow(1.9, 1.3, textures);
  pressShadow.position.set(-3.2, 0.022, 0.2);
  root.add(pressShadow);

  const tube = buildPneumaticTubeAndAirlock(palette);
  tube.group.position.set(1.2, 0, 0.2);
  tube.canister.visible = false;
  root.add(tube.group);

  const pressPlaque = createMailroomPlaque(
    'LOG4J 2.17.1+ PATCHED',
    'LITERAL INK ONLY · NO JNDI',
    '#10b981',
    textures,
    2.8,
    0.64
  );
  pressPlaque.position.set(-3.2, 0.42, 2.25);
  pressPlaque.rotation.x = -0.35;
  root.add(pressPlaque);

  const valvePlaque = createMailroomPlaque(
    'EGRESS AIRLOCK SEALED',
    'DENY 389 / 636 / 1389 / 1099',
    '#38bdf8',
    textures,
    2.8,
    0.64
  );
  valvePlaque.position.set(1.6, 0.42, 2.25);
  valvePlaque.rotation.x = -0.35;
  root.add(valvePlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.2, 2.7, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(1.2, 2.9, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.1, 4.6, 13.6),
    defaultCameraTarget: new THREE.Vector3(0.2, 2.5, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.2, 2.4, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((elapsedSec % LOG4SHELL_STEP_DURATION_SEC) + LOG4SHELL_STEP_DURATION_SEC) %
        LOG4SHELL_STEP_DURATION_SEC /
        LOG4SHELL_STEP_DURATION_SEC;
      const st = evaluateLog4shellStep4State(tNorm, cutawayMode);

      tube.airlockValve.position.y = 3.9 - st.airlockDropProgress * 1.45;
      press.cutawayHatch.rotation.x = -st.cutawayOpen * (1 - st.literalPatchProgress) * 0.85;
      press.literalShield.visible = st.literalPatchProgress > 0.15;
      press.literalShield.position.z = 1.65 - st.literalPatchProgress * 0.59;
      press.gears.forEach((g, idx) => {
        const speed = Math.max(0.1, (1 - st.literalPatchProgress) * 2.2);
        g.rotation.z = elapsedSec * speed * (idx % 2 === 0 ? 1 : -1);
      });

      tube.annexLampMat.color.setHex(0x10b981);
      tube.annexLampMat.emissive.setHex(0x059669);
      tube.annexLampMat.emissiveIntensity = 0.45 + st.secretRotateProgress * 0.7;

      return {
        glitchIntensity: (1 - st.airlockDropProgress) * 0.16,
        magicDustIntensity: 0.16 + st.literalPatchProgress * 0.26,
        stasisIntensity: st.airlockDropProgress * 0.55,
        brakeReleaseBoost: 0,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
