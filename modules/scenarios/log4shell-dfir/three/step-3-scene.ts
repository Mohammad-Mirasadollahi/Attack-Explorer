import * as THREE from 'three';
import type { BespokeSection3DScene } from '@/modules/scenarios/process-hollowing/three/step-scene-builders';
import {
  LOG4SHELL_STEP_DURATION_SEC,
  evaluateLog4shellStep3State,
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

export function buildLog4shellStep3Scene(): BespokeSection3DScene {
  const root = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const palette = createMailroomPbrPalette(textures);

  root.add(
    buildMailroomEnvironment(
      palette,
      textures,
      16.5,
      10.8,
      'STEP 03 · STREET VACUUM TUBE & AUDITD WORKSHOP SIREN',
      'ZEEK OUTBOUND TCP/1389 + LINUX AUDITD EXECVE (JAVA -> /BIN/SH)'
    )
  );

  const press = buildCopperLoggingPress(palette);
  press.group.position.set(-3.4, 0, 0.2);
  root.add(press.group);
  const pressShadow = createContactShadow(1.9, 1.3, textures);
  pressShadow.position.set(-3.4, 0.022, 0.2);
  root.add(pressShadow);

  const tube = buildPneumaticTubeAndAirlock(palette);
  tube.group.position.set(0.8, 0, 0.2);
  tube.airlockValve.position.y = 4.15;
  root.add(tube.group);

  const pressPlaque = createMailroomPlaque(
    'APP-JVM-01 EGRESS',
    'OUTBOUND TCP/1389 -> ZEEK',
    '#38bdf8',
    textures,
    2.8,
    0.64
  );
  pressPlaque.position.set(-3.4, 0.42, 2.25);
  pressPlaque.rotation.x = -0.35;
  root.add(pressPlaque);

  const alarmPlaque = createMailroomPlaque(
    'AUDITD SYSCALL=59',
    'ppid=4418 java -> /bin/sh',
    '#e11d48',
    textures,
    2.8,
    0.64
  );
  alarmPlaque.position.set(3.7, 0.42, 2.25);
  alarmPlaque.rotation.x = -0.35;
  root.add(alarmPlaque);

  const primaryAnchor = new THREE.Object3D();
  primaryAnchor.position.set(-3.4, 2.8, 0.25);
  root.add(primaryAnchor);

  const secondaryAnchor = new THREE.Object3D();
  secondaryAnchor.position.set(3.7, 3.0, 0.25);
  root.add(secondaryAnchor);

  return {
    root,
    defaultCameraPos: new THREE.Vector3(0.2, 4.5, 13.6),
    defaultCameraTarget: new THREE.Vector3(0.4, 2.5, 0.0),
    primaryAnchor,
    secondaryAnchor,
    particleCenter: new THREE.Vector3(0.4, 2.4, 0.2),
    update: (elapsedSec, _phaseIndex, _isDark, cutawayMode) => {
      const tNorm =
        ((elapsedSec % LOG4SHELL_STEP_DURATION_SEC) + LOG4SHELL_STEP_DURATION_SEC) %
        LOG4SHELL_STEP_DURATION_SEC /
        LOG4SHELL_STEP_DURATION_SEC;
      const st = evaluateLog4shellStep3State(tNorm, cutawayMode);

      press.cutawayHatch.rotation.x = -st.cutawayOpen * 0.92;
      press.gears.forEach((g, idx) => {
        g.rotation.z = elapsedSec * 3.0 * (idx % 2 === 0 ? 1 : -1);
      });

      tube.canister.position.x = -2.0 + st.canisterTravel * 3.9;
      tube.annexLampMat.color.setHex(0xf43f5e);
      tube.annexLampMat.emissive.setHex(0xe11d48);
      tube.annexLampMat.emissiveIntensity =
        0.35 + st.execveSpawnProgress * 0.9 + st.dualProofAlarm * 0.6;

      return {
        glitchIntensity: st.dualProofAlarm * 0.48,
        magicDustIntensity: 0.22 + st.canisterTravel * 0.34,
        stasisIntensity: 0,
        brakeReleaseBoost: st.execveSpawnProgress * 0.32,
      };
    },
    dispose: () => disposeStepScene(root, textures),
  };
}
